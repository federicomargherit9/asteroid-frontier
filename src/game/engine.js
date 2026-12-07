/* =========================================================
   ENGINE — renderer, cielo profondo, pianeti, menu olografico
   ========================================================= */
import * as THREE from 'three';
import { ZONES } from '../core/story.js';
import { createShipModel } from './ship.js';

function mulberry32(seed) {
  let a = seed;
  return function rand() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeJupiterTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const ctx = c.getContext('2d');
  const rand = mulberry32(21670);
  const bands = [
    ['#d8c3a0', 0.0], ['#b58d63', 0.09], ['#e6d5b6', 0.2], ['#9c6a45', 0.32],
    ['#dcc7a4', 0.44], ['#c19a6e', 0.56], ['#efdfc4', 0.68], ['#a97a55', 0.8], ['#cbb08a', 0.9], ['#8d6446', 1.0],
  ];
  for (let i = 0; i < bands.length - 1; i += 1) {
    const [color, at] = bands[i];
    const [nextColor, nextAt] = bands[i + 1];
    const y0 = at * c.height;
    const y1 = nextAt * c.height;
    const grad = ctx.createLinearGradient(0, y0, 0, y1);
    grad.addColorStop(0, color);
    grad.addColorStop(1, nextColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, y0, c.width, y1 - y0 + 1);
  }
  // turbolenza atmosferica
  for (let i = 0; i < 900; i += 1) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    const w = 30 + rand() * 220;
    const h = 1 + rand() * 5;
    ctx.globalAlpha = 0.05 + rand() * 0.12;
    ctx.fillStyle = rand() > 0.5 ? '#fff4dd' : '#6b4530';
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // vortici
  for (let i = 0; i < 16; i += 1) {
    const x = rand() * c.width;
    const y = c.height * (0.2 + rand() * 0.6);
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = '#5b3a26';
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 20 + rand() * 70, 6 + rand() * 12, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Grande Macchia Rossa
  const spotX = c.width * 0.66;
  const spotY = c.height * 0.63;
  const spot = ctx.createRadialGradient(spotX, spotY, 4, spotX, spotY, 96);
  spot.addColorStop(0, 'rgba(214, 96, 58, 0.95)');
  spot.addColorStop(0.5, 'rgba(190, 82, 52, 0.8)');
  spot.addColorStop(1, 'rgba(190, 82, 52, 0)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = spot;
  ctx.beginPath();
  ctx.ellipse(spotX, spotY, 96, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = '#f0c9a4';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(spotX, spotY, 70, 30, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeMarsTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  const rand = mulberry32(2167);
  ctx.fillStyle = '#8f4a31';
  ctx.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 500; i += 1) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    const r = 2 + rand() * 26;
    ctx.globalAlpha = 0.05 + rand() * 0.18;
    ctx.fillStyle = rand() > 0.45 ? '#c07a52' : '#5e2f20';
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.5 + rand() * 0.8), rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 60; i += 1) {
    const x = rand() * c.width;
    const y = rand() * c.height;
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#3f1f15';
    ctx.beginPath();
    ctx.arc(x, y, 2 + rand() * 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.75;
  ctx.fillStyle = '#e8e2da';
  ctx.fillRect(0, 0, c.width, 8);
  ctx.fillRect(0, c.height - 8, c.width, 8);
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.42, 'rgba(255,255,255,0.3)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Engine {
  constructor(canvas) {
    this.canvas = canvas;
    this.disposed = false;
    this.contextLost = false;
    this.contextLossHandler = null;
    this.contextRestoreHandler = null;
    this.onContextLost = (event) => {
      event.preventDefault();
      if (this.contextLost) return;
      this.contextLost = true;
      this.contextLossHandler?.();
    };
    this.onContextRestored = () => {
      this.contextLost = false;
      this.contextRestoreHandler?.();
    };
    this.onContextCreationError = (event) => {
      this.contextCreationError = event?.statusMessage || 'Creazione del contesto WebGL non riuscita.';
    };
    canvas.addEventListener('webglcontextlost', this.onContextLost, false);
    canvas.addEventListener('webglcontextrestored', this.onContextRestored, false);
    canvas.addEventListener('webglcontextcreationerror', this.onContextCreationError, false);
    this.quality = 'high';
    this.performanceTier = 0;
    this.time = 0;
    this.menuTime = 0;
    this.menuActive = true;
    this.shake = 0;
    this.jupiterCurrent = 0.5;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setClearColor(0x03060e, 1);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0a1420, 0.00075);
    this.camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.4, 9000);
    this.camera.position.set(0, 6, 26);

    this.ambient = new THREE.HemisphereLight(0x4f7fa0, 0x0a0e14, 0.95);
    this.scene.add(this.ambient);
    this.sun = new THREE.DirectionalLight(0xfff2dd, 2.1);
    this.sun.position.set(900, 600, -1600);
    this.scene.add(this.sun);
    this.fill = new THREE.DirectionalLight(0x3f6fae, 0.5);
    this.fill.position.set(-600, -200, 600);
    this.scene.add(this.fill);

    this.glowTex = makeGlowTexture();
    this.buildSky();
    this.buildPlanets();
    this.buildNebulae();
    this.buildSunSprite();
    this.buildSpeedDust();
    this.buildDeepDust();
    this.buildMeteorShower();
    this.buildMenuScene();

    this.onResize = this.resize.bind(this);
    this.onOrientation = () => setTimeout(this.onResize, 120);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onOrientation);
    this.resize();
    this.setZone(0, false);
  }

  /* ---------------- sky ---------------- */
  buildSky() {
    this.starGroup = new THREE.Group();
    this.scene.add(this.starGroup);
    this.buildStars(2600);
  }

  buildStars(count) {
    if (this.stars) {
      this.starGroup.remove(this.stars);
      this.stars.geometry.dispose();
      this.stars.material.dispose();
    }
    const rand = mulberry32(9917);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colors = [
      [0.86, 0.93, 1.0], [1.0, 1.0, 1.0], [1.0, 0.9, 0.72], [0.7, 0.84, 1.0], [1.0, 0.78, 0.6],
    ];
    for (let i = 0; i < count; i += 1) {
      const r = 3200 + rand() * 2600;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) * 0.75;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const c = colors[Math.floor(rand() * colors.length)];
      const b = 0.55 + rand() * 0.45;
      col[i * 3] = c[0] * b;
      col[i * 3 + 1] = c[1] * b;
      col[i * 3 + 2] = c[2] * b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 2.4, sizeAttenuation: false, vertexColors: true,
      transparent: true, opacity: 0.95, depthWrite: false,
    });
    this.stars = new THREE.Points(geo, mat);
    this.stars.frustumCulled = false;
    this.starGroup.add(this.stars);
  }

  buildNebulae() {
    this.nebulaGroup = new THREE.Group();
    this.scene.add(this.nebulaGroup);
    const rand = mulberry32(4412);
    this.nebulaSprites = [];
    for (let i = 0; i < 8; i += 1) {
      const mat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: i % 2 ? 0x2a4d70 : 0x143a5e,
        transparent: true,
        opacity: 0.13,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sp = new THREE.Sprite(mat);
      const angle = (i / 8) * Math.PI * 2 + rand();
      const dist = 3600 + rand() * 1600;
      sp.position.set(Math.cos(angle) * dist, (rand() - 0.5) * 1800, Math.sin(angle) * dist - 1200);
      const s = 2200 + rand() * 2600;
      sp.scale.set(s, s * (0.6 + rand() * 0.5), 1);
      this.nebulaGroup.add(sp);
      this.nebulaSprites.push(sp);
    }
  }

  buildPlanets() {
    this.jupiter = new THREE.Group();
    const jGeo = new THREE.SphereGeometry(1, 48, 32);
    const jMat = new THREE.MeshStandardMaterial({
      map: makeJupiterTexture(),
      roughness: 0.95,
      metalness: 0,
      emissive: 0x2a1e14,
      emissiveIntensity: 0.22,
    });
    this.jupiterMesh = new THREE.Mesh(jGeo, jMat);
    this.jupiter.add(this.jupiterMesh);

    // alone atmosferico
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0xffd9a6, transparent: true, opacity: 0.35,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    halo.scale.set(3.4, 3.4, 1);
    this.jupiter.add(halo);

    // lune principali
    const moonMat = new THREE.MeshStandardMaterial({ color: 0xc9c2b6, roughness: 1, emissive: 0x1a1712 });
    this.jupiterMoons = [];
    const moons = [
      [1.9, 0.055, 0xffe9cf], [2.5, 0.045, 0xd8d2c4], [3.3, 0.07, 0xb7a58c], [4.2, 0.05, 0x8f9aa8],
    ];
    moons.forEach(([orbit, size, color], i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(size, 12, 10), moonMat.clone());
      m.material.color.setHex(color);
      m.userData.orbit = orbit;
      m.userData.speed = 0.18 + i * 0.07;
      m.userData.phase = i * 1.7;
      this.jupiter.add(m);
      this.jupiterMoons.push(m);
    });
    this.jupiter.scale.setScalar(500);
    this.jupiter.position.set(-260, 150, -5400);
    this.scene.add(this.jupiter);

    // Marte
    this.mars = new THREE.Group();
    const marsMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 40, 28),
      new THREE.MeshStandardMaterial({ map: makeMarsTexture(), roughness: 1, metalness: 0 }),
    );
    this.mars.add(marsMesh);
    const mHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0xff9c6a, transparent: true, opacity: 0.22,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    mHalo.scale.set(3.1, 3.1, 1);
    this.mars.add(mHalo);
    this.mars.scale.setScalar(210);
    this.mars.position.set(1500, 260, -2600);
    this.scene.add(this.mars);
  }

  buildSunSprite() {
    const sun = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color: 0xffe6c2, transparent: true, opacity: 0.9,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    sun.scale.set(2200, 2200, 1);
    sun.position.set(4200, 2600, -7200);
    this.scene.add(sun);
  }

  buildSpeedDust() {
    this.dustSpeed = 0;
    this.dustOpacity = 0;
    const count = 260;
    const rand = mulberry32(771);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (rand() - 0.5) * 260;
      pos[i * 3 + 1] = (rand() - 0.5) * 160;
      pos[i * 3 + 2] = -rand() * 420;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xaee8ff, size: 1.5, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.speedDust = new THREE.Points(geo, mat);
    this.speedDust.frustumCulled = false;
    this.scene.add(this.speedDust);
  }

  buildDeepDust() {
    const count = 420;
    const rand = mulberry32(5521);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (rand() - 0.5) * 2800;
      pos[i * 3 + 1] = (rand() - 0.5) * 1800;
      pos[i * 3 + 2] = -rand() * 4200;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x8fb8d4, size: 2.2, transparent: true, opacity: 0.24,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.deepDust = new THREE.Points(geo, mat);
    this.deepDust.frustumCulled = false;
    this.scene.add(this.deepDust);
  }

  buildMeteorShower() {
    this.meteors = [];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    for (let i = 0; i < 10; i += 1) {
      const mat = new THREE.LineBasicMaterial({
        color: i % 3 === 0 ? 0xffd0a0 : 0xbfe9ff,
        transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const line = new THREE.Line(geo.clone(), mat);
      line.visible = false;
      line.frustumCulled = false;
      this.scene.add(line);
      this.meteors.push({ line, life: 0, max: 1, vel: new THREE.Vector3(), len: 20 });
    }
    this.meteorTimer = 7 + Math.random() * 9;
    this.eclipse = 0;
    this.eclipseTimer = 55 + Math.random() * 40;
  }

  spawnMeteor() {
    const slot = this.meteors.find((m) => m.life <= 0);
    if (!slot) return;
    const side = Math.random() > 0.5 ? 1 : -1;
    const start = this.camera.position.clone().add(new THREE.Vector3(side * (280 + Math.random() * 420), 90 + Math.random() * 240, -450 - Math.random() * 500));
    slot.vel.set(-side * (80 + Math.random() * 120), -70 - Math.random() * 90, 140 + Math.random() * 180);
    slot.len = 16 + Math.random() * 28;
    slot.max = 0.8 + Math.random() * 0.8;
    slot.life = slot.max;
    slot.line.position.copy(start);
    slot.line.visible = true;
    slot.line.material.opacity = 0.65;
    const arr = slot.line.geometry.attributes.position.array;
    arr[0] = 0; arr[1] = 0; arr[2] = 0;
    arr[3] = -slot.vel.x * 0.12; arr[4] = -slot.vel.y * 0.12; arr[5] = -slot.vel.z * 0.12;
    slot.line.geometry.attributes.position.needsUpdate = true;
  }

  updateAtmosphere(dt) {
    if (this.deepDust) {
      this.deepDust.position.z = (this.deepDust.position.z + dt * 14) % 900;
      this.deepDust.rotation.z += dt * 0.0015;
    }
    this.meteorTimer -= dt;
    if (this.meteorTimer <= 0) {
      this.meteorTimer = 9 + Math.random() * 18;
      const burst = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < burst; i += 1) setTimeout(() => this.spawnMeteor(), i * 180);
    }
    this.meteors.forEach((m) => {
      if (m.life <= 0) { m.line.visible = false; return; }
      m.life -= dt;
      m.line.position.addScaledVector(m.vel, dt);
      m.line.material.opacity = Math.max(0, m.life / m.max) * 0.65;
      if (m.life <= 0) m.line.visible = false;
    });

    this.eclipseTimer -= dt;
    if (this.eclipseTimer <= 0) {
      this.eclipseTimer = 80 + Math.random() * 70;
      this.eclipse = 1;
    }
    this.eclipse = Math.max(0, this.eclipse - dt * 0.12);
    if (!this.menuActive) {
      this.sun.intensity = 2.1 + Math.sin(this.time * 0.06) * 0.12 - this.eclipse * 1.25;
      this.ambient.intensity = 0.95 + Math.sin(this.time * 0.045) * 0.05 - this.eclipse * 0.18;
      this.nebulaSprites.forEach((sp, i) => {
        sp.position.x += Math.sin(this.time * 0.01 + i) * dt * 0.35;
        sp.material.opacity += (0.08 + (i % 3) * 0.045 - this.eclipse * 0.02 - sp.material.opacity) * Math.min(1, dt * 0.2);
      });
    }
  }

  /* ---------------- menu ---------------- */
  buildMenuScene() {
    this.menuGroup = new THREE.Group();
    this.scene.add(this.menuGroup);
    this.menuShip = createShipModel({ hull: '#2c3d58', accent: '#5fe7ff', light: '#5fe7ff' });
    this.menuShip.position.set(0, 2, 0);
    this.menuShip.rotation.y = 0.4;
    this.menuGroup.add(this.menuShip);

    const rand = mulberry32(331);
    const aMat = new THREE.MeshStandardMaterial({ color: 0x6a6a72, roughness: 0.95, flatShading: true });
    for (let i = 0; i < 26; i += 1) {
      const r = 5 + rand() * 16;
      const geo = new THREE.IcosahedronGeometry(r, 1);
      const p = geo.attributes.position;
      for (let v = 0; v < p.count; v += 1) {
        const n = 0.75 + rand() * 0.5;
        p.setXYZ(v, p.getX(v) * n, p.getY(v) * n, p.getZ(v) * n);
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, aMat);
      const ang = rand() * Math.PI * 2;
      const dist = 30 + rand() * 90;
      mesh.position.set(Math.cos(ang) * dist, (rand() - 0.5) * 46, Math.sin(ang) * dist - 40);
      mesh.userData.spin = new THREE.Vector3(rand() * 0.2, rand() * 0.2, rand() * 0.2);
      mesh.userData.decorative = true;
      this.menuGroup.add(mesh);
    }
    // luce dedicata per la scena menu
    const key = new THREE.PointLight(0x67c8ff, 220, 90);
    key.position.set(-22, 16, 12);
    this.menuGroup.add(key);
    const rim = new THREE.PointLight(0xff9a3c, 90, 70);
    rim.position.set(26, -8, -22);
    this.menuGroup.add(rim);
  }

  setMenuCosmetics(cos) {
    if (!this.menuShip) return;
    this.menuShip.userData.applyCosmetics?.(cos);
  }

  updateMenu(dt) {
    this.menuTime += dt;
    this.menuGroup.visible = true;
    this.speedDust.material.opacity = 0;
    if (this.menuShip) {
      this.menuShip.rotation.y = 0.4 + Math.sin(this.menuTime * 0.14) * 0.55;
      this.menuShip.rotation.z = Math.sin(this.menuTime * 0.22) * 0.08;
      this.menuShip.rotation.x = Math.sin(this.menuTime * 0.17) * 0.05;
      const flames = this.menuShip.userData.flames || [];
      flames.forEach((f, i) => {
        const s = 0.7 + Math.sin(this.menuTime * 8 + i) * 0.12;
        f.scale.set(1, s, 1);
      });
    }
    const angle = this.menuTime * 0.075;
    const radius = this.camera.aspect < 1 ? 54 : 40;
    this.camera.position.set(Math.sin(angle) * radius, 9 + Math.sin(this.menuTime * 0.21) * 2.4, Math.cos(angle) * radius);
    this.camera.lookAt(0, 2.5, 0);
    this.camera.fov = 55;
    this.camera.updateProjectionMatrix();
    this.menuGroup.children.forEach((c) => {
      if (c.userData.spin) {
        c.rotation.x += c.userData.spin.x * dt;
        c.rotation.y += c.userData.spin.y * dt;
        c.rotation.z += c.userData.spin.z * dt;
      }
    });
    this.jupiter.position.set(-300, 320, -3600);
    this.jupiter.scale.setScalar(760);
    this.jupiterMoons.forEach((m) => {
      const a = this.menuTime * m.userData.speed + m.userData.phase;
      m.position.set(Math.cos(a) * m.userData.orbit, Math.sin(a * 0.4) * 0.3, Math.sin(a) * m.userData.orbit);
    });
    this.mars.visible = false;
    this.ambient.intensity = 0.85;
  }

  showMenuScene(show) {
    this.menuActive = show;
    this.menuGroup.visible = show;
    this.mars.visible = show ? false : this.mars.visible;
  }

  /* ---------------- zones / environment ---------------- */
  setZone(idx, animate = true) {
    const zone = ZONES[Math.max(0, Math.min(ZONES.length - 1, idx))];
    const p = zone.palette;
    this.scene.fog.color.setHex(p.fog);
    this.scene.fog.density = p.fogDensity;
    this.renderer.setClearColor(p.fog, 1);
    this.ambient.color.setHex(p.ambient);
    this.sun.color.setHex(p.sun);
    if (p.sunPos) this.sun.position.set(...p.sunPos);
    if (this.stars) this.stars.material.color.setHex(0xffffff);
    this.nebulaSprites.forEach((sp, i) => {
      sp.material.color.setHex(p.nebula[i % p.nebula.length]);
      sp.material.opacity = 0.08 + (i % 3) * 0.045;
    });
    this.mars.visible = !!zone.mars;
    this.jupiterTarget = zone.jupiter.scale;
    if (!animate) this.jupiterCurrent = zone.jupiter.scale;
    this.jupiterTargetPos = new THREE.Vector3(...zone.jupiter.pos);
    if (!animate) this.jupiter.position.copy(this.jupiterTargetPos);
    this.zoneIndex = idx;
  }

  updateEnvironment(dt) {
    this.time += dt;
    this.updateAtmosphere(dt);
    if (this.starGroup) this.starGroup.position.copy(this.camera.position);
    // Giove cresce progressivamente durante il settore
    if (!this.menuActive) {
      const k = 1 - Math.exp(-dt * 0.28);
      this.jupiterCurrent += (this.jupiterTarget - this.jupiterCurrent) * k;
      this.jupiter.scale.setScalar(Math.max(1, this.jupiterCurrent * 1000));
      if (this.jupiterTargetPos) this.jupiter.position.lerp(this.jupiterTargetPos, 1 - Math.exp(-dt * 0.5));
      this.jupiter.rotation.y += dt * 0.012;
      this.jupiterMoons.forEach((m) => {
        const a = this.time * m.userData.speed + m.userData.phase;
        m.position.set(Math.cos(a) * m.userData.orbit, Math.sin(a * 0.4) * 0.3, Math.sin(a) * m.userData.orbit);
      });
    }
    this.shake = Math.max(0, this.shake - dt * 2.4);
    if (this.speedDust) {
      const pos = this.speedDust.geometry.attributes.position;
      const arr = pos.array;
      const dustStep = Number.isFinite(this.dustSpeed) ? this.dustSpeed : 0;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 2] += dustStep * dt;
        if (arr[i + 2] > 40) {
          arr[i + 2] = -420;
          arr[i] = (Math.random() - 0.5) * 260;
          arr[i + 1] = (Math.random() - 0.5) * 160;
        }
      }
      pos.needsUpdate = true;
      this.speedDust.position.copy(this.camera.position);
      this.speedDust.material.opacity += ((this.dustOpacity || 0) - this.speedDust.material.opacity) * Math.min(1, dt * 4);
    }
  }

  setSpeedDust(speedRatio, show, boosting) {
    this.dustSpeed = 60 + speedRatio * 420 + (boosting ? 420 : 0);
    this.dustOpacity = show ? Math.min(0.7, Math.max(0, speedRatio - 0.35) * 1.1 + (boosting ? 0.25 : 0)) : 0;
  }

  addShake(v) {
    const reduced = document.body.classList.contains('reduce-motion')
      || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reduced) return;
    this.shake = Math.min(1.6, this.shake + v);
  }

  /* ---------------- quality / resize ---------------- */
  setQuality(q) {
    this.quality = q;
    this.performanceTier = q === 'low' ? 2 : q === 'medium' ? 1 : 0;
    const dpr = window.devicePixelRatio || 1;
    if (q === 'low') {
      this.renderer.setPixelRatio(Math.min(dpr, 1));
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
      this.stars.geometry.setDrawRange(0, 900);
    } else if (q === 'medium') {
      this.renderer.setPixelRatio(Math.min(dpr, 1.4));
      this.stars.geometry.setDrawRange(0, 1700);
    } else {
      this.renderer.setPixelRatio(Math.min(dpr, 2));
      this.stars.geometry.setDrawRange(0, 2600);
    }
    this.applyPerformanceVisibility();
    this.resize();
  }

  /**
   * Degrado adattivo nell'ordine richiesto: prima il DPR, poi la polvere,
   * infine la geometria decorativa. I corpi di gioco restano invariati.
   */
  degradeQuality() {
    if (this.performanceTier >= 3) return false;
    this.performanceTier += 1;
    if (this.performanceTier === 1) {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
    }
    this.applyPerformanceVisibility();
    this.resize();
    return true;
  }

  applyPerformanceVisibility() {
    const tier = this.performanceTier;
    if (this.speedDust) this.speedDust.visible = tier < 2;
    if (this.deepDust) this.deepDust.visible = tier < 2;
    this.nebulaSprites?.forEach((sp) => { sp.visible = tier < 2; });
    this.meteors?.forEach((m) => { if (tier >= 2) m.line.visible = false; });
    // Il preset basso deve restare piu' leggero anche quando il degrado
    // adattivo non e' ancora scattato; il tier adattivo abbassa solo dopo.
    let starLimit = 2600;
    if (this.quality === 'low') starLimit = tier >= 3 ? 700 : 900;
    else if (this.quality === 'medium') starLimit = tier >= 3 ? 700 : 1700;
    else if (tier >= 2) starLimit = tier >= 3 ? 700 : 1200;
    if (this.stars) this.stars.geometry.setDrawRange(0, starLimit);
    if (this.menuGroup) {
      let decorative = 0;
      this.menuGroup.children.forEach((child) => {
        if (!child.userData.decorative) return;
        decorative += 1;
        child.visible = tier < 3 || decorative <= 10;
      });
    }
  }

  resize() {
    if (this.disposed || this.contextLost) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.hudCanvasResize) this.hudCanvasResize();
  }

  render() {
    if (this.disposed || this.contextLost) return;
    let ox = 0, oy = 0;
    if (this.shake > 0.001) {
      ox = (Math.random() - 0.5) * this.shake * 2.2;
      oy = (Math.random() - 0.5) * this.shake * 1.6;
      this.camera.position.x += ox;
      this.camera.position.y += oy;
    }
    this.renderer.render(this.scene, this.camera);
    if (ox || oy) {
      this.camera.position.x -= ox;
      this.camera.position.y -= oy;
    }
  }

  /** Per i test e per il pulsante diagnostico: simula una perdita reale. */
  simulateContextLoss() {
    if (this.disposed) return false;
    const gl = this.renderer?.getContext?.();
    const ext = gl?.getExtension?.('WEBGL_lose_context');
    if (ext) {
      ext.loseContext();
      return true;
    }
    this.canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
    return false;
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onOrientation);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost, false);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored, false);
    this.canvas.removeEventListener('webglcontextcreationerror', this.onContextCreationError, false);
    try { this.renderer?.dispose?.(); } catch (err) { console.warn(err); }
  }
}
