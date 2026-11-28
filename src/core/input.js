/* =========================================================
   INPUT — tastiera, joystick virtuale, pulsanti touch
   ========================================================= */
const MOVE_LEFT = ['KeyA', 'ArrowLeft'];
const MOVE_RIGHT = ['KeyD', 'ArrowRight'];
const MOVE_UP = ['KeyW', 'ArrowUp'];
const MOVE_DOWN = ['KeyS', 'ArrowDown'];
const ACCEL = ['ShiftLeft', 'ShiftRight'];
const BRAKE = ['ControlLeft', 'ControlRight', 'KeyZ'];

export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    this.joy = { x: 0, y: 0, active: false };
    this.virtual = { boost: false, shield: false, ion: false, nuke: false, scan: false, accel: false };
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

  detectTouch() {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    this.touchDevice = coarse || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
    if (this.touchDevice) document.body.classList.add('touch-device');
  }

  onKeyDown(e) {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!this.enabled) return;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    this.keys.add(e.code);
    this.mapAction(e.code);
  }

  onKeyUp(e) {
    this.keys.delete(e.code);
  }

  mapAction(code) {
    switch (code) {
      case 'Escape':
      case 'Tab':
      case 'KeyP': this.pressed.add('pause'); break;
      case 'KeyM': this.pressed.add('map'); break;
      case 'KeyC': this.pressed.add('cockpit'); break;
      case 'KeyG': this.pressed.add('nuke'); break;
      case 'KeyX': this.pressed.add('shield'); break;
      case 'Space': this.pressed.add('boost'); break;
      default: break;
    }
  }

  isDown(codes) {
    for (const c of codes) if (this.keys.has(c)) return true;
    return false;
  }

  get axisX() {
    let v = 0;
    if (this.isDown(MOVE_RIGHT)) v += 1;
    if (this.isDown(MOVE_LEFT)) v -= 1;
    v += this.joy.x;
    return Math.max(-1, Math.min(1, v));
  }

  get axisY() {
    let v = 0;
    if (this.isDown(MOVE_UP)) v += 1;
    if (this.isDown(MOVE_DOWN)) v -= 1;
    v += this.joy.y;
    return Math.max(-1, Math.min(1, v));
  }

  get accelInput() {
    let v = 0;
    if (this.isDown(ACCEL) || this.virtual.accel) v += 1;
    if (this.isDown(BRAKE)) v -= 1;
    return v;
  }

  get boostHeld() { return this.isDown(['Space']) || this.virtual.boost; }
  get shieldHeld() { return this.isDown(['KeyX']) || this.virtual.shield; }
  get ionHeld() { return this.isDown(['KeyF']) || this.virtual.ion; }
  get scanHeld() { return this.isDown(['KeyE']) || this.virtual.scan; }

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
          if (key === 'nuke' || key === 'shield') this.pressed.add(key);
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
