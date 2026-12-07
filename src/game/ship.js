/* =========================================================
   SHIP — modello procedurale e fisica di volo
   ========================================================= */
import * as THREE from 'three';
import { rngFor } from '../core/rng.js';

function flameMaterial(color) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export function createShipModel(cosmetics = {}) {
  const hullHex = cosmetics.hull || '#2c3d58';
  const accentHex = cosmetics.accent || '#5fe7ff';
  const lightHex = cosmetics.light || '#5fe7ff';

  const group = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    color: hullHex, metalness: 0.72, roughness: 0.34, emissive: 0x000000,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x121a26, metalness: 0.85, roughness: 0.42,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentHex, emissive: accentHex, emissiveIntensity: 1.6, metalness: 0.4, roughness: 0.3,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x081826, metalness: 0.9, roughness: 0.08,
    emissive: accentHex, emissiveIntensity: 0.22,
  });

  // fusoliera
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(1.5, 6.4, 8, 18), hullMat);
  body.rotation.x = Math.PI / 2;
  body.scale.set(1, 1, 0.86);
  group.add(body);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.46, 4.4, 18), hullMat);
  nose.rotation.x = -Math.PI / 2;
  nose.position.z = -6.4;
  group.add(nose);

  const noseTip = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.5, 12), accentMat);
  noseTip.rotation.x = -Math.PI / 2;
  noseTip.position.z = -8.4;
  group.add(noseTip);

  // dorso / schiena
  const spine = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 5.8), darkMat);
  spine.position.set(0, 1.2, 1.4);
  group.add(spine);

  // ali principali
  const wingGeo = new THREE.BoxGeometry(6.6, 0.22, 2.5);
  for (const sign of [-1, 1]) {
    const wing = new THREE.Mesh(wingGeo, hullMat);
    wing.position.set(sign * 3.7, -0.35, 1.6);
    wing.rotation.y = sign * -0.22;
    wing.rotation.z = sign * -0.06;
    group.add(wing);

    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 3.1), darkMat);
    tip.position.set(sign * 6.6, -0.3, 2.2);
    tip.rotation.y = sign * -0.42;
    group.add(tip);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.09, 0.16), accentMat);
    stripe.position.set(sign * 2.9, 0.02, 0.5);
    stripe.rotation.y = sign * -0.22;
    group.add(stripe);

    const nav = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 8, 8),
      new THREE.MeshBasicMaterial({ color: sign < 0 ? 0xff3b4e : 0x4dffa6 }),
    );
    nav.position.set(sign * 6.7, -0.28, 3.6);
    group.add(nav);

    // motori
    const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 3.4, 14), darkMat);
    nacelle.rotation.x = Math.PI / 2;
    nacelle.position.set(sign * 1.95, -0.1, 4.1);
    group.add(nacelle);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.11, 8, 18), accentMat);
    ring.position.set(sign * 1.95, -0.1, 5.75);
    group.add(ring);

    const nozzle = new THREE.Mesh(
      new THREE.CircleGeometry(0.85, 16),
      new THREE.MeshBasicMaterial({ color: lightHex, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    nozzle.position.set(sign * 1.95, -0.1, 5.79);
    group.add(nozzle);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.8, 4.2, 14, 1, true), flameMaterial(lightHex));
    flame.rotation.x = Math.PI / 2;
    flame.position.set(sign * 1.95, -0.1, 7.9);
    group.add(flame);
    group.userData.flames = group.userData.flames || [];
    group.userData.flames.push(flame);
  }

  // pinna verticale
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 2.6), hullMat);
  fin.position.set(0, 1.9, 4.1);
  fin.rotation.x = -0.18;
  group.add(fin);
  const finLight = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 2.2), accentMat);
  finLight.position.set(0, 3.0, 4.0);
  group.add(finLight);

  // abitacolo
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.15, 20, 14), glassMat);
  canopy.scale.set(1, 0.62, 1.9);
  canopy.position.set(0, 0.95, -2.6);
  group.add(canopy);
  const canopyRim = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.06, 6, 20), accentMat);
  canopyRim.rotation.x = Math.PI / 2;
  canopyRim.scale.set(1, 1.9, 1);
  canopyRim.position.set(0, 0.92, -2.6);
  group.add(canopyRim);

  // luci di posizione
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlow(), color: lightHex, transparent: true, opacity: 0.75,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  glow.scale.set(7, 7, 1);
  glow.position.set(0, -0.2, 6.4);
  group.add(glow);

  const engineLight = new THREE.PointLight(new THREE.Color(lightHex), 40, 55, 2);
  engineLight.position.set(0, 0, 6);
  group.add(engineLight);

  // bolla scudo
  const shieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(9.2, 22, 16),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex), transparent: true, opacity: 0,
      wireframe: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  shieldMesh.visible = false;
  group.add(shieldMesh);

  group.userData.parts = { hullMat, darkMat, accentMat, glassMat, shieldMesh, engineLight, glow, flames: group.userData.flames };
  group.userData.applyCosmetics = (cos = {}) => {
    const h = cos.hull || hullHex;
    const a = cos.accent || accentHex;
    const l = cos.light || lightHex;
    hullMat.color.set(h);
    accentMat.color.set(a);
    accentMat.emissive.set(a);
    glassMat.emissive.set(a);
    shieldMesh.material.color.set(a);
    engineLight.color.set(l);
    glow.material.color.set(l);
    group.userData.flames?.forEach((f) => f.material.color.set(l));
  };

  return group;
}

let _glowTex;
function makeGlow() {
  if (_glowTex) return _glowTex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  _glowTex = new THREE.CanvasTexture(c);
  _glowTex.colorSpace = THREE.SRGBColorSpace;
  return _glowTex;
}

export class Ship {
  constructor(engine, state, seed = 0xA57E2167) {
    this.engine = engine;
    this.state = state;
    this.seed = seed >>> 0;
    this.rng = rngFor(this.seed, 3);
    this.simTime = 0;
    this.model = createShipModel(state.data.cosmetics);
    engine.scene.add(this.model);
    this.pos = new THREE.Vector3(0, 0, 0);
    this.vx = 0;
    this.vy = 0;
    this.speed = 70;
    this.bank = 0;
    this.pitchVis = 0;
    this.alive = true;
    this.boosting = false;
    this.shieldActive = false;
    this.emergency = false;
    this.invuln = 0;
    this.hitFlash = 0;
    this.instability = 0;
    this.scanning = false;
    this.mode = 'cruise';
    this.emergency = false;
    this.stabilizing = false;
    this.energyLocked = false;
    this.repairing = false;
    this.anomalyIntensity = 0;
    this.approachTarget = null;
    this.approachDistance = Infinity;
    this.orbiting = false;
    this.orbitAngle = 0;
    this.orbitRadius = 52;
    this.orbitDir = 1;
    this.orbitSpeed = 0.48;
    this._orbitReady = false;
    this.lastImpact = null;
    this.zoneIndex = 0;
    this.startZ = 0;
    this.reset(0, 0);
  }

  reset(zStart = 0, zoneIndex = 0, keepHull = true) {
    const st = this.state;
    this.zoneIndex = zoneIndex;
    this.simTime = 0;
    this.rng = rngFor(this.seed, (zoneIndex + 1) * 43);
    // startZ resta l'origine del settore: se si riparte da un checkpoint
    // intermedio, la posizione negativa fa crescere subito la distanza percorsa.
    this.startZ = 0;
    this.pos.set(0, 0, zStart);
    this.vx = 0; this.vy = 0;
    this.speed = st.cruiseSpeed() * 0.7;
    this.hull = 100;
    this.shield = st.shieldMax();
    this.shieldMax = st.shieldMax();
    this.energy = st.energyMax();
    this.boostCharge = 100;
    this.nukes = st.nukeMax();
    this.alive = true;
    this.invuln = 3;
    this.shieldDelay = 0;
    this.hitFlash = 0;
    this.instability = 0;
    this.scanning = false;
    this.mode = 'cruise';
    this.stabilizing = false;
    this.energyLocked = false;
    this.repairing = false;
    this.anomalyIntensity = 0;
    this.approachTarget = null;
    this.approachDistance = Infinity;
    this.orbiting = false;
    this.orbitAngle = 0;
    this.orbitRadius = 52;
    this.orbitDir = 1;
    this.orbitSpeed = 0.48;
    this._orbitReady = false;
    this.lastImpact = null;
    this.model.visible = true;
    this.model.position.copy(this.pos);
    this.model.rotation.set(0, 0, 0);
    this.stats = { scans: 0, avoided: 0, distance: 0, crystals: 0 };
    this.shieldMesh().visible = false;
  }

  shieldMesh() { return this.model.userData.parts.shieldMesh; }

  setSeed(seed) {
    this.seed = (Number(seed) || 0) >>> 0;
    this.rng = rngFor(this.seed, 3);
  }

  applyCosmetics(cos) { this.model.userData.applyCosmetics?.(cos); }

  setApproach(target) {
    // Anche un corpo già analizzato resta orbitabile: T + R devono
    // funzionare allo stesso modo su asteroidi, scienza, droni e stazione.
    const valid = !!target && (target.isStation || target.alive !== false);
    this.approachTarget = valid ? target : null;
    this.approachDistance = this.approachTarget
      ? this.approachTarget.mesh.position.distanceTo(this.pos)
      : Infinity;
    this.orbiting = false;
    this._orbitReady = false;
    if (this.approachTarget && !this.approachTarget.isStation) {
      const p = this.approachTarget.mesh.position;
      this.orbitAngle = Math.atan2(this.pos.y - p.y, this.pos.x - p.x);
      this.orbitRadius = Math.min(82, Math.max(48, Math.hypot(this.pos.x - p.x, this.pos.y - p.y)));
      this.orbitDir = (this.pos.x - p.x) >= 0 ? 1 : -1;
    }
    if (!this.approachTarget) this.mode = 'cruise';
  }

  clearApproach() {
    this.approachTarget = null;
    this.approachDistance = Infinity;
    this.orbiting = false;
    this._orbitReady = false;
  }

  /**
   * Orbita stabile attorno a un corpo: la nave mantiene un raggio di
   * sicurezza, gira sul piano laterale e resta 64 unità dietro il centro.
   * Il pilota può invertire il senso di rotazione con A/D; i propulsori
   * principali (SHIFT o impulso) interrompono l'orbita.
   */
  enterOrbit(dt, body, ctrl = {}, limits = null) {
    const p = body.mesh.position;
    this.orbiting = true;
    this.mode = 'orbit';
    if (!this._orbitReady) {
      this._orbitReady = true;
      this.orbitAngle = Math.atan2(this.pos.y - p.y, this.pos.x - p.x);
    }
    // L'orbita resta dentro il corridoio navigabile: i corpi scientifici
    // non devono spingere la nave fuori dai limiti della mappa.
    const maxX = limits ? limits.halfW - Math.abs(p.x - limits.centerX) - 8 : 82;
    const maxY = limits ? limits.halfH - Math.abs(p.y) - 8 : 82;
    const maxRadius = Math.max(34, Math.min(82, maxX, maxY));
    const desiredRadius = Math.max(34, Math.min(maxRadius, (body.radius || 15) * 1.1 + 38));
    this.orbitRadius += (desiredRadius - this.orbitRadius) * Math.min(1, dt * 1.6);
    this.orbitSpeed = 0.46 + this.state.level('maneuver') * 0.02;
    const steer = Number(ctrl.x) || 0;
    if (Math.abs(steer) > 0.35) this.orbitDir = steer > 0 ? 1 : -1;
    this.orbitAngle += this.orbitSpeed * this.orbitDir * dt;

    const destX = p.x + Math.cos(this.orbitAngle) * this.orbitRadius;
    const destY = p.y + Math.sin(this.orbitAngle) * this.orbitRadius;
    const destZ = p.z + Math.max(46, Math.min(64, this.orbitRadius * 0.85));
    const prevX = this.pos.x;
    const prevY = this.pos.y;
    const k = Math.min(1, dt * 2.4);
    this.pos.x += (destX - this.pos.x) * k;
    this.pos.y += (destY - this.pos.y) * k;
    this.pos.z += (destZ - this.pos.z) * k;
    this.vx = (this.pos.x - prevX) / Math.max(dt, 0.0001);
    this.vy = (this.pos.y - prevY) / Math.max(dt, 0.0001);
    this.speed += (0 - this.speed) * Math.min(1, dt * 3.2);
  }

  get distance() { return Math.max(0, this.startZ - this.pos.z); }
  get speedDisplay() { return Math.round(this.speed * 10); }
  get noseWorld() { return new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z - 7.5); }
  get forward() { return new THREE.Vector3(0, 0, -1); }

  setCockpit(enabled) {
    this.model.visible = !enabled;
  }

  update(dt, ctrl, limits) {
    if (!this.alive) return;
    this.simTime += dt;
    const st = this.state;
    this.invuln = Math.max(0, this.invuln - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.instability = Math.max(0, this.instability - dt);
    this.shieldDelay = Math.max(0, this.shieldDelay - dt);

    /* ---- modalità di navigazione ---- */
    let approach = this.approachTarget;
    let steerX = ctrl.x;
    let steerY = ctrl.y;
    let target = st.cruiseSpeed();
    let maneuver = !!ctrl.maneuver;
    let orbitActive = false;
    this.repairing = !!ctrl.repair;

    if (approach) {
      const p = approach.mesh.position;
      const dx = p.x - this.pos.x;
      const dy = p.y - this.pos.y;
      const dz = p.z - this.pos.z;
      this.approachDistance = Math.hypot(dx, dy, dz);
      const station = !!approach.isStation;
      const wantOrbit = !station && (this.orbiting || this.approachDistance < 132);

      if (wantOrbit && this.orbiting && (ctrl.emergency || ctrl.boost)) {
        // I propulsori principali interrompono l'orbita e riprendono la rotta.
        this.clearApproach();
        approach = null;
      } else if (wantOrbit) {
        orbitActive = true;
        this.enterOrbit(dt, approach, ctrl, limits);
        maneuver = true;
        target = 0;
      } else {
        const gainX = station ? 34 : 58;
        const gainY = station ? 30 : 52;
        steerX = Math.max(-1, Math.min(1, dx / gainX));
        steerY = Math.max(-1, Math.min(1, dy / gainY));
        target = this.approachDistance > 320
          ? st.cruiseSpeed() * 1.45
          : this.approachDistance > 130
            ? st.maneuverSpeed() * 1.8
            : this.approachDistance > 78
              ? st.maneuverSpeed() * 0.8
              : 0;
        maneuver = true;
        if (this.approachDistance < 110) this.speed = Math.max(0, this.speed - 36 * dt);
      }
    }

    if (ctrl.repair) {
      // Il comandante è impegnato nella riparazione: nessun comando manuale.
      steerX = 0;
      steerY = 0;
      maneuver = false;
      target = st.minSpeed();
    }
    if (ctrl.emergency && !maneuver && !ctrl.repair) target = st.maxSpeed();
    if (maneuver) target = approach ? target : st.maneuverSpeed();
    this.mode = ctrl.repair ? 'repair' : orbitActive ? 'orbit' : maneuver ? 'maneuver' : ctrl.emergency ? 'emergency' : 'cruise';

    this.boosting = false;
    this.emergency = !!ctrl.emergency && !ctrl.repair && !orbitActive;
    if (ctrl.boost && !this.energyLocked && !this.repairing && this.boostCharge > 1 && this.energy > 2) {
      this.boosting = true;
      this.mode = 'emergency';
      target = Math.max(target, st.maxSpeed() * st.boostPower());
      this.energy = Math.max(0, this.energy - 15 * dt);
      this.boostCharge = Math.max(0, this.boostCharge - 26 * dt);
    } else {
      this.boostCharge = Math.min(100, this.boostCharge + 10 * dt);
    }

    const approachStopped = !!approach && !!approach.isStation && this.approachDistance <= 58;
    if (orbitActive) {
      this.speed += (target - this.speed) * Math.min(1, dt * 3.2);
    } else {
      this.speed += (target - this.speed) * Math.min(1, dt * (this.boosting ? 2.9 : maneuver ? 3.2 : 2.1));
      this.speed = Math.max(approachStopped ? 0 : st.minSpeed() * 0.7, this.speed);
    }

    /* ---- manovra ---- */
    const basePrecision = this.mode === 'maneuver' ? 1.3 : this.mode === 'emergency' ? 0.72 : 1;
    const precision = basePrecision * (1 - 0.5 * (this.anomalyIntensity || 0) * (this.stabilizing ? 0.12 : 1));
    const strafe = st.strafeMax() * precision * (this.instability > 0 ? 0.62 : 1);
    const response = Math.min(1, dt * (6.2 + st.level('maneuver') * 0.3) * precision);
    this.vx += (steerX * strafe - this.vx) * response;
    this.vy += (steerY * strafe * 0.82 - this.vy) * response;
    if (this.instability > 0.05) {
      this.vx += (this.rng() - 0.5) * 18 * dt * this.instability;
      this.vy += (this.rng() - 0.5) * 15 * dt * this.instability;
    }

    /* ---- anomalia gravitazionale e stabilizzazione ---- */
    const anomaly = ctrl.anomaly;
    this.anomalyIntensity = anomaly?.intensity || 0;
    this.stabilizing = !!(ctrl.stabilize && !this.energyLocked && !this.repairing && this.energy > 1 && this.anomalyIntensity > 0.03);
    if (this.anomalyIntensity > 0.03) {
      const damp = this.stabilizing ? 0.1 : 1;
      const now = this.simTime * 1000;
      const seed = anomaly.seed || 0;
      const nx = anomaly.x || 0;
      const ny = anomaly.y || 0;
      const nz = typeof anomaly.z === 'number' ? anomaly.z : 0;
      const swirl = Math.sin(now * 0.0019 + seed);
      // Spinta laterale forte e tangenziale: anche centrando il campo la nave
      // deriva, ruota e perde precisione finché Q non la stabilizza.
      this.vx += (nx * 175 - nz * 140 * swirl + (this.rng() - 0.5) * 190) * this.anomalyIntensity * dt * damp;
      this.vy += (ny * 155 + Math.sin(now * 0.0023 + seed) * 140 + (this.rng() - 0.5) * 165) * this.anomalyIntensity * dt * damp;
      // Corrente del campo: trascina la nave anche se il pilota controsterza.
      this.vx += Math.cos(now * 0.0013 + seed) * 240 * this.anomalyIntensity * dt * damp;
      this.vy += Math.sin(now * 0.0017 + seed) * 240 * this.anomalyIntensity * dt * damp;
      this.pos.x += Math.cos(now * 0.0011 + seed * 1.7) * 16 * this.anomalyIntensity * dt * damp;
      this.pos.y += Math.sin(now * 0.0015 + seed * 1.3) * 13 * this.anomalyIntensity * dt * damp;
      this.vx += (this.rng() - 0.5) * 34 * dt * this.instability;
      this.vy += (this.rng() - 0.5) * 28 * dt * this.instability;
      this.instability = Math.max(this.instability, this.anomalyIntensity * 1.15);
      if (this.stabilizing) {
        this.vx *= Math.max(0, 1 - dt * 5.5);
        this.vy *= Math.max(0, 1 - dt * 5.5);
        this.energy = Math.max(0, this.energy - 18 * dt);
      }
      this.engine.addShake(0.045 * this.anomalyIntensity * (this.stabilizing ? 0.2 : 1));
    }

    if (!orbitActive) {
      this.pos.x += this.vx * dt;
      this.pos.y += this.vy * dt;
      this.pos.z -= this.speed * dt;

      /* ---- limiti del corridoio ---- */
      if (limits) {
        const minX = limits.centerX - limits.halfW;
        const maxX = limits.centerX + limits.halfW;
        if (this.pos.x < minX) { this.pos.x = minX; this.vx = Math.max(0, this.vx); }
        if (this.pos.x > maxX) { this.pos.x = maxX; this.vx = Math.min(0, this.vx); }
        if (this.pos.y < -limits.halfH) { this.pos.y = -limits.halfH; this.vy = Math.max(0, this.vy); }
        if (this.pos.y > limits.halfH) { this.pos.y = limits.halfH; this.vy = Math.min(0, this.vy); }
      }
    }

    /* ---- energia, scudo, riparazione ---- */
    this.energy = Math.min(st.energyMax(), this.energy + st.energyRegen() * dt);
    // Dopo un'esaurimento totale i sistemi restano offline fino al 100%.
    if (!this.energyLocked && this.energy <= 0.5) {
      this.energy = 0;
      this.energyLocked = true;
      // A secco lo scudo si spegne subito, anche se il pilota tiene premuto X.
      this.shieldActive = false;
    } else if (this.energyLocked && this.energy >= st.energyMax() - 0.5) {
      this.energy = st.energyMax();
      this.energyLocked = false;
    }
    this.shieldActive = !!ctrl.shield && !this.energyLocked && !this.repairing && this.energy > 1;

    if (this.shieldDelay <= 0) {
      this.shield = Math.min(st.shieldMax(), this.shield + st.shieldRegen() * dt);
    }
    if (this.shieldActive) {
      this.energy = Math.max(0, this.energy - 13 * dt);
      this.shield = Math.min(st.shieldMax(), this.shield + 5 * dt);
    }

    /* ---- visuale ---- */
    this.bank += ((-this.vx / Math.max(1, st.strafeMax())) * 0.62 - this.bank) * Math.min(1, dt * 5);
    this.pitchVis += ((this.vy / Math.max(1, st.strafeMax())) * 0.3 - this.pitchVis) * Math.min(1, dt * 5);

    this.model.position.copy(this.pos);
    this.model.position.y += Math.sin(performance.now() * 0.0016) * 0.25;
    this.model.rotation.z = this.bank + Math.sin(performance.now() * 0.0037) * this.anomalyIntensity * 0.22;
    this.model.rotation.x = this.pitchVis + Math.cos(performance.now() * 0.0041) * this.anomalyIntensity * 0.12;
    this.model.rotation.y = this.bank * 0.12;

    const speedRatio = Math.min(1.4, this.speed / Math.max(1, st.maxSpeed()));
    const parts = this.model.userData.parts;
    if (parts?.flames) {
      parts.flames.forEach((f, i) => {
        const flicker = 0.9 + Math.sin(performance.now() * 0.03 + i * 2) * 0.1;
        const base = this.boosting ? 2.1 : 0.8 + speedRatio * 0.6;
        f.scale.set(1, base * flicker, 1);
        f.material.opacity = this.boosting ? 0.95 : 0.6 + speedRatio * 0.25;
      });
    }
    if (parts?.hullMat) {
      parts.hullMat.emissive.setHex(this.hitFlash > 0 ? 0x881111 : 0x000000);
      parts.hullMat.emissiveIntensity = this.hitFlash > 0 ? 1.4 : 0;
    }
    const shieldVis = !this.energyLocked && (this.shieldActive || this.invuln > 2.2);
    const shieldMesh = this.shieldMesh();
    if (shieldMesh) {
      shieldMesh.visible = shieldVis;
      const targetOpacity = this.shieldActive ? 0.16 + Math.sin(performance.now() * 0.006) * 0.03 : 0.06;
      shieldMesh.material.opacity += (targetOpacity - shieldMesh.material.opacity) * Math.min(1, dt * 8);
      shieldMesh.rotation.y += dt * 0.35;
      shieldMesh.rotation.x += dt * 0.18;
    }
    if (parts?.engineLight) {
      parts.engineLight.intensity = this.boosting ? 90 : 35 + speedRatio * 25;
    }
  }

  damage(impact, source = 'collision') {
    if (!this.alive || this.invuln > 0) return null;
    const st = this.state;
    const hit = typeof impact === 'number'
      ? { amount: impact, tier: 'medium', relativeSpeed: impact }
      : impact;
    const tier = hit.tier || 'medium';
    const amount = Math.max(1, Number(hit.amount) || 1);
    this.invuln = 1.45;
    this.shieldDelay = 4.8;
    this.instability = 1.6;
    this.hitFlash = 0.55;

    const absorbRatio = tier === 'light' ? 0.9 : tier === 'heavy' ? 0.25 : 0.55;
    let hullDamage = amount * (1 - absorbRatio);
    if (this.shieldActive) {
      hullDamage *= 0.72;
      this.energy = Math.max(0, this.energy - amount * 0.35);
    }

    let absorbed = 0;
    let shieldBroken = false;
    if (this.shield > 0) {
      const intended = amount * absorbRatio;
      absorbed = Math.min(this.shield, intended);
      this.shield -= absorbed;
      hullDamage += Math.max(0, intended - absorbed);
      if (this.shield <= 0.01) { this.shield = 0; shieldBroken = true; }
    }

    // Nessun impatto singolo deve uccidere una nave integra: il danno allo
    // scafo è limitato, ma resta letale se l'integrità è già compromessa.
    hullDamage = Math.min(hullDamage, 55);
    if (hullDamage > 0) this.hull = Math.max(0, this.hull - hullDamage);

    this.engine.addShake((tier === 'heavy' ? 0.9 : tier === 'light' ? 0.35 : 0.6) + Math.min(0.7, amount / 60));
    this.lastImpact = { tier, amount, relativeSpeed: hit.relativeSpeed || 0, hullDamage, absorbed, source, at: performance.now() };
    if (this.hull <= 0) {
      this.alive = false;
      return { destroyed: true, shieldBroken, damage: amount, hullDamage, absorbed, tier, source };
    }
    return { destroyed: false, shieldBroken, damage: amount, hullDamage, absorbed, tier, source };
  }

  refillAtCheckpoint() {
    const st = this.state;
    this.shield = st.shieldMax();
    this.energy = st.energyMax();
    this.energyLocked = false;
    this.boostCharge = 100;
    // Le testate si ricaricano soltanto alle stazioni.
    this.nukes = st.nukeMax();
  }

  consumeEnergy(v) {
    if (this.energy < v) return false;
    this.energy -= v;
    return true;
  }

  cockpitPosition(out = new THREE.Vector3()) {
    return out.set(this.pos.x, this.pos.y + 1.55, this.pos.z - 1.9);
  }
}
