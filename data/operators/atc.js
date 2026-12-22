// PendolApp — Operatore: ATC Bus (Alto Casertano, Caserta, Napoli Aeroporto & Porto)
// Fonte: https://www.atcbus.it/autolinee-tpl/ (tabelle ufficiali 2025/2026)

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'atc',
  name: 'ATC Bus',
  region: 'campania',
  badge: 'Web/PDF',
  color: '#E0F2FE',
  fg: '#0369A1',
  icon: '🚌',
  url: 'https://www.atcbus.it/autolinee-tpl/',
  note: 'Alto Casertano (Raviscanina–Capua), Sessa Aurunca–Caserta e Caserta–Napoli Capodichino/Porto.',
  lines: [
    {
      name: 'ATC · Capua → Caiazzo → Dragoni → Alife → Piedimonte → S.Angelo d\'Alife → Raviscanina',
      url: 'https://www.atcbus.it/raviscanina-capua/',
      noSun: true,
      dur: 90,
      stops: ['Capua', 'Pontelatone', 'Piana di Monte Verna', 'Caiazzo', 'Alvignano', 'Dragoni', 'Alife', 'Piedimonte Matese', 'S.Angelo d\'Alife Centro', 'Raviscanina'],
      deps: [
        { t: '06:10', s: 'Capua', validity: 'A6', times: { 'Capua': '06:10', 'Pontelatone': '06:20', 'Piana di Monte Verna': '06:25', 'Caiazzo': '06:30', 'Alvignano': '06:40', 'Dragoni': '06:45', 'Alife': '06:50', 'Raviscanina': '07:10' } },
        { t: '12:50', s: 'Capua', validity: 'A6', times: { 'Capua': '12:50', 'Pontelatone': '13:00', 'Piana di Monte Verna': '13:05', 'Caiazzo': '13:22', 'Alvignano': '13:30', 'Dragoni': '13:35', 'Alife': '13:45', 'Piedimonte Matese': '13:53', 'S.Angelo d\'Alife Centro': '14:15', 'Raviscanina': '14:20' } }
      ]
    },
    {
      name: 'ATC · Raviscanina → S.Angelo d\'Alife → Piedimonte → Alife → Dragoni → Caiazzo → Capua',
      url: 'https://www.atcbus.it/raviscanina-capua/',
      noSun: true,
      dur: 70,
      stops: ['Raviscanina', 'S.Angelo d\'Alife Centro', 'Piedimonte Matese', 'Alife', 'Dragoni', 'Alvignano', 'Caiazzo', 'Piana di Monte Verna', 'Pontelatone', 'Capua'],
      deps: [
        { t: '07:10', s: 'Raviscanina', validity: 'A6', times: { 'Raviscanina': '07:10', 'S.Angelo d\'Alife Centro': '07:15', 'Piedimonte Matese': '07:32', 'Alife': '07:40', 'Dragoni': '07:50', 'Alvignano': '07:55', 'Caiazzo': '08:05', 'Piana di Monte Verna': '08:10', 'Pontelatone': '08:15', 'Capua': '08:20' } },
        { t: '14:30', s: 'Raviscanina', validity: 'A6', times: { 'Raviscanina': '14:30', 'S.Angelo d\'Alife Centro': '14:35', 'Piedimonte Matese': '14:45', 'Alife': '14:52', 'Dragoni': '15:02', 'Alvignano': '15:07', 'Caiazzo': '15:17', 'Piana di Monte Verna': '15:22', 'Pontelatone': '15:27', 'Capua': '15:37' } }
      ]
    },
    {
      name: 'ATC · Sessa Aurunca → Sparanise → S.Maria C.V. → Caserta',
      url: 'https://www.atcbus.it/sessa-aurunca-caserta-via-autostrada/',
      noSun: true,
      dur: 55,
      stops: ['Sessa Aurunca', 'Sparanise', 'Santa Maria Capua Vetere', 'Caserta'],
      deps: [
        { t: '07:00', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '07:00', 'Sparanise': '07:20', 'Santa Maria Capua Vetere': '07:40', 'Caserta': '07:55' } },
        { t: '09:00', s: 'Sessa Aurunca', validity: 'A6', times: { 'Sessa Aurunca': '09:00', 'Sparanise': '09:20', 'Santa Maria Capua Vetere': '09:40', 'Caserta': '09:55' } }
      ]
    },
    {
      name: 'ATC · Caserta → S.Maria C.V. → Sparanise → Sessa Aurunca',
      url: 'https://www.atcbus.it/sessa-aurunca-caserta-via-autostrada/',
      noSun: true,
      dur: 55,
      stops: ['Caserta', 'Santa Maria Capua Vetere', 'Sparanise', 'Sessa Aurunca'],
      deps: [
        { t: '08:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '08:00', 'Sparanise': '08:20', 'Sessa Aurunca': '08:35' } },
        { t: '14:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '14:10', 'Santa Maria Capua Vetere': '14:20', 'Sparanise': '14:45', 'Sessa Aurunca': '15:00' } }
      ]
    },
    {
      name: 'ATC · Capua → S.Maria C.V. → Caserta → Aeroporto Capodichino → Napoli Porto (FER)',
      url: 'https://www.atcbus.it/bus-porto-e-aeroporto-di-napoli/',
      noSun: true,
      dur: 65,
      stops: ['Capua', 'Santa Maria Capua Vetere', 'Caserta', 'San Nicola la Strada', 'Aeroporto Capodichino', 'Napoli Corso Garibaldi', 'Napoli Piazza Municipio'],
      deps: [
        { t: '06:00', s: 'Capua', validity: 'A6', times: { 'Capua': '06:00', 'Santa Maria Capua Vetere': '06:10', 'Caserta': '06:25', 'San Nicola la Strada': '06:30', 'Aeroporto Capodichino': '06:50' } },
        { t: '06:20', s: 'Capua', validity: 'A6', times: { 'Capua': '06:20', 'Santa Maria Capua Vetere': '06:30', 'Caserta': '06:50', 'San Nicola la Strada': '06:55', 'Aeroporto Capodichino': '07:15' } },
        { t: '07:05', s: 'Capua', validity: 'A6', times: { 'Capua': '07:05', 'Santa Maria Capua Vetere': '07:15', 'Caserta': '07:35', 'San Nicola la Strada': '07:40', 'Aeroporto Capodichino': '08:05' } },
        { t: '07:40', s: 'Capua', validity: 'A6', times: { 'Capua': '07:40', 'Santa Maria Capua Vetere': '07:50', 'Caserta': '08:20', 'San Nicola la Strada': '08:25', 'Aeroporto Capodichino': '08:45' } },
        { t: '09:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '09:10', 'San Nicola la Strada': '09:15', 'Aeroporto Capodichino': '09:35' } },
        { t: '10:20', s: 'Caserta', validity: 'A6', times: { 'Caserta': '10:20', 'San Nicola la Strada': '10:25', 'Aeroporto Capodichino': '10:45' } },
        { t: '11:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '11:10', 'San Nicola la Strada': '11:15', 'Aeroporto Capodichino': '11:35' } },
        { t: '12:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '12:10', 'San Nicola la Strada': '12:15', 'Aeroporto Capodichino': '12:35' } },
        { t: '12:40', s: 'Capua', validity: 'A6', times: { 'Capua': '12:40', 'Santa Maria Capua Vetere': '12:50', 'Caserta': '13:10', 'San Nicola la Strada': '13:15', 'Aeroporto Capodichino': '13:35' } },
        { t: '13:40', s: 'Capua', validity: 'A6', times: { 'Capua': '13:40', 'Santa Maria Capua Vetere': '13:50', 'Caserta': '14:10', 'San Nicola la Strada': '14:15', 'Aeroporto Capodichino': '14:35' } },
        { t: '14:40', s: 'Capua', validity: 'A6', times: { 'Capua': '14:40', 'Santa Maria Capua Vetere': '14:50', 'Caserta': '15:10', 'San Nicola la Strada': '15:15', 'Aeroporto Capodichino': '15:35' } },
        { t: '16:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '16:10', 'San Nicola la Strada': '16:15', 'Aeroporto Capodichino': '16:35' } },
        { t: '17:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '17:10', 'San Nicola la Strada': '17:15', 'Aeroporto Capodichino': '17:35' } },
        { t: '18:10', s: 'Caserta', validity: 'A6', times: { 'Caserta': '18:10', 'San Nicola la Strada': '18:15', 'Aeroporto Capodichino': '18:50' } }
      ]
    },
    {
      name: 'ATC · Napoli Porto → Aeroporto Capodichino → Caserta → S.Maria C.V. → Capua (FER)',
      url: 'https://www.atcbus.it/bus-porto-e-aeroporto-di-napoli/',
      noSun: true,
      dur: 65,
      stops: ['Napoli Piazza Municipio', 'Napoli Corso Garibaldi', 'Aeroporto Capodichino', 'San Nicola la Strada', 'Caserta', 'Santa Maria Capua Vetere', 'Capua'],
      deps: [
        { t: '07:15', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '07:15', 'Napoli Corso Garibaldi': '07:28', 'Aeroporto Capodichino': '07:35', 'San Nicola la Strada': '08:10', 'Caserta': '08:15' } },
        { t: '08:10', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '08:10', 'Napoli Corso Garibaldi': '08:23', 'Aeroporto Capodichino': '08:30', 'San Nicola la Strada': '09:05', 'Caserta': '09:10' } },
        { t: '09:00', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '09:00', 'Napoli Corso Garibaldi': '09:18', 'Aeroporto Capodichino': '09:25', 'San Nicola la Strada': '09:55', 'Caserta': '10:00' } },
        { t: '10:05', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '10:05', 'Napoli Corso Garibaldi': '10:23', 'Aeroporto Capodichino': '10:35', 'San Nicola la Strada': '11:05', 'Caserta': '11:10' } },
        { t: '11:35', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '11:35', 'Napoli Corso Garibaldi': '11:53', 'Aeroporto Capodichino': '12:05', 'San Nicola la Strada': '12:35', 'Caserta': '12:40' } },
        { t: '13:05', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '13:05', 'Napoli Corso Garibaldi': '13:23', 'Aeroporto Capodichino': '13:35', 'San Nicola la Strada': '14:10', 'Caserta': '14:15' } },
        { t: '14:00', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '14:00', 'Napoli Corso Garibaldi': '14:18', 'Aeroporto Capodichino': '14:30', 'San Nicola la Strada': '15:00', 'Caserta': '15:05' } },
        { t: '15:05', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '15:05', 'Napoli Corso Garibaldi': '15:23', 'Aeroporto Capodichino': '15:35', 'San Nicola la Strada': '16:05', 'Caserta': '16:10' } },
        { t: '16:55', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '16:55', 'Napoli Corso Garibaldi': '17:13', 'Aeroporto Capodichino': '17:25', 'Caserta': '18:00' } },
        { t: '18:00', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '18:00', 'Napoli Corso Garibaldi': '18:15', 'Aeroporto Capodichino': '18:30', 'Caserta': '19:05' } },
        { t: '19:55', s: 'Napoli Piazza Municipio', validity: 'A6', times: { 'Napoli Piazza Municipio': '19:55', 'Napoli Corso Garibaldi': '20:08', 'Aeroporto Capodichino': '20:15', 'Caserta': '20:50' } }
      ]
    },
    {
      name: 'ATC · Napoli Porto → Aeroporto Capodichino → Caserta → Capua (DOM/FES)',
      url: 'https://www.atcbus.it/bus-porto-e-aeroporto-di-napoli/',
      onlySun: true,
      dur: 65,
      stops: ['Napoli Piazza Municipio', 'Napoli Corso Garibaldi', 'Aeroporto Capodichino', 'San Nicola la Strada', 'Caserta', 'Santa Maria Capua Vetere', 'Capua'],
      deps: [
        { t: '09:15', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '09:15', 'Napoli Corso Garibaldi': '09:30', 'Aeroporto Capodichino': '09:45', 'San Nicola la Strada': '10:05', 'Caserta': '10:10' } },
        { t: '11:55', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '11:55', 'Napoli Corso Garibaldi': '12:10', 'Aeroporto Capodichino': '12:25', 'San Nicola la Strada': '12:45', 'Caserta': '12:50', 'Santa Maria Capua Vetere': '13:10', 'Capua': '13:24' } },
        { t: '15:55', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '15:55', 'Napoli Corso Garibaldi': '16:13', 'Aeroporto Capodichino': '16:25', 'San Nicola la Strada': '16:55', 'Caserta': '17:00' } },
        { t: '18:50', s: 'Napoli Piazza Municipio', times: { 'Napoli Piazza Municipio': '18:50', 'Napoli Corso Garibaldi': '19:08', 'Aeroporto Capodichino': '19:20', 'San Nicola la Strada': '19:50', 'Caserta': '19:55', 'Santa Maria Capua Vetere': '20:03', 'Capua': '20:17' } }
      ]
    }
  ]
});
