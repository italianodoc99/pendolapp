// PendolApp — Operatore: Angelino Trasporti (estratto da angelinobus.it/orari/)
// Generato il 2026-12-22 tramite scripts/sync_angelino.py

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'angelino',
  name: 'Angelino Trasporti',
  region: 'campania',
  badge: 'Web',
  color: '#FBEAF0',
  fg: '#72243E',
  icon: '🚌',
  url: 'https://www.angelinobus.it/orari/',
  note: 'Caserta ↔ Napoli (Garibaldi, Municipio, M.S.A., Zona Osp.), Caserta ↔ Fisciano UniSa, Baia Domizia, Sessa, Teano.',
  lines: [
    {
      name: 'ANG · Caserta → Napoli (FER)',
      url: 'https://www.angelinobus.it/orari/caserta-napoli/feriale/',
      noSun: true,
      dur: 68,
      stops: ['Fontanelle', 'Casale', 'Sparanise', 'Capua', 'Santa Maria Capua Vetere', 'Caserta', 'Napoli Corso Garibaldi', 'Napoli Piazza Municipio', 'NAPOLI Piazza Dante', 'Università Monte Sant\'Angelo', 'Napoli Zona Ospedaliera', 'Pugliano', 'S. Andrea Del Pizzone'],
      deps: [
        { t: '06:25', s: 'Fontanelle', validity: 'A6', times: { 'Fontanelle': '06:25', 'Casale': '06:40', 'Sparanise': '07:00', 'Capua': '07:10', 'Santa Maria Capua Vetere': '07:20', 'Caserta': '07:30' } },
        { t: '06:40', s: 'Caserta', validity: 'A6', times: { 'Caserta': '06:40', 'Napoli Corso Garibaldi': '07:30', 'Napoli Piazza Municipio': '07:40', 'NAPOLI Piazza Dante': '07:50' } },
        { t: '06:50', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '06:50', 'Napoli Corso Garibaldi': '07:40', 'Napoli Piazza Municipio': '07:50', 'Università Monte Sant\'Angelo': '08:05' } },
        { t: '07:00', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '07:00', 'Napoli Corso Garibaldi': '07:50', 'Napoli Piazza Municipio': '08:00' } },
        { t: '07:00', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '07:00', 'Università Monte Sant\'Angelo': '08:15' } },
        { t: '07:00', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '07:00', 'Napoli Zona Ospedaliera': '08:00' } },
        { t: '07:00', s: 'Pugliano', validity: 'A6', times: { 'Pugliano': '07:00', 'S. Andrea Del Pizzone': '07:30', 'Sparanise': '07:45', 'Capua': '08:00', 'Santa Maria Capua Vetere': '08:10', 'Caserta': '08:30' } },
        { t: '07:10', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '07:10', 'Università Monte Sant\'Angelo': '08:30' } },
        { t: '07:20', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:20', 'Napoli Corso Garibaldi': '08:20', 'Napoli Piazza Municipio': '08:30' } },
        { t: '07:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:30', 'Napoli Piazza Municipio': '08:30', 'Napoli Zona Ospedaliera': '08:45' } },
        { t: '08:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '08:00', 'Università Monte Sant\'Angelo': '09:20' } },
        { t: '08:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '08:10', 'Napoli Corso Garibaldi': '09:10', 'Napoli Piazza Municipio': '09:20' } },
        { t: '08:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '08:30', 'Napoli Corso Garibaldi': '09:20', 'Napoli Piazza Municipio': '09:40' } },
        { t: '08:40', s: 'Caserta', validity: 'A6', times: { 'Caserta': '08:40', 'Università Monte Sant\'Angelo': '10:00' } },
        { t: '09:00', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '09:00', 'Napoli Corso Garibaldi': '09:50', 'Napoli Piazza Municipio': '10:00' } },
        { t: '09:20', s: 'Caserta', validity: 'A6', times: { 'Caserta': '09:20', 'Napoli Corso Garibaldi': '10:10', 'Napoli Piazza Municipio': '10:20' } },
        { t: '09:55', s: 'Caserta', validity: 'A6', times: { 'Caserta': '09:55', 'Napoli Corso Garibaldi': '10:45', 'Napoli Piazza Municipio': '11:10' } },
        { t: '10:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '10:30', 'Napoli Corso Garibaldi': '11:20', 'Napoli Piazza Municipio': '11:30' } },
        { t: '11:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '11:00', 'Napoli Corso Garibaldi': '11:50', 'Napoli Piazza Municipio': '12:00' } },
        { t: '11:35', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '11:35', 'Università Monte Sant\'Angelo': '12:25' } },
        { t: '11:50', s: 'Caserta', validity: 'A6', times: { 'Caserta': '11:50', 'Napoli Corso Garibaldi': '12:40', 'Napoli Piazza Municipio': '12:50' } },
        { t: '13:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '13:00', 'Napoli Corso Garibaldi': '13:50', 'Napoli Piazza Municipio': '14:05' } },
        { t: '13:45', s: 'Caserta', validity: 'A6', times: { 'Caserta': '13:45', 'Napoli Corso Garibaldi': '14:35', 'Napoli Piazza Municipio': '14:45', 'Napoli Zona Ospedaliera': '15:00' } },
        { t: '14:40', s: 'Caserta', validity: 'A6', times: { 'Caserta': '14:40', 'Napoli Corso Garibaldi': '15:30', 'Napoli Piazza Municipio': '15:40', 'Napoli Zona Ospedaliera': '16:10' } },
        { t: '15:15', s: 'Caserta', validity: 'A6', times: { 'Caserta': '15:15', 'Napoli Corso Garibaldi': '16:05', 'Napoli Piazza Municipio': '16:15' } },
        { t: '15:40', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '15:40', 'Università Monte Sant\'Angelo': '17:00' } },
        { t: '16:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '16:00', 'Napoli Corso Garibaldi': '16:50', 'Napoli Piazza Municipio': '17:00' } },
        { t: '17:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '17:30', 'Napoli Corso Garibaldi': '18:20' } },
        { t: '18:45', s: 'Caserta', validity: 'A6', times: { 'Caserta': '18:45', 'Napoli Corso Garibaldi': '19:35' } }
      ]
    },
    {
      name: 'ANG · Caserta → Napoli (DOM/FES)',
      url: 'https://www.angelinobus.it/orari/caserta-napoli/festivo/',
      onlySun: true,
      dur: 59,
      stops: ['Caserta', 'Napoli Piazza Municipio'],
      deps: [
        { t: '07:05', s: 'Caserta', times: { 'Caserta': '07:05', 'Napoli Piazza Municipio': '08:00' } },
        { t: '08:00', s: 'Caserta', times: { 'Caserta': '08:00', 'Napoli Piazza Municipio': '08:55' } },
        { t: '09:00', s: 'Caserta', times: { 'Caserta': '09:00', 'Napoli Piazza Municipio': '10:00' } },
        { t: '11:00', s: 'Caserta', times: { 'Caserta': '11:00', 'Napoli Piazza Municipio': '12:00' } },
        { t: '11:30', s: 'Caserta', times: { 'Caserta': '11:30', 'Napoli Piazza Municipio': '12:30' } },
        { t: '12:10', s: 'Caserta', times: { 'Caserta': '12:10', 'Napoli Piazza Municipio': '13:10' } },
        { t: '12:45', s: 'Caserta', times: { 'Caserta': '12:45', 'Napoli Piazza Municipio': '13:35' } },
        { t: '15:20', s: 'Caserta', times: { 'Caserta': '15:20', 'Napoli Piazza Municipio': '16:30' } },
        { t: '17:40', s: 'Caserta', times: { 'Caserta': '17:40', 'Napoli Piazza Municipio': '18:40' } }
      ]
    },
    {
      name: 'ANG · Napoli → Caserta (FER)',
      url: 'https://www.angelinobus.it/orari/napoli-caserta/feriale/',
      noSun: true,
      dur: 65,
      stops: ['Caserta', 'Santa Maria Capua Vetere', 'Capua', 'Sparanise', 'Casale', 'Fontanelle', 'Napoli Corso Garibaldi', 'NAPOLI Piazza Dante', 'Napoli Piazza Municipio', 'Napoli Zona Ospedaliera', 'S. Andrea Del Pizzone', 'Pugliano', 'Università Monte Sant\'Angelo', 'NAPOLI Via San Felice'],
      deps: [
        { t: '05:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '05:10', 'Santa Maria Capua Vetere': '05:20', 'Capua': '05:30', 'Sparanise': '05:45', 'Casale': '06:00', 'Fontanelle': '06:15' } },
        { t: '06:25', s: 'Napoli Corso Garibaldi', validity: 'A6', times: { 'Napoli Corso Garibaldi': '06:25', 'Caserta': '07:15' } },
        { t: '07:50', s: 'NAPOLI Piazza Dante', validity: 'A6', times: { 'NAPOLI Piazza Dante': '07:50', 'Napoli Corso Garibaldi': '08:00', 'Caserta': '08:50' } },
        { t: '08:30', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '08:30', 'Napoli Corso Garibaldi': '08:40', 'Caserta': '09:30' } },
        { t: '08:45', s: 'Napoli Zona Ospedaliera', validity: 'A6', times: { 'Napoli Zona Ospedaliera': '08:45', 'Napoli Piazza Municipio': '08:55', 'Napoli Corso Garibaldi': '09:10', 'Caserta': '09:45' } },
        { t: '09:00', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '09:00', 'Napoli Corso Garibaldi': '09:20', 'Caserta': '10:00' } },
        { t: '09:20', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '09:20', 'Napoli Corso Garibaldi': '09:30', 'Caserta': '10:30' } },
        { t: '10:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '10:30', 'Santa Maria Capua Vetere': '10:40', 'Capua': '10:50', 'Sparanise': '11:10', 'Casale': '11:30' } },
        { t: '10:30', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '10:30', 'Napoli Corso Garibaldi': '10:50', 'Caserta': '11:30' } },
        { t: '11:30', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '11:30', 'Napoli Corso Garibaldi': '11:40', 'Caserta': '12:30' } },
        { t: '11:45', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '11:45', 'Napoli Corso Garibaldi': '12:00', 'Caserta': '13:00' } },
        { t: '12:00', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '12:00', 'Napoli Corso Garibaldi': '12:10', 'Caserta': '13:00' } },
        { t: '12:50', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '12:50', 'Napoli Corso Garibaldi': '13:00', 'Caserta': '14:00' } },
        { t: '13:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '13:00', 'Santa Maria Capua Vetere': '13:10', 'Capua': '13:20', 'Sparanise': '13:35', 'S. Andrea Del Pizzone': '13:40', 'Pugliano': '14:10' } },
        { t: '13:20', s: 'Napoli Corso Garibaldi', validity: 'Sc', times: { 'Napoli Corso Garibaldi': '13:20', 'Caserta': '14:10' } },
        { t: '13:30', s: 'Università Monte Sant\'Angelo', validity: 'Sc', times: { 'Università Monte Sant\'Angelo': '13:30', 'Caserta': '14:50' } },
        { t: '14:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '14:00', 'Santa Maria Capua Vetere': '14:10', 'Capua': '14:20', 'Sparanise': '14:30', 'Casale': '14:45', 'Fontanelle': '15:00' } },
        { t: '14:05', s: 'NAPOLI Via San Felice', validity: 'A6', times: { 'NAPOLI Via San Felice': '14:05', 'Napoli Corso Garibaldi': '14:15', 'Caserta': '15:00' } },
        { t: '14:10', s: 'Napoli Piazza Municipio', validity: 'Sc', times: { 'Napoli Piazza Municipio': '14:10', 'Napoli Corso Garibaldi': '14:20', 'Caserta': '15:10' } },
        { t: '14:10', s: 'Università Monte Sant\'Angelo', validity: 'A6', times: { 'Università Monte Sant\'Angelo': '14:10', 'Caserta': '15:15' } },
        { t: '14:50', s: 'NAPOLI Piazza Dante', validity: 'A6', times: { 'NAPOLI Piazza Dante': '14:50', 'NAPOLI Via San Felice': '14:55', 'Napoli Corso Garibaldi': '15:10', 'Caserta': '16:00' } },
        { t: '15:00', s: 'Napoli Zona Ospedaliera', validity: 'A6', times: { 'Napoli Zona Ospedaliera': '15:00', 'Caserta': '16:10' } },
        { t: '15:50', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '15:50', 'Napoli Corso Garibaldi': '16:00', 'Caserta': '16:50' } },
        { t: '16:10', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '16:10', 'Napoli Corso Garibaldi': '16:20', 'Caserta': '17:10' } },
        { t: '16:30', s: 'Università Monte Sant\'Angelo', validity: 'Sc', times: { 'Università Monte Sant\'Angelo': '16:30', 'Caserta': '18:00' } },
        { t: '17:15', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '17:15', 'Napoli Corso Garibaldi': '17:25', 'Caserta': '18:15' } },
        { t: '17:15', s: 'Napoli Zona Ospedaliera', validity: 'A6', times: { 'Napoli Zona Ospedaliera': '17:15', 'NAPOLI Piazza Dante': '17:40', 'Caserta': '18:35' } },
        { t: '17:50', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '17:50', 'Napoli Corso Garibaldi': '18:20', 'Caserta': '19:10' } },
        { t: '18:10', s: 'Università Monte Sant\'Angelo', validity: 'Sc', times: { 'Università Monte Sant\'Angelo': '18:10', 'Caserta': '19:20' } },
        { t: '18:50', s: 'Napoli Corso Garibaldi', validity: 'A6', times: { 'Napoli Corso Garibaldi': '18:50', 'Caserta': '19:50' } },
        { t: '18:55', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '18:55', 'Napoli Corso Garibaldi': '19:00', 'Caserta': '20:10' } },
        { t: '19:35', s: 'Napoli Corso Garibaldi', validity: 'A6', times: { 'Napoli Corso Garibaldi': '19:35', 'Caserta': '20:30' } }
      ]
    },
    {
      name: 'ANG · Napoli → Caserta (DOM/FES)',
      url: 'https://www.angelinobus.it/orari/napoli-caserta/festivo/',
      onlySun: true,
      dur: 52,
      stops: ['Napoli Piazza Municipio', 'Caserta'],
      deps: [
        { t: '08:00', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '08:00', 'Caserta': '09:00' } },
        { t: '09:00', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '09:00', 'Caserta': '09:40' } },
        { t: '10:00', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '10:00', 'Caserta': '10:50' } },
        { t: '13:10', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '13:10', 'Caserta': '13:50' } },
        { t: '16:30', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '16:30', 'Caserta': '17:30' } },
        { t: '18:50', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '18:50', 'Caserta': '19:50' } }
      ]
    },
    {
      name: 'ANG · Caserta → Fisciano UniSa (FER)',
      url: 'https://www.angelinobus.it/orari/caserta-fisciano/feriale/',
      noSun: true,
      dur: 85,
      stops: ['Afragola', 'Cardito', 'Caivano', 'San Nicola la Strada', 'Caserta', 'Fisciano', 'Lancusi'],
      deps: [
        { t: '07:05', s: 'Afragola', validity: 'Sc', times: { 'Afragola': '07:05', 'Cardito': '07:10', 'Caivano': '07:15', 'San Nicola la Strada': '07:30', 'Caserta': '07:45', 'Fisciano': '08:50', 'Lancusi': '08:55' } },
        { t: '09:25', s: 'Cardito', validity: 'Sc', times: { 'Cardito': '09:25', 'Caivano': '09:30', 'San Nicola la Strada': '09:50', 'Caserta': '10:00', 'Fisciano': '11:00', 'Lancusi': '11:10' } },
        { t: '10:50', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '10:50', 'Fisciano': '11:50', 'Lancusi': '12:00' } },
        { t: '13:30', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '13:30', 'Fisciano': '14:40', 'Lancusi': '14:50' } },
        { t: '17:30', s: 'Caserta', validity: 'Sc', times: { 'Caserta': '17:30', 'Fisciano': '18:25', 'Lancusi': '18:30' } }
      ]
    },
    {
      name: 'ANG · Fisciano UniSa → Caserta (FER)',
      url: 'https://www.angelinobus.it/orari/fisciano-caserta/feriale/',
      noSun: true,
      dur: 86,
      stops: ['Lancusi', 'Fisciano', 'Caserta', 'San Nicola la Strada', 'Caivano', 'Cardito', 'Afragola'],
      deps: [
        { t: '09:00', s: 'Lancusi', validity: 'Sc', times: { 'Lancusi': '09:00', 'Fisciano': '09:05', 'Caserta': '10:00' } },
        { t: '11:50', s: 'Lancusi', validity: 'Sc', times: { 'Lancusi': '11:50', 'Fisciano': '12:00', 'Caserta': '12:55', 'San Nicola la Strada': '13:10' } },
        { t: '14:05', s: 'Lancusi', validity: 'Sc', times: { 'Lancusi': '14:05', 'Fisciano': '14:15', 'Caserta': '15:15', 'San Nicola la Strada': '15:30', 'Caivano': '15:45', 'Cardito': '15:55', 'Afragola': '16:00' } },
        { t: '16:20', s: 'Lancusi', validity: 'Sc', times: { 'Lancusi': '16:20', 'Fisciano': '16:30', 'Caserta': '17:20' } },
        { t: '18:30', s: 'Lancusi', validity: 'Sc', times: { 'Lancusi': '18:30', 'Fisciano': '18:40', 'Caserta': '19:40', 'San Nicola la Strada': '19:55', 'Caivano': '20:05', 'Cardito': '20:15', 'Afragola': '20:25' } }
      ]
    },
    {
      name: 'ANG · Caserta → Baia Domizia (FER)',
      url: 'https://www.angelinobus.it/orari/caserta-baia-domizia/feriale/',
      noSun: true,
      dur: 112,
      stops: ['Caserta', 'Santa Maria Capua Vetere', 'Capua', 'Brezza', 'S. Andrea Del Pizzone', 'Mondragone', 'Cellole', 'Baia Murena', 'Baia Domizia', 'Nocelleto', 'Carinola', 'Casanova', 'Falciano del Massico', 'Sparanise'],
      deps: [
        { t: '06:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '06:30', 'Santa Maria Capua Vetere': '06:40', 'Capua': '06:50', 'Brezza': '06:55', 'S. Andrea Del Pizzone': '07:05', 'Mondragone': '07:25', 'Cellole': '07:40', 'Baia Murena': '07:50', 'Baia Domizia': '08:00' } },
        { t: '07:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:00', 'Santa Maria Capua Vetere': '07:10', 'Capua': '07:20', 'Brezza': '07:30', 'S. Andrea Del Pizzone': '07:40', 'Nocelleto': '07:50', 'Carinola': '07:55', 'Casanova': '08:00', 'Falciano del Massico': '08:10', 'Mondragone': '08:25', 'Cellole': '08:40', 'Baia Murena': '08:50', 'Baia Domizia': '09:00' } },
        { t: '08:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '08:00', 'Santa Maria Capua Vetere': '08:20', 'Capua': '08:30', 'Brezza': '08:40', 'S. Andrea Del Pizzone': '08:50', 'Nocelleto': '08:55', 'Carinola': '09:00', 'Casanova': '09:05', 'Falciano del Massico': '09:10', 'Mondragone': '09:25', 'Cellole': '09:40', 'Baia Murena': '09:50', 'Baia Domizia': '10:00' } },
        { t: '09:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '09:00', 'Santa Maria Capua Vetere': '09:10', 'Capua': '09:20', 'Brezza': '09:30', 'S. Andrea Del Pizzone': '09:40', 'Nocelleto': '09:45', 'Carinola': '09:50', 'Casanova': '09:55', 'Falciano del Massico': '10:00', 'Mondragone': '10:15', 'Cellole': '10:30', 'Baia Murena': '10:40', 'Baia Domizia': '10:50' } },
        { t: '12:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '12:00', 'Santa Maria Capua Vetere': '12:10', 'Capua': '12:20', 'Brezza': '12:30', 'S. Andrea Del Pizzone': '12:45', 'Nocelleto': '12:50', 'Carinola': '12:55', 'Casanova': '13:00', 'Falciano del Massico': '13:05', 'Mondragone': '13:20', 'Cellole': '13:40', 'Baia Murena': '13:50', 'Baia Domizia': '14:00' } },
        { t: '13:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '13:30', 'Santa Maria Capua Vetere': '13:40', 'Capua': '13:50', 'Sparanise': '14:05', 'S. Andrea Del Pizzone': '14:20', 'Mondragone': '14:50', 'Cellole': '15:10', 'Baia Murena': '15:20', 'Baia Domizia': '15:30' } },
        { t: '14:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '14:10', 'Santa Maria Capua Vetere': '14:20', 'Capua': '14:30', 'Brezza': '14:40', 'Sparanise': '14:50', 'S. Andrea Del Pizzone': '15:00', 'Carinola': '15:05', 'Casanova': '15:10', 'Mondragone': '15:25', 'Cellole': '15:40', 'Baia Murena': '15:50', 'Baia Domizia': '16:00' } },
        { t: '15:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '15:30', 'Santa Maria Capua Vetere': '15:40', 'Capua': '15:50', 'Sparanise': '16:00', 'S. Andrea Del Pizzone': '16:10', 'Nocelleto': '16:20', 'Carinola': '16:25', 'Casanova': '16:30', 'Falciano del Massico': '16:35', 'Mondragone': '16:50', 'Cellole': '17:00', 'Baia Murena': '17:10', 'Baia Domizia': '17:20' } },
        { t: '16:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '16:00', 'Santa Maria Capua Vetere': '16:10', 'Capua': '16:20', 'S. Andrea Del Pizzone': '16:40', 'Nocelleto': '16:50', 'Carinola': '16:55', 'Casanova': '17:00', 'Falciano del Massico': '17:05', 'Mondragone': '17:20', 'Cellole': '17:35', 'Baia Murena': '17:45', 'Baia Domizia': '17:55' } },
        { t: '17:20', s: 'Caserta', validity: 'A6', times: { 'Caserta': '17:20', 'Santa Maria Capua Vetere': '17:30', 'Capua': '17:40', 'Brezza': '17:50', 'S. Andrea Del Pizzone': '18:00', 'Nocelleto': '18:05', 'Carinola': '18:10', 'Casanova': '18:15', 'Falciano del Massico': '18:20', 'Mondragone': '18:35', 'Cellole': '18:50', 'Baia Murena': '19:00', 'Baia Domizia': '19:10' } },
        { t: '18:20', s: 'Caserta', validity: 'A6', times: { 'Caserta': '18:20', 'Santa Maria Capua Vetere': '18:30', 'Capua': '18:40', 'Brezza': '18:50', 'S. Andrea Del Pizzone': '19:00', 'Nocelleto': '19:05', 'Carinola': '19:10', 'Casanova': '19:15', 'Falciano del Massico': '19:20', 'Mondragone': '19:35', 'Cellole': '19:50', 'Baia Murena': '20:00', 'Baia Domizia': '20:10' } }
      ]
    },
    {
      name: 'ANG · Baia Domizia → Caserta (FER)',
      url: 'https://www.angelinobus.it/orari/baia-domizia-caserta/feriale/',
      noSun: true,
      dur: 114,
      stops: ['Baia Domizia', 'Baia Murena', 'Cellole', 'Mondragone', 'Falciano del Massico', 'Casanova', 'Carinola', 'Nocelleto', 'S. Andrea Del Pizzone', 'Brezza', 'Capua', 'Santa Maria Capua Vetere', 'Caserta', 'Cappella Reale', 'Sparanise'],
      deps: [
        { t: '05:30', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '05:30', 'Baia Murena': '05:40', 'Cellole': '05:50', 'Mondragone': '06:00', 'Falciano del Massico': '06:10', 'Casanova': '06:15', 'Carinola': '06:20', 'Nocelleto': '06:25', 'S. Andrea Del Pizzone': '06:30', 'Brezza': '06:35', 'Capua': '06:40', 'Santa Maria Capua Vetere': '06:50', 'Caserta': '07:00' } },
        { t: '06:30', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '06:30', 'Baia Murena': '06:40', 'Cellole': '06:50', 'Mondragone': '06:55', 'Cappella Reale': '07:20', 'S. Andrea Del Pizzone': '07:40', 'Brezza': '07:50', 'Capua': '08:00', 'Santa Maria Capua Vetere': '08:10', 'Caserta': '08:20' } },
        { t: '08:00', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '08:00', 'Baia Murena': '08:10', 'Cellole': '08:20', 'Mondragone': '08:35', 'Falciano del Massico': '08:45', 'Casanova': '08:50', 'Carinola': '08:55', 'Nocelleto': '09:05', 'S. Andrea Del Pizzone': '09:15', 'Brezza': '09:30', 'Capua': '09:40', 'Santa Maria Capua Vetere': '09:50', 'Caserta': '10:00' } },
        { t: '09:00', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '09:00', 'Baia Murena': '09:10', 'Cellole': '09:20', 'Mondragone': '09:35', 'Cappella Reale': '09:50', 'S. Andrea Del Pizzone': '10:05', 'Brezza': '10:15', 'Capua': '10:40', 'Santa Maria Capua Vetere': '10:50', 'Caserta': '11:00' } },
        { t: '10:00', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '10:00', 'Baia Murena': '10:10', 'Cellole': '10:20', 'Mondragone': '10:35', 'Falciano del Massico': '10:45', 'Casanova': '10:50', 'Carinola': '10:55', 'S. Andrea Del Pizzone': '11:00', 'Brezza': '11:10', 'Capua': '11:20', 'Santa Maria Capua Vetere': '11:30', 'Caserta': '12:50' } },
        { t: '12:00', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '12:00', 'Baia Murena': '12:10', 'Cellole': '12:20', 'Mondragone': '12:35', 'Falciano del Massico': '12:50', 'Casanova': '12:55', 'Carinola': '13:00', 'Nocelleto': '13:05', 'S. Andrea Del Pizzone': '13:10', 'Brezza': '13:20', 'Capua': '13:30', 'Santa Maria Capua Vetere': '13:40', 'Caserta': '13:50' } },
        { t: '15:25', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '15:25', 'Casanova': '15:30', 'Carinola': '15:35', 'Nocelleto': '15:45', 'S. Andrea Del Pizzone': '15:55', 'Brezza': '16:10', 'Capua': '16:20', 'Santa Maria Capua Vetere': '16:30', 'Caserta': '16:40' } },
        { t: '15:30', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '15:30', 'Baia Murena': '15:40', 'Cellole': '15:50', 'Mondragone': '16:05', 'Falciano del Massico': '16:20', 'Casanova': '16:25', 'Carinola': '16:30', 'Nocelleto': '16:40', 'S. Andrea Del Pizzone': '16:50', 'Brezza': '17:00', 'Capua': '17:10', 'Santa Maria Capua Vetere': '17:20', 'Caserta': '17:30' } },
        { t: '16:30', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '16:30', 'Baia Murena': '16:40', 'Cellole': '16:50', 'Mondragone': '17:05', 'Falciano del Massico': '17:20', 'Casanova': '17:25', 'Carinola': '17:30', 'Nocelleto': '17:40', 'Sparanise': '17:55', 'Capua': '18:10', 'Santa Maria Capua Vetere': '18:20', 'Caserta': '18:30' } },
        { t: '17:30', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '17:30', 'Baia Murena': '17:40', 'Cellole': '17:50', 'Mondragone': '18:05', 'Falciano del Massico': '18:15', 'Casanova': '18:20', 'Carinola': '18:25', 'Nocelleto': '18:30', 'S. Andrea Del Pizzone': '18:40', 'Brezza': '18:50', 'Capua': '19:00', 'Santa Maria Capua Vetere': '19:10', 'Caserta': '19:20' } },
        { t: '19:00', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '19:00', 'Baia Murena': '19:10', 'Cellole': '19:25', 'Mondragone': '19:35', 'Falciano del Massico': '19:50', 'Casanova': '19:55', 'Carinola': '20:00', 'Nocelleto': '20:05', 'S. Andrea Del Pizzone': '20:15', 'Brezza': '20:25', 'Capua': '20:40', 'Santa Maria Capua Vetere': '20:50', 'Caserta': '21:00' } },
        { t: '20:30', s: 'Baia Domizia', validity: 'A6', times: { 'Baia Domizia': '20:30', 'Baia Murena': '20:40', 'Cellole': '20:50', 'Mondragone': '21:05', 'S. Andrea Del Pizzone': '21:25', 'Sparanise': '21:35', 'Capua': '21:50', 'Santa Maria Capua Vetere': '22:00', 'Caserta': '22:10' } }
      ]
    },
    {
      name: 'ANG · Sessa Aurunca → Falciano Scalo (FER)',
      url: 'https://www.angelinobus.it/orari/sessa-aurunca-falciano-scalo/feriale/',
      noSun: true,
      dur: 48,
      stops: ['Sessa Aurunca', 'Cascano', 'Casale', 'Nocelleto', 'Carinola', 'Casanova', 'Falciano del Massico', 'S. Andrea Del Pizzone', 'Ventaroli', 'Francolise'],
      deps: [
        { t: '08:30', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '08:30', 'Cascano': '08:40', 'Casale': '08:50', 'Nocelleto': '09:00', 'Carinola': '09:05', 'Casanova': '09:10', 'Falciano del Massico': '09:20' } },
        { t: '09:30', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '09:30', 'Cascano': '09:40', 'Casale': '09:50', 'Nocelleto': '10:00', 'Carinola': '10:05', 'Casanova': '10:10', 'Falciano del Massico': '10:20' } },
        { t: '10:30', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '10:30', 'Cascano': '10:40', 'Casale': '10:50', 'Nocelleto': '11:00', 'Carinola': '11:05', 'Casanova': '11:10', 'Falciano del Massico': '11:20' } },
        { t: '12:15', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '12:15', 'Cascano': '12:25', 'S. Andrea Del Pizzone': '12:40', 'Carinola': '12:50' } },
        { t: '12:15', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '12:15', 'Cascano': '12:25', 'Nocelleto': '12:40', 'S. Andrea Del Pizzone': '12:50', 'Carinola': '12:55', 'Falciano del Massico': '13:00' } },
        { t: '12:30', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '12:30', 'Cascano': '12:40', 'Ventaroli': '12:50', 'Carinola': '12:55', 'Casanova': '13:00', 'Falciano del Massico': '13:05' } },
        { t: '12:30', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '12:30', 'Cascano': '12:40', 'Casale': '12:50', 'Nocelleto': '13:00', 'Carinola': '13:05', 'Casanova': '13:10', 'Falciano del Massico': '13:20' } },
        { t: '13:15', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '13:15', 'Cascano': '13:40', 'S. Andrea Del Pizzone': '13:45', 'Casanova': '13:50', 'Falciano del Massico': '14:00' } },
        { t: '13:15', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '13:15', 'Cascano': '13:40', 'Ventaroli': '13:50', 'Carinola': '13:55', 'Casanova': '14:00', 'Falciano del Massico': '14:05' } },
        { t: '13:15', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '13:15', 'Cascano': '13:40', 'Nocelleto': '13:50', 'Carinola': '13:55', 'Casanova': '14:00', 'Falciano del Massico': '14:05' } },
        { t: '14:10', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '14:10', 'Cascano': '14:20', 'S. Andrea Del Pizzone': '14:50' } },
        { t: '14:15', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '14:15', 'Cascano': '14:25', 'Francolise': '14:35', 'Nocelleto': '14:40', 'S. Andrea Del Pizzone': '14:45', 'Carinola': '14:50', 'Casanova': '14:55', 'Falciano del Massico': '15:00' } },
        { t: '14:15', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '14:15', 'Cascano': '14:25', 'Francolise': '14:35', 'Nocelleto': '14:40', 'S. Andrea Del Pizzone': '14:45', 'Carinola': '14:50', 'Casanova': '14:55', 'Falciano del Massico': '15:00' } },
        { t: '17:00', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '17:00', 'Cascano': '17:30', 'Casale': '17:40', 'Francolise': '17:50', 'Nocelleto': '18:00', 'S. Andrea Del Pizzone': '18:05', 'Carinola': '18:10', 'Casanova': '18:15' } }
      ]
    },
    {
      name: 'ANG · Falciano Scalo → Sessa Aurunca (FER)',
      url: 'https://www.angelinobus.it/orari/falciano-scalo-sessa-aurunca/feriale/',
      noSun: true,
      dur: 50,
      stops: ['Falciano del Massico', 'Casanova', 'Carinola', 'S. Andrea Del Pizzone', 'Nocelleto', 'Francolise', 'Sessa Aurunca', 'Casale', 'Cascano'],
      deps: [
        { t: '07:20', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '07:20', 'Casanova': '07:30', 'Carinola': '07:35', 'S. Andrea Del Pizzone': '07:40', 'Nocelleto': '07:50', 'Francolise': '08:05', 'Sessa Aurunca': '08:20' } },
        { t: '07:20', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '07:20', 'Casanova': '07:25', 'Carinola': '07:30', 'Nocelleto': '07:35', 'Casale': '07:45', 'Cascano': '08:00', 'Sessa Aurunca': '08:10' } },
        { t: '07:25', s: 'Carinola', validity: 'A6', times: { 'Carinola': '07:25', 'Nocelleto': '07:30', 'Sessa Aurunca': '08:10' } },
        { t: '07:30', s: 'S. Andrea Del Pizzone', validity: 'A6', times: { 'S. Andrea Del Pizzone': '07:30', 'Cascano': '08:00', 'Sessa Aurunca': '08:15' } },
        { t: '09:30', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '09:30', 'Casanova': '09:40', 'Carinola': '09:45', 'Nocelleto': '09:50', 'Casale': '10:00', 'Cascano': '10:10', 'Sessa Aurunca': '10:20' } },
        { t: '11:00', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '11:00', 'Casanova': '11:10', 'Carinola': '11:15', 'Nocelleto': '11:20', 'Casale': '11:30', 'Cascano': '11:40', 'Sessa Aurunca': '11:50' } },
        { t: '12:00', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '12:00', 'Casanova': '12:10', 'Carinola': '12:15', 'Nocelleto': '12:20', 'Casale': '12:30', 'Cascano': '12:40', 'Sessa Aurunca': '12:50' } }
      ]
    },
    {
      name: 'ANG · Teano → Falciano Scalo (FER)',
      url: 'https://www.angelinobus.it/orari/teano-falciano-scalo/feriale/',
      noSun: true,
      dur: 17,
      stops: ['Casale', 'Nocelleto', 'Carinola', 'Falciano del Massico', 'Casanova'],
      deps: [
        { t: '05:50', s: 'Casale', validity: 'A6', times: { 'Casale': '05:50', 'Nocelleto': '06:00', 'Carinola': '06:05', 'Falciano del Massico': '06:15' } },
        { t: '06:45', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '06:45', 'Carinola': '06:50', 'Casanova': '06:55', 'Falciano del Massico': '07:00' } },
        { t: '08:30', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '08:30', 'Carinola': '08:35', 'Casanova': '08:45', 'Falciano del Massico': '08:55' } },
        { t: '09:55', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '09:55', 'Carinola': '10:00', 'Casanova': '10:05', 'Falciano del Massico': '10:10' } },
        { t: '12:00', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '12:00', 'Carinola': '12:05', 'Casanova': '12:10', 'Falciano del Massico': '12:15' } },
        { t: '13:40', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '13:40', 'Carinola': '13:45', 'Casanova': '13:50', 'Falciano del Massico': '13:55' } },
        { t: '14:45', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '14:45', 'Carinola': '14:50', 'Casanova': '14:55', 'Falciano del Massico': '15:00' } },
        { t: '15:00', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '15:00', 'Carinola': '15:05', 'Casanova': '15:10', 'Falciano del Massico': '15:15' } },
        { t: '15:50', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '15:50', 'Carinola': '15:55', 'Casanova': '16:00', 'Falciano del Massico': '16:05' } },
        { t: '16:50', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '16:50', 'Carinola': '16:55', 'Casanova': '17:00', 'Falciano del Massico': '17:05' } },
        { t: '17:50', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '17:50', 'Carinola': '17:55', 'Casanova': '18:00', 'Falciano del Massico': '18:05' } },
        { t: '18:40', s: 'Nocelleto', validity: 'A6', times: { 'Nocelleto': '18:40', 'Carinola': '18:45', 'Casanova': '18:50', 'Falciano del Massico': '18:55' } }
      ]
    },
    {
      name: 'ANG · Falciano Scalo → Teano (FER)',
      url: 'https://www.angelinobus.it/orari/falciano-scalo-teano/feriale/',
      noSun: true,
      dur: 25,
      stops: ['Falciano del Massico', 'Casanova', 'Carinola', 'Nocelleto', 'Casale', 'Teano'],
      deps: [
        { t: '06:20', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '06:20', 'Casanova': '06:35', 'Carinola': '06:40', 'Nocelleto': '06:45' } },
        { t: '07:10', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '07:10', 'Casanova': '07:20', 'Carinola': '07:30', 'Nocelleto': '07:40', 'Casale': '07:50', 'Teano': '08:15' } },
        { t: '07:40', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '07:40', 'Casanova': '07:50', 'Carinola': '07:55', 'Nocelleto': '08:00' } },
        { t: '09:35', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '09:35', 'Casanova': '09:45', 'Carinola': '09:50', 'Nocelleto': '09:55' } },
        { t: '10:40', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '10:40', 'Casanova': '10:50', 'Carinola': '10:55', 'Nocelleto': '11:00' } },
        { t: '13:20', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '13:20', 'Casanova': '13:35', 'Carinola': '13:40', 'Nocelleto': '13:45' } },
        { t: '14:40', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '14:40', 'Nocelleto': '15:00' } },
        { t: '15:30', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '15:30', 'Casanova': '15:40', 'Carinola': '15:45', 'Nocelleto': '15:50' } },
        { t: '16:30', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '16:30', 'Casanova': '16:40', 'Carinola': '16:45', 'Nocelleto': '16:50' } },
        { t: '17:30', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '17:30', 'Casanova': '17:40', 'Carinola': '17:45', 'Nocelleto': '17:50' } },
        { t: '19:40', s: 'Falciano del Massico', validity: 'A6', times: { 'Falciano del Massico': '19:40', 'Casanova': '19:50', 'Carinola': '19:55', 'Casale': '20:05' } }
      ]
    }
  ]
});
