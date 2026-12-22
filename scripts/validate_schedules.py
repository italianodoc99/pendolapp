#!/usr/bin/env python3
"""
PendolApp — Validatore orari e nodi (cross-platform, 0 token LLM)
Controlla: formato HH:MM, monotonicità stretta di dep.times, fermate duplicate,
codici validity validi, nomi linea duplicati e linee bidirezionali.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OP_DIR = ROOT / "data" / "operators"
VALID_CODES = {"FE6", "A6", "SA", "Sc", "NS", "L"}


def to_mins(t: str) -> int | None:
    m = re.match(r"^(\d{2}):(\d{2})$", t)
    if not m:
        return None
    h, mn = int(m.group(1)), int(m.group(2))
    if h > 23 or mn > 59:
        return None
    return h * 60 + mn


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []
    seen_lines: dict[str, str] = {}
    total_ops = total_lines = total_deps = 0

    for path in sorted(OP_DIR.glob("*.js")):
        total_ops += 1
        content = path.read_text(encoding="utf-8")
        fname = path.name

        for m in re.finditer(r"name:\s*'((?:\\'|[^'])+)'", content):
            lname = m.group(1).replace("\\'", "'")
            if any(ch in lname for ch in ("·", "→", "↔")):
                total_lines += 1
                if lname in seen_lines:
                    errors.append(f"[{fname}] Linea duplicata: '{lname}' (già in {seen_lines[lname]})")
                else:
                    seen_lines[lname] = fname
                if "↔" in lname:
                    warnings.append(f"[{fname}] Linea bidirezionale (separare A/R): '{lname}'")

        for dm in re.finditer(r"\{\s*t:\s*'([^']+)'([^}]*(?:\{[^}]*\}[^}]*)?)\}", content):
            total_deps += 1
            tval, body = dm.group(1), dm.group(2)
            if to_mins(tval) is None:
                errors.append(f"[{fname}] Orario partenza non valido: '{tval}'")
            vm = re.search(r"validity:\s*'([^']+)'", body)
            if vm and vm.group(1) not in VALID_CODES:
                errors.append(f"[{fname}] Codice validity sconosciuto '{vm.group(1)}' nella corsa {tval}")
            tm_block = re.search(r"times:\s*\{([^}]+)\}", body)
            if tm_block:
                prev_m, prev_s = -1, ""
                seen_stops: set[str] = set()
                for pm in re.finditer(r"'((?:\\'|[^'])+)'\s*:\s*'([^']+)'", tm_block.group(1)):
                    stop = pm.group(1).replace("\\'", "'")
                    tm = pm.group(2)
                    mins = to_mins(tm)
                    if mins is None:
                        errors.append(f"[{fname}] Corsa {tval}: orario non valido '{tm}' per '{stop}'")
                        continue
                    if stop in seen_stops:
                        errors.append(f"[{fname}] Corsa {tval}: fermata duplicata '{stop}'")
                    seen_stops.add(stop)
                    if prev_m >= 0 and mins <= prev_m:
                        errors.append(f"[{fname}] Corsa {tval}: orario non crescente '{prev_s}' -> '{stop}' ({tm})")
                    prev_m, prev_s = mins, stop

    print("=== PendolApp Schedule Validator ===")
    print(f"Operatori: {total_ops} | Linee: {total_lines} | Corse: {total_deps}")
    print(f"Errori: {len(errors)} | Avvisi: {len(warnings)}")
    for w in warnings:
        print(f"  [WARN] {w}")
    for e in errors:
        print(f"  [ERR]  {e}")
    if errors:
        return 1
    print("\nOK: tutti i file orari sono validi.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
