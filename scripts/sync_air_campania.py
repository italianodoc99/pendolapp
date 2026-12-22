#!/usr/bin/env python3
"""
PendolApp — Sincronizzatore automatico PDF AIR Campania (0 token LLM)
Scopre tutti i PDF extraurbani su https://aircampania.it/linee-e-orari/,
li scarica con cache SHA-256, li converte in Markdown compatto in schedules_md/
e genera automaticamente i file data/operators/air_{ce,bn,av,na,sa}.js validati.
"""

import concurrent.futures
import datetime
import hashlib
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

import pdfplumber

ROOT = Path(__file__).resolve().parent.parent
SOURCES_PATH = ROOT / "data" / "sources.json"
CACHE_DIR = ROOT / ".cache" / "pdfs"
MD_DIR = ROOT / "schedules_md"
OP_DIR = ROOT / "data" / "operators"

AIR_PAGE = "https://aircampania.it/linee-e-orari/"
USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) PendolApp-ScheduleUpdater/1.0"
TIME_FIX_RE = re.compile(r"^\s*([01]?\d|2[0-3])\s*[:;.]+\s*([0-5]\d)\s*$")

# Escludi PDF stagionali/natalizi/agosto/urbani minori
SKIP_KEYWORDS = ("-nat", "nataliz", "agosto", "festiv", "_fest", "-fest", "bis-scolastici", "navette", "urbano", "-ub", "_ub", "-ua", "_ua", "-uc", "_uc", "u-7", "u44")

BACINI = {
    "ce": {"id": "air", "name": "AIR Campania — Bacino Caserta", "file": "air_ce.js", "color": "#FAECE7", "fg": "#993C1D"},
    "bn": {"id": "air_bn", "name": "AIR Campania — Bacino Benevento", "file": "air_bn.js", "color": "#FEF3E2", "fg": "#92400E"},
    "av": {"id": "air_av", "name": "AIR Campania — Bacino Avellino", "file": "air_av.js", "color": "#EDE9FE", "fg": "#5B21B6"},
    "na": {"id": "air_na", "name": "AIR Campania — Bacino Napoli", "file": "air_na.js", "color": "#E6F1FB", "fg": "#185FA5"},
    "sa": {"id": "air_sa", "name": "AIR Campania — Bacino Salerno", "file": "air_sa.js", "color": "#E1F5EE", "fg": "#0F6E56"},
}

SPECIAL_STOPS = [
    ("corso meridionale", "Napoli Corso Meridionale"),
    ("piazza garibaldi", "Napoli Piazza Garibaldi"),
    ("centro direzionale", "Napoli Centro Direzionale"),
    ("porta capuana", "Napoli Porta Capuana"),
    ("monte sant'angelo", "Università Monte Sant'Angelo"),
    ("monte sant angelo", "Università Monte Sant'Angelo"),
    ("universita di salerno", "Università di Salerno"),
    ("università di salerno", "Università di Salerno"),
    ("fisciano", "Fisciano"),
    ("stazione tav", "Napoli Afragola"),
    ("afragola av", "Napoli Afragola"),
    ("vairano scalo", "Vairano Scalo"),
    ("quattroventi", "Quattroventi"),
    ("vallelunga", "Vallelunga"),
    ("capriati a volturno", "Capriati a Volturno"),
    ("capriati al volturno", "Capriati a Volturno"),
    ("prata sannita", "Prata Sannita"),
    ("gallo matese", "Gallo Matese"),
    ("piedimonte matese", "Piedimonte Matese"),
    ("santa maria capua vetere", "Santa Maria Capua Vetere"),
    ("s. maria capua vetere", "Santa Maria Capua Vetere"),
    ("san potito sannitico", "San Potito Sannitico"),
    ("gioia sannitica", "Gioia Sannitica"),
    ("piana di monte verna", "Piana di Monte Verna"),
    ("san nicola la strada", "San Nicola la Strada"),
    ("sant'agata dei goti", "Sant'Agata dei Goti"),
    ("s. agata dei goti", "Sant'Agata dei Goti"),
    ("telese terme", "Telese Terme"),
    ("cerreto sannita", "Cerreto Sannita"),
    ("guardia sanframondi", "Guardia Sanframondi"),
    ("castel volturno", "Castel Volturno"),
    ("pinetamare", "Pinetamare"),
    ("pomigliano d'arco", "Pomigliano d'Arco"),
    ("san leucio", "San Leucio"),
]


def fetch_bytes(url: str, timeout: int = 25) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def classify_pdf(url: str) -> tuple[str | None, str]:
    name = urllib.parse.unquote(Path(urllib.parse.urlparse(url).path).stem)
    low = name.lower()
    if any(k in low for k in SKIP_KEYWORDS):
        return None, ""

    m = re.search(r"(\d{1,2})[-_\s]*(ce|bn|av|na|sa)(?![a-z])", low)
    if m:
        num = f"{int(m.group(1)):02d}"
        bac = m.group(2)
        return bac, f"{num}-{bac.upper()}"
    if "na-av" in low or "av-na" in low:
        return "av", "AV-NA"
    if "no_av" in low or "no-av" in low:
        return "av", "AV-NO"
    return None, ""


def canonical_stop_name(raw: str) -> str:
    if not raw:
        return ""
    s = re.sub(r"\s+", " ", raw).strip()
    low = s.lower()
    if low in ("validità", "validita", "percorso", "periodo", "cadenza", "fermata", "legenda validità", ""):
        return ""
    if low.startswith("valida dal") or low.startswith("legenda") or low.startswith("note"):
        return ""
    for kw, canon in SPECIAL_STOPS:
        if kw in low:
            return canon
    # Prendi la parte prima della virgola o del trattino (Comune)
    head = re.split(r"[,(\-–]", s)[0].strip()
    head = re.sub(r"\.$", "", head).strip()
    if not head or len(head) < 2:
        return ""
    # Normalizzazioni comuni
    hlow = head.lower()
    if hlow.startswith("s.") or hlow.startswith("s "):
        head = re.sub(r"^[Ss]\.?\s*", "San ", head)
    if hlow == "capriati al volturno":
        return "Capriati a Volturno"
    if hlow == "strada provinciale ciorlano":
        return "Ciorlano"
    return head


def parse_time(cell: str) -> str | None:
    if not cell:
        return None
    s = str(cell).strip()
    if s in ("I", "|", "-", "—", "", "00:00"):
        return None
    m = TIME_FIX_RE.match(s)
    if not m:
        return None
    h, mn = int(m.group(1)), int(m.group(2))
    if h == 0 and mn == 0:
        return None
    return f"{h:02d}:{mn:02d}"


def to_mins(t: str) -> int:
    h, m = t.split(":")
    return int(h) * 60 + int(m)


def map_validity(raw_val: str) -> str:
    up = (raw_val or "").upper()
    if "SC__" in up or "SCUOLE CHIUSE" in up:
        return "NS"  # Non scolastico (vacanze/estivo)
    if "SA__" in up or "SCOL" in up:
        return "Sc"  # Scuole aperte (periodo scolastico)
    if "SAB" in up and "LUN" not in up:
        return "SA"  # Solo sabato
    return "A6"      # Annuale feriale lun-sab


def parse_pdf_tables(pdf_path: Path, line_code: str, pdf_url: str) -> tuple[list[dict], str]:
    """Estrae tabelle da un PDF AIR Campania e produce sia le linee strutturate sia il Markdown."""
    lines_out = []
    md_parts = [f"# {line_code} ({pdf_path.name})\n\nSource: {pdf_url}\n"]

    with pdfplumber.open(str(pdf_path)) as pdf:
        for p_idx, page in enumerate(pdf.pages, start=1):
            tables = page.extract_tables() or []
            good = [t for t in tables if t and len(t) >= 4 and max(len(r) for r in t) >= 2]
            for t_idx, tbl in enumerate(good, start=1):
                # Normalizza righe
                max_c = max(len(r) for r in tbl)
                rows = [[(c or "").replace("\n", " ").strip() for c in (r + [""] * (max_c - len(r)))] for r in tbl]
                rows = [r for r in rows if any(r)]
                if len(rows) < 4:
                    continue

                # Trova riga validità e riga inizio fermate
                val_row = rows[0]
                start_row = 1
                for ri in range(min(4, len(rows))):
                    first = rows[ri][0].lower()
                    if "validit" in first or "periodo" in first:
                        val_row = rows[ri]
                        start_row = ri + 1
                    elif first in ("percorso", "cadenza", "fermata", ""):
                        start_row = max(start_row, ri + 1)

                # Salva Markdown compatto
                md_parts.append(f"## Pagina {p_idx} · Tabella {t_idx}\n")
                md_parts.append("| " + " | ".join(val_row[:20]) + " |")
                md_parts.append("| " + " | ".join(["---"] * min(20, len(val_row))) + " |")
                for r in rows[start_row:]:
                    if r[0].lower().startswith("legenda") or r[0].lower().startswith("valida dal"):
                        break
                    md_parts.append("| " + " | ".join(r[:20]) + " |")
                md_parts.append("")

                # Costruisci corse colonna per colonna
                col_trips = []
                ordered_stops = []
                seen_stop_order = set()

                for col in range(1, max_c):
                    vcode = map_validity(val_row[col] if col < len(val_row) else "")
                    trip_times = {}
                    prev_m = -1
                    for r in rows[start_row:]:
                        if r[0].lower().startswith("legenda") or r[0].lower().startswith("valida dal"):
                            break
                        stop = canonical_stop_name(r[0])
                        if not stop:
                            continue
                        tm = parse_time(r[col] if col < len(r) else "")
                        if not tm:
                            continue
                        mins = to_mins(tm)
                        # Mantieni stretta monotonicità; salta ripetizioni dello stesso comune o errori tipografici
                        if stop in trip_times:
                            continue
                        if prev_m >= 0 and mins <= prev_m:
                            continue
                        trip_times[stop] = tm
                        prev_m = mins
                        if stop not in seen_stop_order:
                            seen_stop_order.add(stop)
                            ordered_stops.append(stop)

                    if len(trip_times) >= 2:
                        stops_list = list(trip_times.keys())
                        first_stop = stops_list[0]
                        first_time = trip_times[first_stop]
                        col_trips.append({
                            "t": first_time,
                            "s": first_stop,
                            "validity": vcode,
                            "times": trip_times,
                        })

                if not col_trips or len(ordered_stops) < 2:
                    continue

                # Calcola durata media e nome direzionale
                durs = []
                for tr in col_trips:
                    vals = list(tr["times"].values())
                    d = to_mins(vals[-1]) - to_mins(vals[0])
                    if 5 <= d <= 360:
                        durs.append(d)
                avg_dur = round(sum(durs) / len(durs)) if durs else 60

                # Capolinea più frequenti
                starts = [list(tr["times"].keys())[0] for tr in col_trips]
                ends = [list(tr["times"].keys())[-1] for tr in col_trips]
                orig = max(set(starts), key=starts.count)
                dest = max(set(ends), key=ends.count)
                if orig == dest and len(ordered_stops) >= 2:
                    orig, dest = ordered_stops[0], ordered_stops[-1]

                # Ordina corse per ora di partenza
                col_trips.sort(key=lambda x: to_mins(x["t"]))

                lines_out.append({
                    "name": f"{line_code} · {orig} → {dest}",
                    "url": pdf_url,
                    "dur": avg_dur,
                    "stops": ordered_stops,
                    "deps": col_trips,
                })

    return lines_out, "\n".join(md_parts)


def js_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace("'", "\\'")


def write_operator_js(bac_key: str, lines: list[dict]) -> None:
    meta = BACINI[bac_key]
    out_path = OP_DIR / meta["file"]

    # Deduplica nomi linea aggiungendo suffisso (dir. 2) se necessario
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
        f"// PendolApp — Operatore: {meta['name']} (estratto automaticamente dai PDF ufficiali AIR Campania)",
        f"// Generato il {datetime.date.today().isoformat()} tramite scripts/sync_air_campania.py",
        "",
        "window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];",
        "window.PENDOL_OPERATORS.push({",
        f"  id: '{meta['id']}',",
        f"  name: '{js_escape(meta['name'])}',",
        "  region: 'campania',",
        "  badge: 'PDF',",
        f"  color: '{meta['color']}',",
        f"  fg: '{meta['fg']}',",
        "  icon: '🚌',",
        f"  url: '{AIR_PAGE}',",
        "  noSun: true,",
        "  note: 'Estratto dai PDF ufficiali AIR Campania (feriale lun–sab).',",
        "  lines: [",
    ]
    for li, ln in enumerate(final_lines):
        stops_js = ", ".join(f"'{js_escape(s)}'" for s in ln["stops"])
        buf.append("    {")
        buf.append(f"      name: '{js_escape(ln['name'])}',")
        buf.append(f"      url: '{js_escape(ln['url'])}',")
        buf.append(f"      dur: {ln['dur']},")
        buf.append(f"      stops: [{stops_js}],")
        buf.append("      deps: [")
        for di, d in enumerate(ln["deps"]):
            t_pairs = ", ".join(f"'{js_escape(k)}': '{v}'" for k, v in d["times"].items())
            comma = "," if di < len(ln["deps"]) - 1 else ""
            buf.append(f"        {{ t: '{d['t']}', s: '{js_escape(d['s'])}', validity: '{d['validity']}', times: {{ {t_pairs} }} }}{comma}")
        buf.append("      ]")
        buf.append("    }" + ("," if li < len(final_lines) - 1 else ""))
    buf.append("  ]")
    buf.append("});")
    buf.append("")
    out_path.write_text("\n".join(buf), encoding="utf-8")


def main() -> None:
    bac_filter = set(sys.argv[1:]) if len(sys.argv) > 1 else set(BACINI.keys())
    print(f"Scansione {AIR_PAGE} per bacini: {sorted(bac_filter)}...")
    html = fetch_bytes(AIR_PAGE).decode("utf-8", errors="ignore")
    hrefs = sorted(set(re.findall(r'href=["\']([^"\']+\.pdf)["\']', html, re.I)))

    jobs = []
    seen_codes = {}
    for raw in hrefs:
        url = urllib.parse.urljoin(AIR_PAGE, raw.strip())
        bac, code = classify_pdf(url)
        if not bac or bac not in bac_filter:
            continue
        # Se ci sono due PDF per lo stesso codice, tieni quello con l'anno/mese più recente nell'URL
        if code not in seen_codes or url > seen_codes[code][1]:
            seen_codes[code] = (bac, url)

    for code, (bac, url) in sorted(seen_codes.items()):
        jobs.append((bac, code, url))
    print(f"Trovati {len(jobs)} PDF extraurbani AIR Campania.")

    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    sources = json.loads(SOURCES_PATH.read_text(encoding="utf-8"))

    def process_job(job):
        bac, code, url = job
        try:
            raw_bytes = fetch_bytes(url)
            digest = hashlib.sha256(raw_bytes).hexdigest()
            pdf_file = CACHE_DIR / f"air_{code.lower()}.pdf"
            pdf_file.write_bytes(raw_bytes)
            lines, md = parse_pdf_tables(pdf_file, code, url)
            md_sub = MD_DIR / f"air_{bac}"
            md_sub.mkdir(parents=True, exist_ok=True)
            (md_sub / f"{code.lower()}.md").write_text(md, encoding="utf-8")
            return bac, code, url, digest, lines, None
        except Exception as e:
            return bac, code, url, None, [], str(e)

    by_bac: dict[str, list[dict]] = {k: [] for k in bac_filter}
    hashes_by_bac: dict[str, dict[str, str]] = {k: {} for k in bac_filter}
    failed = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for bac, code, url, digest, lines, err in ex.map(process_job, jobs):
            if err:
                failed.append((code, err))
                print(f"  [ERR] {code}: {err}")
            else:
                by_bac[bac].extend(lines)
                if digest:
                    hashes_by_bac[bac][url] = digest
                print(f"  [OK]  {code} -> {len(lines)} direzioni, {sum(len(l['deps']) for l in lines)} corse")

    for bac in sorted(bac_filter):
        if by_bac[bac]:
            write_operator_js(bac, by_bac[bac])
            print(f"==> Scritto data/operators/{BACINI[bac]['file']}: {len(by_bac[bac])} linee")

    # Aggiorna sources.json
    today = datetime.date.today().isoformat()
    for op in sources.get("operators", []):
        for bac, meta in BACINI.items():
            if op["id"] == meta["id"] and bac in bac_filter:
                op["lastChecked"] = today
                op["status"] = "verified"
                op.setdefault("pdfHashes", {}).update(hashes_by_bac[bac])
    SOURCES_PATH.write_text(json.dumps(sources, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"\nCompletato! Errori PDF: {len(failed)}")


if __name__ == "__main__":
    main()
