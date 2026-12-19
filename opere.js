const opere = [
  {
    "id": 37,
    "titolo": "Tramonto sugli scogli",
    "alt": "Due uccelli sugli scogli davanti a un’onda. Il cielo rosa e oro si riflette nel mare.",
    "categoria": "Acque",
    "file": "tramonto-sugli-scogli.webp",
    "w": 1418,
    "h": 1985,
    "bordi": [
      98,
      93,
      1324,
      1919
    ]
  },
  {
    "id": 33,
    "titolo": "La baia azzurra",
    "alt": "Un pino si sporge dalla scogliera sopra una baia blu, con una barca a vela al centro e uccelli in volo.",
    "categoria": "Acque",
    "file": "la-baia-azzurra.webp",
    "w": 1600,
    "h": 1066,
    "bordi": [
      120,
      111,
      1503,
      990
    ]
  },
  {
    "id": 38,
    "titolo": "La piazza di un tempo",
    "alt": "Un carretto e piccole figure animano una piazza con una colonna, una scalinata e un palazzo color mattone.",
    "categoria": "Borghi e città",
    "file": "la-piazza-di-un-tempo.webp",
    "w": 1192,
    "h": 1600,
    "bordi": [
      27,
      30,
      1149,
      1543
    ]
  },
  {
    "id": 31,
    "titolo": "La bouganville",
    "alt": "Rami di bouganville fucsia ricadono su una porta azzurra tra vasi di terracotta e foglie verdi.",
    "categoria": "Fiori",
    "file": "la-bouganville.webp",
    "w": 1475,
    "h": 2048,
    "bordi": [
      87,
      49,
      1391,
      1973
    ]
  },
  {
    "id": 6,
    "titolo": "Il borgo e la lavanda",
    "alt": "I filari viola della lavanda convergono ai piedi di un borgo dai tetti rossi immerso nel verde.",
    "categoria": "Paesaggi",
    "file": "il-borgo-e-la-lavanda.webp",
    "w": 2048,
    "h": 1456,
    "bordi": [
      0,
      0,
      2018,
      1439
    ]
  },
  {
    "id": 9,
    "titolo": "Ponte Vecchio",
    "alt": "Le botteghe di Ponte Vecchio si specchiano nell’Arno, con la torre di Palazzo Vecchio sullo sfondo.",
    "categoria": "Borghi e città",
    "file": "ponte-vecchio.webp",
    "w": 1734,
    "h": 1160,
    "bordi": [
      111,
      27,
      1642,
      1040
    ]
  },
  {
    "id": 36,
    "titolo": "La barca d’inverno",
    "alt": "Una barca a remi è legata alla riva innevata, tra i riflessi degli alberi e del cielo dorato.",
    "categoria": "Acque",
    "file": "la-barca-d-inverno.webp",
    "w": 1200,
    "h": 1600,
    "bordi": [
      119,
      52,
      1098,
      1518
    ]
  },
  {
    "id": 23,
    "titolo": "Sponde di primavera",
    "alt": "I tronchi e le prime foglie verdi si riflettono in un corso d’acqua che piega tra gli alberi.",
    "categoria": "Acque",
    "file": "sponde-di-primavera.webp",
    "w": 1536,
    "h": 2048,
    "bordi": [
      121,
      53,
      1365,
      1967
    ]
  },
  {
    "id": 1,
    "titolo": "Riflessi al tramonto",
    "alt": "Tra due rive alberate, l’acqua riflette le nuvole viola e la luce arancione del tramonto.",
    "categoria": "Acque",
    "file": "riflessi-al-tramonto.webp",
    "w": 2048,
    "h": 1638,
    "bordi": [
      31,
      102,
      1950,
      1579
    ]
  },
  {
    "id": 29,
    "titolo": "La Cinquecento rossa",
    "alt": "Una piccola auto rossa è parcheggiata all’ombra delle case di pietra, di fronte ai vasi di gerani.",
    "categoria": "Borghi e città",
    "file": "la-cinquecento-rossa.webp",
    "w": 1536,
    "h": 2048,
    "bordi": [
      139,
      128,
      1340,
      1952
    ]
  },
  {
    "id": 35,
    "titolo": "Petali sul tavolo",
    "alt": "Un vaso di terracotta con fiori bianchi proietta una lunga ombra sul tavolo di legno cosparso di petali.",
    "categoria": "Fiori",
    "file": "petali-sul-tavolo.webp",
    "w": 1536,
    "h": 2048,
    "bordi": [
      90,
      59,
      1441,
      1990
    ]
  },
  {
    "id": 21,
    "titolo": "Il lago tra i pini",
    "alt": "Alti pini si specchiano nelle acque tranquille di un lago circondato da colline verdi.",
    "categoria": "Acque",
    "file": "il-lago-tra-i-pini.webp",
    "w": 1600,
    "h": 1143,
    "bordi": [
      93,
      48,
      1544,
      1082
    ]
  },
  {
    "id": 3,
    "titolo": "Il peschereccio",
    "alt": "Un peschereccio scuro è fermo vicino agli scogli, con il sole basso sull’orizzonte rosa.",
    "categoria": "Acque",
    "file": "il-peschereccio.webp",
    "w": 1079,
    "h": 738,
    "bordi": [
      53,
      57,
      1004,
      695
    ]
  },
  {
    "id": 8,
    "titolo": "Il portone verde",
    "alt": "Una scalinata di pietra sale tra case color ocra, accanto a un portone verde e a un lampione.",
    "categoria": "Borghi e città",
    "file": "il-portone-verde.webp",
    "w": 1126,
    "h": 1600,
    "bordi": [
      80,
      55,
      1055,
      1533
    ]
  },
  {
    "id": 34,
    "titolo": "Papaveri e fiordalisi",
    "alt": "Papaveri rossi e piccoli fiori azzurri si stagliano contro le colline e un grande sole pallido.",
    "categoria": "Fiori",
    "file": "papaveri-e-fiordalisi.webp",
    "w": 1536,
    "h": 2048,
    "bordi": [
      132,
      115,
      1457,
      1982
    ]
  },
  {
    "id": 11,
    "titolo": "Il pontile al tramonto",
    "alt": "Un ramo sottile incornicia il sole arancione che si riflette nell’acqua accanto a un lungo pontile.",
    "categoria": "Acque",
    "file": "il-pontile-al-tramonto.webp",
    "w": 2048,
    "h": 1443,
    "bordi": [
      139,
      94,
      1925,
      1359
    ]
  },
  {
    "id": 26,
    "titolo": "Il ponte nel bosco",
    "alt": "Un ponticello ad arco scavalca un ruscello che scende a piccole cascate tra le rocce.",
    "categoria": "Acque",
    "file": "il-ponte-nel-bosco.webp",
    "w": 1413,
    "h": 2048,
    "bordi": [
      74,
      68,
      1343,
      1957
    ]
  },
  {
    "id": 10,
    "titolo": "Il casale tra i papaveri",
    "alt": "Oltre un prato punteggiato di papaveri rossi, un casale dal tetto di tegole spicca contro le colline azzurre.",
    "categoria": "Paesaggi",
    "file": "il-casale-tra-i-papaveri.webp",
    "w": 1600,
    "h": 1177,
    "bordi": [
      67,
      90,
      1511,
      1098
    ]
  },
  {
    "id": 30,
    "titolo": "Cupola in blu",
    "alt": "Una cupola emerge tra tetti, colline e pini in una veduta urbana dipinta in varie tonalità di blu.",
    "categoria": "Borghi e città",
    "file": "cupola-in-blu.webp",
    "w": 1600,
    "h": 1163,
    "bordi": [
      114,
      126,
      1461,
      1015
    ]
  },
  {
    "id": 19,
    "titolo": "Luce sulla neve",
    "alt": "La luce dorata sfiora gli abeti innevati e disegna chiazze arancioni sulle ombre blu della neve.",
    "categoria": "Paesaggi",
    "file": "luce-sulla-neve.webp",
    "w": 1536,
    "h": 2048,
    "bordi": [
      154,
      31,
      1441,
      1966
    ]
  },
  {
    "id": 16,
    "titolo": "La casa sulla cala",
    "alt": "Una barca sulla sabbia fronteggia una casa color pesca che si specchia nell’acqua della cala.",
    "categoria": "Acque",
    "file": "la-casa-sulla-cala.webp",
    "w": 1600,
    "h": 1128,
    "bordi": [
      53,
      65,
      1552,
      1028
    ]
  },
  {
    "id": 32,
    "titolo": "Il torrente",
    "alt": "Un torrente scorre tra massi scuri e alberi dalle chiome illuminate, formando piccole rapide bianche.",
    "categoria": "Acque",
    "file": "il-torrente.webp",
    "w": 1129,
    "h": 1600,
    "bordi": [
      88,
      90,
      1042,
      1520
    ]
  },
  {
    "id": 5,
    "titolo": "Il vaso di porcellana",
    "alt": "Un mazzo di fiori bianchi dai centri rosati si apre sopra un vaso decorato in bianco e blu.",
    "categoria": "Fiori",
    "file": "il-vaso-di-porcellana.webp",
    "w": 1536,
    "h": 2048,
    "bordi": [
      173,
      158,
      1405,
      1897
    ]
  },
  {
    "id": 4,
    "titolo": "Il Foro Romano",
    "alt": "Piccole figure passeggiano tra le colonne e l’arco del Foro Romano, con una cupola sullo sfondo.",
    "categoria": "Borghi e città",
    "file": "il-foro-romano.webp",
    "w": 1773,
    "h": 1249,
    "bordi": [
      88,
      100,
      1674,
      1167
    ]
  },
  {
    "id": 27,
    "titolo": "Vicolo in fiore",
    "alt": "Vasi di fiori e persiane incorniciano un vicolo lastricato, con tre cipressi oltre i tetti.",
    "categoria": "Borghi e città",
    "file": "vicolo-in-fiore.webp",
    "w": 900,
    "h": 1600,
    "bordi": [
      49,
      170,
      881,
      1354
    ]
  },
  {
    "id": 14,
    "titolo": "Sulla battigia",
    "alt": "Una barca bianca, rossa e blu riposa sulla sabbia davanti al profilo lontano di un’isola.",
    "categoria": "Acque",
    "file": "sulla-battigia.webp",
    "w": 1488,
    "h": 1882,
    "bordi": [
      117,
      107,
      1383,
      1772
    ]
  },
  {
    "id": 17,
    "titolo": "Il castello in autunno",
    "alt": "Un castello dalle torri azzurre si riflette nell’acqua tra alberi dai colori autunnali.",
    "categoria": "Paesaggi",
    "file": "il-castello-in-autunno.webp",
    "w": 1600,
    "h": 1330,
    "bordi": [
      135,
      185,
      1499,
      1155
    ]
  },
  {
    "id": 28,
    "titolo": "La strada nella neve",
    "alt": "Una strada azzurra curva tra le staccionate e le case innevate sotto un cielo color pesca.",
    "categoria": "Paesaggi",
    "file": "la-strada-nella-neve.webp",
    "w": 2048,
    "h": 1442,
    "bordi": [
      108,
      113,
      1930,
      1331
    ]
  },
  {
    "id": 20,
    "titolo": "Il sentiero nel bosco",
    "alt": "Un sentiero color terra si inoltra fra grandi tronchi verso una radura luminosa.",
    "categoria": "Paesaggi",
    "file": "il-sentiero-nel-bosco.webp",
    "w": 900,
    "h": 1600,
    "bordi": [
      81,
      157,
      814,
      1183
    ]
  },
  {
    "id": 13,
    "titolo": "All’ormeggio",
    "alt": "Una barca rossa e blu è legata accanto a un pontile di legno, tra riflessi verde scuro.",
    "categoria": "Acque",
    "file": "all-ormeggio.webp",
    "w": 1144,
    "h": 1601,
    "bordi": [
      63,
      60,
      1090,
      1524
    ]
  },
  {
    "id": 18,
    "titolo": "Il sole sui campi",
    "alt": "Il sole basso illumina un prato e una fila di alberi sotto ampie nuvole rosa e azzurre.",
    "categoria": "Paesaggi",
    "file": "il-sole-sui-campi.webp",
    "w": 2048,
    "h": 1289,
    "bordi": [
      87,
      51,
      1979,
      1204
    ]
  },
  {
    "id": 24,
    "titolo": "L’acquedotto",
    "alt": "Le arcate di un acquedotto si allontanano all’orizzonte accanto a un grande pino, in toni seppia.",
    "categoria": "Borghi e città",
    "file": "l-acquedotto.webp",
    "w": 2006,
    "h": 1549,
    "bordi": [
      88,
      163,
      1880,
      1441
    ]
  },
  {
    "id": 25,
    "titolo": "La scala di pietra",
    "alt": "Una lama d’ombra attraversa la scala esterna che conduce a un portone ad arco su una facciata ocra.",
    "categoria": "Borghi e città",
    "file": "la-scala-di-pietra.webp",
    "w": 1448,
    "h": 2048,
    "bordi": [
      73,
      108,
      1343,
      1988
    ]
  },
  {
    "id": 2,
    "titolo": "La casa nel bosco",
    "alt": "Una casa verde con il tetto spiovente si affaccia su un prato tra alberi dai rami spogli.",
    "categoria": "Paesaggi",
    "file": "la-casa-nel-bosco.webp",
    "w": 1600,
    "h": 1200,
    "bordi": [
      108,
      109,
      1554,
      1046
    ]
  },
  {
    "id": 7,
    "titolo": "La ragnatela",
    "alt": "Una ragnatela bianca si tende tra steli sottili e fiori viola e arancioni.",
    "categoria": "Studi",
    "file": "la-ragnatela.webp",
    "w": 1500,
    "h": 2048,
    "bordi": [
      73,
      107,
      1413,
      1953
    ]
  },
  {
    "id": 22,
    "titolo": "Autunno in montagna",
    "alt": "Due baite di pietra sorgono ai piedi di un pendio con alberi arancioni e cime grigioazzurre.",
    "categoria": "Paesaggi",
    "file": "autunno-in-montagna.webp",
    "w": 1102,
    "h": 1599,
    "bordi": [
      6,
      33,
      1091,
      1590
    ]
  },
  {
    "id": 12,
    "titolo": "La casa sul mare",
    "alt": "Un sentiero tra cespugli color lavanda porta a una casa bianca dalle finestre blu, con il mare alle spalle.",
    "categoria": "Paesaggi",
    "file": "la-casa-sul-mare.webp",
    "w": 1425,
    "h": 1899,
    "bordi": [
      124,
      105,
      1314,
      1795
    ]
  },
  {
    "id": 15,
    "titolo": "Natività",
    "alt": "Maria e Giuseppe si chinano sul Bambino, dipinti in toni ocra e grigio sotto una scritta di auguri natalizi.",
    "categoria": "Studi",
    "file": "nativita.webp",
    "w": 1162,
    "h": 1743,
    "bordi": [
      21,
      31,
      1146,
      1726
    ]
  }
];
