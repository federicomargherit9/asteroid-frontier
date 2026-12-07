/* =========================================================
   SESSION — ciclo di gioco, obiettivi, checkpoint, eventi
   ========================================================= */
import * as THREE from 'three';
import { ZONES, fmt, RESOURCE_NAMES, LOGS, SCIENCE } from '../core/story.js';
import { pickNarrativeEvent, narrativeSnapshot } from '../core/narrative.js';
import { keyLabel } from '../core/bindings.js';
import { Effects } from './effects.js';
import { World } from './world.js';
import { Hazards } from './hazards.js';
import { Weapons } from './weapons.js';
import { Ship } from './ship.js';
import { selectBolideThreat } from './bolideWarning.js';

const ZONE_TOTAL = ZONES.reduce((a, z) => a + z.length, 0);
const SCAN_DURATION = 8;

/** Spezza il testo scientifico in scoperte progressive, una per frase. */
function scienceFindings(entry) {
  const text = String(entry?.text || '').trim();
  if (!text) return [];
  const parts = text.match(/[^.!?]+[.!?]+/g) || [text];
  return parts.map((p) => p.trim()).filter(Boolean);
}

export class GameSession {
  constructor({ engine, state, input, audio, hud, callbacks = {}, seed = 0xA57E2167 }) {
    this.engine = engine;
    this.state = state;
    this.input = input;
    this.audio = audio;
    this.hud = hud;
    this.callbacks = callbacks;
    this.seed = seed >>> 0;

    this.effects = new Effects(engine.scene);
    this.world = new World(engine, state, this.effects);
    this.hazards = new Hazards(engine, this.world, state, this.effects, audio);
    this.ship = new Ship(engine, state);
    this.weapons = new Weapons(engine, this.world, this.ship, state, this.effects, audio);

    this.active = false;
    this.paused = false;
    this.dead = false;
    this.deathHandled = false;
    this.cockpit = false;
    this.zoneIdx = 0;
    this.zone = ZONES[0];
    this.intent = 'resume';
    this.progress = 0;
    this.missionProgress = 0;
    this.nearestDistance = 999;
    this.resetScanState();
    this.bolideNear = null;
    this.bolideThreat = null;
    this.bolideWarningAt = null;
    this.bolideWarningLead = null;
    this.selectedTarget = null;
    this.selectionLock = 0;
    this.approachActive = false;
    this.recoveryTarget = null;
    this.zoneTime = 0;
    this.avoided = 0;
    this.scans = 0;
    this.msgCooldown = 0;
    this.objective = '';
    this.nextCheckpointName = '';
    this.checkpointActive = false;
    this.firedIntro = new Set();
    this.ambientFired = new Set();
    this.tutorialShown = new Set();
    this.midCheckpointDone = false;
    this.checkpointCommitArgs = null;
    this.checkpointSaveFailed = false;
    this.droneAlerted = false;
    this.anomalyIntensity = 0;
    this.resumeDistance = 0;
    this.docking = false;
    this._stationTarget = null;
    this.repairActive = false;
    this.repairTime = 0;
    this.repairDuration = 6.5;
    this.repairCostReserved = null;
    this.repairPreviewOpen = false;
    this.repairRate = 1;
    this.repairOutcome = null;
    this.scanLatched = false;
    this.scanProgressByTarget = new Map();
    this._energyLocked = false;
    this._shieldSound = false;
    this.activeHazards = [];
    this.hideWorld();
    this.hud.hide();
  }

  resetScanState() {
    this.scanProgress = 0;
    this.scanTarget = null;
    this.scanHint = '';
    this.scanTitle = '';
    this.scanPhase = '';
    this.scanPrompt = false;
    this.scanFxTimer = 0;
    this.scanParts = [];
    this.scanRevealed = 0;
    this.scanObject = null;
    this.scanKind = '';
    this.scanReport = null;
    this.scanReportTimer = 0;
    this.scanLatched = false;
  }

  /* ---------------- lifecycle ---------------- */
  start(zoneIdx = 0, resumeDistance = null, options = {}) {
    const idx = Math.max(0, Math.min(ZONES.length - 1, zoneIdx));
    const intent = options.intent || 'resume';
    const restoreHull = !!options.restoreHull;
    const resume = intent === 'replay'
      ? 0
      : (resumeDistance == null ? this.state.midCheckpointFor(idx) : resumeDistance);
    this.zoneIdx = idx;
    this.zone = ZONES[idx];
    this.intent = intent;
    this.seed = (options.seed ?? this.seed) >>> 0;
    this.resumeDistance = Math.max(0, Math.min(this.zone.length - 100, resume));
    this.active = true;
    this.paused = false;
    this.dead = false;
    this.deathHandled = false;
    this.checkpointActive = false;
    this.progress = 0;
    const mid = intent !== 'replay' ? this.state.data.midCheckpoint : null;
    const resumedFromMid = !!mid
      && mid.zone === idx
      && Math.abs(this.resumeDistance - Number(mid.distance || 0)) < 1;
    // Il tempo del settore non riparte da zero quando si riprende da un boa:
    // il record deve rappresentare l'intero settore, non solo la metà finale.
    this.zoneTime = resumedFromMid ? Math.max(0, Number(mid.time) || 0) : 0;
    this.avoided = 0;
    this.scans = 0;
    this.resetScanState();
    this.bolideNear = null;
    this.bolideThreat = null;
    this.bolideWarningAt = null;
    this.bolideWarningLead = null;
    this.selectedTarget = null;
    this.selectionLock = 0;
    this.approachActive = false;
    this.recoveryTarget = null;
    this.nearestDistance = 999;
    this.firedIntro = new Set();
    this.ambientFired = new Set();
    this.tutorialShown = new Set();
    this.midCheckpointDone = false;
    this.checkpointCommitArgs = null;
    this.checkpointSaveFailed = false;
    this.droneAlerted = false;
    this.anomalyIntensity = 0;
    this.docking = false;
    this._stationTarget = null;
    this.repairActive = false;
    this.repairTime = 0;
    this.repairDuration = this.state.repairDuration();
    this.repairCostReserved = null;
    this.repairPreviewOpen = false;
    this.repairRate = 1;
    this.repairOutcome = null;
    this.scanLatched = false;
    this.scanProgressByTarget.clear();
    this._energyLocked = false;
    this._shieldSound = false;
    this.activeHazards = [];
    this.msgCooldown = 0;
    this.objective = this.zone.objective;
    this.nextCheckpointName = this.zone.checkpoint.name;
    this.lastZone = false;
    this.narrativeEvent = pickNarrativeEvent(idx, narrativeSnapshot(this.state));

    this.engine.setZone(idx, false);
    this.engine.menuGroup.visible = false;
    this.engine.menuActive = false;
    this.showWorld();

    const startProgress = this.resumeDistance / this.zone.length;
    this.world.setSeed(this.seed);
    this.hazards.setSeed(this.seed);
    this.ship.setSeed(this.seed);
    this.world.reset(idx, this.resumeDistance);
    this.hazards.reset(idx, startProgress);
    this.ship.reset(-this.resumeDistance, idx);
    // Lo scafo non si ripara ai checkpoint: si conserva tra un settore e
    // l'altro. Dopo una distruzione il salvataggio contiene 0: in quel caso
    // riparto dall'integrità registrata al checkpoint, mai da 1.
    const savedHull = Number(this.state.data.hull);
    const fallbackHull = Number(this.state.data.resumeHull);
    const validHull = (value) => (Number.isFinite(value) && value > 0 ? value : null);
    const spawnHull = restoreHull
      ? (validHull(fallbackHull) ?? 100)
      : (validHull(savedHull) ?? validHull(fallbackHull) ?? 100);
    this.ship.hull = Math.max(1, Math.min(100, spawnHull));
    // Un replay non deve riscrivere lo scafo della campagna: lo stato di
    // ripresa appartiene al checkpoint di frontiera, non alla partita libera.
    if (intent !== 'replay') {
      this.state.data.hull = this.ship.hull;
      // Il ripristino dopo una perdita di contesto deve essere durevole:
      // se la pagina viene ricaricata subito dopo, vale l'integrità del
      // checkpoint, non lo scafo provvisorio della sessione persa.
      if (restoreHull) this.state.save();
    }
    this.ship.applyCosmetics(this.state.data.cosmetics);
    this.weapons.reset();
    this.effects.clear();
    this.effects.points.visible = true;

    this.cockpit = false;
    this.ship.setCockpit(false);
    this.hud.reset();
    this.hud.show();
    this.hud.setCockpit(false, null);
    this.audio.setMusicMode('ambient');
    this.audio.setEngine(0.4, false, true);

    this.missionProgress = (this.zoneOffset(idx) + this.resumeDistance) / ZONE_TOTAL;
    this.zone.intro.forEach((line, i) => { if (line.at <= startProgress) this.firedIntro.add(i); });
    (this.zone.ambient || []).forEach((line, i) => { if (line.at <= startProgress) this.ambientFired.add(i); });
    this.midCheckpointDone = startProgress >= 0.5;
    this.hud.setTutorialAction([], null);
    this.snapCamera();
    this.updateHudOnce();
    this.hud.toast(`${this.zone.name} · ${(this.zone.length / 100).toFixed(0)} KM`, '', 3.2);
    if (this.resumeDistance > 0) {
      this.say('ORION', `Ripresa dal checkpoint intermedio, comandante {name}. Rotta ripristinata; lo scafo resta nello stato dell'ultimo salvataggio.`, 5, 1);
    }
  }

  zoneOffset(idx) {
    let sum = 0;
    for (let i = 0; i < idx; i += 1) sum += ZONES[i].length;
    return sum;
  }

  showWorld() {
    this.ship.model.visible = true;
    this.world.asteroidGroup.visible = true;
    this.world.pickupGroup.visible = true;
    this.world.poiGroup.visible = true;
    this.hazards.group.visible = true;
    this.effects.points.visible = true;
    this.weapons.beamGroup.visible = false;
  }

  hideWorld() {
    if (this.ship) this.ship.model.visible = false;
    if (this.world) {
      this.world.asteroidGroup.visible = false;
      this.world.pickupGroup.visible = false;
      this.world.poiGroup.visible = false;
    }
    if (this.hazards) {
      this.hazards.group.visible = false;
      if (this.hazards.drone?.mesh) this.hazards.drone.mesh.visible = false;
    }
    if (this.effects) this.effects.points.visible = false;
    if (this.weapons) {
      this.weapons.beamGroup.visible = false;
      this.weapons.torpedoes.forEach((t) => { t.mesh.visible = false; });
    }
  }

  stop() {
    this.active = false;
    this.paused = false;
    this.effects.setScanBeam(null, null, 0);
    this.hideWorld();
    this.hud.hide();
    this.audio.stopBeam();
    this.audio.setEngine(0, false, false);
    this.flushStats();
  }

  setPaused(p) {
    this.paused = p;
    if (p) {
      this.scanLatched = false;
      this.saveScanProgress();
      this.audio.stopBeam();
      this.weapons.ionActive = false;
      this.weapons.beamGroup.visible = false;
      this.effects.setScanBeam(null, null, 0);
      this.ship.scanning = false;
      this.audio.setEngine(0, false, false);
      // In pausa non si sentono motori e brusii: torna la partitura epica
      // del menu, così lo spazio resta leggibile anche fuori dal volo.
      this.audio.setMusicMode('menu');
    } else {
      this.audio.setEngine(0.4, false, true);
      this.audio.setMusicMode('ambient');
    }
  }

  /* ---------------- controls ---------------- */
  key(action) {
    return keyLabel(this.input.codesFor(action)[0] || '');
  }

  readControls() {
    return {
      x: this.input.axisX,
      y: (this.state.data.settings.invertY ? -1 : 1) * this.input.axisY,
      throttle: this.input.accelInput,
      emergency: this.input.accelerateHeld,
      maneuver: this.input.maneuverHeld,
      boost: this.input.boostHeld,
      shield: this.input.shieldHeld,
      ion: this.input.ionHeld && !this.repairActive,
      stabilize: this.input.stabilizeHeld,
      repair: this.repairActive,
      anomaly: null,
    };
  }

  handleActions() {
    if (this.input.consume('repair')) {
      this.toggleRepair();
      return;
    }
    if (this.repairActive) return;
    if (this.input.consume('nuke')) this.fireNuke();
    if (this.input.consume('cockpit')) this.toggleCockpit();
    if (this.input.consume('target')) this.cycleTarget();
    if (this.input.consume('approach')) this.toggleApproach();
  }

  say(speaker, text, duration = 6, priority = 0) {
    const clean = fmt(String(text || ''), this.state.nickname).trim();
    if (!clean) return;
    this.hud.comms(speaker, clean, duration, priority);
    const recent = this.state.data.commsLog.slice(-4);
    if (!recent.some((entry) => entry.text === clean)) {
      this.state.logComms({ speaker, text: clean, zone: this.zone?.name || '' });
    }
  }

  /** Contatto virtuale per la stazione di fine settore (attracco). */
  stationTarget() {
    const station = this.world.station;
    if (!station) return null;
    if (!this._stationTarget || this._stationTarget.mesh !== station) {
      this._stationTarget = {
        mesh: station,
        type: 'station',
        isStation: true,
        name: this.zone.checkpoint.name,
        alive: true,
        sci: false,
        big: false,
        scanned: false,
      };
    }
    return this._stationTarget;
  }

  targetLabel(target) {
    if (!target) return { kind: '—', name: '—', action: '' };
    const approachKey = this.key('approach');
    const scanKey = this.key('scan');
    const orbiting = this.ship.orbiting && this.ship.approachTarget === target;
    const approaching = this.ship.approachTarget === target && !orbiting;
    if (target.isStation) {
      return {
        kind: approaching ? 'ATTRAZZO IN CORSO' : 'ATTRAZZO',
        name: target.name || 'STAZIONE',
        action: approaching ? `${approachKey} · ANNULLA ATTRAZZO` : `${approachKey} · ATTRAZZO ASSISTITO`,
      };
    }
    if (target.type === 'drone') {
      return {
        kind: orbiting ? 'OSTILE · IN ORBITA' : 'OSTILE · AGGANCIATO',
        name: 'DRONE SENTINELLA',
        action: orbiting ? `${approachKey} · LASCIA L'ORBITA · F IONICO` : `${approachKey} · AVVICINA E ORBITA · F IONICO`,
      };
    }
    if (target.type === 'bolide') {
      return { kind: 'BOLIDE · TRAIETTORIA INSTABILE', name: 'BOLIDE INCANDESCENTE', action: 'MANOVRA EVASIVA · SCHIVA' };
    }
    if (target.sci) {
      const entry = SCIENCE.find((s) => s.id === target.scanId);
      if (target.scanned) {
        return {
          kind: orbiting ? 'SCIENZA · IN ORBITA' : 'SCIENZA · ANALIZZATO',
          name: entry?.title || 'CORPO SCIENTIFICO',
          action: orbiting ? `${approachKey} · LASCIA L'ORBITA · ${scanKey} NESSUNA ANALISI` : `${approachKey} · ORBITA ASSISTITA`,
        };
      }
      const behind = target.mesh.position.z > this.ship.pos.z + 40;
      const needsRecovery = behind && target.mesh.position.distanceTo(this.ship.pos) > 130;
      return {
        kind: orbiting ? 'SCIENZA · IN ORBITA' : needsRecovery ? 'SCIENZA · CORPO SUPERATO' : 'SCIENZA · PRIORITARIO',
        name: entry?.title || 'CORPO SCIENTIFICO',
        action: orbiting
          ? `${scanKey} · SCANSIONE ${Math.round(this.scanProgress * 100)}% · ${approachKey} PER USCIRE`
          : needsRecovery
            ? `${approachKey} · MANOVRA DI RECUPERO`
            : `${approachKey} · AVVICINA E ORBITA · ${scanKey} SCANSIONA`,
      };
    }
    return {
      kind: orbiting ? 'ROCCIA · IN ORBITA' : target.big ? 'ROCCIA MAGGIORE' : 'ASTEROIDE',
      name: target.big ? 'ASTEROIDE MAGGIORE' : 'ASTEROIDE',
      action: orbiting ? `${approachKey} · LASCIA L'ORBITA` : `${approachKey} · AVVICINA E ORBITA`,
    };
  }

  /** Corpo scientifico non ancora analizzato più vicino, entro una portata. */
  nearestScienceTarget(maxDistance = Infinity, includeBehind = false) {
    let best = null;
    let bestD = maxDistance;
    for (const a of this.world.sciTargets) {
      if (!a.alive || a.scanned) continue;
      // Normalmente scelgo solo ciò che è davanti alla nave. La manovra di
      // recupero può però considerare anche i corpi già superati.
      if (!includeBehind && a.mesh.position.z > this.ship.pos.z + 60) continue;
      const d = a.mesh.position.distanceTo(this.ship.pos);
      if (d < bestD) { bestD = d; best = a; }
    }
    return best;
  }

  /**
   * I corpi scientifici hanno priorità nel puntamento: appena uno entra
   * nella portata dei sensori viene selezionato, così R porta subito in
   * orbita senza dover ciclare i contatti.
   */
  updateSciencePriority() {
    if (this.repairActive || this.selectionLock > 0) return;
    // Durante orbita o analisi non si cambia bersaglio: l'orbita resta
    // stabile anche dopo aver completato una scoperta. T può comunque
    // agganciare un altro corpo senza interrompere l'orbita.
    if (this.ship.orbiting || this.ship.scanning) return;
    // La stazione di fine settore ha la precedenza quando è vicina: l'attracco
    // non deve restare bloccato da un corpo scientifico già superato.
    const station = this.stationTarget();
    if (!this.selectedTarget && station
      && station.mesh.position.distanceTo(this.ship.pos) < this.state.radarRange() * 0.8) {
      this.setSelected(station);
      this.hud.toast('STAZIONE IN PORTATA · AUTO-AGGANCIO', 'good', 2.8);
      return;
    }
    const nearest = this.nearestScienceTarget(680);
    if (!nearest) {
      // Auto-aggancio della stazione: appena entra in portata il contatto di
      // attracco viene proposto, senza costringere a ciclare le rocce.
      if (!this.selectedTarget && station
        && station.mesh.position.distanceTo(this.ship.pos) < this.state.radarRange() * 0.8) {
        this.setSelected(station);
        this.hud.toast('STAZIONE IN PORTATA · AUTO-AGGANCIO', 'good', 2.8);
      }
      return;
    }
    if (this.selectedTarget === nearest) return;
    const sel = this.selectedTarget;
    const keep = sel && sel.alive !== false && (sel.isStation || sel.type === 'drone' || (sel.sci && !sel.scanned));
    if (keep) return;
    this.setSelected(nearest);
    const entry = SCIENCE.find((s) => s.id === nearest.scanId);
    this.hud.toast(`BERSAGLIO PRIORITARIO · ${(entry?.title || 'CORPO SCIENTIFICO').toUpperCase()}`, 'good', 3);
  }

  /**
   * Un drone in portata è sempre il bersaglio preferito: il giocatore deve
   * poterlo abbattere senza dover ciclare i contatti. Durante una scansione
   * o un'orbita non interrompo l'analisi; il cannone lo aggancia comunque.
   */
  updateDronePriority() {
    const drone = this.hazards.drone;
    const sel = this.selectedTarget;
    if (sel?.type === 'drone' && sel.alive === false) this.setSelected(null);
    if (!drone?.alive) return false;
    if (this.selectionLock > 0) return true;
    const distance = drone.mesh.position.distanceTo(this.ship.pos);
    if (distance > 520) return false;
    if (!this.ship.scanning && !this.ship.orbiting && this.selectedTarget !== drone) {
      this.setSelected(drone);
    }
    return true;
  }

  /** Contatti selezionabili dal radar e con T. */
  radarTargets() {
    const byDistance = (a, b) => a.mesh.position.distanceTo(this.ship.pos) - b.mesh.position.distanceTo(this.ship.pos);
    // Ordine di priorità: ostili, scienza, rocce vicine e stazione.
    const list = [];
    if (this.hazards.drone?.alive) list.push(this.hazards.drone);
    list.push(...this.world.sciTargets
      .filter((a) => a.alive)
      .sort((a, b) => (a.scanned ? 1 : 0) - (b.scanned ? 1 : 0) || byDistance(a, b)));
    // Qualunque asteroide può essere agganciato e orbitato: includo i più
    // vicini (oltre ai maggiori) senza rendere infinito il ciclo di T.
    const rocks = this.world.obstacles
      .filter((a) => a.alive && a.type === 'asteroid' && !a.sci)
      .sort(byDistance)
      .filter((a) => a.big || a.mesh.position.distanceTo(this.ship.pos) < 380)
      .slice(0, 8);
    list.push(...rocks);
    const station = this.stationTarget();
    if (station) list.push(station);
    return list;
  }

  targetInfo() {
    const target = this.selectedTarget;
    if (!target || target.alive === false) return null;
    const label = this.targetLabel(target);
    const distance = target.mesh ? target.mesh.position.distanceTo(this.ship.pos) : 0;
    const range = this.state.radarRange();
    const orbiting = this.ship.orbiting && this.ship.approachTarget === target;
    const ahead = !!target.mesh && target.mesh.position.z < this.ship.pos.z - 8;
    // ETA stimata con la velocità attuale: è un dato di rotta, non una
    // promessa. Per i corpi superati resta disponibile la manovra di recupero.
    const eta = orbiting
      ? 0
      : ahead
        ? Math.max(0, (distance - 60) / Math.max(1, this.ship.speed))
        : null;
    return {
      ...label,
      distance,
      range,
      inRange: distance <= range,
      atEdge: distance > range,
      nearEdge: distance <= range && distance > range * 0.92,
      eta,
      orbiting,
    };
  }

  setSelected(target, manual = false) {
    const next = target && target.alive !== false ? target : null;
    // Cambiare bersaglio con T non deve interrompere un'orbita in corso:
    // il corpo orbitato resta approachTarget, il bersaglio serve al cannone.
    this.selectedTarget = next;
    this.selectionLock = manual && next ? 4 : 0;
    if (!this.selectedTarget) return;
    const label = this.targetLabel(this.selectedTarget);
    if (this.selectedTarget.type === 'drone') {
      this.say('ORION', 'Drone ostile agganciato. Cannone ionico o carica nucleare per abbatterlo; R per portarlo in orbita assistita.', 4.5, 1);
      this.hud.toast('BERSAGLIO · DRONE · F IONICO · G NUCLEARE', 'danger', 2.8);
    } else if (this.selectedTarget.isStation) {
      this.hud.toast('BERSAGLIO · STAZIONE · R PER L\'ATTRAZZO', 'good', 2.8);
      this.say('ORION', 'Stazione agganciata. R avvia l\'attracco assistito: riduco la spinta e allineo la nave.', 4.5, 1);
    } else if (this.selectedTarget.sci) {
      this.say('BASE DI CONTROLLO', 'Corpo scientifico agganciato. R per l\'avvicinamento e l\'orbita, E per la scansione.', 5, 1);
      this.hud.toast(`BERSAGLIO · ${label.name.toUpperCase()} · R ORBITA · E SCANSIONE`, 'good', 2.6);
    } else {
      this.hud.toast(`BERSAGLIO · ${label.name} · R PER L'ORBITA`, '', 2);
    }
  }

  cycleTarget() {
    const candidates = this.radarTargets();
    if (!candidates.length) {
      this.hud.toast('NESSUN CONTATTO UTILE SUL RADAR', 'warn', 1.8);
      return;
    }
    // L'ordine è già per priorità: prima i droni, poi la scienza.
    const idx = candidates.indexOf(this.selectedTarget);
    this.setSelected(candidates[(idx + 1) % candidates.length], true);
  }

  selectRadarAt(nx, ny) {
    const range = this.state.radarRange();
    const wx = this.ship.pos.x + nx * range;
    const wz = this.ship.pos.z + ny * range;
    const candidates = this.radarTargets();
    let best = null;
    let bestD = Math.max(58, range * 0.17);
    for (const a of candidates) {
      const d = Math.hypot(a.mesh.position.x - wx, a.mesh.position.z - wz);
      if (d < bestD) { bestD = d; best = a; }
    }
    if (best) this.setSelected(best, true);
    else this.hud.toast('NESSUN CONTATTO IN QUEL PUNTO · T PER CICLARE', 'warn', 1.6);
  }

  toggleApproach() {
    if (this.recoveryTarget) return;
    const current = this.ship.approachTarget;
    // R è sempre il comando di uscita: chiude attracco, avvicinamento o
    // orbita in corso, qualunque sia il bersaglio selezionato con T.
    if (current) {
      const wasOrbit = this.ship.orbiting;
      const wasStation = !!current.isStation;
      this.scanLatched = false;
      this.saveScanProgress();
      this.ship.clearApproach();
      this.approachActive = false;
      this.hud.toast(wasStation ? 'ATTRAZZO ANNULLATO' : wasOrbit ? 'ORBITA LASCIATA · ROTTA LIBERA' : 'AVVICINAMENTO ANNULLATO', '', 2.2);
      return;
    }

    let target = this.selectedTarget && this.selectedTarget.alive !== false ? this.selectedTarget : null;
    if (!target) target = this.nearestScienceTarget(Math.max(760, this.state.radarRange() * 2));
    // Ultima risorsa: un corpo scientifico superato, ma ancora recuperabile.
    if (!target) target = this.nearestScienceTarget(Math.max(1500, this.state.radarRange() * 4), true);
    const station = this.stationTarget();
    if (!target && station && station.mesh.position.distanceTo(this.ship.pos) < 260) target = station;

    if (!target) {
      this.hud.toast('T · AGGANCIA UN CORPO SUL RADAR · POI R', 'warn', 2.8);
      return;
    }
    if (!this.selectedTarget) this.setSelected(target);
    if (target.sci && !target.scanned
      && target.mesh.position.z > this.ship.pos.z + 40
      && target.mesh.position.distanceTo(this.ship.pos) > 130) {
      this.beginScienceRecovery(target);
      return;
    }
    this.ship.setApproach(target);
    this.approachActive = true;
    if (target.sci) {
      const entry = SCIENCE.find((s) => s.id === target.scanId);
      this.state.noteOrbit(target.scanId, entry?.title || target.name || 'CORPO SCIENTIFICO', this.zoneIdx);
    }
    if (target.isStation) {
      this.hud.toast('ATTRAZZO ASSISTITO · ALLINEAMENTO IN CORSO', 'good', 2.8);
      this.say('ORION', 'Attracco assistito attivo. Riduco la spinta, correggo l\'assetto e porto la nave in prossimità della stazione.', 4.5, 1);
    } else if (target.sci) {
      const entry = SCIENCE.find((s) => s.id === target.scanId);
      this.hud.toast(`ORBITA ASSISTITA · ${(entry?.title || 'CORPO SCIENTIFICO').toUpperCase()}`, 'good', 3);
      this.say('ORION', 'Corpo scientifico agganciato. Correggo la rotta, riduco la spinta e inserisco l\'orbita stabile. In orbita tocca E per avviare o annullare la scansione.', 5, 1);
    } else if (target.type === 'drone') {
      this.hud.toast('ORBITA ASSISTITA · DRONE SENTINELLA', 'warn', 2.8);
      this.say('ORION', 'Orbita assistita attorno al drone. Correggo la rotta e mantengo la distanza di sicurezza; F per il cannone ionico.', 5, 1);
    } else {
      this.hud.toast('AVVICINAMENTO ASSISTITO · ORBITA STABILE', 'good', 2.8);
      this.say('ORION', 'Avvicinamento assistito attivo. Correggo la rotta e mantengo l\'orbita attorno al corpo.', 4.5, 1);
    }
  }

  /**
   * Un corpo scientifico superato non è perduto: Orion esegue una breve
   * manovra assistita e riporta la nave 420 unità dietro al corpo, da dove
   * l'avvicinamento e l'orbita tornano possibili.
   */
  beginScienceRecovery(target) {
    if (!target?.sci || !target.alive || target.scanned || this.recoveryTarget) return;
    const entry = SCIENCE.find((s) => s.id === target.scanId);
    const title = entry?.title || 'CORPO SCIENTIFICO';
    this.recoveryTarget = target;
    this.scanLatched = false;
    this.saveScanProgress();
    this.ship.clearApproach();
    this.approachActive = false;
    this.ship.scanning = false;
    this.ship.vx = 0;
    this.ship.vy = 0;
    this.ship.speed = Math.min(this.ship.speed, this.state.cruiseSpeed() * 0.5);
    this.ship.invuln = Math.max(this.ship.invuln, 3);
    this.hud.showManeuver('MANOVRA DI RECUPERO', `${title} · rientro in avvicinamento`);
    this.say('ORION', 'Corpo scientifico superato. Eseguo una manovra di recupero e riporto la nave in avvicinamento. Resti in attesa, comandante.', 6, 2);
    this.audio.sfx('ui');
    window.setTimeout(() => {
      const aborted = !this.active || this.paused || this.dead || this.checkpointActive || !target.alive || target.scanned;
      if (aborted) {
        this.recoveryTarget = null;
        this.hud.hideManeuver();
        return;
      }
      const p = target.mesh.position;
      this.ship.pos.set(p.x, p.y, p.z + 420);
      this.ship.model.position.copy(this.ship.pos);
      this.ship.vx = 0;
      this.ship.vy = 0;
      this.ship.speed = this.state.cruiseSpeed() * 0.45;
      this.setSelected(target, true);
      this.state.noteOrbit(target.scanId, title, this.zoneIdx);
      this.ship.setApproach(target);
      this.approachActive = true;
      this.snapCamera();
      this.recoveryTarget = null;
      this.hud.bossBanner('RECUPERO COMPLETATO', 2.2);
      this.hud.toast('ROTTA DI RECUPERO · AVVICINAMENTO IN CORSO', 'good', 3.2);
      this.say('ORION', 'Manovra completata. Il corpo è di nuovo davanti alla nave: mantenga l\'avvicinamento e analizzi con E.', 6, 1);
      window.setTimeout(() => this.hud.hideManeuver(), 420);
    }, 850);
  }

  /** Il corpo è passato: Orion propone esplicitamente il recupero. */
  onSciencePassed(ast) {
    if (!ast || ast.scanned || ast.sciPassedNotified) return;
    ast.sciPassedNotified = true;
    const entry = SCIENCE.find((s) => s.id === ast.scanId);
    const title = entry?.title || 'CORPO SCIENTIFICO';
    const poi = this.world.pois.find((p) => p.ast === ast);
    if (poi) poi.discovered = true;
    this.hud.toast(`CORPO SCIENTIFICO SUPERATO · ${title.toUpperCase()}`, 'warn', 4.4);
    this.say('ORION', 'Corpo scientifico superato, comandante. Posso riportarla in avvicinamento: lo selezioni con T e prema R per la manovra di recupero.', 8, 1);
    if (!this.selectedTarget || this.selectedTarget.alive === false) this.setSelected(ast);
  }

  toggleCockpit() {
    this.cockpit = !this.cockpit;
    this.ship.setCockpit(this.cockpit);
    this.hud.setCockpit(this.cockpit, {
      zone: this.zone.name, speed: this.ship.speedDisplay, target: '—',
      shield: Math.round((this.ship.shield / this.ship.shieldMax) * 100),
      hull: Math.round(this.ship.hull), energy: Math.round(this.ship.energy), alert: false,
    });
    this.hud.toast(this.cockpit ? 'VISUALE COCKPIT' : 'VISUALE ESTERNA', '', 1.5);
    this.snapCamera();
  }

  /** Attracco assistito alla stazione di fine settore. */
  handleApproachDocking() {
    const target = this.ship.approachTarget;
    if (!target || !target.isStation || this.docking || this.checkpointActive) return;
    const distance = target.mesh.position.distanceTo(this.ship.pos);
    if (distance > 64) return;
    this.docking = true;
    this.ship.clearApproach();
    this.approachActive = false;
    this.ship.speed = 0;
    this.hud.bossBanner('ATTRAZZO COMPLETATO', 3);
    this.hud.toast(`${this.zone.checkpoint.name} · ATTRAZZO COMPLETATO`, 'good', 3.4);
    this.say('BASE DI CONTROLLO', 'Attracco completato, comandante {name}. La stazione è agganciata: trasferisco i dati e preparo il settore successivo.', 6, 2);
    this.audio.sfx('checkpoint');
    this.reachCheckpoint();
  }

  /* ---------------- riparazione scafo ---------------- */
  repairCost() {
    return { crystals: 6, materials: 10 };
  }

  costText(cost) {
    return `${cost.crystals}◈ · ${cost.materials}▰`;
  }

  repairPartialCost(cost = this.repairCost()) {
    return {
      crystals: Math.ceil(cost.crystals / 2),
      materials: Math.ceil(cost.materials / 2),
    };
  }

  /** La finestra è sicura quando non ci sono minacce imminenti. Non blocca
   *  l'operazione: il comandante può decidere di rischiare, ma l'HUD lo dice. */
  repairSafety() {
    const reasons = [];
    if (this.hazards.warning) reasons.push(this.hazards.warning.text || 'PERICOLO ATTIVO');
    if (this.bolideNear) reasons.push('BOLIDE IN AVVICINAMENTO');
    if (this.hazards.droneContact?.phase === 'pursuit' && this.hazards.droneContact.distance < 220) reasons.push('DRONE IN INSEGUIMENTO');
    if (this.stormActive) reasons.push('TEMPESTA DI DETRITI');
    if ((this.hazards.anomalyIntensity || 0) > 0.05) reasons.push('CAMPO GRAVITAZIONALE');
    if (this.nearestDistance < 55) reasons.push('OSTACOLO TROPPO VICINO');
    // Un solo motivo in HUD nascondeva gli effetti concorrenti: mostra la
    // combinazione, senza allungare all'infinito il pannello touch.
    const unique = [...new Set(reasons)].slice(0, 3);
    return {
      safe: unique.length === 0,
      reasons: unique,
      reason: unique.join(' · ') || 'FINESTRA SICURA',
    };
  }

  /** Un'unica fotografia per HUD e comandi: costo, disponibilità, blocco, durata. */
  repairPreview() {
    const cost = this.repairCost();
    const res = this.state.data.resources;
    const maxEnergy = this.state.energyMax();
    const energyPct = Math.min(100, Math.round((this.ship.energy / Math.max(1, maxEnergy)) * 100));
    const fullEnergy = this.ship.energy >= maxEnergy - 0.5 && !this.ship.energyLocked;
    const afford = this.state.canAfford(cost);
    const hullOk = this.ship.hull < 99.5;
    const safety = this.repairSafety();
    let reason = '';
    if (this.ship.hull >= 99.5) reason = 'SCAFO INTEGRO · NESSUNA RIPARAZIONE NECESSARIA';
    else if (!fullEnergy) reason = `ENERGIA ${energyPct}% · SERVE 100% PER RIPARARE`;
    else if (!afford.ok) {
      const missing = Object.entries(afford.missing)
        .map(([key, value]) => `${value} ${RESOURCE_NAMES[key] || key}`)
        .join(' · ');
      reason = `RISORSE INSUFFICIENTI · MANCANO ${missing}`;
    }
    return {
      cost,
      partial: this.repairPartialCost(cost),
      resources: { crystals: res.crystals, materials: res.materials },
      afford,
      energyPct,
      fullEnergy,
      hullOk,
      duration: this.state.repairDuration(),
      safety,
      canStart: hullOk && fullEnergy && afford.ok && !this.repairActive && !this.dead && !this.checkpointActive,
      reason,
      active: this.repairActive,
      rate: this.repairRate,
    };
  }

  toggleRepair() {
    if (this.repairActive) this.cancelRepair();
    else this.startRepair();
  }

  startRepair() {
    this.repairDuration = this.state.repairDuration();
    if (!this.active || this.dead || this.checkpointActive) return;
    if (this.repairActive) {
      this.cancelRepair();
      return;
    }
    const preview = this.repairPreview();
    if (!preview.canStart) {
      // Su touch il pannello è un overlay: H lo apre e lo richiude, così non
      // resta a coprire bersaglio e orbita quando la riparazione è bloccata.
      this.repairPreviewOpen = !this.repairPreviewOpen;
      this.hud.toast(preview.reason, 'warn', 3.6);
      this.audio.sfx('error');
      return;
    }
    this.repairPreviewOpen = false;
    this.repairCostReserved = preview.cost;
    this.repairActive = true;
    this.repairTime = this.repairDuration;
    this.repairRate = 1;
    this.scanLatched = false;
    this.saveScanProgress();
    this.ship.repairing = true;
    this.ship.scanning = false;
    this.ship.clearApproach();
    this.approachActive = false;
    this.hud.bossBanner('RIPARAZIONE IN CORSO', 2.8);
    this.hud.toast(`NAVE VULNERABILE · COMANDI BLOCCATI · H PER ANNULLARE · ${this.repairDuration.toFixed(1).replace('.', ',')} S`, 'warn', 4);
    this.say('ORION', 'Riparazione avviata, comandante. Tengo io la rotta: resti concentrato sullo scafo. Se l\'energia resta sopra il 90% il fermo è quello nominale; se scende, rallenta.', 6, 2);
    this.audio.sfx('ui');
  }

  updateRepair(dt) {
    if (!this.repairActive) return;
    const maxEnergy = this.state.energyMax();
    const ratio = this.ship.energy / Math.max(1, maxEnergy);
    // Soglia alta = tempo nominale; sotto la soglia il fermo si allunga.
    this.repairRate = ratio >= 0.9 ? 1 : ratio >= 0.5 ? 0.72 : 0.45;
    this.repairTime = Math.max(0, this.repairTime - dt * this.repairRate);
    if (this.ship.energy <= 0.5 || this.ship.energyLocked) {
      this.interruptRepair('ENERGIA ESAURITA');
      return;
    }
    if (this.repairTime > 0) return;
    const cost = this.repairCostReserved || this.repairCost();
    this.state.spend(cost);
    this.repairActive = false;
    this.repairCostReserved = null;
    this.repairRate = 1;
    this.ship.repairing = false;
    this.ship.hull = 100;
    if (this.intent !== 'replay') {
      this.state.data.hull = 100;
      this.state.data.resumeHull = 100;
      this.state.save();
    }
    this.hud.bossBanner('RIPARAZIONE COMPLETATA', 2.8);
    this.repairOutcome = { reason: 'COMPLETATA', cost, full: true, at: performance.now() };
    this.hud.toast(`SCAFO 100% · PAGATO ${this.costText(cost)}`, 'good', 3.4);
    this.say('ORION', 'Riparazione completata. Lo scafo è di nuovo integro: può riprendere i comandi.', 5, 1);
    this.audio.sfx('checkpoint');
  }

  /** Chiude l'operazione e addebita solo la quota parziale concordata. */
  settleRepair(reason, kind = 'warn') {
    if (!this.repairActive) return;
    const cost = this.repairCostReserved || this.repairCost();
    const partial = this.repairPartialCost(cost);
    this.repairActive = false;
    this.repairCostReserved = null;
    this.repairTime = 0;
    this.repairRate = 1;
    this.ship.repairing = false;
    const paid = this.state.spend(partial);
    this.repairOutcome = {
      reason,
      cost: paid ? partial : this.repairPartialCost(cost),
      full: false,
      paid,
      at: performance.now(),
    };
    this.hud.toast(`${reason} · ${paid ? `COSTO PARZIALE ${this.costText(partial)}` : 'RISORSE NON DISPONIBILI'}`, kind, 3.6);
    this.say('ORION', paid
      ? `Riparazione interrotta. Ho addebitato solo la quota parziale: ${partial.crystals} cristalli e ${partial.materials} materiali. Lo scafo resta danneggiato.`
      : 'Riparazione interrotta. Le risorse non erano più disponibili: lo scafo resta danneggiato.', 5, 2);
  }

  cancelRepair() {
    this.settleRepair('RIPARAZIONE ANNULLATA');
  }

  interruptRepair(reason = 'RIPARAZIONE INTERROTTA DA IMPATTO') {
    this.settleRepair(reason, reason.includes('ENERGIA') ? 'warn' : 'danger');
  }

  fireNuke() {
    const res = this.weapons.fireNuke();
    if (res.ok) {
      this.hud.toast('CARICA NUCLEARE LANCIATA', 'warn', 1.8);
      this.hud.setWarning('ORDIGNO NUCLEARE IN VOLO');
      setTimeout(() => { if (!this.dead) this.hud.setWarning(this.hazards.warning?.text || null); }, 700);
    } else {
      this.hud.toast(res.reason, 'warn', 1.8);
      this.audio.sfx('error');
    }
  }

  /* ---------------- main update ---------------- */
  update(dt) {
    if (!this.active) return;
    dt = Math.min(0.05, dt);

    if (this.dead) {
      this.deathTimer -= dt;
      this.effects.update(dt);
      this.engine.updateEnvironment(dt);
      this.cameraDrift(dt);
      this.hud.update(dt, this);
      if (this.deathTimer <= 0 && !this.deathHandled) {
        this.deathHandled = true;
        this.callbacks.onDeath?.(this.summary());
      }
      return;
    }
    if (this.paused || this.checkpointActive) {
      this.effects.update(dt);
      this.engine.updateEnvironment(dt);
      return;
    }

    this.msgCooldown = Math.max(0, this.msgCooldown - dt);
    this.selectionLock = Math.max(0, this.selectionLock - dt);
    this.zoneTime += dt;
    if (this.scanReportTimer > 0) {
      this.scanReportTimer = Math.max(0, this.scanReportTimer - dt);
      if (this.scanReportTimer === 0) this.scanReport = null;
    }
    this.state.data.stats.time += dt;
    this.state.data.stats.distance += (this.ship.speed * dt) / 100;

    this.handleActions();
    this.updateRepair(dt);
    const ctrl = this.readControls();
    const anomaly = this.hazards.sampleAnomaly(this.ship.pos);
    ctrl.anomaly = anomaly;
    this.anomalyIntensity = anomaly?.intensity || 0;
    this.ship.update(dt, ctrl, {
      centerX: this.world.centerX(this.ship.pos.z),
      halfW: 158,
      halfH: 88,
    });
    if (this.ship.shieldActive !== this._shieldSound) {
      this._shieldSound = this.ship.shieldActive;
      if (this._shieldSound) this.audio.sfx('shield');
    }
    this.handleApproachDocking();

    if (this._energyLocked !== this.ship.energyLocked) {
      if (this.ship.energyLocked) {
        this.hud.toast('ENERGIA 0% · SCUDO E CANNONE IONICO OFFLINE', 'danger', 3.6);
        this.say('ORION', 'Reattore a secco, comandante. Scudo e cannone ionizzante sono offline: restano spenti finché l\'energia non torna al 100%.', 6, 3);
        this.audio.sfx('error');
      } else {
        this.hud.toast('ENERGIA 100% · SCUDO E IONICO RIATTIVATI', 'good', 3.2);
        this.audio.sfx('checkpoint');
      }
      this._energyLocked = this.ship.energyLocked;
    }

    this.world.update(dt, this.ship, {
      onPickup: (type, pos) => this.onPickup(type, pos),
      onWreck: (w) => this.onWreck(w),
      onSciencePassed: (ast) => this.onSciencePassed(ast),
      onCheckpoint: () => this.reachCheckpoint(),
      onAvoid: () => { this.avoided += 1; this.state.data.stats.avoided += 1; },
      onBolideSpawn: (count) => this.onBolideSpawn(count),
      onBolidePass: () => {
        this.engine.addShake(0.4);
        this.audio.sfx('boost');
      },
    });

    this.updateBolideThreat();

    // Bolide più vicino ancora davanti alla nave, per l'avviso HUD.
    this.bolideNear = null;
    let bolideBest = 540;
    for (const a of this.world.obstacles) {
      if (a.type !== 'bolide' || !a.alive) continue;
      if (a.mesh.position.z > this.ship.pos.z + 40) continue;
      const d = a.mesh.position.distanceTo(this.ship.pos);
      if (d < bolideBest) { bolideBest = d; this.bolideNear = a; }
    }

    this.hazards.update(dt, this.ship, {
      onWarning: (type, text) => {
        this.hud.bossBanner(text[0], 3.2);
        this.say('ORION', text[1] || '', 5, 2);
        this.audio.sfx('warning');
      },
      onEvent: (name) => this.hazardEvent(name),
      onDamage: (hit) => this.applyDamage(hit),
    });
    this.activeHazards = this.hazards.activeEffects?.() || [];

    this.weapons.update(dt, {
      ion: ctrl.ion,
      onDestroy: (ast) => this.onAsteroidDestroyed(ast),
    });

    // Se il corpo orbitato viene distrutto, l'orbita non resta appesa a un
    // bersaglio fantasma.
    if (this.ship.approachTarget && this.ship.approachTarget.alive === false) {
      this.ship.clearApproach();
      this.approachActive = false;
    }

    if (this.input.ionHeld && !this.weapons.lockTarget && this.msgCooldown <= 0 && this.ship.energy > 5) {
      this.hud.toast('CANNONE IONICO · NESSUN BERSAGLIO AGGANCIATO', 'warn', 1.6);
      this.msgCooldown = 2.6;
    }

    this.anomalyIntensity = this.hazards.anomalyIntensity || 0;
    this.handleCollisions(dt);
    if (!this.updateDronePriority()) this.updateSciencePriority();
    this.handleScan(dt);
    this.updateStory();
    this.updateNarrativeEvents();
    this.updateMidCheckpoint();
    this.updateDroneTracking();
    this.updateTutorial();
    this.updateObjective();
    this.updateCamera(dt);
    this.hud.update(dt, this);
    this.engine.updateEnvironment(dt);
    this.effects.update(dt);

    const speedRatio = this.ship.speed / Math.max(1, this.state.maxSpeed());
    this.engine.setSpeedDust(speedRatio, true, this.ship.boosting);
    this.audio.setEngine(speedRatio, this.ship.boosting, true);
    const droneThreat = this.hazards.drone?.alive && this.hazards.droneContact?.phase === 'pursuit' && this.hazards.droneContact.distance < 150;
    const danger = Math.min(1, Math.max(this.hazards.warning ? 0.8 : 0, 1 - this.nearestDistance / 90, droneThreat ? 0.85 : 0, this.anomalyIntensity));
    this.hud.setDanger(danger > 0.55);
    this.audio.update(dt, { danger, active: true });
    if (danger > 0.75 && this.audio.musicMode !== 'danger') this.audio.setMusicMode('danger');
    else if (danger < 0.4 && this.audio.musicMode === 'danger') this.audio.setMusicMode('ambient');

    // fine zona per superamento distanza (fallback)
    if (!this.world.checkpointFired && this.ship.distance >= this.zone.length) {
      this.world.checkpointFired = true;
      this.reachCheckpoint();
    }

    this.progress = Math.min(1, this.ship.distance / this.zone.length);
    this.missionProgress = Math.min(1, (this.zoneOffset(this.zoneIdx) + Math.min(this.ship.distance, this.zone.length)) / ZONE_TOTAL);
  }

  updateHudOnce() { this.hud.update(0.016, this); }

  /**
   * Avviso basato sul punto di massimo avvicinamento previsto, non sulla
   * sola distanza. Il primo avviso utile deve lasciare almeno 2 secondi di
   * manovra: la soglia di ingaggio e' 3,2 s.
   */
  updateBolideThreat() {
    const bolides = this.world.obstacles.filter((a) => a.type === 'bolide' && a.alive);
    const threat = selectBolideThreat(bolides, this.ship);
    if (!threat) {
      this.bolideThreat = null;
      return;
    }
    const target = threat.bolide;
    if (!target._warningAt) {
      target._warningAt = this.zoneTime;
      target._warningEta = threat.eta;
    }
    if (!this.bolideWarningAt) {
      this.bolideWarningAt = this.zoneTime;
      this.bolideWarningLead = threat.eta;
    }
    this.bolideThreat = { ...threat, firstAt: target._warningAt, previewLead: target._warningEta };
  }

  /* ---------------- collisions ---------------- */
  handleCollisions(dt) {
    const ship = this.ship;
    const shipR = 4.8;
    let nearest = 999;
    for (const a of this.world.obstacles) {
      if (!a.alive) continue;
      const d = a.mesh.position.distanceTo(ship.pos);
      const surface = d - a.radius;
      if (surface < nearest) nearest = surface;
      const hitR = a.radius * 0.8 + shipR;
      if (d < hitR && !a.hit) {
        a.hit = true;
        const obstacleVel = a.vel || { x: 0, y: 0, z: 0 };
        const relativeSpeed = Math.hypot(
          ship.vx - obstacleVel.x,
          ship.vy - obstacleVel.y,
          -ship.speed - obstacleVel.z,
        );
        const tier = relativeSpeed < 28 ? 'light' : relativeSpeed < 62 ? 'medium' : 'heavy';
        const tierFactor = tier === 'light' ? 0.7 : tier === 'medium' ? 1.35 : 2.35;
        const amount = a.type === 'drone'
          ? 16 + relativeSpeed * 0.22
          : a.damage * tierFactor * (0.72 + Math.min(1.25, relativeSpeed / 78));
        const result = ship.damage({ amount: Math.round(amount), tier, relativeSpeed }, a.type);
        const mid = a.mesh.position.clone().lerp(ship.pos, 0.5);
        this.effects.impact(mid, a.type === 'drone' ? 0xff5a4a : tier === 'heavy' ? 0xff6a55 : 0xffc08a);
        this.effects.sparks(mid, tier === 'heavy' ? 0xff8a6a : 0xffd0a0, tier === 'heavy' ? 18 : 9, 26);
        this.audio.sfx('hit');
        if (result) this.interruptRepair();
        this.hud.damageFlash(tier);
        this.state.data.stats.collisions += 1;
        if (result) this.state.noteDamage(result.hullDamage, this.intent === 'replay' ? null : this.ship.hull);
        this.nearestDistance = Math.max(0, surface);

        if (result) {
          const severity = tier === 'heavy' ? 'GRAVE' : tier === 'medium' ? 'MEDIO' : 'LIEVE';
          this.hud.toast(`COLLISIONE ${severity} · -${Math.round(result.hullDamage || 0)} INTEGRITÀ`, tier === 'heavy' ? 'danger' : 'warn', 2.4);
          if (result.shieldBroken) this.hud.toast('SCUDO COLLASSATO', 'danger', 2.2);
          if (tier !== 'light') {
            const msg = tier === 'heavy'
              ? 'Impatto grave, comandante. Struttura compromessa: riduca subito la velocità e attivi lo scudo.'
              : 'Impatto medio. Lo scudo ha assorbito parte dell\'urto; verifichi l\'integrità dello scafo.';
            this.say('BASE DI CONTROLLO', msg, 5, tier === 'heavy' ? 3 : 2);
          }
          if (result.destroyed) { this.die(); return; }
        }

        if (a.type === 'drone') {
          a.alive = false;
          this.hud.toast('UNITÀ OSTILE DISTRUTTA', 'good', 2);
        } else {
          const push = ship.pos.clone().sub(a.mesh.position).normalize();
          const force = a.big ? 3 : tier === 'heavy' ? 16 : 10;
          ship.vx += push.x * force;
          ship.vy += push.y * force;
          a.vel.addScaledVector(push, a.big ? 1 : 14);
        }
      }
    }
    this.nearestDistance = Math.max(0, nearest);
  }

  applyDamage(hit) {
    if (!hit || this.dead) return;
    const impact = typeof hit === 'number' ? { amount: hit, tier: 'medium' } : hit;
    const result = this.ship.damage(impact, impact.source || 'hazard');
    if (!result) return;
    this.interruptRepair();
    this.hud.damageFlash(result.tier || 'medium');
    this.state.data.stats.collisions += 1;
    this.state.noteDamage(result.hullDamage, this.intent === 'replay' ? null : this.ship.hull);
    this.hud.toast(`DANNO ${result.tier === 'heavy' ? 'GRAVE' : 'DA IMPATTO'} · -${Math.round(result.hullDamage || 0)} INTEGRITÀ`, 'warn', 2.2);
    if (result.destroyed) this.die();
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    this.repairActive = false;
    this.ship.repairing = false;
    this.deathTimer = 1.9;
    this.deathHandled = false;
    this.state.data.stats.deaths += 1;
    this.ship.model.visible = false;
    this.effects.explosion(this.ship.pos.clone(), 3.4, 0xffaa66);
    this.engine.addShake(1.6);
    this.audio.sfx('explosion');
    this.audio.stopBeam();
    this.audio.setEngine(0, false, false);
    this.hud.setWarning('SEGNALE PERSO');
    this.effects.setScanBeam(null, null, 0);
    this.hud.setScan(false);
    this.hud.setTargetScreen(false);
    this.state.save();
  }

  /* ---------------- pickups, wrecks, scans ---------------- */
  /** Le ricompense ricorrenti non si duplicano durante un replay. */
  award(res = {}) {
    if (this.intent === 'replay') return false;
    this.state.addResources(res);
    return true;
  }

  onPickup(type, pos) {
    const rewarded = this.award({ [type]: 1 });
    this.audio.sfx('pickup');
    this.effects.impact(pos, type === 'crystals' ? 0x5fe7ff : type === 'materials' ? 0xff9a3c : type === 'data' ? 0xb27cff : 0x55e6a5);
    if (type === 'crystals') {
      this.ship.energy = Math.min(this.state.energyMax(), this.ship.energy + 7);
      this.ship.boostCharge = Math.min(100, this.ship.boostCharge + 5);
    }
    this.hud.toast(rewarded
      ? `+1 ${RESOURCE_NAMES[type]}`
      : `REPLAY · ${RESOURCE_NAMES[type]} NON CONTEGGIATI`, 'good', 1.6);
  }

  onWreck(w) {
    const log = LOGS.find((l) => l.id === w.logId);
    const isNew = this.state.unlockLog(w.logId);
    // Il relitto si può visitare di nuovo, ma la ricompensa una tantum
    // viene assegnata solo quando la registrazione è nuova.
    if (isNew) this.state.addResources({ crystals: 35, materials: 12, data: 4, samples: 1 });
    this.audio.sfx('scanDone');
    this.hud.toast(isNew ? 'REGISTRAZIONE RECUPERATA' : 'DATI GIÀ ARCHIVIATI', 'good', 3);
    if (log) {
      this.say(`REGISTRAZIONE · ${log.title}`, `"${log.text}"`, 9, 2);
    }
    this.say('BASE DI CONTROLLO', 'Relitto recuperato. I dati sono nell\'archivio scientifico, comandante.', 5, 1);
    this.effects.explosion(w.position.clone(), 0.6, 0x5fe7ff);
    this.hud.bossBanner('MISSIONE SECONDARIA COMPLETATA', 2.8);
  }

  /** Raggio verde dalla prua al corpo durante la scansione. */
  setScanBeam(target, active, progress = 0) {
    if (!active || !target?.mesh) {
      this.effects.setScanBeam(null, null, 0);
      return;
    }
    this.effects.setScanBeam(this.ship.noseWorld, target.mesh.position, 0.55 + progress * 0.45);
  }

  scanKey(target) {
    return target?.scanId || target?.mesh?.uuid || target?.name || 'scan';
  }

  /** Salva la quota raggiunta del corpo che si sta lasciando. */
  saveScanProgress() {
    if (this.scanObject && !this.scanObject.scanned && this.scanProgress > 0.001) {
      this.scanProgressByTarget.set(this.scanKey(this.scanObject), this.scanProgress);
    }
  }

  /** E/SCAN è un interruttore: avvia o annulla, senza toccare l'orbita. */
  toggleScan() {
    if (!this.active || this.dead || this.repairActive) return;
    if (this.scanLatched) {
      this.scanLatched = false;
      this.ship.scanning = false;
      this.saveScanProgress();
      this.hud.toast(`SCANSIONE IN PAUSA · ${Math.round(this.scanProgress * 100)}% · ${this.key('scan')} PER RIPRENDERE`, '', 3);
      return;
    }
    const target = this.ship.approachTarget?.sci
      ? this.ship.approachTarget
      : (this.selectedTarget?.sci ? this.selectedTarget : this.scanTarget);
    if (!target || !target.alive) {
      this.hud.toast(`${this.key('approach')} · ENTRA IN ORBITA PRIMA DI SCANSIONARE`, 'warn', 2.8);
      return;
    }
    if (target.scanned) {
      this.hud.toast('ANALISI GIÀ COMPLETA · NESSUN DATO DA RIPETERE', '', 2.2);
      return;
    }
    if (!this.ship.orbiting || this.ship.approachTarget !== target) {
      this.hud.toast(`ORBITA STABILE RICHIESTA · ${this.key('approach')} PER AVVICINARE`, 'warn', 2.8);
      return;
    }
    if (this.ship.energyLocked) {
      this.hud.toast('ENERGIA 0% · SCANSIONE NON DISPONIBILE', 'warn', 2.4);
      return;
    }
    this.scanLatched = true;
    this.hud.toast(`SCANSIONE AVVIATA · ${this.key('scan')} PER ANNULLARE · RESTA IN ORBITA`, 'good', 3);
    this.audio.sfx('scan');
  }

  handleScan(dt) {
    if (this.repairActive) {
      this.ship.scanning = false;
      this.scanHint = 'RIPARAZIONE IN CORSO';
      this.scanTarget = null;
      this.scanTitle = '';
      this.scanPhase = '';
      this.scanPrompt = false;
      this.setScanBeam(null, false);
      return;
    }

    if (this.input.consume('scan')) this.toggleScan();
    // Boost, acceleratore o un impatto possono togliere l'orbita senza passare
    // da R: la scansione si mette in pausa e conserva la quota.
    if (this.scanLatched && !this.ship.orbiting) {
      this.scanLatched = false;
      this.ship.scanning = false;
      this.saveScanProgress();
    }

    // La scansione resta legata al corpo che stiamo orbitando: T può
    // agganciare un drone senza interrompere l'analisi scientifica.
    const orbitTarget = this.ship.approachTarget?.sci ? this.ship.approachTarget : null;
    let target = orbitTarget || (this.selectedTarget?.sci ? this.selectedTarget : null);
    if (!target) target = this.nearestScienceTarget(170);
    if (target && (!target.alive || target.scanned)) target = null;
    this.scanTarget = target;

    if (!target) {
      this.saveScanProgress();
      this.scanLatched = false;
      this.ship.scanning = false;
      this.scanHint = '';
      this.scanTitle = '';
      this.scanPhase = '';
      this.scanPrompt = false;
      this.setScanBeam(null, false);
      // Un corpo già analizzato resta orbitabile: si esce dall'orbita solo
      // con R o con i propulsori, non automaticamente a fine scansione.
      if (this.ship.approachTarget && !this.ship.approachTarget.alive) {
        this.ship.clearApproach();
        this.approachActive = false;
      }
      return;
    }

    const entry = SCIENCE.find((s) => s.id === target.scanId);
    this.scanTitle = entry?.title || 'CORPO SCIENTIFICO';
    if (this.scanObject !== target) {
      this.saveScanProgress();
      this.scanObject = target;
      this.scanParts = scienceFindings(entry);
      this.scanProgress = this.scanProgressByTarget.get(this.scanKey(target)) || 0;
      this.scanRevealed = Math.min(
        this.scanParts.length,
        Math.floor(this.scanProgress * (this.scanParts.length + 0.5)),
      );
      this.scanKind = entry?.kind || 'ANALISI SCIENTIFICA';
      // Il rapporto precedente non deve coprire la nuova analisi.
      this.scanReport = null;
      this.scanReportTimer = 0;
      if (this.scanProgress > 0.005) {
        this.hud.toast(`ANALISI RIPRESA · ${Math.round(this.scanProgress * 100)}% · QUOTA CONSERVATA`, 'good', 3);
      }
    }
    const distance = target.mesh.position.distanceTo(this.ship.pos);
    const orbiting = this.ship.orbiting && this.ship.approachTarget === target;
    const closeSlow = distance <= 96 && this.ship.speed < this.state.cruiseSpeed() * 1.12;
    const behind = target.mesh.position.z > this.ship.pos.z + 40;
    this.scanPrompt = distance <= 165;
    this.approachActive = !!this.ship.approachTarget;
    this.scanPhase = orbiting ? 'ORBITA STABILE' : closeSlow ? 'DISTANZA DI SCANSIONE' : behind ? 'CORPO SUPERATO' : 'FUORI ORBITA';

    if (distance > 165) {
      this.scanLatched = false;
      this.ship.scanning = false;
      this.saveScanProgress();
      this.scanHint = this.ship.approachTarget === target
        ? `AVVICINAMENTO ASSISTITO · ${(distance / 100).toFixed(1)} KM`
        : behind
          ? `${this.key('approach')} · MANOVRA DI RECUPERO`
          : `${this.key('approach')} · AVVICINAMENTO E ORBITA`;
      this.hud.hint(this.ship.approachTarget === target
        ? 'Avvicinamento assistito in corso: orbita in preparazione'
        : behind
          ? 'Corpo scientifico superato: R esegue la manovra di recupero'
          : 'Corpo scientifico fuori portata: R per avvicinarti e orbitare', 2);
      this.setScanBeam(null, false);
      return;
    }

    if (!orbiting && !closeSlow) {
      const brakeKey = keyLabel(this.input.codesFor('brake')[0] || 'KeyZ');
      this.scanLatched = false;
      this.ship.scanning = false;
      this.saveScanProgress();
      this.scanHint = `${this.key('approach')} · ENTRA IN ORBITA · O RALLENTA CON ${brakeKey}`;
      this.hud.hint('R avvia l\'avvicinamento assistito: in orbita la scansione è stabile e continua', 2);
      this.setScanBeam(null, false);
      return;
    }

    if (!target.scanObjectiveNotified) {
      target.scanObjectiveNotified = true;
      this.say('BASE DI CONTROLLO', `Obiettivo scientifico a portata: ${this.scanTitle}. Mantenga l'orbita e avvii o annulli la scansione con ${this.key('scan')}.`, 6, 1);
    }

    const scanning = !!(this.scanLatched && orbiting && !this.ship.energyLocked && !this.repairActive);
    this.ship.scanning = scanning;
    this.scanPhase = scanning ? 'ANALISI IN CORSO' : orbiting ? 'ORBITA STABILE' : 'PRONTO ALLA SCANSIONE';
    this.scanHint = scanning
      ? `ANALISI IN CORSO · ${Math.round(this.scanProgress * 100)}% · ${this.key('scan')} PER ANNULLARE`
      : orbiting
        ? this.scanProgress > 0.005
          ? `ORBITA STABILE · ${this.key('scan')} PER RIPRENDERE DAL ${Math.round(this.scanProgress * 100)}%`
          : `ORBITA STABILE · ${this.key('scan')} PER AVVIARE · ${Math.round(this.scanProgress * 100)}%`
        : `${this.key('scan')} PER SCANSIONARE · ${Math.round(this.scanProgress * 100)}%`;
    this.hud.hint(orbiting
      ? `Orbita stabile: tocca ${this.key('scan')} per avviare o annullare; la quota resta salvata`
      : `Tocca ${this.key('scan')} per avviare la scansione scientifica`, 2);
    this.setScanBeam(target, scanning, this.scanProgress);

    if (scanning) {
      if (orbiting) this.ship.speed = Math.max(0, this.ship.speed - 60 * dt);
      else this.ship.speed = Math.min(this.ship.speed, this.state.maneuverSpeed() * 0.35);
      this.scanProgress = Math.min(1, this.scanProgress + dt / SCAN_DURATION);
      this.scanProgressByTarget.set(this.scanKey(target), this.scanProgress);
      this.audio.setEngine(0.2, false, true);
      this.scanFxTimer = Math.max(0, this.scanFxTimer - dt);
      if (this.scanFxTimer <= 0) {
        this.scanFxTimer = 0.26;
        const p = target.mesh.position.clone();
        this.effects.sparks(p, 0x8dffc8, 4, 16);
        this.effects.shockwave(p, 0.24, 0x55e6a5);
      }
      // Ogni scoperta emerge a una soglia diversa, mentre la nave resta
      // nell'orbita: il giocatore legge il dato e il raggio continua.
      const reveal = Math.min(this.scanParts.length, Math.floor(this.scanProgress * (this.scanParts.length + 0.5)));
      if (reveal > this.scanRevealed) {
        this.scanRevealed = reveal;
        this.audio.sfx('scan');
        this.scanFxTimer = 0;
      }
      if (this.scanProgress >= 1) {
        this.scanProgress = 1;
        this.scanProgressByTarget.delete(this.scanKey(target));
        this.scanLatched = false;
        const scanned = this.world.completeScan(target);
        if (scanned) {
          const isNew = this.state.unlockScience(scanned.id);
          if (isNew) {
            this.state.addResources({ crystals: 45, materials: 12, data: 3, samples: 1 });
            this.scans += 1;
          }
          this.audio.sfx('scanDone');
          this.hud.toast(`SCOPERTA: ${scanned.title}`, 'good', 3.6);
          this.hud.toast(isNew
            ? '+45 CRISTALLI · +12 MATERIALI · +3 DATI · +1 CAMPIONE'
            : 'DATI GIÀ ARCHIVIATI · NESSUN PREMIO DUPLICATO', 'good', 3.4);
          this.say('ORION', isNew
            ? `Analisi completata, comandante {name}. ${scanned.meaning || scanned.text}`
            : `Analisi completata. I dati confermano il record già presente, {name}.`, 11, 2);
          this.hud.bossBanner('ANALISI SCIENTIFICA COMPLETATA', 2.6);
          this.hud.toast(`ORBITA MANTENUTA · ${this.key('approach')} PER LASCIARE L'ORBITA`, 'good', 3.6);
          this.setScanBeam(null, false);
          this.scanReport = {
            kind: scanned.kind,
            title: scanned.title,
            meaning: scanned.meaning || '',
            findings: [...this.scanParts],
            at: performance.now(),
          };
          this.scanReportTimer = 22;
        }
        this.scanTarget = null;
        this.scanObject = null;
        this.ship.scanning = false;
        this.scanHint = '';
        this.scanTitle = '';
        this.scanPhase = '';
        this.scanPrompt = false;
      }
    }
  }

  onAsteroidDestroyed(ast) {
    // La ricompensa del drone arriva da hazardEvent('drone-destroyed'), così
    // vale sia per il cannone ionico sia per la carica nucleare.
    if (ast.type === 'drone') return;
    this.award({ crystals: 2, materials: 1 });
    this.effects.explosion(ast.mesh.position.clone(), 0.8, 0xffb066);
    if (ast.big) this.hud.toast('BERSAGLIO DISTRUTTO', 'good', 1.8);
  }

  /* ---------------- narrative ---------------- */
  updateStory() {
    const p = this.progress;
    this.zone.intro.forEach((line, i) => {
      if (p >= line.at && !this.firedIntro.has(i)) {
        this.firedIntro.add(i);
        this.say(line.speaker, line.text, 7, 1);
      }
    });
    (this.zone.ambient || []).forEach((line, i) => {
      if (p >= line.at && !this.ambientFired.has(i)) {
        this.ambientFired.add(i);
        const dangerous = this.hazards.warning || this.hazards.droneContact?.phase === 'pursuit';
        this.say(line.speaker, line.text, 7, dangerous ? 0 : 0);
      }
    });
  }

  updateMidCheckpoint() {
    if (this.intent === 'replay') return;
    if (this.zoneIdx < 0 || this.midCheckpointDone || this.checkpointActive || this.world.checkpointFired) return;
    const progress = Math.min(1, this.ship.distance / this.zone.length);
    if (progress < 0.5) return;
    this.midCheckpointDone = true;
    this.state.data.hull = this.ship.hull;
    this.state.setMidCheckpoint(this.zoneIdx, this.ship.distance, this.ship.hull, this.zoneTime);
    this.ship.shield = Math.min(this.state.shieldMax(), this.ship.shield + 20);
    this.audio.sfx('checkpoint');
    this.hud.toast('CHECKPOINT INTERMEDIO · SALVATAGGIO AUTOMATICO', 'good', 3.2);
    this.hud.bossBanner(this.zone.midpoint?.name || 'CHECKPOINT INTERMEDIO', 3);
    if (this.zone.midpoint) this.say('BASE DI CONTROLLO', this.zone.midpoint.text, 7, 1);
  }

  /** Un evento narrativo per settore, in un momento significativo del volo. */
  updateNarrativeEvents() {
    const ev = this.narrativeEvent;
    if (!ev) return;
    if (this.ship.distance / this.zone.length < ev.at) return;
    this.fireNarrativeEvent();
  }

  fireNarrativeEvent() {
    const ev = this.narrativeEvent;
    this.narrativeEvent = null;
    if (!ev || this.state.hasEvent(ev.id)) return;
    this.state.markEventSeen(ev.id);
    if (ev.fragment) this.state.addFragment({ ...ev.fragment, zone: this.zone.name });
    this.state.addDiary({
      kind: 'event',
      title: ev.banner,
      text: ev.line || 'Evento narrativo registrato durante l\'esplorazione.',
      zone: this.zone.name,
    });
    this.hud.bossBanner(ev.banner, 3.2);
    this.say('ORION', ev.line, 7, 2);
    this.audio.sfx('comms');
    if (ev.lineAfter) {
      window.setTimeout(() => {
        if (this.active && !this.dead && !this.paused) this.say('ORION', ev.lineAfter, 5, 1);
      }, 7200);
    }
  }

  updateDroneTracking() {
    const contact = this.hazards.droneContact;
    if (!contact || !contact.identified) {
      this.droneAlerted = false;
      return;
    }
    if (contact.phase === 'pursuit' && contact.distance < 170 && !this.droneAlerted) {
      this.droneAlerted = true;
      this.say('ORION', 'Il drone ha cambiato rotta. Sta puntando verso di noi: manovra evasiva consigliata, comandante.', 5, 3);
      this.audio.sfx('warning');
    } else if (contact.phase !== 'pursuit' || contact.distance > 240) {
      this.droneAlerted = false;
    }
  }

  updateTutorial() {
    if (this.zoneIdx !== 0 || this.resumeDistance > 80) return;
    const steps = [
      { t: 2, action: 'left', text: 'A / D per la manovra laterale. W / S per salire e scendere.' },
      { t: 12, action: 'accelerate', text: 'SHIFT attiva la modalità EMERGENZA e accelera. La crociera resta moderata.' },
      { t: 24, action: 'brake', text: 'Z passa alla modalità MANOVRA: velocità ridotta e controlli più precisi.' },
      { t: 38, action: 'boost', text: 'SPAZIO è la manovra evasiva: impulso breve, consuma energia.' },
      { t: 54, action: 'target', text: 'T aggancia il contatto più vicino. Il riquadro BERSAGLIO resta visibile; il radar è cliccabile anche con il mouse.' },
      { t: 70, action: 'approach', text: 'R avvicina e orbita attorno al bersaglio agganciato, qualunque corpo sia.' },
      { t: 88, action: 'scan', text: 'In orbita tocca E per avviare o annullare l\'analisi; T cambia bersaglio senza interromperla.' },
      { t: 106, action: 'stabilize', text: 'Nelle anomalie tieni premuto Q: lo stabilizzatore consuma energia ma corregge la rotta.' },
      { t: 124, action: 'map', text: 'M apre la mappa dettagliata. F1 riapre questo manuale in ogni momento.' },
    ];
    steps.forEach((step, i) => {
      if (this.zoneTime >= step.t && !this.tutorialShown.has(i)) {
        this.tutorialShown.add(i);
        this.hud.setTutorialAction(this.input.codesFor(step.action), step.text);
        setTimeout(() => {
          if (this.active && this.tutorialShown.has(i)) this.hud.setTutorialAction([], null);
        }, 9000);
      }
    });
  }

  updateObjective() {
    if (this.repairActive) this.objective = 'Riparazione scafo in corso — nave vulnerabile, comandi bloccati';
    else if (this.hazards.salvage) this.objective = 'Raggiungi il beacon di recupero prima che si spenga';
    else if (this.ship.orbiting && this.ship.approachTarget?.scanned) this.objective = 'Analisi completata · orbita mantenuta — R per lasciare l\'orbita';
    else if (this.ship.orbiting && this.ship.approachTarget?.sci) this.objective = `Orbita stabile · ${this.scanTitle || 'corpo scientifico'} — tocca E per avviare o annullare`;
    else if (this.ship.orbiting) {
      const label = this.targetLabel(this.ship.approachTarget);
      this.objective = `Orbita stabile · ${label.name} — R o impulso per uscire`;
    }
    else if (this.ship.approachTarget) {
      const label = this.targetLabel(this.ship.approachTarget);
      this.objective = `Avvicinamento assistito · ${label.name} — inserimento in orbita`;
    }
    else if (this.anomalyIntensity > 0.12) this.objective = 'Campo gravitazionale instabile — Q per stabilizzare';
    else if (this.world.station && this.world.station.position.distanceTo(this.ship.pos) < 620) this.objective = `${this.zone.checkpoint.name} — R per l'attracco assistito`;
    else if (this.scanTarget && this.scanTarget.mesh.position.z > this.ship.pos.z + 40 && this.scanTarget.mesh.position.distanceTo(this.ship.pos) > 130) this.objective = 'Corpo scientifico superato — R per la manovra di recupero';
    else if (this.scanTarget) this.objective = 'Corpo scientifico prioritario — R per l\'orbita, poi E per scansionare';
    else if (this.world.scanTarget === null && this.ship.distance > this.zone.length * 0.15 && this.ship.distance < this.zone.length * 0.9) {
      this.objective = this.zone.objective;
    } else this.objective = this.zone.objective;
  }

  onBolideSpawn(count) {
    const plural = count > 1;
    this.hud.bossBanner(plural ? `SCIAME DI ${count} BOLIDI` : 'BOLIDE IN AVVICINAMENTO', 3);
    this.hud.toast(plural ? `BOLIDI · ${count} CONTATTI · TRAIETTORIE INSTABILI` : 'BOLIDE · TRAIETTORIA INSTABILE', 'danger', 3.4);
    this.say('ORION', plural
      ? `Attenzione, comandante: ${count} bolidi incandescenti in avvicinamento. Viaggiano insieme e correggono la traiettoria: monitora la convergenza e prepara il varco.`
      : 'Comandante, bolide incandescente ad alta velocità. La traiettoria cambia: monitora la convergenza e prepara il varco, senza tentare di calcolarla al millimetro.', 6, 3);
    this.audio.sfx('warning');
  }

  hazardEvent(name) {
    switch (name) {
      case 'storm-start':
        this.hud.toast('TEMPESTA IN ARRIVO — 4 SECONDI', 'danger', 3);
        this.audio.sfx('alarm');
        break;
      case 'storm-active':
        this.hud.bossBanner('TEMPESTA DI DETRITI', 2.6);
        break;
      case 'storm-end':
        this.hud.toast('TEMPESTA SUPERATA', 'good', 2);
        break;
      case 'anomaly-enter':
        this.state.noteAnomaly(this.zoneIdx);
        this.hud.toast('CAMPO GRAVITAZIONALE — CONTROLLI INSTABILI', 'danger', 2.6);
        this.say('BASE DI CONTROLLO', 'Comandante, è entrata in un campo gravitazionale instabile. La traiettoria devia: tenga premuto Q per stabilizzare la nave.', 6, 3);
        break;
      case 'anomaly-exit':
        this.hud.toast('USCITA DAL CAMPO GRAVITAZIONALE', 'good', 2);
        break;
      case 'drone-spawn':
        this.say('ORION', 'Comandante {name}, unità non identificata in avvicinamento. Non risponde ai protocolli. Sto analizzando la firma per identificarla.', 6, 2);
        break;
      case 'drone-identified':
        this.state.noteDrone(this.zoneIdx);
        // La firma del drone è una scoperta scientifica: senza questo
        // sblocco la voce "Drone sentinella" resterebbe fuori portata.
        this.state.unlockScience('drone', { diary: false });
        this.say('ORION', 'Drone sentinella identificato. Firma nota, ma senza insegne. Bersaglio prioritario: F cannone ionico, G carica nucleare. T per cambiare contatto.', 6, 2);
        this.hud.bossBanner('DRONE IDENTIFICATO', 2.6);
        break;
      case 'drone-destroyed':
        this.hud.toast(this.award({ crystals: 12, materials: 6, data: 2 })
          ? 'DRONE NEUTRALIZZATO · +12 CRISTALLI · +6 MATERIALI'
          : 'REPLAY · DRONE NEUTRALIZZATO · NESSUN PREMIO DUPLICATO', 'good', 2.8);
        break;
      case 'drone-escape':
        this.hud.toast('IL DRONE HA PERSO LA TRACCIA', 'good', 2);
        break;
      case 'giant-start':
        this.say('ORION', 'Corpo roccioso gigante frammentato davanti a noi. Cerchi un varco, {name}.', 6, 2);
        break;
      case 'salvage-start':
        this.say('ORION', 'Beacon di soccorso attivo, comandante {name}. Ha 22 secondi per raggiungerlo.', 6, 2);
        break;
      case 'salvage-success':
        const salvaged = this.award({ crystals: 90, materials: 35, data: 6, samples: 3 });
        this.state.addDiary({
          kind: 'event',
          title: 'Beacon di recupero raggiunto',
          text: 'Risorse recuperate dal beacon di soccorso prima dello spegnimento.',
          zone: this.zone.name,
        });
        this.hud.toast(salvaged
          ? 'RECUPERO COMPLETATO · +90 CRISTALLI'
          : 'REPLAY · RECUPERO COMPLETATO · NESSUN PREMIO DUPLICATO', 'good', 3.4);
        this.hud.bossBanner('MISSIONE SECONDARIA COMPLETATA', 2.8);
        this.say('BASE DI CONTROLLO', 'Recupero completato. Le risorse sono a bordo, comandante. Ottimo lavoro.', 4.5, 1);
        break;
      case 'salvage-fail':
        this.hud.toast('BEACON SPENTO — RECUPERO PERDUTO', 'warn', 2.6);
        break;
      default: break;
    }
  }

  /* ---------------- checkpoint ---------------- */
  reachCheckpoint() {
    if (this.checkpointActive) return;
    this.checkpointActive = true;
    this.midCheckpointDone = true;
    this.audio.sfx('checkpoint');
    this.audio.stopBeam();
    this.weapons.ionActive = false;
    this.weapons.beamGroup.visible = false;
    this.effects.setScanBeam(null, null, 0);
    this.hud.setScan(false);

    const integrity = this.ship.hull / 100;
    if (this.intent !== 'replay') this.state.data.hull = this.ship.hull;
    const isLast = this.zoneIdx >= ZONES.length - 1;
    const replay = this.intent === 'replay';
    const final = isLast && !replay;
    const args = {
      integrity,
      scans: this.scans,
      avoided: this.avoided,
      distance: this.ship.distance,
      time: this.zoneTime,
      hull: this.ship.hull,
      replay,
      final,
      reward: {
        crystals: 55 + this.zoneIdx * 15,
        materials: 20 + this.zoneIdx * 8,
        data: 5,
        samples: 2,
      },
      summary: this.summary(),
    };
    this.checkpointCommitArgs = args;
    const result = this.state.commitCheckpoint(this.zoneIdx, args);
    if (!result.ok) {
      this.checkpointSaveFailed = true;
      this.hud.toast('CHECKPOINT NON SALVATO · PROGRESSI NON COMMITTATI', 'danger', 7);
      this.audio.sfx('error');
      this.callbacks.onSaveError?.(result.error);
      this.callbacks.onCheckpoint?.({
        zoneIdx: this.zoneIdx,
        zone: this.zone,
        stars: this.state.zoneStars[this.zoneIdx] || 0,
        runStars: result.runStars || 1,
        integrity,
        scans: this.scans,
        avoided: this.avoided,
        distance: this.ship.distance,
        time: this.zoneTime,
        isLast,
        replay,
        saveError: true,
        summary: this.summary(),
      });
      return;
    }
    this.finishCheckpointCommit(result, args);
  }

  finishCheckpointCommit(result, args) {
    this.checkpointSaveFailed = false;
    this.checkpointCommitArgs = null;
    this.ship.refillAtCheckpoint();
    this.engine.scene.fog.density = this.zone.palette.fogDensity;
    this.say('BASE DI CONTROLLO', `Checkpoint raggiunto, comandante {name}. Dati di volo trasmessi alla Terra. Scudo ed energia ripristinati; lo scafo resta danneggiato e va riparato manualmente.`, 6, 2);

    const payload = {
      zoneIdx: this.zoneIdx,
      zone: this.zone,
      stars: result.stars,
      runStars: result.runStars,
      integrity: args.integrity,
      scans: args.scans,
      avoided: args.avoided,
      distance: args.distance,
      time: args.time,
      bestTime: result.bestTime,
      newTimeRecord: result.newTimeRecord,
      isLast: this.zoneIdx >= ZONES.length - 1,
      replay: result.replay,
      final: result.final,
      reward: result.reward,
      alreadyRewarded: result.alreadyClaimed,
      summary: result.summary,
    };
    this.hud.hide();
    if (result.final) this.callbacks.onComplete?.(payload);
    else this.callbacks.onCheckpoint?.(payload);
  }

  retryCheckpointSave() {
    if (!this.checkpointSaveFailed || !this.checkpointCommitArgs) return false;
    const args = this.checkpointCommitArgs;
    const result = this.state.commitCheckpoint(this.zoneIdx, args);
    if (!result.ok) {
      this.hud.toast('SALVATAGGIO ANCORA NON RIUSCITO · NESSUN PROGRESSO SCRITTO', 'danger', 7);
      this.callbacks.onSaveError?.(result.error);
      return false;
    }
    this.finishCheckpointCommit(result, args);
    return true;
  }

  continueFromCheckpoint() {
    if (this.intent === 'replay') return;
    if (this.zoneIdx >= ZONES.length - 1) return;
    this.checkpointActive = false;
    this.start(this.zoneIdx + 1);
  }

  flushStats() {
    this.state.save();
  }

  summary() {
    return {
      nickname: this.state.nickname,
      zoneIdx: this.zoneIdx,
      zoneName: this.zone.name,
      progress: Math.round(this.missionProgress * 100),
      distance: Math.round((this.zoneOffset(this.zoneIdx) + this.ship.distance) / 100),
      integrity: Math.round(this.ship.hull),
      scans: this.scans,
      avoided: this.avoided,
      time: this.zoneTime,
      stars: this.state.zoneStars[this.zoneIdx] || 0,
      resources: { ...this.state.data.resources },
      science: this.state.data.science.length,
      logs: this.state.data.logs.length,
    };
  }

  /* ---------------- camera ---------------- */
  snapCamera() {
    const cam = this.engine.camera;
    cam.up.set(0, 1, 0);
    if (this.cockpit) {
      this.ship.cockpitPosition(cam.position);
      cam.lookAt(this.ship.pos.x, this.ship.pos.y + 0.6, this.ship.pos.z - 90);
      cam.fov = 76;
    } else {
      cam.position.set(this.ship.pos.x * 0.8, this.ship.pos.y + 7.4, this.ship.pos.z + 24.5);
      cam.lookAt(this.ship.pos.x, this.ship.pos.y + 1, this.ship.pos.z - 60);
      cam.fov = 62;
    }
    cam.updateProjectionMatrix();
  }

  updateCamera(dt) {
    const cam = this.engine.camera;
    const ship = this.ship;
    let fov;
    if (this.cockpit) {
      const desired = new THREE.Vector3();
      ship.cockpitPosition(desired);
      cam.position.lerp(desired, Math.min(1, dt * 14));
      cam.up.set(0, 1, 0);
      cam.lookAt(ship.pos.x + ship.vx * 0.12, ship.pos.y + 0.5 + ship.vy * 0.1, ship.pos.z - 90);
      cam.rotateZ(ship.bank * 0.22);
      fov = 76;
    } else {
      const anomaly = this.anomalyIntensity || 0;
      const desired = new THREE.Vector3(
        ship.pos.x * 0.82 + Math.sin(performance.now() * 0.011) * anomaly * 3.1,
        ship.pos.y + 7.4 + ship.vy * 0.02 + Math.cos(performance.now() * 0.013) * anomaly * 2.6,
        ship.pos.z + 24.5,
      );
      cam.position.lerp(desired, Math.min(1, dt * 6.5));
      cam.up.set(0, 1, 0);
      cam.lookAt(ship.pos.x + ship.vx * 0.09, ship.pos.y + 1.0 + ship.vy * 0.05, ship.pos.z - 60);
      fov = 62 + (ship.boosting ? 6 : 0) + Math.min(3, (ship.speed / this.state.maxSpeed()) * 3);
    }
    if (Math.abs(cam.fov - fov) > 0.05) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 4);
      cam.updateProjectionMatrix();
    }
  }

  cameraDrift(dt) {
    const cam = this.engine.camera;
    const ship = this.ship;
    const desired = new THREE.Vector3(ship.pos.x * 0.9, ship.pos.y + 9, ship.pos.z + 32);
    cam.position.lerp(desired, Math.min(1, dt * 2));
    cam.lookAt(ship.pos.x, ship.pos.y, ship.pos.z);
  }

  get stormActive() { return !!this.hazards.storm; }
}
