/* =========================================================
   INPUT — tastiera configurabile, joystick virtuale, touch
   ========================================================= */
import { DEFAULT_BINDINGS, cloneBindings, actionForCode } from './bindings.js';

const PRESS_ACTIONS = new Set([
  'pause', 'map', 'cockpit', 'nuke', 'shield', 'help', 'target', 'approach', 'repair',
]);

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
    this.joyPointer = null;

    this._onKeyDown = this.onKeyDown.bind(this);
    this._onKeyUp = this.onKeyUp.bind(this);
    this._onBlur = () => { this.keys.clear(); this.resetVirtual(); };
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._onBlur();
    });

    this.detectTouch();
    this.bindJoystick();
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
    if (action && PRESS_ACTIONS.has(action)) this.pressed.add(action);
    if (action === 'help') this.pressed.add('help');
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
    v += this.joy.x;
    return Math.max(-1, Math.min(1, v));
  }

  get axisY() {
    let v = 0;
    if (this.isAction('up')) v += 1;
    if (this.isAction('down')) v -= 1;
    v += this.joy.y;
    return Math.max(-1, Math.min(1, v));
  }

  get accelInput() {
    let v = 0;
    if (this.isAction('accelerate') || this.virtual.accel) v += 1;
    if (this.isAction('brake') || this.virtual.maneuver) v -= 1;
    return v;
  }

  get accelerateHeld() { return this.isAction('accelerate') || this.virtual.accel; }
  get maneuverHeld() { return this.isAction('brake') || this.virtual.maneuver; }
  get boostHeld() { return this.isAction('boost') || this.virtual.boost; }
  get shieldHeld() { return this.isAction('shield') || this.virtual.shield; }
  get ionHeld() { return this.isAction('ion') || this.virtual.ion; }
  get scanHeld() { return this.isAction('scan') || this.virtual.scan; }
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

  resetVirtual() {
    for (const k of Object.keys(this.virtual)) this.virtual[k] = false;
    this.joy.x = 0; this.joy.y = 0; this.joy.active = false;
    const knob = document.querySelector('.stick-knob');
    if (knob) knob.style.transform = 'translate(0px, 0px)';
  }

  bindJoystick() {
    const zone = document.getElementById('joystick');
    if (!zone) return;
    const knob = zone.querySelector('.stick-knob');
    const max = 46;

    const setFrom = (ev) => {
      const r = zone.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      let dx = ev.clientX - cx;
      let dy = ev.clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
      if (knob) knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joy.x = dx / max;
      this.joy.y = -dy / max;
      this.joy.active = true;
    };

    zone.addEventListener('pointerdown', (ev) => {
      if (!this.enabled) return;
      ev.preventDefault();
      this.joyPointer = ev.pointerId;
      try { zone.setPointerCapture(ev.pointerId); } catch (err) { /* pointer sintetico */ }
      setFrom(ev);
    });
    zone.addEventListener('pointermove', (ev) => {
      if (this.joyPointer !== ev.pointerId) return;
      ev.preventDefault();
      setFrom(ev);
    });
    const end = (ev) => {
      if (this.joyPointer !== ev.pointerId) return;
      this.joyPointer = null;
      this.joy.x = 0; this.joy.y = 0; this.joy.active = false;
      if (knob) knob.style.transform = 'translate(0px, 0px)';
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    zone.addEventListener('lostpointercapture', end);
  }

  bindTouchButtons() {
    document.querySelectorAll('[data-touch]').forEach((btn) => {
      const key = btn.dataset.touch;
      const down = (ev) => {
        ev.preventDefault();
        if (!btn.classList.contains('active')) {
          btn.classList.add('active');
          if (PRESS_ACTIONS.has(key) || key === 'target' || key === 'approach') this.pressed.add(key);
        }
        if (key in this.virtual) this.virtual[key] = true;
      };
      const up = (ev) => {
        ev.preventDefault();
        btn.classList.remove('active');
        if (key in this.virtual) this.virtual[key] = false;
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }

  /** Synthetic press for UI buttons that mirror gameplay actions. */
  press(action) { this.pressed.add(action); }
}

export const input = new Input();
