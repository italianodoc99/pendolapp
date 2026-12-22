---
name: schedule-updater
description: >-
  Controlla i siti web degli operatori di trasporto (AIR Campania, EAV, Ferrazza,
  Angelino, ANM, Trenitalia, COTRAL o qualsiasi nuovo URL), scarica i PDF orari,
  li converte in Markdown compatto tramite scripts/pdf_to_md.py per risparmiare token,
  aggiorna i file data/operators/<id>.js e valida tutto automaticamente.
---

# Agente Aggiornamento Orari (`schedule-updater`)

Usa questa procedura ogni volta che l'utente chiede di controllare un sito operatore,
aggiungere un nuovo URL orari, o aggiornare uno o più operatori.

## Principio di risparmio token
- **NON leggere mai i PDF grezzi** con `read_file` se non in caso di emergenza (es. PDF scansionato come immagine).
- **NON leggere mai `index.html`** per aggiornare gli orari: modifica solo `data/operators/<id>.js` e `data/nodes.js`.
- Usa sempre `scripts/pdf_to_md.py` per scaricare, verificare l'hash SHA-256 e produrre Markdown compatto in `schedules_md/<operator>/`.

## Procedura passo-passo

### 1. Identifica l'operatore e l'URL
- Leggi `data/sources.json` per trovare l'operatore (`id`, `urls`, `outputFile`).
- Se l'utente ha fornito un nuovo sito/URL, aggiungilo in `data/sources.json` prima di procedere.

### 2. Scopri e converti i PDF in Markdown (0 token)
Su Windows usa Python (Miniconda `C:\Users\Lenovo\miniconda3\python.exe` oppure `python` se nel PATH; potrebbe richiedere esecuzione fuori sandbox per accesso a rete e a `miniconda3`):

```powershell
# A) Scopri i link PDF su una pagina operatore (opzionale: --filter "18-CE")
& 'C:\Users\Lenovo\miniconda3\python.exe' scripts/pdf_to_md.py --discover "<URL_PAGINA>" --filter "<FILTRO>"

# B) Scarica e converti un singolo PDF (salta automaticamente se SHA-256 invariato!)
& 'C:\Users\Lenovo\miniconda3\python.exe' scripts/pdf_to_md.py --url "<URL_PDF>" --operator "<OP_ID>" --update-hash

# C) Oppure scansiona tutti gli URL registrati in data/sources.json per l'operatore
& 'C:\Users\Lenovo\miniconda3\python.exe' scripts/pdf_to_md.py --from-sources "<OP_ID>" --filter "<FILTRO>" --update-hash
```

- Se lo script stampa `[UNCHANGED]`, **fermati per quel PDF**: non serve rileggerlo (0 token consumati).
- Se mancano `pdfplumber`/`requests`, installali una sola volta con:
  `& 'C:\Users\Lenovo\miniconda3\python.exe' -m pip install -r scripts/requirements.txt`

### 3. Leggi solo i Markdown aggiornati
- Leggi i file `.md` generati in `schedules_md/<operator>/` indicati con `[UPDATED]`.
- Per i PDF di **AIR Campania**:
  - Le tabelle hanno spesso codici validità in testa alle colonne: `A6`/`FE6` (lun–sab), `SA` (solo sabato), `Sc` (scolastico), `L` (solo lunedì), `FES`/`DOM` (festivo).
  - Verifica sempre che gli orari lungo una colonna siano **strettamente crescenti**; se una colonna è tagliata o ha un'inversione tipografica, segnalalo all'utente.
  - Separa sempre **andata** e **ritorno** in due linee distinte.

### 4. Aggiorna il file operatore e i nodi
- Aggiorna **solo** `data/operators/<id>.js` (rispettando lo schema `window.PENDOL_OPERATORS.push({...})`).
- Se l'operatore è nuovo e non ancora caricato in `index.html`, aggiungi `<script src="data/operators/<id>.js"></script>` nel blocco scripts di `index.html`.
- Se compaiono nuove fermate importanti di interscambio o varianti di nome, aggiornale in `data/nodes.js` (`HUB_CLUSTERS` / `STOP_ALIASES`).
- Aggiorna `status` (`"verified"` o `"partial"`) in `data/sources.json`.

### 5. Valida prima di rispondere
Esegui sempre il validatore deterministico:
```powershell
powershell -ExecutionPolicy Bypass -File scripts/validate_schedules.ps1
```
Se compaiono errori (orari non crescenti, duplicati, codici validità errati), correggili tutti e rilancia il validatore finché non restituisce `OK`.
