/* =========================================================
   HANGAR — personalizzazione 3D, potenziamenti, livrea
   ========================================================= */
import * as THREE from 'three';
import { createShipModel } from '../game/ship.js';
import { UPGRADE_DEFS, SYSTEM_KEYS, ARMAMENT_KEYS } from '../core/state.js';

const HULL_COLORS = ['#2c3d58', '#364a3f', '#4a2c36', '#1c2b45', '#4e5259', '#22343a', '#3b3348'];
const ACCENT_COLORS = ['#5fe7ff', '#ff9a3c', '#b27cff', '#55e6a5', '#ff5a6e', '#f2f5ff'];
const LIGHT_COLORS = ['#5fe7ff', '#ffe0a8', '#c39bff', '#7dffc4', '#ff8a96', '#ffffff'];

export class Hangar {
  constructor(state, onChange) {
    this.state = state;
    this.onChange = onChange;
    this.canvas = document.getElementById('hangar-canvas');
    this.theta = 0.6;
    this.phi = 0.18;
    this.dist = 36;
    this.autoSpin = true;
    this.tab = 'systems';
    this.context = 'menu';
    this.ready = false;
    this.drag = null;
    this.bindUI();
    this.bindCanvas();
  }

  ensureInit() {
    if (this.ready) return;
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1.6, 0.5, 300);
    this.camera.position.set(20, 10, 28);

    this.scene.add(new THREE.HemisphereLight(0x89c8ee, 0x0a121c, 1.15));
    const key = new THREE.DirectionalLight(0xcfe9ff, 3.2);
    key.position.set(12, 16, 14);
    this.scene.add(key);
    const rim = new THREE.PointLight(0x5fe7ff, 120, 80);
    rim.position.set(-14, 4, -14);
    this.scene.add(rim);
    const warm = new THREE.PointLight(0xff9a3c, 80, 70);
    warm.position.set(14, -5, 10);
    this.scene.add(warm);

    this.model = createShipModel(this.state.data.cosmetics);
    this.model.rotation.y = 0.5;
    this.scene.add(this.model);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0x2a8ba8, transparent: true, opacity: 0.28 });
    for (let i = 0; i < 3; i += 1) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(17 + i * 3.4, 0.09, 4, 96), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -7 + i * 0.02;
      this.scene.add(ring);
    }
    const glow = new THREE.Mesh(
      new THREE.CircleGeometry(16, 48),
      new THREE.MeshBasicMaterial({ color: 0x0a3550, transparent: true, opacity: 0.35 }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = -7.1;
    this.scene.add(glow);

    const starGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i += 1) {
      const r = 90 + Math.random() * 120;
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(b) * Math.cos(a);
      pos[i * 3 + 1] = r * Math.cos(b);
      pos[i * 3 + 2] = r * Math.sin(b) * Math.sin(a);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x9fdcff, size: 0.7, transparent: true, opacity: 0.75 })));

    this.ready = true;
    this.resize();
  }

  bindCanvas() {
    if (!this.canvas) return;
    this.canvas.addEventListener('pointerdown', (e) => {
      this.drag = { x: e.clientX, y: e.clientY, theta: this.theta, phi: this.phi };
      this.autoSpin = false;
      this.canvas.setPointerCapture(e.pointerId);
      this.canvas.style.cursor = 'grabbing';
    });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.drag) return;
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      this.theta = this.drag.theta + dx * 0.008;
      this.phi = Math.max(-0.5, Math.min(1.05, this.drag.phi + dy * 0.006));
    });
    const up = () => { this.drag = null; this.autoSpin = true; if (this.canvas) this.canvas.style.cursor = 'grab'; };
    this.canvas.addEventListener('pointerup', up);
    this.canvas.addEventListener('pointercancel', up);
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.dist = Math.max(20, Math.min(58, this.dist + e.deltaY * 0.02));
    }, { passive: false });
  }

  bindUI() {
    document.getElementById('hangar-tabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      this.tab = btn.dataset.tab;
      document.querySelectorAll('#hangar-tabs .tab').forEach((t) => t.classList.toggle('active', t === btn));
      ['systems', 'armaments', 'livery'].forEach((k) => {
        document.getElementById(`pane-${k}`)?.classList.toggle('hidden', k !== this.tab);
      });
    });

    document.querySelector('.hangar-side')?.addEventListener('click', (e) => {
      const upgBtn = e.target.closest('[data-upg]');
      if (upgBtn) {
        const key = upgBtn.dataset.upg;
        if (this.state.buyUpgrade(key)) {
          this.onChange?.('purchase', key);
          this.refresh();
        }
        return;
      }
      const sw = e.target.closest('[data-color]');
      if (sw) {
        const group = sw.dataset.group;
        this.state.data.cosmetics[group] = sw.dataset.color;
        this.state.save();
        this.model?.userData.applyCosmetics?.(this.state.data.cosmetics);
        this.onChange?.('livery', group);
        this.refresh();
      }
    });

    document.getElementById('pane-livery')?.addEventListener('click', () => {});
  }

  open(context = 'menu') {
    this.context = context;
    this.ensureInit();
    this.model.userData.applyCosmetics?.(this.state.data.cosmetics);
    this.autoSpin = true;
    this.tab = 'systems';
    document.querySelectorAll('#hangar-tabs .tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === 'systems'));
    ['systems', 'armaments', 'livery'].forEach((k) => {
      document.getElementById(`pane-${k}`)?.classList.toggle('hidden', k !== 'systems');
    });
    this.refresh();
    requestAnimationFrame(() => this.resize());
  }

  close() { this.drag = null; }

  resize() {
    if (!this.ready || !this.canvas) return;
    const w = this.canvas.clientWidth || 560;
    const h = this.canvas.clientHeight || 360;
    if (w === 0 || h === 0) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  render(dt) {
    if (!this.ready || !this.state) return;
    const cw = this.canvas.clientWidth || 560;
    const ch = this.canvas.clientHeight || 360;
    if (cw !== this._rw || ch !== this._rh) {
      this._rw = cw;
      this._rh = ch;
      this.resize();
    }
    if (this.autoSpin) this.theta += dt * 0.22;
    this.phi = Math.max(-0.5, Math.min(1.05, this.phi));
    const r = this.dist;
    this.camera.position.set(
      Math.cos(this.theta) * Math.cos(this.phi) * r,
      Math.sin(this.phi) * r + 3,
      Math.sin(this.theta) * Math.cos(this.phi) * r,
    );
    this.camera.lookAt(0, 1.2, 0);
    if (this.model) {
      this.model.rotation.z = Math.sin(performance.now() * 0.0006) * 0.02;
      const flames = this.model.userData.flames || [];
      flames.forEach((f, i) => { f.scale.set(1, 0.9 + Math.sin(performance.now() * 0.006 + i) * 0.1, 1); });
    }
    this.renderer.render(this.scene, this.camera);
  }

  /* ---------------- UI ---------------- */
  refresh() {
    const state = this.state;
    this.renderStats();
    this.renderUpgrades();
    this.renderLivery();
    const res = state.data.resources;
    const el = document.getElementById('hangar-res');
    if (el) {
      el.innerHTML = `<span>CRISTALLI <b>${res.crystals}</b></span><span>MATERIALI <b>${res.materials}</b></span><span>DATI <b>${res.data}</b></span><span>CAMPIONI <b>${res.samples}</b></span>`;
    }
    this.model?.userData.applyCosmetics?.(state.data.cosmetics);
  }

  renderStats() {
    const s = this.state;
    const el = document.getElementById('hangar-stats');
    if (!el) return;
    el.innerHTML = `
      <div>VELOCITÀ MAX <b>${(s.maxSpeed() * 10).toFixed(0)} M/S</b></div>
      <div>SCUDO <b>${s.shieldMax().toFixed(0)}</b></div>
      <div>MANOVRA <b>${(s.strafeMax()).toFixed(0)}</b></div>
      <div>RADAR <b>${(s.radarRange() / 100).toFixed(1)} KM</b></div>
      <div>IONICO <b>${s.ionDamage().toFixed(0)} DPS</b></div>
      <div>NUCLEARE <b>${s.nukeMax()} CARICHE</b></div>`;
  }

  renderUpgrades() {
    const build = (keys, paneId) => {
      const pane = document.getElementById(paneId);
      if (!pane) return;
      pane.innerHTML = keys.map((key) => {
        const def = UPGRADE_DEFS[key];
        const lvl = this.state.level(key);
        const cost = this.state.nextCost(key);
        const dots = Array.from({ length: def.max }, (_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('');
        let costHtml = 'MASSIMO';
        let disabled = true;
        if (cost) {
          const afford = this.state.canAfford(cost);
          costHtml = Object.entries(cost).map(([k, v]) => `${k === 'crystals' ? '◈' : k === 'materials' ? '▰' : '⌬'} ${v}`).join('  ');
          disabled = !afford.ok;
        }
        return `<div class="upg">
          <div class="upg-name">${def.name}</div>
          <div class="upg-level">LV ${lvl} / ${def.max}</div>
          <div class="upg-desc">${def.desc}</div>
          <div class="upg-track">${dots}</div>
          <button data-upg="${key}" ${disabled ? 'disabled' : ''}>${cost ? `POTENZIA · ${costHtml}` : 'LIVELLO MASSIMO'}</button>
        </div>`;
      }).join('');
    };
    build(SYSTEM_KEYS, 'pane-systems');
    build(ARMAMENT_KEYS, 'pane-armaments');
  }

  renderLivery() {
    const make = (id, group, colors) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = colors.map((c) => `<button class="swatch ${this.state.data.cosmetics[group] === c ? 'active' : ''}" data-group="${group}" data-color="${c}" style="background:${c}"></button>`).join('');
    };
    make('swatch-hull', 'hull', HULL_COLORS);
    make('swatch-accent', 'accent', ACCENT_COLORS);
    make('swatch-light', 'light', LIGHT_COLORS);
  }
}
