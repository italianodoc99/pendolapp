# PendolApp — Mappa del codice

Architettura modulare (compatibile sia con HTTP/GitHub Pages sia con apertura locale `file://`, senza build step).

---

## Struttura file

| File / Cartella | Scopo |
|-----------------|-------|
| `index.html` | UI, CSS, Firebase (Auth/Firestore/Chat) e motore di routing intermodale |
| `data/nodes.js` | Registro unico di **Hub Clusters** (nodi fisici con `walkMins`), **STOP_ALIASES**, `EXTRA_HUBS`, `EXTRA_PLACES` |
| `data/stops_coords.js` | Coordinate GPS di 350 nodi/comuni principali (Mappa Nodi Opzione A + Ricerca Comuni Vicini) |
| `data/operators/<id>.js` | 17 operatori: `anm`, `eav`, `eav_bus`, `trenitalia`, `air_ce`, `air_bn`, `air_av`, `air_na`, `air_sa`, `ferrazza`, `eredi`, `angelino`, `atc`, `caputo`, `dimaio`, `busgo`, `community` |
| `data/sources.json` | Elenco URL ufficiali degli operatori + hash SHA-256 dei PDF/GTFS per aggiornamenti incrementali |
| `scripts/sync_gtfs.py` | Sincronizza i feed GTFS ufficiali (`ANM`, `EAV Ferro+Bus`, `Trenitalia Linea 2 + Regionali`) |
| `scripts/sync_air_campania.py` | Scarica e analizza tutti i PDF extraurbani AIR Campania (5 bacini, 0 token LLM) |
| `scripts/sync_angelino.py` | Estrae le tabelle HTML feriali e festive di Angelino (`Caserta↔Napoli`, `Caserta↔Fisciano`, ecc.) |
| `scripts/build_stops_coords.py` | Rigenera `data/stops_coords.js` da GTFS + coordinate verificate Alto Casertano/Campania |
| `scripts/pdf_to_md.py` | Converte PDF operatore in Markdown compatto in `schedules_md/` (0 token LLM) |
| `scripts/validate_schedules.ps1` / `.py` | Validatore automatico deterministico (monotonicità `times`, duplicati, codici `validity`, linee bidirezionali) |
| `.agents/rules/pendolapp.md` | Regole di progetto per gli agenti Antigravity |
| `.agents/skills/schedule-updater/SKILL.md` | Agente specializzato per controllare siti/PDF, convertire in Markdown e aggiornare gli orari |
| `.agents/skills/routing-maintainer/SKILL.md` | Agente specializzato per gestire nodi, cluster di scambio e alias |
| `sw.js` / `manifest.json` | Service Worker (network-first con cache cleanup) e manifest PWA |

---

## Screens HTML (`index.html`)

| `id` | Descrizione |
|------|-------------|
| `sc-home` | Home con CTA rapida verso `sc-search`, accesso diretto Chat con badge non letti, chip data e filtro "Vicino a me" attivi sui passaggi |
| `sc-search` | Planner multimodale (treni/bus + passaggi carpooling) con filtri cambi, attesa max, ora partenza e ordinamento |
| `sc-detail` | Dettaglio passaggio + mappa Leaflet |
| `sc-offer` | Form pubblica/modifica passaggio (con data e giorni settimanali) |
| `sc-my-rides` | I miei passaggi (driver) + conferma/rifiuto prenotazioni (con aggiornamento automatico posti) |
| `sc-bookings` | Le mie prenotazioni (rider) + recensioni |
| `sc-transit` | Orari mezzi verificati per operatore/regione |
| `sc-profile` | Profilo utente, verifica social, link rapido a Chat/Passaggi/Prenotazioni |
| `sc-chat` / `sc-chat-detail` | Lista chat e singola conversazione realtime |
| `sc-ocr` | Caricamento/segnalazione orari PDF |

---

## Motore di routing (`index.html` + `data/nodes.js`)

1. **Normalizzazione (`normalizeStop`)**: mappa varianti ortografiche tramite `PENDOL_NODES.STOP_ALIASES`.
2. **Cluster fisici (`HUB_CLUSTERS` / `nodeKey`)**: collega fermate fisicamente vicine (es. `Napoli Centrale`, `Napoli Piazza Garibaldi`, `Napoli Corso Garibaldi`, `Napoli Corso Meridionale`, `Garibaldi` → `hub:napoli-garibaldi` con `walkMins: 6`).
3. **Grafo di adiacenza (`getTransferGraph`)**: pre-calcola per data quali nodi sono raggiungibili direttamente da ciascun nodo, evitando il vecchio doppio loop `O(|HUBS|²)` nella Fase 5.
4. **Fasi di `buildJourneys(from, to, dateStr)`**:
   - Fase 1–2: diretti (ride / transit)
   - Fase 3–4: 1 cambio (`ride → transit`, `transit → transit`) usando `walkMins` del nodo di scambio
   - Fase 5a–5b: 2 cambi navigando solo nodi connessi nel grafo (`transferWait = Math.max(wait1, wait2)`)
   - I filtri UI (`filterCambi`, `filterWait`, `s-time`) sono applicati sulla copia in `_planJourneyFn` senza mai inquinare `window._journeyCache`.
5. **Autocomplete (`getAutocompletePlaces`)**: derivato automaticamente da `HUB_CLUSTERS`, fermate di `PENDOL_OPERATORS`, `EXTRA_PLACES` e passaggi reali.

---

## Aggiornamento orari con agente (risparmio token)

1. Aggiungi o aggiorna l'URL del sito operatore in `data/sources.json` (o passalo direttamente in chat).
2. Chiedi all'agente (che attiverà la skill `schedule-updater`):
   > *"Controlla gli orari di AIR Campania / `<URL>` e aggiorna gli orari"*
3. Lo script `scripts/pdf_to_md.py` scopre/scarica i PDF, controlla lo SHA-256 (salta quelli invariati a **0 token**) e converte quelli nuovi in Markdown compatto in `schedules_md/`.
4. L'agente aggiorna solo `data/operators/<id>.js` e valida con:
   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts/validate_schedules.ps1
   ```
