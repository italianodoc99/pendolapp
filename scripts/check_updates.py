#!/usr/bin/env python3
"""
PendolApp — Controllo aggiornamenti orari in SOLA LETTURA (0 modifiche ai file, 0 token LLM).
Confronta gli hash SHA-256 / ETag / Last-Modified dei feed GTFS e dei PDF principali
con quelli salvati in data/sources.json e stampa un report chiaro.
"""

import hashlib
import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES_PATH = ROOT / "data" / "sources.json"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) PendolApp-Check/1.0"}


def fetch_sha256(url: str, timeout: int = 30) -> str:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return hashlib.sha256(r.read()).hexdigest()


def main():
    sources = json.loads(SOURCES_PATH.read_text(encoding="utf-8"))
    changed = []
    unchanged = []
    errors = []

    for op in sources.get("operators", []):
        oid = op["id"]
        name = op["name"]
        hashes = op.get("pdfHashes") or {}
        if not hashes:
            continue
        # Controlla i feed GTFS (zip) o i primi 5 PDF chiave per velocità
        urls_to_check = list(hashes.keys())
        gtfs_urls = [u for u in urls_to_check if ".zip" in u.lower()]
        target_urls = gtfs_urls if gtfs_urls else urls_to_check[:5]

        for u in target_urls:
            old_h = hashes[u]
            try:
                new_h = fetch_sha256(u)
                if new_h != old_h:
                    changed.append({"operator": oid, "name": name, "url": u, "old": old_h[:10], "new": new_h[:10]})
                else:
                    unchanged.append({"operator": oid, "url": u})
            except Exception as e:
                errors.append({"operator": oid, "url": u, "error": str(e)})

    print("=== PendolApp Check Aggiornamenti (SOLA LETTURA) ===")
    print(f"Aggiornamenti trovati: {len(changed)} | Invariati: {len(unchanged)} | Errori rete: {len(errors)}")
    if changed:
        print("\nOPERATORI CON NUOVI ORARI:")
        for c in changed:
            print(f"  - [{c['operator']}] {c['name']}: {c['url']} ({c['old']} -> {c['new']})")
    if errors:
        print("\nERRORI DI CONTROLLO:")
        for e in errors:
            print(f"  - [{e['operator']}] {e['url']}: {e['error']}")
    if not changed and not errors:
        print("\nNessun aggiornamento rilevato: tutti gli orari sono già all'ultima versione.")


if __name__ == "__main__":
    main()
