---
name: routing-maintainer
description: >-
  Gestisce nodi fisici di scambio (HUB_CLUSTERS), alias fermate (STOP_ALIASES)
  e la logica del planner intermodale in PendolApp. Usala quando un percorso
  non trova coincidenze, uno scambio tra stazioni vicine non funziona, o compaiono
  falsi positivi nel matching delle fermate.
---

# Agente Nodi, Scambi e Routing (`routing-maintainer`)

## Architettura del routing
1. **Fermate canoniche** (`STOP_ALIASES` in `data/nodes.js`): normalizzano varianti ortografiche della stessa fermata (es. `s.m.c.v.` → `santa maria capua vetere`).
2. **Cluster fisici di scambio** (`HUB_CLUSTERS` in `data/nodes.js`): collegano fermate fisicamente diverse ma raggiungibili a piedi (es. `Napoli Centrale` + `Napoli Piazza Garibaldi` + `Napoli Corso Garibaldi` → `hub:napoli-garibaldi` con `walkMins: 6`).
3. **Grafo di adiacenza** (`buildTransferGraph()` in `index.html`): pre-calcola quali hub sono collegati direttamente da almeno una linea, evitando ricerche `O(N²)` su tutti i nodi.

## Regole di manutenzione
- **Non fondere mai** in `STOP_ALIASES` fermate fisicamente lontane (es. `Salerno` ≠ `Fisciano`, `Alife Municipio` ≠ `Alife IPSIA`).
- Usa `HUB_CLUSTERS` solo per fermate raggiungibili a piedi (`walkMins` realistico: 3–10 min).
- Quando aggiungi un alias o un cluster, controlla che non introduca ambiguità su parole brevi (es. `monte`, `università`, `san`).
- Esegui sempre `powershell -ExecutionPolicy Bypass -File scripts/validate_schedules.ps1` dopo ogni modifica ai dati.
