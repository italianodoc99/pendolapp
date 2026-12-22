// PendolApp — Operatore: Eredi Roberto Ferrazza (orari verificati da PDF 2025/2026)
// Validità: A6=feriale(lun-sab), Sc=scolastico, L=solo lunedì. NO domenica/festivi.

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'eredi',
  name: 'Eredi Roberto Ferrazza',
  region: 'campania',
  badge: 'PDF',
  color: '#EAF3DE',
  fg: '#3B6D11',
  icon: '🚌',
  url: 'https://eredirobertoferrazza.it/',
  noSun: true,
  note: 'Anno scolastico 2025/2026. Solo feriale/scolastico.',
  lines: [
    {
      name: 'ERF · Piedimonte Matese → Alife → Alvignano → Caiazzo → S.Leucio → Caserta',
      url: 'https://eredirobertoferrazza.it/',
      dur: 85,
      stops: ['Piedimonte Matese', 'Alife', 'Dragoni', 'Alvignano', 'Caiazzo', 'Piana di Monte Verna', 'Fagianeria', 'San Leucio', 'Caserta'],
      deps: [
        { t: '05:55', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '05:55', 'Alife': '06:00', 'Dragoni': '06:10', 'Alvignano': '06:15', 'Caiazzo': '06:25', 'Piana di Monte Verna': '07:10', 'Fagianeria': '07:15', 'San Leucio': '07:20', 'Caserta': '07:50' } },
        { t: '06:30', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '06:30', 'Alife': '06:35', 'Dragoni': '06:50', 'Alvignano': '06:55', 'Caiazzo': '07:05', 'Piana di Monte Verna': '07:10', 'Fagianeria': '07:15', 'San Leucio': '07:20', 'Caserta': '07:55' } },
        { t: '06:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '06:35', 'Alife': '06:45', 'Dragoni': '06:55', 'Alvignano': '07:00', 'Caiazzo': '07:10', 'Piana di Monte Verna': '07:15', 'Fagianeria': '07:20', 'San Leucio': '07:25', 'Caserta': '07:55' } },
        { t: '11:50', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '11:50', 'Alife': '11:55', 'Dragoni': '12:05', 'Alvignano': '12:10', 'Caiazzo': '12:25', 'Piana di Monte Verna': '12:30', 'Fagianeria': '12:35', 'San Leucio': '12:40', 'Caserta': '13:10' } },
        { t: '13:30', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '13:30', 'Alife': '13:35', 'Dragoni': '13:50', 'Alvignano': '13:55', 'Caiazzo': '14:05', 'Piana di Monte Verna': '14:10', 'Fagianeria': '14:15', 'San Leucio': '14:20', 'Caserta': '14:35' } },
        { t: '14:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '14:35', 'Alife': '14:45', 'Dragoni': '14:55', 'Alvignano': '15:00', 'Caiazzo': '15:10', 'Piana di Monte Verna': '15:15', 'San Leucio': '15:20', 'Caserta': '15:50' } }
      ]
    },
    {
      name: 'ERF · Caserta → S.Leucio → Caiazzo → Alvignano → Alife → Piedimonte Matese',
      url: 'https://eredirobertoferrazza.it/',
      dur: 75,
      stops: ['Caserta', 'San Leucio', 'Fagianeria', 'Piana di Monte Verna', 'Caiazzo', 'Alvignano', 'Dragoni', 'Alife', 'Piedimonte Matese'],
      deps: [
        { t: '06:30', s: 'Caserta', times: { 'Caserta': '06:30', 'Piana di Monte Verna': '07:00', 'Caiazzo': '07:05', 'Alvignano': '07:15', 'Dragoni': '07:20', 'Alife': '07:30', 'Piedimonte Matese': '07:40' } },
        { t: '08:10', s: 'Caserta', times: { 'Caserta': '08:10', 'San Leucio': '08:40', 'Piana di Monte Verna': '08:45', 'Caiazzo': '08:50', 'Alvignano': '09:00', 'Dragoni': '09:05', 'Alife': '09:15', 'Piedimonte Matese': '09:25' } },
        { t: '09:00', s: 'Caserta', times: { 'Caserta': '09:00', 'San Leucio': '09:30', 'Fagianeria': '09:32', 'Piana di Monte Verna': '09:35', 'Caiazzo': '09:40', 'Alvignano': '09:50', 'Dragoni': '09:55', 'Alife': '10:05', 'Piedimonte Matese': '10:15' } },
        { t: '13:10', s: 'Caserta', times: { 'Caserta': '13:10', 'San Leucio': '13:40', 'Fagianeria': '13:45', 'Piana di Monte Verna': '13:50', 'Caiazzo': '13:55', 'Alvignano': '14:05', 'Dragoni': '14:10', 'Alife': '14:20', 'Piedimonte Matese': '14:30' } },
        { t: '14:35', s: 'Caserta', times: { 'Caserta': '14:35', 'San Leucio': '14:50', 'Fagianeria': '14:55', 'Piana di Monte Verna': '15:00', 'Caiazzo': '15:05', 'Alvignano': '15:15', 'Dragoni': '15:20', 'Alife': '15:25', 'Piedimonte Matese': '15:40' } }
      ]
    },
    {
      name: 'ERF · Piedimonte Matese → Alife → S.Angelo d\'Alife → Quattroventi → Vairano Scalo',
      url: 'https://eredirobertoferrazza.it/',
      dur: 45,
      stops: ['Piedimonte Matese', 'Alife', 'S.Angelo d\'Alife Bivio', 'S.Angelo d\'Alife Centro', 'Raviscanina', 'Quattroventi', 'Pietravairano', 'Vairano Scalo'],
      deps: [
        { t: '05:40', s: 'Piedimonte Matese', validity: 'A6', times: { 'Piedimonte Matese': '05:40', 'Alife': '05:50', 'S.Angelo d\'Alife Bivio': '05:55', 'S.Angelo d\'Alife Centro': '06:00', 'Raviscanina': '06:05', 'Quattroventi': '06:10', 'Pietravairano': '06:15', 'Vairano Scalo': '06:25' } },
        { t: '06:05', s: 'Piedimonte Matese', validity: 'Sc', times: { 'Piedimonte Matese': '06:05', 'Alife': '06:10', 'S.Angelo d\'Alife Bivio': '06:15', 'Quattroventi': '06:25', 'Pietravairano': '06:30', 'Vairano Scalo': '06:40' } },
        { t: '07:45', s: 'Piedimonte Matese', validity: 'A6', times: { 'Piedimonte Matese': '07:45', 'Alife': '07:55', 'S.Angelo d\'Alife Bivio': '08:00', 'S.Angelo d\'Alife Centro': '08:05', 'Raviscanina': '08:10', 'Quattroventi': '08:15', 'Pietravairano': '08:20', 'Vairano Scalo': '08:30' } },
        { t: '12:35', s: 'Piedimonte Matese', validity: 'Sc', times: { 'Piedimonte Matese': '12:35', 'Alife': '12:45', 'S.Angelo d\'Alife Bivio': '12:50', 'S.Angelo d\'Alife Centro': '12:55', 'Raviscanina': '13:00', 'Quattroventi': '13:05' } },
        { t: '13:35', s: 'Piedimonte Matese', validity: 'Sc', times: { 'Piedimonte Matese': '13:35', 'Alife': '13:45', 'S.Angelo d\'Alife Bivio': '13:50', 'S.Angelo d\'Alife Centro': '13:55', 'Raviscanina': '14:00', 'Quattroventi': '14:05' } },
        { t: '13:55', s: 'Piedimonte Matese', validity: 'Sc', times: { 'Piedimonte Matese': '13:55', 'Alife': '14:00', 'S.Angelo d\'Alife Bivio': '14:05', 'S.Angelo d\'Alife Centro': '14:10', 'Raviscanina': '14:15', 'Quattroventi': '14:20', 'Pietravairano': '14:25', 'Vairano Scalo': '14:35' } },
        { t: '14:35', s: 'Piedimonte Matese', validity: 'A6', times: { 'Piedimonte Matese': '14:35', 'Alife': '14:45', 'S.Angelo d\'Alife Bivio': '14:50', 'S.Angelo d\'Alife Centro': '14:55', 'Raviscanina': '15:00', 'Quattroventi': '15:05', 'Pietravairano': '15:10', 'Vairano Scalo': '15:20' } }
      ]
    },
    {
      name: 'ERF · Vairano Scalo → Quattroventi → S.Angelo d\'Alife → Alife → Piedimonte Matese',
      url: 'https://eredirobertoferrazza.it/',
      dur: 45,
      stops: ['Vairano Scalo', 'Pietravairano', 'Quattroventi', 'Raviscanina', 'S.Angelo d\'Alife Centro', 'S.Angelo d\'Alife Bivio', 'Alife', 'Piedimonte Matese'],
      deps: [
        { t: '06:45', s: 'Vairano Scalo', validity: 'A6', times: { 'Vairano Scalo': '06:45', 'Pietravairano': '07:00', 'Quattroventi': '07:05', 'Raviscanina': '07:15', 'S.Angelo d\'Alife Centro': '07:20', 'S.Angelo d\'Alife Bivio': '07:25', 'Alife': '07:30', 'Piedimonte Matese': '07:45' } },
        { t: '07:10', s: 'Vairano Scalo', validity: 'Sc', times: { 'Vairano Scalo': '07:10', 'Pietravairano': '07:20', 'Quattroventi': '07:25', 'S.Angelo d\'Alife Bivio': '07:35', 'Alife': '07:40', 'Piedimonte Matese': '07:45' } },
        { t: '08:30', s: 'Vairano Scalo', validity: 'A6', times: { 'Vairano Scalo': '08:30', 'Pietravairano': '08:40', 'Quattroventi': '08:45', 'Raviscanina': '08:50', 'S.Angelo d\'Alife Centro': '08:55', 'S.Angelo d\'Alife Bivio': '09:00', 'Alife': '09:05', 'Piedimonte Matese': '09:15' } },
        { t: '13:05', s: 'Quattroventi', validity: 'Sc', times: { 'Quattroventi': '13:05', 'S.Angelo d\'Alife Bivio': '13:15', 'Alife': '13:20', 'Piedimonte Matese': '13:30' } },
        { t: '14:05', s: 'Quattroventi', validity: 'Sc', times: { 'Quattroventi': '14:05', 'S.Angelo d\'Alife Bivio': '14:15', 'Alife': '14:20', 'Piedimonte Matese': '14:30' } },
        { t: '14:35', s: 'Vairano Scalo', validity: 'Sc', times: { 'Vairano Scalo': '14:35', 'Pietravairano': '14:45', 'Quattroventi': '14:50', 'Raviscanina': '14:55', 'S.Angelo d\'Alife Centro': '15:00', 'S.Angelo d\'Alife Bivio': '15:05', 'Alife': '15:10', 'Piedimonte Matese': '15:20' } },
        { t: '15:50', s: 'Vairano Scalo', validity: 'A6', times: { 'Vairano Scalo': '15:50', 'Pietravairano': '16:00', 'Quattroventi': '16:05', 'Raviscanina': '16:10', 'S.Angelo d\'Alife Centro': '16:15', 'S.Angelo d\'Alife Bivio': '16:20', 'Alife': '16:25', 'Piedimonte Matese': '16:35' } }
      ]
    },
    {
      name: 'ERF · Piedimonte Matese → S.Potito Sannitico → Gioia Sannitica',
      url: 'https://eredirobertoferrazza.it/',
      dur: 30,
      stops: ['Piedimonte Matese', 'Alife', 'San Potito Sannitico', 'Calvisi', 'Totari', 'Carattano', 'Gioia Sannitica'],
      deps: [
        { t: '06:30', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '06:30', 'San Potito Sannitico': '06:35', 'Calvisi': '06:40', 'Carattano': '06:45', 'Gioia Sannitica': '07:00' } },
        { t: '06:40', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '06:40', 'Alife': '06:45', 'San Potito Sannitico': '06:54', 'Carattano': '06:58', 'Gioia Sannitica': '07:20' } },
        { t: '10:00', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '10:00', 'San Potito Sannitico': '10:05', 'Calvisi': '10:10', 'Carattano': '10:15', 'Gioia Sannitica': '10:25' } },
        { t: '13:30', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '13:30', 'San Potito Sannitico': '13:35', 'Calvisi': '13:40', 'Totari': '13:42', 'Carattano': '13:45', 'Gioia Sannitica': '14:05' } },
        { t: '13:55', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '13:55', 'San Potito Sannitico': '14:00', 'Calvisi': '14:05', 'Gioia Sannitica': '14:25' } },
        { t: '14:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '14:35', 'San Potito Sannitico': '14:40', 'Calvisi': '14:44', 'Totari': '14:46', 'Carattano': '14:48', 'Gioia Sannitica': '15:00' } }
      ]
    },
    {
      name: 'ERF · Gioia Sannitica → S.Potito Sannitico → Piedimonte Matese',
      url: 'https://eredirobertoferrazza.it/',
      dur: 25,
      stops: ['Gioia Sannitica', 'Auduni', 'Calvisi', 'Totari', 'Carattano', 'San Potito Sannitico', 'Piedimonte Matese', 'Alife'],
      deps: [
        { t: '07:00', s: 'Gioia Sannitica', times: { 'Gioia Sannitica': '07:00', 'Calvisi': '07:10', 'San Potito Sannitico': '07:20', 'Piedimonte Matese': '07:25' } },
        { t: '07:20', s: 'Gioia Sannitica', times: { 'Gioia Sannitica': '07:20', 'Auduni': '07:25', 'Calvisi': '07:30', 'San Potito Sannitico': '07:35', 'Piedimonte Matese': '07:40', 'Alife': '07:50' } },
        { t: '10:25', s: 'Gioia Sannitica', times: { 'Gioia Sannitica': '10:25', 'Calvisi': '10:35', 'San Potito Sannitico': '10:40', 'Piedimonte Matese': '10:45' } },
        { t: '14:05', s: 'Gioia Sannitica', times: { 'Gioia Sannitica': '14:05', 'Calvisi': '14:15', 'San Potito Sannitico': '14:20', 'Piedimonte Matese': '14:25' } },
        { t: '15:00', s: 'Gioia Sannitica', times: { 'Gioia Sannitica': '15:00', 'Calvisi': '15:02', 'Totari': '15:05', 'Carattano': '15:10', 'San Potito Sannitico': '15:15', 'Piedimonte Matese': '15:20', 'Alife': '15:25' } }
      ]
    },
    {
      name: 'ERF · Piedimonte Matese → Gioia → Faicchio → S.Salvatore → Telese FS',
      url: 'https://eredirobertoferrazza.it/',
      dur: 40,
      stops: ['Piedimonte Matese', 'San Potito Sannitico', 'Auduni', 'Gioia Sannitica', 'Faicchio', 'San Salvatore Telesino', 'Telese Terme', 'Telese FS', 'Puglianello', 'Amorosi', 'Castel Campagnano', 'Alvignanello', 'Ruviano', 'Caiazzo'],
      deps: [
        { t: '07:25', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '07:25', 'San Potito Sannitico': '07:30', 'Gioia Sannitica': '07:45', 'Faicchio': '07:50', 'San Salvatore Telesino': '07:55', 'Telese Terme': '08:00', 'Telese FS': '08:05' } },
        { t: '12:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '12:35', 'San Potito Sannitico': '12:40', 'Gioia Sannitica': '12:55', 'Faicchio': '13:00', 'San Salvatore Telesino': '13:05', 'Telese FS': '13:10' } },
        { t: '13:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '13:35', 'San Potito Sannitico': '13:40', 'Gioia Sannitica': '13:55', 'Faicchio': '14:00', 'San Salvatore Telesino': '14:05', 'Telese FS': '14:15' } },
        { t: '14:35', s: 'Piedimonte Matese', times: { 'Piedimonte Matese': '14:35', 'San Potito Sannitico': '14:40', 'Auduni': '14:42', 'Gioia Sannitica': '14:45', 'Faicchio': '14:50', 'San Salvatore Telesino': '14:55', 'Telese Terme': '14:59', 'Telese FS': '15:01', 'Puglianello': '15:10', 'Amorosi': '15:15', 'Castel Campagnano': '15:20', 'Alvignanello': '15:30', 'Ruviano': '15:35', 'Caiazzo': '15:45' } }
      ]
    },
    {
      name: 'ERF · Telese FS → Faicchio → Gioia → S.Potito → Piedimonte Matese',
      url: 'https://eredirobertoferrazza.it/',
      dur: 35,
      stops: ['Caiazzo', 'Ruviano', 'Alvignanello', 'Castel Campagnano', 'Amorosi', 'Puglianello', 'Telese FS', 'Telese Terme', 'San Salvatore Telesino', 'Faicchio', 'Gioia Sannitica', 'Auduni', 'Calvisi', 'San Potito Sannitico', 'Piedimonte Matese', 'Alife'],
      deps: [
        { t: '06:25', s: 'Caiazzo', times: { 'Caiazzo': '06:25', 'Ruviano': '06:35', 'Alvignanello': '06:40', 'Castel Campagnano': '06:50', 'Amorosi': '06:55', 'Puglianello': '07:00', 'Telese FS': '07:15', 'San Salvatore Telesino': '07:20', 'Faicchio': '07:25', 'Gioia Sannitica': '07:30', 'Auduni': '07:35', 'Calvisi': '07:40', 'San Potito Sannitico': '07:45', 'Piedimonte Matese': '07:50', 'Alife': '08:00' } },
        { t: '08:05', s: 'Telese FS', times: { 'Telese FS': '08:05', 'San Salvatore Telesino': '08:10', 'Faicchio': '08:15', 'Gioia Sannitica': '08:20', 'Auduni': '08:25', 'Calvisi': '08:30', 'San Potito Sannitico': '08:35', 'Piedimonte Matese': '08:40' } },
        { t: '13:10', s: 'Telese FS', times: { 'Telese FS': '13:10', 'San Salvatore Telesino': '13:15', 'Faicchio': '13:20', 'Gioia Sannitica': '13:25', 'Auduni': '13:30', 'Calvisi': '13:35', 'San Potito Sannitico': '13:40', 'Piedimonte Matese': '13:45' } },
        { t: '14:15', s: 'Telese FS', times: { 'Telese FS': '14:15', 'San Salvatore Telesino': '14:20', 'Faicchio': '14:25', 'Gioia Sannitica': '14:30', 'Auduni': '14:35', 'Calvisi': '14:40', 'San Potito Sannitico': '14:45', 'Piedimonte Matese': '14:50' } }
      ]
    },
    {
      name: 'ERF · S.Gregorio Matese → Castello Matese → Piedimonte Matese',
      url: 'https://eredirobertoferrazza.it/',
      dur: 25,
      stops: ['Letino', 'Miralago', 'San Gregorio Matese', 'Castello Matese', 'Piedimonte Matese'],
      deps: [
        { t: '06:45', s: 'Letino', validity: 'Sc', times: { 'Letino': '06:45', 'Miralago': '07:05', 'San Gregorio Matese': '07:20', 'Castello Matese': '07:35', 'Piedimonte Matese': '07:45' } },
        { t: '07:20', s: 'San Gregorio Matese', validity: 'A6', times: { 'San Gregorio Matese': '07:20', 'Castello Matese': '07:35', 'Piedimonte Matese': '07:45' } },
        { t: '08:15', s: 'San Gregorio Matese', validity: 'A6', times: { 'San Gregorio Matese': '08:15', 'Castello Matese': '08:30', 'Piedimonte Matese': '08:40' } },
        { t: '11:30', s: 'San Gregorio Matese', validity: 'L', times: { 'San Gregorio Matese': '11:30', 'Castello Matese': '11:45', 'Piedimonte Matese': '11:55' } },
        { t: '13:05', s: 'San Gregorio Matese', validity: 'Sc', times: { 'San Gregorio Matese': '13:05', 'Castello Matese': '13:20', 'Piedimonte Matese': '13:30' } },
        { t: '14:00', s: 'San Gregorio Matese', validity: 'A6', times: { 'San Gregorio Matese': '14:00', 'Castello Matese': '14:15', 'Piedimonte Matese': '14:25' } },
        { t: '15:00', s: 'San Gregorio Matese', validity: 'Sc', times: { 'San Gregorio Matese': '15:00', 'Castello Matese': '15:15', 'Piedimonte Matese': '15:25' } },
        { t: '16:10', s: 'San Gregorio Matese', validity: 'Sc', times: { 'San Gregorio Matese': '16:10', 'Castello Matese': '16:25', 'Piedimonte Matese': '16:35' } }
      ]
    },
    {
      name: 'ERF · Piedimonte Matese → Castello Matese → S.Gregorio Matese (→ Letino)',
      url: 'https://eredirobertoferrazza.it/',
      dur: 25,
      stops: ['Piedimonte Matese', 'Castello Matese', 'San Gregorio Matese', 'Miralago', 'Letino'],
      deps: [
        { t: '05:40', s: 'Piedimonte Matese', validity: 'Sc', times: { 'Piedimonte Matese': '05:40', 'Castello Matese': '05:50', 'San Gregorio Matese': '06:05', 'Miralago': '06:20', 'Letino': '06:40' } },
        { t: '06:50', s: 'Piedimonte Matese', validity: 'A6', times: { 'Piedimonte Matese': '06:50', 'Castello Matese': '07:00', 'San Gregorio Matese': '07:15' } },
        { t: '07:50', s: 'Piedimonte Matese', validity: 'A6', times: { 'Piedimonte Matese': '07:50', 'Castello Matese': '08:00', 'San Gregorio Matese': '08:15' } },
        { t: '11:00', s: 'Piedimonte Matese', validity: 'L', times: { 'Piedimonte Matese': '11:00', 'Castello Matese': '11:10', 'San Gregorio Matese': '11:25' } },
        { t: '12:40', s: 'Piedimonte Matese', validity: 'Sc', times: { 'Piedimonte Matese': '12:40', 'Castello Matese': '12:50', 'San Gregorio Matese': '13:05' } },
        { t: '13:35', s: 'Piedimonte Matese', validity: 'A6', times: { 'Piedimonte Matese': '13:35', 'Castello Matese': '13:45', 'San Gregorio Matese': '14:00' } },
        { t: '14:35', s: 'Piedimonte Matese', validity: 'Sc', times: { 'Piedimonte Matese': '14:35', 'Castello Matese': '14:45', 'San Gregorio Matese': '15:00' } }
      ]
    }
  ]
});
