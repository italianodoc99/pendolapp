#!/usr/bin/env python3
"""
PendolApp — Sincronizzatore GTFS (ANM, EAV Ferro+Bus, Trenitalia Linea 2 + Regionali Campania)
Scarica/usa i feed GTFS ufficiali in .cache/gtfs/ e genera:
  - data/operators/anm.js
  - data/operators/eav.js
  - data/operators/eav_bus.js
  - data/operators/trenitalia.js
"""

import csv
import datetime
import hashlib
import io
import json
import re
import urllib.request
import zipfile
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "gtfs"
OP_DIR = ROOT / "data" / "operators"
SOURCES_PATH = ROOT / "data" / "sources.json"

UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) PendolApp-GTFS/1.0"}

FEEDS = {
    "anm": "https://www.anm.it/google/google-transit.zip",
    "eav": "https://www.wimob.it/cfile/download.php?file=google-transit.zip",
    "trenitalia": "https://raw.githubusercontent.com/deryclem/trenitalia-gtfs/refs/heads/main/gtfs-trenitalia.zip",
}

# Bounding box Campania + confini (Lazio sud / Molise / Basilicata ovest)
CAMPANIA_LAT = (39.95, 41.65)
CAMPANIA_LON = (13.65, 15.85)


def ensure_zip(key: str) -> tuple[Path, str]:
    CACHE.mkdir(parents=True, exist_ok=True)
    zp = CACHE / f"{key}.zip"
    if not zp.exists() or zp.stat().st_size < 1000:
        req = urllib.request.Request(FEEDS[key], headers=UA)
        zp.write_bytes(urllib.request.urlopen(req, timeout=90).read())
    digest = hashlib.sha256(zp.read_bytes()).hexdigest()
    return zp, digest


def read_gtfs_csv(z: zipfile.ZipFile, name: str) -> list[dict]:
    if name not in z.namelist():
        return []
    with z.open(name) as f:
        return list(csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig", errors="ignore")))


def active_services_for_date(cal: list[dict], cal_d: list[dict], yyyymmdd: str) -> set[str]:
    dt = datetime.datetime.strptime(yyyymmdd, "%Y%m%d")
    wd_col = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"][dt.weekday()]
    active = set()
    for c in cal:
        if c.get("start_date", "0") <= yyyymmdd <= c.get("end_date", "99999999"):
            if c.get(wd_col) == "1":
                active.add(c["service_id"])
    for cd in cal_d:
        if cd.get("date") == yyyymmdd:
            et = cd.get("exception_type")
            if et == "1":
                active.add(cd["service_id"])
            elif et == "2":
                active.discard(cd["service_id"])
    return active


def pick_best_weekday_and_sunday(cal: list[dict], cal_d: list[dict]) -> tuple[str, str]:
    # Trova un mercoledì e una domenica dentro il range del feed con più servizi attivi
    all_dates = set()
    for cd in cal_d:
        d = cd.get("date", "")
        if len(d) == 8 and d.isdigit():
            all_dates.add(d)
    if not all_dates and cal:
        start = min(c["start_date"] for c in cal if c.get("start_date"))
        dt = datetime.datetime.strptime(start, "%Y%m%d")
        for i in range(14):
            all_dates.add((dt + datetime.timedelta(days=i)).strftime("%Y%m%d"))

    wed_cands = []
    sun_cands = []
    for d in sorted(all_dates):
        # Salta Natale / Capodanno / Epifania
        if d.endswith(("1225", "1226", "0101", "0106")):
            continue
        dt = datetime.datetime.strptime(d, "%Y%m%d")
        if dt.weekday() == 2:  # Mercoledì
            wed_cands.append(d)
        elif dt.weekday() == 6:  # Domenica
            sun_cands.append(d)

    def best_of(cands):
        if not cands:
            return sorted(all_dates)[0]
        # Prova al massimo 5 candidati sparsi per velocità
        sample = cands[:3] + cands[len(cands)//2:len(cands)//2+2]
        return max(sample, key=lambda d: len(active_services_for_date(cal, cal_d, d)))

    return best_of(wed_cands), best_of(sun_cands)


def fmt_gtfs_time(t: str) -> str | None:
    if not t or ":" not in t:
        return None
    parts = t.strip().split(":")
    try:
        h, m = int(parts[0]), int(parts[1])
    except ValueError:
        return None
    if h >= 24 or h < 0 or m < 0 or m > 59:
        return None
    return f"{h:02d}:{m:02d}"


def to_mins(t: str) -> int:
    h, m = t.split(":")
    return int(h) * 60 + int(m)


def clean_stop(name: str) -> str:
    s = re.sub(r"\s+", " ", (name or "").strip())
    # Normalizzazioni utili per PendolApp
    s = re.sub(r"^NAPOLI\s+P\.?\s*GARIBALDI$", "Napoli Piazza Garibaldi", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+CENTRALE$", "Napoli Centrale", s, flags=re.I)
    s = re.sub(r"^CASERTA$", "Caserta", s, flags=re.I)
    s = re.sub(r"^PIEDIMONTE\s+MATESE$", "Piedimonte Matese", s, flags=re.I)
    s = re.sub(r"^S\.\s*MARIA\s+CAPUA\s+VETERE$", "Santa Maria Capua Vetere", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+CAMPI\s+FLEGREI$", "Napoli Campi Flegrei", s, flags=re.I)
    s = re.sub(r"^POZZUOLI\s+SOLFATARA$", "Pozzuoli Solfatara", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+MONTESANTO$", "Napoli Montesanto", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+MERGELLINA$", "Napoli Mergellina", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+PIAZZA\s+AMEDEO$", "Napoli Piazza Amedeo", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+PIAZZA\s+CAVOUR$", "Napoli Piazza Cavour", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+PIAZZA\s+GARIBALDI$", "Napoli Piazza Garibaldi", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+SAN\s+GIOVANNI[- ]BARRA$", "Napoli San Giovanni-Barra", s, flags=re.I)
    s = re.sub(r"^NAPOLI\s+GIANTURCO$", "Napoli Gianturco", s, flags=re.I)
    s = re.sub(r"^AVERSA$", "Aversa", s, flags=re.I)
    s = re.sub(r"^VILLA\s+LITERNO$", "Villa Literno", s, flags=re.I)
    s = re.sub(r"^SALERNO$", "Salerno", s, flags=re.I)
    s = re.sub(r"^BENEVENTO$", "Benevento", s, flags=re.I)
    s = re.sub(r"^VAIRANO[- ]CAIANELLO$", "Vairano Scalo", s, flags=re.I)
    s = re.sub(r"^CASSINO$", "Cassino", s, flags=re.I)
    s = re.sub(r"^VENAFRO$", "Venafro", s, flags=re.I)
    s = re.sub(r"^ROMA\s+TERMINI$", "Roma Termini", s, flags=re.I)
    s = re.sub(r"^ROMA\s+TIBURTINA$", "Roma Tiburtina", s, flags=re.I)
    s = re.sub(r"^CAPUA$", "Capua", s, flags=re.I)
    s = re.sub(r"^SPARANISE$", "Sparanise", s, flags=re.I)
    s = re.sub(r"^CANCELLO$", "Cancello", s, flags=re.I)
    s = re.sub(r"^MADDALONI\s+INFERIORE$", "Maddaloni Inferiore", s, flags=re.I)
    s = re.sub(r"^ACERRA$", "Acerra", s, flags=re.I)
    s = re.sub(r"^CASALNUOVO$", "Casalnuovo", s, flags=re.I)
    s = re.sub(r"^ALIFE$", "Alife", s, flags=re.I)
    s = re.sub(r"^CAIAZZO$", "Caiazzo", s, flags=re.I)
    s = re.sub(r"^ALVIGNANO$", "Alvignano", s, flags=re.I)
    s = re.sub(r"^DRAGONI$", "Dragoni", s, flags=re.I)
    s = re.sub(r"^TELESE[- ]CERRETO$", "Telese Terme", s, flags=re.I)
    return s


def js_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace("'", "\\'")


def write_operator_js(filename: str, meta: dict, lines: list[dict]) -> None:
    out_path = OP_DIR / filename
    used_names = {}
    final_lines = []
    for ln in lines:
        base = ln["name"]
        if base in used_names:
            used_names[base] += 1
            ln["name"] = f"{base} ({used_names[base]})"
        else:
            used_names[base] = 1
        final_lines.append(ln)

    buf = [
        f"// PendolApp — Operatore: {meta['name']} (estratto da GTFS ufficiale)",
        f"// Generato il {datetime.date.today().isoformat()} tramite scripts/sync_gtfs.py",
        "",
        "window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];",
        "window.PENDOL_OPERATORS.push({",
        f"  id: '{meta['id']}',",
        f"  name: '{js_escape(meta['name'])}',",
        f"  region: '{meta.get('region', 'campania')}',",
        "  badge: 'GTFS',",
        f"  color: '{meta['color']}',",
        f"  fg: '{meta['fg']}',",
        f"  icon: '{meta['icon']}',",
        f"  url: '{meta['url']}',",
        f"  note: '{js_escape(meta.get('note', ''))}',",
        "  lines: [",
    ]
    for li, ln in enumerate(final_lines):
        stops_js = ", ".join(f"'{js_escape(s)}'" for s in ln["stops"])
        buf.append("    {")
        buf.append(f"      name: '{js_escape(ln['name'])}',")
        buf.append(f"      url: '{js_escape(ln.get('url', meta['url']))}',")
        if ln.get("noSun"):
            buf.append("      noSun: true,")
        if ln.get("onlySun"):
            buf.append("      onlySun: true,")
        buf.append(f"      dur: {ln['dur']},")
        buf.append(f"      stops: [{stops_js}],")
        buf.append("      deps: [")
        for di, d in enumerate(ln["deps"]):
            t_pairs = ", ".join(f"'{js_escape(k)}': '{v}'" for k, v in d["times"].items())
            comma = "," if di < len(ln["deps"]) - 1 else ""
            val_part = f", validity: '{d['validity']}'" if d.get("validity") else ""
            buf.append(f"        {{ t: '{d['t']}', s: '{js_escape(d['s'])}'{val_part}, times: {{ {t_pairs} }} }}{comma}")
        buf.append("      ]")
        buf.append("    }" + ("," if li < len(final_lines) - 1 else ""))
    buf.append("  ]")
    buf.append("});")
    buf.append("")
    out_path.write_text("\n".join(buf), encoding="utf-8")


def build_lines_from_trips(
    trip_groups: dict,
    max_deps_per_line: int = 80,
    max_stops_in_times: int = 25,
) -> list[dict]:
    """Converte gruppi di corse GTFS in oggetti linea PendolApp compatti e validi."""
    lines = []
    for line_name, meta_trips in sorted(trip_groups.items()):
        trips_list = meta_trips["trips"]
        if not trips_list:
            continue
        # Scegli la lista fermate canonica dalla corsa più lunga
        longest = max(trips_list, key=lambda x: len(x["seq"]))
        full_stops = [s for s, _ in longest["seq"]]
        # Se ci sono > max_stops_in_times fermate (es. bus urbano 45 fermate), campiona mantenendo capolinea + fermate intermedie uniformi
        if len(full_stops) > max_stops_in_times:
            step = (len(full_stops) - 1) / (max_stops_in_times - 1)
            keep_idx = sorted({round(i * step) for i in range(max_stops_in_times)} | {0, len(full_stops) - 1})
            keep_set = {full_stops[i] for i in keep_idx}
            stops_out = [full_stops[i] for i in keep_idx]
        else:
            keep_set = set(full_stops)
            stops_out = full_stops

        deps = []
        seen_dep = set()
        durs = []
        for tr in sorted(trips_list, key=lambda x: to_mins(x["seq"][0][1])):
            times = {}
            prev_m = -1
            for st_name, tm in tr["seq"]:
                if st_name not in keep_set and st_name != tr["seq"][0][0] and st_name != tr["seq"][-1][0]:
                    continue
                if st_name in times:
                    continue
                m = to_mins(tm)
                if prev_m >= 0 and m <= prev_m:
                    continue
                times[st_name] = tm
                prev_m = m
            if len(times) < 2:
                continue
            k_list = list(times.keys())
            t0, t1 = times[k_list[0]], times[k_list[-1]]
            dedup_key = (k_list[0], t0, k_list[-1], t1)
            if dedup_key in seen_dep:
                continue
            seen_dep.add(dedup_key)
            durs.append(to_mins(t1) - to_mins(t0))
            deps.append({"t": t0, "s": k_list[0], "times": times})

        if not deps:
            continue
        # Se una linea metro/bus ha 200 corse al giorno, campiona uniformemente fino a max_deps_per_line
        if len(deps) > max_deps_per_line:
            step = (len(deps) - 1) / (max_deps_per_line - 1)
            idx_keep = sorted({round(i * step) for i in range(max_deps_per_line)})
            deps = [deps[i] for i in idx_keep]

        # Assicura che tutti i nomi presenti in dep.times siano in stops_out
        for d in deps:
            for st in d["times"]:
                if st not in stops_out:
                    stops_out.append(st)

        avg_dur = max(5, round(sum(durs) / len(durs))) if durs else 30
        lines.append({
            "name": line_name,
            "dur": avg_dur,
            "noSun": meta_trips.get("noSun", False),
            "onlySun": meta_trips.get("onlySun", False),
            "stops": stops_out,
            "deps": deps,
        })
    return lines


def sync_anm():
    zp, digest = ensure_zip("anm")
    # Linee chiave pendolari ANM: Metro, Funicolari, Tram + bus principali/universitari/aeroporto
    KEEP_BUS = {
        "ALIBUS", "R2", "151", "154", "130", "140", "147", "180", "182", "184",
        "196", "201", "202", "204", "604", "618", "C16", "C18", "R5", "R6", "R7",
        "S1", "116", "150", "165", "169", "175", "190", "195", "460", "502", "C1", "C31"
    }
    with zipfile.ZipFile(zp) as z:
        routes = {r["route_id"]: r for r in read_gtfs_csv(z, "routes.txt")}
        stops = {s["stop_id"]: clean_stop(s.get("stop_name", "")) for s in read_gtfs_csv(z, "stops.txt")}
        cal = read_gtfs_csv(z, "calendar.txt")
        cal_d = read_gtfs_csv(z, "calendar_dates.txt")
        wed, sun = pick_best_weekday_and_sunday(cal, cal_d)
        wed_srv = active_services_for_date(cal, cal_d, wed)
        sun_srv = active_services_for_date(cal, cal_d, sun)

        keep_rids = {}
        for rid, r in routes.items():
            rt = str(r.get("route_type", ""))
            short = (r.get("route_short_name") or rid).strip().upper()
            if rt in ("0", "1", "7") or short in KEEP_BUS:
                keep_rids[rid] = (short, rt, (r.get("route_long_name") or "").strip())

        trips = {}
        route_has_sun = set()
        for t in read_gtfs_csv(z, "trips.txt"):
            rid = t["route_id"]
            if rid not in keep_rids:
                continue
            sid = t["service_id"]
            if sid in sun_srv:
                route_has_sun.add(rid)
            if sid in wed_srv:
                trips[t["trip_id"]] = (rid, t.get("direction_id", "0"))

        trip_seqs = defaultdict(list)
        with z.open("stop_times.txt") as f:
            for row in csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig", errors="ignore")):
                tid = row["trip_id"]
                if tid not in trips:
                    continue
                tm = fmt_gtfs_time(row.get("departure_time") or row.get("arrival_time"))
                st = stops.get(row["stop_id"], "")
                if tm and st:
                    trip_seqs[tid].append((int(row["stop_sequence"]), st, tm))

        groups = {}
        for tid, seq in trip_seqs.items():
            seq.sort(key=lambda x: x[0])
            clean_seq = [(st, tm) for _, st, tm in seq]
            if len(clean_seq) < 2:
                continue
            rid, d_id = trips[tid]
            short, rt, long_n = keep_rids[rid]
            prefix = {"1": "Metro", "7": "Funicolare", "0": "Tram"}.get(rt, "Bus")
            orig, dest = clean_seq[0][0], clean_seq[-1][0]
            lname = f"ANM {prefix} {short} · {orig} → {dest}"
            key = (rid, d_id, orig, dest)
            if key not in groups:
                groups[key] = {"name": lname, "noSun": rid not in route_has_sun, "trips": []}
            groups[key]["trips"].append({"seq": clean_seq})

        # Tieni al massimo le 2 direzioni principali per (rid, d_id)
        by_rd = defaultdict(list)
        for (rid, d_id, orig, dest), g in groups.items():
            by_rd[(rid, d_id)].append(g)
        top_groups = {}
        for _, glist in by_rd.items():
            best = max(glist, key=lambda x: len(x["trips"]))
            top_groups[best["name"]] = best

        lines = build_lines_from_trips(top_groups, max_deps_per_line=55, max_stops_in_times=18)
        write_operator_js("anm.js", {
            "id": "anm", "name": "ANM Napoli", "region": "campania",
            "color": "#E6F1FB", "fg": "#185FA5", "icon": "🚇",
            "url": "https://www.anm.it/",
            "note": f"Metro L1/L6, Funicolari, Tram e bus principali da GTFS ufficiale ({wed})."
        }, lines)
        print(f"[ANM] {len(lines)} linee, {sum(len(l['deps']) for l in lines)} corse (giorno {wed})")
        return digest


def sync_eav():
    zp, digest = ensure_zip("eav")
    with zipfile.ZipFile(zp) as z:
        routes = {r["route_id"]: r for r in read_gtfs_csv(z, "routes.txt")}
        stops = {s["stop_id"]: clean_stop(s.get("stop_name", "")) for s in read_gtfs_csv(z, "stops.txt")}
        cal = read_gtfs_csv(z, "calendar.txt")
        cal_d = read_gtfs_csv(z, "calendar_dates.txt")
        wed, sun = pick_best_weekday_and_sunday(cal, cal_d)
        wed_srv = active_services_for_date(cal, cal_d, wed)
        sun_srv = active_services_for_date(cal, cal_d, sun)

        all_trips = read_gtfs_csv(z, "trips.txt")
        rail_sids = {t["service_id"] for t in all_trips if str(routes.get(t["route_id"], {}).get("route_type")) == "2"}
        # Trova il giorno feriale con più servizi FERRO attivi (separato da bus se i calendari differiscono)
        rail_dates = defaultdict(int)
        for cd in cal_d:
            if cd.get("service_id") in rail_sids and cd.get("exception_type") == "1":
                d = cd.get("date", "")
                if len(d) == 8 and not d.endswith(("1225", "1226", "0101", "0106")):
                    dt = datetime.datetime.strptime(d, "%Y%m%d")
                    if dt.weekday() < 5:
                        rail_dates[d] += 1
        wed_rail = max(rail_dates, key=rail_dates.get) if rail_dates else wed
        wed_rail_srv = active_services_for_date(cal, cal_d, wed_rail)

        trips = {}
        route_has_sun = set()
        for t in all_trips:
            rid = t["route_id"]
            if rid not in routes:
                continue
            sid = t["service_id"]
            if sid in sun_srv:
                route_has_sun.add(rid)
            is_rail = str(routes[rid].get("route_type")) == "2"
            if (is_rail and sid in wed_rail_srv) or (not is_rail and sid in wed_srv):
                trips[t["trip_id"]] = (rid, t.get("direction_id", "0"))

        trip_seqs = defaultdict(list)
        with z.open("stop_times.txt") as f:
            for row in csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig", errors="ignore")):
                tid = row["trip_id"]
                if tid not in trips:
                    continue
                tm = fmt_gtfs_time(row.get("departure_time") or row.get("arrival_time"))
                st = stops.get(row["stop_id"], "")
                if tm and st:
                    trip_seqs[tid].append((int(row["stop_sequence"]), st, tm))

        rail_by_rd = defaultdict(list)
        bus_by_rd = defaultdict(list)
        grouped = {}
        for tid, seq in trip_seqs.items():
            seq.sort(key=lambda x: x[0])
            clean_seq = [(st, tm) for _, st, tm in seq]
            if len(clean_seq) < 2:
                continue
            rid, d_id = trips[tid]
            r = routes[rid]
            rt = str(r.get("route_type", ""))
            short = (r.get("route_short_name") or "").strip()
            orig, dest = clean_seq[0][0], clean_seq[-1][0]
            key = (rid, d_id, orig, dest)
            if key not in grouped:
                tag = f"EAV Treno {short}".strip() if rt == "2" else f"EAV Bus {short}".strip()
                grouped[key] = {
                    "rt": rt, "rid": rid, "d_id": d_id,
                    "name": f"{tag} · {orig} → {dest}",
                    "noSun": rid not in route_has_sun,
                    "trips": []
                }
            grouped[key]["trips"].append({"seq": clean_seq})

        for g in grouped.values():
            if g["rt"] == "2":
                rail_by_rd[(g["rid"], g["d_id"])].append(g)
            else:
                bus_by_rd[(g["rid"], g["d_id"])].append(g)

        rail_groups = {}
        for _, glist in rail_by_rd.items():
            # Per i treni tieni la variante principale + eventuali varianti con >= 3 corse
            glist.sort(key=lambda x: len(x["trips"]), reverse=True)
            for idx, g in enumerate(glist):
                if idx == 0 or len(g["trips"]) >= 3:
                    rail_groups[g["name"]] = g

        bus_groups = {}
        for _, glist in bus_by_rd.items():
            best = max(glist, key=lambda x: len(x["trips"]))
            if len(best["trips"]) >= 2:
                bus_groups[best["name"]] = best

        rail_lines = build_lines_from_trips(rail_groups, max_deps_per_line=60, max_stops_in_times=28)
        bus_lines = build_lines_from_trips(bus_groups, max_deps_per_line=35, max_stops_in_times=16)

        write_operator_js("eav.js", {
            "id": "eav", "name": "EAV — Linee Ferroviarie", "region": "campania",
            "color": "#FAEEDA", "fg": "#854F0B", "icon": "🚃",
            "url": "https://www.eavsrl.it/",
            "note": f"Circumvesuviana, Cumana, Circumflegrea, Arcobaleno, Piedimonte Matese da GTFS ufficiale ({wed})."
        }, rail_lines)
        write_operator_js("eav_bus.js", {
            "id": "eav_bus", "name": "EAV — Autolinee Bus", "region": "campania",
            "color": "#FEF3E2", "fg": "#92400E", "icon": "🚌",
            "url": "https://www.eavsrl.it/orari-autobus/",
            "note": f"Autolinee EAV da GTFS ufficiale ({wed})."
        }, bus_lines)
        print(f"[EAV Ferro] {len(rail_lines)} linee, {sum(len(l['deps']) for l in rail_lines)} corse")
        print(f"[EAV Bus]   {len(bus_lines)} linee, {sum(len(l['deps']) for l in bus_lines)} corse")
        return digest


def sync_trenitalia():
    zp, digest = ensure_zip("trenitalia")
    with zipfile.ZipFile(zp) as z:
        routes = {r["route_id"]: r for r in read_gtfs_csv(z, "routes.txt")}
        stops = {}
        campania_stop_ids = set()
        for s in read_gtfs_csv(z, "stops.txt"):
            sid = s["stop_id"]
            stops[sid] = clean_stop(s.get("stop_name", ""))
            try:
                lat, lon = float(s["stop_lat"]), float(s["stop_lon"])
                if CAMPANIA_LAT[0] <= lat <= CAMPANIA_LAT[1] and CAMPANIA_LON[0] <= lon <= CAMPANIA_LON[1]:
                    campania_stop_ids.add(sid)
            except (ValueError, KeyError):
                pass

        cal = read_gtfs_csv(z, "calendar.txt")
        cal_d = read_gtfs_csv(z, "calendar_dates.txt")
        wed, sun = pick_best_weekday_and_sunday(cal, cal_d)
        wed_srv = active_services_for_date(cal, cal_d, wed)
        sun_srv = active_services_for_date(cal, cal_d, sun)

        # Solo MET (Linea 2 Napoli), REG (Regionali), RV (Regionali Veloci)
        keep_rids = {}
        for rid, r in routes.items():
            short = (r.get("route_short_name") or "").strip().upper()
            if short in ("MET", "REG", "RV"):
                keep_rids[rid] = short

        trips_wed = {}
        trips_sun_routes = set()
        for t in read_gtfs_csv(z, "trips.txt"):
            rid = t["route_id"]
            if rid not in keep_rids:
                continue
            sid = t["service_id"]
            if sid in wed_srv:
                trips_wed[t["trip_id"]] = keep_rids[rid]
            if sid in sun_srv:
                trips_sun_routes.add(t["trip_id"])

        trip_seqs = defaultdict(list)
        trip_campania_hits = defaultdict(int)
        with z.open("stop_times.txt") as f:
            for row in csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig", errors="ignore")):
                tid = row["trip_id"]
                if tid not in trips_wed:
                    continue
                sid = row["stop_id"]
                tm = fmt_gtfs_time(row.get("departure_time") or row.get("arrival_time"))
                st = stops.get(sid, "")
                if tm and st:
                    trip_seqs[tid].append((int(row["stop_sequence"]), st, tm))
                    if sid in campania_stop_ids:
                        trip_campania_hits[tid] += 1

        # Filtra corse con almeno 2 fermate in Campania (include Linea 2 e tutti i Regionali campani + Roma/Cassino/Venafro/Foggia)
        groups = {}
        for tid, seq in trip_seqs.items():
            if trip_campania_hits[tid] < 2:
                continue
            seq.sort(key=lambda x: x[0])
            clean_seq = [(st, tm) for _, st, tm in seq]
            if len(clean_seq) < 2:
                continue
            cat = trips_wed[tid]
            orig, dest = clean_seq[0][0], clean_seq[-1][0]
            label = "Metro Linea 2" if cat == "MET" else ("Regionale Veloce" if cat == "RV" else "Regionale")
            lname = f"{label} · {orig} → {dest}"
            if lname not in groups:
                groups[lname] = {"name": lname, "noSun": False, "trips": []}
            groups[lname]["trips"].append({"seq": clean_seq})

        # Tieni linee con almeno 2 corse al giorno (o tutte le MET)
        filtered_groups = {
            k: v for k, v in groups.items()
            if k.startswith("Metro Linea 2") or len(v["trips"]) >= 2
        }

        lines = build_lines_from_trips(filtered_groups, max_deps_per_line=70, max_stops_in_times=22)
        write_operator_js("trenitalia.js", {
            "id": "trenitalia", "name": "Trenitalia — Linea 2 & Regionali", "region": "campania",
            "color": "#EEEDFE", "fg": "#3C3489", "icon": "🚂",
            "url": "https://www.trenitalia.com/",
            "note": f"Linea 2 Metropolitana Napoli + Regionali/RV Campania da GTFS ({wed})."
        }, lines)
        print(f"[Trenitalia] {len(lines)} linee, {sum(len(l['deps']) for l in lines)} corse (giorno {wed})")
        return digest


def main():
    digests = {}
    digests["anm"] = sync_anm()
    digests["eav"] = sync_eav()
    digests["trenitalia"] = sync_trenitalia()

    # Aggiorna data/sources.json
    sources = json.loads(SOURCES_PATH.read_text(encoding="utf-8"))
    today = datetime.date.today().isoformat()
    for op in sources.get("operators", []):
        oid = op["id"]
        if oid in digests:
            op["status"] = "verified"
            op["lastChecked"] = today
            op.setdefault("pdfHashes", {})[FEEDS[oid]] = digests[oid]
            if FEEDS[oid] not in op.get("urls", []):
                op.setdefault("urls", []).insert(0, FEEDS[oid])
    SOURCES_PATH.write_text(json.dumps(sources, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("\nGTFS sync completato!")


if __name__ == "__main__":
    main()
