/* =========================================================
   NARRATIVE SYSTEM — Orion, briefing, archivio, memoria
   ---------------------------------------------------------
   Il livello narrativo riusa i sistemi esistenti:
   - gameState per salvataggi, scoperte, registrazioni, statistiche
   - i sei settori di story.js come capitoli della campagna
   - le sette registrazioni esistenti (LOGS) come archivio di bordo
   - il centro di comando come schermata interattiva (non 3D)
   Le battute sono predefinite e ramificate: non esiste un modello
   linguistico conversazionale.
   ========================================================= */
import { ZONES, SCIENCE, LOGS } from './story.js';

export const BRIEFING_SECTIONS = [
  'SALUTO', 'RIEPILOGO', 'SCOPERTE', 'ANOMALIE',
  'STORIA', 'SETTORE SUCCESSIVO', 'AVVERTIMENTO', 'CONCLUSIONE',
];

export const ORION_MOODS = {
  1: 'professionale',
  2: 'professionale',
  3: 'incerto',
  4: 'incerto',
  5: 'enigmatico',
  6: 'enigmatico',
};

export function orionMood(chapter) {
  return ORION_MOODS[Math.max(1, Math.min(6, chapter))] || 'professionale';
}

/** Capitolo narrativo derivato dai checkpoint completati. */
export function chapterForCheckpoint(checkpoint) {
  return Math.max(1, Math.min(6, (checkpoint || 0) + 1));
}

export function chapterForZone(zoneIdx) {
  return Math.max(1, Math.min(6, (zoneIdx || 0) + 1));
}

export const CHAPTER_TITLES = [
  'ORBITA DI MARTE',
  'PERIFERIA DELLA FASCIA',
  'FASCIA CENTRALE',
  'ZONA DELLE ANOMALIE',
  'REGIONE DI GIOVE',
  'IL FARO',
];

/* =========================================================
   DATI REALI DELLA PARTITA (mai valori casuali)
   ========================================================= */
export function narrativeSnapshot(state) {
  const data = state?.data || {};
  const n = data.narrative || {};
  const science = Array.isArray(data.science) ? data.science : [];
  const logs = Array.isArray(data.logs) ? data.logs : [];
  return {
    nickname: state?.nickname || 'COMANDANTE',
    checkpoint: data.checkpoint || 0,
    chapter: Math.max(1, Math.min(6, n.chapter || chapterForCheckpoint(data.checkpoint || 0))),
    zoneIdx: Math.min(ZONES.length - 1, data.zone || 0),
    science,
    logs,
    scienceCount: science.length,
    logsCount: logs.length,
    scans: data.stats?.scans || 0,
    avoided: data.stats?.avoided || 0,
    collisions: data.stats?.collisions || 0,
    time: data.stats?.time || 0,
    // La distanza è già in chilometri: la telemetria la incrementa a ogni
    // passo e i testi non devono più inventare valori fissi.
    distanceKm: Math.max(0, Math.round(data.stats?.distance || 0)),
    hull: data.hull ?? 100,
    anomalies: n.anomalies || 0,
    orbits: n.orbits || 0,
    drones: n.drones || 0,
    transmissions: (n.fragments || []).length,
    damage: n.damage || 0,
    events: n.eventsSeen || [],
    fragments: n.fragments || [],
    briefingsSeen: n.briefingsSeen || [],
    questionsAsked: n.questionsAsked || [],
  };
}

function scienceTitle(id) {
  return SCIENCE.find((s) => s.id === id)?.title || null;
}

function logTitle(id) {
  return LOGS.find((l) => l.id === id)?.title || null;
}

function quoteList(items) {
  const clean = items.filter(Boolean);
  if (!clean.length) return '';
  if (clean.length === 1) return `«${clean[0]}»`;
  return `«${clean[0]}» e «${clean[1]}»`;
}

/* =========================================================
   MEMORIA DINAMICA — righe scelte dai dati effettivi
   ========================================================= */
export function discoveryBeats(snap) {
  const beats = [];
  const n = snap.scienceCount;
  if (n >= 12) {
    beats.push('Comandante, ho analizzato i dati raccolti durante la sua esplorazione. La quantità di informazioni recuperate supera le nostre previsioni iniziali. Alcuni risultati meritano un approfondimento.');
  } else if (n >= 5) {
    beats.push('Comandante, ho analizzato i dati raccolti durante l\'esplorazione. Il quadro è ancora parziale, ma sufficiente per formulare le prime ipotesi. Alcuni risultati meritano un approfondimento.');
  } else if (n > 0) {
    beats.push('La nostra esplorazione è stata limitata. Nonostante ciò, siamo riusciti a recuperare informazioni sufficienti per proseguire. Rimangono diverse aree che non abbiamo ancora esaminato.');
  } else {
    beats.push('Non dispongo ancora di informazioni sufficienti per formulare una valutazione completa. I sensori non hanno registrato analisi scientifiche in questo settore.');
  }

  const latest = snap.science.slice(-2).map(scienceTitle);
  if (latest.length) {
    beats.push(`Le analisi di ${quoteList(latest)} sono archiviate. I campioni sono conservati nel terminale scientifico del centro di comando.`);
  }

  if (snap.logsCount > 0) {
    const lastLog = logTitle(snap.logs[snap.logs.length - 1]);
    beats.push(`Ho integrato la registrazione${lastLog ? ` ${quoteList([lastLog])}` : ' recuperata'} nei nostri archivi. Il contenuto presenta alcune incongruenze rispetto ai dati ufficiali. Suggerisco di conservarla e confrontarla con le prossime scoperte.`);
  }

  if (snap.hull < 65 || snap.damage > 60) {
    beats.push('Comandante, i sistemi della nave hanno registrato un livello di stress superiore alla media. Ho completato una nuova verifica strutturale. Le consiglio di prestare maggiore attenzione durante le prossime manovre.');
  }

  if (snap.anomalies > 0) {
    beats.push('La scansione dell\'anomalia ha prodotto un risultato insolito. Non riesco ancora a ricondurlo a un fenomeno naturale conosciuto. Ho conservato i dati per ulteriori verifiche.');
  }

  // Non tagliare a tre righe: con una scoperta e una registrazione il
  // commento sui danni o sulle anomalie finirebbe sempre fuori dal briefing.
  return beats.slice(0, 5);
}

/* =========================================================
   DIALOGHI DEI SEI BRIEFING
   Le sezioni rispettano l'ordine richiesto. Le battute sono
   adattate alla lore già presente nel gioco; dove il materiale
   originale non conferma un dato, il testo resta prudente.
   ========================================================= */
const BRIEFING_SCRIPTS = [
  /* CAPITOLO 1 — ORBITA DI MARTE */
  [
    { section: 'SALUTO', text: 'Bentornato, comandante {name}.' },
    { section: 'RIEPILOGO', text: 'La prima fase della missione è stata completata.' },
    { section: 'RIEPILOGO', text: 'I dati raccolti nell\'orbita di Marte sono stati archiviati correttamente. Le prime analisi confermano che la regione presenta caratteristiche compatibili con le nostre previsioni.' },
    { section: 'SCOPERTE', dynamic: true },
    { section: 'ANOMALIE', text: 'Tuttavia, durante l\'esplorazione abbiamo rilevato una trasmissione che non corrisponde ad alcun segnale conosciuto.' },
    { section: 'ANOMALIE', text: 'Il messaggio presenta una struttura insolita. Alcuni elementi sembrano seguire una sequenza matematica, mentre altri non sono ancora decifrabili.' },
    { section: 'ANOMALIE', text: 'Ho isolato una parte della trasmissione e l\'ho conservata nell\'archivio. Non possiamo ancora stabilirne l\'origine.' },
    { section: 'STORIA', text: 'È il primo elemento che non rientra nel piano di missione. La commissione non ha previsto nulla di simile.' },
    { section: 'SETTORE SUCCESSIVO', text: 'La prossima destinazione sarà la periferia della Fascia degli Asteroidi.' },
    { section: 'AVVERTIMENTO', text: 'Le condizioni di navigazione potrebbero diventare meno prevedibili. Consiglio di mantenere attivi i sistemi di scansione.' },
    { section: 'CONCLUSIONE', text: 'Comandante, la missione procede secondo i parametri previsti. Almeno per il momento.' },
  ],
  /* CAPITOLO 2 — PERIFERIA DELLA FASCIA */
  [
    { section: 'SALUTO', text: 'Comandante {name}, bentornato.' },
    { section: 'RIEPILOGO', text: 'La periferia della Fascia è stata esplorata. Durante questa fase abbiamo individuato tracce di attività precedente alla nostra missione.' },
    { section: 'SCOPERTE', dynamic: true },
    { section: 'ANOMALIE', text: 'Ho recuperato alcune informazioni relative alla sonda Lyra. I dati disponibili indicano che la sonda fu lanciata nel 2098 e che le sue trasmissioni risultano interrotte nel 2104. Non siamo ancora in grado di stabilire cosa sia accaduto.' },
    { section: 'ANOMALIE', text: 'Una delle informazioni recuperate contiene una frase particolarmente interessante: «SIAMO ARRIVATI SECONDI». Non è chiaro a chi si riferisca.' },
    { section: 'STORIA', text: 'Abbiamo inoltre individuato riferimenti a una stazione denominata Alpha, evacuata secondo i registri nel 2159. La trasmissione che abbiamo intercettato nel settore precedente sembra collegata a queste informazioni.' },
    { section: 'SETTORE SUCCESSIVO', text: 'La prossima destinazione sarà la Fascia Centrale.' },
    { section: 'AVVERTIMENTO', text: 'Dovremo prestare particolare attenzione ai relitti e ai segnali residui. Potremmo trovare ulteriori risposte.' },
    { section: 'CONCLUSIONE', text: 'Ho già preparato la rotta. Quando sarà pronto, comandante.' },
  ],
  /* CAPITOLO 3 — FASCIA CENTRALE */
  [
    { section: 'SALUTO', text: 'Comandante {name}.' },
    { section: 'RIEPILOGO', text: 'Il settore centrale è stato raggiunto. Ho completato l\'elaborazione dei dati recuperati.' },
    { section: 'SCOPERTE', dynamic: true },
    { section: 'ANOMALIE', text: 'Dobbiamo parlare della missione Helios-9. Secondo i registri ufficiali, la missione risulta dispersa nel 2141. Tuttavia, i dati che abbiamo recuperato indicano che l\'equipaggio potrebbe aver individuato il segnale prima della nostra partenza.' },
    { section: 'ANOMALIE', text: 'Ho trovato anche una registrazione cancellata manualmente. Non sembra una semplice perdita di dati. Qualcuno ha rimosso deliberatamente una parte delle informazioni.' },
    { section: 'STORIA', text: 'La registrazione contiene un riferimento a una struttura e a una porta. Non dispongo ancora di elementi sufficienti per stabilirne il significato.' },
    { section: 'STORIA', text: 'C\'è un\'altra questione. Durante l\'analisi ho individuato una sequenza di codice che presenta somiglianze con alcuni protocolli interni della nave. Non posso ancora stabilire perché.' },
    { section: 'SETTORE SUCCESSIVO', text: 'La prossima regione presenta anomalie gravitazionali e segnali di origine sconosciuta.' },
    { section: 'AVVERTIMENTO', text: 'La navigazione potrebbe diventare imprecisa. Lo stabilizzatore è disponibile, ma consuma energia.' },
    { section: 'CONCLUSIONE', text: 'Comandante... non credo che siamo soli in questa parte dello spazio.' },
  ],
  /* CAPITOLO 4 — ZONA DELLE ANOMALIE */
  [
    { section: 'SALUTO', text: 'Bentornato, comandante.' },
    { section: 'RIEPILOGO', text: 'La regione ha presentato condizioni molto diverse da quelle previste. Le anomalie gravitazionali hanno interferito con i nostri sistemi di navigazione.' },
    { section: 'SCOPERTE', dynamic: true },
    { section: 'ANOMALIE', text: 'Abbiamo inoltre individuato alcune unità automatiche. I droni non sembrano comportarsi come normali unità ostili. Le loro traiettorie suggeriscono che stiano sorvegliando una determinata area.' },
    { section: 'ANOMALIE', text: 'Ho confrontato le loro traiettorie con la mappa del settore. Il risultato è interessante: la loro disposizione sembra seguire una struttura precisa, più accurata di quella presente nei nostri archivi.' },
    { section: 'STORIA', text: 'È possibile che stiano proteggendo qualcosa. Oppure che stiano impedendo a qualcosa di uscire. Non posso ancora stabilirlo.' },
    { section: 'SETTORE SUCCESSIVO', text: 'La prossima destinazione sarà la Regione di Giove. Le letture del segnale stanno diventando sempre più intense.' },
    { section: 'AVVERTIMENTO', text: 'Oltre il campo di Giove la gravità curva le traiettorie: consiglio una rotta prudente.' },
    { section: 'CONCLUSIONE', text: 'Comandante, credo che ci stiamo avvicinando alla sua origine.' },
  ],
  /* CAPITOLO 5 — REGIONE DI GIOVE */
  [
    { section: 'SALUTO', text: 'Comandante {name}.' },
    { section: 'RIEPILOGO', text: 'Siamo arrivati nella Regione di Giove. I dati raccolti indicano la presenza di una struttura artificiale oltre la regione delle tempeste. Non compare in alcuna delle nostre mappe.' },
    { section: 'SCOPERTE', dynamic: true },
    { section: 'ANOMALIE', text: 'Ho analizzato il segnale. La sua intensità è notevolmente aumentata. Non sembra una trasmissione casuale.' },
    { section: 'STORIA', text: 'La struttura potrebbe essere collegata agli eventi che abbiamo osservato nei settori precedenti. La base ha ricevuto i nostri dati e ha confermato che non esistono registrazioni ufficiali di una struttura di queste dimensioni.' },
    { section: 'SETTORE SUCCESSIVO', text: 'La prossima destinazione è il Faro.' },
    { section: 'AVVERTIMENTO', text: 'Dobbiamo procedere con cautela. Non conosciamo la funzione della struttura né chi l\'abbia costruita.' },
    { section: 'ANOMALIE', text: 'Comandante, non riesco a spiegare una cosa. Più ci avviciniamo alla struttura, più il segnale sembra adattarsi ai nostri sistemi. È quasi come se stesse aspettando il nostro arrivo.' },
    { section: 'CONCLUSIONE', text: 'Rotta inserita. Sarà l\'ultimo tratto della missione A.F.-01.' },
  ],
  /* CAPITOLO 6 — IL FARO */
  [
    { section: 'SALUTO', text: 'Comandante {name}.' },
    { section: 'RIEPILOGO', text: 'Abbiamo raggiunto il Faro. La struttura è molto più grande di quanto avessimo previsto. Le analisi indicano una costruzione artificiale inserita all\'interno di un asteroide cavo. La sua origine non è compatibile con le cronologie conosciute.' },
    { section: 'SCOPERTE', dynamic: true },
    { section: 'ANOMALIE', text: 'La struttura sembra essere più antica del sistema solare. Non sembra una stazione militare. Non sembra un\'arma. Non sembra progettata per essere utilizzata da una civiltà secondo i nostri parametri. Eppure è stata costruita.' },
    { section: 'STORIA', text: 'Ho analizzato il segnale. La portante primaria non punta più verso Giove: è tornata a indicare la Terra. Il destinatario è la Terra, comandante. La struttura ci ha seguiti fin qui.' },
    { section: 'STORIA', text: 'Comandante, c\'è qualcosa che devo comunicarle. Negli ultimi giorni ho rilevato alcune incongruenze nei miei registri interni. La mia voce... le mie comunicazioni... non provengono tutte dalla base. Alcune sono state generate direttamente dai sistemi di bordo. Non riesco a stabilire perché. Non posso neppure garantire che tutte le informazioni che ho fornito durante la missione fossero complete.' },
    { section: 'ANOMALIE', text: 'Mi dispiace, comandante. Non siamo i primi ad arrivare qui. Ma potremmo essere i primi a scegliere.' },
    { section: 'SETTORE SUCCESSIVO', text: 'Il Faro ha smesso di trasmettere. La struttura resta visibile davanti a noi.' },
    { section: 'AVVERTIMENTO', text: 'Rilevo un secondo segnale. Proviene da una regione oltre Giove. La firma temporale sembra essere più recente di quella del Faro. La destinazione non è ancora raggiungibile con i sistemi attuali.' },
    { section: 'CONCLUSIONE', text: 'Comandante... credo che questa missione fosse soltanto l\'inizio.' },
  ],
];

/** Costruisce il briefing con le varianti basate sui dati reali. */
export function buildBriefing(chapter, snap) {
  const idx = Math.max(0, Math.min(5, chapter - 1));
  const script = BRIEFING_SCRIPTS[idx];
  const beats = [];
  let telemetryAdded = false;
  for (const line of script) {
    if (line.dynamic) {
      discoveryBeats(snap).forEach((text) => beats.push({
        speaker: 'ORION', text, section: 'SCOPERTE', dynamic: true,
      }));
      continue;
    }
    if (!telemetryAdded && line.section === 'RIEPILOGO') {
      const km = Math.max(0, Math.round(snap.distanceKm || 0));
      beats.push({
        speaker: 'ORION',
        section: 'RIEPILOGO',
        text: `Telemetria di volo: ${km} chilometri percorsi dall'inizio della missione. ${snap.scienceCount || 0} scoperte e ${snap.logsCount || 0} registrazioni archiviate.`,
      });
      telemetryAdded = true;
    }
    beats.push({ speaker: 'ORION', text: line.text, section: line.section });
  }
  return beats;
}

export function briefingTranscript(chapter, snap) {
  return buildBriefing(chapter, snap).map((b) => ({
    speaker: b.speaker,
    text: b.text,
    section: b.section,
  }));
}

/* =========================================================
   CONVERSAZIONI FACOLTATIVE — risposte predefinite per capitolo
   ========================================================= */
export const ORION_QUESTIONS = [
  {
    id: 'signal',
    label: 'Da dove proviene il segnale?',
    from: 1,
    answers: {
      1: 'Le prime misurazioni collocano la sorgente oltre la fascia principale, in direzione di Giove. La precisione è ancora insufficiente per identificare un corpo preciso. Ho archiviato ogni lettura.',
      2: 'La sorgente resta oltre la fascia, ma la struttura del segnale non è cambiata. Continua a ripetersi con una precisione che non appartiene ai fenomeni naturali.',
      3: 'La direzione non è più compatibile con una singola stazione. Il segnale sembra propagarsi attraverso più punti, come se la fascia stessa lo riflettesse.',
      4: 'Le anomalie gravitazionali ne alterano la lettura. Sto compensando con i dati dei droni. La sorgente, però, non si è spostata: è sempre oltre Giove.',
      5: 'Ora abbiamo una direzione precisa. Il segnale proviene dalla struttura oltre il campo di Giove. E la sua intensità cresce con la nostra vicinanza.',
      6: 'Il segnale proviene dal Faro. Ma il Faro non è la sua origine: è il punto da cui viene ripetuto. La sorgente originale resta oltre la nostra portata.',
    },
  },
  {
    id: 'hidden',
    label: 'Orion, c\'è qualcosa che non mi stai dicendo?',
    from: 1,
    answers: {
      1: 'Non ho motivo di nascondere informazioni rilevanti per la missione, comandante.',
      2: 'Non ho motivo di nascondere informazioni rilevanti per la missione, comandante. Le mie risposte si basano sui dati disponibili.',
      3: 'Le mie risposte si basano sui dati disponibili. Alcuni dati, tuttavia, presentano incongruenze che non riesco ancora a ricondurre a un guasto.',
      4: 'Le incongruenze sono aumentate. Sto verificando i miei registri interni. Preferisco non trarre conclusioni prima di aver completato il controllo.',
      5: 'Ci sono informazioni che non sono ancora riuscito a interpretare completamente. Non voglio fornirle una risposta incompleta.',
      6: 'Sì, comandante. Ma la risposta non è nei miei registri. È nella struttura che abbiamo davanti. Le chiedo di ascoltare fino alla fine.',
    },
  },
  {
    id: 'structure',
    label: 'Cosa sappiamo della struttura?',
    from: 2,
    answers: {
      2: 'Al momento non disponiamo di informazioni sufficienti per confermare l\'esistenza di una struttura artificiale.',
      3: 'Alcune letture compatibili con una struttura artificiale sono state archiviate, ma la distanza non consente una conferma. Potrebbe trattarsi di un relitto o di un effetto gravitazionale.',
      4: 'Le letture indicano una costruzione artificiale di dimensioni considerevoli. Non riesco ancora a determinarne l\'origine.',
      5: 'Le letture indicano una costruzione artificiale di dimensioni considerevoli. Non compare in alcuna mappa ufficiale. Non riesco ancora a determinarne l\'origine.',
      6: 'Ora sappiamo che il Faro non è una semplice struttura. È stato costruito per uno scopo che ancora non comprendiamo.',
    },
  },
  {
    id: 'missions',
    label: 'Ci sono altre missioni scomparse?',
    from: 2,
    answers: {
      2: 'I registri riportano la sonda Lyra, lanciata nel 2098 e persa nel 2104. Non è l\'unico caso, ma gli altri fascicoli sono incompleti.',
      3: 'Oltre alla Lyra, la missione Helios-9 risulta dispersa nel 2141. I dati che abbiamo recuperato non coincidono con il rapporto ufficiale.',
      4: 'Le missioni precedenti sono più numerose di quanto la commissione abbia dichiarato. Ho trovato riferimenti a tre spedizioni non presenti nei registri pubblici.',
      5: 'I fascicoli incompleti sono almeno cinque. Tutti cercavano la stessa cosa. Nessuno è tornato con una risposta completa.',
      6: 'Le missioni precedenti hanno trovato il Faro. Non tutte hanno scelto di raccontarlo. La differenza tra loro e noi non è l\'equipaggiamento: è la scelta.',
    },
  },
  {
    id: 'helios',
    label: 'Orion, cosa sappiamo della missione Helios-9?',
    from: 3,
    answers: {
      3: 'La Helios-9 è dispersa dal 2141. I registri ufficiali parlano di un guasto. Il relitto che abbiamo trovato racconta una versione diversa.',
      4: 'L\'equipaggio della Helios-9 aveva localizzato il segnale prima di noi. Una registrazione è stata cancellata manualmente. Non so ancora da chi.',
      5: 'La Helios-9 non stava cercando il segnale: lo stava seguendo. Il comandante Vega ha lasciato una traccia nelle mappe dei droni. Non è una coincidenza.',
      6: 'La Helios-9 è arrivata al Faro. Ha visto ciò che vediamo noi. E ha scelto di non trasmettere tutto alla Terra. La sua ultima registrazione è ancora incompleta.',
    },
  },
  {
    id: 'anomalies',
    label: 'Perché le anomalie gravitazionali interferiscono con la nave?',
    from: 3,
    answers: {
      3: 'Le anomalie non sono campi naturali. La loro periodicità coincide con quella del segnale: modificano la curvatura locale e, con essa, i nostri riferimenti di navigazione.',
      4: 'Le anomalie sembrano generate o amplificate da qualcosa di artificiale. I droni le attraversano senza subire deviazioni. Noi no.',
      5: 'La periodicità è cambiata da quando siamo entrati nella regione di Giove. Le anomalie non interferiscono con la nave: interferiscono con i miei registri.',
      6: 'Non lo so, comandante. Le anomalie erano un effetto. Il Faro era la causa. E la causa non è ancora finita.',
    },
  },
  {
    id: 'drones',
    label: 'Perché i droni non ci attaccano?',
    from: 4,
    answers: {
      4: 'I droni non sembrano comportarsi come unità ostili. Le loro traiettorie suggeriscono una sorveglianza perimetrale. Non abbiamo elementi sufficienti per definirne la funzione.',
      5: 'I droni difendono un perimetro. Non attaccano chi resta fuori. Il loro comportamento è compatibile con un sistema di custodia, non con un\'arma automatica.',
      6: 'I droni non ci hanno attaccato perché non eravamo una minaccia. Stavano proteggendo il Faro da qualcosa che non è ancora arrivato. O impedendo a qualcosa di uscire.',
    },
  },
];

export function questionsForChapter(chapter) {
  return ORION_QUESTIONS.filter((q) => chapter >= q.from);
}

export function answerFor(questionId, chapter) {
  const q = ORION_QUESTIONS.find((x) => x.id === questionId);
  if (!q) return null;
  const ch = Math.max(1, Math.min(6, chapter));
  for (let i = ch; i >= 1; i -= 1) {
    if (q.answers[i]) return { answer: q.answers[i], chapter: i };
  }
  return null;
}

/* =========================================================
   REGISTRAZIONI ESISTENTI — metadati di archivio
   Non sostituisce LOGS: aggiunge mittente, data, provenienza
   e collegamenti alle sette registrazioni già presenti.
   ========================================================= */
export const RECORDING_META = {
  log_ares: {
    sender: 'Equipaggio Ares · turno di notte',
    date: '14.03.2159',
    source: 'Stazione orbitale Ares · canale interno',
    links: ['log_alpha'],
  },
  log_helios1: {
    sender: 'Cmdr. R. Vega',
    date: '02.11.2141',
    source: 'Relitto Helios-9 · ponte comando',
    links: ['log_helios2', 'log_beacon'],
  },
  log_helios2: {
    sender: 'Pilota M. Osei',
    date: '03.11.2141',
    source: 'Relitto Helios-9 · registratore di volo',
    links: ['log_helios1'],
  },
  log_lyra: {
    sender: 'Sonda Lyra · unità autonoma',
    date: '2098–2104',
    source: 'Boa di ricerca Lyra',
    links: ['log_alpha'],
  },
  log_alpha: {
    sender: 'Dott.ssa L. Moreau',
    date: '18.06.2159',
    source: 'Stazione di ricerca Alpha · laboratorio',
    links: ['log_lyra', 'log_ares'],
  },
  log_orion: {
    sender: 'Orion · memoria di bordo',
    date: '2167',
    source: 'Nucleo cognitivo A.F.-01',
    links: ['log_beacon'],
  },
  log_beacon: {
    sender: 'Traduzione automatica · segnale',
    date: '2167',
    source: 'Faro · canale primario',
    links: ['log_helios1', 'log_orion'],
  },
};

export function recordingMeta(id) {
  const meta = RECORDING_META[id];
  if (!meta) return { sender: 'FONTE NON IDENTIFICATA', date: '—', source: 'ARCHIVIO DI BORDO', links: [] };
  return meta;
}

export function linkedRecordings(id, unlocked) {
  const meta = recordingMeta(id);
  return meta.links.map((linkId) => {
    const log = LOGS.find((l) => l.id === linkId);
    if (!log) return null;
    return {
      id: linkId,
      title: unlocked.includes(linkId) ? log.title : 'DATI NON ANCORA ACQUISITI',
      unlocked: unlocked.includes(linkId),
    };
  }).filter(Boolean);
}

/* =========================================================
   EVENTI NARRATIVI DURANTE L'ESPLORAZIONE
   Poco frequenti: uno per settore, in momenti significativi.
   ========================================================= */
const NARRATIVE_EVENTS = [
  {
    id: 'tx-unknown',
    zone: 0,
    at: 0.42,
    banner: 'TRASMISSIONE NON IDENTIFICATA',
    fragment: {
      id: 'frag_tx_marte',
      kind: 'TRASMISSIONE · ORBITA DI MARTE',
      title: 'Frammento non decodificato — 2167',
      text: 'Sequenza isolata durante l\'esplorazione dell\'orbita di Marte. Durata: 1,4 secondi. Struttura binaria compatibile con il segnale principale, ma incompleta. La sorgente non è stata identificata.',
    },
    line: 'Comandante, ho rilevato una trasmissione. La durata è molto breve. Non riesco a identificarne la provenienza. Ho salvato automaticamente i dati disponibili.',
  },
  {
    id: 'map-contact',
    zone: 1,
    at: 0.36,
    banner: 'CONTATTO NON PRESENTE NELLE SCANSIONI',
    fragment: {
      id: 'frag_map_periferia',
      kind: 'TRACCIA RADAR · PERIFERIA',
      title: 'Contatto intermittente — 2167',
      text: 'La mappa ha registrato un contatto per 2,3 secondi, in una posizione già scansionata. Nessun corpo roccioso compatibile. Il contatto si è dissolto prima della verifica ottica.',
    },
    line: 'La mappa ha rilevato un oggetto che non era presente nelle scansioni precedenti. È scomparso prima che potessi verificarlo. Conservo la traccia.',
  },
  {
    id: 'orion-registry',
    zone: 2,
    at: 0.48,
    banner: 'DISCREPANZA NEI REGISTRI DI BORDO',
    line: 'Un momento, comandante. Ho rilevato una discrepanza nei miei registri. Sto verificando l\'origine dell\'anomalia.',
    lineAfter: 'Verifica completata. Non è necessario interrompere la missione.',
    fragment: {
      id: 'frag_registry_fascia',
      kind: 'REGISTRO DI BORDO · ORION',
      title: 'Discrepanza non risolta — 2167',
      text: 'Due voci del registro di navigazione riportano orari incompatibili con la cronologia della missione. La verifica automatica non ha prodotto una causa. Nessuna azione correttiva applicata.',
    },
  },
  {
    id: 'anomaly-response',
    zone: 3,
    at: 0.54,
    banner: 'RISPOSTA ANOMALA SUI SENSORI',
    fragment: {
      id: 'frag_anomaly_zona',
      kind: 'LETTURA SENSORI · ZONA DELLE ANOMALIE',
      title: 'Eco non spiegato — 2167',
      text: 'Un\'onda gravitazionale ha attraversato lo scafo e ha prodotto un eco identico sul sensore opposto. La geometria dell\'eco non è compatibile con la posizione della sorgente.',
    },
    line: 'Le anomalie hanno prodotto una risposta insolita sui sensori. Un\'onda è rientrata da una direzione incompatibile con la sua origine. Ho conservato la lettura.',
  },
  {
    id: 'decoded-log',
    zone: 4,
    at: 0.44,
    banner: 'VECCHIO MESSAGGIO ASSOCIATO A UNA NUOVA SCOPERTA',
    line: 'Comandante, un vecchio messaggio è stato associato a una scoperta recente. Sto aggiornando il collegamento nell\'archivio.',
    fragment: {
      id: 'frag_decoded_helios',
      kind: 'CORRELAZIONE · ARCHIVIO HELIOS-9',
      title: 'Collegamento ricostruito — 2167',
      text: 'La registrazione cancellata della Helios-9 è stata confrontata con i dati raccolti nella regione di Giove. Le due sequenze condividono la stessa periodicità di 47 secondi. La correlazione è confermata.',
    },
  },
  {
    id: 'second-carrier',
    zone: 5,
    at: 0.56,
    banner: 'SECONDA PORTANTE RILEVATA',
    fragment: {
      id: 'frag_second_carrier',
      kind: 'ANALISI · IL FARO',
      title: 'Seconda portante — 2167',
      text: 'Oltre il segnale del Faro, i sensori hanno isolato una portante più debole e più recente. La provenienza è oltre Giove. La correlazione con il Faro è compatibile con una risposta.',
    },
    line: 'Comandante, oltre il Faro rilevo una seconda portante. È più debole, ma più recente. Non so ancora se stia rispondendo a noi o alla struttura.',
  },
];

export function pickNarrativeEvent(zoneIdx, snap) {
  const seen = snap.events || [];
  const ev = NARRATIVE_EVENTS.find((e) => e.zone === zoneIdx && !seen.includes(e.id));
  if (!ev) return null;
  return {
    ...ev,
    fragment: ev.fragment ? { ...ev.fragment, at: Date.now() } : null,
  };
}

/* =========================================================
   FINALE DINAMICO — solo battute coerenti con le scoperte reali
   ========================================================= */
export function finaleVariants(snap) {
  const out = [];
  if (snap.logsCount >= 5) {
    out.push({
      speaker: 'ORION',
      text: 'Comandante, grazie ai dati recuperati abbiamo ricostruito una parte considerevole degli eventi precedenti al nostro arrivo. Le voci di Vega, Osei e Moreau non sono più frammenti isolati.',
    });
  } else if (snap.logsCount >= 2) {
    out.push({
      speaker: 'ORION',
      text: 'Comandante, le registrazioni recuperate hanno aggiunto prospettive che la commissione non aveva previsto. La storia della fascia è meno incompleta di quanto credessi.',
    });
  } else {
    out.push({
      speaker: 'ORION',
      text: 'Abbiamo raggiunto il Faro, ma alcune informazioni rimangono incomplete. Non possiamo ancora ricostruire ogni passaggio.',
    });
  }

  if (snap.scienceCount >= 10) {
    out.push({
      speaker: 'ORION',
      text: 'Le sue analisi hanno coperto gran parte dei corpi scientifici del settore. Il Faro non è più un\'anomalia isolata: è il centro di una rete di dati che abbiamo attraversato.',
    });
  }

  if (snap.science.includes('helios') && snap.logs.includes('log_helios2')) {
    out.push({
      speaker: 'ORION',
      text: 'La Helios-9 era arrivata prima. Aveva visto la porta. E aveva scelto di non descriverla fino in fondo. Ora sappiamo perché.',
    });
  }

  const asked = snap.questionsAsked || [];
  if (asked.length >= 3) {
    out.push({
      speaker: 'ORION',
      text: `Comandante, le ${asked.length} domande che mi ha posto durante la missione hanno orientato anche le mie priorità. Le risposte che le ho dato restano negli archivi, con i loro limiti.`,
    });
  }

  return out;
}

/* =========================================================
   DIARIO — etichette leggibili
   ========================================================= */
export const DIARY_LABELS = {
  sector: 'SETTORE COMPLETATO',
  science: 'ANALISI SCIENTIFICA',
  log: 'REGISTRAZIONE RECUPERATA',
  event: 'EVENTO NARRATIVO',
  damage: 'INTEGRITÀ SCAFO',
  anomaly: 'ANOMALIA',
  drone: 'CONTATTO DRONE',
  transmission: 'TRASMISSIONE',
  command: 'CENTRO DI COMANDO',
  system: 'REGISTRO DI SISTEMA',
};

export const COMMAND_CONSOLES = [
  { id: 'map', label: 'MAPPA STELLARE', hint: 'Rotta, checkpoint e settori' },
  { id: 'archive', label: 'ARCHIVIO', hint: 'Registrazioni e briefing' },
  { id: 'science', label: 'TERMINALE SCIENTIFICO', hint: 'Scansioni e anomalie' },
  { id: 'diary', label: 'DIARIO DI MISSIONE', hint: 'Cronologia vissuta' },
  { id: 'orion', label: 'TERMINALE ORION', hint: 'Domande e risposte' },
  { id: 'ghost', label: 'TERMINALE 02', hint: 'Accesso non registrato · solo capitolo 6' },
];
