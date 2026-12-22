// PendolApp — Operatore: Gruppo Di Maio (Calitri / Alta Irpinia ↔ Avellino ↔ Napoli)
// Fonte: https://gruppodimaio.it/linee-e-orari/

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'dimaio',
  name: 'Gruppo Di Maio',
  region: 'campania',
  badge: 'Web',
  color: '#FEF9C3',
  fg: '#854D0E',
  icon: '🚌',
  url: 'https://gruppodimaio.it/linee-e-orari/',
  note: 'Alta Irpinia (Calitri–Conza–Lioni) ↔ Avellino ↔ Napoli (feriale e festivo).',
  lines: [
    {
      name: 'DM · Calitri → Conza → Lioni → Avellino (FER)',
      url: 'https://gruppodimaio.it/linee/calitri-avellino/',
      noSun: true,
      dur: 95,
      stops: ['Calitri', 'Conza della Campania', 'Lioni', 'Avellino'],
      deps: [
        { t: '05:35', s: 'Calitri', validity: 'A6', times: { 'Calitri': '05:35', 'Conza della Campania': '06:00', 'Lioni': '06:20', 'Avellino': '07:10' } },
        { t: '07:00', s: 'Calitri', validity: 'A6', times: { 'Calitri': '07:00', 'Conza della Campania': '07:25', 'Lioni': '07:50', 'Avellino': '08:40' } },
        { t: '13:30', s: 'Calitri', validity: 'A6', times: { 'Calitri': '13:30', 'Conza della Campania': '13:55', 'Lioni': '14:15', 'Avellino': '15:05' } }
      ]
    },
    {
      name: 'DM · Calitri → Conza → Lioni → Avellino (DOM/FES)',
      url: 'https://gruppodimaio.it/linee/calitri-avellino/',
      onlySun: true,
      dur: 100,
      stops: ['Calitri', 'Conza della Campania', 'Lioni', 'Avellino'],
      deps: [
        { t: '14:50', s: 'Calitri', times: { 'Calitri': '14:50', 'Conza della Campania': '15:15', 'Lioni': '15:40', 'Avellino': '16:30' } }
      ]
    },
    {
      name: 'DM · Avellino → Lioni → Conza → Calitri (FER)',
      url: 'https://gruppodimaio.it/linee/calitri-avellino/',
      noSun: true,
      dur: 100,
      stops: ['Avellino', 'Lioni', 'Conza della Campania', 'Calitri'],
      deps: [
        { t: '13:35', s: 'Avellino', validity: 'A6', times: { 'Avellino': '13:35', 'Lioni': '14:25', 'Conza della Campania': '14:50', 'Calitri': '15:15' } },
        { t: '14:40', s: 'Avellino', validity: 'A6', times: { 'Avellino': '14:40', 'Lioni': '15:30', 'Conza della Campania': '15:55', 'Calitri': '16:20' } },
        { t: '19:25', s: 'Avellino', validity: 'A6', times: { 'Avellino': '19:25', 'Lioni': '20:15', 'Conza della Campania': '20:35', 'Calitri': '21:00' } }
      ]
    },
    {
      name: 'DM · Avellino → Lioni → Conza → Calitri (DOM/FES)',
      url: 'https://gruppodimaio.it/linee/calitri-avellino/',
      onlySun: true,
      dur: 100,
      stops: ['Avellino', 'Lioni', 'Conza della Campania', 'Calitri'],
      deps: [
        { t: '20:40', s: 'Avellino', times: { 'Avellino': '20:40', 'Lioni': '21:30', 'Conza della Campania': '21:50', 'Calitri': '22:15' } }
      ]
    }
  ]
});
