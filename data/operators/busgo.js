// PendolApp — Operatore: BusGo (Royal Trasp Srls) — Sannio / Alto Casertano ↔ Roma Tiburtina / Fiumicino
// Fonte: https://www.busgo.it/orari-corse (estratto da busgo.it/tickets)

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'busgo',
  name: 'BusGo (Royal Trasp)',
  region: 'inter',
  badge: 'Web',
  color: '#DCFCE7',
  fg: '#166534',
  icon: '🚌',
  url: 'https://www.busgo.it/orari-corse',
  note: 'Collegamenti Sannio / Alto Casertano (Dragoni, Telese, Caianello) ↔ Roma Tiburtina & Aeroporto Fiumicino.',
  lines: [
    {
      name: 'BG · S.Giorgio del Sannio → Benevento → Telese → Dragoni (EWA Telesina) → Caianello → Roma Tiburtina → Fiumicino',
      url: 'https://www.busgo.it/tickets?trip_type=one_way&pickup=4&destination=8',
      dur: 240,
      stops: ['San Giorgio del Sannio', 'Benevento', 'Telese Terme', 'Dragoni (EWA Telesina)', 'Caianello', 'Roma Tiburtina', 'Roma Fiumicino'],
      deps: [
        { t: '04:30', s: 'San Giorgio del Sannio', times: { 'San Giorgio del Sannio': '04:30', 'Benevento': '04:40', 'Telese Terme': '05:15', 'Dragoni (EWA Telesina)': '05:30', 'Caianello': '05:45', 'Roma Tiburtina': '07:30', 'Roma Fiumicino': '08:30' } },
        { t: '05:20', s: 'San Giorgio del Sannio', times: { 'San Giorgio del Sannio': '05:20', 'Benevento': '05:35', 'Telese Terme': '06:10', 'Dragoni (EWA Telesina)': '06:30', 'Caianello': '06:50', 'Roma Tiburtina': '08:35', 'Roma Fiumicino': '09:55' } },
        { t: '17:20', s: 'San Giorgio del Sannio', times: { 'San Giorgio del Sannio': '17:20', 'Benevento': '17:35', 'Telese Terme': '18:10', 'Dragoni (EWA Telesina)': '18:30', 'Caianello': '18:50', 'Roma Tiburtina': '20:35', 'Roma Fiumicino': '21:35' } }
      ]
    },
    {
      name: 'BG · Roma Fiumicino → Roma Tiburtina → Caianello → Baia e Latina → Dragoni (EWA Telesina) → Telese → Benevento',
      url: 'https://www.busgo.it/tickets?trip_type=one_way&pickup=8&destination=4',
      dur: 300,
      stops: ['Roma Fiumicino', 'Roma Tiburtina', 'Caianello', 'Baia e Latina', 'Dragoni (EWA Telesina)', 'Telese Terme', 'Benevento', 'San Giorgio del Sannio'],
      deps: [
        { t: '16:10', s: 'Roma Fiumicino', times: { 'Roma Fiumicino': '16:10', 'Roma Tiburtina': '17:45', 'Caianello': '19:45', 'Baia e Latina': '19:53', 'Dragoni (EWA Telesina)': '20:00', 'Telese Terme': '20:20', 'Benevento': '20:50', 'San Giorgio del Sannio': '21:20' } }
      ]
    }
  ]
});
