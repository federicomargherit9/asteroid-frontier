/* =========================================================
   SIMULATORE DI VOLO — percorso di addestramento
   Le tappe riproducono le meccaniche reali delle missioni:
   puntamento scientifico, orbita stabile, raggio di scansione,
   riparazione manuale e attracco assistito.
   ========================================================= */
import { BINDING_ACTIONS, actionForCode, keyLabel } from '../core/bindings.js';
import { SCIENCE } from '../core/story.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

const SCIENCE_BODY = SCIENCE.find((s) => s.id === 'olivine') || SCIENCE[0];

const STAGES = [
  {
    id: 'flight',
    title: 'VOLO E ASSETTO',
    objective: 'Prova manovra laterale e quota, emergenza, manovra, impulso, scudo e stabilizzatore.',
    hint: 'A/D · W/S · SHIFT · Z · SPAZIO · X · Q',
  },
  {
    id: 'collect',
    title: 'RACCOLTA RISORSE',
    objective: 'Raccogli 3 risorse pilotando tra i cristalli con i propulsori laterali.',
    hint: 'A/D e W/S per centrare i detriti utili',
  },
  {
    id: 'contact',
    title: 'CONTATTO SCIENTIFICO',
    objective: 'Il corpo scientifico ha priorità di puntamento: premi R per avvicinarti e entrare in orbita.',
    hint: 'T seleziona · R avvicinamento e orbita',
  },
  {
    id: 'scan',
    title: 'ORBITA E SCANSIONE',
    objective: 'Mantieni l\'orbita e tieni premuto E: raggio verde e barra fino al 100%.',
    hint: 'E · raggio di scansione scientifica',
  },
  {
    id: 'repair',
    title: 'RIPARAZIONE MANUALE',
    objective: 'Energia al 100%, poi H: 6,5 secondi vulnerabile, 6 cristalli + 10 materiali.',
    hint: 'H · nessuna cura automatica',
  },
  {
    id: 'dock',
    title: 'ATTRAZZO ALLA STAZIONE',
    objective: 'Premi R e completa l\'attracco assistito alla stazione di fine percorso.',
    hint: 'R · attracco assistito',
  },
];

export class FlightSimulator {
  constructor(canvas, { getBindings, getProgress, onProgress, getRepairDuration } = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.getBindings = getBindings || (() => ({}));
    this.getProgress = getProgress || (() => []);
    this.onProgress = onProgress || (() => {});
    this.getRepairDuration = getRepairDuration || (() => 6.5);
    this.bindings = this.getBindings();

    this.dom = {
      checklist: document.getElementById('sim-checklist'),
      gate: document.getElementById('sim-gate'),
      gateTitle: document.getElementById('sim-gate-title'),
      gateText: document.getElementById('sim-gate-text'),
      gateBtn: document.getElementById('sim-gate-btn'),
      mode: document.getElementById('sim-mode'),
      speed: document.getElementById('sim-speed'),
      attitude: document.getElementById('sim-attitude'),
      last: document.getElementById('sim-last'),
      progress: document.getElementById('sim-progress'),
      fill: document.getElementById('sim-progress-fill'),
      complete: document.getElementById('sim-complete'),
      hull: document.getElementById('sim-hull'),
      energy: document.getElementById('sim-energy'),
      scan: document.getElementById('sim-scan'),
      objective: document.getElementById('sim-objective'),
      stageCount: document.getElementById('sim-stage-count'),
      stageTitle: document.getElementById('sim-stage-title'),
      stageObjective: document.getElementById('sim-stage-objective'),
      stageDots: document.getElementById('sim-stage-dots'),
    };

    this.visible = false;
    this.running = false;
    this.paused = false;
    this.keys = new Set();
    this.tried = new Set(this.getProgress());
    this.raf = 0;
    this.last = 0;
    this.time = 0;
    this.width = 0;
    this.height = 0;
    this.chip = { id: '', t: 0 };
    this.lastReadout = {};

    this._onKeyDown = this.handleKeyDown.bind(this);
    this._onKeyUp = (e) => this.keys.delete(e.code);
    this._onBlur = () => this.keys.clear();
    this._tick = this.tick.bind(this);

    this.resetState();
    this.buildChecklist();
    this.syncProgress();
    this.syncStage();
    this.renderGate();
  }

  /* ---------------- DOM ---------------- */
  buildChecklist() {
    const el = this.dom.checklist;
    if (!el) return;
    el.innerHTML = BINDING_ACTIONS.map((a) => `
      <button class="sim-chip ${this.tried.has(a.id) ? 'tried' : ''}" data-sim-action="${a.id}" title="Prova ${a.label.toLowerCase()}">
        <span class="sc-label">${a.label}</span>
        <span class="sc-touch">${a.touch}</span>
        <span class="sc-keys"><kbd data-sim-key="${a.id}"></kbd></span>
      </button>`).join('');
    el.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-sim-action]');
      if (!chip) return;
      this.start();
      this.tryAction(chip.dataset.simAction);
    });
    this.syncKeys();
  }

  syncKeys() {
    if (!this.dom.checklist) return;
    BINDING_ACTIONS.forEach((a) => {
      const kbd = this.dom.checklist.querySelector(`[data-sim-key="${a.id}"]`);
      if (kbd) kbd.textContent = (this.codesFor(a.id).map(keyLabel).join('/')) || '—';
    });
  }

  syncProgress() {
    const total = BINDING_ACTIONS.length;
    const done = this.tried.size;
    if (this.dom.progress) this.dom.progress.textContent = `${done} / ${total}`;
    if (this.dom.fill) this.dom.fill.style.width = `${(done / total) * 100}%`;
    const complete = done === total || this.courseComplete;
    this.dom.complete?.classList.toggle('on', complete);
    if (complete && this.dom.complete) {
      this.dom.complete.textContent = done === total
        ? 'TUTTI I COMANDI PROVATI · ADDESTRAMENTO COMPLETATO'
        : 'PERCORSO COMPLETATO · CONTINUA A PROVARE I COMANDI';
    }
  }

  syncChips() {
    if (!this.dom.checklist) return;
    BINDING_ACTIONS.forEach((a) => {
      const chip = this.dom.checklist.querySelector(`[data-sim-action="${a.id}"]`);
      if (chip) chip.classList.toggle('active', this.act(a.id));
    });
  }

  syncStage() {
    const stage = STAGES[Math.min(this.stageIndex, STAGES.length - 1)];
    if (!stage) return;
    if (this.dom.stageCount) {
      this.dom.stageCount.textContent = this.courseComplete
        ? 'PERCORSO COMPLETATO'
        : `TAPPA ${this.stageIndex + 1} / ${STAGES.length}`;
    }
    if (this.dom.stageTitle) this.dom.stageTitle.textContent = this.courseComplete ? 'TUTTE LE TAPPE COMPLETATE' : stage.title;
    if (this.dom.stageObjective) this.dom.stageObjective.textContent = this.courseComplete
      ? 'Hai provato volo, raccolta, orbita, scansione, riparazione e attracco.'
      : stage.objective;
    if (this.dom.objective) this.dom.objective.textContent = this.courseComplete ? 'PERCORSO COMPLETATO' : stage.objective;
    if (this.dom.stageDots) {
      this.dom.stageDots.innerHTML = STAGES.map((s, i) => {
        const cls = this.courseComplete || i < this.stageIndex ? 'done' : i === this.stageIndex ? 'active' : '';
        return `<i class="${cls}" title="${s.title}"></i>`;
      }).join('');
    }
  }

  renderGate() {
    const gate = this.dom.gate;
    if (!gate) return;
    gate.classList.toggle('hidden', this.running && !this.paused);
    if (this.running && this.paused) {
      if (this.dom.gateTitle) this.dom.gateTitle.textContent = 'ADDESTRAMENTO IN PAUSA';
      if (this.dom.gateText) this.dom.gateText.textContent = `Premi ${this.codesFor('pause').map(keyLabel).join(' o ')} per riprendere. Il tasto CHIUDI in alto esce dal manuale.`;
      if (this.dom.gateBtn) this.dom.gateBtn.textContent = 'RIPRENDI IL PERCORSO';
    } else if (!this.running) {
      if (this.dom.gateTitle) this.dom.gateTitle.textContent = 'PERCORSO IN ATTESA';
      if (this.dom.gateText) this.dom.gateText.textContent = 'Sei tappe senza rischio per lo scafo: volo, raccolta, contatto scientifico, orbita e scansione, riparazione, attracco. Le meccaniche sono le stesse delle missioni.';
      if (this.dom.gateBtn) this.dom.gateBtn.textContent = 'AVVIA IL PERCORSO';
    }
  }

  say(text) {
    this.message = text;
    this.messageTime = 2.8;
    if (this.dom.last) this.dom.last.textContent = text;
  }

  /* ---------------- API ---------------- */
  setBindings(bindings) {
    this.bindings = bindings || this.getBindings();
    this.syncKeys();
    if (this.paused) this.renderGate();
  }

  open() {
    this.visible = true;
    this.keys.clear();
    window.addEventListener('keydown', this._onKeyDown, true);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    this.resize();
    this.renderGate();
    this.syncStage();
    this.last = performance.now();
    if (!this.raf) this.raf = window.requestAnimationFrame(this._tick);
  }

  close() {
    this.visible = false;
    this.running = false;
    this.paused = false;
    this.keys.clear();
    this.chip = { id: '', t: 0 };
    this.scanning = false;
    window.removeEventListener('keydown', this._onKeyDown, true);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    if (this.raf) window.cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.renderGate();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.width = Math.max(1, Math.round(rect.width));
    this.height = Math.max(1, Math.round(rect.height));
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (!this.visible) this.open();
    if (!this.courseStarted || this.courseComplete) this.resetState();
    this.courseStarted = true;
    this.running = true;
    this.paused = false;
    this.last = performance.now();
    this.renderGate();
    this.syncStage();
    if (!this.raf) this.raf = window.requestAnimationFrame(this._tick);
  }

  togglePause() {
    if (!this.running) return;
    this.paused = !this.paused;
    this.keys.clear();
    if (this.paused) this.say('ADDESTRAMENTO IN PAUSA');
    else this.say('ADDESTRAMENTO RIPRESO');
    this.renderGate();
  }

  reset() {
    this.tried.clear();
    this.dom.checklist?.querySelectorAll('.sim-chip').forEach((c) => c.classList.remove('tried', 'active'));
    this.onProgress([]);
    const wasRunning = this.running;
    this.resetState();
    this.running = wasRunning;
    this.paused = false;
    this.courseStarted = wasRunning;
    this.syncProgress();
    this.syncStage();
    this.renderGate();
    this.say('PERCORSO AZZERATO · TAPPA 1');
  }

  /* ---------------- STATO ---------------- */
  resetState() {
    this.speed = 42;
    this.lateral = 0;
    this.vertical = 0;
    this.shipX = 0;
    this.shipY = 0;
    this.wobble = 0.5;
    this.shield = 0;
    this.boost = 0;
    this.hull = 100;
    this.energy = 100;
    this.crystals = 20;
    this.materials = 20;
    this.data = 0;
    this.samples = 0;
    this.scanning = false;
    this.scanProgress = 0;
    this.scanDone = 0;
    this.repairTime = 0;
    this.repairDuration = this.getRepairDuration();
    this.repairActive = false;
    this.assist = 0;
    this.bolts = [];
    this.rings = [];
    this.ionCooldown = 0;
    this.ringCooldown = 0;
    this.flash = 0;
    this.shake = 0;
    this.cockpit = false;
    this.mapOverlay = false;
    this.helpOverlay = false;
    this.message = '';
    this.messageTime = 0;
    this.stageIndex = 0;
    this.stageTime = 0;
    this.stageDone = false;
    this.stageHold = 0;
    this.stageBanner = 0;
    this.courseComplete = false;
    this.courseStarted = false;
    this.approachProgress = 0;
    this.orbiting = false;
    this.orbitAngle = 0;
    this.selectedScience = false;
    this.scanned = false;
    this.stationApproach = 0;
    this.docked = false;
    this.pickups = [];
    this.collected = 0;
    this.scanFx = 0;
    this.lastReadout = {};
    this.dom.complete?.classList.remove('on');
    this.stars = Array.from({ length: 110 }, () => FlightSimulator.newStar(true));
    this.rocks = Array.from({ length: 7 }, () => ({
      x: Math.random() * 2 - 1,
      y: (Math.random() * 2 - 1) * 0.7,
      z: 0.35 + Math.random() * 0.9,
      s: 0.4 + Math.random() * 1.1,
      rot: Math.random() * 6.28,
      spin: (Math.random() - 0.5) * 0.6,
    }));
    this.initStage(0);
  }

  initStage(index) {
    this.stageIndex = Math.max(0, Math.min(STAGES.length - 1, index));
    this.stageTime = 0;
    this.stageDone = false;
    this.stageHold = 0;
    this.stageBanner = 2.6;
    this.scanning = false;
    const stage = STAGES[this.stageIndex];

    if (stage.id === 'flight') {
      this.orbiting = false;
      this.pickups = [];
      this.hull = 100;
      this.energy = 100;
    } else if (stage.id === 'collect') {
      this.orbiting = false;
      this.pickups = [
        { nx: -0.62, ny: 0.55, type: 'crystals', phase: 0, collected: false },
        { nx: 0.55, ny: 0.35, type: 'materials', phase: 1.2, collected: false },
        { nx: -0.15, ny: 0.72, type: 'crystals', phase: 2.1, collected: false },
        { nx: 0.25, ny: -0.2, type: 'data', phase: 3.3, collected: false },
      ];
      this.collected = 0;
    } else if (stage.id === 'contact') {
      this.approachProgress = 0;
      this.orbiting = false;
      this.orbitAngle = 0;
      this.selectedScience = false;
      this.scanned = false;
      this.scanProgress = 0;
    } else if (stage.id === 'scan') {
      this.approachProgress = 1;
      this.orbiting = true;
      this.selectedScience = true;
      this.orbitAngle = Math.PI * 0.5;
      this.scanned = false;
      this.scanProgress = 0;
      this.scanFx = 0;
    } else if (stage.id === 'repair') {
      this.orbiting = false;
      this.hull = 58;
      this.energy = 100;
      this.repairActive = false;
      this.repairTime = 0;
      this.repairDuration = this.getRepairDuration();
    } else if (stage.id === 'dock') {
      this.orbiting = false;
      this.stationApproach = 0;
      this.docked = false;
    }

    this.say(`TAPPA ${this.stageIndex + 1} · ${stage.title}`);
    this.syncStage();
    this.syncProgress();
  }

  completeStage(message) {
    if (this.stageDone || this.courseComplete) return;
    this.stageDone = true;
    this.stageHold = 1.6;
    this.say(message || 'TAPPA COMPLETATA');
  }

  finishCourse() {
    if (this.courseComplete) return;
    this.courseComplete = true;
    this.stageDone = false;
    this.stageHold = 0;
    this.orbiting = false;
    this.docked = true;
    this.stageBanner = 0;
    this.say('PERCORSO COMPLETATO · TUTTE LE PROCEDURE DELLE MISSIONI PROVATE');
    this.syncStage();
    this.syncProgress();
  }

  static newStar(initial) {
    return {
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: initial ? 0.15 + Math.random() * 0.85 : 1,
    };
  }

  codesFor(id) {
    return this.bindings?.[id] || [];
  }

  act(id) {
    if (this.chip.id === id && this.chip.t > 0) return true;
    if (!this.running || this.paused) return false;
    return this.codesFor(id).some((c) => this.keys.has(c));
  }

  mark(action) {
    if (!action || this.tried.has(action)) return;
    this.tried.add(action);
    this.dom.checklist?.querySelector(`[data-sim-action="${action}"]`)?.classList.add('tried');
    this.syncProgress();
    this.onProgress([...this.tried]);
    if (this.tried.size === BINDING_ACTIONS.length) this.say('TUTTI I COMANDI PROVATI · ADDESTRAMENTO COMPLETATO');
  }

  tryAction(action) {
    this.chip = { id: action, t: 0.6 };
    this.mark(action);
    if (action === 'pause') this.togglePause();
    else this.press(action);
  }

  /* ---------------- INPUT ---------------- */
  handleKeyDown(e) {
    if (!this.visible || !this.running) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const action = actionForCode(this.bindings, e.code);
    if (!action) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (this.keys.has(e.code)) return;
    this.keys.add(e.code);
    const blockedDuringRepair = this.repairActive
      && ['left', 'right', 'up', 'down', 'accelerate', 'brake', 'boost', 'shield', 'ion', 'stabilize', 'scan', 'approach'].includes(action);
    if (blockedDuringRepair) {
      this.say('RIPARAZIONE IN CORSO · COMANDI DI VOLO BLOCCATI');
      return;
    }
    this.mark(action);
    this.press(action);
  }

  press(action) {
    const stage = STAGES[this.stageIndex] || STAGES[0];
    switch (action) {
      case 'boost':
        this.boost = 0.6;
        this.say('IMPULSO EVASIVO');
        break;
      case 'nuke':
        this.flash = 1;
        this.shake = 1;
        this.say('CARICA NUCLEARE · AREA LIBERA');
        break;
      case 'shield':
        this.say('SCUDO ATTIVO');
        break;
      case 'repair':
        this.tryRepair();
        break;
      case 'stabilize':
        this.say('STABILIZZATORE IN AZIONE');
        break;
      case 'approach':
        if (stage.id === 'contact') {
          this.selectedScience = true;
          this.approachProgress = Math.max(0.04, this.approachProgress);
          this.say('AVVICINAMENTO ASSISTITO · BERSAGLIO SCIENTIFICO PRIORITARIO');
        } else if (stage.id === 'scan') {
          if (this.orbiting) {
            this.orbiting = false;
            this.scanning = false;
            this.say('ORBITA ANNULLATA · R PER RIPRISTINARLA');
          } else {
            this.orbiting = true;
            this.orbitAngle = Math.PI * 0.5;
            this.say('ORBITA RIPRISTINATA · RAGGIO DI SICUREZZA');
          }
        } else if (stage.id === 'dock') {
          if (!this.docked) {
            this.stationApproach = Math.max(0.04, this.stationApproach);
            this.say('ATTRAZZO ASSISTITO · ALLINEAMENTO IN CORSO');
          }
        } else {
          this.assist = 2.2;
          this.say('AVVICINAMENTO ASSISTITO · NESSUN BERSAGLIO IN ORBITA');
        }
        break;
      case 'target':
        if (stage.id === 'contact' || stage.id === 'scan') {
          this.selectedScience = true;
          this.say(`BERSAGLIO · ${SCIENCE_BODY.title.toUpperCase()} SELEZIONATO`);
        } else if (stage.id === 'dock') {
          this.say('BERSAGLIO · STAZIONE SELEZIONATA');
        } else {
          this.say('CONTATTO SELEZIONATO · NESSUN BERSAGLIO UTILE');
        }
        break;
      case 'scan':
        if (stage.id === 'scan' && this.orbiting) this.say('RAGGIO VERDE ATTIVO · TIENI PREMUTO E');
        else if (stage.id === 'scan') this.say('ORBITA ASSENTE · R PER RIPRISTINARE');
        else if (stage.id === 'contact') this.say('PRIMA ENTRA IN ORBITA CON R');
        else this.say('NESSUN CORPO SCIENTIFICO IN ORBITA');
        break;
      case 'cockpit':
        this.cockpit = !this.cockpit;
        this.say(this.cockpit ? 'VISUALE COCKPIT' : 'VISUALE ESTERNA');
        break;
      case 'map':
        this.mapOverlay = !this.mapOverlay;
        this.say(this.mapOverlay ? 'MAPPA DEL PERCORSO APERTA' : 'MAPPA CHIUSA');
        break;
      case 'pause':
        this.togglePause();
        break;
      case 'help':
        this.helpOverlay = !this.helpOverlay;
        this.say(this.helpOverlay ? 'RIFERIMENTO COMANDI' : 'RIFERIMENTO CHIUSO');
        break;
      default:
        break;
    }
  }

  tryRepair() {
    if (this.repairActive) {
      this.say('RIPARAZIONE GIÀ IN CORSO');
      return;
    }
    if (this.hull >= 99.5) {
      this.say('SCAFO INTEGRO · NESSUNA RIPARAZIONE NECESSARIA');
      return;
    }
    if (this.energy < 99.5) {
      this.say(`ENERGIA AL ${Math.round(this.energy)}% · SERVE IL 100% PER RIPARARE`);
      return;
    }
    if (this.crystals < 6 || this.materials < 10) {
      this.say('RISORSE INSUFFICIENTI · SERVONO 6 CRISTALLI + 10 MATERIALI');
      return;
    }
    this.crystals -= 6;
    this.materials -= 10;
    this.repairDuration = this.getRepairDuration();
    this.repairTime = this.repairDuration;
    this.repairActive = true;
    this.orbiting = false;
    this.scanning = false;
    this.say(`RIPARAZIONE AVVIATA · ${this.repairDuration.toFixed(1).replace('.', ',')} S · NAVE VULNERABILE`);
  }

  /* ---------------- LOOP ---------------- */
  tick(now) {
    const dt = Math.min(0.05, (now - this.last) / 1000 || 0.016);
    this.last = now;
    this.raf = 0;
    if (!this.visible) return;
    this.time += dt;
    if (this.running && !this.paused) this.update(dt);
    else this.updateIdle(dt);
    this.draw();
    this.syncChips();
    this.syncReadout();
    this.raf = window.requestAnimationFrame(this._tick);
  }

  updateIdle(dt) {
    this.speed = lerp(this.speed, 24, dt * 1.5);
    this.shipX = Math.sin(this.time * 0.8) * 0.08;
    this.shipY = Math.sin(this.time * 0.55) * 0.06;
    this.wobble = lerp(this.wobble, 0.18, dt * 0.6);
    this.stageBanner = Math.max(0, this.stageBanner - dt);
    if (this.messageTime > 0) this.messageTime -= dt;
    this.advanceScene(dt, this.speed);
    this.advanceEffects(dt);
  }

  update(dt) {
    if (this.chip.t > 0) this.chip.t -= dt;
    this.stageTime += dt;
    this.stageBanner = Math.max(0, this.stageBanner - dt);
    if (this.messageTime > 0) this.messageTime -= dt;

    const locked = this.repairActive;
    const left = !locked && this.act('left');
    const right = !locked && this.act('right');
    const up = !locked && this.act('up');
    const down = !locked && this.act('down');
    if (left) this.mark('left');
    if (right) this.mark('right');
    if (up) this.mark('up');
    if (down) this.mark('down');
    this.lateral = lerp(this.lateral, (right ? 1 : 0) - (left ? 1 : 0), Math.min(1, dt * 5));
    this.vertical = lerp(this.vertical, (up ? 1 : 0) - (down ? 1 : 0), Math.min(1, dt * 5));

    const accelerate = !locked && this.act('accelerate');
    const brake = !locked && this.act('brake');
    if (accelerate) this.mark('accelerate');
    if (brake) this.mark('brake');
    if (this.act('boost')) this.mark('boost');
    this.boost = Math.max(0, this.boost - dt);

    let baseSpeed = accelerate ? 68 : brake ? 20 : 42;
    if (this.repairActive) baseSpeed = 12;
    if (this.orbiting) baseSpeed = 0;
    else if (this.approachProgress > 0 && this.approachProgress < 1) baseSpeed = 24;
    else if (this.stationApproach > 0 && !this.docked) baseSpeed = 22;
    this.speed = lerp(this.speed, this.orbiting ? 0 : baseSpeed + this.boost * 120, Math.min(1, dt * 2.4));

    const shieldHeld = !locked && this.act('shield');
    if (shieldHeld) this.mark('shield');
    this.shield = lerp(this.shield, shieldHeld ? 1 : 0, Math.min(1, dt * 6));

    if (!locked && this.act('stabilize')) {
      this.mark('stabilize');
      this.wobble = Math.max(0, this.wobble - dt * 1.5);
    } else {
      this.wobble = Math.min(0.6, this.wobble + dt * 0.035);
    }

    this.energy = Math.min(100, this.energy + (this.repairActive ? 0 : 5.5) * dt);
    this.ionCooldown -= dt;
    if (!locked && this.act('ion') && this.ionCooldown <= 0) {
      this.mark('ion');
      this.bolts.push({ x: 0, y: -30, life: 1.1 });
      this.ionCooldown = 0.16;
    }
    if (this.act('scan')) this.mark('scan');

    this.updateStage(dt);
    if (this.orbiting && !this.repairActive) this.orbitAngle += dt * 0.55;

    this.shipX = lerp(this.shipX, this.lateral * 0.9, Math.min(1, dt * 4));
    this.shipY = lerp(this.shipY, this.vertical * 0.9, Math.min(1, dt * 4));

    this.advanceScene(dt, this.speed);
    this.advanceEffects(dt);
    if (this.assist > 0) this.assist = Math.max(0, this.assist - dt);
  }

  updateStage(dt) {
    const stage = STAGES[this.stageIndex];
    if (!stage) return;

    if (this.stageDone) {
      this.stageHold -= dt;
      if (this.stageHold <= 0) {
        if (this.stageIndex >= STAGES.length - 1) this.finishCourse();
        else this.initStage(this.stageIndex + 1);
      }
      return;
    }
    if (this.courseComplete) return;

    if (stage.id === 'flight') {
      const need = ['left', 'right', 'up', 'down', 'accelerate', 'brake', 'boost', 'shield', 'stabilize'];
      if (need.every((id) => this.tried.has(id))) {
        this.completeStage('TAPPA 1 COMPLETATA · ASSETTO E SISTEMI IN LINEA');
      }
    } else if (stage.id === 'collect') {
      for (const p of this.pickups) {
        if (p.collected) continue;
        p.phase += dt * 1.4;
        const dx = p.nx - this.shipX;
        const dy = p.ny - this.shipY;
        const d = Math.hypot(dx, dy);
        if (d < 0.38) {
          p.nx += (this.shipX - p.nx) * Math.min(1, dt * 2.2);
          p.ny += (this.shipY - p.ny) * Math.min(1, dt * 2.2);
        }
        if (d < 0.2) {
          p.collected = true;
          this.collected += 1;
          if (p.type === 'crystals') this.crystals += 3;
          else if (p.type === 'materials') this.materials += 3;
          else if (p.type === 'data') this.data += 1;
          else this.samples += 1;
          this.flash = Math.max(this.flash, 0.18);
          const name = p.type === 'crystals' ? 'CRISTALLI' : p.type === 'materials' ? 'MATERIALI' : p.type === 'data' ? 'DATI' : 'CAMPIONI';
          this.say(`RACCOLTA · +3 ${name} · ${this.collected}/3`);
          if (this.collected >= 3) this.completeStage('RACCOLTA COMPLETATA · RISORSE A BORDO');
        }
      }
    } else if (stage.id === 'contact') {
      if (this.approachProgress > 0 && !this.orbiting) {
        this.approachProgress = Math.min(1, this.approachProgress + dt / 1.6);
        if (this.approachProgress >= 1) {
          this.orbiting = true;
          this.orbitAngle = Math.PI * 0.5;
          this.completeStage('ORBITA STABILE · RAGGIO DI SICUREZZA MANTENUTO');
        }
      }
    } else if (stage.id === 'scan') {
      if (this.act('scan') && this.orbiting) {
        this.scanning = true;
        this.scanProgress = Math.min(1, this.scanProgress + dt / 2.6);
        this.scanFx = Math.max(0, this.scanFx - dt);
        if (this.scanFx <= 0) {
          this.scanFx = 0.22;
          this.rings.push({ r: 24, a: 0.8, at: 'body' });
        }
        if (this.scanProgress >= 1) {
          this.scanned = true;
          this.scanning = false;
          this.completeStage('ANALISI COMPLETATA · DATI ARCHIVIATI');
        }
      } else {
        this.scanning = false;
        this.scanProgress = Math.max(0, this.scanProgress - dt * 0.8);
      }
    } else if (stage.id === 'repair') {
      if (this.repairActive) {
        this.repairTime = Math.max(0, this.repairTime - dt);
        this.hull = Math.min(100, this.hull + 46 * (dt / Math.max(0.1, this.repairDuration)));
        if (this.repairTime <= 0) {
          this.repairActive = false;
          this.hull = 100;
          this.completeStage('RIPARAZIONE COMPLETATA · SCAFO 100%');
        }
      }
    } else if (stage.id === 'dock') {
      if (this.stationApproach > 0 && !this.docked) {
        this.stationApproach = Math.min(1, this.stationApproach + dt / 2.8);
        if (this.stationApproach >= 1) {
          this.docked = true;
          this.completeStage('ATTRAZZO COMPLETATO · PERCORSO TERMINATO');
        }
      }
    }
  }

  advanceScene(dt, speed) {
    for (const st of this.stars) {
      st.z -= dt * speed * 0.006;
      if (st.z <= 0.05) Object.assign(st, FlightSimulator.newStar(false));
    }
    for (const r of this.rocks) {
      r.z -= dt * speed * 0.0038;
      r.rot += r.spin * dt;
      if (r.z <= 0.16) {
        r.z = 1.15;
        r.x = Math.random() * 2 - 1;
        r.y = (Math.random() * 2 - 1) * 0.7;
        r.s = 0.4 + Math.random() * 1.1;
      }
    }
  }

  advanceEffects(dt) {
    this.bolts.forEach((b) => { b.y -= dt * 420; b.life -= dt; });
    this.bolts = this.bolts.filter((b) => b.life > 0);
    this.rings.forEach((r) => { r.r += dt * 90; r.a -= dt * 1.1; });
    this.rings = this.rings.filter((r) => r.a > 0);
    this.flash = Math.max(0, this.flash - dt * 1.5);
    this.shake = Math.max(0, this.shake - dt * 2.4);
    if (this.messageTime > 0) this.messageTime -= dt;
  }

  syncReadout() {
    const mode = this.repairActive
      ? 'RIPARAZIONE'
      : this.docked
        ? 'ATTRAZZO'
        : this.orbiting
          ? 'ORBITA'
          : this.approachProgress > 0 && this.approachProgress < 1
            ? 'AVVICINAMENTO'
            : this.act('accelerate')
              ? 'EMERGENZA'
              : this.act('brake')
                ? 'MANOVRA'
                : 'CROCIERA';
    const speed = `${Math.round(this.speed)} U/S`;
    const attitude = this.wobble > 0.3 ? 'INSTABILE · ANOMALIA' : this.wobble > 0.08 ? 'CORREZIONE' : 'STABILE';
    if (this.lastReadout.mode !== mode && this.dom.mode) { this.dom.mode.textContent = mode; this.lastReadout.mode = mode; }
    if (this.lastReadout.speed !== speed && this.dom.speed) { this.dom.speed.textContent = speed; this.lastReadout.speed = speed; }
    if (this.lastReadout.attitude !== attitude && this.dom.attitude) { this.dom.attitude.textContent = attitude; this.lastReadout.attitude = attitude; }

    const hull = `${Math.round(this.hull)}%`;
    const energy = `${Math.round(this.energy)}%`;
    const scan = this.scanProgress > 0.01 || this.stageIndex === 3
      ? `${Math.round(this.scanProgress * 100)}%`
      : '—';
    if (this.lastReadout.hull !== hull && this.dom.hull) { this.dom.hull.textContent = hull; this.lastReadout.hull = hull; }
    if (this.lastReadout.energy !== energy && this.dom.energy) { this.dom.energy.textContent = energy; this.lastReadout.energy = energy; }
    if (this.lastReadout.scan !== scan && this.dom.scan) { this.dom.scan.textContent = scan; this.lastReadout.scan = scan; }
  }

  /* ---------------- GEOMETRIA ---------------- */
  orbitLayout(w, h) {
    const bodyR = clamp(Math.min(w, h) * 0.16, 24, 50);
    return {
      cx: w / 2,
      cy: h * 0.47,
      bodyR,
      rw: bodyR * 2.05,
      rh: bodyR * 1.04,
    };
  }

  shipScreen(w, h) {
    if (this.orbiting) {
      const { cx, cy, rw, rh } = this.orbitLayout(w, h);
      return {
        x: cx + Math.cos(this.orbitAngle) * rw,
        y: cy + Math.sin(this.orbitAngle) * rh,
        tilt: 0.18,
        scale: clamp(w / 700, 0.45, 0.9),
        orbit: true,
      };
    }
    return {
      x: w / 2 + this.shipX * w * 0.14,
      y: h * 0.76 - this.shipY * h * 0.12,
      tilt: this.lateral * 0.3 + Math.sin(this.time * 9) * this.wobble * 0.22,
      scale: clamp(w / 640, 0.55, 1.15),
      orbit: false,
    };
  }

  /* ---------------- DISEGNO ---------------- */
  draw() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    if (!ctx || !w || !h) return;

    ctx.save();
    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#040a16');
    bg.addColorStop(0.6, '#061222');
    bg.addColorStop(1, '#02060e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const neb = ctx.createRadialGradient(w * 0.78, h * 0.22, 0, w * 0.78, h * 0.22, w * 0.5);
    neb.addColorStop(0, 'rgba(120, 70, 190, 0.2)');
    neb.addColorStop(1, 'rgba(120, 70, 190, 0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.2, h * 0.85, 0, w * 0.2, h * 0.85, w * 0.4);
    glow.addColorStop(0, 'rgba(30, 130, 170, 0.16)');
    glow.addColorStop(1, 'rgba(30, 130, 170, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    const shake = this.shake;
    ctx.translate((Math.random() - 0.5) * shake * 18, (Math.random() - 0.5) * shake * 18);

    this.drawStars(ctx, w, h);
    this.drawRocks(ctx, w, h);

    if (this.orbiting) this.drawOrbitScene(ctx, w, h);
    else {
      if (this.stageIndex === 1) this.drawPickups(ctx, w, h);
      if (this.stageIndex === 2 || this.stageIndex === 3) this.drawScienceBody(ctx, w, h);
      if (this.stageIndex === 5 || this.docked) this.drawStation(ctx, w, h);
      this.drawShip(ctx, w, h);
    }

    if (this.shield > 0.02) {
      const s = this.shipScreen(w, h);
      ctx.save();
      ctx.strokeStyle = `rgba(95, 231, 255, ${0.45 * this.shield})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 52 + Math.sin(this.time * 8) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(95, 231, 255, ${0.16 * this.shield})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    this.drawEffects(ctx, w, h);
    if (this.cockpit) this.drawCockpit(ctx, w, h);
    this.drawScanBar(ctx, w, h);
    this.drawRepairBar(ctx, w, h);
    if (this.mapOverlay) this.drawMap(ctx, w, h);
    if (this.helpOverlay) this.drawHelp(ctx, w, h);
    this.drawStageBanner(ctx, w, h);
    if (this.courseComplete) this.drawCourseComplete(ctx, w, h);
    if (this.flash > 0) {
      ctx.fillStyle = `rgba(230, 250, 255, ${this.flash * 0.55})`;
      ctx.fillRect(0, 0, w, h);
    }
    if (this.messageTime > 0 && this.message) {
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(95, 231, 255, ${clamp(this.messageTime, 0, 1)})`;
      ctx.fillText(this.message, w / 2, h - 10);
    }
    ctx.restore();
  }

  drawStars(ctx, w, h) {
    ctx.save();
    ctx.lineCap = 'round';
    for (const st of this.stars) {
      const sx = w / 2 + (st.x / st.z) * w * 0.42 + Math.sin(this.time * 1.3 + st.y * 6) * this.wobble * 14;
      const sy = h * 0.46 + (st.y / st.z) * h * 0.44 + Math.cos(this.time * 1.1 + st.x * 6) * this.wobble * 12;
      const pz = st.z + 0.035 + this.speed * 0.0007;
      const px = w / 2 + (st.x / pz) * w * 0.42;
      const py = h * 0.46 + (st.y / pz) * h * 0.44;
      if (sx < -30 || sx > w + 30 || sy < -30 || sy > h + 30) continue;
      const a = clamp(1 - st.z, 0.1, 0.9);
      ctx.strokeStyle = `rgba(180, 232, 255, ${a * 0.8})`;
      ctx.lineWidth = clamp(1.7 * (1 - st.z), 0.4, 1.7);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(px, py);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawRocks(ctx, w, h) {
    for (const r of this.rocks) {
      const px = w / 2 + (r.x / r.z) * w * 0.5;
      const py = h * 0.46 + (r.y / r.z) * h * 0.5;
      const rad = clamp((r.s * 24) / r.z, 3, 110);
      if (px < -140 || px > w + 140 || py < -140 || py > h + 140) continue;
      const alpha = clamp(0.65 - r.z * 0.4, 0.12, 0.65);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(r.rot);
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const ang = (i / 8) * Math.PI * 2;
        const rr = rad * (0.72 + ((Math.sin(i * 2.7 + r.s * 9) + 1) / 2) * 0.42);
        const x = Math.cos(ang) * rr;
        const y = Math.sin(ang) * rr;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(22, 32, 42, ${alpha})`;
      ctx.strokeStyle = `rgba(120, 150, 170, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  drawAsteroidBody(ctx, x, y, radius, green = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.time * 0.1);
    const halo = ctx.createRadialGradient(0, 0, radius * 0.2, 0, 0, radius * 2.1);
    halo.addColorStop(0, green ? 'rgba(85, 230, 165, 0.3)' : 'rgba(120, 180, 210, 0.18)');
    halo.addColorStop(1, 'rgba(85, 230, 165, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i < 11; i += 1) {
      const a = (i / 11) * Math.PI * 2;
      const rr = radius * (0.8 + ((Math.sin(i * 2.9 + 1.4) + 1) / 2) * 0.28);
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const rock = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, radius * 0.1, 0, 0, radius);
    rock.addColorStop(0, green ? '#20443c' : '#263645');
    rock.addColorStop(1, green ? '#0a1c1a' : '#0d1620');
    ctx.fillStyle = rock;
    ctx.strokeStyle = green ? 'rgba(125, 255, 200, 0.85)' : 'rgba(140, 190, 210, 0.6)';
    ctx.lineWidth = 1.4;
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = green ? 'rgba(85, 230, 165, 0.35)' : 'rgba(150, 180, 195, 0.22)';
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 4; i += 1) {
      const a = i * 1.7 + 0.4;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * radius * 0.35, Math.sin(a) * radius * 0.35, radius * (0.1 + i * 0.035), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawScienceBody(ctx, w, h) {
    const p = this.approachProgress;
    const x = w / 2 + (1 - p) * w * 0.22;
    const y = h * 0.38 + (1 - p) * h * 0.04;
    const radius = 18 + p * 15;
    this.drawAsteroidBody(ctx, x, y, radius, true);
    ctx.save();
    ctx.font = '7px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(125, 255, 200, 0.9)';
    ctx.fillText('CORPO SCIENTIFICO', x, y - radius - 22);
    ctx.fillStyle = 'rgba(190, 225, 215, 0.85)';
    const dist = Math.round(lerp(340, 78, p));
    ctx.fillText(`${dist} U · PRIORITÀ DI PUNTAMENTO`, x, y - radius - 11);
    ctx.strokeStyle = 'rgba(85, 230, 165, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, radius + 7 + Math.sin(this.time * 3) * 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  drawOrbitScene(ctx, w, h) {
    const { cx, cy, bodyR, rw, rh } = this.orbitLayout(w, h);
    this.drawAsteroidBody(ctx, cx, cy, bodyR, true);

    ctx.save();
    ctx.strokeStyle = 'rgba(85, 230, 165, 0.32)';
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const ship = this.shipScreen(w, h);
    if (this.scanning) {
      const beam = ctx.createLinearGradient(ship.x, ship.y, cx, cy);
      beam.addColorStop(0, 'rgba(125, 255, 200, 0.95)');
      beam.addColorStop(1, 'rgba(85, 230, 165, 0.25)');
      ctx.strokeStyle = beam;
      ctx.lineWidth = 3.2;
      ctx.shadowColor = 'rgba(85, 230, 165, 0.9)';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.moveTo(ship.x, ship.y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(225, 255, 240, 0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ship.x, ship.y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
      ctx.shadowBlur = 0;
      for (let i = 0; i < 3; i += 1) {
        const rr = bodyR + 6 + ((this.time * 26 + i * 12) % 34);
        ctx.strokeStyle = `rgba(85, 230, 165, ${0.5 - i * 0.12})`;
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.font = '7px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(125, 255, 200, 0.95)';
    ctx.fillText('CORPO SCIENTIFICO', cx, cy - bodyR - 24);
    ctx.fillStyle = 'rgba(215, 245, 235, 0.9)';
    ctx.fillText(SCIENCE_BODY.title.toUpperCase(), cx, cy - bodyR - 14);
    ctx.fillStyle = 'rgba(140, 190, 180, 0.8)';
    ctx.fillText('ORBITA STABILE · RAGGIO DI SICUREZZA', cx, cy + bodyR + 30);
    if (this.scanProgress > 0.01 || this.scanning) {
      ctx.font = '13px monospace';
      ctx.fillStyle = 'rgba(85, 230, 165, 0.95)';
      ctx.fillText(`${Math.round(this.scanProgress * 100)}%`, cx, cy + bodyR + 46);
    }
    ctx.restore();

    this.drawShipShape(ctx, ship.x, ship.y, ship.scale * 0.82, ship.tilt);
  }

  drawPickups(ctx, w, h) {
    for (const p of this.pickups) {
      if (p.collected) continue;
      const x = w / 2 + p.nx * w * 0.14;
      const y = h * 0.76 - p.ny * h * 0.12 + Math.sin(this.time * 2 + p.phase) * 2;
      const color = p.type === 'crystals' ? '#5fe7ff' : p.type === 'materials' ? '#ff9a3c' : p.type === 'data' ? '#b27cff' : '#55e6a5';
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(this.time * 0.9 + p.phase);
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.strokeStyle = color;
      ctx.fillStyle = 'rgba(6, 26, 36, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(6, 0);
      ctx.lineTo(0, 7);
      ctx.lineTo(-6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = color;
      ctx.font = '6.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.type === 'crystals' ? 'CRISTALLI' : p.type === 'materials' ? 'MATERIALI' : p.type === 'data' ? 'DATI' : 'CAMPIONI', x, y + 18);
    }
  }

  drawStation(ctx, w, h) {
    const p = this.stationApproach;
    const scale = 0.3 + p * 0.7;
    const x = w / 2 + (1 - p) * w * 0.24;
    const y = h * 0.34 + p * h * 0.12;
    const R = 26 * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.66, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + this.time * 0.12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * 0.25, Math.sin(a) * R * 0.25);
      ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 154, 60, 0.9)';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * R, Math.sin(a) * R, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(12, 34, 52, 0.95)';
    ctx.strokeStyle = 'rgba(150, 236, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (this.docked) {
      ctx.strokeStyle = 'rgba(85, 230, 165, 0.9)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, R + 8, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.font = '7px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(150, 220, 245, 0.9)';
    ctx.fillText('STAZIONE ORBITALE ARES', x, y - R - 14);
    ctx.fillStyle = 'rgba(190, 220, 235, 0.75)';
    ctx.fillText(this.docked ? 'ATTRAZZO COMPLETATO' : 'R · ATTRAZZO ASSISTITO', x, y - R - 4);
    ctx.restore();
  }

  drawShip(ctx, w, h) {
    const s = this.shipScreen(w, h);
    this.drawShipShape(ctx, s.x, s.y, s.scale, s.tilt);
  }

  drawShipShape(ctx, x, y, scale, tilt) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    const thrust = 8 + this.speed * 0.22 + this.boost * 26;
    const flame = ctx.createLinearGradient(0, 16, 0, 16 + thrust);
    flame.addColorStop(0, 'rgba(255, 190, 90, 0.9)');
    flame.addColorStop(0.5, 'rgba(255, 120, 60, 0.45)');
    flame.addColorStop(1, 'rgba(95, 231, 255, 0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.moveTo(-7, 15);
    ctx.lineTo(0, 15 + thrust);
    ctx.lineTo(7, 15);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = 'rgba(95, 231, 255, 0.55)';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(-7, -6);
    ctx.lineTo(-18, 6);
    ctx.lineTo(-16, 15);
    ctx.lineTo(-6, 11);
    ctx.lineTo(0, 16);
    ctx.lineTo(6, 11);
    ctx.lineTo(16, 15);
    ctx.lineTo(18, 6);
    ctx.lineTo(7, -6);
    ctx.closePath();
    ctx.fillStyle = 'rgba(14, 32, 46, 0.95)';
    ctx.strokeStyle = 'rgba(150, 236, 255, 0.9)';
    ctx.lineWidth = 1.2;
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = 'rgba(95, 231, 255, 0.8)';
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(-3, -3);
    ctx.lineTo(3, -3);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 154, 60, 0.75)';
    ctx.beginPath();
    ctx.moveTo(-13, 8); ctx.lineTo(-7, 10);
    ctx.moveTo(13, 8); ctx.lineTo(7, 10);
    ctx.stroke();

    if (this.repairActive) {
      ctx.strokeStyle = `rgba(255, 120, 90, ${0.5 + Math.sin(this.time * 8) * 0.25})`;
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.wobble > 0.25) {
      ctx.strokeStyle = `rgba(178, 124, 255, ${this.wobble * 0.5})`;
      ctx.beginPath();
      ctx.arc(0, 0, 30 + Math.sin(this.time * 6) * 4, 0.4, 2.2);
      ctx.stroke();
    }
    ctx.restore();

    if (this.repairActive) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 170, 110, 0.8)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i += 1) {
        const a = this.time * 4 + i * 1.3;
        const r0 = 14 + (i % 2) * 4;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
        ctx.lineTo(x + Math.cos(a) * (r0 + 9), y + Math.sin(a) * (r0 + 9));
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  drawEffects(ctx, w, h) {
    const s = this.shipScreen(w, h);
    const { cx, cy } = this.orbitLayout(w, h);
    ctx.save();
    for (const b of this.bolts) {
      ctx.strokeStyle = `rgba(120, 240, 255, ${clamp(b.life, 0, 1)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.x + b.x, s.y + b.y);
      ctx.lineTo(s.x + b.x, s.y + b.y + 16);
      ctx.stroke();
    }
    for (const r of this.rings) {
      const ox = r.at === 'body' ? cx : s.x;
      const oy = r.at === 'body' ? cy : s.y;
      ctx.strokeStyle = `rgba(85, 230, 165, ${clamp(r.a, 0, 1) * 0.7})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ox, oy, r.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawRepairBar(ctx, w, h) {
    if (!this.repairActive) return;
    const bw = Math.min(220, w * 0.38);
    const x = 14;
    const y = h - 82;
    const progress = 1 - this.repairTime / Math.max(0.1, this.repairDuration);
    ctx.save();
    ctx.font = '7px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255, 154, 60, 0.9)';
    ctx.fillText(`RIPARAZIONE SCAFO · ${Math.round(progress * 100)}% · COMANDI BLOCCATI`, x, y - 6);
    ctx.strokeStyle = 'rgba(255, 154, 60, 0.35)';
    ctx.strokeRect(x, y, bw, 5);
    ctx.fillStyle = 'rgba(255, 154, 60, 0.9)';
    ctx.fillRect(x + 1, y + 1, (bw - 2) * progress, 3);
    ctx.fillStyle = 'rgba(255, 200, 160, 0.8)';
    ctx.fillText('NAVE VULNERABILE · NESSUNA CURA AUTOMATICA', x, y + 15);
    ctx.restore();
  }

  drawScanBar(ctx, w, h) {
    const relevant = this.scanProgress > 0.01 || this.stageIndex === 2 || this.stageIndex === 3;
    if (!relevant || this.repairActive) return;
    const bw = Math.min(230, w * 0.4);
    const x = 14;
    const y = h - 52;
    const pct = Math.round(this.scanProgress * 100);
    ctx.save();
    ctx.font = '7px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(85, 230, 165, 0.85)';
    ctx.fillText(`SCANSIONE SCIENTIFICA · ${pct}%`, x, y - 6);
    ctx.strokeStyle = 'rgba(85, 230, 165, 0.35)';
    ctx.strokeRect(x, y, bw, 5);
    ctx.fillStyle = this.scanning ? 'rgba(125, 255, 200, 0.95)' : 'rgba(85, 230, 165, 0.75)';
    ctx.fillRect(x + 1, y + 1, (bw - 2) * this.scanProgress, 3);
    ctx.fillStyle = 'rgba(180, 220, 210, 0.85)';
    const state = this.orbiting
      ? this.scanning ? 'RAGGIO VERDE ATTIVO' : 'ORBITA STABILE · TIENI PREMUTO E'
      : 'FUORI ORBITA · R PER AVVICINARTI';
    ctx.fillText(`${SCIENCE_BODY.title.toUpperCase()} · ${state}`, x, y + 17);
    ctx.restore();
  }

  drawStageBanner(ctx, w, h) {
    if (this.stageBanner <= 0 || this.courseComplete) return;
    const stage = STAGES[this.stageIndex];
    if (!stage) return;
    const alpha = clamp(this.stageBanner, 0, 1);
    const pw = Math.min(330, w * 0.74);
    const x = (w - pw) / 2;
    const y = 10;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(4, 14, 24, 0.82)';
    ctx.strokeStyle = 'rgba(85, 230, 165, 0.45)';
    ctx.fillRect(x, y, pw, 46);
    ctx.strokeRect(x, y, pw, 46);
    ctx.font = '8px monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(85, 230, 165, 0.95)';
    ctx.fillText(`TAPPA ${this.stageIndex + 1} / ${STAGES.length} · ${stage.title}`, w / 2, y + 16);
    ctx.fillStyle = 'rgba(205, 225, 220, 0.85)';
    ctx.font = '7px monospace';
    const line = stage.objective.length > 70 ? `${stage.objective.slice(0, 69)}…` : stage.objective;
    ctx.fillText(line, w / 2, y + 29);
    ctx.fillStyle = 'rgba(95, 231, 255, 0.75)';
    ctx.fillText(stage.hint, w / 2, y + 39);
    ctx.restore();
  }

  drawCourseComplete(ctx, w, h) {
    const pw = Math.min(360, w * 0.82);
    const ph = 106;
    const x = (w - pw) / 2;
    const y = h / 2 - ph / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(3, 14, 20, 0.92)';
    ctx.strokeStyle = 'rgba(85, 230, 165, 0.65)';
    ctx.fillRect(x, y, pw, ph);
    ctx.strokeRect(x, y, pw, ph);
    ctx.textAlign = 'center';
    ctx.font = '12px monospace';
    ctx.fillStyle = 'rgba(125, 255, 200, 0.95)';
    ctx.fillText('PERCORSO COMPLETATO', w / 2, y + 30);
    ctx.font = '8px monospace';
    ctx.fillStyle = 'rgba(215, 240, 235, 0.9)';
    ctx.fillText('6 / 6 TAPPE · MECCANICHE DELLE MISSIONI PROVATE', w / 2, y + 50);
    ctx.fillStyle = 'rgba(95, 231, 255, 0.8)';
    ctx.fillText('VOLO · RACCOLTA · ORBITA · SCANSIONE · RIPARAZIONE · ATTRAZZO', w / 2, y + 68);
    ctx.fillStyle = 'rgba(160, 190, 185, 0.75)';
    ctx.fillText('AZZERA IL PERCORSO PER RIPROVARE LE TAPPE', w / 2, y + 86);
    ctx.restore();
  }

  drawCockpit(ctx, w, h) {
    ctx.save();
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.32)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.28);
    ctx.quadraticCurveTo(w * 0.18, h * 0.2, w * 0.28, 0);
    ctx.moveTo(w, h * 0.28);
    ctx.quadraticCurveTo(w * 0.82, h * 0.2, w * 0.72, 0);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.18)';
    ctx.beginPath();
    ctx.moveTo(0, h - 26);
    ctx.quadraticCurveTo(w / 2, h - 58, w, h - 26);
    ctx.stroke();
    ctx.fillStyle = 'rgba(95, 231, 255, 0.55)';
    ctx.font = '7px monospace';
    ctx.fillText('A.F.-01 · COCKPIT', 14, h * 0.24);
    ctx.strokeStyle = 'rgba(255, 154, 60, 0.4)';
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.46, Math.min(w, h) * 0.13, 0, Math.PI * 2);
    ctx.moveTo(w / 2 - 16, h * 0.46); ctx.lineTo(w / 2 + 16, h * 0.46);
    ctx.moveTo(w / 2, h * 0.46 - 16); ctx.lineTo(w / 2, h * 0.46 + 16);
    ctx.stroke();
    ctx.restore();
  }

  drawMap(ctx, w, h) {
    const pw = Math.min(380, w * 0.86);
    const ph = Math.min(170, h - 30);
    const x = (w - pw) / 2;
    const y = (h - ph) / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 14, 24, 0.94)';
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.45)';
    ctx.fillRect(x, y, pw, ph);
    ctx.strokeRect(x, y, pw, ph);
    ctx.font = '8px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(95, 231, 255, 0.85)';
    ctx.fillText('PERCORSO DI ADDESTRAMENTO · SEI TAPPE', x + 10, y + 15);

    const startX = x + 26;
    const step = (pw - 52) / (STAGES.length - 1);
    const baseY = y + ph * 0.52;
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < STAGES.length; i += 1) {
      const px = startX + step * i;
      const py = baseY + Math.sin(i * 1.1) * 12;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    STAGES.forEach((stage, i) => {
      const px = startX + step * i;
      const py = baseY + Math.sin(i * 1.1) * 12;
      const done = this.courseComplete || i < this.stageIndex;
      const active = !this.courseComplete && i === this.stageIndex;
      ctx.fillStyle = done ? 'rgba(85, 230, 165, 0.95)' : active ? 'rgba(95, 231, 255, 0.95)' : 'rgba(120, 150, 170, 0.45)';
      ctx.beginPath();
      ctx.arc(px, py, active ? 5 : 3.6, 0, Math.PI * 2);
      ctx.fill();
      if (active) {
        ctx.strokeStyle = 'rgba(95, 231, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(px, py, 9 + Math.sin(this.time * 3) * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.font = '6px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = done ? 'rgba(150, 240, 205, 0.9)' : active ? 'rgba(190, 240, 255, 0.95)' : 'rgba(140, 160, 175, 0.6)';
      const label = stage.title.length > 11 ? stage.title.slice(0, 10) : stage.title;
      ctx.fillText(label, px, py + 20);
    });

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(160, 190, 185, 0.8)';
    ctx.fillText(`TAPPA ${Math.min(this.stageIndex + 1, STAGES.length)} · ${STAGES[this.stageIndex].hint}`, x + 10, y + ph - 10);
    ctx.restore();
  }

  drawHelp(ctx, w, h) {
    const pw = Math.min(390, w * 0.84);
    const ph = Math.min(h - 22, 264);
    const x = (w - pw) / 2;
    const y = (h - ph) / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(3, 10, 18, 0.94)';
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.5)';
    ctx.fillRect(x, y, pw, ph);
    ctx.strokeRect(x, y, pw, ph);
    ctx.fillStyle = 'rgba(95, 231, 255, 0.9)';
    ctx.font = '8px monospace';
    ctx.fillText('RIFERIMENTO COMANDI · F1 PER CHIUDERE', x + 10, y + 14);
    const colW = (pw - 26) / 2;
    const rows = Math.ceil(BINDING_ACTIONS.length / 2);
    const rowH = Math.min(12, (ph - 30) / Math.max(1, rows));
    ctx.font = '7px monospace';
    BINDING_ACTIONS.forEach((a, i) => {
      const col = i < rows ? 0 : 1;
      const row = i % rows;
      const cx = x + 10 + col * colW;
      const cy = y + 28 + row * rowH;
      const keys = this.codesFor(a.id).map(keyLabel).join('/');
      ctx.fillStyle = 'rgba(95, 231, 255, 0.85)';
      ctx.fillText(keys.slice(0, 13), cx, cy);
      ctx.fillStyle = 'rgba(150, 175, 190, 0.8)';
      const label = a.label.length > 24 ? `${a.label.slice(0, 23)}…` : a.label;
      ctx.fillText(label, cx + 54, cy);
    });
    ctx.restore();
  }
}
