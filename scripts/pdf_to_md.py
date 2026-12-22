#!/usr/bin/env python3
"""
PendolApp — PDF/Web Timetable to Compact Markdown Converter (0 LLM tokens)
Progettato per ridurre al minimo il consumo di token degli agenti e gestire
PDF tabellari complessi (AIR Campania, EAV, Ferrazza, Angelino, COTRAL).

Esempi d'uso:
  # 1) Scopri tutti i link PDF su una pagina operatore
  python scripts/pdf_to_md.py --discover https://aircampania.it/orari-e-linee/ --filter 18-CE

  # 2) Scarica un PDF, controlla SHA-256 e converti in Markdown compatto
  python scripts/pdf_to_md.py --url https://.../18-CE.pdf --operator air --update-hash

  # 3) Converti un PDF già scaricato localmente
  python scripts/pdf_to_md.py --file ./orario.pdf --operator air

  # 4) Scopri e converti tutti i PDF di un operatore registrato in data/sources.json
  python scripts/pdf_to_md.py --from-sources air --filter 18-CE --update-hash
"""

import argparse
import datetime
import hashlib
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES_PATH = ROOT / "data" / "sources.json"
OUT_DIR = ROOT / "schedules_md"
CACHE_DIR = ROOT / ".cache" / "pdfs"

USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) PendolApp-ScheduleUpdater/1.0"
TIME_RE = re.compile(r"\b([01]?\d|2[0-3])[:.]([0-5]\d)\b")


def fetch_bytes(url: str, timeout: int = 30) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def slugify(text: str) -> str:
    text = urllib.parse.unquote(text)
    name = Path(urllib.parse.urlparse(text).path).stem or text
    slug = re.sub(r"[^a-zA-Z0-9_-]+", "_", name).strip("_").lower()
    return slug[:80] or "timetable"


def discover_pdf_links(page_url: str, filter_kw: str = "") -> list[dict]:
    html = fetch_bytes(page_url).decode("utf-8", errors="ignore")
    hrefs = re.findall(r'href=["\']([^"\']+)["\']', html, flags=re.IGNORECASE)
    seen = set()
    results = []
    kw = filter_kw.lower().strip()
    for raw in hrefs:
        abs_url = urllib.parse.urljoin(page_url, raw.strip())
        low = abs_url.lower()
        if ".pdf" not in low:
            continue
        if kw and kw not in low:
            continue
        if abs_url in seen:
            continue
        seen.add(abs_url)
        results.append({"url": abs_url, "slug": slugify(abs_url)})
    return results


def normalize_cell(val: str) -> str:
    if not val:
        return ""
    s = re.sub(r"\s+", " ", str(val)).strip()
    # Normalizza 06.30 -> 06:30 per coerenza con PendolApp
    s = TIME_RE.sub(lambda m: f"{int(m.group(1)):02d}:{m.group(2)}", s)
    return s.replace("|", "/")


def cluster_words_to_rows(words: list[dict], y_tol: float = 3.5) -> list[list[dict]]:
    if not words:
        return []
    words_sorted = sorted(words, key=lambda w: (round(w["top"] / y_tol), w["x0"]))
    rows = []
    current_row = [words_sorted[0]]
    current_y = words_sorted[0]["top"]
    for w in words_sorted[1:]:
        if abs(w["top"] - current_y) <= y_tol:
            current_row.append(w)
        else:
            rows.append(sorted(current_row, key=lambda x: x["x0"]))
            current_row = [w]
            current_y = w["top"]
    if current_row:
        rows.append(sorted(current_row, key=lambda x: x["x0"]))
    return rows


def rows_to_aligned_table(rows: list[list[dict]], x_gap: float = 12.0) -> list[list[str]]:
    """Ricostruisce celle per PDF senza bordi (tipico di AIR Campania)."""
    # Prima unisci parole vicine sulla stessa riga in "segmenti"
    seg_rows = []
    all_x = []
    for row in rows:
        segs = []
        for w in row:
            txt = w["text"].strip()
            if not txt:
                continue
            if segs and (w["x0"] - segs[-1]["x1"]) < x_gap:
                segs[-1]["text"] += " " + txt
                segs[-1]["x1"] = max(segs[-1]["x1"], w["x1"])
            else:
                segs.append({"x0": w["x0"], "x1": w["x1"], "text": txt})
        if segs:
            seg_rows.append(segs)
            for s in segs:
                all_x.append(s["x0"])

    if not seg_rows:
        return []

    # Calcola colonne raggruppando le coordinate x0
    all_x.sort()
    col_anchors = []
    for x in all_x:
        if not col_anchors or (x - col_anchors[-1]) > 18.0:
            col_anchors.append(x)

    # Limita a max 30 colonne per evitare tabelle esplose
    if len(col_anchors) > 30:
        return [[" ".join(s["text"] for s in segs)] for segs in seg_rows]

    table = []
    for segs in seg_rows:
        row_cells = [""] * len(col_anchors)
        for s in segs:
            idx = min(range(len(col_anchors)), key=lambda i: abs(col_anchors[i] - s["x0"]))
            cell = normalize_cell(s["text"])
            row_cells[idx] = (row_cells[idx] + " " + cell).strip() if row_cells[idx] else cell
        if any(row_cells):
            table.append(row_cells)
    return table


def format_md_table(table: list[list[str]]) -> str:
    cleaned = []
    for row in table:
        cells = [normalize_cell(c) for c in row]
        if any(cells):
            cleaned.append(cells)
    if not cleaned:
        return ""
    max_cols = max(len(r) for r in cleaned)
    # Rimuovi colonne completamente vuote
    padded = [r + [""] * (max_cols - len(r)) for r in cleaned]
    keep_cols = [c for c in range(max_cols) if any(r[c] for r in padded)]
    if not keep_cols:
        return ""
    compact = [[r[c] for c in keep_cols] for r in padded]
    lines = []
    lines.append("| " + " | ".join(compact[0]) + " |")
    lines.append("| " + " | ".join(["---"] * len(keep_cols)) + " |")
    for r in compact[1:]:
        lines.append("| " + " | ".join(r) + " |")
    return "\n".join(lines)


def extract_pdf_to_markdown(pdf_path: Path, source_ref: str, digest: str) -> str:
    sections = []
    page_count = 0

    try:
        import pdfplumber  # type: ignore

        with pdfplumber.open(str(pdf_path)) as pdf:
            page_count = len(pdf.pages)
            for idx, page in enumerate(pdf.pages, start=1):
                page_md = [f"## Pagina {idx}"]
                # 1) Prova estrazione tabelle con linee esplicite
                tables = page.extract_tables() or []
                good_tables = [t for t in tables if t and len(t) >= 2 and max(len(r) for r in t) >= 3]

                if good_tables:
                    for ti, tbl in enumerate(good_tables, start=1):
                        md_t = format_md_table(tbl)
                        if md_t:
                            page_md.append(f"### Tabella {ti}\n{md_t}")
                else:
                    # 2) Fallback robusto a coordinate X/Y (ideale per PDF AIR Campania senza bordi)
                    words = page.extract_words(keep_blank_chars=False, use_text_flow=False)
                    rows = cluster_words_to_rows(words, y_tol=3.5)
                    aligned = rows_to_aligned_table(rows)
                    md_t = format_md_table(aligned)
                    if md_t:
                        page_md.append(md_t)
                    else:
                        txt = page.extract_text() or ""
                        page_md.append("```text\n" + txt.strip() + "\n```")
                sections.append("\n\n".join(page_md))
    except ImportError:
        try:
            import fitz  # type: ignore  # PyMuPDF

            doc = fitz.open(str(pdf_path))
            page_count = len(doc)
            for idx, page in enumerate(doc, start=1):
                txt = page.get_text("text")
                sections.append(f"## Pagina {idx}\n\n```text\n{txt.strip()}\n```")
        except ImportError:
            try:
                from pypdf import PdfReader  # type: ignore

                reader = PdfReader(str(pdf_path))
                page_count = len(reader.pages)
                for idx, page in enumerate(reader.pages, start=1):
                    txt = page.extract_text() or ""
                    sections.append(f"## Pagina {idx}\n\n```text\n{txt.strip()}\n```")
            except ImportError:
                sys.stderr.write(
                    "ERRORE: nessuna libreria PDF installata.\n"
                    "Installa le dipendenze con: pip install -r scripts/requirements.txt\n"
                )
                sys.exit(2)

    now_iso = datetime.datetime.now().isoformat(timespec="seconds")
    header = (
        f"---\n"
        f"source: {source_ref}\n"
        f"sha256: {digest}\n"
        f"pages: {page_count}\n"
        f"extracted_at: {now_iso}\n"
        f"---\n\n"
        f"# Orario estratto: {pdf_path.name}\n\n"
    )
    return header + "\n\n".join(sections) + "\n"


def load_sources() -> dict:
    if not SOURCES_PATH.exists():
        return {"operators": []}
    return json.loads(SOURCES_PATH.read_text(encoding="utf-8"))


def save_sources(data: dict) -> None:
    SOURCES_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def process_one(
    operator_id: str,
    pdf_url: str | None,
    local_file: Path | None,
    force: bool,
    update_hash: bool,
) -> str:
    sources = load_sources()
    op_entry = next((o for o in sources.get("operators", []) if o["id"] == operator_id), None)
    hashes = op_entry.get("pdfHashes", {}) if op_entry else {}

    if pdf_url:
        raw = fetch_bytes(pdf_url)
        digest = sha256_bytes(raw)
        key = pdf_url
        if not force and hashes.get(key) == digest:
            print(f"[UNCHANGED] {pdf_url} (sha256={digest[:12]})")
            return "unchanged"
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        slug = slugify(pdf_url)
        pdf_path = CACHE_DIR / f"{operator_id}_{slug}.pdf"
        pdf_path.write_bytes(raw)
        source_ref = pdf_url
    else:
        assert local_file is not None
        raw = local_file.read_bytes()
        digest = sha256_bytes(raw)
        key = local_file.name
        if not force and hashes.get(key) == digest:
            print(f"[UNCHANGED] {local_file} (sha256={digest[:12]})")
            return "unchanged"
        slug = slugify(local_file.name)
        pdf_path = local_file
        source_ref = str(local_file)

    md_content = extract_pdf_to_markdown(pdf_path, source_ref, digest)
    out_dir = OUT_DIR / operator_id
    out_dir.mkdir(parents=True, exist_ok=True)
    md_path = out_dir / f"{slug}.md"
    md_path.write_text(md_content, encoding="utf-8")
    print(f"[UPDATED] {md_path.relative_to(ROOT)} (sha256={digest[:12]})")

    if update_hash and op_entry is not None:
        op_entry.setdefault("pdfHashes", {})[key] = digest
        op_entry["lastChecked"] = datetime.date.today().isoformat()
        save_sources(sources)

    return "updated"


def main() -> None:
    parser = argparse.ArgumentParser(description="Converte PDF orari in Markdown compatto per PendolApp.")
    parser.add_argument("--discover", help="URL pagina operatore da cui elencare tutti i link PDF")
    parser.add_argument("--url", help="URL diretto di un PDF orario da scaricare e convertire")
    parser.add_argument("--file", help="Percorso locale di un PDF da convertire")
    parser.add_argument("--from-sources", dest="from_sources", help="ID operatore in data/sources.json da scansionare")
    parser.add_argument("--operator", default="misc", help="ID operatore per cartella output e cache hash")
    parser.add_argument("--filter", default="", help="Filtra URL PDF per sottostringa (es. 18-CE)")
    parser.add_argument("--force", action="store_true", help="Riconverti anche se SHA-256 non è cambiato")
    parser.add_argument("--update-hash", action="store_true", help="Aggiorna pdfHashes in data/sources.json")
    args = parser.parse_args()

    if args.discover:
        links = discover_pdf_links(args.discover, args.filter)
        print(json.dumps(links, indent=2, ensure_ascii=False))
        return

    if args.from_sources:
        sources = load_sources()
        op = next((o for o in sources.get("operators", []) if o["id"] == args.from_sources), None)
        if not op:
            sys.stderr.write(f"Operatore '{args.from_sources}' non trovato in data/sources.json\n")
            sys.exit(1)
        for u in op.get("urls", []):
            if u.lower().endswith(".pdf"):
                process_one(op["id"], u, None, args.force, args.update_hash)
            else:
                links = discover_pdf_links(u, args.filter)
                print(f"[DISCOVER] {u} -> {len(links)} PDF trovati")
                for lk in links:
                    process_one(op["id"], lk["url"], None, args.force, args.update_hash)
        return

    if args.url:
        process_one(args.operator, args.url, None, args.force, args.update_hash)
        return

    if args.file:
        process_one(args.operator, None, Path(args.file), args.force, args.update_hash)
        return

    parser.print_help()


if __name__ == "__main__":
    main()
