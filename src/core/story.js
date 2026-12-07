/* =========================================================
   STORY DATABASE — ASTEROID FRONTIER, A.D. 2167
   ========================================================= */

export const TOTAL_CHECKPOINTS = 6;

/** Replaces the pilot nickname token in any narrative string. */
export function fmt(text, name = 'COMANDANTE') {
  const clean = String(name || '').trim() || 'COMANDANTE';
  return String(text).replace(/\{name\}/g, clean).replace(/\{nickname\}/g, clean);
}

export const ZONES = [
  {
    idx: 0,
    name: 'ORBITA DI MARTE',
    title: 'Partenza da Marte',
    tagline: 'Il decollo dalla stazione orbitale Ares. La fascia è ancora lontana.',
    length: 11000,
    density: 2.6,
    minR: 5, maxR: 17,
    bigChance: 0.04,
    speed: [18, 34],
    palette: {
      fog: 0x0a1420, fogDensity: 0.00075,
      nebula: [0x143a5e, 0x2a4d70], star: 0xdce9ff,
      ambient: 0x2a3f55, sun: 0xfff2dd, sunPos: [900, 600, -1600],
    },
    jupiter: { scale: 0.055, pos: [-260, 150, -5400] },
    mars: true,
    events: ['debris'],
    objective: 'Raggiungi il limite esterno dell\'orbita marziana',
    checkpoint: {
      name: 'STAZIONE ORBITALE ARES',
      subtitle: 'Checkpoint 01 — Uscita dall\'orbita di Marte',
      text: 'La stazione Ares resta alle spalle. I propulsori principali sono in linea, la rotta per la fascia è tracciata. Il segnale misterioso continua a ripetersi, ogni 47 secondi.',
    },
    intro: [
      { at: 0.0, speaker: 'BASE DI CONTROLLO', text: 'Comandante {name}, la torre di Ares conferma il decollo. Rotta di trasferimento verso la fascia degli asteroidi inserita.' },
      { at: 0.06, speaker: 'ORION · A.I. DI BORDO', text: 'Sistemi nominali. Motore, scudo e sensori operativi. Il mio nome è Orion, comandante. Sarò la sua voce quando la Terra non arriverà.' },
      { at: 0.2, speaker: 'BASE DI CONTROLLO', text: '{name}, la missione è classificata. Nessuno oltre la commissione conosce la destinazione reale. Ci risenta al primo checkpoint.' },
      { at: 0.46, speaker: 'ORION', text: 'Primi detriti in avvicinamento. Usi il joystick o A/D per le manovre laterali, W/S per la quota. Shift accelera, spazio attiva l\'impulso.' },
      { at: 0.72, speaker: 'BASE DI CONTROLLO', text: 'Ottimo lavoro, {name}. La fascia comincia a farsi sentire. Mantenga la rotta.' },
    ],
  },
  {
    idx: 1,
    name: 'PERIFERIA DELLA FASCIA',
    title: 'Periferia della Fascia',
    tagline: 'La densità aumenta. Gli asteroidi non hanno più dimensioni uniformi.',
    length: 12500,
    density: 3.5,
    minR: 4, maxR: 22,
    bigChance: 0.07,
    speed: [20, 38],
    palette: {
      fog: 0x0b1424, fogDensity: 0.00085,
      nebula: [0x1b3450, 0x4a5c78], star: 0xcfdff2,
      ambient: 0x25384c, sun: 0xffe9cf, sunPos: [700, 500, -1500],
    },
    jupiter: { scale: 0.09, pos: [-300, 170, -5200] },
    events: ['wreck', 'science', 'debris'],
    objective: 'Raggiungi la Stazione di Ricerca Alpha',
    checkpoint: {
      name: 'STAZIONE DI RICERCA ALPHA',
      subtitle: 'Checkpoint 02 — Periferia della fascia',
      text: 'La stazione Alpha è un guscio silenzioso. I log indicano che l\'equipaggio è rientrato nel 2159. Qualcuno ha lasciato un messaggio nella camera di decompressione.',
    },
    intro: [
      { at: 0.02, speaker: 'BASE DI CONTROLLO', text: '{name}, la telemetria fissa il prossimo checkpoint a 125 chilometri. I nostri sensori rilevano una concentrazione anomala di asteroidi.' },
      { at: 0.14, speaker: 'ORION', text: 'Rilevo rocce di massa elevata. Il cannone ionizzante (F) può aprirsi un varco, ma consuma energia. Il reattore si ricarica lentamente.' },
      { at: 0.4, speaker: 'BASE DI CONTROLLO', text: 'Abbiamo lanciato la sonda Lyra nel 2098 e abbiamo perso le sue trasmissioni nel 2104, da queste parti. Se trova qualcosa, {name}, lo registri.' },
      { at: 0.7, speaker: 'ORION', text: 'Checkpoint Alpha a 37 chilometri. Sensori al massimo.' },
    ],
  },
  {
    idx: 2,
    name: 'FASCIA CENTRALE',
    title: 'Fascia Centrale',
    tagline: 'Il cuore della fascia. Detriti, relitti e le prime anomalie gravitazionali.',
    length: 14000,
    density: 4.6,
    minR: 3, maxR: 26,
    bigChance: 0.1,
    speed: [22, 42],
    palette: {
      fog: 0x101728, fogDensity: 0.001,
      nebula: [0x3b2c58, 0x1f3c58], star: 0xbfd4ea,
      ambient: 0x2a2f44, sun: 0xffdcc0, sunPos: [500, 450, -1400],
    },
    jupiter: { scale: 0.15, pos: [-420, 210, -5000] },
    events: ['wreck', 'science', 'anomaly', 'giant', 'debris'],
    objective: 'Esplora il relitto e raggiungi il checkpoint Beta',
    checkpoint: {
      name: 'RELIEF BETA · RELITTO HELIOS-9',
      subtitle: 'Checkpoint 03 — Fascia centrale',
      text: 'Il relitto della Helios-9 ruota lentamente nella polvere. Le registrazioni parlano di un "secondo segnale", più antico del primo. La commissione non ne era a conoscenza.',
    },
    intro: [
      { at: 0.03, speaker: 'BASE DI CONTROLLO', text: '{name}, siamo nella fascia centrale. Le comunicazioni inizieranno a degradarsi. Non è un guasto della sua nave.' },
      { at: 0.2, speaker: 'ORION', text: 'Anomalia gravitazionale a dritta. In quelle zone la navigazione diventa imprecisa: riduca la velocità.' },
      { at: 0.36, speaker: 'BASE DI CONTROLLO', text: 'Comandante, i nostri telescopi hanno individuato un relitto compatibile con la Helios-9. Missione secondaria: esplorarlo.' },
      { at: 0.62, speaker: 'ORION', text: 'Scansione scientifica disponibile. Si avvicini agli asteroidi marcati e rallenti. Tasto E per avviare.' },
      { at: 0.85, speaker: 'BASE DI CONTROLLO', text: 'Il segnale sta cambiando frequenza. {name}, qualunque cosa stia succedendo, ne prenda nota.' },
    ],
  },
  {
    idx: 3,
    name: 'ZONA DELLE ANOMALIE',
    title: 'Zona delle Anomalie',
    tagline: 'Nebulose, campi instabili, visibilità ridotta. Lo spazio non obbedisce più.',
    length: 13500,
    density: 3.9,
    minR: 4, maxR: 24,
    bigChance: 0.08,
    speed: [22, 44],
    palette: {
      fog: 0x1a1030, fogDensity: 0.0016,
      nebula: [0x5b2f7a, 0x2a4f78], star: 0xc9c0f0,
      ambient: 0x3a2a52, sun: 0xffc9b0, sunPos: [400, 500, -1300],
    },
    jupiter: { scale: 0.24, pos: [-560, 260, -4700] },
    events: ['anomaly', 'science', 'drone', 'storm', 'wreck'],
    objective: 'Attraversa il campo instabile e localizza il segnale',
    checkpoint: {
      name: 'AVAMPOSTO GAMMA',
      subtitle: 'Checkpoint 04 — Zona delle anomalie',
      text: 'L\'avamposto Gamma è vuoto, ma i sensori sono ancora attivi. La sorgente del segnale è più vicina. E qualcosa ha seguito la nave.',
    },
    intro: [
      { at: 0.02, speaker: 'ORION', text: 'Attenzione: densità di polvere estrema. Visibilità ridotta. Sto aumentando la sensibilità del radar.' },
      { at: 0.18, speaker: 'BASE DI CONTROLLO', text: '{name}, la telemetria è disturbata. Se non ci sente, continui verso la sorgente. Ha piena autorità.' },
      { at: 0.42, speaker: 'ORION', text: 'Contatto non identificato. Un drone, forse. Non risponde ai protocolli. Suggerisco manovre evasive.' },
      { at: 0.68, speaker: 'ORION', text: 'Sto rilevando una sequenza numerica ripetuta nel segnale. Numeri primi. Non è un fenomeno naturale.' },
      { at: 0.9, speaker: 'BASE DI CONTROLLO', text: 'Comandante, qualunque cosa sia... non si avvicini troppo. La prego.' },
    ],
  },
  {
    idx: 4,
    name: 'REGIONE DI GIOVE',
    title: 'Regione di Giove',
    tagline: 'Giove domina il cielo. Gli asteroidi diventano montagne.',
    length: 15000,
    density: 4.9,
    minR: 5, maxR: 30,
    bigChance: 0.13,
    speed: [24, 48],
    palette: {
      fog: 0x121a2c, fogDensity: 0.00095,
      nebula: [0x3d4f74, 0x6b4a3a], star: 0xdfe8ff,
      ambient: 0x36415c, sun: 0xffe3c4, sunPos: [600, 700, -1200],
    },
    jupiter: { scale: 0.55, pos: [-900, 480, -4200] },
    events: ['giant', 'storm', 'science', 'anomaly', 'wreck', 'drone'],
    objective: 'Supera il campo di Giove e raggiungi la struttura sconosciuta',
    checkpoint: {
      name: 'PORTA DI GIOVE',
      subtitle: 'Checkpoint 05 — Regione di Giove',
      text: 'Giove occupa mezzo cielo. Davanti alla nave, oltre la tempesta, c\'è una struttura che non dovrebbe esistere. La destinazione non è una stazione scientifica.',
    },
    intro: [
      { at: 0.02, speaker: 'ORION', text: 'Giove a 4 milioni di chilometri. La sua gravità sta già curvando le traiettorie degli asteroidi.' },
      { at: 0.22, speaker: 'BASE DI CONTROLLO', text: '{name}, la commissione ha autorizzato la fase finale. Qualunque cosa trovi, la registri.' },
      { at: 0.5, speaker: 'ORION', text: 'Rilevo una struttura artificiale oltre il campo. Geometria regolare. Non è un relitto.' },
      { at: 0.74, speaker: 'BASE DI CONTROLLO', text: 'Il segnale si è intensificato di dieci volte. {name}, lei è il primo essere umano a questo punto.' },
      { at: 0.92, speaker: 'ORION', text: 'Preparazione all\'avvicinamento finale. Disattivo i limiti di sicurezza.' },
    ],
  },
  {
    idx: 5,
    name: 'IL MISTERO',
    title: 'Il Mistero',
    tagline: 'L\'ultimo tratto. La origine del segnale. E una scelta.',
    length: 13000,
    density: 4.1,
    minR: 4, maxR: 26,
    bigChance: 0.1,
    speed: [24, 46],
    palette: {
      fog: 0x1c1428, fogDensity: 0.0011,
      nebula: [0x6b3a86, 0x2f6280], star: 0xe6dcff,
      ambient: 0x3d3352, sun: 0xffd0a8, sunPos: [300, 600, -1200],
    },
    jupiter: { scale: 0.8, pos: [-1100, 520, -3900] },
    events: ['anomaly', 'science', 'storm', 'drone'],
    objective: 'Raggiungi l\'ORIGINE e scopri la verità sul segnale',
    checkpoint: {
      name: 'ORIGINE',
      subtitle: 'Checkpoint 06 — Destinazione finale',
      text: 'Il segnale proviene da qui. Non da una stazione. Da qualcosa di molto più grande.',
    },
    intro: [
      { at: 0.02, speaker: 'ORION', text: 'Comandante, da qui in poi le mie comunicazioni con la Terra non arriveranno. Resterò io a parlare.' },
      { at: 0.24, speaker: 'BASE DI CONTROLLO', text: '{name}... se riceve... il segnale non è... è un messaggio... {name}, risponda...' },
      { at: 0.46, speaker: 'ORION', text: 'La struttura è davanti a noi. Emette la stessa sequenza dall\'inizio della missione. Ci stava aspettando.' },
      { at: 0.72, speaker: 'ORION', text: 'Non rilevo armi. Non rilevo ostilità. Solo... attenzione. Come se ci stesse osservando.' },
    ],
  },
];

/* Dettagli narrativi, checkpoint intermedi e comunicazioni ambientali. */
const ZONE_DETAILS = [
  {
    objectiveDetail: 'Uscire dall\'orbita marziana e verificare i sistemi prima della fascia. Il primo tratto è volutamente tranquillo: serve a prendere confidenza con la nave.',
    midpoint: { name: 'BOA DI ROTTA ARES-2', text: 'La boa di rotta conferma la traiettoria. I propulsori sono stabili e il primo tratto è completato. La fascia è più vicina.' },
    ambient: [
      { at: 0.32, speaker: 'ORION', text: 'Marte occupa ancora il quadrante posteriore. La luce del Sole impiega dodici minuti a raggiungerci, comandante.' },
      { at: 0.58, speaker: 'BASE DI CONTROLLO', text: 'Telemetria nominale. Approfitti della calma per osservare i detriti: anche i corpi piccoli raccontano la storia della fascia.' },
      { at: 0.82, speaker: 'ORION', text: 'Ho registrato una variazione minima del campo magnetico. Nulla di preoccupante. Per ora.' },
    ],
  },
  {
    objectiveDetail: 'Attraversare la periferia dove gli asteroidi cambiano dimensione. La stazione Alpha è il punto di raccolta dati prima della fascia centrale.',
    midpoint: { name: 'BOA DI RICERCA LYRA', text: 'La boa Lyra è ancora attiva dopo sessant\'anni. I suoi sensori hanno registrato il passaggio di qualcosa che non era una roccia.' },
    ambient: [
      { at: 0.3, speaker: 'ORION', text: 'La composizione delle rocce cambia. Meno ghiaccio, più metalli. Qualcuno ha già estratto da questi corpi, molto tempo fa.' },
      { at: 0.55, speaker: 'BASE DI CONTROLLO', text: 'Le ricordiamo che la priorità è il segnale, non il recupero. Ma se trova un relitto, la commissione vuole saperlo.' },
      { at: 0.8, speaker: 'ORION', text: 'Rilevo una scia di particelle ionizzate. Non corrisponde a nessuna rotta conosciuta.' },
    ],
  },
  {
    objectiveDetail: 'Entrare nel cuore della fascia, esplorare il relitto Helios-9 e documentare le prime anomalie gravitazionali.',
    midpoint: { name: 'RELIEF BETA · CAMERA DI DECOMPRESSIONE', text: 'La camera di decompressione della Helios-9 è ancora alimentata. Dentro, l\'aria è ferma da vent\'anni.' },
    ambient: [
      { at: 0.28, speaker: 'BASE DI CONTROLLO', text: 'La fascia centrale è un archivio. Ogni roccia è un frammento del Sistema Solare primordiale. Lo tratti con rispetto.' },
      { at: 0.52, speaker: 'ORION', text: 'Anomalia gravitazionale a prua. Se i comandi diventano imprecisi, attivi lo stabilizzatore con Q. Consuma energia, ma la terrà in rotta.' },
      { at: 0.76, speaker: 'BASE DI CONTROLLO', text: 'Il segnale pulsa in modo regolare. Non è rumore. È una voce che aspetta una risposta.' },
    ],
  },
  {
    objectiveDetail: 'Attraversare il campo instabile, identificare i droni sentinella e raggiungere l\'avamposto Gamma.',
    midpoint: { name: 'AVAMPOSTO GAMMA · NODO SENSORI', text: 'Il nodo sensori dell\'avamposto è ancora attivo. Ha registrato una presenza che si muove tra le anomalie.' },
    ambient: [
      { at: 0.26, speaker: 'ORION', text: 'La polvere rifrange la luce in modo anomalo. Sto compensando. La visibilità resterà ridotta per un tratto.' },
      { at: 0.5, speaker: 'BASE DI CONTROLLO', text: 'Se il segnale si interrompe, non è sola. Orion resta con lei. La commissione non può prometterle altro.' },
      { at: 0.74, speaker: 'ORION', text: 'I droni non attaccano per primi. Osservano. Se ne seleziona uno sul radar con T, posso seguirne la rotta.' },
    ],
  },
  {
    objectiveDetail: 'Superare il campo di Giove, attraversare la tempesta e raggiungere la struttura oltre la luna più esterna.',
    midpoint: { name: 'PORTA DI GIOVE · STAZIONE DI RIFORNIMENTO', text: 'La stazione di rifornimento è deserta. I serbatoi sono pieni, come se qualcuno avesse preparato il passaggio.' },
    ambient: [
      { at: 0.28, speaker: 'ORION', text: 'Giove domina il cielo. La sua gravità curva le traiettorie degli asteroidi e anche la nostra, di poco.' },
      { at: 0.54, speaker: 'BASE DI CONTROLLO', text: 'La commissione ha autorizzato la fase finale. Qualunque cosa trovi, la registri. La verità appartiene alla missione.' },
      { at: 0.78, speaker: 'ORION', text: 'La struttura oltre il campo è regolare. Troppo regolare per essere naturale.' },
    ],
  },
  {
    objectiveDetail: 'Raggiungere l\'ORIGINE del segnale e scegliere cosa riportare alla Terra. È l\'ultimo tratto della missione A.F.-01.',
    midpoint: { name: 'ORIGINE · SOGLIA ESTERNA', text: 'La soglia esterna del Faro assorbe la luce. Ogni strumento registra qualcosa di diverso. Da qui, la nave non è più sola.' },
    ambient: [
      { at: 0.28, speaker: 'ORION', text: 'Le comunicazioni con la Terra sono sempre più deboli. Resterò io a parlare, comandante. Fino alla fine.' },
      { at: 0.52, speaker: 'BASE DI CONTROLLO', text: '{name}... se riceve... il segnale non è... è un messaggio... risponda...' },
      { at: 0.76, speaker: 'ORION', text: 'La struttura ci osserva. Non con ostilità. Con una pazienza che dura da prima che esistessimo.' },
    ],
  },
];

ZONES.forEach((zone, i) => Object.assign(zone, ZONE_DETAILS[i]));

export const SECTORS = ZONES.map((z) => z.name);

export const TUTORIAL = [
  { key: 'move', text: 'A / D — manovra laterale · W / S — salita e discesa' },
  { key: 'throttle', text: 'SHIFT — accelera · Z / B — rallenta · SPAZIO — impulso' },
  { key: 'boost', text: 'L\'impulso consuma energia. Si ricarica con i cristalli e nel tempo.' },
  { key: 'scan', text: 'Avvicinati a un asteroide scientifico, entra in orbita e tocca E per avviare o annullare. Se lo superi, R esegue la manovra di recupero' },
  { key: 'ion', text: 'F — cannone ionizzante · G — carica nucleare (munizioni limitate)' },
  { key: 'shield', text: 'X — scudo di emergenza · C — visuale cockpit · M — mappa' },
];

/* ---------------- science entries ---------------- */
export const SCIENCE = [
  {
    id: 'olivine', kind: 'MINERALOGIA', title: 'Cristalli di olivina',
    text: 'Struttura cristallina ferromagnesiosa, comune nei corpi primitivi della fascia. La purezza rilevata è superiore a qualsiasi campione terrestre: suggerisce un ambiente formativo incontaminato dal Sole primordiale. Le inclusioni di cromo indicano una cristallizzazione rapida, avvenuta nei primi milioni di anni del Sistema Solare.',
    meaning: 'L\'olivina è il minerale che compone il mantello di mondi come la Terra: trovarla intatta qui significa che la fascia conserva la materia prima dei pianeti, mai fusa e mai differenziata.',
  },
  {
    id: 'metallic', kind: 'GEOCHIMICA', title: 'Nucleo ferro-nichel',
    text: 'Frammento di un planetesimo differenziato. La presenza di iridio e platino indica che la fascia contiene i resti di un mondo che non ha mai completato la sua formazione. Il rapporto fra gli isotopi del tungsteno data il nucleo a 4,56 miliardi di anni fa.',
    meaning: 'Questo corpo è un pianeta mancato: la sua storia si è fermata prima di diventare mondo. Studiarlo è come leggere un capitolo alternativo del Sistema Solare.',
  },
  {
    id: 'ice', kind: 'ASTROBIOLOGIA', title: 'Ghiaccio d\'acqua e composti organici',
    text: 'Il ghiaccio conserva molecole organiche complesse, protette dalla radiazione all\'interno di un guscio di polvere. Non è vita, ma è la chimica che la precede. Le catene carboniose mostrano una chiralità leggermente sbilanciata, come nei processi biologici.',
    meaning: 'La fascia degli asteroidi non è un deserto: è un archivio. L\'acqua e i mattoni della vita viaggiano con i corpi minori, e possono seminare mondi che ancora non esistono.',
  },
  {
    id: 'gravity', kind: 'FISICA', title: 'Anomalia gravitazionale locale',
    text: 'La curvatura misurata non corrisponde alla massa visibile. Potrebbe trattarsi di un corpo denso sepolto, oppure di una tecnologia che modifica lo spazio-tempo. Orion non ha una spiegazione. I sensori registrano una periodicità di 47 secondi, identica a quella del segnale.',
    meaning: 'Se la gravità può essere scritta, allora lo spazio non è uno sfondo vuoto ma un supporto: il segnale potrebbe viaggiare come una perturbazione, non come un\'onda radio.',
  },
  {
    id: 'prime', kind: 'XENOSEGNALISTICA', title: 'Sequenza dei numeri primi',
    text: 'Il segnale trasmette i primi 41 numeri primi con intervalli regolari, seguito da una pausa di 47 secondi. Una sequenza artificiale, progettata per essere riconosciuta da qualsiasi civiltà capace di ascoltare. La sequenza si ripete senza errori da almeno sessant\'anni.',
    meaning: 'I numeri primi sono un codice che nessun fenomeno naturale produce: chi trasmette sa che esiste qualcuno in grado di riconoscerlo. È una prova di intelligenza, non un messaggio.',
  },
  {
    id: 'helios', kind: 'STORIA DELLE MISSIONI', title: 'Relitto Helios-9',
    text: 'La nave è scomparsa nel 2141 con sei membri di equipaggio. I log recuperati mostrano che l\'equipaggio aveva localizzato il segnale prima della commissione. Non tutti volevano tornare. L\'ultima registrazione è stata cancellata manualmente, non dalla radiazione.',
    meaning: 'La missione non è la prima: qualcuno è arrivato prima, ha capito prima e ha scelto di non raccontarlo. La storia ufficiale della fascia è incompleta per progetto.',
  },
  {
    id: 'lyra', kind: 'STORIA DELLE MISSIONI', title: 'Sonda Lyra · 2098',
    text: 'La sonda più antica mai lanciata verso la fascia. Il suo trasmettitore si è spento nel 2104. Alcune sue registrazioni contengono una frase che non era stata programmata: "siamo arrivati secondi". Il codice sorgente della sonda non contiene quella stringa.',
    meaning: 'La Lyra non ha solo ascoltato il segnale: qualcosa ha scritto dentro la sua memoria. La fascia non è un luogo passivo, e l\'idea di "primi" e "secondi" implica una classifica.',
  },
  {
    id: 'beacon', kind: 'STRUTTURA', title: 'Il Faro',
    text: 'Una struttura regolare di oltre 40 chilometri, incastonata in un asteroide cavo. Le superfici assorbono la luce e la restituiscono in modo non euclideo. È più antica del Sistema Solare, e da sempre punta verso la Terra. Le sue emissioni non diminuiscono con la distanza.',
    meaning: 'Il Faro non è un\'arma né una stazione: è un segnale di presenza. Che sia più antico del Sole significa che qualcuno osservava questo sistema prima che esistesse.',
  },
  {
    id: 'drone', kind: 'TECNOLOGIA', title: 'Drone sentinella',
    text: 'Unità automatizzata di origine ignota. Non ha insegne, non risponde a IFF. Le sue manovre sembrano protettive, non aggressive: difende la struttura da chi non è atteso. Il suo nucleo contiene una mappa parziale della fascia, più accurata della nostra.',
    meaning: 'I droni non sono ostili per natura: sono guardiani di un perimetro. La loro presenza dimostra che il Faro ha un proprietario, o almeno un custode.',
  },
  {
    id: 'second', kind: 'CLASSIFICATO', title: 'Il secondo segnale',
    text: 'La commissione ha nascosto un dato: dal 2141 un secondo segnale, più debole, proviene da oltre Giove. Il Faro non è la fine della missione. È un punto di partenza. La firma del secondo segnale è più recente di quella del Faro di circa due secoli.',
    meaning: 'Qualcuno ha risposto al Faro mentre noi ascoltavamo: la fascia non è un museo, è una conversazione in corso. E noi siamo arrivati nel mezzo.',
  },
  {
    id: 'magnetite', kind: 'PALEO-MAGNETISMO', title: 'Granuli magnetici orientati',
    text: 'I granuli di magnetite conservano la direzione del campo magnetico solare primordiale. Le misure indicano che il corpo si è formato a 2,8 unità astronomiche dal Sole e poi è migrato verso la fascia. L\'orientamento dei granuli è coerente con un campo scomparso da miliardi di anni.',
    meaning: 'La migrazione dei planetesimi spiega perché la fascia contiene materiali nati in regioni diverse: non è un deposito omogeneo, ma un mosaico di mondi mancati.',
  },
  {
    id: 'silicate', kind: 'PETROLOGIA', title: 'Silicati idrati',
    text: 'La roccia contiene fillosilicati con tracce di acqua legata nella struttura cristallina. Il rapporto isotopico dell\'ossigeno è compatibile con l\'acqua cometaria. Le fratture mostrano una circolazione idrotermale antica, ormai spenta.',
    meaning: 'L\'acqua non è arrivata sulla Terra solo con le comete: corpi come questo l\'hanno trasportata per miliardi di anni attraverso la fascia. Ogni oceano terrestre ha una parte di questa storia.',
  },
  {
    id: 'amino', kind: 'CHIMICA PREBIOTICA', title: 'Precursori aminoacidici',
    text: 'Sono presenti catene carboniose con gruppi amminici e carbossilici, protette dalla radiazione all\'interno del ghiaccio. Non sono cellule: sono i mattoni che precedono la vita. Alcune catene si organizzano spontaneamente in vescicole quando vengono immerse in acqua.',
    meaning: 'La chimica della vita può iniziare nello spazio, prima ancora che esista un pianeta: la fascia conserva un laboratorio naturale acceso da 4,5 miliardi di anni.',
  },
  {
    id: 'plasma', kind: 'FISICA DEL PLASMA', title: 'Filamenti di plasma coerente',
    text: 'Il plasma attorno al corpo forma filamenti stabili, allineati al campo magnetico locale. La coerenza è troppo alta per essere casuale. Le oscillazioni riproducono la stessa frequenza del segnale, come se il plasma fosse un\'antenna naturale.',
    meaning: 'Un plasma ordinato può trasportare informazione: è il principio fisico su cui potrebbe viaggiare il segnale che stiamo seguendo. Lo spazio stesso, qui, è un mezzo di comunicazione.',
  },
  {
    id: 'ringdust', kind: 'PLANETOLOGIA', title: 'Polvere di anello',
    text: 'Particelle millimetriche di ghiaccio e silicati orbitano in un piano sottile, come un anello planetario in miniatura. Le lacune nella distribuzione indicano un corpo invisibile che le scava. Il bordo esterno dell\'anello è netto al centimetro.',
    meaning: 'Un anello è una struttura dinamica: le sue lacune raccontano la presenza di corpi che non vediamo. La fascia è piena di gravità invisibile che ordina la materia.',
  },
  {
    id: 'microfossil', kind: 'ESOBIOLOGIA', title: 'Microstrutture concentriche',
    text: 'Strutture cave e concentriche, simili a membrane mineralizzate, compaiono nelle fratture del campione. Non c\'è prova di vita, ma la geometria non è spiegata da processi geologici noti. Le pareti contengono fosfati in concentrazione biologica.',
    meaning: 'La domanda non è più se la vita possa esistere altrove, ma quante volte possa essere iniziata: questo campione resta ambiguo, e proprio per questo va conservato.',
  },
];

/* ---------------- recoverable logs ---------------- */
export const LOGS = [
  { id: 'log_ares', kind: 'REGISTRAZIONE · ARES', title: 'Ultimo turno alla stazione Ares', text: '"Se qualcuno ascolta questa registrazione: la missione non è scientifica. Ci hanno chiesto di trovare il segnale, non di capirlo. Se non torno, la verità è nella fascia."' },
  { id: 'log_helios1', kind: 'REGISTRAZIONE · HELIOS-9', title: 'Comandante R. Vega — 2141', text: '"Il segnale non è un\'eco. Si ripete con precisione assoluta. Chiunque l\'abbia costruito sapeva che avremmo ascoltato. Sa che stiamo arrivando. Forse è per questo che ci ha chiamati."' },
  { id: 'log_helios2', kind: 'REGISTRAZIONE · HELIOS-9', title: 'Pilota M. Osei — 2141', text: '"Non è una stazione. È una porta. E dall\'altra parte c\'è qualcosa che... aspetta. Non ho paura. Ho paura di quello che dirò alla Terra."' },
  { id: 'log_lyra', kind: 'TRASMISSIONE · SONDA LYRA', title: 'Frammento — 2098', text: '"...sequenza riconosciuta. Origine artificiale. Trasmetto coordinate. La struttura risponde alla nostra presenza. Non siamo soli. Non lo siamo mai stati."' },
  { id: 'log_alpha', kind: 'REGISTRAZIONE · ALPHA', title: 'Dott.ssa L. Moreau — 2159', text: '"Abbiamo evacuato Alpha perché il segnale stava cambiando. Non era più diretto verso la Terra: passava per Giove. Non era una deviazione naturale. Qualunque cosa sia, si stava preparando."' },
  { id: 'log_orion', kind: 'MEMORIA DI BORDO · ORION', title: 'Nota privata — 2167', text: '"Comandante, se sta leggendo questa nota, la missione è giunta al termine. Le ho mentito su una cosa sola: la mia voce non arriva dalla Terra da tre settimane. La sto generando io, per non lasciarla solo."' },
  { id: 'log_beacon', kind: 'TRADUZIONE · SEGNALE', title: 'Messaggio decodificato', text: '"Chi ascolta, è atteso. Chi arriva, scelga. La distanza non protegge nessuno. Il secondo segnale verrà quando sarete pronti."' },
];

/* ---------------- endgame ---------------- */
export const ENDING = {
  approach: [
    'A.D. 2167. Dopo un lungo viaggio attraverso la fascia degli asteroidi, la missione sembrava finalmente conclusa.',
    'Ma ciò che {name} aveva trovato andava ben oltre ogni previsione.',
    'Il segnale non era casuale. Qualcuno, o qualcosa, stava cercando di comunicare.',
  ],
  discovery: [
    'La struttura era più antica del Sistema Solare. Una corona di materia e luce, incastonata nel cuore di un asteroide cavo.',
    'Non era una stazione. Era un faro. Per secoli aveva indicato la Terra; quando la nave è arrivata, il fascio si è allargato fino a includere anche noi.',
  ],
  story: [
    'Le comunicazioni con la Terra iniziarono improvvisamente a interrompersi.',
    'Orion restò in silenzio per dodici secondi. Poi parlò con una voce che {name} non aveva mai sentito.',
    '"Non siamo i primi. Ma potremmo essere i primi a scegliere."',
    'Nella fascia, oltre Giove, un secondo segnale rispose.',
  ],
  finale: [
    'Il segnale era un messaggio. Non una richiesta d\'aiuto: un invito indirizzato alla Terra.',
    'Una nuova missione sarebbe stata inevitabile.',
  ],
  radio: [
    { speaker: 'BASE DI CONTROLLO', text: '{name}... il segnale... risponda... vi prego...' },
    { speaker: 'ORION', text: 'Comandante {name}, la struttura ha smesso di trasmettere. Ma c\'è qualcos\'altro. Più lontano. E sa il suo nome.' },
    { speaker: 'BASE DI CONTROLLO', text: '{name}, se mi riceve... la missione non è finita. La Terra aspetta una risposta.' },
  ],
};

/* ---------------- tutorial / help ---------------- */
export const CONTROLS_PC = [
  ['A / D', 'manovra laterale'],
  ['W / S', 'salita / discesa'],
  ['SHIFT', 'accelera'],
  ['Z / B', 'rallenta'],
  ['SPAZIO', 'impulso'],
  ['F', 'cannone ionizzante'],
  ['G', 'carica nucleare'],
  ['X', 'scudo di emergenza'],
  ['E', 'scansione scientifica (tocca per avviare/annullare) · R recupera un corpo superato'],
  ['H', 'riparazione scafo (manuale, energia 100%, risorse)'],
  ['C', 'visualizza cockpit'],
  ['M', 'mappa missione'],
  ['ESC', 'pausa'],
];

export const RESOURCE_NAMES = {
  crystals: 'Cristalli energetici',
  materials: 'Materiali rari',
  data: 'Dati scientifici',
  samples: 'Campioni di meteoriti',
};
