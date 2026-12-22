// PendolApp — Operatore: AIR Campania — Bacino Benevento (estratto automaticamente dai PDF ufficiali AIR Campania)
// Generato il 2026-12-22 tramite scripts/sync_air_campania.py

window.PENDOL_OPERATORS = window.PENDOL_OPERATORS || [];
window.PENDOL_OPERATORS.push({
  id: 'air_bn',
  name: 'AIR Campania — Bacino Benevento',
  region: 'campania',
  badge: 'PDF',
  color: '#FEF3E2',
  fg: '#92400E',
  icon: '🚌',
  url: 'https://aircampania.it/linee-e-orari/',
  noSun: true,
  note: 'Estratto dai PDF ufficiali AIR Campania (feriale lun–sab).',
  lines: [
    {
      name: '01-BN · Benevento → Napoli',
      url: 'https://aircampania.it/wp-content/uploads/2026/12/Quadro-orario-01-BN.pdf',
      dur: 79,
      stops: ['Benevento', 'Apollosa', 'Roccabascerana', 'San Martino V.C', 'Montesarchio', 'Bonea', 'Arpaia', 'Arienzo', 'Napoli', 'Airola', 'Maddaloni', 'Caserta'],
      deps: [
        { t: '05:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '05:00', 'Apollosa': '05:12', 'Roccabascerana': '05:17', 'San Martino V.C': '05:18', 'Montesarchio': '05:25', 'Bonea': '05:28', 'Arpaia': '05:34', 'Arienzo': '05:39', 'Napoli': '06:19' } },
        { t: '05:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '05:30', 'Apollosa': '05:45', 'Roccabascerana': '05:50', 'San Martino V.C': '05:53', 'Montesarchio': '06:00', 'Bonea': '06:03', 'Arpaia': '06:09', 'Arienzo': '06:14', 'Napoli': '06:50' } },
        { t: '05:50', s: 'Benevento', validity: 'A6', times: { 'Benevento': '05:50', 'Apollosa': '06:05', 'Roccabascerana': '06:10', 'San Martino V.C': '06:13', 'Montesarchio': '06:20', 'Bonea': '06:23', 'Arpaia': '06:29', 'Arienzo': '06:34', 'Napoli': '07:10' } },
        { t: '05:55', s: 'Benevento', validity: 'A6', times: { 'Benevento': '05:55', 'Apollosa': '06:08', 'Roccabascerana': '06:13', 'San Martino V.C': '06:15', 'Montesarchio': '06:21', 'Bonea': '06:25', 'Arpaia': '06:30', 'Arienzo': '06:36' } },
        { t: '06:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:00', 'Apollosa': '06:16', 'Roccabascerana': '06:23', 'San Martino V.C': '06:25', 'Montesarchio': '06:34', 'Bonea': '06:39', 'Airola': '06:46', 'Arpaia': '06:51', 'Arienzo': '06:59', 'Napoli': '07:50' } },
        { t: '06:15', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:15', 'Apollosa': '06:29', 'Roccabascerana': '06:35', 'San Martino V.C': '06:37', 'Montesarchio': '06:44', 'Bonea': '06:48', 'Arpaia': '06:54', 'Arienzo': '07:00', 'Maddaloni': '07:10', 'Caserta': '07:27' } },
        { t: '06:25', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:25', 'Apollosa': '06:39', 'Roccabascerana': '06:45', 'San Martino V.C': '06:47', 'Montesarchio': '06:55' } },
        { t: '06:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:30', 'Apollosa': '06:45', 'Roccabascerana': '06:50', 'San Martino V.C': '06:53', 'Montesarchio': '07:00', 'Bonea': '07:04', 'Arpaia': '07:09', 'Arienzo': '07:13', 'Napoli': '08:05' } },
        { t: '07:25', s: 'Benevento', validity: 'A6', times: { 'Benevento': '07:25', 'Apollosa': '07:40', 'Roccabascerana': '07:45', 'San Martino V.C': '07:48', 'Montesarchio': '07:55', 'Bonea': '07:59', 'Arpaia': '08:04', 'Arienzo': '08:08', 'Napoli': '09:00' } },
        { t: '08:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '08:30', 'Apollosa': '08:45', 'Roccabascerana': '08:50', 'San Martino V.C': '08:53', 'Montesarchio': '09:00', 'Bonea': '09:03', 'Arpaia': '09:09', 'Arienzo': '09:14', 'Napoli': '09:40' } },
        { t: '08:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '08:30', 'Apollosa': '08:45', 'Roccabascerana': '08:50', 'San Martino V.C': '08:53', 'Montesarchio': '09:00', 'Bonea': '09:04', 'Arpaia': '09:09', 'Arienzo': '09:13', 'Napoli': '10:05' } },
        { t: '09:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '09:30', 'Apollosa': '09:45', 'Roccabascerana': '09:50', 'San Martino V.C': '09:53', 'Montesarchio': '10:00', 'Bonea': '10:04', 'Arpaia': '10:09', 'Arienzo': '10:13', 'Napoli': '11:05' } },
        { t: '10:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '10:30', 'Apollosa': '10:45', 'Roccabascerana': '10:50', 'San Martino V.C': '10:53', 'Montesarchio': '11:00', 'Bonea': '11:04', 'Arpaia': '11:09', 'Arienzo': '11:13', 'Napoli': '12:05' } },
        { t: '11:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '11:30', 'Apollosa': '11:45', 'Roccabascerana': '11:50', 'San Martino V.C': '11:53', 'Montesarchio': '12:00', 'Bonea': '12:04', 'Arpaia': '12:09', 'Arienzo': '12:13', 'Napoli': '13:05' } },
        { t: '12:10', s: 'Benevento', validity: 'A6', times: { 'Benevento': '12:10', 'Apollosa': '12:24', 'Roccabascerana': '12:30', 'San Martino V.C': '12:32', 'Montesarchio': '12:40' } },
        { t: '12:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '12:30', 'Apollosa': '12:44', 'Roccabascerana': '12:50', 'San Martino V.C': '12:52', 'Montesarchio': '13:00' } },
        { t: '12:50', s: 'Benevento', validity: 'A6', times: { 'Benevento': '12:50', 'Apollosa': '13:07', 'Roccabascerana': '13:14', 'San Martino V.C': '13:16', 'Montesarchio': '13:25', 'Bonea': '13:30', 'Arpaia': '13:37', 'Arienzo': '13:47', 'Maddaloni': '13:59', 'Caserta': '14:21' } },
        { t: '13:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:35', 'Apollosa': '13:50', 'Roccabascerana': '13:55', 'San Martino V.C': '13:58', 'Montesarchio': '14:05', 'Bonea': '14:09', 'Arpaia': '14:14', 'Arienzo': '14:18', 'Napoli': '15:10' } },
        { t: '14:10', s: 'Benevento', validity: 'A6', times: { 'Benevento': '14:10', 'Apollosa': '14:27', 'Roccabascerana': '14:34', 'San Martino V.C': '14:36', 'Montesarchio': '14:45', 'Bonea': '14:50', 'Arpaia': '14:57', 'Arienzo': '15:07', 'Maddaloni': '15:19', 'Caserta': '15:41' } },
        { t: '14:34', s: 'Arienzo', validity: 'A6', times: { 'Arienzo': '14:34', 'Napoli': '15:29' } },
        { t: '15:15', s: 'Benevento', validity: 'A6', times: { 'Benevento': '15:15', 'Apollosa': '15:33', 'Roccabascerana': '15:41', 'San Martino V.C': '15:43', 'Montesarchio': '15:53', 'Bonea': '15:59', 'Airola': '16:07', 'Arpaia': '16:13', 'Arienzo': '16:22', 'Napoli': '17:19' } },
        { t: '17:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '17:00', 'Apollosa': '17:15', 'Roccabascerana': '17:20', 'San Martino V.C': '17:23', 'Montesarchio': '17:30', 'Bonea': '17:34', 'Arpaia': '17:39', 'Arienzo': '17:43', 'Napoli': '18:35' } },
        { t: '17:45', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '17:45', 'Bonea': '17:51', 'Arpaia': '18:02', 'Arienzo': '18:13', 'Maddaloni': '18:22', 'Caserta': '18:52' } },
        { t: '17:55', s: 'Benevento', validity: 'A6', times: { 'Benevento': '17:55', 'Apollosa': '18:12', 'Roccabascerana': '18:19', 'San Martino V.C': '18:21', 'Montesarchio': '18:30' } },
        { t: '17:55', s: 'Benevento', validity: 'A6', times: { 'Benevento': '17:55', 'Apollosa': '18:12', 'Roccabascerana': '18:21', 'San Martino V.C': '18:23', 'Montesarchio': '18:33', 'Bonea': '18:39', 'Airola': '18:46', 'Arpaia': '18:52', 'Arienzo': '19:01', 'Maddaloni': '19:09', 'Caserta': '19:29' } },
        { t: '18:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '18:30', 'Apollosa': '18:46', 'Roccabascerana': '18:53', 'San Martino V.C': '18:55', 'Montesarchio': '19:04', 'Bonea': '19:09', 'Airola': '19:16', 'Arpaia': '19:21', 'Arienzo': '19:29', 'Napoli': '20:20' } },
        { t: '19:40', s: 'Benevento', validity: 'A6', times: { 'Benevento': '19:40', 'Apollosa': '19:55', 'Roccabascerana': '19:59', 'San Martino V.C': '20:03', 'Montesarchio': '20:15', 'Bonea': '20:20', 'Arpaia': '20:24', 'Arienzo': '20:29', 'Napoli': '21:15' } }
      ]
    },
    {
      name: '01-BN · Napoli → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/12/Quadro-orario-01-BN.pdf',
      dur: 83,
      stops: ['Napoli', 'San Maria a V', 'Forchia', 'Montesarchio', 'Roccabascerana', 'Apollosa', 'Benevento', 'Airola', 'Caserta', 'V.le dei Bersaglieri', 'Maddaloni', 'Arpaia'],
      deps: [
        { t: '06:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '06:30', 'San Maria a V': '07:25', 'Forchia': '07:33', 'Montesarchio': '07:43', 'Roccabascerana': '07:55', 'Apollosa': '08:04', 'Benevento': '08:19' } },
        { t: '06:40', s: 'San Maria a V', validity: 'A6', times: { 'San Maria a V': '06:40', 'Forchia': '06:48', 'Montesarchio': '07:01', 'Roccabascerana': '07:11', 'Apollosa': '07:18', 'Benevento': '07:32' } },
        { t: '07:21', s: 'San Maria a V', validity: 'A6', times: { 'San Maria a V': '07:21', 'Forchia': '07:30', 'Montesarchio': '07:46' } },
        { t: '07:35', s: 'Napoli', validity: 'A6', times: { 'Napoli': '07:35', 'San Maria a V': '08:15', 'Forchia': '08:26', 'Airola': '08:34', 'Montesarchio': '08:47', 'Roccabascerana': '08:57', 'Apollosa': '09:05', 'Benevento': '09:30' } },
        { t: '07:52', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:52', 'V.le dei Bersaglieri': '07:57', 'Maddaloni': '08:05', 'San Maria a V': '08:21', 'Forchia': '08:29', 'Montesarchio': '08:46', 'Roccabascerana': '09:00', 'Apollosa': '09:09', 'Benevento': '09:27' } },
        { t: '08:23', s: 'Roccabascerana', validity: 'A6', times: { 'Roccabascerana': '08:23', 'Apollosa': '08:29', 'Benevento': '08:42' } },
        { t: '08:45', s: 'Napoli', validity: 'A6', times: { 'Napoli': '08:45', 'San Maria a V': '09:40', 'Forchia': '09:48', 'Montesarchio': '09:58', 'Roccabascerana': '10:10', 'Apollosa': '10:19', 'Benevento': '10:34' } },
        { t: '09:08', s: 'Roccabascerana', validity: 'A6', times: { 'Roccabascerana': '09:08', 'Apollosa': '09:14', 'Benevento': '09:27' } },
        { t: '09:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '09:30', 'San Maria a V': '10:25', 'Forchia': '10:33', 'Montesarchio': '10:43', 'Roccabascerana': '10:55', 'Apollosa': '11:04', 'Benevento': '11:19' } },
        { t: '10:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '10:30', 'San Maria a V': '11:25', 'Forchia': '11:33', 'Montesarchio': '11:43', 'Roccabascerana': '11:55', 'Apollosa': '12:04', 'Benevento': '12:19' } },
        { t: '11:00', s: 'Napoli', validity: 'A6', times: { 'Napoli': '11:00', 'San Maria a V': '11:35', 'Forchia': '11:42', 'Montesarchio': '11:54', 'Roccabascerana': '12:03', 'Apollosa': '12:08', 'Benevento': '12:21' } },
        { t: '11:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '11:30', 'San Maria a V': '12:25', 'Forchia': '12:33', 'Montesarchio': '12:43', 'Roccabascerana': '12:55', 'Apollosa': '13:04', 'Benevento': '13:19' } },
        { t: '13:15', s: 'Napoli', validity: 'A6', times: { 'Napoli': '13:15', 'San Maria a V': '14:10', 'Forchia': '14:18', 'Montesarchio': '14:28', 'Roccabascerana': '14:40', 'Apollosa': '14:49', 'Benevento': '15:04' } },
        { t: '14:15', s: 'Napoli', validity: 'A6', times: { 'Napoli': '14:15', 'San Maria a V': '15:10', 'Forchia': '15:18', 'Montesarchio': '15:28', 'Roccabascerana': '15:40', 'Apollosa': '15:49', 'Benevento': '16:04' } },
        { t: '14:31', s: 'Caserta', validity: 'A6', times: { 'Caserta': '14:31', 'V.le dei Bersaglieri': '14:34', 'Maddaloni': '14:41', 'San Maria a V': '14:50', 'Forchia': '15:00', 'Montesarchio': '15:16', 'Roccabascerana': '15:28', 'Apollosa': '15:36', 'Benevento': '15:52' } },
        { t: '15:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '15:30', 'San Maria a V': '16:25', 'Forchia': '16:33', 'Montesarchio': '16:43', 'Roccabascerana': '16:55', 'Apollosa': '17:04', 'Benevento': '17:19' } },
        { t: '16:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '16:30', 'San Maria a V': '17:25', 'Forchia': '17:33', 'Montesarchio': '17:43', 'Roccabascerana': '17:55', 'Apollosa': '18:04', 'Benevento': '18:19' } },
        { t: '16:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '16:30', 'San Maria a V': '17:19', 'Forchia': '17:26', 'Arpaia': '17:30' } },
        { t: '16:46', s: 'Caserta', validity: 'A6', times: { 'Caserta': '16:46', 'V.le dei Bersaglieri': '16:49', 'Maddaloni': '16:56', 'San Maria a V': '17:05', 'Forchia': '17:15', 'Montesarchio': '17:31', 'Roccabascerana': '17:43', 'Apollosa': '17:51', 'Benevento': '18:07' } },
        { t: '17:45', s: 'Napoli', validity: 'A6', times: { 'Napoli': '17:45', 'San Maria a V': '18:40', 'Forchia': '18:48', 'Montesarchio': '18:58', 'Roccabascerana': '19:10', 'Apollosa': '19:19', 'Benevento': '19:34' } },
        { t: '18:40', s: 'Roccabascerana', validity: 'A6', times: { 'Roccabascerana': '18:40', 'Apollosa': '18:47', 'Benevento': '19:01' } },
        { t: '19:15', s: 'Napoli', validity: 'A6', times: { 'Napoli': '19:15', 'San Maria a V': '20:10', 'Forchia': '20:18', 'Montesarchio': '20:28', 'Roccabascerana': '20:40', 'Apollosa': '20:49', 'Benevento': '21:04' } },
        { t: '19:46', s: 'Caserta', validity: 'A6', times: { 'Caserta': '19:46', 'V.le dei Bersaglieri': '19:48', 'Maddaloni': '19:54', 'San Maria a V': '20:06', 'Forchia': '20:13', 'Montesarchio': '20:26', 'Roccabascerana': '20:37', 'Apollosa': '20:43', 'Benevento': '20:57' } },
        { t: '20:30', s: 'Napoli', validity: 'A6', times: { 'Napoli': '20:30', 'San Maria a V': '21:05', 'Forchia': '21:12', 'Montesarchio': '21:24', 'Roccabascerana': '21:33', 'Apollosa': '21:38', 'Benevento': '21:51' } },
        { t: '21:35', s: 'Napoli', validity: 'A6', times: { 'Napoli': '21:35', 'San Maria a V': '22:10', 'Forchia': '22:17', 'Montesarchio': '22:29', 'Roccabascerana': '22:38', 'Apollosa': '22:43', 'Benevento': '22:56' } }
      ]
    },
    {
      name: '02-BN · Pietraroja → Napoli',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/02-bn.pdf',
      dur: 143,
      stops: ['Pietraroja', 'Cusano M', 'San Lorenzello', 'San Salvatore Tel', 'Amorosi', 'Melizzano', 'San Agata de G', 'Napoli', 'San Felice a C'],
      deps: [
        { t: '05:25', s: 'Pietraroja', validity: 'A6', times: { 'Pietraroja': '05:25', 'Cusano M': '05:47', 'San Lorenzello': '06:00', 'San Salvatore Tel': '06:10', 'Amorosi': '06:27', 'Melizzano': '06:34', 'San Agata de G': '06:44', 'Napoli': '07:55' } },
        { t: '07:00', s: 'Pietraroja', validity: 'A6', times: { 'Pietraroja': '07:00', 'Cusano M': '07:28', 'Amorosi': '08:01', 'Melizzano': '08:09', 'San Agata de G': '08:19', 'San Felice a C': '09:05', 'Napoli': '09:35' } },
        { t: '11:35', s: 'Pietraroja', validity: 'A6', times: { 'Pietraroja': '11:35', 'Cusano M': '11:57', 'Amorosi': '12:20', 'Melizzano': '12:29', 'San Agata de G': '12:36', 'San Felice a C': '13:10', 'Napoli': '13:40' } }
      ]
    },
    {
      name: '02-BN · Napoli → Cusano M',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/02-bn.pdf',
      dur: 112,
      stops: ['Napoli', 'San Felice a C', 'San Agata de G', 'Melizzano', 'Telese Terme', 'Cerreto S', 'Cusano M', 'San Salvatore Tel', 'Faicchio'],
      deps: [
        { t: '12:10', s: 'Napoli', validity: 'A6', times: { 'Napoli': '12:10', 'San Felice a C': '12:35', 'San Agata de G': '12:56', 'Melizzano': '13:10', 'Telese Terme': '13:22', 'Cerreto S': '13:47', 'Cusano M': '14:10' } },
        { t: '14:15', s: 'Napoli', validity: 'A6', times: { 'Napoli': '14:15', 'San Felice a C': '14:40', 'San Agata de G': '15:01', 'Melizzano': '15:12', 'Telese Terme': '15:19', 'San Salvatore Tel': '15:28', 'Faicchio': '15:39', 'Cerreto S': '15:48', 'Cusano M': '16:06' } },
        { t: '18:00', s: 'Napoli', validity: 'A6', times: { 'Napoli': '18:00', 'San Felice a C': '18:25', 'San Agata de G': '18:46', 'Melizzano': '19:04', 'Telese Terme': '19:18', 'Cerreto S': '19:32', 'Cusano M': '19:46' } }
      ]
    },
    {
      name: '03-BN · San Agata de G → Caserta',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/03-BN.pdf',
      dur: 36,
      stops: ['San Agata de G', 'Valle Maddaloni', 'Maddaloni', 'Caserta', 'Napoli'],
      deps: [
        { t: '06:25', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '06:25', 'Valle Maddaloni': '07:05', 'Maddaloni': '07:14', 'Caserta': '07:22' } },
        { t: '06:41', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '06:41', 'Valle Maddaloni': '06:49', 'Napoli': '07:42' } },
        { t: '06:53', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '06:53', 'Valle Maddaloni': '07:05' } },
        { t: '12:25', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '12:25', 'Valle Maddaloni': '12:40' } },
        { t: '13:50', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:50', 'Valle Maddaloni': '14:19' } },
        { t: '13:50', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:50', 'Valle Maddaloni': '14:05', 'Maddaloni': '14:20', 'Caserta': '14:30' } },
        { t: '17:30', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '17:30', 'Valle Maddaloni': '17:45', 'Maddaloni': '18:00', 'Caserta': '18:10' } }
      ]
    },
    {
      name: '03-BN · Caserta → San Agata de G',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/03-BN.pdf',
      dur: 26,
      stops: ['Caserta', 'Maddaloni', 'San Agata de G', 'Valle di Maddaloni', 'Valle Maddaloni', 'Napoli'],
      deps: [
        { t: '07:25', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:25', 'Maddaloni': '07:40' } },
        { t: '07:25', s: 'Caserta', validity: 'A6', times: { 'Caserta': '07:25', 'Maddaloni': '07:35', 'San Agata de G': '07:55' } },
        { t: '07:30', s: 'Valle di Maddaloni', validity: 'A6', times: { 'Valle di Maddaloni': '07:30', 'San Agata de G': '07:50' } },
        { t: '12:40', s: 'Valle Maddaloni', validity: 'A6', times: { 'Valle Maddaloni': '12:40', 'San Agata de G': '12:44' } },
        { t: '14:20', s: 'Napoli', validity: 'A6', times: { 'Napoli': '14:20', 'San Agata de G': '15:04' } },
        { t: '14:30', s: 'Valle di Maddaloni', validity: 'A6', times: { 'Valle di Maddaloni': '14:30', 'San Agata de G': '14:41' } },
        { t: '15:00', s: 'Caserta', validity: 'A6', times: { 'Caserta': '15:00', 'Maddaloni': '15:10', 'San Agata de G': '15:30' } },
        { t: '18:20', s: 'Caserta', validity: 'A6', times: { 'Caserta': '18:20', 'Maddaloni': '18:30', 'San Agata de G': '18:50' } }
      ]
    },
    {
      name: '04-BN · Benevento → San Agata de G',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/04-BN.pdf',
      dur: 56,
      stops: ['Benevento', 'Roccabascerana', 'Montesarchio', 'Airola', 'Moiano', 'San Agata de G'],
      deps: [
        { t: '08:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '08:00', 'Roccabascerana': '08:24', 'Montesarchio': '08:39', 'Airola': '08:47', 'Moiano': '08:52', 'San Agata de G': '09:04' } },
        { t: '10:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '10:30', 'Roccabascerana': '10:54', 'Montesarchio': '11:09', 'Airola': '11:17', 'Moiano': '11:22', 'San Agata de G': '11:34' } },
        { t: '13:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:35', 'Roccabascerana': '14:02', 'Montesarchio': '14:17', 'Airola': '14:26', 'Moiano': '14:31', 'San Agata de G': '14:44' } },
        { t: '13:35', s: 'Moiano', validity: 'A6', times: { 'Moiano': '13:35', 'San Agata de G': '13:49' } },
        { t: '14:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '14:30', 'Roccabascerana': '14:55', 'Montesarchio': '15:07', 'Airola': '15:18', 'Moiano': '15:24', 'San Agata de G': '15:39' } }
      ]
    },
    {
      name: '04-BN · San Agata de G → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/04-BN.pdf',
      dur: 42,
      stops: ['San Agata de G', 'Moiano', 'Airola', 'Arpaia', 'Montesarchio', 'Roccabascerana', 'Benevento'],
      deps: [
        { t: '06:40', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '06:40', 'Moiano': '06:50', 'Airola': '06:55', 'Arpaia': '07:05', 'Montesarchio': '07:12', 'Roccabascerana': '07:25', 'Benevento': '07:48' } },
        { t: '13:15', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:15', 'Moiano': '13:35' } },
        { t: '13:20', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:20', 'Moiano': '13:30', 'Airola': '13:35', 'Arpaia': '13:45', 'Montesarchio': '13:52', 'Roccabascerana': '14:05', 'Benevento': '14:28' } },
        { t: '15:25', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '15:25', 'Moiano': '15:35' } },
        { t: '16:00', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '16:00', 'Montesarchio': '16:08', 'Roccabascerana': '16:21', 'Benevento': '16:42' } }
      ]
    },
    {
      name: '05-BN · Caserta → Valle Maddaloni',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/05-BN.pdf',
      dur: 24,
      stops: ['Caserta', 'Maddaloni', 'Valle Maddaloni', 'San Agata de G'],
      deps: [
        { t: '10:30', s: 'Caserta', validity: 'A6', times: { 'Caserta': '10:30', 'Maddaloni': '10:40', 'Valle Maddaloni': '10:48', 'San Agata de G': '11:00' } },
        { t: '14:05', s: 'Caserta', validity: 'A6', times: { 'Caserta': '14:05', 'Maddaloni': '14:15', 'Valle Maddaloni': '14:23' } }
      ]
    },
    {
      name: '05-BN · San Agata de G → Caserta',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/05-BN.pdf',
      dur: 27,
      stops: ['Durazzano', 'San Agata de G', 'Valle Maddaloni', 'Maddaloni', 'Caserta'],
      deps: [
        { t: '08:10', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '08:10', 'Valle Maddaloni': '08:29', 'Maddaloni': '08:36', 'Caserta': '08:46' } },
        { t: '13:20', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:20', 'Valle Maddaloni': '13:39', 'Maddaloni': '13:46', 'Caserta': '13:56' } },
        { t: '15:00', s: 'Durazzano', validity: 'A6', times: { 'Durazzano': '15:00', 'San Agata de G': '15:10' } }
      ]
    },
    {
      name: '06-BN · San Agata de G → Bucciano',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/06-BN.pdf',
      dur: 44,
      stops: ['San Agata de G', 'Bucciano', 'Airola', 'Arpaia'],
      deps: [
        { t: '13:20', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:20', 'Bucciano': '13:44' } },
        { t: '13:50', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:50', 'Bucciano': '14:40', 'Airola': '14:47', 'Arpaia': '14:55' } }
      ]
    },
    {
      name: '06-BN · Arpaia → San Agata de G',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/06-BN.pdf',
      dur: 25,
      stops: ['Arpaia', 'Bucciano', 'San Agata de G'],
      deps: [
        { t: '06:40', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '06:40', 'Bucciano': '06:53', 'San Agata de G': '07:05' } }
      ]
    },
    {
      name: '07-BN · Montesarchio → Bonea',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/07-BN.pdf',
      dur: 8,
      stops: ['Montesarchio', 'Bonea'],
      deps: [
        { t: '14:40', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '14:40', 'Bonea': '14:48' } }
      ]
    },
    {
      name: '07-BN · Bonea → Montesarchio',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/07-BN.pdf',
      dur: 60,
      stops: ['Bonea', 'Montesarchio'],
      deps: [
        { t: '14:50', s: 'Bonea', validity: 'A6', times: { 'Bonea': '14:50', 'Montesarchio': '14:51' } }
      ]
    },
    {
      name: '08-BN · Benevento → Montesarchio',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/08-BN.pdf',
      dur: 46,
      stops: ['Benevento', 'Apollosa', 'Roccabascerana', 'Pannarano', 'Montesarchio'],
      deps: [
        { t: '08:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '08:00', 'Apollosa': '08:11', 'Roccabascerana': '08:20', 'Pannarano': '08:36' } },
        { t: '13:45', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:45', 'Apollosa': '14:00', 'Roccabascerana': '14:08', 'Pannarano': '14:28', 'Montesarchio': '14:40' } }
      ]
    },
    {
      name: '08-BN · San Martino V.C → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/08-BN.pdf',
      dur: 57,
      stops: ['San Martino V.C', 'Roccabascerana', 'Benevento', 'Cervinara'],
      deps: [
        { t: '06:41', s: 'San Martino V.C', validity: 'A6', times: { 'San Martino V.C': '06:41', 'Roccabascerana': '06:54', 'Benevento': '07:33' } },
        { t: '12:25', s: 'Cervinara', validity: 'A6', times: { 'Cervinara': '12:25', 'San Martino V.C': '12:30', 'Roccabascerana': '12:42', 'Benevento': '13:27' } }
      ]
    },
    {
      name: '09-BN · Benevento → San Angelo a C',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/09-BN.pdf',
      dur: 10,
      stops: ['Benevento', 'San Angelo a C'],
      deps: [
        { t: '06:50', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:50', 'San Angelo a C': '07:00' } },
        { t: '13:55', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:55', 'San Angelo a C': '14:05' } },
        { t: '18:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '18:00', 'San Angelo a C': '18:10' } }
      ]
    },
    {
      name: '09-BN · San Nicola Manfredi → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/09-BN.pdf',
      dur: 27,
      stops: ['San Nicola Manfredi', 'San Angelo a C', 'Benevento'],
      deps: [
        { t: '07:15', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '07:15', 'San Angelo a C': '07:22', 'Benevento': '07:42' } },
        { t: '14:25', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '14:25', 'San Angelo a C': '14:32', 'Benevento': '14:52' } },
        { t: '18:30', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '18:30', 'San Angelo a C': '18:37', 'Benevento': '18:57' } }
      ]
    },
    {
      name: '10-BN · Benevento → Ceppaloni',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/10-BN.pdf',
      dur: 28,
      stops: ['Benevento', 'Ceppaloni', 'San Nicola Manfredi', 'San Angelo a C', 'Chianche'],
      deps: [
        { t: '06:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:30', 'Ceppaloni': '06:47' } },
        { t: '06:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:35', 'San Nicola Manfredi': '06:49', 'San Angelo a C': '07:00', 'Chianche': '07:05' } },
        { t: '07:50', s: 'Benevento', validity: 'A6', times: { 'Benevento': '07:50', 'Ceppaloni': '08:07' } },
        { t: '08:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '08:00', 'San Nicola Manfredi': '08:16', 'San Angelo a C': '08:25' } },
        { t: '11:15', s: 'Benevento', validity: 'A6', times: { 'Benevento': '11:15', 'San Nicola Manfredi': '11:31', 'San Angelo a C': '11:40', 'Ceppaloni': '11:50' } },
        { t: '13:55', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:55', 'Ceppaloni': '14:32' } },
        { t: '14:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '14:00', 'San Nicola Manfredi': '14:14', 'San Angelo a C': '14:25', 'Chianche': '14:30' } },
        { t: '19:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '19:00', 'San Nicola Manfredi': '19:16', 'San Angelo a C': '19:25', 'Ceppaloni': '19:35' } }
      ]
    },
    {
      name: '10-BN · Ceppaloni → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/10-BN.pdf',
      dur: 35,
      stops: ['Ceppaloni', 'Chianche', 'San Angelo a C', 'Benevento'],
      deps: [
        { t: '07:00', s: 'Ceppaloni', validity: 'A6', times: { 'Ceppaloni': '07:00', 'Chianche': '07:12', 'San Angelo a C': '07:30', 'Benevento': '08:00' } },
        { t: '07:05', s: 'Ceppaloni', validity: 'A6', times: { 'Ceppaloni': '07:05', 'Benevento': '07:40' } },
        { t: '07:10', s: 'Chianche', validity: 'A6', times: { 'Chianche': '07:10', 'San Angelo a C': '07:20', 'Benevento': '07:40' } },
        { t: '08:25', s: 'Ceppaloni', validity: 'A6', times: { 'Ceppaloni': '08:25', 'Benevento': '09:00' } },
        { t: '08:35', s: 'San Angelo a C', validity: 'A6', times: { 'San Angelo a C': '08:35', 'Benevento': '09:00' } },
        { t: '12:00', s: 'Ceppaloni', validity: 'A6', times: { 'Ceppaloni': '12:00', 'Chianche': '12:13', 'San Angelo a C': '12:16', 'Benevento': '12:35' } },
        { t: '14:30', s: 'Chianche', validity: 'A6', times: { 'Chianche': '14:30', 'San Angelo a C': '14:40', 'Benevento': '15:00' } },
        { t: '14:40', s: 'Ceppaloni', validity: 'A6', times: { 'Ceppaloni': '14:40', 'Benevento': '15:15' } },
        { t: '19:45', s: 'Ceppaloni', validity: 'A6', times: { 'Ceppaloni': '19:45', 'Benevento': '20:15' } }
      ]
    },
    {
      name: '11-BN · Benevento → San Nicola Manfredi',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/11-BN.pdf',
      dur: 18,
      stops: ['Benevento', 'San Nicola Manfredi'],
      deps: [
        { t: '06:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:35', 'San Nicola Manfredi': '06:52' } },
        { t: '13:10', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:10', 'San Nicola Manfredi': '13:28' } }
      ]
    },
    {
      name: '11-BN · San Nicola Manfredi → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/11-BN.pdf',
      dur: 34,
      stops: ['San Nicola Manfredi', 'San Angelo a C', 'Benevento'],
      deps: [
        { t: '07:00', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '07:00', 'San Angelo a C': '07:17', 'Benevento': '07:44' } },
        { t: '13:30', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '13:30', 'San Angelo a C': '13:40', 'Benevento': '13:53' } }
      ]
    },
    {
      name: '12-BN · Benevento → San Nicola Manfredi',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/12-BN.pdf',
      dur: 22,
      stops: ['Benevento', 'San Nicola Manfredi', 'San Angelo a C'],
      deps: [
        { t: '08:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '08:00', 'San Nicola Manfredi': '08:17' } },
        { t: '14:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '14:00', 'San Angelo a C': '14:16', 'San Nicola Manfredi': '14:25' } },
        { t: '18:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '18:30', 'San Angelo a C': '18:48', 'San Nicola Manfredi': '18:55' } }
      ]
    },
    {
      name: '12-BN · San Nicola Manfredi → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/12-BN.pdf',
      dur: 28,
      stops: ['San Nicola Manfredi', 'San Angelo a C', 'Benevento', 'San Martino Sannita'],
      deps: [
        { t: '08:37', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '08:37', 'San Angelo a C': '08:53', 'Benevento': '09:10' } },
        { t: '14:40', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '14:40', 'San Martino Sannita': '14:55', 'San Angelo a C': '15:07', 'Benevento': '15:16' } },
        { t: '19:10', s: 'San Nicola Manfredi', validity: 'A6', times: { 'San Nicola Manfredi': '19:10', 'San Martino Sannita': '19:13', 'San Angelo a C': '19:17', 'Benevento': '19:26' } }
      ]
    },
    {
      name: '13-BN · Montesarchio → Moiano',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/13-BN.pdf',
      dur: 15,
      stops: ['Montesarchio', 'Bonea', 'Airola', 'Moiano'],
      deps: [
        { t: '06:05', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '06:05', 'Bonea': '06:09', 'Airola': '06:15', 'Moiano': '06:20' } }
      ]
    },
    {
      name: '13-BN · Moiano → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/13-BN.pdf',
      dur: 37,
      stops: ['Moiano', 'Airola', 'Paolisi', 'Montesarchio', 'Roccabascerana', 'Benevento'],
      deps: [
        { t: '06:25', s: 'Moiano', validity: 'A6', times: { 'Moiano': '06:25', 'Airola': '06:40', 'Paolisi': '06:48', 'Montesarchio': '06:51', 'Roccabascerana': '07:05', 'Benevento': '07:23' } },
        { t: '07:06', s: 'Roccabascerana', validity: 'A6', times: { 'Roccabascerana': '07:06', 'Benevento': '07:22' } }
      ]
    },
    {
      name: '14-BN · San Agata de G → Airola',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/14-BN.pdf',
      dur: 19,
      stops: ['Moiano', 'Airola', 'San Agata de G'],
      deps: [
        { t: '05:59', s: 'Moiano', validity: 'A6', times: { 'Moiano': '05:59', 'Airola': '06:10' } },
        { t: '07:00', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '07:00', 'Airola': '07:15' } },
        { t: '07:40', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '07:40', 'Moiano': '07:53', 'Airola': '08:08' } },
        { t: '08:35', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '08:35', 'Moiano': '08:48', 'Airola': '09:00' } },
        { t: '10:55', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '10:55', 'Moiano': '11:08', 'Airola': '11:20' } },
        { t: '11:40', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '11:40', 'Airola': '11:55' } },
        { t: '12:20', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '12:20', 'Moiano': '12:33', 'Airola': '12:45' } },
        { t: '13:50', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '13:50', 'Moiano': '14:03', 'Airola': '14:15' } },
        { t: '14:50', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '14:50', 'Airola': '15:05' } },
        { t: '15:00', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '15:00', 'Airola': '15:15' } },
        { t: '16:00', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '16:00', 'Airola': '16:15' } },
        { t: '18:30', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '18:30', 'Airola': '18:45' } }
      ]
    },
    {
      name: '14-BN · Arpaia → San Agata de G',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/14-BN.pdf',
      dur: 26,
      stops: ['Arpaia', 'Airola', 'Moiano', 'San Agata de G'],
      deps: [
        { t: '06:20', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '06:20', 'Airola': '06:26', 'Moiano': '06:33', 'San Agata de G': '06:48' } },
        { t: '07:30', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '07:30', 'Airola': '07:36', 'Moiano': '07:43', 'San Agata de G': '07:58' } },
        { t: '07:30', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '07:30', 'Airola': '07:35', 'Moiano': '07:40', 'San Agata de G': '08:01' } },
        { t: '07:50', s: 'Moiano', validity: 'A6', times: { 'Moiano': '07:50', 'San Agata de G': '08:03' } },
        { t: '09:20', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '09:20', 'Airola': '09:26', 'Moiano': '09:30', 'San Agata de G': '09:48' } },
        { t: '12:50', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '12:50', 'Airola': '12:56', 'Moiano': '13:00', 'San Agata de G': '13:23' } },
        { t: '13:00', s: 'Airola', validity: 'A6', times: { 'Airola': '13:00', 'Moiano': '13:06', 'San Agata de G': '13:27' } },
        { t: '13:35', s: 'Airola', validity: 'A6', times: { 'Airola': '13:35', 'Moiano': '13:37', 'San Agata de G': '13:49' } },
        { t: '16:25', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '16:25', 'Airola': '16:31', 'Moiano': '16:38', 'San Agata de G': '16:53' } },
        { t: '17:30', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '17:30', 'Airola': '17:36', 'Moiano': '17:43', 'San Agata de G': '17:58' } },
        { t: '19:20', s: 'Arpaia', validity: 'A6', times: { 'Arpaia': '19:20', 'Airola': '19:26', 'Moiano': '19:30', 'San Agata de G': '19:53' } }
      ]
    },
    {
      name: '15-BN · Benevento → Calvi',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/15-BN.pdf',
      dur: 26,
      stops: ['Benevento', 'San Giorgio del S', 'Calvi', 'San Nazzaro', 'Venticano'],
      deps: [
        { t: '06:20', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:20', 'San Giorgio del S': '06:37', 'Calvi': '06:45' } },
        { t: '06:50', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:50', 'San Giorgio del S': '07:07', 'Calvi': '07:15' } },
        { t: '07:20', s: 'Benevento', validity: 'A6', times: { 'Benevento': '07:20', 'San Giorgio del S': '07:37', 'San Nazzaro': '07:45' } },
        { t: '07:20', s: 'Benevento', validity: 'A6', times: { 'Benevento': '07:20', 'San Giorgio del S': '07:37' } },
        { t: '08:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '08:00', 'San Giorgio del S': '08:16', 'Calvi': '08:25', 'Venticano': '08:30' } },
        { t: '10:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '10:00', 'San Giorgio del S': '10:17', 'San Nazzaro': '10:25' } },
        { t: '12:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '12:00', 'San Giorgio del S': '12:17', 'Calvi': '12:25' } },
        { t: '13:10', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:10', 'San Giorgio del S': '13:27', 'Calvi': '13:35' } },
        { t: '14:05', s: 'Benevento', validity: 'A6', times: { 'Benevento': '14:05', 'San Giorgio del S': '14:22', 'San Nazzaro': '14:30', 'Calvi': '14:40', 'Venticano': '14:50' } },
        { t: '16:15', s: 'Benevento', validity: 'A6', times: { 'Benevento': '16:15', 'San Giorgio del S': '16:32', 'Calvi': '16:40' } },
        { t: '17:05', s: 'Benevento', validity: 'A6', times: { 'Benevento': '17:05', 'San Giorgio del S': '17:22', 'Calvi': '17:30' } },
        { t: '19:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '19:35', 'San Giorgio del S': '19:52', 'Calvi': '20:00' } }
      ]
    },
    {
      name: '15-BN · San Giorgio del S → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/15-BN.pdf',
      dur: 23,
      stops: ['San Giorgio del S', 'San Nicola Manfredi', 'Benevento', 'Venticano', 'San Nazzaro'],
      deps: [
        { t: '07:00', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '07:00', 'San Nicola Manfredi': '07:09', 'Benevento': '07:20' } },
        { t: '07:25', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '07:25', 'San Nicola Manfredi': '07:35', 'Benevento': '07:50' } },
        { t: '08:10', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '08:10', 'San Nicola Manfredi': '08:19', 'Benevento': '08:30' } },
        { t: '08:50', s: 'Venticano', validity: 'A6', times: { 'Venticano': '08:50', 'San Giorgio del S': '09:00', 'San Nicola Manfredi': '09:07', 'Benevento': '09:20' } },
        { t: '10:25', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '10:25', 'San Giorgio del S': '10:30', 'San Nicola Manfredi': '10:39', 'Benevento': '10:50' } },
        { t: '12:40', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '12:40', 'San Nicola Manfredi': '12:49', 'Benevento': '13:00' } },
        { t: '13:40', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '13:40', 'San Nicola Manfredi': '13:48', 'Benevento': '14:00' } },
        { t: '14:50', s: 'Venticano', validity: 'A6', times: { 'Venticano': '14:50', 'San Giorgio del S': '15:00', 'San Nicola Manfredi': '15:07', 'Benevento': '15:20' } },
        { t: '16:45', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '16:45', 'San Nicola Manfredi': '16:53', 'Benevento': '17:05' } },
        { t: '17:35', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '17:35', 'San Nicola Manfredi': '17:43', 'Benevento': '17:55' } },
        { t: '20:05', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '20:05', 'San Nicola Manfredi': '20:13', 'Benevento': '20:25' } }
      ]
    },
    {
      name: '16-BN · Benevento → San Nazzaro',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/16-BN.pdf',
      dur: 27,
      stops: ['Benevento', 'San Nicola Manfredi', 'San Giorgio del S', 'San Nazzaro'],
      deps: [
        { t: '06:40', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:40', 'San Nicola Manfredi': '06:54', 'San Giorgio del S': '07:00', 'San Nazzaro': '07:05' } },
        { t: '07:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '07:35', 'San Nicola Manfredi': '07:49', 'San Giorgio del S': '07:55', 'San Nazzaro': '08:00' } },
        { t: '09:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '09:00', 'San Nicola Manfredi': '09:14', 'San Giorgio del S': '09:20', 'San Nazzaro': '09:25' } },
        { t: '11:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '11:00', 'San Nicola Manfredi': '11:14', 'San Giorgio del S': '11:20', 'San Nazzaro': '11:30' } },
        { t: '13:10', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:10', 'San Nicola Manfredi': '13:24', 'San Giorgio del S': '13:30', 'San Nazzaro': '13:35' } },
        { t: '15:00', s: 'Benevento', validity: 'A6', times: { 'Benevento': '15:00', 'San Nicola Manfredi': '15:14', 'San Giorgio del S': '15:20', 'San Nazzaro': '15:25' } },
        { t: '18:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '18:30', 'San Nicola Manfredi': '18:44', 'San Giorgio del S': '18:50', 'San Nazzaro': '19:05' } }
      ]
    },
    {
      name: '16-BN · San Nazzaro → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/16-BN.pdf',
      dur: 27,
      stops: ['San Nazzaro', 'San Giorgio del S', 'San Nicola Manfredi', 'Benevento'],
      deps: [
        { t: '07:05', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '07:05', 'San Giorgio del S': '07:15', 'San Nicola Manfredi': '07:21', 'Benevento': '07:35' } },
        { t: '08:05', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '08:05', 'San Giorgio del S': '08:10', 'San Nicola Manfredi': '08:16', 'Benevento': '08:30' } },
        { t: '09:25', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '09:25', 'San Giorgio del S': '09:30', 'San Nicola Manfredi': '09:36', 'Benevento': '09:50' } },
        { t: '11:30', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '11:30', 'San Giorgio del S': '11:40', 'San Nicola Manfredi': '11:46', 'Benevento': '12:00' } },
        { t: '13:35', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '13:35', 'San Giorgio del S': '13:40', 'San Nicola Manfredi': '13:46', 'Benevento': '14:00' } },
        { t: '14:10', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '14:10', 'San Giorgio del S': '14:15', 'San Nicola Manfredi': '14:21', 'Benevento': '14:35' } },
        { t: '15:25', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '15:25', 'San Giorgio del S': '15:30', 'San Nicola Manfredi': '15:36', 'Benevento': '15:50' } },
        { t: '19:05', s: 'San Nazzaro', validity: 'A6', times: { 'San Nazzaro': '19:05', 'San Giorgio del S': '19:15', 'San Nicola Manfredi': '19:21', 'Benevento': '19:35' } }
      ]
    },
    {
      name: '17-BN · Benevento → Calvi',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/17-BN.pdf',
      dur: 27,
      stops: ['Benevento', 'San Giorgio del S', 'Calvi', 'San Nazzaro'],
      deps: [
        { t: '06:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:30', 'San Giorgio del S': '06:48', 'Calvi': '07:07' } },
        { t: '13:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:35', 'San Giorgio del S': '14:05', 'Calvi': '14:19' } },
        { t: '13:45', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:45', 'San Giorgio del S': '14:03' } },
        { t: '14:02', s: 'San Giorgio del S', validity: 'A6', times: { 'San Giorgio del S': '14:02', 'San Nazzaro': '14:10' } }
      ]
    },
    {
      name: '17-BN · Calvi → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/17-BN.pdf',
      dur: 36,
      stops: ['Calvi', 'San Giorgio del S', 'Benevento'],
      deps: [
        { t: '07:10', s: 'Calvi', validity: 'A6', times: { 'Calvi': '07:10', 'San Giorgio del S': '07:27', 'Benevento': '07:45' } },
        { t: '14:20', s: 'Calvi', validity: 'A6', times: { 'Calvi': '14:20', 'San Giorgio del S': '14:41', 'Benevento': '14:56' } }
      ]
    },
    {
      name: '18-BN · Cusano M → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/18-BN.pdf',
      dur: 84,
      stops: ['Pietraroja', 'Cusano M', 'Guardia Sanf', 'San Lorenzo M', 'Ponte', 'Benevento', 'Castelvenere'],
      deps: [
        { t: '06:05', s: 'Pietraroja', validity: 'A6', times: { 'Pietraroja': '06:05', 'Cusano M': '06:32', 'Guardia Sanf': '06:55', 'San Lorenzo M': '07:01', 'Ponte': '07:18', 'Benevento': '07:45' } },
        { t: '06:18', s: 'Cusano M', validity: 'A6', times: { 'Cusano M': '06:18', 'Guardia Sanf': '06:35', 'San Lorenzo M': '06:50', 'Ponte': '07:15', 'Benevento': '07:45' } },
        { t: '06:21', s: 'Cusano M', validity: 'A6', times: { 'Cusano M': '06:21', 'Guardia Sanf': '06:40', 'San Lorenzo M': '06:55', 'Ponte': '07:20', 'Benevento': '07:40' } },
        { t: '07:00', s: 'Pietraroja', validity: 'A6', times: { 'Pietraroja': '07:00', 'Cusano M': '07:27', 'Castelvenere': '07:50', 'Guardia Sanf': '08:20' } },
        { t: '08:00', s: 'Guardia Sanf', validity: 'A6', times: { 'Guardia Sanf': '08:00', 'San Lorenzo M': '08:11', 'Ponte': '08:28', 'Benevento': '09:00' } },
        { t: '08:08', s: 'Cusano M', validity: 'A6', times: { 'Cusano M': '08:08', 'Guardia Sanf': '08:30', 'San Lorenzo M': '08:47', 'Ponte': '09:05', 'Benevento': '09:30' } },
        { t: '08:38', s: 'Cusano M', validity: 'A6', times: { 'Cusano M': '08:38', 'Guardia Sanf': '09:00', 'San Lorenzo M': '09:17', 'Ponte': '09:35', 'Benevento': '10:00' } },
        { t: '13:43', s: 'Cusano M', validity: 'A6', times: { 'Cusano M': '13:43', 'Guardia Sanf': '14:04', 'San Lorenzo M': '14:20', 'Ponte': '14:45', 'Benevento': '15:05' } },
        { t: '16:00', s: 'Pietraroja', validity: 'A6', times: { 'Pietraroja': '16:00', 'Cusano M': '16:27', 'Guardia Sanf': '16:50', 'San Lorenzo M': '16:56', 'Ponte': '17:13', 'Benevento': '17:40' } }
      ]
    },
    {
      name: '18-BN · Benevento → Cusano M',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/18-BN.pdf',
      dur: 77,
      stops: ['Benevento', 'Ponte', 'San Lupo', 'Cusano M', 'Cerreto S', 'Telese Terme', 'Castelvenere'],
      deps: [
        { t: '06:25', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:25', 'Ponte': '06:54', 'San Lupo': '07:15', 'Cusano M': '07:50' } },
        { t: '06:45', s: 'Benevento', validity: 'A6', times: { 'Benevento': '06:45', 'Ponte': '07:10', 'San Lupo': '07:27', 'Cerreto S': '07:50' } },
        { t: '11:55', s: 'Benevento', validity: 'A6', times: { 'Benevento': '11:55', 'Ponte': '12:22', 'San Lupo': '12:45', 'Cusano M': '13:25' } },
        { t: '12:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '12:30', 'Ponte': '13:02', 'Cerreto S': '13:40', 'Telese Terme': '13:55' } },
        { t: '13:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:30', 'Ponte': '13:57', 'San Lupo': '14:20', 'Cusano M': '14:52' } },
        { t: '13:50', s: 'Castelvenere', validity: 'A6', times: { 'Castelvenere': '13:50', 'Cusano M': '14:30' } },
        { t: '14:10', s: 'Benevento', validity: 'A6', times: { 'Benevento': '14:10', 'Ponte': '14:37', 'San Lupo': '15:00', 'Cusano M': '15:40' } },
        { t: '18:25', s: 'Benevento', validity: 'A6', times: { 'Benevento': '18:25', 'Ponte': '18:55', 'San Lupo': '19:10', 'Cusano M': '19:45' } }
      ]
    },
    {
      name: '19-BN · Telese Terme → Torrecuso',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/19-BN.pdf',
      dur: 36,
      stops: ['Telese Terme', 'Guardia Sanf', 'San Lupo', 'San Lorenzo M', 'Torrecuso'],
      deps: [
        { t: '14:00', s: 'Telese Terme', validity: 'A6', times: { 'Telese Terme': '14:00', 'Guardia Sanf': '14:20', 'San Lupo': '14:27', 'San Lorenzo M': '14:45' } },
        { t: '14:45', s: 'San Lorenzo M', validity: 'A6', times: { 'San Lorenzo M': '14:45', 'Torrecuso': '15:12' } }
      ]
    },
    {
      name: '19-BN · San Lorenzo M → Telese Terme',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/19-BN.pdf',
      dur: 45,
      stops: ['San Lorenzo M', 'San Lupo', 'Guardia Sanf', 'Telese Terme'],
      deps: [
        { t: '06:55', s: 'San Lorenzo M', validity: 'A6', times: { 'San Lorenzo M': '06:55', 'San Lupo': '07:13', 'Guardia Sanf': '07:20', 'Telese Terme': '07:40' } }
      ]
    },
    {
      name: '20-BN · Montesarchio → Airola',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/20-bn.pdf',
      dur: 37,
      stops: ['Moiano', 'Airola', 'Arpaia Scalo', 'Paolisi', 'San Martino Valle Caudina', 'Montesarchio', 'Bucciano', 'Pastorano', 'Rotondi', 'Cervinara', 'Campizze'],
      deps: [
        { t: '07:00', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '07:00', 'Bucciano': '07:16', 'Pastorano': '07:18', 'Moiano': '07:21', 'Airola': '07:25', 'Arpaia Scalo': '07:27', 'Paolisi': '07:33', 'Rotondi': '07:39' } },
        { t: '07:10', s: 'Moiano', validity: 'A6', times: { 'Moiano': '07:10', 'Airola': '07:14', 'Arpaia Scalo': '07:16', 'Paolisi': '07:18', 'San Martino Valle Caudina': '07:37', 'Montesarchio': '08:00' } },
        { t: '07:30', s: 'Bucciano', validity: 'A6', times: { 'Bucciano': '07:30', 'Airola': '07:38' } },
        { t: '07:38', s: 'Airola', validity: 'A6', times: { 'Airola': '07:38', 'Bucciano': '07:42', 'Pastorano': '07:43', 'Moiano': '07:50' } },
        { t: '08:00', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '08:00', 'Paolisi': '08:09', 'Rotondi': '08:14', 'Cervinara': '08:18', 'San Martino Valle Caudina': '08:33' } },
        { t: '11:55', s: 'Airola', validity: 'A6', times: { 'Airola': '11:55', 'Bucciano': '13:10', 'Pastorano': '13:15', 'Moiano': '13:25' } },
        { t: '12:45', s: 'Airola', validity: 'A6', times: { 'Airola': '12:45', 'Bucciano': '13:53' } },
        { t: '13:20', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '13:20', 'Bucciano': '13:35', 'Pastorano': '13:36', 'Moiano': '13:40', 'Airola': '13:44' } },
        { t: '14:00', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '14:00', 'Bucciano': '14:15', 'Pastorano': '14:16', 'Moiano': '14:20', 'Airola': '14:24', 'Arpaia Scalo': '14:29', 'Rotondi': '14:36', 'Campizze': '14:39' } },
        { t: '14:00', s: 'Airola', validity: 'A6', times: { 'Airola': '14:00', 'Arpaia Scalo': '14:04', 'Paolisi': '14:06', 'Rotondi': '14:10', 'Cervinara': '14:15', 'San Martino Valle Caudina': '14:23', 'Montesarchio': '14:38' } },
        { t: '14:50', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '14:50', 'Airola': '15:03', 'Arpaia Scalo': '15:06', 'Paolisi': '15:10', 'Rotondi': '15:15', 'Cervinara': '15:19', 'San Martino Valle Caudina': '15:28' } },
        { t: '16:00', s: 'Bucciano', validity: 'A6', times: { 'Bucciano': '16:00', 'Moiano': '16:09', 'Airola': '16:10' } }
      ]
    },
    {
      name: '20-BN · Montesarchio → Campizze',
      url: 'https://aircampania.it/wp-content/uploads/2026/11/20-bn.pdf',
      dur: 39,
      stops: ['Montesarchio', 'Cervinara', 'Rotondi', 'San Martino Valle Caudina', 'Paolisi', 'Arpaia Scalo', 'Airola', 'Campizze', 'Moiano', 'Bucciano'],
      deps: [
        { t: '07:20', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '07:20', 'Cervinara': '07:32', 'Rotondi': '07:39', 'San Martino Valle Caudina': '07:54' } },
        { t: '07:20', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '07:20', 'San Martino Valle Caudina': '07:25', 'Cervinara': '07:42', 'Rotondi': '07:46', 'Paolisi': '07:49', 'Arpaia Scalo': '08:00', 'Airola': '08:05' } },
        { t: '08:00', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '08:00', 'Campizze': '08:06', 'Rotondi': '08:09', 'Arpaia Scalo': '08:14', 'Airola': '08:17', 'Moiano': '08:23', 'Bucciano': '08:33' } },
        { t: '13:20', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '13:20', 'San Martino Valle Caudina': '13:26', 'Cervinara': '13:44', 'Campizze': '13:54' } },
        { t: '13:20', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '13:20', 'San Martino Valle Caudina': '13:27', 'Cervinara': '13:35', 'Rotondi': '13:44', 'Paolisi': '13:45', 'Campizze': '13:58' } },
        { t: '14:05', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '14:05', 'San Martino Valle Caudina': '14:12', 'Cervinara': '14:20', 'Rotondi': '14:30', 'Paolisi': '14:32', 'Campizze': '14:43' } },
        { t: '14:10', s: 'Montesarchio', validity: 'A6', times: { 'Montesarchio': '14:10', 'San Martino Valle Caudina': '14:14', 'Cervinara': '14:32', 'Rotondi': '14:36', 'Paolisi': '14:39', 'Arpaia Scalo': '14:49', 'Airola': '14:53', 'Moiano': '14:58', 'Bucciano': '15:04' } }
      ]
    },
    {
      name: '21-BN · Melizzano → Benevento',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/21-BN.pdf',
      dur: 78,
      stops: ['San Agata de G', 'Bucciano', 'Montesarchio', 'San Martino V.C', 'Apollosa', 'Benevento', 'Melizzano'],
      deps: [
        { t: '06:40', s: 'San Agata de G', validity: 'A6', times: { 'San Agata de G': '06:40', 'Bucciano': '06:51', 'Montesarchio': '07:06', 'San Martino V.C': '07:16', 'Apollosa': '07:20', 'Benevento': '07:41' } },
        { t: '06:55', s: 'Melizzano', validity: 'A6', times: { 'Melizzano': '06:55', 'San Agata de G': '07:20', 'Bucciano': '07:33', 'Montesarchio': '07:49', 'San Martino V.C': '08:01', 'Apollosa': '08:06', 'Benevento': '08:20' } },
        { t: '06:55', s: 'Melizzano', validity: 'A6', times: { 'Melizzano': '06:55', 'San Agata de G': '07:20', 'Bucciano': '07:33', 'Montesarchio': '07:49', 'San Martino V.C': '07:58', 'Apollosa': '08:03', 'Benevento': '08:22' } }
      ]
    },
    {
      name: '21-BN · Benevento → Melizzano',
      url: 'https://aircampania.it/wp-content/uploads/2026/10/21-BN.pdf',
      dur: 85,
      stops: ['Benevento', 'Apollosa', 'Roccabascerana', 'Bonea', 'Bucciano', 'San Agata de G', 'Melizzano'],
      deps: [
        { t: '13:35', s: 'Benevento', validity: 'A6', times: { 'Benevento': '13:35', 'Apollosa': '13:57', 'Roccabascerana': '14:05', 'Bonea': '14:24', 'Bucciano': '14:35', 'San Agata de G': '14:48', 'Melizzano': '15:05' } },
        { t: '18:30', s: 'Benevento', validity: 'A6', times: { 'Benevento': '18:30', 'Apollosa': '18:50', 'Roccabascerana': '18:58', 'Bucciano': '19:22', 'San Agata de G': '19:34', 'Melizzano': '19:50' } }
      ]
    }
  ]
});
