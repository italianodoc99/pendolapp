#!/usr/bin/env python3
"""
Simula il motore di routing di PendolApp (direct, 1 cambio, 2 cambi) sui file
data/operators/*.js e data/nodes.js per testare tratte reali.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OP_DIR = ROOT / "data" / "operators"


def to_mins(t: str) -> int:
    h, m = t.split(":")
    return int(h) * 60 + int(m)


def from_mins(m: int) -> str:
    return f"{(m // 60) % 24:02d}:{m % 60:02d}"


def load_all_lines() -> list[dict]:
    all_lines = []
    for p in sorted(OP_DIR.glob("*.js")):
        txt = p.read_text(encoding="utf-8")
        op_m = re.search(r"name:\s*'((?:\\'|[^'])+)'", txt)
        op_name = op_m.group(1).replace("\\'", "'") if op_m else p.stem

        # Estrai ogni blocco linea { name: '...', ..., deps: [ ... ] }
        # Usiamo un parser leggero sui blocchi line
        pos = 0
        while True:
            idx = txt.find("stops: [", pos)
            if idx < 0:
                break
            # Cerca name: prima di stops:
            head = txt[max(0, idx - 400):idx]
            nm = list(re.finditer(r"name:\s*'((?:\\'|[^'])+)'", head))
            lname = nm[-1].group(1).replace("\\'", "'") if nm else "?"
            if "onlySun: true" in head:
                pos = idx + 10
                continue
            # Trova deps: [ ... ]
            d_idx = txt.find("deps: [", idx)
            if d_idx < 0:
                break
            m_end = re.search(r"\r?\n\s*\]", txt[d_idx:])
            if not m_end:
                break
            end_d = d_idx + m_end.start()
            deps_block = txt[d_idx:end_d]
            deps = []
            for dm in re.finditer(r"\{\s*t:\s*'([^']+)'([^{}]*\{[^{}]*\}[^{}]*)\}", deps_block):
                tval, body = dm.group(1), dm.group(2)
                vm = re.search(r"validity:\s*'([^']+)'", body)
                vcode = vm.group(1) if vm else "A6"
                tm_block = re.search(r"times:\s*\{([^}]+)\}", body)
                times = {}
                if tm_block:
                    for pm in re.finditer(r"'((?:\\'|[^'])+)'\s*:\s*'([^']+)'", tm_block.group(1)):
                        times[pm.group(1).replace("\\'", "'")] = pm.group(2)
                if times:
                    deps.append({"t": tval, "validity": vcode, "times": times})
            if deps:
                all_lines.append({"op": op_name, "line": lname, "deps": deps})
            pos = end_d + 1
    return all_lines


def norm(s: str) -> str:
    s = s.lower().strip()
    if s in ("capriati al volturno", "capriati a volturno"):
        return "capriati a volturno"
    return s


def segments_between(all_lines: list[dict], orig: str, dest: str, school: bool) -> list[dict]:
    on, dn = norm(orig), norm(dest)
    out = []
    for ln in all_lines:
        for d in ln["deps"]:
            v = d["validity"]
            if v == "Sc" and not school:
                continue
            if v == "NS" and school:
                continue
            t_orig = t_dest = None
            k_orig = k_dest = None
            for k, tm in d["times"].items():
                kn = norm(k)
                if kn == on and t_orig is None:
                    t_orig, k_orig = tm, k
                if kn == dn and t_dest is None:
                    t_dest, k_dest = tm, k
            if t_orig and t_dest and to_mins(t_dest) > to_mins(t_orig):
                out.append({
                    "op": ln["op"],
                    "line": ln["line"],
                    "validity": v,
                    "from": k_orig,
                    "to": k_dest,
                    "dep": t_orig,
                    "arr": t_dest,
                    "mins": to_mins(t_dest) - to_mins(t_orig),
                })
    # Deduplica stessa linea + dep + arr
    seen = set()
    uniq = []
    for s in sorted(out, key=lambda x: to_mins(x["dep"])):
        key = (s["line"], s["dep"], s["arr"], s["validity"])
        if key not in seen:
            seen.add(key)
            uniq.append(s)
    return uniq


def find_routes(all_lines: list[dict], orig: str, dest: str, school: bool = True):
    # 1) Diretti
    direct = segments_between(all_lines, orig, dest, school)

    # 2) 1 cambio: raccogli tutte le fermate raggiungibili da orig e quelle che raggiungono dest
    hubs_from_orig = set()
    hubs_to_dest = set()
    on, dn = norm(orig), norm(dest)
    for ln in all_lines:
        for d in ln["deps"]:
            v = d["validity"]
            if (v == "Sc" and not school) or (v == "NS" and school):
                continue
            keys = list(d["times"].keys())
            norms = [norm(k) for k in keys]
            if on in norms:
                i = norms.index(on)
                for k in keys[i + 1:]:
                    if norm(k) != dn:
                        hubs_from_orig.add(k)
            if dn in norms:
                i = norms.index(dn)
                for k in keys[:i]:
                    if norm(k) != on:
                        hubs_to_dest.add(k)

    common_hubs = sorted({norm(h) for h in hubs_from_orig} & {norm(h) for h in hubs_to_dest})
    one_change = []
    for h in common_hubs:
        leg1s = segments_between(all_lines, orig, h, school)
        leg2s = segments_between(all_lines, h, dest, school)
        for l1 in leg1s:
            for l2 in leg2s:
                if l1["line"] == l2["line"] and l1["dep"] == l2["dep"]:
                    continue
                wait = to_mins(l2["dep"]) - to_mins(l1["arr"])
                same_op = l1["op"] == l2["op"]
                code1 = l1["line"].split("·")[0].strip().upper()
                code2 = l2["line"].split("·")[0].strip().upper()
                same_line = same_op and code1 == code2
                min_w = 0 if same_op else 4
                if min_w <= wait <= 180:
                    note = ""
                    if same_line and wait <= 2:
                        note = " [Stessa linea · spesso stesso bus]"
                    elif same_op and not same_line and wait < 4:
                        note = " [⚠️ Coincidenza stretta stessa azienda]"
                    total = to_mins(l2["arr"]) - to_mins(l1["dep"])
                    one_change.append({
                        "hub": l1["to"],
                        "wait": wait,
                        "total": total,
                        "note": note,
                        "leg1": l1,
                        "leg2": l2,
                    })

    # Tieni la migliore coincidenza per (leg1.dep, leg2.arr, leg1.line, leg2.line)
    best_by_pair = {}
    for c in one_change:
        k = (c["leg1"]["line"], c["leg1"]["dep"], c["leg2"]["line"], c["leg2"]["arr"])
        if k not in best_by_pair or c["wait"] < best_by_pair[k]["wait"]:
            best_by_pair[k] = c
    one_change = sorted(best_by_pair.values(), key=lambda x: (to_mins(x["leg1"]["dep"]), x["total"]))

    return direct, one_change


def print_report(all_lines: list[dict], orig: str, dest: str):
    for label, school in [("PERIODO SCOLASTICO (Lun-Sab)", True), ("PERIODO NON SCOLASTICO / ESTIVO (Lun-Sab)", False)]:
        print(f"\n================ {orig} -> {dest} [{label}] ================")
        direct, one_ch = find_routes(all_lines, orig, dest, school)
        print(f"DIRETTI ({len(direct)}):")
        for d in direct:
            print(f"  {d['dep']} -> {d['arr']} ({d['mins']} min) | {d['line']} [{d['validity']}]")
        print(f"1 CAMBIO ({len(one_ch)}):")
        for c in one_ch:
            l1, l2 = c["leg1"], c["leg2"]
            print(
                f"  {l1['dep']} -> {l2['arr']} (tot {c['total']} min, attesa {c['wait']} min a {c['hub']}{c.get('note', '')})"
                f" | 1) {l1['dep']}->{l1['arr']} {l1['line']} [{l1['validity']}]"
                f" + 2) {l2['dep']}->{l2['arr']} {l2['line']} [{l2['validity']}]"
            )


if __name__ == "__main__":
    lines = load_all_lines()
    print(f"Caricate {len(lines)} linee totali.")
    print_report(lines, "Venafro", "Letino")
    print_report(lines, "Alife", "Letino")
