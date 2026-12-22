---
trigger: always_on
---

# Regole progetto PendolApp

## Architettura file (non leggere tutto `index.html` se non serve)
- `index.html`: UI, Firebase, motore di routing e chat. **NON contiene più i dati orari.**
- `data/nodes.js`: Registro unico di `HUB_CLUSTERS` (nodi fisici di scambio con `walkMins`), `STOP_ALIASES`, `EXTRA_HUBS`, `EXTRA_PLACES`.
- `data/operators/<id>.js`: Un file per operatore (`window.PENDOL_OPERATORS.push(...)`).
- `data/sources.json`: URL dei siti/PDF degli operatori e hash SHA-256 per l'aggiornamento incrementale.
- `scripts/pdf_to_md.py`: Converte PDF/pagine operatore in Markdown compatto in `schedules_md/` (0 token LLM).
- `scripts/validate_schedules.ps1` / `.py`: Validatore automatico degli orari.

## Convenzioni obbligatorie sugli orari
1. **Andata e ritorno sempre separati** in due oggetti linea distinti (`A → B` e `B → A`), mai `A ↔ B`.
2. **`dep.times` strettamente crescente**: ogni fermata successiva deve avere orario `HH:MM` maggiore della precedente.
3. **Nomi fermate canonici**: usare i nomi di `data/nodes.js`; se una fermata ha varianti, aggiungere l'alias in `STOP_ALIASES` o collegarla al nodo fisico in `HUB_CLUSTERS`.
4. **Validazione obbligatoria**: dopo qualsiasi modifica in `data/`, eseguire `powershell -ExecutionPolicy Bypass -File scripts/validate_schedules.ps1`.
5. **Nuovo operatore**: se si crea un nuovo `data/operators/<id>.js`, aggiungere il corrispondente `<script src="data/operators/<id>.js"></script>` in `index.html` prima dello `<script type="module">` principale.

## Sicurezza
- Usare sempre `escapeHtml()` per dati dinamici in `innerHTML` e `safeStr()` per attributi inline.
- Non committare mai file PDF grezzi nella repo (restano in `.cache/pdfs/`).
