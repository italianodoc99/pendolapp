// PendolApp — Operatore: AIR Campania — Bacino Salerno (estratto automaticamente dai PDF ufficiali AIR Campania)
// Generato il 2026-12-22 tramite scripts/sync_air_campania.py

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'air_sa',
  name: 'AIR Campania — Bacino Salerno',
  region: 'campania',
  badge: 'PDF',
  color: '#E1F5EE',
  fg: '#0F6E56',
  icon: '🚌',
  url: 'https://aircampania.it/linee-e-orari/',
  noSun: true,
  note: 'Estratto dai PDF ufficiali AIR Campania (feriale lun–sab).',
  lines: [
    {
      name: '01-SA · Torre Ann → Fisciano',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/01-SA-.pdf',
      dur: 68,
      stops: ['Torre Ann', 'Boscoreale', 'Pompei', 'Nocera Inf', 'Fisciano'],
      deps: [
        { t: '07:00', s: 'Torre Ann', validity: 'A6', times: { 'Torre Ann': '07:00', 'Boscoreale': '07:03', 'Pompei': '07:06', 'Nocera Inf': '07:39', 'Fisciano': '08:05' } },
        { t: '07:00', s: 'Torre Ann', validity: 'A6', times: { 'Torre Ann': '07:00', 'Boscoreale': '07:03', 'Pompei': '07:06', 'Nocera Inf': '07:39', 'Fisciano': '08:05' } },
        { t: '07:25', s: 'Torre Ann', validity: 'A6', times: { 'Torre Ann': '07:25', 'Boscoreale': '07:28', 'Pompei': '07:31', 'Nocera Inf': '08:06', 'Fisciano': '08:35' } },
        { t: '09:20', s: 'Torre Ann', validity: 'A6', times: { 'Torre Ann': '09:20', 'Boscoreale': '09:23', 'Pompei': '09:26', 'Nocera Inf': '10:01', 'Fisciano': '10:30' } },
        { t: '11:30', s: 'Torre Ann', validity: 'A6', times: { 'Torre Ann': '11:30', 'Boscoreale': '11:33', 'Pompei': '11:36', 'Nocera Inf': '12:11', 'Fisciano': '12:40' } }
      ]
    },
    {
      name: '01-SA · Fisciano → Boscoreale',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/01-SA-.pdf',
      dur: 59,
      stops: ['Fisciano', 'Nocera Inf', 'Pompei', 'Torre Ann', 'Boscoreale'],
      deps: [
        { t: '14:25', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '14:25', 'Nocera Inf': '14:45', 'Pompei': '15:10', 'Torre Ann': '15:20', 'Boscoreale': '15:24' } },
        { t: '15:20', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '15:20', 'Nocera Inf': '15:40', 'Pompei': '16:05', 'Torre Ann': '16:15', 'Boscoreale': '16:19' } },
        { t: '16:45', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '16:45', 'Nocera Inf': '17:05', 'Pompei': '17:30', 'Torre Ann': '17:40', 'Boscoreale': '17:44' } },
        { t: '19:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '19:00', 'Nocera Inf': '19:20', 'Pompei': '19:45', 'Torre Ann': '19:55', 'Boscoreale': '19:59' } }
      ]
    },
    {
      name: '02-SA · Lancusi → San Nicola LS',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/02-SA-.pdf',
      dur: 71,
      stops: ['Salerno', 'Lancusi', 'C.San Giorgio', 'Caserta', 'San Marco Ev', 'San Nicola LS'],
      deps: [
        { t: '06:25', s: 'Salerno', validity: 'A6', times: { 'Salerno': '06:25', 'Lancusi': '06:45', 'C.San Giorgio': '07:03', 'Caserta': '07:54' } },
        { t: '13:10', s: 'Lancusi', validity: 'A6', times: { 'Lancusi': '13:10', 'San Marco Ev': '14:03', 'San Nicola LS': '14:16' } },
        { t: '14:45', s: 'Lancusi', validity: 'A6', times: { 'Lancusi': '14:45', 'San Marco Ev': '15:38', 'San Nicola LS': '15:51' } },
        { t: '17:25', s: 'Lancusi', validity: 'A6', times: { 'Lancusi': '17:25', 'San Marco Ev': '18:18', 'San Nicola LS': '18:31' } },
        { t: '19:00', s: 'Lancusi', validity: 'A6', times: { 'Lancusi': '19:00', 'San Marco Ev': '19:53', 'San Nicola LS': '20:06' } }
      ]
    },
    {
      name: '02-SA · Caserta → Fisciano',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/02-SA-.pdf',
      dur: 71,
      stops: ['Caserta', 'Capodrise', 'Fisciano', 'Casagiove', 'Sarno', 'Salerno'],
      deps: [
        { t: '07:05', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:05', 'Capodrise': '07:13', 'Fisciano': '08:05' } },
        { t: '07:55', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:55', 'Capodrise': '08:03', 'Fisciano': '08:55' } },
        { t: '09:35', s: 'Caserta', validity: 'A6', times: { 'Caserta': '09:35', 'Capodrise': '09:43', 'Fisciano': '10:35' } },
        { t: '14:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '14:30', 'Casagiove': '14:32', 'Sarno': '15:15', 'Fisciano': '15:35', 'Salerno': '15:53' } },
        { t: '16:05', s: 'Caserta', validity: 'A6', times: { 'Caserta': '16:05', 'Casagiove': '16:07', 'Sarno': '16:55', 'Fisciano': '17:16', 'Salerno': '17:36' } }
      ]
    },
    {
      name: '04-SA · Gaiano → Nocera Inferiore',
      url: 'https://aircampania.it/wp-content/uploads/2025/10/03-04-sa.pdf',
      dur: 53,
      stops: ['Gaiano', 'Penta', 'Fisciano', 'Carpineto', 'Mercato S. Severino', 'Mercato Severino', 'Castel San Giorgio', 'Nocera Inferiore', 'Lancusi', 'Villa', 'Pizzolano'],
      deps: [
        { t: '06:35', s: 'Gaiano', validity: 'A6', times: { 'Gaiano': '06:35', 'Penta': '06:44', 'Fisciano': '06:46', 'Carpineto': '06:52', 'Mercato S. Severino': '07:00', 'Mercato Severino': '07:02', 'Castel San Giorgio': '07:09', 'Nocera Inferiore': '07:34' } },
        { t: '09:00', s: 'Gaiano', validity: 'A6', times: { 'Gaiano': '09:00', 'Lancusi': '09:12', 'Penta': '09:14', 'Fisciano': '09:17', 'Mercato Severino': '09:30' } },
        { t: '11:30', s: 'Gaiano', validity: 'A6', times: { 'Gaiano': '11:30', 'Lancusi': '11:37', 'Penta': '11:38', 'Fisciano': '11:46', 'Carpineto': '11:55', 'Villa': '11:56', 'Pizzolano': '11:58', 'Mercato S. Severino': '12:02', 'Mercato Severino': '12:04', 'Castel San Giorgio': '12:12', 'Nocera Inferiore': '12:35' } },
        { t: '11:30', s: 'Gaiano', validity: 'SA', times: { 'Gaiano': '11:30', 'Lancusi': '11:37', 'Penta': '11:38', 'Fisciano': '11:40', 'Carpineto': '11:46', 'Villa': '11:47', 'Pizzolano': '11:50', 'Mercato S. Severino': '11:54', 'Mercato Severino': '11:56', 'Castel San Giorgio': '12:04', 'Nocera Inferiore': '12:29' } }
      ]
    },
    {
      name: '05-SA · Salerno → Ricigliano',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/05-SA-.pdf',
      dur: 123,
      stops: ['Nocera Inf', 'Cava Tirreni', 'Salerno', 'Battipaglia', 'Sicignano d. A', 'Palomonte', 'San Gregorio M', 'Ricigliano'],
      deps: [
        { t: '06:00', s: 'Nocera Inf', validity: 'A6', times: { 'Nocera Inf': '06:00', 'Cava Tirreni': '06:16', 'Salerno': '06:35', 'Battipaglia': '07:01', 'Sicignano d. A': '07:35', 'Palomonte': '07:45', 'San Gregorio M': '08:14', 'Ricigliano': '08:25' } },
        { t: '13:40', s: 'Salerno', validity: 'A6', times: { 'Salerno': '13:40', 'Battipaglia': '14:10', 'Sicignano d. A': '14:50', 'Palomonte': '15:00', 'San Gregorio M': '15:29', 'Ricigliano': '15:40' } },
        { t: '16:40', s: 'Salerno', validity: 'A6', times: { 'Salerno': '16:40', 'Battipaglia': '17:30', 'Sicignano d. A': '18:15', 'Palomonte': '18:24' } }
      ]
    },
    {
      name: '05-SA · Ricigliano → Salerno',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/05-SA-.pdf',
      dur: 141,
      stops: ['Perrazze', 'Palomonte', 'Eboli', 'Pontecagnano F', 'Salerno', 'Ricigliano', 'Vietri sul M', 'Nocera Inf'],
      deps: [
        { t: '06:15', s: 'Perrazze', validity: 'A6', times: { 'Perrazze': '06:15', 'Palomonte': '06:26', 'Eboli': '07:16', 'Pontecagnano F': '08:07', 'Salerno': '08:10' } },
        { t: '09:15', s: 'Ricigliano', validity: 'A6', times: { 'Ricigliano': '09:15', 'Perrazze': '09:40', 'Palomonte': '09:49', 'Eboli': '10:29', 'Pontecagnano F': '11:10', 'Salerno': '11:22', 'Vietri sul M': '11:48', 'Nocera Inf': '12:19' } },
        { t: '16:30', s: 'Ricigliano', validity: 'A6', times: { 'Ricigliano': '16:30', 'Perrazze': '16:55', 'Palomonte': '17:04', 'Eboli': '17:58', 'Salerno': '18:35' } }
      ]
    },
    {
      name: '06-SA · Camposano → Fisciano',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/06-SA-.pdf',
      dur: 100,
      stops: ['Camposano', 'Nola', 'Marzano Nola', 'Lauro', 'Carbonara Nola', 'Palma Campania', 'Fisciano', 'Pomigliano d', 'Mariglianella', 'San Vitaliano'],
      deps: [
        { t: '06:44', s: 'Camposano', validity: 'A6', times: { 'Camposano': '06:44', 'Nola': '06:52', 'Marzano Nola': '07:11', 'Lauro': '07:20', 'Carbonara Nola': '07:32', 'Palma Campania': '07:40', 'Fisciano': '08:20' } },
        { t: '09:45', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '09:45', 'Mariglianella': '09:55', 'San Vitaliano': '10:04', 'Nola': '10:16', 'Marzano Nola': '10:24', 'Lauro': '10:30', 'Carbonara Nola': '10:41', 'Palma Campania': '10:47', 'Fisciano': '11:30' } }
      ]
    },
    {
      name: '06-SA · Fisciano → Pomigliano d',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/06-SA-.pdf',
      dur: 105,
      stops: ['Fisciano', 'Palma Campania', 'Carbonara Nola', 'Domicella', 'P.del V.di Lauro', 'Liveri', 'Nola', 'Mariglianella', 'Cast. Cisterna', 'Pomigliano d'],
      deps: [
        { t: '15:30', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '15:30', 'Palma Campania': '16:15', 'Carbonara Nola': '16:21', 'Domicella': '16:24', 'P.del V.di Lauro': '16:34', 'Liveri': '16:38', 'Nola': '16:45', 'Mariglianella': '17:00', 'Cast. Cisterna': '17:10', 'Pomigliano d': '17:15' } },
        { t: '19:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '19:00', 'Palma Campania': '19:45', 'Carbonara Nola': '19:51', 'Domicella': '19:54', 'P.del V.di Lauro': '20:04', 'Liveri': '20:08', 'Nola': '20:15', 'Mariglianella': '20:30', 'Cast. Cisterna': '20:40', 'Pomigliano d': '20:45' } }
      ]
    },
    {
      name: '07-SA · Cast. Cisterna → Striano',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/07-SA-.pdf',
      dur: 74,
      stops: ['Cast. Cisterna', 'Mariglianella', 'Scisciano', 'Piazzolla', 'San Gennaro Ves', 'Palma Campania', 'Striano'],
      deps: [
        { t: '06:45', s: 'Cast. Cisterna', validity: 'A6', times: { 'Cast. Cisterna': '06:45', 'Mariglianella': '06:53', 'Scisciano': '07:10', 'Piazzolla': '07:23', 'San Gennaro Ves': '07:36', 'Palma Campania': '07:50', 'Striano': '07:59' } },
        { t: '07:00', s: 'Cast. Cisterna', validity: 'A6', times: { 'Cast. Cisterna': '07:00', 'Mariglianella': '07:08', 'Scisciano': '07:25', 'Piazzolla': '07:38', 'San Gennaro Ves': '07:51', 'Palma Campania': '08:05', 'Striano': '08:14' } },
        { t: '09:30', s: 'Cast. Cisterna', validity: 'A6', times: { 'Cast. Cisterna': '09:30', 'Mariglianella': '09:38', 'Scisciano': '09:55', 'Piazzolla': '10:08', 'San Gennaro Ves': '10:21', 'Palma Campania': '10:35', 'Striano': '10:44' } }
      ]
    },
    {
      name: '07-SA · Fisciano → Cast. Cisterna',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/07-SA-.pdf',
      dur: 95,
      stops: ['Fisciano', 'Sarno', 'San Gennaro Ves', 'Saviano', 'San Vitaliano', 'Mariglianella', 'Cast. Cisterna'],
      deps: [
        { t: '15:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '15:00', 'Sarno': '15:23', 'San Gennaro Ves': '15:37', 'Saviano': '15:58', 'San Vitaliano': '16:15', 'Mariglianella': '16:27', 'Cast. Cisterna': '16:35' } },
        { t: '19:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '19:00', 'Sarno': '19:23', 'San Gennaro Ves': '19:37', 'Saviano': '19:58', 'San Vitaliano': '20:15', 'Mariglianella': '20:27', 'Cast. Cisterna': '20:35' } },
        { t: '19:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '19:00', 'Sarno': '19:23', 'San Gennaro Ves': '19:37', 'Saviano': '19:58', 'San Vitaliano': '20:15', 'Mariglianella': '20:27', 'Cast. Cisterna': '20:35' } }
      ]
    },
    {
      name: '08-SA · Pomigliano d → Sarno',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/08-SA-.pdf',
      dur: 57,
      stops: ['Pomigliano d', 'Mariglianella', 'San Vitaliano', 'Nola', 'San Paolo Belsito', 'Sarno'],
      deps: [
        { t: '07:00', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '07:00', 'Mariglianella': '07:07', 'San Vitaliano': '07:15', 'Nola': '07:24', 'San Paolo Belsito': '07:35', 'Sarno': '07:57' } },
        { t: '07:00', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '07:00', 'Mariglianella': '07:07', 'San Vitaliano': '07:15', 'Nola': '07:24', 'San Paolo Belsito': '07:35', 'Sarno': '07:57' } },
        { t: '07:05', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '07:05', 'Mariglianella': '07:12', 'San Vitaliano': '07:20', 'Nola': '07:29', 'San Paolo Belsito': '07:40', 'Sarno': '08:02' } },
        { t: '08:00', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '08:00', 'Mariglianella': '08:07', 'San Vitaliano': '08:15', 'Nola': '08:24', 'San Paolo Belsito': '08:35', 'Sarno': '08:57' } },
        { t: '09:15', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '09:15', 'Mariglianella': '09:22', 'San Vitaliano': '09:30', 'Nola': '09:39', 'San Paolo Belsito': '09:50', 'Sarno': '10:12' } },
        { t: '11:00', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '11:00', 'Mariglianella': '11:07', 'San Vitaliano': '11:15', 'Nola': '11:24', 'San Paolo Belsito': '11:35', 'Sarno': '11:57' } },
        { t: '12:30', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '12:30', 'Mariglianella': '12:37', 'San Vitaliano': '12:45', 'Nola': '12:54', 'San Paolo Belsito': '13:05', 'Sarno': '13:27' } }
      ]
    },
    {
      name: '08-SA · Fisciano → Cast. Cisterna',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/08-SA-.pdf',
      dur: 78,
      stops: ['Fisciano', 'Palma Campania', 'Nola', 'Mariglianella', 'Cast. Cisterna'],
      deps: [
        { t: '11:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '11:00', 'Palma Campania': '11:44', 'Nola': '11:59', 'Mariglianella': '12:14', 'Cast. Cisterna': '12:19' } },
        { t: '12:30', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '12:30', 'Palma Campania': '13:14', 'Nola': '13:29', 'Mariglianella': '13:44', 'Cast. Cisterna': '13:49' } },
        { t: '14:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '14:00', 'Palma Campania': '14:52', 'Nola': '15:08', 'Mariglianella': '15:24', 'Cast. Cisterna': '15:29' } },
        { t: '14:30', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '14:30', 'Palma Campania': '15:22', 'Nola': '15:38', 'Mariglianella': '15:54', 'Cast. Cisterna': '15:59' } },
        { t: '16:30', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '16:30', 'Palma Campania': '17:26', 'Nola': '17:43', 'Mariglianella': '17:59', 'Cast. Cisterna': '18:04' } },
        { t: '17:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '17:00', 'Palma Campania': '17:33', 'Nola': '17:48' } },
        { t: '17:30', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '17:30', 'Palma Campania': '18:26', 'Nola': '18:43', 'Mariglianella': '18:59', 'Cast. Cisterna': '19:04' } },
        { t: '19:00', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '19:00', 'Palma Campania': '19:33', 'Nola': '19:48' } }
      ]
    },
    {
      name: '09-SA · Cicciano → Fisciano',
      url: 'https://aircampania.it/wp-content/uploads/2025/10/09-sa.pdf',
      dur: 82,
      stops: ['Cicciano', 'Roccarainola', 'Tufino', 'Fisciano'],
      deps: [
        { t: '06:53', s: 'Cicciano', validity: 'A6', times: { 'Cicciano': '06:53', 'Roccarainola': '06:57', 'Tufino': '07:01', 'Fisciano': '08:15' } }
      ]
    },
    {
      name: '09-SA · Comiziano → Tufino',
      url: 'https://aircampania.it/wp-content/uploads/2025/10/09-sa.pdf',
      dur: 44,
      stops: ['Fisciano', 'Sarno', 'Palma Campania', 'San Paolo Bel Sito', 'Nola', 'Comiziano', 'Cicciano', 'Roccarainola', 'Tufino'],
      deps: [
        { t: '14:15', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '14:15', 'Sarno': '14:30', 'Palma Campania': '14:43', 'San Paolo Bel Sito': '14:56', 'Nola': '15:02', 'Comiziano': '15:17', 'Cicciano': '15:22', 'Roccarainola': '15:28', 'Tufino': '15:35' } },
        { t: '20:12', s: 'Comiziano', validity: 'A6', times: { 'Comiziano': '20:12', 'Cicciano': '20:16', 'Roccarainola': '20:20' } }
      ]
    },
    {
      name: '10-SA · Salerno → Pomigliano d',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/10-SA-.pdf',
      dur: 77,
      stops: ['Salerno', 'Salerno Via Irno', 'C.San Giorgio', 'Pomigliano d'],
      deps: [
        { t: '04:30', s: 'Salerno', validity: 'A6', times: { 'Salerno': '04:30', 'Salerno Via Irno': '04:38', 'C.San Giorgio': '05:06', 'Pomigliano d': '05:45' } },
        { t: '06:30', s: 'Salerno', validity: 'A6', times: { 'Salerno': '06:30', 'Salerno Via Irno': '06:39', 'C.San Giorgio': '07:09', 'Pomigliano d': '07:50' } },
        { t: '12:15', s: 'Salerno', validity: 'A6', times: { 'Salerno': '12:15', 'Salerno Via Irno': '12:23', 'C.San Giorgio': '12:51', 'Pomigliano d': '13:30' } }
      ]
    },
    {
      name: '10-SA · Pomigliano d → Salerno',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/10-SA-.pdf',
      dur: 74,
      stops: ['Pomigliano d', 'C.San Giorgio', 'Salerno'],
      deps: [
        { t: '14:15', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '14:15', 'C.San Giorgio': '15:03', 'Salerno': '15:29' } },
        { t: '17:15', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '17:15', 'C.San Giorgio': '18:03', 'Salerno': '18:29' } },
        { t: '22:15', s: 'Pomigliano d', validity: 'A6', times: { 'Pomigliano d': '22:15', 'C.San Giorgio': '23:03', 'Salerno': '23:29' } }
      ]
    },
    {
      name: '11-SA · Salerno → Napoli',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/11-SA-.pdf',
      dur: 66,
      stops: ['Salerno', 'Salerno Via Irno', 'C.San Giorgio', 'Napoli'],
      deps: [
        { t: '06:50', s: 'Salerno', validity: 'A6', times: { 'Salerno': '06:50', 'Salerno Via Irno': '06:54', 'C.San Giorgio': '07:20', 'Napoli': '08:30' } },
        { t: '06:50', s: 'Salerno', validity: 'A6', times: { 'Salerno': '06:50', 'Salerno Via Irno': '06:54', 'C.San Giorgio': '07:21' } },
        { t: '11:15', s: 'Salerno', validity: 'A6', times: { 'Salerno': '11:15', 'Salerno Via Irno': '11:19', 'C.San Giorgio': '11:45', 'Napoli': '12:55' } },
        { t: '11:15', s: 'Salerno', validity: 'A6', times: { 'Salerno': '11:15', 'Salerno Via Irno': '11:19', 'C.San Giorgio': '11:46' } }
      ]
    },
    {
      name: '11-SA · Napoli → Salerno',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/11-SA-.pdf',
      dur: 65,
      stops: ['Napoli', 'Pomigliano d', 'Fisciano', 'Salerno'],
      deps: [
        { t: '08:45', s: 'Napoli', validity: 'A6', times: { 'Napoli': '08:45', 'Pomigliano d': '09:17', 'Fisciano': '10:00', 'Salerno': '10:22' } },
        { t: '10:05', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '10:05', 'Salerno': '10:21' } },
        { t: '13:00', s: 'Napoli', validity: 'A6', times: { 'Napoli': '13:00', 'Pomigliano d': '13:32', 'Fisciano': '14:15', 'Salerno': '14:37' } },
        { t: '14:20', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '14:20', 'Salerno': '14:36' } },
        { t: '17:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '17:30', 'Pomigliano d': '18:02', 'Fisciano': '18:45', 'Salerno': '19:07' } }
      ]
    },
    {
      name: '12-SA · Sarno → Napoli',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/12__SA.pdf',
      dur: 75,
      stops: ['C.San Giorgio', 'Nocera Inf', 'Sarno', 'Napoli', 'Pagani', 'Angri', 'Scafati', 'Pompei'],
      deps: [
        { t: '06:10', s: 'C.San Giorgio', validity: 'A6', times: { 'C.San Giorgio': '06:10', 'Nocera Inf': '06:20', 'Sarno': '06:45', 'Napoli': '07:45' } },
        { t: '06:10', s: 'C.San Giorgio', validity: 'A6', times: { 'C.San Giorgio': '06:10', 'Nocera Inf': '06:20', 'Sarno': '06:45', 'Napoli': '07:45' } },
        { t: '06:30', s: 'Nocera Inf', validity: 'A6', times: { 'Nocera Inf': '06:30', 'Pagani': '06:36', 'Angri': '06:43', 'Scafati': '06:57', 'Pompei': '07:04', 'Napoli': '07:59' } },
        { t: '06:31', s: 'Sarno', validity: 'A6', times: { 'Sarno': '06:31', 'Nocera Inf': '06:46', 'Napoli': '07:40' } },
        { t: '06:31', s: 'Sarno', validity: 'A6', times: { 'Sarno': '06:31', 'Nocera Inf': '06:41', 'Pagani': '06:54', 'Angri': '06:59', 'Scafati': '07:07', 'Pompei': '07:10', 'Napoli': '07:45' } },
        { t: '06:31', s: 'Sarno', validity: 'A6', times: { 'Sarno': '06:31', 'Nocera Inf': '06:41', 'Pagani': '06:54', 'Angri': '06:59', 'Scafati': '07:07', 'Pompei': '07:10', 'Napoli': '07:45' } },
        { t: '06:40', s: 'Nocera Inf', validity: 'A6', times: { 'Nocera Inf': '06:40', 'Napoli': '07:39' } },
        { t: '06:41', s: 'Pagani', validity: 'A6', times: { 'Pagani': '06:41', 'Angri': '06:50', 'Scafati': '07:04', 'Pompei': '07:08', 'Napoli': '07:58' } },
        { t: '07:01', s: 'Sarno', validity: 'A6', times: { 'Sarno': '07:01', 'Nocera Inf': '07:16', 'Napoli': '08:10' } },
        { t: '07:26', s: 'Pagani', validity: 'A6', times: { 'Pagani': '07:26', 'Angri': '07:35', 'Scafati': '07:49', 'Pompei': '07:53', 'Napoli': '08:43' } },
        { t: '07:31', s: 'Sarno', validity: 'A6', times: { 'Sarno': '07:31', 'Nocera Inf': '07:46', 'Napoli': '08:40' } },
        { t: '08:01', s: 'Sarno', validity: 'A6', times: { 'Sarno': '08:01', 'Nocera Inf': '08:16', 'Napoli': '09:10' } },
        { t: '08:56', s: 'Pagani', validity: 'A6', times: { 'Pagani': '08:56', 'Angri': '09:05', 'Scafati': '09:19', 'Pompei': '09:23', 'Napoli': '10:13' } },
        { t: '09:16', s: 'Sarno', validity: 'A6', times: { 'Sarno': '09:16', 'Nocera Inf': '09:31', 'Napoli': '10:25' } },
        { t: '11:31', s: 'Sarno', validity: 'A6', times: { 'Sarno': '11:31', 'Nocera Inf': '11:46', 'Napoli': '12:40' } },
        { t: '12:46', s: 'Sarno', validity: 'A6', times: { 'Sarno': '12:46', 'Nocera Inf': '13:01', 'Napoli': '13:55' } }
      ]
    },
    {
      name: '12-SA · Napoli → Sarno',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/12__SA.pdf',
      dur: 117,
      stops: ['Napoli', 'Nocera Inf', 'Sarno', 'Pompei', 'Scafati', 'Angri', 'San Marzano sul S', 'C.San Giorgio'],
      deps: [
        { t: '11:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '11:30', 'Nocera Inf': '13:09', 'Sarno': '13:27' } },
        { t: '12:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '12:30', 'Nocera Inf': '14:09', 'Sarno': '14:27' } },
        { t: '13:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '13:30', 'Pompei': '14:45', 'Scafati': '14:53', 'Angri': '15:04', 'Nocera Inf': '15:13', 'Sarno': '15:45' } },
        { t: '14:15', s: 'Napoli', validity: 'A6', times: { 'Napoli': '14:15', 'Pompei': '15:36', 'Scafati': '15:43', 'Angri': '15:51', 'San Marzano sul S': '16:15' } },
        { t: '14:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '14:30', 'Nocera Inf': '16:13', 'Sarno': '16:28' } },
        { t: '14:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '14:30', 'Pompei': '15:37', 'Scafati': '15:43', 'Angri': '15:52', 'Nocera Inf': '15:58', 'Sarno': '16:27' } },
        { t: '14:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '14:30', 'Pompei': '15:37', 'Scafati': '15:43', 'Angri': '15:52', 'Nocera Inf': '15:58', 'Sarno': '16:27' } },
        { t: '15:15', s: 'Napoli', validity: 'A6', times: { 'Napoli': '15:15', 'Pompei': '16:13', 'Scafati': '16:19', 'Angri': '16:27', 'Nocera Inf': '16:46' } },
        { t: '15:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '15:30', 'Sarno': '17:09', 'Nocera Inf': '17:16' } },
        { t: '15:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '15:30', 'Sarno': '17:09', 'Nocera Inf': '17:16' } },
        { t: '16:25', s: 'Napoli', validity: 'A6', times: { 'Napoli': '16:25', 'Sarno': '17:45', 'Nocera Inf': '17:53', 'C.San Giorgio': '18:30' } },
        { t: '16:25', s: 'Napoli', validity: 'A6', times: { 'Napoli': '16:25', 'Sarno': '17:45', 'Nocera Inf': '17:53', 'C.San Giorgio': '18:30' } },
        { t: '16:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '16:30', 'Pompei': '17:51', 'Scafati': '17:58', 'Angri': '18:06', 'San Marzano sul S': '18:30' } },
        { t: '17:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '17:30', 'Pompei': '18:40', 'Nocera Inf': '19:06', 'Sarno': '19:27' } },
        { t: '18:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '18:30', 'Pompei': '19:43', 'Nocera Inf': '20:11', 'Sarno': '20:32' } }
      ]
    },
    {
      name: '14-SA · Palma Campania → Napoli',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/14-SA.pdf',
      dur: 110,
      stops: ['Sarno', 'Palma Campania', 'San Paolo Belsito', 'Nola', 'Marigliano', 'Brusciano', 'Pomigliano d', 'Napoli'],
      deps: [
        { t: '06:25', s: 'Sarno', validity: 'A6', times: { 'Sarno': '06:25', 'Palma Campania': '06:45', 'San Paolo Belsito': '06:55', 'Nola': '07:01', 'Marigliano': '07:16', 'Brusciano': '07:26', 'Pomigliano d': '07:33', 'Napoli': '08:25' } },
        { t: '12:50', s: 'Palma Campania', validity: 'A6', times: { 'Palma Campania': '12:50', 'San Paolo Belsito': '13:00', 'Nola': '13:06', 'Marigliano': '13:24', 'Pomigliano d': '13:37', 'Napoli': '14:30' } }
      ]
    },
    {
      name: '14-SA · Napoli → San Gennaro Ves',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/14-SA.pdf',
      dur: 107,
      stops: ['Napoli', 'Cast. Cisterna', 'Mariglianella', 'San Vitaliano', 'Nola', 'Palma Campania', 'San Gennaro Ves'],
      deps: [
        { t: '12:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '12:30', 'Cast. Cisterna': '13:24', 'Mariglianella': '13:30', 'San Vitaliano': '13:39', 'Nola': '13:51', 'Palma Campania': '14:08', 'San Gennaro Ves': '14:15' } },
        { t: '15:00', s: 'Napoli', validity: 'A6', times: { 'Napoli': '15:00', 'Cast. Cisterna': '15:54', 'Mariglianella': '16:00', 'San Vitaliano': '16:09', 'Nola': '16:21', 'Palma Campania': '16:38', 'San Gennaro Ves': '16:45' } },
        { t: '17:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '17:30', 'Cast. Cisterna': '18:29', 'Mariglianella': '18:35', 'San Vitaliano': '18:44', 'Nola': '18:56', 'Palma Campania': '19:13', 'San Gennaro Ves': '19:20' } }
      ]
    },
    {
      name: '15-SA · Eboli → Lancusi',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/15__SA.pdf',
      dur: 84,
      stops: ['Sicignano d. A', 'Palomonte', 'Perrazze', 'Oliveto C', 'Napoli Piazza Garibaldi', 'Campagna', 'Eboli', 'Lancusi', 'Battipaglia'],
      deps: [
        { t: '06:30', s: 'Sicignano d. A', validity: 'A6', times: { 'Sicignano d. A': '06:30', 'Palomonte': '06:43', 'Perrazze': '06:50', 'Oliveto C': '07:06', 'Napoli Piazza Garibaldi': '07:19', 'Campagna': '07:39', 'Eboli': '07:47', 'Lancusi': '08:25' } },
        { t: '10:01', s: 'Eboli', validity: 'A6', times: { 'Eboli': '10:01', 'Battipaglia': '10:11', 'Lancusi': '10:54' } }
      ]
    },
    {
      name: '15-SA · Fisciano → Eboli',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/15__SA.pdf',
      dur: 89,
      stops: ['Fisciano', 'Montecorvino P', 'Eboli', 'Campagna', 'Napoli Piazza Garibaldi', 'Oliveto C', 'Perrazze', 'Palomonte', 'Sicignano d. A'],
      deps: [
        { t: '14:15', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '14:15', 'Montecorvino P': '14:55', 'Eboli': '15:13' } },
        { t: '17:15', s: 'Fisciano', validity: 'A6', times: { 'Fisciano': '17:15', 'Eboli': '17:55', 'Campagna': '18:06', 'Napoli Piazza Garibaldi': '18:30', 'Oliveto C': '18:42', 'Perrazze': '18:55', 'Palomonte': '19:07', 'Sicignano d. A': '19:15' } }
      ]
    }
  ]
});
