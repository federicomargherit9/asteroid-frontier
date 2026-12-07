/* =========================================================
   PERSISTENT GAME STATE — salvataggi, potenziamenti, risorse
   ========================================================= */
import { ZONES, TOTAL_CHECKPOINTS, SCIENCE, LOGS } from './story.js';
import { DEFAULT_BINDINGS, cloneBindings } from './bindings.js';

// Le sei tappe del simulatore: l'ordine è quello del percorso di addestramento.
export const TRAINING_STAGE_IDS = ['flight', 'collect', 'contact', 'scan', 'repair', 'dock'];
import { chapterForCheckpoint } from './narrative.js';

export const SAVE_KEY = 'asteroid-frontier-save-v1';

export const UPGRADE_DEFS = {
  engine: {
    name: 'MOTORE',
    desc: 'Velocità massima di crociera e spinta del propulsore principale.',
    max: 5,
    cost: (lvl) => ({ crystals: 40 + lvl * 35, materials: 15 + lvl * 18 }),
  },
  shield: {
    name: 'SCUDO',
    desc: 'Capacità dello scudo energetico e velocità di rigenerazione.',
    max: 5,
    cost: (lvl) => ({ crystals: 45 + lvl * 40, materials: 10 + lvl * 15 }),
  },
  maneuver: {
    name: 'MANOVRABILITÀ',
    desc: 'Risposta dei propulsori laterali e stabilità in virata.',
    max: 5,
    cost: (lvl) => ({ crystals: 35 + lvl * 30, materials: 20 + lvl * 12 }),
  },
  sensors: {
    name: 'SENSORI',
    desc: 'Portata del radar ed evidenziazione degli ostacoli pericolosi.',
    max: 5,
    cost: (lvl) => ({ crystals: 30 + lvl * 25, materials: 10 + lvl * 10, data: 1 + lvl }),
  },
  booster: {
    name: 'PROPULSORE',
    desc: 'Durata e ricarica dell\'impulso temporaneo di velocità.',
    max: 5,
    cost: (lvl) => ({ crystals: 50 + lvl * 45, materials: 15 + lvl * 14 }),
  },
  repair: {
    name: 'NANO-RIPARATORI',
    desc: 'Accelerano l\'operazione manuale di riparazione (H): ogni livello riduce la durata di 0,5 secondi.',
    max: 5,
    cost: (lvl) => ({ crystals: 55 + lvl * 40, materials: 25 + lvl * 20 }),
  },
  ionPower: {
    name: 'POTENZA IONICA',
    desc: 'Danno del cannone ionizzante sui corpi rocciosi.',
    max: 5,
    cost: (lvl) => ({ crystals: 60 + lvl * 50, materials: 15 + lvl * 16, data: 2 + lvl }),
  },
  ionEfficiency: {
    name: 'EFFICIENZA IONICA',
    desc: 'Riduce il consumo energetico del cannone ionizzante.',
    max: 5,
    cost: (lvl) => ({ crystals: 45 + lvl * 35, materials: 10 + lvl * 12, data: 1 + lvl }),
  },
  nukeCapacity: {
    name: 'SISTEMA NUCLEARE',
    desc: 'Capacità massima delle cariche nucleari e tempo di ricarica.',
    max: 4,
    cost: (lvl) => ({ crystals: 80 + lvl * 60, materials: 30 + lvl * 25 }),
  },
  targeting: {
    name: 'PUNTAMENTO',
    desc: 'Precisione e portata del sistema di aggancio bersagli.',
    max: 5,
    cost: (lvl) => ({ crystals: 40 + lvl * 30, materials: 10 + lvl * 10, data: 1 + lvl }),
  },
};

export const ARMAMENT_KEYS = ['ionPower', 'ionEfficiency', 'nukeCapacity', 'targeting'];
export const SYSTEM_KEYS = ['engine', 'shield', 'maneuver', 'sensors', 'booster', 'repair'];

const DEFAULT_NARRATIVE = () => ({
  chapter: 1,
  briefingsSeen: [],
  eventsSeen: [],
  questionsAsked: [],
  diary: [],
  fragments: [],
  transcripts: {},
  anomalies: 0,
  anomalyZones: [],
  orbits: 0,
  orbitIds: [],
  drones: 0,
  droneZones: [],
  damage: 0,
  damageThresholds: [],
  visits: 0,
});

const DEFAULT_SAVE = () => ({
  version: 2,
  nickname: 'COMANDANTE',
  started: false,
  checkpoint: 0,          // checkpoints completed (0..6)
  zone: 0,                // current zone index
  highestZone: 0,
  resources: { crystals: 0, materials: 0, data: 0, samples: 0 },
  hull: 100,
  // Integrità da usare quando si riparte da un checkpoint. È separata da
  // `hull`, che durante il volo scende fino a 0 quando la nave viene distrutta.
  resumeHull: 100,
  upgrades: {
    engine: 1, shield: 1, maneuver: 1, sensors: 1, booster: 1, repair: 1,
    ionPower: 1, ionEfficiency: 1, nukeCapacity: 1, targeting: 1,
  },
  science: [],
  logs: [],
  zoneStars: [0, 0, 0, 0, 0, 0],
  // Miglior tempo per settore: un replay non cancella un record precedente.
  zoneBestTimes: [null, null, null, null, null, null],
  // Ricompense checkpoint già incassate. Serve a impedire premi doppi
  // quando un settore viene rigiocato dal capitoli.
  claimedCheckpoints: [],
  lastCheckpoint: null,
  cosmetics: { hull: '#2c3d58', accent: '#5fe7ff', light: '#5fe7ff' },
  settings: {
    music: 0.55, sfx: 0.8, comms: 0.7, quality: 'auto', invertY: false,
    reducedMotion: false,
    bindings: cloneBindings(DEFAULT_BINDINGS),
  },
  stats: {
    distance: 0, time: 0, avoided: 0, crystals: 0, collisions: 0,
    runs: 0, deaths: 0, scans: 0, logsFound: 0, nukesFired: 0, ionTime: 0,
  },
  endingSeen: false,
  chapter1Complete: false,
  manualSeen: false,
  midCheckpoint: null,
  commsLog: [],
  training: { stages: [] },
  narrative: DEFAULT_NARRATIVE(),
});

function deepMerge(base, extra) {
  if (!extra || typeof extra !== 'object') return base;
  for (const k of Object.keys(extra)) {
    if (extra[k] && typeof extra[k] === 'object' && !Array.isArray(extra[k])) {
      base[k] = deepMerge(base[k] ?? {}, extra[k]);
    } else {
      base[k] = extra[k];
    }
  }
  return base;
}

export class GameState {
  constructor() {
    this.data = DEFAULT_SAVE();
    this.saveErrorListeners = new Set();
    this.saveSuccessListeners = new Set();
    this.lastSaveError = null;
    this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.data = deepMerge(DEFAULT_SAVE(), parsed);
      }
      this.migrate();
      this.migrateBindings();
    } catch (err) {
      console.warn('Salvataggio non leggibile, uso un nuovo profilo.', err);
      this.data = DEFAULT_SAVE();
    }
    return this.data;
  }

  /**
   * Migrazione tollerante dei profili precedenti. Non riscrive subito il
   * salvataggio: il profilo resta apribile anche se localStorage è in errore.
   */
  migrate() {
    const d = this.data;
    d.version = 2;
    if (!Array.isArray(d.zoneStars)) d.zoneStars = [0, 0, 0, 0, 0, 0];
    while (d.zoneStars.length < ZONES.length) d.zoneStars.push(0);
    d.zoneStars.length = ZONES.length;
    if (!Array.isArray(d.zoneBestTimes)) d.zoneBestTimes = [];
    while (d.zoneBestTimes.length < ZONES.length) d.zoneBestTimes.push(null);
    d.zoneBestTimes.length = ZONES.length;
    if (!Array.isArray(d.claimedCheckpoints)) d.claimedCheckpoints = [];
    d.claimedCheckpoints = [...new Set(d.claimedCheckpoints.filter((i) => Number.isInteger(i) && i >= 0 && i < ZONES.length))];
    // Un profilo vecchio non ha la lista dei premi già incassati: i settori
    // completati hanno già ricevuto la loro ricompensa e non vanno premiati
    // una seconda volta al replay.
    if (!d.claimedCheckpoints.length && d.checkpoint > 0) {
      for (let i = 0; i < Math.min(d.checkpoint, ZONES.length); i += 1) d.claimedCheckpoints.push(i);
    }
    if (d.checkpoint >= TOTAL_CHECKPOINTS) d.chapter1Complete = true;
    if (typeof d.resumeHull !== 'number' || !Number.isFinite(d.resumeHull)) {
      d.resumeHull = d.hull > 0 ? Math.max(1, Math.min(100, d.hull)) : 100;
    }
    if (!d.lastCheckpoint || typeof d.lastCheckpoint !== 'object') d.lastCheckpoint = null;
    return d;
  }

  onSaveError(listener) {
    if (typeof listener !== 'function') return () => {};
    this.saveErrorListeners.add(listener);
    return () => this.saveErrorListeners.delete(listener);
  }

  onSaveSuccess(listener) {
    if (typeof listener !== 'function') return () => {};
    this.saveSuccessListeners.add(listener);
    return () => this.saveSuccessListeners.delete(listener);
  }

  reportSaveError(err) {
    const error = err instanceof Error ? err : new Error(String(err || 'Salvataggio non riuscito.'));
    this.lastSaveError = { error, message: error.message, at: Date.now() };
    console.warn('Impossibile salvare i progressi.', error);
    for (const listener of this.saveErrorListeners) {
      try { listener(this.lastSaveError); } catch (listenerErr) { console.warn(listenerErr); }
    }
  }

  /**
   * Rimuove i tasti Ctrl dalle associazioni salvate: combinarli con altri
   * tasti apriva scorciatoie del browser (Ctrl+F, Ctrl+R) durante il volo.
   */
  migrateBindings() {
    const b = this.data?.settings?.bindings;
    if (!b) return;
    let changed = false;
    let removedCtrl = false;
    for (const [action, codes] of Object.entries(b)) {
      if (!Array.isArray(codes)) continue;
      const clean = codes.filter((c) => typeof c === 'string' && !c.startsWith('Control'));
      if (clean.length !== codes.length) { b[action] = clean; changed = true; removedCtrl = true; }
      if (!clean.length) { b[action] = [...(DEFAULT_BINDINGS[action] || [])]; changed = true; }
    }
    if (removedCtrl && Array.isArray(b.brake) && !b.brake.includes('KeyB')) {
      b.brake.push('KeyB');
      changed = true;
    }
    if (changed) this.save();
  }

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
      this.lastSaveError = null;
      for (const listener of this.saveSuccessListeners) {
        try { listener(); } catch (listenerErr) { console.warn(listenerErr); }
      }
      return true;
    } catch (err) {
      this.reportSaveError(err);
      return false;
    }
  }

  /** Salva una comunicazione nell'archivio riascoltabile. */
  logComms(entry) {
    if (!entry || !entry.text) return;
    this.data.commsLog.push({
      speaker: entry.speaker || 'BASE DI CONTROLLO',
      text: entry.text,
      zone: entry.zone || '',
      at: entry.at || Date.now(),
    });
    if (this.data.commsLog.length > 120) this.data.commsLog.splice(0, this.data.commsLog.length - 120);
    this.save();
  }

  /* ---------- sistema narrativo persistente ---------- */
  ensureNarrative() {
    if (!this.data.narrative || typeof this.data.narrative !== 'object') {
      this.data.narrative = DEFAULT_NARRATIVE();
    }
    const n = this.data.narrative;
    const base = DEFAULT_NARRATIVE();
    for (const key of Object.keys(base)) {
      if (n[key] === undefined) n[key] = base[key];
    }
    for (const key of ['briefingsSeen', 'eventsSeen', 'questionsAsked', 'diary', 'fragments', 'anomalyZones', 'orbitIds', 'droneZones', 'damageThresholds']) {
      if (!Array.isArray(n[key])) n[key] = [];
    }
    if (!n.transcripts || typeof n.transcripts !== 'object' || Array.isArray(n.transcripts)) n.transcripts = {};
    return n;
  }

  get narrativeChapter() {
    return Math.max(1, Math.min(6, this.ensureNarrative().chapter || chapterForCheckpoint(this.data.checkpoint)));
  }

  hasBriefing(chapter) {
    return this.ensureNarrative().briefingsSeen.includes(Number(chapter));
  }

  markBriefingSeen(chapter) {
    const n = this.ensureNarrative();
    const ch = Number(chapter);
    if (!Number.isInteger(ch) || ch < 1 || ch > 6) return false;
    if (n.briefingsSeen.includes(ch)) return false;
    n.briefingsSeen.push(ch);
    n.briefingsSeen.sort((a, b) => a - b);
    n.chapter = Math.max(n.chapter || 1, ch);
    this.save();
    return true;
  }

  /** Trascrizione congelata del briefing: l'archivio non la ricalcola. */
  saveBriefingTranscript(chapter, beats = []) {
    const n = this.ensureNarrative();
    const ch = String(chapter);
    if (!beats.length) return false;
    n.transcripts[ch] = beats.map((beat) => ({
      speaker: beat.speaker || 'ORION',
      text: beat.text || '',
      section: beat.section || 'BRIEFING',
    }));
    this.save();
    return true;
  }

  hasEvent(id) {
    return this.ensureNarrative().eventsSeen.includes(id);
  }

  markEventSeen(id) {
    const n = this.ensureNarrative();
    if (n.eventsSeen.includes(id)) return false;
    n.eventsSeen.push(id);
    this.save();
    return true;
  }

  askOrion(questionId) {
    const n = this.ensureNarrative();
    if (!questionId || n.questionsAsked.includes(questionId)) return false;
    n.questionsAsked.push(questionId);
    this.save();
    return true;
  }

  /** Il diario registra solo eventi reali: scoperte, registrazioni, danni, checkpoint. */
  recordDiary(entry = {}) {
    if (!entry || !entry.title) return false;
    const n = this.ensureNarrative();
    const last = n.diary[n.diary.length - 1];
    const zone = entry.zone || ZONES[Math.min(this.data.zone, ZONES.length - 1)]?.name || '';
    if (last && last.kind === entry.kind && last.title === entry.title && last.zone === zone) return false;
    n.diary.push({
      kind: entry.kind || 'event',
      title: String(entry.title),
      text: String(entry.text || ''),
      zone,
      chapter: entry.chapter || this.narrativeChapter,
      at: entry.at || Date.now(),
    });
    if (n.diary.length > 180) n.diary.splice(0, n.diary.length - 180);
    return true;
  }

  addDiary(entry = {}) {
    const added = this.recordDiary(entry);
    if (added) this.save();
    return added;
  }

  addFragment(fragment = {}) {
    if (!fragment || !fragment.id) return false;
    const n = this.ensureNarrative();
    if (n.fragments.some((f) => f.id === fragment.id)) return false;
    n.fragments.push({
      id: fragment.id,
      kind: fragment.kind || 'TRASMISSIONE',
      title: fragment.title || 'Frammento senza titolo',
      text: fragment.text || '',
      zone: fragment.zone || ZONES[Math.min(this.data.zone, ZONES.length - 1)]?.name || '',
      at: fragment.at || Date.now(),
    });
    if (n.fragments.length > 40) n.fragments.shift();
    this.save();
    return true;
  }

  noteAnomaly(zoneIdx) {
    const n = this.ensureNarrative();
    const z = Number(zoneIdx) || 0;
    if (n.anomalyZones.includes(z)) return false;
    n.anomalyZones.push(z);
    n.anomalies += 1;
    this.addDiary({
      kind: 'anomaly',
      title: 'Anomalia gravitazionale registrata',
      text: 'Il campo instabile ha alterato la navigazione. I dati sono stati conservati per il confronto.',
      zone: ZONES[z]?.name,
    });
    return true;
  }

  noteOrbit(id, title, zoneIdx) {
    const n = this.ensureNarrative();
    if (!id || n.orbitIds.includes(id)) return false;
    n.orbitIds.push(id);
    n.orbits += 1;
    this.addDiary({
      kind: 'event',
      title: `Orbita stabile: ${title || id}`,
      text: 'Corpo celeste avvicinato e inserito in orbita stabile durante l\'esplorazione.',
      zone: ZONES[Number(zoneIdx) || 0]?.name,
    });
    return true;
  }

  noteDrone(zoneIdx) {
    const n = this.ensureNarrative();
    const z = Number(zoneIdx) || 0;
    if (n.droneZones.includes(z)) return false;
    n.droneZones.push(z);
    n.drones += 1;
    this.addDiary({
      kind: 'drone',
      title: 'Drone sentinella identificato',
      text: 'Unità automatica senza insegne, manovre di sorveglianza perimetrale. Segnalazione archiviata.',
      zone: ZONES[z]?.name,
    });
    return true;
  }

  noteDamage(amount, hull) {
    const n = this.ensureNarrative();
    const dmg = Math.max(0, Number(amount) || 0);
    if (dmg <= 0) return false;
    n.damage += dmg;
    if (typeof hull === 'number') this.data.hull = Math.max(0, Math.min(100, hull));
    const hullNow = this.data.hull ?? 100;
    let crossed = null;
    if (hullNow < 40 && !n.damageThresholds.includes('critical')) crossed = 'critical';
    else if (hullNow < 70 && !n.damageThresholds.includes('warn')) crossed = 'warn';
    if (crossed) {
      n.damageThresholds.push(crossed);
      this.addDiary({
        kind: 'damage',
        title: crossed === 'critical' ? 'Integrità critica registrata' : 'Stress strutturale registrato',
        text: `Integrità dello scafo al ${Math.round(hullNow)}%. Verifica strutturale richiesta al centro di comando.`,
        zone: ZONES[Math.min(this.data.zone, ZONES.length - 1)]?.name,
      });
    }
    return true;
  }

  setMidCheckpoint(zone, distance, hull = this.data.hull, time = 0) {
    const safeHull = Math.max(1, Math.min(100, Math.round(Number(hull) || this.data.hull || 100)));
    this.data.midCheckpoint = {
      zone,
      distance: Math.max(0, Math.round(distance)),
      hull: safeHull,
      time: Math.max(0, Number(time) || 0),
    };
    // Lo scafo torna danneggiato, ma non con il valore 0 della distruzione:
    // la ripresa usa l'integrità registrata al checkpoint intermedio.
    this.data.resumeHull = safeHull;
    this.save();
  }

  clearMidCheckpoint() {
    if (this.data.midCheckpoint) {
      this.data.midCheckpoint = null;
      this.save();
    }
  }

  midCheckpointFor(zone) {
    const mid = this.data.midCheckpoint;
    if (!mid || mid.zone !== zone) return 0;
    return Math.max(0, Math.min(ZONES[zone].length - 50, mid.distance || 0));
  }

  /* ---------- addestramento ---------- */
  trainingStages() {
    const list = this.data.training?.stages;
    if (!Array.isArray(list)) return [];
    const clean = [...new Set(list)].filter((id) => TRAINING_STAGE_IDS.includes(id));
    // Mantiene l'ordine del percorso anche se il salvataggio arriva da una versione vecchia.
    return TRAINING_STAGE_IDS.filter((id) => clean.includes(id));
  }

  saveTrainingStages(list) {
    const safe = Array.isArray(list) ? list : [];
    this.data.training = { stages: TRAINING_STAGE_IDS.filter((id) => safe.includes(id)) };
    this.save();
  }

  reset() {
    const keepSettings = JSON.parse(JSON.stringify(this.data.settings));
    const keepName = this.data.nickname;
    this.data = DEFAULT_SAVE();
    this.data.settings = keepSettings;
    this.data.nickname = keepName;
    this.save();
  }

  get nickname() { return this.data.nickname || 'COMANDANTE'; }
  set nickname(v) {
    const clean = String(v || '').trim().toUpperCase().replace(/[^A-Z0-9_\-]/g, '').slice(0, 14);
    this.data.nickname = clean || 'COMANDANTE';
  }

  get hasProgress() { return this.data.started || this.data.checkpoint > 0; }
  get progress() {
    const base = this.data.checkpoint * (1 / TOTAL_CHECKPOINTS);
    return Math.min(1, base);
  }
  get zoneStars() { return this.data.zoneStars; }

  /* ---------- resources ---------- */
  grantResources(res = {}) {
    for (const key of Object.keys(res)) {
      if (this.data.resources[key] == null) continue;
      this.data.resources[key] += res[key];
    }
    if (res.crystals) this.data.stats.crystals += res.crystals;
  }

  addResources(res = {}) {
    this.grantResources(res);
    this.save();
  }

  canAfford(cost) {
    const missing = {};
    let ok = true;
    for (const [k, v] of Object.entries(cost)) {
      if ((this.data.resources[k] ?? 0) < v) { ok = false; missing[k] = v - (this.data.resources[k] ?? 0); }
    }
    return { ok, missing };
  }

  spend(cost) {
    if (!this.canAfford(cost).ok) return false;
    for (const [k, v] of Object.entries(cost)) this.data.resources[k] -= v;
    this.save();
    return true;
  }

  /* ---------- upgrades ---------- */
  level(key) { return this.data.upgrades[key] ?? 0; }

  nextCost(key) {
    const def = UPGRADE_DEFS[key];
    if (!def) return null;
    const lvl = this.level(key);
    if (lvl >= def.max) return null;
    return def.cost(lvl);
  }

  buyUpgrade(key) {
    const def = UPGRADE_DEFS[key];
    if (!def) return false;
    const lvl = this.level(key);
    if (lvl >= def.max) return false;
    const cost = def.cost(lvl);
    if (!this.spend(cost)) return false;
    this.data.upgrades[key] = lvl + 1;
    this.save();
    return true;
  }

  /* ---------- derived ship stats ---------- */
  maxSpeed() { return 68 + (this.level('engine') - 1) * 6; }
  cruiseSpeed() { return 42 + (this.level('engine') - 1) * 4; }
  maneuverSpeed() { return 20 + (this.level('engine') - 1) * 1.5; }
  minSpeed() { return 14; }
  accel() { return 190 + (this.level('maneuver') - 1) * 38; }
  strafeMax() { return 54 + (this.level('maneuver') - 1) * 8; }
  shieldMax() { return 100 + (this.level('shield') - 1) * 28; }
  shieldRegen() { return 1.4 + (this.level('shield') - 1) * 0.55; }
  energyMax() { return 100 + (this.level('booster') - 1) * 8; }
  energyRegen() { return 5.5 + (this.level('booster') - 1) * 0.8; }
  boostPower() { return 1.55 + (this.level('booster') - 1) * 0.1; }
  radarRange() { return 330 + (this.level('sensors') - 1) * 85; }
  repairDuration() { return Math.max(4.5, 6.5 - (this.level('repair') - 1) * 0.5); }
  ionDamage() { return 34 + (this.level('ionPower') - 1) * 11; }
  ionDrain() { return 26 - (this.level('ionEfficiency') - 1) * 3.2; }
  nukeMax() { return 2 + this.level('nukeCapacity'); }
  nukeReload() { return Math.max(2.5, 6.2 - (this.level('nukeCapacity') - 1) * 0.9); }
  lockRange() { return 300 + (this.level('targeting') - 1) * 60; }
  ionRange() { return 240 + (this.level('targeting') - 1) * 25; }

  /* ---------- mission ---------- */
  startMission(nickname) {
    this.nickname = nickname;
    this.data.started = true;
    this.data.checkpoint = 0;
    this.data.zone = 0;
    this.data.highestZone = 0;
    this.data.endingSeen = false;
    this.data.chapter1Complete = false;
    this.data.zoneStars = [0, 0, 0, 0, 0, 0];
    this.data.zoneBestTimes = [null, null, null, null, null, null];
    this.data.claimedCheckpoints = [];
    this.data.lastCheckpoint = null;
    this.data.midCheckpoint = null;
    this.data.commsLog = [];
    this.data.narrative = DEFAULT_NARRATIVE();
    this.data.resources = { crystals: 0, materials: 0, data: 0, samples: 0 };
    this.data.hull = 100;
    this.data.resumeHull = 100;
    this.data.upgrades = {
      engine: 1, shield: 1, maneuver: 1, sensors: 1, booster: 1, repair: 1,
      ionPower: 1, ionEfficiency: 1, nukeCapacity: 1, targeting: 1,
    };
    this.data.stats.runs += 1;
    this.save();
  }

  unlockScience(id, options = {}) {
    if (!id || this.data.science.includes(id)) return false;
    this.data.science.push(id);
    this.data.stats.scans += 1;
    const entry = SCIENCE.find((s) => s.id === id);
    if (options.diary !== false) {
      this.addDiary({
        kind: 'science',
        title: entry ? `Analisi completata: ${entry.title}` : 'Analisi scientifica completata',
        text: entry ? `${entry.kind}. Dati e significato archiviati nel terminale scientifico.` : 'I dati sono stati archiviati.',
      });
    }
    this.save();
    return true;
  }

  unlockLog(id) {
    if (!id || this.data.logs.includes(id)) return false;
    this.data.logs.push(id);
    this.data.stats.logsFound += 1;
    const entry = LOGS.find((l) => l.id === id);
    this.addDiary({
      kind: 'log',
      title: entry ? `Registrazione recuperata: ${entry.title}` : 'Registrazione recuperata',
      text: entry ? entry.text : 'Il contenuto è disponibile nell\'archivio delle registrazioni.',
    });
    this.save();
    return true;
  }

  /**
   * Politica stelle: valutazione del singolo passaggio (integrità, scansioni,
   * asteroidi evitati). Il salvataggio conserva sempre il risultato migliore.
   */
  checkpointStars(results = {}) {
    const integrity = Number.isFinite(Number(results.integrity)) ? Number(results.integrity) : 1;
    const scans = Number(results.scans) || 0;
    const avoided = Number(results.avoided) || 0;
    let stars = 1;
    if (integrity > 0.45 && (scans >= 1 || avoided > 12)) stars = 2;
    if (integrity > 0.7 && scans >= 2 && avoided > 20) stars = 3;
    return stars;
  }

  /**
   * Transazione unica di fine settore: progressione, ricompensa, scafo,
   * stelle, tempo migliore, diario e riepilogo vengono scritti con un solo
   * setItem. Se il salvataggio fallisce, la memoria torna allo stato
   * precedente e il chiamante può mostrare l'errore senza lasciare un
   * checkpoint a metà.
   */
  commitCheckpoint(zoneIdx, results = {}) {
    const idx = Math.max(0, Math.min(ZONES.length - 1, Number(zoneIdx) || 0));
    const before = JSON.parse(JSON.stringify(this.data));
    const integrity = Math.max(0, Math.min(1, Number(results.integrity) || 0));
    const scans = Number(results.scans) || 0;
    const avoided = Number(results.avoided) || 0;
    const runStars = this.checkpointStars({ integrity, scans, avoided });
    const replay = !!results.replay;
    const final = !!results.final && !replay;
    const time = Math.max(0, Number(results.time) || 0);
    const previousBestTime = this.data.zoneBestTimes?.[idx];
    const bestTime = previousBestTime == null ? time : Math.min(previousBestTime, time);
    const newTimeRecord = previousBestTime == null || time < previousBestTime - 0.001;
    const previousStars = this.data.zoneStars?.[idx] || 0;
    const bestStars = Math.max(previousStars, runStars);
    const alreadyClaimed = (this.data.claimedCheckpoints || []).includes(idx);
    let reward = null;

    try {
      this.data.zoneStars[idx] = bestStars;
      this.data.zoneBestTimes[idx] = bestTime;
      if (!replay) {
        // Salva l'integrità reale del checkpoint: è il valore con cui si riparte
        // dopo una distruzione, non lo 0 scritto al momento dell'esplosione.
        this.data.resumeHull = Math.max(1, Math.min(100, Math.round(integrity * 100)));
        if (Number.isFinite(Number(results.hull))) {
          this.data.hull = Math.max(1, Math.min(100, Math.round(Number(results.hull))));
        }
        this.data.checkpoint = Math.min(TOTAL_CHECKPOINTS, Math.max(this.data.checkpoint, idx + 1));
        this.data.zone = Math.max(this.data.zone, Math.min(ZONES.length - 1, idx + 1));
        this.data.highestZone = Math.max(this.data.highestZone, Math.min(ZONES.length - 1, idx + 1));
        this.ensureNarrative().chapter = Math.max(this.data.narrative.chapter || 1, Math.min(6, idx + 1));
        this.data.midCheckpoint = null;
      }
      this.recordDiary({
        kind: 'sector',
        title: `${replay ? 'Settore rigiocato' : 'Settore completato'}: ${ZONES[idx]?.title || 'A.F.-01'}`,
        text: replay
          ? `Checkpoint ${String(idx + 1).padStart(2, '0')} raggiunto in replay. Nessun premio duplicato.`
          : `Checkpoint ${String(idx + 1).padStart(2, '0')} raggiunto. Dati di volo trasmessi alla base.`,
        zone: ZONES[idx]?.name,
        chapter: Math.min(6, idx + 1),
      });

      // La ricompensa checkpoint è una tantum per settore, anche se il
      // giocatore rigioca il capitolo. Scienza e relitti hanno già i propri
      // guardiani di unicità.
      if (!replay && !alreadyClaimed && results.reward && Object.keys(results.reward).length) {
        reward = { ...results.reward };
        this.grantResources(reward);
        this.data.claimedCheckpoints.push(idx);
      }

      if (final) {
        this.data.chapter1Complete = true;
        this.data.endingSeen = true;
        this.data.checkpoint = TOTAL_CHECKPOINTS;
        this.recordDiary({
          kind: 'sector',
          title: 'Campagna A.F.-01 completata',
          text: 'Il Faro è stato raggiunto. Il secondo segnale resta oltre Giove.',
          zone: 'IL FARO',
          chapter: 6,
        });
      }

      const summary = results.summary ? {
        ...results.summary,
        checkpoint: this.data.checkpoint,
        progress: Math.round(this.progress * 100),
        resources: { ...this.data.resources },
        stars: this.data.zoneStars.reduce((a, b) => a + b, 0),
        integrity: Math.round(integrity * 100),
        starsThisRun: runStars,
        bestTime,
      } : null;
      this.data.lastCheckpoint = {
        zoneIdx: idx,
        stars: bestStars,
        runStars,
        time,
        bestTime,
        newTimeRecord,
        replay,
        final,
        reward,
        alreadyClaimed,
        summary,
        at: Date.now(),
      };

      if (!this.save()) {
        this.data = before;
        return {
          ok: false,
          error: this.lastSaveError?.error || new Error('Salvataggio checkpoint non riuscito.'),
          stars: previousStars,
          runStars,
          bestTime: previousBestTime,
          replay,
          reward: null,
        };
      }

      return {
        ok: true,
        stars: bestStars,
        previousStars,
        runStars,
        time,
        bestTime,
        newTimeRecord,
        replay,
        final,
        reward,
        alreadyClaimed,
        summary,
        payload: { ...this.data.lastCheckpoint },
      };
    } catch (err) {
      this.data = before;
      this.reportSaveError(err);
      return {
        ok: false,
        error: err,
        stars: previousStars,
        runStars,
        bestTime: previousBestTime,
        replay,
        reward: null,
      };
    }
  }

  /** Compatibilità con i chiamanti precedenti: restituisce le stelle migliori. */
  completeCheckpoint(zoneIdx, results = {}) {
    const result = this.commitCheckpoint(zoneIdx, results);
    return result.ok ? result.stars : (this.data.zoneStars[zoneIdx] || 1);
  }

  finishCampaign() {
    const idx = ZONES.length - 1;
    const result = this.commitCheckpoint(idx, {
      integrity: 1,
      scans: 0,
      avoided: 0,
      time: 0,
      final: true,
    });
    return result.ok;
  }

  markEndingSeen() {
    if (this.data.endingSeen) return true;
    const before = JSON.parse(JSON.stringify(this.data));
    this.data.endingSeen = true;
    if (this.save()) return true;
    this.data = before;
    return false;
  }

  /**
   * Piano di ingresso esplicito: ripresa dal checkpoint, briefing mancante,
   * ending o rientro nella schermata finale. Il replay è scelto a parte.
   */
  resumePlan() {
    if (this.data.chapter1Complete || this.data.checkpoint >= TOTAL_CHECKPOINTS) {
      if (!this.hasBriefing(6)) return { kind: 'briefing-finale', chapter: 6 };
      if (!this.data.endingSeen) return { kind: 'ending' };
      return { kind: 'finale' };
    }
    const chapter = Math.min(6, this.data.checkpoint);
    if (chapter > 0 && !this.hasBriefing(chapter)) {
      return { kind: 'briefing', chapter, zone: this.resumeZone() };
    }
    return { kind: 'resume', zone: this.resumeZone() };
  }

  isZoneUnlocked(idx) {
    return idx <= this.data.highestZone || idx === 0;
  }

  /** Zone index from which to resume. */
  resumeZone() {
    return Math.min(ZONES.length - 1, this.data.checkpoint);
  }

  summary() {
    const totalStars = this.data.zoneStars.reduce((a, b) => a + b, 0);
    return {
      nickname: this.nickname,
      checkpoint: this.data.checkpoint,
      zone: ZONES[Math.min(this.data.zone, ZONES.length - 1)]?.name ?? ZONES[0].name,
      progress: Math.round(this.progress * 100),
      resources: { ...this.data.resources },
      stars: totalStars,
      stats: { ...this.data.stats },
      science: this.data.science.length,
      logs: this.data.logs.length,
    };
  }
}

export const gameState = new GameState();
