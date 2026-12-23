// PendolApp — Registro unico di Nodi di scambio, Alias fermate e Luoghi
// Fonte unica di verità per routing, scambi intermodali e autocomplete.

window.PENDOL_NODES = {
  // ── Nodi fisici di scambio (Hub Clusters) ────────────────────────────────────
  // Raggruppano fermate fisicamente vicine (es. treno + bus nella stessa piazza)
  // con tempo minimo di cambio a piedi (`walkMins`).
  HUB_CLUSTERS: [
    {
      id: 'hub:napoli-garibaldi',
      name: 'Napoli Centrale / P.za Garibaldi',
      walkMins: 6,
      stops: [
        'Napoli Centrale',
        'Napoli Piazza Garibaldi',
        'Napoli Corso Garibaldi',
        'Napoli Corso Meridionale',
        'Napoli P.ta Nolana',
        'Piazza Garibaldi',
        'Garibaldi',
        'Napoli'
      ]
    },
    {
      id: 'hub:napoli-municipio',
      name: 'Napoli Piazza Municipio',
      walkMins: 5,
      stops: ['Napoli Piazza Municipio', 'Piazza Municipio', 'Via Medina', 'Molo Beverello']
    },
    {
      id: 'hub:napoli-msa',
      name: 'Università Monte Sant\'Angelo',
      walkMins: 3,
      stops: ['Università Monte Sant\'Angelo']
    },
    {
      id: 'hub:napoli-tecchio',
      name: 'Piazzale Tecchio / Fuorigrotta',
      walkMins: 5,
      stops: ['Piazzale Tecchio', 'Fuorigrotta', 'Mostra']
    },
    {
      id: 'hub:caserta',
      name: 'Caserta',
      walkMins: 5,
      stops: ['Caserta']
    },
    {
      id: 'hub:smcv',
      name: 'Santa Maria Capua Vetere',
      walkMins: 5,
      stops: ['Santa Maria Capua Vetere', 'Anfiteatro']
    },
    {
      id: 'hub:capua',
      name: 'Capua',
      walkMins: 5,
      stops: ['Capua']
    },
    {
      id: 'hub:aversa',
      name: 'Aversa',
      walkMins: 5,
      stops: ['Aversa', 'Aversa Nord']
    },
    {
      id: 'hub:piedimonte',
      name: 'Piedimonte Matese',
      walkMins: 5,
      stops: ['Piedimonte Matese']
    },
    {
      id: 'hub:alife',
      name: 'Alife',
      walkMins: 5,
      stops: ['Alife', 'Alife Stazione', 'Alife IPSIA']
    },
    {
      id: 'hub:caiazzo',
      name: 'Caiazzo',
      walkMins: 4,
      stops: ['Caiazzo']
    },
    {
      id: 'hub:alvignano',
      name: 'Alvignano',
      walkMins: 4,
      stops: ['Alvignano']
    },
    {
      id: 'hub:dragoni',
      name: 'Dragoni',
      walkMins: 4,
      stops: ['Dragoni']
    },
    {
      id: 'hub:dragoni-ewa',
      name: 'Dragoni (EWA Telesina)',
      walkMins: 5,
      carOnly: true,
      stops: ['Dragoni (EWA Telesina)']
    },
    {
      id: 'hub:piana-mv',
      name: 'Piana di Monte Verna',
      walkMins: 4,
      stops: ['Piana di Monte Verna']
    },
    {
      id: 'hub:san-leucio',
      name: 'San Leucio',
      walkMins: 4,
      stops: ['San Leucio']
    },
    {
      id: 'hub:benevento',
      name: 'Benevento',
      walkMins: 6,
      stops: ['Benevento', 'Benevento Appia']
    },
    {
      id: 'hub:telese',
      name: 'Telese Terme',
      walkMins: 5,
      stops: ['Telese Terme', 'Telese FS']
    },
    {
      id: 'hub:gioia-sannitica',
      name: 'Gioia Sannitica',
      walkMins: 4,
      stops: ['Gioia Sannitica']
    },
    {
      id: 'hub:san-potito',
      name: 'San Potito Sannitico',
      walkMins: 4,
      stops: ['San Potito Sannitico']
    },
    {
      id: 'hub:vairano',
      name: 'Vairano Scalo',
      walkMins: 5,
      stops: ['Vairano Scalo', 'Vairano Patenora']
    },
    {
      id: 'hub:quattroventi',
      name: 'Quattroventi',
      walkMins: 3,
      stops: ['Quattroventi']
    },
    {
      id: 'hub:pratella',
      name: 'Pratella',
      walkMins: 3,
      stops: ['Pratella']
    },
    {
      id: 'hub:prata-sannita',
      name: 'Prata Sannita',
      walkMins: 3,
      stops: ['Prata Sannita']
    },
    {
      id: 'hub:fontegreca',
      name: 'Fontegreca',
      walkMins: 3,
      stops: ['Fontegreca']
    },
    {
      id: 'hub:capriati',
      name: 'Capriati a Volturno',
      walkMins: 4,
      stops: ['Capriati a Volturno']
    },
    {
      id: 'hub:venafro',
      name: 'Venafro',
      walkMins: 5,
      stops: ['Venafro']
    },
    {
      id: 'hub:cassino',
      name: 'Cassino',
      walkMins: 6,
      stops: ['Cassino']
    },
    {
      id: 'hub:cancello',
      name: 'Cancello',
      walkMins: 5,
      stops: ['Cancello']
    },
    {
      id: 'hub:maddaloni',
      name: 'Maddaloni',
      walkMins: 5,
      stops: ['Maddaloni', 'Maddaloni Inferiore']
    },
    {
      id: 'hub:marcianise',
      name: 'Marcianise',
      walkMins: 5,
      stops: ['Marcianise']
    },
    {
      id: 'hub:afragola',
      name: 'Afragola',
      walkMins: 5,
      stops: ['Afragola', 'Napoli Afragola']
    },
    {
      id: 'hub:montesarchio',
      name: 'Montesarchio',
      walkMins: 4,
      stops: ['Montesarchio']
    },
    {
      id: 'hub:salerno',
      name: 'Salerno',
      walkMins: 6,
      stops: ['Salerno']
    },
    {
      id: 'hub:fisciano',
      name: 'Fisciano / Università di Salerno',
      walkMins: 5,
      stops: ['Fisciano', 'Lancusi', 'Università di Salerno']
    },
    {
      id: 'hub:avellino',
      name: 'Avellino',
      walkMins: 5,
      stops: ['Avellino']
    },
    {
      id: 'hub:caianello',
      name: 'Caianello',
      walkMins: 4,
      stops: ['Caianello']
    },
    {
      id: 'hub:capodichino',
      name: 'Aeroporto Capodichino',
      walkMins: 5,
      stops: ['Aeroporto Capodichino', 'Capodichino']
    },
    {
      id: 'hub:roma-tiburtina',
      name: 'Roma Tiburtina',
      walkMins: 6,
      stops: ['Roma Tiburtina']
    },
    {
      id: 'hub:roma-fiumicino',
      name: 'Roma Fiumicino',
      walkMins: 6,
      stops: ['Roma Fiumicino', 'Fiumicino']
    },
    {
      id: 'hub:campobasso',
      name: 'Campobasso',
      walkMins: 5,
      stops: ['Campobasso']
    },
    {
      id: 'hub:isernia',
      name: 'Isernia',
      walkMins: 5,
      stops: ['Isernia']
    },
    {
      id: 'hub:bojano',
      name: 'Bojano',
      walkMins: 4,
      stops: ['Bojano']
    },
    {
      id: 'hub:termoli',
      name: 'Termoli',
      walkMins: 5,
      stops: ['Termoli']
    },
    {
      id: 'hub:trivento',
      name: 'Trivento',
      walkMins: 4,
      stops: ['Trivento']
    },
    {
      id: 'hub:pescara',
      name: 'Pescara',
      walkMins: 5,
      stops: ['Pescara']
    }
  ],

  // ── Alias fermate → Nome canonico ────────────────────────────────────────────
  // Chiave = forma canonica in lowercase. Fermate fisicamente distinte restano
  // separate qui e vengono collegate solo tramite HUB_CLUSTERS se vicine a piedi.
  STOP_ALIASES: {
    'napoli centrale': ['napoli c.le', 'napoli centrale rfi', 'na centrale', 'na centrale rfi'],
    'napoli piazza garibaldi': [
      'napoli p.za garibaldi', 'napoli p.ta garibaldi', 'napoli garibaldi',
      'napoli fs', 'piazza garibaldi', 'napoli centrale garibaldi', 'na garibaldi'
    ],
    'caserta': ['caserta fs', 'caserta stazione', 'caserta centrale', 'caserta c.le', 'caserta rfi'],
    'piedimonte matese': ['piedimonte', 'piedimonte m.', 'piedimonte m', 'p.matese'],
    'alife': [
      'alife municipio', 'alife centro', 'alife liberazione',
      'alife piazza della libertà', 'alife p.zza libertà', 'alife p.za libertà'
    ],
    'alife stazione': ['alife bar della stazione'],
    'alife ipsia': ['alife elefantino', 'alife c.c. elefantino', 'alife quadrivio pioppetta'],
    'caiazzo': ['caiazzo fs', 'caiazzo stazione'],
    'aversa': ['aversa fs', 'aversa stazione', 'aversa rfi'],
    'capua': ['capua stazione', 'capua fs'],
    'santa maria capua vetere': [
      's.m.c.v.', 's.m.capua vetere', 'santa maria c.v.',
      's. maria capua vetere', 's. maria capua vetere rfi', 'smcv', 's.maria capua vetere'
    ],
    'benevento': ['benevento fs', 'benevento stazione', 'benevento terminal bus'],
    'avellino': ['avellino fs', 'avellino stazione'],
    'salerno': ['salerno fs', 'salerno stazione', 'salerno centrale'],
    'cassino': ['cassino fs', 'cassino stazione'],
    'venafro': ['venafro stazione', 'venafro fs'],
    'gioia sannitica': ['gioia s.', 'gioia san.', 'gioia sann.'],
    'san potito sannitico': ['s.potito', 's. potito', 'san potito', 's.potito sannitico', 's. potito sannitico'],
    'san gregorio matese': ['s.gregorio', 's. gregorio', 'san gregorio', 's.gregorio matese', 's. gregorio matese'],
    'vairano scalo': ['vairano', 'vairano stazione', 'vairano-patenora', 'vairano patenora'],
    'telese terme': ['telese', 'telese fs', 'telese terme fs'],
    'alvignano': ['alvignano fs', 'alvignano stazione'],
    'teano': ['teano stazione', 'teano fs'],
    'sparanise': ['sparanise stazione', 'sparanise fs'],
    'capriati a volturno': ['capriati al volturno', 'capriati'],
    'napoli afragola': ['afragola av', 'napoli av', 'napoli afragola av', 'stazione tav afragola'],
    's.angelo in formis': ['sant\'angelo in formis', 'santangelo in formis', 's. angelo in formis', 'sant angelo in formis'],
    'anfiteatro': ['anfiteatro capua vetere', 'anfiteatro smcv'],
    'piana di monte verna': ['piana monte verna', 'piana m.verna', 'piana mv'],
    's.marco': ['s. marco', 'san marco', 'san marco eav'],
    'villa ortensia': ['villa ortensia eav'],
    'pontelatone': ['pontelatone eav'],
    'triflisco': ['triflisco eav'],
    'maddaloni inferiore': ['maddaloni inf', 'maddaloni inf rfi', 'maddaloni inferiore rfi'],
    'san nicola la strada': ['s. nicola la strada', 's.nicola la strada'],
    'università monte sant\'angelo': [
      'monte sant\'angelo università', 'monte sant angelo università', 'monte santangelo università',
      'università monte sant angelo', 'università monte santangelo',
      'monte sant\'angelo', 'monte sant angelo', 'monte santangelo',
      'napoli monte sant\'angelo', 'napoli monte sant angelo', 'napoli monte santangelo',
      'napoli università monte sant\'angelo', 'napoli università monte sant angelo',
      'napoli universita monte sant angelo', 'napoli univ. m.s.a.'
    ],
    'università di salerno': ['universita di salerno', 'fisciano (unisa)', 'unisa', 'fisciano università', 'lancusi università'],
    'roma fiumicino': ['fiumicino', 'aeroporto fiumicino', 'fco', 'fiumicino aeroporto'],
    'aeroporto capodichino': ['capodichino', 'napoli capodichino', 'aeroporto napoli'],
    'via del monte eav': ['via del monte'],
    'campobasso': ['campobasso terminal', 'campobasso terminal bus', 'campobasso fs'],
    'isernia': ['isernia terminal', 'isernia terminal bus', 'isernia fs', 'isernia stazione'],
    'bojano': ['boiano', 'bojano via cavadini'],
    'termoli': ['termoli terminal', 'termoli terminal bus', 'termoli fs'],
    'pescara': ['pescara terminal', 'pescara terminal bus', 'pescara centrale']
  },

  // ── Luoghi extra solo carpooling (non coperti dagli operatori attivi) ────────
  EXTRA_HUBS: [
    'Casagiove', 'San Nicola la Strada', 'San Marco Evangelista', 'Recale', 'Capodrise',
    'Orta di Atella', 'Teverola', 'Giugliano', 'Villaricca', 'Marano', 'Quarto', 'Pozzuoli',
    'Sant\'Agata dei Goti', 'Cerreto Sannita', 'Guardia Sanframondi',
    'Caianello', 'Teano', 'Sparanise', 'Sessa Aurunca', 'Galluccio',
    'Castel Volturno', 'Pinetamare', 'Mondragone', 'Villa Literno',
    'Pompei', 'Nola', 'Pomigliano d\'Arco', 'Acerra', 'Casalnuovo',
    'Roma Termini', 'Roma Tiburtina', 'Campobasso', 'Isernia'
  ],

  // ── Suggerimenti extra per autocomplete (uniti automaticamente alle fermate) ─
  EXTRA_PLACES: [
    'Napoli Centrale', 'Napoli Piazza Garibaldi', 'Napoli Piazza Municipio',
    'Università Monte Sant\'Angelo', 'Aeroporto Capodichino', 'Piazzale Tecchio',
    'Caserta', 'Santa Maria Capua Vetere', 'Capua', 'Aversa', 'Marcianise', 'Maddaloni',
    'Piedimonte Matese', 'Alife', 'Caiazzo', 'Alvignano', 'Dragoni', 'Piana di Monte Verna',
    'Telese Terme', 'Gioia Sannitica', 'Benevento', 'Vairano Scalo', 'Venafro', 'Cassino',
    'Salerno', 'Fisciano', 'Avellino', 'Roma Termini', 'Roma Tiburtina', 'Roma Fiumicino',
    'Dragoni', 'Baia e Latina', 'Caianello', 'Raviscanina', 'Letino', 'Prata Sannita', 'Capriati a Volturno',
    'Campobasso', 'Isernia', 'Bojano', 'Termoli', 'Trivento', 'Frosolone', 'Sepino', 'Pescara'
  ]
};
