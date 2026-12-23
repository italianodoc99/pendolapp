#!/usr/bin/env python3
"""
PendolApp — Generatore coordinate GPS dei nodi/comuni principali (data/stops_coords.js)
Combina coordinate verificate dell'Alto Casertano/Campania/Sannio/Irpinia/Lazio con le
coordinate estratte dai GTFS in .cache/gtfs/ per la Mappa Nodi (Opzione A) e la
ricerca intelligente nei comuni vicini entro un raggio (5/10/15/25 km).
"""

import csv
import io
import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GTFS_DIR = ROOT / ".cache" / "gtfs"
OUT_PATH = ROOT / "data" / "stops_coords.js"

# Coordinate verificate dei nodi/comuni principali (Campania, Alto Casertano, Sannio, Irpinia, Molise, Lazio)
VERIFIED_COORDS = {
    # Alto Casertano & Matese
    "Piedimonte Matese": [41.3556, 14.3717],
    "Alife": [41.3292, 14.3311],
    "Dragoni": [41.2692, 14.3008],
    "Dragoni (EWA Telesina)": [41.2535, 14.2890],
    "Alvignano": [41.2422, 14.3408],
    "Caiazzo": [41.1781, 14.3672],
    "Piana di Monte Verna": [41.1683, 14.3314],
    "San Leucio": [41.1003, 14.3164],
    "Raviscanina": [41.3717, 14.2442],
    "S.Angelo d'Alife Centro": [41.3672, 14.2597],
    "S.Angelo d'Alife Bivio": [41.3610, 14.2640],
    "Quattroventi": [41.3445, 14.2055],
    "Ailano": [41.3894, 14.2067],
    "Valle Agricola": [41.4222, 14.2508],
    "Pratella": [41.4017, 14.1794],
    "Prata Sannita": [41.4306, 14.2044],
    "Fontegreca": [41.4517, 14.1819],
    "Ciorlano": [41.4667, 14.1567],
    "Capriati a Volturno": [41.4669, 14.1489],
    "Gallo Matese": [41.4650, 14.2225],
    "Letino": [41.4514, 14.2519],
    "Vallelunga": [41.4820, 14.2050],
    "Baia e Latina": [41.3056, 14.2508],
    "San Potito Sannitico": [41.3358, 14.3958],
    "Gioia Sannitica": [41.3019, 14.4447],
    "San Gregorio Matese": [41.3853, 14.3747],
    "Castello Matese": [41.3669, 14.3822],
    "Formicola": [41.2136, 14.2347],
    "Liberi": [41.2244, 14.2817],
    "Pontelatone": [41.2019, 14.2564],
    "Pietravairano": [41.3292, 14.1672],
    "Vairano Scalo": [41.3186, 14.1328],
    "Caianello": [41.2981, 14.0861],
    "Teano": [41.2514, 14.0672],
    "Sparanise": [41.1869, 14.0956],
    "Calvi Risorta": [41.2189, 14.1292],
    "Pignataro Maggiore": [41.1792, 14.1706],
    "Vitulazio": [41.1636, 14.2156],
    "Sessa Aurunca": [41.2367, 13.9333],
    "Carinola": [41.1903, 13.9794],
    "Falciano del Massico": [41.1678, 13.9444],
    "Baia Domizia": [41.1867, 13.8069],
    "Mondragone": [41.1069, 13.8894],
    "Castel Volturno": [41.0508, 13.9247],
    "Pinetamare": [40.9869, 14.0006],
    "Villa Literno": [41.0086, 14.0725],
    # Caserta & Aversa
    "Caserta": [41.0694, 14.3319],
    "Santa Maria Capua Vetere": [41.0819, 14.2536],
    "Capua": [41.1061, 14.2144],
    "S.Angelo in Formis": [41.1194, 14.2547],
    "San Nicola la Strada": [41.0522, 14.3364],
    "Marcianise": [41.0319, 14.3006],
    "Maddaloni": [41.0378, 14.3842],
    "Maddaloni Inferiore": [41.0308, 14.3822],
    "Cancello": [40.9964, 14.4267],
    "Aversa": [40.9733, 14.2067],
    "Teverola": [41.0017, 14.2156],
    "Orta di Atella": [40.9686, 14.2683],
    # Napoli & Area Metropolitana
    "Napoli Centrale": [40.8528, 14.2725],
    "Napoli Piazza Garibaldi": [40.8525, 14.2697],
    "Napoli Corso Garibaldi": [40.8515, 14.2675],
    "Napoli Corso Meridionale": [40.8548, 14.2740],
    "Napoli Piazza Municipio": [40.8406, 14.2531],
    "Napoli Centro Direzionale": [40.8586, 14.2817],
    "Napoli Zona Ospedaliera": [40.8658, 14.2228],
    "Università Monte Sant'Angelo": [40.8386, 14.1856],
    "Piazzale Tecchio": [40.8256, 14.1917],
    "Aeroporto Capodichino": [40.8844, 14.2908],
    "Napoli Campi Flegrei": [40.8247, 14.1922],
    "Napoli Montesanto": [40.8475, 14.2456],
    "Afragola": [40.9228, 14.3106],
    "Napoli Afragola": [40.9358, 14.3264],
    "Casoria": [40.9061, 14.2906],
    "Cardito": [40.9417, 14.2969],
    "Caivano": [40.9497, 14.3075],
    "Acerra": [40.9450, 14.3711],
    "Casalnuovo": [40.9103, 14.3519],
    "Pomigliano d'Arco": [40.9106, 14.3878],
    "Nola": [40.9261, 14.5283],
    "Giugliano": [40.9286, 14.1956],
    "Pozzuoli": [40.8261, 14.1222],
    "Torre Annunziata": [40.7536, 14.4450],
    "Pompei": [40.7486, 14.5003],
    "Castellammare di Stabia": [40.6956, 14.4856],
    "Sorrento": [40.6263, 14.3758],
    "Sarno": [40.8128, 14.6186],
    # Sannio (Benevento)
    "Benevento": [41.1297, 14.7826],
    "San Giorgio del Sannio": [41.0725, 14.8489],
    "Telese Terme": [41.2206, 14.5297],
    "San Salvatore Telesino": [41.2361, 14.4969],
    "Faicchio": [41.2789, 14.4858],
    "Cerreto Sannita": [41.2856, 14.5597],
    "Guardia Sanframondi": [41.2547, 14.5944],
    "Montesarchio": [41.0644, 14.6406],
    "Sant'Agata dei Goti": [41.0894, 14.4981],
    "Airola": [41.0575, 14.5597],
    "Cervinara": [41.0222, 14.6147],
    # Irpinia (Avellino) & Salerno / UniSa
    "Avellino": [40.9142, 14.7906],
    "Mercogliano": [40.9236, 14.7428],
    "Lioni": [40.8781, 15.1889],
    "Conza della Campania": [40.8694, 15.3311],
    "Sant'Andrea di Conza": [40.8442, 15.3683],
    "Calitri": [40.9006, 15.4328],
    "Montella": [40.8469, 15.0197],
    "Grottaminarda": [41.0706, 15.0594],
    "Ariano Irpino": [41.1528, 15.0886],
    "Salerno": [40.6756, 14.7725],
    "Fisciano": [40.7717, 14.7911],
    "Lancusi": [40.7614, 14.7897],
    "Università di Salerno": [40.7717, 14.7911],
    # Molise & Lazio
    "Venafro": [41.4844, 14.0453],
    "Pozzilli": [41.5117, 14.0631],
    "Isernia": [41.5961, 14.2333],
    "Campobasso": [41.5603, 14.6628],
    "Cassino": [41.4906, 13.8314],
    "Frosinone": [41.6397, 13.3428],
    "Roma Tiburtina": [41.9103, 12.5306],
    "Roma Termini": [41.9009, 12.5020],
    "Roma Fiumicino": [41.7999, 12.2462],
}


def main():
    coords = dict(VERIFIED_COORDS)
    # Integra eventuali stazioni GTFS mancanti (solo treni/metro principali)
    for fname in ("trenitalia.zip", "eav.zip"):
        zp = GTFS_DIR / fname
        if not zp.exists():
            continue
        with zipfile.ZipFile(zp) as z:
            if "stops.txt" not in z.namelist():
                continue
            with z.open("stops.txt") as f:
                for r in csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig", errors="ignore")):
                    name = (r.get("stop_name") or "").strip()
                    if not name or name in coords:
                        continue
                    try:
                        lat, lon = round(float(r["stop_lat"]), 4), round(float(r["stop_lon"]), 4)
                    except (ValueError, KeyError):
                        continue
                    # Solo area Campania/confini per mantenere il file snello
                    if 40.35 <= lat <= 41.65 and 13.75 <= lon <= 15.55:
                        # Evita duplicati case-insensitive
                        if not any(k.lower() == name.lower() for k in coords):
                            # Limita a max 350 punti totali per leggerezza
                            if len(coords) < 350:
                                coords[name] = [lat, lon]

    lines = [
        "// PendolApp — Coordinate GPS dei nodi e comuni principali (Mappa Nodi + Ricerca Comuni Vicini)",
        "// Generato tramite scripts/build_stops_coords.py",
        "",
        "window.PENDOL_STOP_COORDS = " + json.dumps(coords, indent=2, ensure_ascii=False) + ";",
        "",
    ]
    OUT_PATH.write_text("\n".join(lines), encoding="utf-8")
    print(f"Scritto {OUT_PATH}: {len(coords)} nodi georeferenziati.")


if __name__ == "__main__":
    main()
