// PendolApp — Operatore: Autolinee Ferrazza (orari verificati)
// Fonte: ferrazza.it/orari/ — solo feriale (no domenica/festivi)

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'ferrazza',
  name: 'Autolinee Ferrazza',
  region: 'inter',
  badge: 'Web',
  color: '#E1F5EE',
  fg: '#0F6E56',
  icon: '🚌',
  url: 'https://ferrazza.it/orari/',
  noSun: true,
  note: 'Solo feriale. No domenica e festivi.',
  lines: [
    {
      name: 'AF · Piedimonte Matese → Alvignano → Caiazzo → Caserta → Napoli',
      url: 'https://ferrazza.it/orari/piedimonte-matese-alvignano-caiazzo-santa-maria-capua-vetere-caserta-napoli/',
      dur: 120,
      stops: ['Piedimonte Matese', 'Alife', 'Dragoni', 'Alvignano', 'Caiazzo', 'Piana di Monte Verna', 'San Leucio', 'Caserta', 'San Nicola la Strada', 'Napoli Piazza Garibaldi', 'Napoli Piazza Trieste e Trento'],
      deps: [
        { t: '06:10', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '06:10', 'Alife': '06:17', 'Dragoni': '06:26', 'Alvignano': '06:31', 'Caiazzo': '06:43', 'Piana di Monte Verna': '06:49', 'San Leucio': '06:57', 'Caserta': '07:15', 'San Nicola la Strada': '07:24', 'Napoli Piazza Garibaldi': '07:56', 'Napoli Piazza Trieste e Trento': '08:08' } },
        { t: '06:15', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '06:15', 'Alife': '06:20', 'Dragoni': '06:29', 'Alvignano': '06:34', 'Caiazzo': '06:46', 'Piana di Monte Verna': '06:51', 'Caserta': '07:30', 'San Nicola la Strada': '07:42', 'Napoli Piazza Garibaldi': '08:12', 'Napoli Piazza Trieste e Trento': '08:24' } },
        { t: '08:17', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '08:17', 'Alife': '08:25', 'Dragoni': '08:40', 'Alvignano': '08:44', 'Caiazzo': '08:55', 'Piana di Monte Verna': '09:00', 'San Leucio': '09:13', 'Caserta': '09:30', 'San Nicola la Strada': '09:39', 'Napoli Piazza Garibaldi': '10:09', 'Napoli Piazza Trieste e Trento': '10:19' } }
      ]
    },
    {
      name: 'AF · Napoli → Caserta → Caiazzo → Alvignano → Piedimonte Matese',
      url: 'https://ferrazza.it/orari/piedimonte-matese-alvignano-caiazzo-santa-maria-capua-vetere-caserta-napoli/',
      dur: 120,
      stops: ['Napoli Piazza Trieste e Trento', 'Napoli Piazza Garibaldi', 'Caserta', 'San Leucio', 'Piana di Monte Verna', 'Caiazzo', 'Alvignano', 'Dragoni', 'Alife', 'Piedimonte Matese'],
      deps: [
        { t: '13:20', s: 'Napoli Piazza Trieste e Trento', times: { 'Napoli Piazza Trieste e Trento': '13:20', 'Napoli Piazza Garibaldi': '13:30', 'Caserta': '14:15', 'Piana di Monte Verna': '14:49', 'Caiazzo': '14:53', 'Alvignano': '14:57', 'Dragoni': '15:08', 'Alife': '15:16', 'Piedimonte Matese': '15:22' } },
        { t: '15:00', s: 'Napoli Piazza Trieste e Trento', times: { 'Napoli Piazza Trieste e Trento': '15:00', 'Napoli Piazza Garibaldi': '15:10', 'Caserta': '16:00', 'Piana di Monte Verna': '16:34', 'Caiazzo': '16:38', 'Alvignano': '16:42', 'Dragoni': '16:53', 'Alife': '17:04', 'Piedimonte Matese': '17:10' } },
        { t: '17:10', s: 'Napoli Piazza Trieste e Trento', times: { 'Napoli Piazza Trieste e Trento': '17:10', 'Napoli Piazza Garibaldi': '17:19', 'Caserta': '18:00', 'San Leucio': '18:09', 'Piana di Monte Verna': '18:21', 'Caiazzo': '18:25', 'Alvignano': '18:30', 'Dragoni': '18:43', 'Alife': '18:51', 'Piedimonte Matese': '19:00' } }
      ]
    },
    {
      name: 'AF · Gioia Sannitica → Piedimonte → Alife → Capriati → Venafro → Cassino',
      url: 'https://ferrazza.it/orari/gioia-sannitica-cassino/',
      dur: 120,
      stops: ['Gioia Sannitica', 'San Potito Sannitico', 'Piedimonte Matese', 'Alife', 'Quattroventi', 'Pratella', 'Prata Sannita', 'Capriati a Volturno', 'Venafro', 'Cassino'],
      deps: [
        { t: '06:25', s: 'Gioia Sannitica', times: { 'Gioia Sannitica': '06:25', 'San Potito Sannitico': '06:35', 'Piedimonte Matese': '06:40', 'Alife': '06:45', 'Quattroventi': '07:00', 'Pratella': '07:07', 'Prata Sannita': '07:15', 'Capriati a Volturno': '07:25', 'Venafro': '07:50', 'Cassino': '08:30' } },
        { t: '08:05', s: 'Gioia Sannitica', times: { 'Gioia Sannitica': '08:05', 'San Potito Sannitico': '08:15', 'Piedimonte Matese': '08:20', 'Alife': '08:37', 'Quattroventi': '08:50', 'Pratella': '09:00', 'Prata Sannita': '09:05', 'Capriati a Volturno': '09:10', 'Venafro': '09:25', 'Cassino': '10:00' } }
      ]
    },
    {
      name: 'AF · Cassino → Venafro → Capriati → Alife → Piedimonte → Gioia Sannitica',
      url: 'https://ferrazza.it/orari/gioia-sannitica-cassino/',
      dur: 120,
      stops: ['Cassino', 'Venafro', 'Capriati a Volturno', 'Prata Sannita', 'Pratella', 'Quattroventi', 'Alife', 'Piedimonte Matese', 'San Potito Sannitico', 'Gioia Sannitica'],
      deps: [
        { t: '11:50', s: 'Cassino', times: { 'Cassino': '11:50', 'Venafro': '12:23', 'Capriati a Volturno': '12:40', 'Prata Sannita': '12:45', 'Pratella': '12:50', 'Quattroventi': '13:00', 'Alife': '13:10', 'Piedimonte Matese': '13:20', 'San Potito Sannitico': '13:35', 'Gioia Sannitica': '13:45' } },
        { t: '13:30', s: 'Cassino', times: { 'Cassino': '13:30', 'Venafro': '14:15', 'Capriati a Volturno': '14:30', 'Prata Sannita': '14:40', 'Pratella': '14:45', 'Quattroventi': '14:55', 'Alife': '15:05', 'Piedimonte Matese': '15:15', 'San Potito Sannitico': '15:23', 'Gioia Sannitica': '15:32' } }
      ]
    },
    {
      name: 'AF · Piedimonte Matese → S.Potito → Gioia Sannitica → Faicchio → Telese Terme',
      url: 'https://ferrazza.it/orari/',
      dur: 40,
      stops: ['Piedimonte Matese', 'San Potito Sannitico', 'Gioia Sannitica', 'Faicchio', 'San Salvatore Telesino', 'Telese Terme'],
      deps: [
        { t: '07:25', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '07:25', 'San Potito Sannitico': '07:30', 'Gioia Sannitica': '07:45', 'Faicchio': '07:50', 'San Salvatore Telesino': '07:55', 'Telese Terme': '08:05' } },
        { t: '12:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '12:35', 'San Potito Sannitico': '12:40', 'Gioia Sannitica': '12:55', 'Faicchio': '13:00', 'San Salvatore Telesino': '13:05', 'Telese Terme': '13:10' } },
        { t: '13:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '13:35', 'San Potito Sannitico': '13:40', 'Gioia Sannitica': '13:55', 'Faicchio': '14:00', 'San Salvatore Telesino': '14:05', 'Telese Terme': '14:15' } },
        { t: '14:25', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '14:25', 'San Potito Sannitico': '14:30', 'Gioia Sannitica': '14:45', 'Faicchio': '14:50', 'San Salvatore Telesino': '14:55', 'Telese Terme': '15:00' } }
      ]
    },
    {
      name: 'AF · Telese Terme → Faicchio → Gioia Sannitica → Piedimonte Matese',
      url: 'https://ferrazza.it/orari/',
      dur: 35,
      stops: ['Telese Terme', 'San Salvatore Telesino', 'Faicchio', 'Gioia Sannitica', 'San Potito Sannitico', 'Piedimonte Matese'],
      deps: [
        { t: '08:05', s: 'Telese Terme', times: { 'Telese Terme': '08:05', 'San Salvatore Telesino': '08:10', 'Faicchio': '08:15', 'Gioia Sannitica': '08:20', 'San Potito Sannitico': '08:35', 'Piedimonte Matese': '08:40' } },
        { t: '13:10', s: 'Telese Terme', times: { 'Telese Terme': '13:10', 'San Salvatore Telesino': '13:15', 'Faicchio': '13:20', 'Gioia Sannitica': '13:25', 'San Potito Sannitico': '13:40', 'Piedimonte Matese': '13:45' } },
        { t: '14:15', s: 'Telese Terme', times: { 'Telese Terme': '14:15', 'San Salvatore Telesino': '14:20', 'Faicchio': '14:25', 'Gioia Sannitica': '14:30', 'San Potito Sannitico': '14:45', 'Piedimonte Matese': '14:50' } }
      ]
    },
    {
      name: 'AF · Cerreto Sannita → San Salvatore → Telese Terme',
      url: 'https://ferrazza.it/orari/',
      dur: 10,
      stops: ['Cerreto Sannita', 'San Salvatore Telesino', 'Telese Terme'],
      deps: [
        { t: '07:20', s: 'Cerreto Sannita', times: { 'Cerreto Sannita': '07:20', 'San Salvatore Telesino': '07:25', 'Telese Terme': '07:30' } },
        { t: '08:15', s: 'Cerreto Sannita', times: { 'Cerreto Sannita': '08:15', 'San Salvatore Telesino': '08:20', 'Telese Terme': '08:25' } },
        { t: '13:25', s: 'Cerreto Sannita', times: { 'Cerreto Sannita': '13:25', 'San Salvatore Telesino': '13:30', 'Telese Terme': '13:35' } },
        { t: '14:30', s: 'Cerreto Sannita', times: { 'Cerreto Sannita': '14:30', 'San Salvatore Telesino': '14:35', 'Telese Terme': '14:40' } }
      ]
    }
  ]
});
