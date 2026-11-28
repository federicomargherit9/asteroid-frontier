/* =========================================================
   SIMULATORE DI VOLO — addestramento ai comandi nel manuale
   ========================================================= */
import { BINDING_ACTIONS, actionForCode, keyLabel } from '../core/bindings.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

const TARGETS = [
  { name: 'DRONE A-12', nx: 0.7, ny: 0.28 },
  { name: 'RELITTO K-7', nx: 0.26, ny: 0.36 },
  { name: 'ANOMALIA V-3', nx: 0.5, ny: 0.2 },
];

export class FlightSimulator {
  constructor(canvas, { getBindings, getProgress, onProgress } = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.getBindings = getBindings || (() => ({}));
    this.getProgress = getProgress || (() => []);
    this.onProgress = onProgress || (() => {});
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
    this.dom.complete?.classList.toggle('on', done === total);
  }

  syncChips() {
    if (!this.dom.checklist) return;
    BINDING_ACTIONS.forEach((a) => {
      const chip = this.dom.checklist.querySelector(`[data-sim-action="${a.id}"]`);
      if (chip) chip.classList.toggle('active', this.act(a.id));
    });
  }

  renderGate() {
    const gate = this.dom.gate;
    if (!gate) return;
    gate.classList.toggle('hidden', this.running && !this.paused);
    if (this.running && this.paused) {
      if (this.dom.gateTitle) this.dom.gateTitle.textContent = 'ADDESTRAMENTO IN PAUSA';
      if (this.dom.gateText) this.dom.gateText.textContent = `Premi ${this.codesFor('pause').map(keyLabel).join(' o ')} per riprendere. Il tasto CHIUDI in alto esce dal manuale.`;
      if (this.dom.gateBtn) this.dom.gateBtn.textContent = 'RIPRENDI IL VOLO';
    } else if (!this.running) {
      if (this.dom.gateTitle) this.dom.gateTitle.textContent = 'SIMULATORE IN ATTESA';
      if (this.dom.gateText) this.dom.gateText.textContent = 'Nessun rischio per lo scafo: avvia l\'addestramento, tieni la nave in volo e prova ogni comando.';
      if (this.dom.gateBtn) this.dom.gateBtn.textContent = 'AVVIA ADDESTRAMENTO';
    }
  }

  say(text) {
    this.message = text;
    this.messageTime = 2.6;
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
    this.last = performance.now();
    if (!this.raf) this.raf = window.requestAnimationFrame(this._tick);
  }

  close() {
    this.visible = false;
    this.running = false;
    this.paused = false;
    this.keys.clear();
    this.chip = { id: '', t: 0 };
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
    if (!this.visible) {
      // l'apertura del manuale chiama open(): qui si garantisce il loop
      this.open();
    }
    this.running = true;
    this.paused = false;
    this.last = performance.now();
    this.renderGate();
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
    this.resetState();
    this.syncProgress();
    this.onProgress([]);
    this.say('SIMULATORE AZZERATO');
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
    this.scan = 0;
    this.scanDone = 0;
    this.repairTime = 0;
    this.assist = 0;
    this.targetIdx = 0;
    this.targetDistance = 128;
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
    this.stars = Array.from({ length: 110 }, () => FlightSimulator.newStar(true));
    this.rocks = Array.from({ length: 7 }, () => ({
      x: Math.random() * 2 - 1,
      y: (Math.random() * 2 - 1) * 0.7,
      z: 0.35 + Math.random() * 0.9,
      s: 0.4 + Math.random() * 1.1,
      rot: Math.random() * 6.28,
      spin: (Math.random() - 0.5) * 0.6,
    }));
    if (this.dom.last) this.dom.last.textContent = '—';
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
    this.mark(action);
    this.press(action);
  }

  press(action) {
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
        this.repairTime = 6.5;
        this.say('RIPARAZIONE SCAFO · NAVE VULNERABILE');
        break;
      case 'stabilize':
        this.say('STABILIZZATORE IN AZIONE');
        break;
      case 'approach':
        this.assist = 2.6;
        this.say('AVVICINAMENTO ASSISTITO');
        break;
      case 'target':
        this.targetIdx = (this.targetIdx + 1) % TARGETS.length;
        this.say(`CONTATTO SELEZIONATO · ${TARGETS[this.targetIdx].name}`);
        break;
      case 'cockpit':
        this.cockpit = !this.cockpit;
        this.say(this.cockpit ? 'VISUALE COCKPIT' : 'VISUALE ESTERNA');
        break;
      case 'map':
        this.mapOverlay = !this.mapOverlay;
        this.say(this.mapOverlay ? 'MAPPA MISSIONE APERTA' : 'MAPPA CHIUSA');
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
    this.advanceScene(dt, this.speed);
    this.advanceEffects(dt);
  }

  update(dt) {
    if (this.chip.t > 0) this.chip.t -= dt;
    if (this.repairTime > 0) this.repairTime = Math.max(0, this.repairTime - dt);

    const left = this.act('left');
    const right = this.act('right');
    const up = this.act('up');
    const down = this.act('down');
    if (left) this.mark('left');
    if (right) this.mark('right');
    if (up) this.mark('up');
    if (down) this.mark('down');
    this.lateral = lerp(this.lateral, (right ? 1 : 0) - (left ? 1 : 0), Math.min(1, dt * 5));
    this.vertical = lerp(this.vertical, (up ? 1 : 0) - (down ? 1 : 0), Math.min(1, dt * 5));

    const accelerate = this.act('accelerate');
    const brake = this.act('brake');
    if (accelerate) this.mark('accelerate');
    if (brake) this.mark('brake');
    if (this.act('boost')) this.mark('boost');
    this.boost = Math.max(0, this.boost - dt);

    const baseSpeed = accelerate ? 68 : brake ? 20 : 42;
    this.speed = lerp(this.speed, baseSpeed + this.boost * 130, Math.min(1, dt * 2.4));

    const shieldHeld = this.act('shield');
    if (shieldHeld) this.mark('shield');
    this.shield = lerp(this.shield, shieldHeld ? 1 : 0, Math.min(1, dt * 6));

    if (this.act('stabilize')) {
      this.mark('stabilize');
      this.wobble = Math.max(0, this.wobble - dt * 1.5);
    } else {
      this.wobble = Math.min(0.6, this.wobble + dt * 0.035);
    }

    this.ionCooldown -= dt;
    if (this.act('ion') && this.ionCooldown <= 0) {
      this.mark('ion');
      this.bolts.push({ x: 0, y: -30, life: 1.1 });
      this.ionCooldown = 0.16;
    }

    const scanning = this.act('scan');
    if (scanning) {
      this.mark('scan');
      this.scan = Math.min(1, this.scan + dt / 1.7);
      this.ringCooldown -= dt;
      if (this.ringCooldown <= 0) {
        this.rings.push({ r: 26, a: 0.85 });
        this.ringCooldown = 0.45;
      }
      if (this.scan >= 1 && this.scanDone <= 0) {
        this.scanDone = 1.6;
        this.say('CAMPIONE ACQUISITO · DATI ARCHIVIATI');
      }
    } else {
      this.scan = Math.max(0, this.scan - dt * 0.8);
    }
    this.scanDone = Math.max(0, this.scanDone - dt);

    if (this.act('approach')) this.mark('approach');
    if (this.assist > 0) {
      this.assist -= dt;
      this.targetDistance = Math.max(42, this.targetDistance - dt * 26);
      if (this.targetDistance <= 42.5 && this.assist > 0) {
        this.assist = 0;
        this.say('DISTANZA DI SCANSIONE · 42 U');
      }
    }

    this.shipX = lerp(this.shipX, this.lateral * 0.9, Math.min(1, dt * 4));
    this.shipY = lerp(this.shipY, this.vertical * 0.9, Math.min(1, dt * 4));

    this.advanceScene(dt, this.speed);
    this.advanceEffects(dt);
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
    this.rings.forEach((r) => { r.r += dt * 130; r.a -= dt * 1.1; });
    this.rings = this.rings.filter((r) => r.a > 0);
    this.flash = Math.max(0, this.flash - dt * 1.5);
    this.shake = Math.max(0, this.shake - dt * 2.4);
    if (this.messageTime > 0) this.messageTime -= dt;
  }

  syncReadout() {
    const mode = this.running
      ? (this.act('accelerate') ? 'EMERGENZA' : this.act('brake') ? 'MANOVRA' : 'CROCIERA')
      : 'CROCIERA';
    const speed = `${Math.round(this.speed)} U/S`;
    const attitude = this.wobble > 0.3 ? 'INSTABILE · ANOMALIA' : this.wobble > 0.08 ? 'CORREZIONE' : 'STABILE';
    if (this.lastReadout.mode !== mode && this.dom.mode) { this.dom.mode.textContent = mode; this.lastReadout.mode = mode; }
    if (this.lastReadout.speed !== speed && this.dom.speed) { this.dom.speed.textContent = speed; this.lastReadout.speed = speed; }
    if (this.lastReadout.attitude !== attitude && this.dom.attitude) { this.dom.attitude.textContent = attitude; this.lastReadout.attitude = attitude; }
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
    this.drawTargets(ctx, w, h);
    this.drawShip(ctx, w, h);

    if (this.shield > 0.02) {
      ctx.save();
      ctx.strokeStyle = `rgba(95, 231, 255, ${0.45 * this.shield})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(w / 2 + this.shipX * w * 0.14, h * 0.76 + this.shipY * h * 0.12, 52 + Math.sin(this.time * 8) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(95, 231, 255, ${0.16 * this.shield})`;
      ctx.beginPath();
      ctx.arc(w / 2 + this.shipX * w * 0.14, h * 0.76 + this.shipY * h * 0.12, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    this.drawEffects(ctx, w, h);
    if (this.cockpit) this.drawCockpit(ctx, w, h);
    this.drawScanBar(ctx, w, h);
    this.drawRepairBar(ctx, w, h);
    if (this.mapOverlay) this.drawMap(ctx, w, h);
    if (this.helpOverlay) this.drawHelp(ctx, w, h);
    if (this.flash > 0) {
      ctx.fillStyle = `rgba(230, 250, 255, ${this.flash * 0.55})`;
      ctx.fillRect(0, 0, w, h);
    }
    if (this.messageTime > 0 && this.message) {
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(95, 231, 255, ${clamp(this.messageTime, 0, 1)})`;
      ctx.fillText(this.message, w / 2, h - 12);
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

  drawTargets(ctx, w, h) {
    ctx.save();
    ctx.font = '7.5px monospace';
    TARGETS.forEach((t, i) => {
      const active = i === this.targetIdx;
      const x = t.nx * w;
      const y = t.ny * h + Math.sin(this.time * 1.4 + i) * 5;
      const size = active ? 11 : 8;
      ctx.strokeStyle = active ? 'rgba(255, 154, 60, 0.95)' : 'rgba(95, 231, 255, 0.35)';
      ctx.lineWidth = active ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(x - size, y - size + 4); ctx.lineTo(x - size, y - size); ctx.lineTo(x - size + 4, y - size);
      ctx.moveTo(x + size - 4, y - size); ctx.lineTo(x + size, y - size); ctx.lineTo(x + size, y - size + 4);
      ctx.moveTo(x - size, y + size - 4); ctx.lineTo(x - size, y + size); ctx.lineTo(x - size + 4, y + size);
      ctx.moveTo(x + size - 4, y + size); ctx.lineTo(x + size, y + size); ctx.lineTo(x + size, y + size - 4);
      ctx.stroke();
      ctx.fillStyle = active ? 'rgba(255, 154, 60, 0.95)' : 'rgba(95, 231, 255, 0.45)';
      ctx.textAlign = 'left';
      ctx.fillText(t.name, x + size + 5, y - 1);
      if (active) {
        ctx.fillStyle = 'rgba(180, 210, 225, 0.8)';
        ctx.fillText(`${Math.round(this.targetDistance)} U · R PER AVVICINARE`, x + size + 5, y + 9);
      }
    });
    ctx.restore();
  }

  drawShip(ctx, w, h) {
    const x = w / 2 + this.shipX * w * 0.14;
    const y = h * 0.76 + this.shipY * h * 0.12;
    const scale = clamp(w / 640, 0.55, 1.15);
    const tilt = this.lateral * 0.3 + Math.sin(this.time * 9) * this.wobble * 0.22;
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

    if (this.wobble > 0.25) {
      ctx.strokeStyle = `rgba(178, 124, 255, ${this.wobble * 0.5})`;
      ctx.beginPath();
      ctx.arc(0, 0, 30 + Math.sin(this.time * 6) * 4, 0.4, 2.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawEffects(ctx, w, h) {
    const x = w / 2 + this.shipX * w * 0.14;
    const y = h * 0.76 + this.shipY * h * 0.12;
    ctx.save();
    for (const b of this.bolts) {
      ctx.strokeStyle = `rgba(120, 240, 255, ${clamp(b.life, 0, 1)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + b.x, y + b.y);
      ctx.lineTo(x + b.x, y + b.y + 16);
      ctx.stroke();
    }
    for (const r of this.rings) {
      ctx.strokeStyle = `rgba(85, 230, 165, ${clamp(r.a, 0, 1) * 0.7})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, r.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawRepairBar(ctx, w, h) {
    if (this.repairTime <= 0) return;
    const bw = Math.min(200, w * 0.34);
    const x = 14;
    const y = h - 78;
    const progress = 1 - this.repairTime / 6.5;
    ctx.save();
    ctx.font = '7px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255, 154, 60, 0.85)';
    ctx.fillText('RIPARAZIONE SCAFO · COMANDI BLOCCATI', x, y - 6);
    ctx.strokeStyle = 'rgba(255, 154, 60, 0.35)';
    ctx.strokeRect(x, y, bw, 5);
    ctx.fillStyle = 'rgba(255, 154, 60, 0.85)';
    ctx.fillRect(x + 1, y + 1, (bw - 2) * progress, 3);
    ctx.restore();
  }

  drawScanBar(ctx, w, h) {
    const bw = Math.min(200, w * 0.34);
    const x = 14;
    const y = h - 52;
    ctx.save();
    ctx.font = '7px monospace';
    ctx.fillStyle = 'rgba(95, 231, 255, 0.7)';
    ctx.textAlign = 'left';
    ctx.fillText('SCANSIONE SCIENTIFICA', x, y - 6);
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.3)';
    ctx.strokeRect(x, y, bw, 5);
    ctx.fillStyle = this.scan >= 1 ? 'rgba(85, 230, 165, 0.9)' : 'rgba(95, 231, 255, 0.8)';
    ctx.fillRect(x + 1, y + 1, (bw - 2) * this.scan, 3);
    ctx.fillStyle = 'rgba(140, 170, 185, 0.65)';
    ctx.fillText(`BERSAGLIO ${TARGETS[this.targetIdx].name} · ${Math.round(this.targetDistance)} U`, x, y + 17);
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
    const pw = Math.min(250, w * 0.48);
    const ph = Math.min(146, h * 0.58);
    const x = w - pw - 12;
    const y = 12;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 14, 24, 0.88)';
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.45)';
    ctx.fillRect(x, y, pw, ph);
    ctx.strokeRect(x, y, pw, ph);
    ctx.font = '7px monospace';
    ctx.fillStyle = 'rgba(95, 231, 255, 0.8)';
    ctx.fillText('MAPPA SETTORE · ADDESTRAMENTO', x + 8, y + 12);
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.1)';
    for (let i = 1; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 12 + (i * (ph - 22)) / 4);
      ctx.lineTo(x + pw - 8, y + 12 + (i * (ph - 22)) / 4);
      ctx.stroke();
    }
    const sx = x + pw * 0.5;
    const sy = y + ph - 20;
    const tx = x + pw * TARGETS[this.targetIdx].nx;
    const ty = y + 22 + ph * TARGETS[this.targetIdx].ny * 0.5;
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(255, 154, 60, 0.55)';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(95, 231, 255, 0.95)';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 7); ctx.lineTo(sx - 4, sy + 4); ctx.lineTo(sx + 4, sy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 154, 60, 0.95)';
    ctx.fillRect(tx - 2, ty - 2, 5, 5);
    ctx.fillStyle = 'rgba(180, 210, 225, 0.8)';
    ctx.fillText(`${Math.round(this.targetDistance)} U`, Math.min(tx + 6, x + pw - 34), ty + 3);
    ctx.restore();
  }

  drawHelp(ctx, w, h) {
    const pw = Math.min(360, w * 0.78);
    const ph = Math.min(h - 24, 250);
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
    const rowH = Math.min(13, (ph - 30) / 9);
    ctx.font = '7px monospace';
    BINDING_ACTIONS.forEach((a, i) => {
      const col = Math.floor(i / 9);
      const row = i % 9;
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
