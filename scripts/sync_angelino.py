#!/usr/bin/env python3
"""
PendolApp — Sincronizzatore Angelino Trasporti (https://www.angelinobus.it/orari/)
Estrae automaticamente tutte le tabelle HTML (feriali e festive) incluse
Caserta <-> Napoli (M.S.A., Garibaldi, Municipio, Zona Ospedaliera),
Caserta <-> Fisciano (UniSa), Baia Domizia, Sessa Aurunca e Teano.
"""

import datetime
import html as html_lib
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "data" / "operators" / "angelino.js"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) PendolApp-ScheduleUpdater/1.0"}

PAGES = [
    ("/orari/caserta-napoli/feriale/", "ANG · Caserta → Napoli (FER)", True, False),
    ("/orari/caserta-napoli/festivo/", "ANG · Caserta → Napoli (DOM/FES)", False, True),
    ("/orari/napoli-caserta/feriale/", "ANG · Napoli → Caserta (FER)", True, False),
    ("/orari/napoli-caserta/festivo/", "ANG · Napoli → Caserta (DOM/FES)", False, True),
    ("/orari/caserta-fisciano/feriale/", "ANG · Caserta → Fisciano UniSa (FER)", True, False),
    ("/orari/fisciano-caserta/feriale/", "ANG · Fisciano UniSa → Caserta (FER)", True, False),
    ("/orari/caserta-baia-domizia/feriale/", "ANG · Caserta → Baia Domizia (FER)", True, False),
    ("/orari/baia-domizia-caserta/feriale/", "ANG · Baia Domizia → Caserta (FER)", True, False),
    ("/orari/sessa-aurunca-falciano-scalo/feriale/", "ANG · Sessa Aurunca → Falciano Scalo (FER)", True, False),
    ("/orari/falciano-scalo-sessa-aurunca/feriale/", "ANG · Falciano Scalo → Sessa Aurunca (FER)", True, False),
    ("/orari/teano-falciano-scalo/feriale/", "ANG · Teano → Falciano Scalo (FER)", True, False),
    ("/orari/falciano-scalo-teano/feriale/", "ANG · Falciano Scalo → Teano (FER)", True, False),
]

STOP_MAP = {
    "afragola": "Afragola",
    "cardito": "Cardito",
    "caivano": "Caivano",
    "casoria": "Casoria",
    "marcianise": "Marcianise",
    "san nicola la strada": "San Nicola la Strada",
    "caserta": "Caserta",
    "caserta nord": "Caserta",
    "caserta sud": "Caserta",
    "santa maria capua vetere": "Santa Maria Capua Vetere",
    "capua": "Capua",
    "sparanise": "Sparanise",
    "fisciano università": "Fisciano",
    "lancusi università": "Lancusi",
    "napoli corso garibaldi": "Napoli Corso Garibaldi",
    "napoli piazza municipio": "Napoli Piazza Municipio",
    "napoli piazza garibaldi": "Napoli Piazza Garibaldi",
    "napoli zona ospedaliera": "Napoli Zona Ospedaliera",
    "napoli monte sant'angelo": "Università Monte Sant'Angelo",
    "monte sant'angelo": "Università Monte Sant'Angelo",
    "università monte sant'angelo": "Università Monte Sant'Angelo",
    "napoli università monte sant'angelo": "Università Monte Sant'Angelo",
    "napoli univ. m.s.a.": "Università Monte Sant'Angelo",
    "baia domizia": "Baia Domizia",
    "sessa aurunca": "Sessa Aurunca",
    "teano": "Teano",
    "falciano": "Falciano del Massico",
    "falciano scalo": "Falciano del Massico",
    "carinola": "Carinola",
    "mondragone": "Mondragone",
}

TIME_RE = re.compile(r"\b([01]?\d|2[0-3]):([0-5]\d)\b")


def norm_stop(raw: str) -> str:
    s = html_lib.unescape(re.sub(r"\s+", " ", raw)).strip()
    low = s.lower()
    if low in STOP_MAP:
        return STOP_MAP[low]
    if "monte sant" in low or "m.s.a" in low:
        return "Università Monte Sant'Angelo"
    if "fisciano" in low:
        return "Fisciano"
    if "lancusi" in low:
        return "Lancusi"
    if "corso garibaldi" in low:
        return "Napoli Corso Garibaldi"
    if "municipio" in low:
        return "Napoli Piazza Municipio"
    if "zona ospedaliera" in low or "policlinico" in low:
        return "Napoli Zona Ospedaliera"
    if "caserta" in low:
        return "Caserta"
    return s.title() if s.isupper() else s


def to_mins(t: str) -> int:
    h, m = t.split(":")
    return int(h) * 60 + int(m)


def js_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace("'", "\\'")


def scrape_page(path: str, title: str, no_sun: bool, only_sun: bool) -> dict | None:
    url = "https://www.angelinobus.it" + path
    h = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20).read().decode("utf-8", errors="ignore")
    tables = re.findall(r"<table[\s\S]*?</table>", h, re.I)
    if not tables:
        return None
    tb = tables[0]
    rows = []
    for tr in re.findall(r"<tr[\s\S]*?</tr>", tb, re.I):
        cells = [html_lib.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", c))).strip()
                 for c in re.findall(r"<t[dh][\s\S]*?</t[dh]>", tr, re.I)]
        if cells:
            rows.append(cells)
    if len(rows) < 3:
        return None

    header = rows[0]
    ncols = max(len(r) for r in rows)
    deps = []
    ordered_stops = []
    seen_stops = set()
    durs = []

    for col in range(1, ncols):
        hdr = header[col].lower() if col < len(header) else ""
        # "non effettuata il sabato e ad agosto" -> Sc (periodo scolastico / lun-ven)
        validity = "Sc" if ("sabato" in hdr and "non effettuata" in hdr) else ("A6" if no_sun else "")
        times = {}
        prev_m = -1
        for r in rows[1:]:
            if col >= len(r):
                continue
            st = norm_stop(r[0])
            if not st:
                continue
            m = TIME_RE.search(r[col])
            if not m:
                continue
            tm = f"{int(m.group(1)):02d}:{m.group(2)}"
            mins = to_mins(tm)
            if st in times:
                continue
            if prev_m >= 0 and mins <= prev_m:
                continue
            times[st] = tm
            prev_m = mins
            if st not in seen_stops:
                seen_stops.add(st)
                ordered_stops.append(st)
        if len(times) >= 2:
            ks = list(times.keys())
            durs.append(to_mins(times[ks[-1]]) - to_mins(times[ks[0]]))
            d_obj = {"t": times[ks[0]], "s": ks[0], "times": times}
            if validity:
                d_obj["validity"] = validity
            deps.append(d_obj)

    if not deps:
        return None
    deps.sort(key=lambda x: to_mins(x["t"]))
    avg_dur = max(10, round(sum(durs) / len(durs))) if durs else 50
    return {
        "name": title,
        "url": url,
        "noSun": no_sun,
        "onlySun": only_sun,
        "dur": avg_dur,
        "stops": ordered_stops,
        "deps": deps,
    }


def main():
    lines = []
    for path, title, no_sun, only_sun in PAGES:
        try:
            ln = scrape_page(path, title, no_sun, only_sun)
            if ln:
                lines.append(ln)
                print(f"  [OK] {title}: {len(ln['deps'])} corse, {len(ln['stops'])} fermate")
            else:
                print(f"  [SKIP] {title}: nessuna corsa")
        except Exception as e:
            print(f"  [ERR] {title}: {e}")

    buf = [
        "// PendolApp — Operatore: Angelino Trasporti (estratto da angelinobus.it/orari/)",
        f"// Generato il {datetime.date.today().isoformat()} tramite scripts/sync_angelino.py",
        "",
        "window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];",
        "window.PENDOL_OPERATORS.push({",
        "  id: 'angelino',",
        "  name: 'Angelino Trasporti',",
        "  region: 'campania',",
        "  badge: 'Web',",
        "  color: '#FBEAF0',",
        "  fg: '#72243E',",
        "  icon: '🚌',",
        "  url: 'https://www.angelinobus.it/orari/',",
        "  note: 'Caserta ↔ Napoli (Garibaldi, Municipio, M.S.A., Zona Osp.), Caserta ↔ Fisciano UniSa, Baia Domizia, Sessa, Teano.',",
        "  lines: [",
    ]
    for li, ln in enumerate(lines):
        stops_js = ", ".join(f"'{js_escape(s)}'" for s in ln["stops"])
        buf.append("    {")
        buf.append(f"      name: '{js_escape(ln['name'])}',")
        buf.append(f"      url: '{js_escape(ln['url'])}',")
        if ln["noSun"]:
            buf.append("      noSun: true,")
        if ln["onlySun"]:
            buf.append("      onlySun: true,")
        buf.append(f"      dur: {ln['dur']},")
        buf.append(f"      stops: [{stops_js}],")
        buf.append("      deps: [")
        for di, d in enumerate(ln["deps"]):
            t_pairs = ", ".join(f"'{js_escape(k)}': '{v}'" for k, v in d["times"].items())
            val_part = f", validity: '{d['validity']}'" if d.get("validity") else ""
            comma = "," if di < len(ln["deps"]) - 1 else ""
            buf.append(f"        {{ t: '{d['t']}', s: '{js_escape(d['s'])}'{val_part}, times: {{ {t_pairs} }} }}{comma}")
        buf.append("      ]")
        buf.append("    }" + ("," if li < len(lines) - 1 else ""))
    buf.append("  ]")
    buf.append("});")
    buf.append("")
    OUT_PATH.write_text("\n".join(buf), encoding="utf-8")
    print(f"\nScritto {OUT_PATH}: {len(lines)} linee, {sum(len(l['deps']) for l in lines)} corse.")


if __name__ == "__main__":
    main()
