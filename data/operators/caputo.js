// PendolApp — Operatore: Caputo Bus (Irpinia — Napoli & Fisciano UniSa)
// Fonte: https://www.caputobus.it/ (PDF ufficiali TABELLA-NAPOLI.pdf e TABELLA-FISCIANO.pdf)

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'caputo',
  name: 'Caputo Bus',
  region: 'campania',
  badge: 'PDF',
  color: '#FCE7F3',
  fg: '#9D174D',
  icon: '🚌',
  url: 'https://www.caputobus.it/',
  noSun: true,
  note: 'Dal lunedì al venerdì (Irpinia ↔ Avellino ↔ Napoli / Fisciano UniSa).',
  lines: [
    {
      name: 'CAP · S.Andrea di Conza → Lioni → Avellino → Napoli Centrale',
      url: 'https://www.caputobus.it/images/PDF/TABELLA-NAPOLI.pdf',
      dur: 140,
      stops: ['Sant\'Andrea di Conza', 'Conza della Campania', 'Lioni', 'Nusco', 'Montella', 'Montemarano', 'Volturara Irpina', 'Avellino', 'Mercogliano', 'Napoli Centrale', 'Napoli Centro Direzionale'],
      deps: [
        { t: '05:45', s: 'Sant\'Andrea di Conza', validity: 'A6', times: { 'Sant\'Andrea di Conza': '05:45', 'Conza della Campania': '05:50', 'Lioni': '06:15', 'Nusco': '06:23', 'Montella': '06:30', 'Montemarano': '06:45', 'Volturara Irpina': '06:55', 'Avellino': '07:05', 'Mercogliano': '07:20', 'Napoli Centrale': '08:05', 'Napoli Centro Direzionale': '08:15' } }
      ]
    },
    {
      name: 'CAP · Napoli Centrale → Avellino → Lioni → S.Andrea di Conza',
      url: 'https://www.caputobus.it/images/PDF/TABELLA-NAPOLI.pdf',
      dur: 145,
      stops: ['Napoli Centrale', 'Napoli Centro Direzionale', 'Mercogliano', 'Avellino', 'Volturara Irpina', 'Montemarano', 'Montella', 'Nusco', 'Lioni', 'Conza della Campania', 'Sant\'Andrea di Conza'],
      deps: [
        { t: '16:30', s: 'Napoli Centrale', validity: 'A6', times: { 'Napoli Centrale': '16:30', 'Napoli Centro Direzionale': '16:40', 'Mercogliano': '17:15', 'Avellino': '17:20', 'Volturara Irpina': '17:50', 'Montemarano': '18:00', 'Montella': '18:05', 'Nusco': '18:20', 'Lioni': '18:30', 'Conza della Campania': '18:50', 'Sant\'Andrea di Conza': '18:55' } }
      ]
    },
    {
      name: 'CAP · S.Andrea di Conza → Lioni → Calabritto → Fisciano (UniSa)',
      url: 'https://www.caputobus.it/images/PDF/TABELLA-FISCIANO.pdf',
      dur: 145,
      stops: ['Sant\'Andrea di Conza', 'Conza della Campania', 'Lioni', 'Calabritto', 'Fisciano'],
      deps: [
        { t: '05:45', s: 'Sant\'Andrea di Conza', validity: 'A6', times: { 'Sant\'Andrea di Conza': '05:45', 'Conza della Campania': '05:50', 'Lioni': '06:25', 'Calabritto': '06:45', 'Fisciano': '08:10' } }
      ]
    },
    {
      name: 'CAP · Fisciano (UniSa) → Calabritto → Lioni → S.Andrea di Conza',
      url: 'https://www.caputobus.it/images/PDF/TABELLA-FISCIANO.pdf',
      dur: 135,
      stops: ['Fisciano', 'Calabritto', 'Lioni', 'Conza della Campania', 'Sant\'Andrea di Conza'],
      deps: [
        { t: '14:20', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '14:20', 'Calabritto': '15:45', 'Lioni': '16:05', 'Conza della Campania': '16:25', 'Sant\'Andrea di Conza': '16:35' } }
      ]
    }
  ]
});
