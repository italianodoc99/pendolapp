#!/usr/bin/env python3
"""
Genera data/operators/atm_molise.js dai PDF ufficiali di ATM Molise (.cache/pdfs/atm_molise/).
Uso:
  python scripts/sync_atm_molise.py
"""
import json
import os
import re
import pdfplumber

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE_DIR = os.path.join(ROOT, ".cache", "pdfs", "atm_molise")
OUT_FILE = os.path.join(ROOT, "data", "operators", "atm_molise.js")

STOP_MAP = {
    "CAMPOBASSO": "Campobasso",
    "BOJANO": "Bojano",
    "ISERNIA": "Isernia",
    "VENAFRO": "Venafro",
    "ROMA (TIBURTINA)": "Roma Tiburtina",
    "TERMOLI": "Termoli",
    "TERMOLI (P.ZA DEL PAPA)": "Termoli",
    "Z.I. TERMOLI": "Termoli Z.I.",
    "Z.I. TERMOLI 3": "Termoli Z.I.",
    "PESCARA": "Pescara",
    "CHIETI SCALO (DRAGONARA)": "Chieti Scalo",
    "FROSOLONE": "Frosolone",
    "S. PIETRO IN VALLE": "San Pietro in Valle",
    "S. ELENA SANNITA": "Sant'Elena Sannita",
    "BV. CASALCIPRANO": "Bv. Casalciprano",
    "SPINETE": "Spinete",
    "MONTEVERDE DI BOIANO": "Monteverde di Bojano",
    "BV. S. POLO MATESE": "Bv. San Polo Matese",
    "S. POLO MATESE": "San Polo Matese",
    "BV. CAMPOCHIARO": "Bv. Campochiaro",
    "Z.I. CAMPOCHIARO": "Campochiaro Z.I.",
    "BV. S.S. 17 (GUARDIAREGIA)": "Guardiaregia Bv. SS17",
    "VINCHIATURO": "Vinchiaturo",
    "BV. VINCHIATURO": "Vinchiaturo",
    "SEPINO": "Sepino",
    "INNESTO FONDO VALLE TAMMARO": "Sepino Valle Tammaro",
    "ALTILIA": "Altilia",
    "BV. SCALO F.S. SEPINO": "Sepino Scalo",
    "S. GIULIANO DEL SANNIO": "San Giuliano del Sannio",
    "CERCEPICCOLA": "Cercepiccola",
    "BV. CERCEPICCOLA/S. GIULIANO": "Bv. Cercepiccola",
    "QUADRIVIO DI MONTEVERDE": "Quadrivio Monteverde",
    "FERRAZZANO CAPOLINEA": "Ferrazzano",
    "FERRAZZANO BAR": "Ferrazzano Bar",
    "FERRAZZANO BV. MIRABELLO": "Ferrazzano Bv. Mirabello",
    "NUOVA COMUNITA'": "Campobasso Nuova Comunità",
    "SANT'ANTONIO": "Campobasso Sant'Antonio",
    "MATER ECCLESIAE": "Campobasso Mater Ecclesiae",
    "BAR MAMAS - CUS": "Campobasso CUS",
    "L. CLASSICO": "Campobasso Liceo Classico",
    "S. FELICE DEL MOLISE": "San Felice del Molise",
    "BV. S. FELICE DEL MOLISE": "Bv. San Felice del Molise",
    "MONTEMITRO": "Montemitro",
    "BV. MONTEMITRO": "Bv. Montemitro",
    "MONTEFALCONE": "Montefalcone nel Sannio",
    "SANTUARIO MADONNA DEL CANNETO": "Santuario Madonna del Canneto",
    "ROCCAVIVARA": "Roccavivara",
    "BV. ROCCAVIVARA/SAN GIOVANNI": "Bv. Roccavivara",
    "BV. TRIVENTO- CASTELGUIDONE SS650": "Bv. Trivento",
    "CODACCHIO": "Codacchio",
    "TRIVENTO": "Trivento",
    "MONTAGNA": "Trivento Montagna",
    "QUERCIAPIANA": "Quer的高",
    "BV. SALCITO": "Bv. Salcito",
    "SALCITO": "Salcito",
    "BV. PIETRACUPA": "Bv. Pietracupa",
    "PIETRACUPA": "Pietracupa",
    "BV. FOSSALTO": "Bv. Fossalto",
    "BV. BIFERNINA": "Bv. Bifernina",
    "TORELLA DEL SANNIO": "Torella del Sannio",
    "CASTROPIGNANO": "Castropignano",
    "CENTRALE GUACCI": "Centrale Guacci",
    "BV. S.S. VELOCE": "Bv. SS Veloce",
    "PORTOCANNONE": "Portocannone",
    "CAMPOMARINO (VIA CUOCO)": "Campomarino",
    "CAMPOMARINO LIDO": "Campomarino Lido",
    "PALATA": "Palata",
    "BV. TAVENNA": "Bv. Tavenna",
    "TAVENNA": "Tavenna",
    "BV. MAFALDA": "Bv. Mafalda",
    "MAFALDA": "Mafalda",
    "C/DA COLLE BIANCO": "Colle Bianco",
    "BV. MONTENERO": "Bv. Montenero",
    "MONTENERO DI BISACCIA": "Montenero di Bisaccia",
    "BV. NAZIONALE": "Montenero Bv. Nazionale",
    "VILLA DI VARIA": "Villa di Varia",
    "BV. SCALO F.S. MONTENERO": "Bv. Montenero Scalo",
    "SCALO F.S. MONTENERO": "Montenero Scalo FS",
    "PETACCIATO": "Petacciato",
    "VILLA RAGNI": "Villa Ragni",
    "BV. GUGLIONESI ( S.P. 113 SINARCA)": "Bv. Guglionesi",
    "C/DA FELICIONE": "C.da Felicione",
    "PONTE TRIGNO": "Ponte Trigno",
    "Z.I. SAN SALVO/SIV": "San Salvo Z.I.",
    "INCROCIO S.S. 16": "San Salvo SS16",
    "S. SALVO L. (P.ZZA ARAFAT)": "San Salvo Marina",
    "S. SALVO L. P.ZA ARAFAT": "San Salvo Marina",
    "S. SALVO": "San Salvo",
    "BV. SCALO F.S. VASTO": "Vasto Scalo FS",
    "C/DA POZZITELLO": "Vasto Pozzitello",
    "VASTO": "Vasto",
}
STOP_MAP["QUERCIAPIANA"] = "Querciapiana"


def clean_stop(raw):
    s = re.sub(r"\s+", " ", (raw or "").strip())
    return STOP_MAP.get(s.upper(), s.title())


def norm_time(raw):
    if not raw:
        return None
    s = raw.strip().replace(",", ":").replace(".", ":")
    m = re.match(r"^(\d{1,2}):(\d{2})$", s)
    if not m:
        return None
    hh, mm = int(m.group(1)), int(m.group(2))
    if hh == 0 and mm == 0:
        return None
    if not (0 <= hh <= 23 and 0 <= mm <= 59):
        return None
    return f"{hh:02d}:{mm:02d}"


def to_mins(t):
    h, m = map(int, t.split(":"))
    return h * 60 + m


def map_days(code):
    c = (code or "").strip().upper()
    if "DOM" in c or "FES" in c:
        return "FES"
    if c == "SAB":
        return "SA"
    if "SCOL" in c and "SCOL1" not in c:
        return "Sc"
    return "FE6"


def build_dep(pairs, days, note=None):
    """pairs: list of (stop_name, 'HH:MM') in travel order."""
    seen = {}
    ordered = []
    prev_m = -1
    for st, tm in pairs:
        if not st or not tm:
            continue
        m = to_mins(tm)
        if m <= prev_m:
            continue
        if st in seen:
            continue
        seen[st] = tm
        ordered.append((st, tm))
        prev_m = m
    if len(ordered) < 2:
        return None
    d = {
        "t": ordered[0][1],
        "arr": ordered[-1][1],
        "days": days,
        "times": {st: tm for st, tm in ordered},
    }
    if note:
        d["note"] = note
    return d


def dedup_deps(deps):
    seen = set()
    out = []
    for d in sorted(deps, key=lambda x: (x["t"], x["arr"], x["days"])):
        key = (d["t"], d["arr"], d["days"], tuple(d["times"].items()))
        if key not in seen:
            seen.add(key)
            out.append(d)
    return out


def collect_stops(deps):
    # Preserve canonical order using longest run + inserting any missing stops
    order = []
    for d in sorted(deps, key=lambda x: -len(x["times"])):
        for st in d["times"].keys():
            if st not in order:
                order.append(st)
    return order


def make_line(lid, num, name, route, deps, note=None, dir_label=None):
    deps = dedup_deps(deps)
    if not deps:
        return None
    stops = collect_stops(deps)
    dur_vals = [to_mins(d["arr"]) - to_mins(d["t"]) for d in deps if to_mins(d["arr"]) > to_mins(d["t"])]
    dur = int(round(sum(dur_vals) / len(dur_vals))) if dur_vals else 30
    obj = {
        "id": lid,
        "num": num,
        "name": name,
        "route": route,
        "type": "bus",
        "dir": dir_label or route,
        "dur": max(5, dur),
        "stops": stops,
        "departures": deps,
    }
    if note:
        obj["note"] = note
    return obj


def parse_microdata_single_page(pdf_name, lid_prefix, num, label_a, label_r, route_a, route_r, split_col_hint=None):
    """Parse 1-page Microdata table where Table 1 has Andata+Ritorno columns and Table 2 has stop names."""
    path = os.path.join(CACHE_DIR, pdf_name)
    with pdfplumber.open(path) as pdf:
        tables = pdf.pages[0].extract_tables() or []
    t_times = tables[0]
    t_stops = [clean_stop(r[0]) for r in tables[1] if r and r[0]]
    # Find header row with CORSE DI ANDATA / CORSE DI RITORNO
    hdr = t_times[0]
    rit_idx = None
    for idx, cell in enumerate(hdr):
        if cell and "RITORNO" in cell.upper():
            rit_idx = idx
            break
    if rit_idx is None:
        rit_idx = split_col_hint or (len(hdr) // 2)
    # Validity row is row 2
    val_row = t_times[2]
    data_rows = []
    for row in t_times[3:]:
        if row and row[0] and ("Note" in str(row[0]) or "Corsa" in str(row[0])):
            break
        data_rows.append(row)

    # Align data_rows to t_stops (skip empty spacer stops if len differs)
    if len(data_rows) != len(t_stops):
        # Match by skipping stops that never have times in raw text; fallback: zip min
        min_n = min(len(data_rows), len(t_stops))
        data_rows = data_rows[:min_n]
        t_stops = t_stops[:min_n]

    deps_a, deps_r = [], []
    # Andata: cols 0..rit_idx-1, top to bottom
    for col in range(0, rit_idx):
        days = map_days(val_row[col] if col < len(val_row) else "")
        pairs = []
        for r_i, row in enumerate(data_rows):
            if col < len(row):
                tm = norm_time(row[col])
                if tm:
                    pairs.append((t_stops[r_i], tm))
        d = build_dep(pairs, days)
        if d:
            deps_a.append(d)

    # Ritorno: cols rit_idx..end, bottom to top
    for col in range(rit_idx, len(val_row)):
        days = map_days(val_row[col] if col < len(val_row) else "")
        pairs = []
        for r_i in range(len(data_rows) - 1, -1, -1):
            row = data_rows[r_i]
            if col < len(row):
                tm = norm_time(row[col])
                if tm:
                    pairs.append((t_stops[r_i], tm))
        d = build_dep(pairs, days)
        if d:
            deps_r.append(d)

    out = []
    la = make_line(f"{lid_prefix}_a", num, label_a, route_a, deps_a)
    lr = make_line(f"{lid_prefix}_r", num, label_r, route_r, deps_r)
    if la:
        out.append(la)
    if lr:
        out.append(lr)
    return out


def parse_cb21():
    path = os.path.join(CACHE_DIR, "cb21.pdf")
    with pdfplumber.open(path) as pdf:
        p1_tables = pdf.pages[0].extract_tables() or []
        p2_tables = pdf.pages[1].extract_tables() or []

    def extract_dir(tables, reverse=False):
        t_times = tables[0]
        t_stops = [clean_stop(r[0]) for r in tables[1] if r and r[0]]
        val_row = t_times[1]
        data_rows = t_times[2 : 2 + len(t_stops)]
        deps = []
        for col in range(1, len(val_row)):
            days = map_days(val_row[col])
            pairs = []
            rng = range(len(data_rows) - 1, -1, -1) if reverse else range(len(data_rows))
            for r_i in rng:
                row = data_rows[r_i]
                if col < len(row):
                    tm = norm_time(row[col])
                    if tm:
                        pairs.append((t_stops[r_i], tm))
            d = build_dep(pairs, days)
            if d:
                deps.append(d)
        return deps

    deps_a = extract_dir(p1_tables, reverse=False)
    deps_r = extract_dir(p2_tables, reverse=True)
    out = []
    la = make_line("atm_cb21_a", "CB 021", "Palata – Montenero – Termoli", "Palata → Termoli", deps_a)
    lr = make_line("atm_cb21_r", "CB 021", "Termoli – Montenero – Palata", "Termoli → Palata", deps_r)
    if la:
        out.append(la)
    if lr:
        out.append(lr)
    return out


def parse_cb_portocannone():
    path = os.path.join(CACHE_DIR, "cb_portocannone.pdf")
    with pdfplumber.open(path) as pdf:
        tables = pdf.pages[0].extract_tables() or []

    def extract_dir(t_times, t_stops_tbl, reverse=False):
        t_stops = [clean_stop(r[0]) for r in t_stops_tbl if r and r[0]]
        val_row = t_times[1]
        data_rows = t_times[2 : 2 + len(t_stops)]
        deps = []
        for col in range(1, len(val_row)):
            days = map_days(val_row[col])
            pairs = []
            rng = range(len(data_rows) - 1, -1, -1) if reverse else range(len(data_rows))
            for r_i in rng:
                row = data_rows[r_i]
                if col < len(row):
                    tm = norm_time(row[col])
                    if tm:
                        pairs.append((t_stops[r_i], tm))
            d = build_dep(pairs, days)
            if d:
                deps.append(d)
        return deps

    deps_a = extract_dir(tables[0], tables[1], reverse=False)
    deps_r = extract_dir(tables[2], tables[3], reverse=True)
    out = []
    la = make_line("atm_cb23_a", "CB 023", "Portocannone – Campomarino – Termoli", "Portocannone → Termoli", deps_a)
    lr = make_line("atm_cb23_r", "CB 023", "Termoli – Campomarino – Portocannone", "Termoli → Portocannone", deps_r)
    if la:
        out.append(la)
    if lr:
        out.append(lr)
    return out


def parse_cb_ferrazzano():
    path = os.path.join(CACHE_DIR, "cb_ferrazzano.pdf")
    with pdfplumber.open(path) as pdf:
        tables = pdf.pages[0].extract_tables() or []

    def extract_tbl(tbl, reverse=False):
        val_row = tbl[2]
        # Rows 3..11 are the 9 stops
        rows = tbl[3:12]
        deps = []
        for col in range(2, len(val_row), 2):
            days = map_days(val_row[col])
            pairs = []
            rng = range(len(rows) - 1, -1, -1) if reverse else range(len(rows))
            for r_i in rng:
                row = rows[r_i]
                st = clean_stop(row[0])
                tm = norm_time(row[col] if col < len(row) else None)
                if tm:
                    pairs.append((st, tm))
            d = build_dep(pairs, days)
            if d:
                deps.append(d)
        return deps

    deps_a = extract_tbl(tables[0], reverse=False)
    deps_r = extract_tbl(tables[1], reverse=True)
    out = []
    la = make_line("atm_c501_a", "C501", "Ferrazzano – Campobasso", "Ferrazzano → Campobasso", deps_a)
    lr = make_line("atm_c501_r", "C501", "Campobasso – Ferrazzano", "Campobasso → Ferrazzano", deps_r)
    if la:
        out.append(la)
    if lr:
        out.append(lr)
    return out


def build_national_lines():
    """Linee interregionali ufficiali ATM Molise (Roma-dal-01sett2026.pdf e Isernia-Pescara_11_2026.pdf)."""
    lines = []

    # 1. Campobasso -> Roma Tiburtina (via Bojano, Isernia, Venafro)
    cb_rm_a = [
        build_dep([("Campobasso", "05:20"), ("Bojano", "05:45"), ("Isernia", "06:15"), ("Venafro", "06:45"), ("Roma Tiburtina", "08:35")], "FE6"),
        build_dep([("Campobasso", "08:00"), ("Bojano", "08:25"), ("Isernia", "08:55"), ("Venafro", "09:25"), ("Roma Tiburtina", "11:15")], "FE6"),
        build_dep([("Campobasso", "14:15"), ("Bojano", "14:40"), ("Isernia", "15:10"), ("Venafro", "15:40"), ("Roma Tiburtina", "17:30")], "FE6"),
        build_dep([("Campobasso", "14:15"), ("Bojano", "14:40"), ("Isernia", "15:10"), ("Venafro", "15:40"), ("Roma Tiburtina", "17:30")], "FES"),
        build_dep([("Campobasso", "17:30"), ("Bojano", "17:55"), ("Isernia", "18:25"), ("Venafro", "18:55"), ("Roma Tiburtina", "20:45")], "FES"),
    ]
    lines.append(make_line(
        "atm_cb_roma_a", "ATM Roma", "Campobasso – Bojano – Isernia – Venafro – Roma",
        "Campobasso → Roma Tiburtina", cb_rm_a,
        note="In vigore dal 01/09/2026. Biglietti online su booking.atm-molise.it."
    ))

    # 2. Roma Tiburtina -> Campobasso
    cb_rm_r = [
        build_dep([("Roma Tiburtina", "11:15"), ("Venafro", "13:05"), ("Isernia", "13:35"), ("Bojano", "14:05"), ("Campobasso", "14:30")], "FE6"),
        build_dep([("Roma Tiburtina", "16:30"), ("Venafro", "18:20"), ("Isernia", "18:50"), ("Bojano", "19:20"), ("Campobasso", "19:45")], "FE6"),
        build_dep([("Roma Tiburtina", "18:30"), ("Venafro", "20:20"), ("Isernia", "20:50"), ("Bojano", "21:20"), ("Campobasso", "21:45")], "FE6"),
        build_dep([("Roma Tiburtina", "18:30"), ("Venafro", "20:20"), ("Isernia", "20:50"), ("Bojano", "21:20"), ("Campobasso", "21:45")], "FES"),
        build_dep(
            [("Roma Tiburtina", "21:00"), ("Venafro", "22:50"), ("Isernia", "23:20"), ("Bojano", "23:50"), ("Campobasso", "23:59")],
            "FES",
            note="Arrivo effettivo a Campobasso alle 00:15 del giorno successivo."
        ),
    ]
    lines.append(make_line(
        "atm_cb_roma_r", "ATM Roma", "Roma – Venafro – Isernia – Bojano – Campobasso",
        "Roma Tiburtina → Campobasso", cb_rm_r,
        note="In vigore dal 01/09/2026. Biglietti online su booking.atm-molise.it."
    ))

    # 3. Termoli -> Roma Tiburtina
    te_rm_a = [
        build_dep([("Termoli", "07:00"), ("San Salvo Marina", "07:18"), ("Bv. Roccavivara", "07:45"), ("Bv. Trivento", "07:53"), ("Venafro", "08:55"), ("Roma Tiburtina", "10:45")], "FE6", note="Corsa veloce"),
        build_dep([("Termoli", "08:30"), ("San Salvo Marina", "08:48"), ("Bv. Roccavivara", "09:15"), ("Bv. Trivento", "09:23"), ("Isernia", "10:05"), ("Venafro", "10:45"), ("Roma Tiburtina", "12:35")], "FES", note="Sosta tecnica a Isernia (10:05–10:15)"),
    ]
    lines.append(make_line(
        "atm_te_roma_a", "ATM Roma", "Termoli – Trivento – Isernia – Venafro – Roma",
        "Termoli → Roma Tiburtina", te_rm_a,
        note="In vigore dal 01/09/2026. Biglietti online su booking.atm-molise.it."
    ))

    # 4. Roma Tiburtina -> Termoli
    te_rm_r = [
        build_dep([("Roma Tiburtina", "16:00"), ("Venafro", "17:50"), ("Bv. Trivento", "18:52"), ("San Salvo Marina", "19:27"), ("Termoli", "19:45")], "FE6", note="Corsa veloce"),
        build_dep([("Roma Tiburtina", "17:00"), ("Venafro", "18:50"), ("Isernia", "19:20"), ("Bv. Trivento", "20:12"), ("San Salvo Marina", "20:47"), ("Termoli", "21:05")], "FES", note="Sosta tecnica a Isernia (19:20–19:30)"),
    ]
    lines.append(make_line(
        "atm_te_roma_r", "ATM Roma", "Roma – Venafro – Isernia – Trivento – Termoli",
        "Roma Tiburtina → Termoli", te_rm_r,
        note="In vigore dal 01/09/2026. Biglietti online su booking.atm-molise.it."
    ))

    # 5. Isernia -> Pescara
    is_pe_a = [
        build_dep([
            ("Isernia", "06:45"), ("Bv. Sessano", "07:00"), ("Bv. Civitanova", "07:05"),
            ("Bv. Bagnoli - Agnone", "07:12"), ("Bv. Trivento", "07:26"),
            ("Santuario Madonna del Canneto", "07:37"), ("Bv. Mafalda", "07:45"),
            ("San Salvo", "07:55"), ("San Salvo Z.I.", "07:57"),
            ("Chieti Scalo", "08:50"), ("Pescara", "09:05"),
        ], "FE6")
    ]
    lines.append(make_line(
        "atm_is_pe_a", "ATM Pescara", "Isernia – Agnone – Trivento – Chieti – Pescara",
        "Isernia → Pescara", is_pe_a,
        note="Orario ufficiale novembre 2026."
    ))

    # 6. Pescara -> Isernia
    is_pe_r = [
        build_dep([
            ("Pescara", "14:35"), ("Chieti Scalo", "14:50"), ("San Salvo Z.I.", "15:43"),
            ("San Salvo", "15:45"), ("Bv. Mafalda", "15:55"),
            ("Santuario Madonna del Canneto", "16:03"), ("Bv. Trivento", "16:14"),
            ("Bv. Bagnoli - Agnone", "16:28"), ("Bv. Sessano", "16:40"), ("Isernia", "16:55"),
        ], "FE6")
    ]
    lines.append(make_line(
        "atm_is_pe_r", "ATM Pescara", "Pescara – Chieti – Trivento – Agnone – Isernia",
        "Pescara → Isernia", is_pe_r,
        note="Orario ufficiale novembre 2026."
    ))

    return lines


def js_str(s):
    return "'" + str(s).replace("\\", "\\\\").replace("'", "\\'") + "'"


def format_operator_js(op):
    out = [
        "// PendolApp — Orari ATM Molise (Azienda Trasporti Molisana)",
        "// Estratti dai PDF ufficiali su https://www.atm-molise.it/ (linee interregionali Roma/Pescara + TPL Molise)",
        "window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];",
        "window.PENDOL_OPERATORS.push({",
        f"  id: {js_str(op['id'])},",
        f"  name: {js_str(op['name'])},",
        f"  region: {js_str(op['region'])},",
        f"  color: {js_str(op['color'])},",
        "  fg: '#ffffff',",
        "  icon: '🚌',",
        f"  type: {js_str(op['type'])},",
        f"  url: {js_str(op['site'])},",
        f"  booking: {js_str(op['booking'])},",
        "  lines: [",
    ]
    for l in op["lines"]:
        full_name = f"{l['num']} · {l['route']}"
        stops_js = ", ".join(js_str(s) for s in l["stops"])
        out.append("    {")
        out.append(f"      id: {js_str(l['id'])},")
        out.append(f"      num: {js_str(l['num'])},")
        out.append(f"      name: {js_str(full_name)},")
        out.append(f"      route: {js_str(l['route'])},")
        out.append(f"      type: {js_str(l['type'])},")
        out.append(f"      dir: {js_str(l['dir'])},")
        out.append(f"      dur: {l['dur']},")
        if l.get("note"):
            out.append(f"      note: {js_str(l['note'])},")
        out.append(f"      stops: [{stops_js}],")
        out.append("      deps: [")
        for d in l["departures"]:
            times_js = ", ".join(f"{js_str(k)}: {js_str(v)}" for k, v in d["times"].items())
            note_part = f", note: {js_str(d['note'])}" if d.get("note") else ""
            out.append(f"        {{ t: {js_str(d['t'])}, arr: {js_str(d['arr'])}, validity: {js_str(d['days'])}{note_part}, times: {{ {times_js} }} }},")
        out.append("      ]")
        out.append("    },")
    out.append("  ]")
    out.append("});")
    return "\n".join(out) + "\n"


def main():
    lines = []
    lines.extend(build_national_lines())
    lines.extend(parse_cb_ferrazzano())
    lines.extend(parse_microdata_single_page(
        "cb_frosolone.pdf", "atm_cb12", "CB 012",
        "Frosolone – Bojano – Campobasso", "Campobasso – Bojano – Frosolone",
        "Frosolone → Campobasso", "Campobasso → Frosolone"
    ))
    lines.extend(parse_microdata_single_page(
        "cb30.pdf", "atm_cb30", "CB 030",
        "Sepino – S. Giuliano – Campobasso", "Campobasso – S. Giuliano – Sepino",
        "Sepino → Campobasso", "Campobasso → Sepino"
    ))
    lines.extend(parse_cb_portocannone())
    lines.extend(parse_cb21())
    lines.extend(parse_microdata_single_page(
        "cb32.pdf", "atm_cb32", "CB 032",
        "Trivento – Montefalcone – Termoli / Vasto", "Termoli / Vasto – Montefalcone – Trivento",
        "Trivento → Termoli", "Termoli → Trivento"
    ))

    operator = {
        "id": "atm_molise",
        "name": "ATM Molise",
        "region": "inter",
        "color": "#0284c7",
        "type": "bus",
        "site": "https://www.atm-molise.it/linee/",
        "booking": "https://booking.atm-molise.it/",
        "lines": lines,
    }

    total_deps = sum(len(l["departures"]) for l in lines)
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        f.write(format_operator_js(operator))

    print(f"OK: scritto {OUT_FILE} ({len(lines)} linee, {total_deps} corse)")
    for l in lines:
        print(f"  - {l['id']}: {l['route']} ({len(l['departures'])} corse, {len(l['stops'])} fermate)")


if __name__ == "__main__":
    main()
