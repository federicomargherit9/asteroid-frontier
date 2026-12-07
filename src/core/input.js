/* =========================================================
   INPUT — tastiera configurabile, joystick virtuale, touch
   ---------------------------------------------------------
   Una sola sorgente di stato per volo e simulatore:
   - joystick riutilizzabile (gioco e addestramento);
   - pulsanti touch con pointer capture (multitouch reale);
   - pressione/rilascio, perdita focus e annullamento centralizzati.
   ========================================================= */
import { DEFAULT_BINDINGS, cloneBindings, actionForCode } from './bindings.js';

const PRESS_ACTIONS = new Set([
  'pause', 'map', 'cockpit', 'nuke', 'shield', 'help', 'target', 'approach', 'repair', 'scan',
]);

const DEADZONE = 0.14;

function deadzone(v) {
  if (Math.abs(v) < DEADZONE) return 0;
  const sign = Math.sign(v);
  return sign * Math.min(1, (Math.abs(v) - DEADZONE) / (1 - DEADZONE));
}

export class Input {
  constructor(bindings) {
    this.bindings = cloneBindings(bindings);
    this.keys = new Set();
    this.pressed = new Set();
    this.joy = { x: 0, y: 0, active: false };
    this.virtual = {
      boost: false, shield: false, ion: false, nuke: false, scan: false,
      accel: false, maneuver: false, stabilize: false, approach: false, target: false,
    };
    this.touchDevice = false;
    this.enabled = true;
    this.joyZones = [];
    this.joyPointer = null;
    // Ultima sorgente usata: il simulatore mostra il prompt del dispositivo attivo.
    this.lastInput = null;

    this._onKeyDown = this.onKeyDown.bind(this);
    this._onKeyUp = this.onKeyUp.bind(this);
    this._onBlur = () => this.cancelAll();
    this._onVisibility = () => {
      if (document.hidden) this.cancelAll();
    };
    this._onOrientation = () => this.cancelAll();

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    document.addEventListener('visibilitychange', this._onVisibility);
    window.addEventListener('orientationchange', this._onOrientation);
    if (window.screen?.orientation?.addEventListener) {
      window.screen.orientation.addEventListener('change', this._onOrientation);
    }

    this.detectTouch();
    this.bindJoystick(document.getElementById('joystick'));
    this.bindJoystick(document.getElementById('sim-joystick'));
    this.bindTouchButtons();
  }

  setBindings(bindings) {
    this.bindings = cloneBindings(bindings);
  }

  codesFor(action) {
    return this.bindings[action] || DEFAULT_BINDINGS[action] || [];
  }

  detectTouch() {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    this.touchDevice = coarse || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
    if (this.touchDevice) document.body.classList.add('touch-device');
  }

  setMode(mode) {
    if (this.lastInput === mode) return;
    this.lastInput = mode;
    document.body.dataset.inputMode = mode;
    window.dispatchEvent(new CustomEvent('inputmodechange', { detail: { mode } }));
  }

  onKeyDown(e) {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!this.enabled) return;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'F1'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    this.keys.add(e.code);
    this.mapAction(e.code);
  }

  onKeyUp(e) {
    this.keys.delete(e.code);
  }

  mapAction(code) {
    const action = actionForCode(this.bindings, code);
    if (!action) return;
    this.setMode('keyboard');
    if (PRESS_ACTIONS.has(action)) this.pressed.add(action);
  }

  isDown(codes) {
    for (const c of codes) if (this.keys.has(c)) return true;
    return false;
  }

  isAction(action) {
    return this.isDown(this.codesFor(action));
  }

  get axisX() {
    let v = 0;
    if (this.isAction('right')) v += 1;
    if (this.isAction('left')) v -= 1;
    v += this.joy.active ? this.joy.x : 0;
    return Math.max(-1, Math.min(1, v));
  }

  get axisY() {
    let v = 0;
    if (this.isAction('up')) v += 1;
    if (this.isAction('down')) v -= 1;
    v += this.joy.active ? this.joy.y : 0;
    return Math.max(-1, Math.min(1, v));
  }

  get accelInput() {
    let v = 0;
    if (this.accelerateHeld) v += 1;
    if (this.maneuverHeld) v -= 1;
    return v;
  }

  get accelerateHeld() { return this.isAction('accelerate') || this.virtual.accel; }
  get maneuverHeld() { return this.isAction('brake') || this.virtual.maneuver; }
  get boostHeld() { return this.isAction('boost') || this.virtual.boost; }
  get shieldHeld() { return this.isAction('shield') || this.virtual.shield; }
  get ionHeld() { return this.isAction('ion') || this.virtual.ion; }
  get scanHeld() { return this.isAction('scan') || this.virtual.scan; }
  get scanPressed() { return this.pressed.has('scan'); }
  get stabilizeHeld() { return this.isAction('stabilize') || this.virtual.stabilize; }

  consume(action) {
    if (this.pressed.has(action)) {
      this.pressed.delete(action);
      return true;
    }
    return false;
  }

  endFrame() {
    this.pressed.clear();
  }

  /* ---------- joystick condiviso ---------- */
  bindJoystick(zone) {
    if (!zone || zone.dataset.stickBound) return;
    zone.dataset.stickBound = '1';
    const knob = zone.querySelector('.stick-knob');
    const state = { zone, knob, pointerId: null };
    this.joyZones.push(state);

    const radius = () => Math.max(20, zone.getBoundingClientRect().width * 0.33);

    const setFrom = (ev) => {
      const r = zone.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      let dx = ev.clientX - cx;
      let dy = ev.clientY - cy;
      const len = Math.hypot(dx, dy);
      const max = radius();
      if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
      if (knob) knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joy.x = deadzone(dx / max);
      this.joy.y = deadzone(-dy / max);
      this.joy.active = true;
      this.joyPointer = ev.pointerId;
      this.setMode('touch');
    };

    zone.addEventListener('pointerdown', (ev) => {
      if (!this.enabled) return;
      ev.preventDefault();
      state.pointerId = ev.pointerId;
      try { zone.setPointerCapture(ev.pointerId); } catch (err) { /* pointer sintetico */ }
      setFrom(ev);
    });
    zone.addEventListener('pointermove', (ev) => {
      if (state.pointerId !== ev.pointerId) return;
      ev.preventDefault();
      setFrom(ev);
    });
    const end = (ev) => {
      if (state.pointerId !== ev.pointerId) return;
      state.pointerId = null;
      this.joyPointer = null;
      this.joy.x = 0;
      this.joy.y = 0;
      this.joy.active = false;
      if (knob) knob.style.transform = 'translate(0px, 0px)';
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    zone.addEventListener('lostpointercapture', end);
    zone.addEventListener('contextmenu', (ev) => ev.preventDefault());
  }

  /* ---------- pulsanti touch ---------- */
  bindTouchButtons(root = document) {
    root.querySelectorAll('[data-touch]').forEach((btn) => {
      if (btn.dataset.touchBound) return;
      btn.dataset.touchBound = '1';
      // Ogni pulsante traccia i propri puntatori: due dita possono tenere
      // premuti joystick e SCAN/STAB/IMPULSO senza rilasciarsi a vicenda.
      const pointers = new Set();

      const down = (ev) => {
        if (!this.enabled) return;
        const key = btn.dataset.touch;
        if (!key) return;
        ev.preventDefault();
        pointers.add(ev.pointerId);
        try { btn.setPointerCapture(ev.pointerId); } catch (err) { /* pointer sintetico */ }
        this.setMode('touch');
        btn.classList.add('active');
        if (PRESS_ACTIONS.has(key)) this.pressed.add(key);
        if (key in this.virtual) this.virtual[key] = true;
      };

      const up = (ev) => {
        const key = btn.dataset.touch;
        pointers.delete(ev.pointerId);
        if (pointers.size > 0) return;
        btn.classList.remove('active');
        if (key && key in this.virtual) this.virtual[key] = false;
      };

      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('lostpointercapture', up);
      btn.addEventListener('contextmenu', (ev) => ev.preventDefault());
    });
  }

  /**
   * Annulla ogni pressione: perdita focus, cambio app, rotazione o uscita
   * dalla schermata. Simulatore e volo leggono lo stesso stato, quindi
   * nessuno dei due può restare con un comando bloccato.
   */
  cancelAll() {
    this.keys.clear();
    this.pressed.clear();
    for (const k of Object.keys(this.virtual)) this.virtual[k] = false;
    this.joy.x = 0;
    this.joy.y = 0;
    this.joy.active = false;
    this.joyPointer = null;
    for (const state of this.joyZones) {
      state.pointerId = null;
      if (state.knob) state.knob.style.transform = 'translate(0px, 0px)';
    }
    document.querySelectorAll('[data-touch].active').forEach((btn) => btn.classList.remove('active'));
  }

  resetVirtual() {
    this.cancelAll();
  }

  /** Synthetic press for UI buttons that mirror gameplay actions. */
  press(action) { this.pressed.add(action); }
}

export const input = new Input();
