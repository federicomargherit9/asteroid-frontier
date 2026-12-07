/* =========================================================
   HAZARDS — eventi ambientali, anomalie, droni, tempeste
   ========================================================= */
import * as THREE from 'three';
import { ZONES } from '../core/story.js';
import { rngFor } from '../core/rng.js';

const SCHEDULE = {
  0: [{ at: 0.18, type: 'salvage' }, { at: 0.44, type: 'storm', mild: true }, { at: 0.72, type: 'anomaly' }],
  1: [{ at: 0.16, type: 'anomaly' }, { at: 0.36, type: 'drone' }, { at: 0.58, type: 'storm' }, { at: 0.8, type: 'salvage' }],
  2: [{ at: 0.14, type: 'anomaly' }, { at: 0.32, type: 'giant' }, { at: 0.5, type: 'drone' }, { at: 0.68, type: 'storm' }, { at: 0.86, type: 'salvage' }],
  3: [{ at: 0.14, type: 'drone' }, { at: 0.32, type: 'anomaly' }, { at: 0.5, type: 'storm' }, { at: 0.68, type: 'giant' }, { at: 0.86, type: 'salvage' }],
  4: [{ at: 0.12, type: 'giant' }, { at: 0.3, type: 'drone' }, { at: 0.46, type: 'anomaly' }, { at: 0.64, type: 'storm' }, { at: 0.84, type: 'salvage' }],
  5: [{ at: 0.18, type: 'anomaly' }, { at: 0.36, type: 'drone' }, { at: 0.54, type: 'storm' }, { at: 0.72, type: 'giant' }, { at: 0.9, type: 'salvage' }],
};

const WARNINGS = {
  storm: ['TEMPESTA DI DETRITI IN AVVICINAMENTO', 'Sciame ad alta velocità. Manovre evasive.'],
  anomaly: ['ANOMALIA GRAVITAZIONALE RILEVATA', 'Campo instabile: la navigazione sarà imprecisa.'],
  drone: ['CONTATTO NON IDENTIFICATO', 'Unità ostile in avvicinamento. Abbatterla o evitarla.'],
  giant: ['STRUTTURA ROCCIOSA GIGANTE', 'Corpo frammentato sulla rotta. Cercare un varco.'],
  salvage: ['SEGNALE DI SOCCORSO', 'Beacon di recupero attivo. Raggiungerlo prima che si spenga.'],
};

export class Hazards {
  constructor(engine, world, state, effects, audio, seed = 0xA57E2167) {
    this.engine = engine;
    this.scene = engine.scene;
    this.world = world;
    this.state = state;
    this.effects = effects;
    this.audio = audio;
    this.seed = seed >>> 0;
    this.rng = rngFor(this.seed, 2);
    this.simTime = 0;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.anomalies = [];
    this.drone = null;
    this.salvage = null;
    this.storm = null;
    this.giant = null;
    this.fired = {};
    this.warning = null;
    this.timers = [];
    this.baseFog = 0.001;
    this.wreckAnomalyMats = [];
  }

  reset(zoneIdx, startProgress = 0) {
    this.zoneIdx = zoneIdx;
    this.zone = ZONES[zoneIdx];
    this.rng = rngFor(this.seed, (zoneIdx + 1) * 31);
    this.simTime = 0;
    this.fired = {};
    this.anomalyIntensity = 0;
    this.anomalyField = null;
    this.inAnomaly = false;
    this.droneContact = null;
    this.warning = null;
    this.anomalies.forEach((a) => this.removeAnomaly(a));
    this.anomalies = [];
    this.storm = null;
    this.giant = null;
    this.salvage = null;
    this.timers = [];
    this.baseFog = this.zone.palette.fogDensity;
    this.engine.scene.fog.density = this.baseFog;
    this.removeDrone();
    this.schedule = (SCHEDULE[zoneIdx] || []).map((s) => {
      const at = Math.min(0.94, Math.max(0.08, s.at + (this.rng() - 0.5) * 0.05));
      return { ...s, done: at <= startProgress - 0.02, at };
    });
    // evento imprevisto aggiuntivo nei settori avanzati
    if (zoneIdx >= 2 && this.rng() < 0.42) {
      const pool = ['storm', 'drone', 'anomaly'];
      const at = 0.15 + this.rng() * 0.65;
      this.schedule.push({
        type: pool[Math.floor(this.rng() * pool.length)],
        at,
        done: at <= startProgress - 0.02,
        extra: true,
      });
    }
    this.schedule.sort((x, y) => x.at - y.at);
  }

  setSeed(seed) {
    this.seed = (Number(seed) || 0) >>> 0;
    this.rng = rngFor(this.seed, 2);
  }

  removeAnomaly(a) {
    this.group.remove(a.group);
    a.group.traverse?.((o) => {
      if (o.geometry) o.geometry.dispose?.();
      if (o.material) o.material.dispose?.();
    });
  }

  removeDrone() {
    if (this.drone) {
      this.drone.alive = false;
      const idx = this.world.obstacles.indexOf(this.drone);
      if (idx >= 0) this.world.obstacles.splice(idx, 1);
    }
    this.droneContact = null;
    if (this.drone && this.drone.mesh) {
      this.scene.remove(this.drone.mesh);
      this.drone.mesh.traverse?.((o) => {
        if (o.geometry) o.geometry.dispose?.();
        if (o.material) o.material.dispose?.();
      });
    }
    this.drone = null;
  }

  clear() {
    this.reset(this.zoneIdx ?? 0);
  }

  toast(cb, text, kind = 'warn') { cb?.(text, kind); }

  trigger(type, ship, cb) {
    this.warning = { text: WARNINGS[type]?.[0] || 'ALLERTA', sub: WARNINGS[type]?.[1] || '', time: 3.2 };
    cb?.onWarning?.(type, WARNINGS[type] || ['ALLERTA', '']);

    if (type === 'storm') this.startStorm(ship, cb);
    else if (type === 'anomaly') this.spawnAnomaly(ship, cb);
    else if (type === 'drone') this.spawnDrone(ship, cb);
    else if (type === 'giant') this.spawnGiant(ship, cb);
    else if (type === 'salvage') this.startSalvage(ship, cb);
  }

  /* ---------------- tempesta ---------------- */
  startStorm(ship, cb) {
    const mild = this.schedule.find((s) => s.type === 'storm')?.mild;
    this.storm = {
      phase: 'warning',
      time: 3.6,
      duration: mild ? 6 : 9,
      spawn: 0,
      mild,
    };
    cb?.onEvent?.('storm-start', { mild });
  }

  updateStorm(dt, ship, cb) {
    const s = this.storm;
    if (!s) return;
    s.time -= dt;
    this.engine.addShake(s.phase === 'active' ? 0.12 : 0.03);
    if (s.phase === 'warning' && s.time <= 0) {
      s.phase = 'active';
      s.time = s.duration;
      this.warning = null;
      cb?.onEvent?.('storm-active');
      this.audio?.sfx('alarm');
    }
    if (s.phase !== 'active') return;
    s.spawn -= dt;
    if (s.spawn <= 0) {
      s.spawn = s.mild ? 0.19 : 0.09;
      const count = s.mild ? 1 : 2;
      for (let i = 0; i < count; i += 1) {
        const z = ship.pos.z - 560 - this.rng() * 260;
        const x = this.world.centerX(z) + (this.rng() - 0.5) * 300;
        const y = (this.rng() - 0.5) * 150;
        const a = this.world.spawnAsteroid({
          x, y, z,
          radius: 2.5 + this.rng() * 5,
          damage: s.mild ? 5 : 8,
          vel: new THREE.Vector3((this.rng() - 0.5) * 30, (this.rng() - 0.5) * 22, 90 + this.rng() * 120),
          spin: new THREE.Vector3(this.rng() * 1.4, this.rng() * 1.4, this.rng() * 1.4),
        });
        if (a) a.storm = true;
      }
    }
    if (s.time <= 0) {
      this.storm = null;
      this.warning = null;
      cb?.onEvent?.('storm-end');
    }
  }

  /* ---------------- anomalia ---------------- */
  spawnAnomaly(ship, cb) {
    const z = ship.pos.z - 700;
    const group = new THREE.Group();
    const radius = 92;
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 26, 18),
      new THREE.MeshBasicMaterial({
        color: 0xb27cff, wireframe: true, transparent: true, opacity: 0.16,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }),
    );
    group.add(shell);
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 0.42, 20, 14),
      new THREE.MeshBasicMaterial({
        color: 0x6a2fa8, transparent: true, opacity: 0.22,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }),
    );
    group.add(core);
    for (let i = 0; i < 3; i += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius * (0.5 + i * 0.22), 0.7, 6, 60),
        new THREE.MeshBasicMaterial({
          color: i % 2 ? 0xb27cff : 0x5fe7ff, transparent: true, opacity: 0.5,
          depthWrite: false, blending: THREE.AdditiveBlending,
        }),
      );
      ring.rotation.set(this.rng() * 3, this.rng() * 3, this.rng() * 3);
      group.add(ring);
      ring.userData.spin = 0.1 + i * 0.06;
    }
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.engine.glowTex, color: 0xb27cff, transparent: true, opacity: 0.4,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    glow.scale.set(radius * 4.4, radius * 4.4, 1);
    group.add(glow);

    // Centrata sul corridoio di volo: la nave attraversa davvero il campo.
    const pos = new THREE.Vector3(this.world.centerX(z) + (this.rng() - 0.5) * 18, (this.rng() - 0.5) * 14, z);
    group.position.copy(pos);
    this.group.add(group);
    this.anomalies.push({ group, pos: pos.clone(), radius, age: 0, inside: false, seed: this.rng() * Math.PI * 2 });
    this.world.pois.push({ type: 'anomaly', name: 'Anomalia gravitazionale', z, discovered: true });
    cb?.onEvent?.('anomaly-spawn');
  }

  /** Campo gravitazionale percepito in una posizione; usato dalla fisica della nave. */
  sampleAnomaly(pos) {
    let best = null;
    for (const a of this.anomalies) {
      const dx = a.pos.x - pos.x;
      const dy = a.pos.y - pos.y;
      const dz = a.pos.z - pos.z;
      const d = Math.max(1, Math.hypot(dx, dy, dz));
      const range = a.radius * 1.9;
      if (d > range) continue;
      const falloff = 1 - d / range;
      const pulse = 0.8 + 0.2 * Math.sin(this.simTime * 1.8 + a.seed);
      const intensity = Math.min(1, Math.pow(falloff, 0.55) * 1.5) * pulse;
      if (!best || intensity > best.intensity) {
        best = { intensity, x: dx / d, y: dy / d, z: dz / d, seed: a.seed, anomaly: a };
      }
    }
    return best;
  }

  updateAnomalies(dt, ship, cb) {
    let inside = false;
    let maxIntensity = 0;
    let field = null;
    for (const a of this.anomalies) {
      a.age += dt;
      a.group.rotation.y += dt * 0.05;
      a.group.children.forEach((c) => { if (c.userData.spin) c.rotation.z += dt * c.userData.spin; });
      const d = a.pos.distanceTo(ship.pos);
      const sample = this.sampleAnomaly(ship.pos);
      const near = d < a.radius * 1.25;
      if (near) {
        inside = true;
        if (sample && sample.intensity > maxIntensity) { maxIntensity = sample.intensity; field = sample; }
        if (!a.inside) {
          a.inside = true;
          cb?.onEvent?.('anomaly-enter', { intensity: sample?.intensity || 0.5 });
          this.audio?.sfx('alarm');
        }
      } else if (a.inside && d > a.radius * 1.5) {
        a.inside = false;
        cb?.onEvent?.('anomaly-exit');
      }
    }
    this.anomalyIntensity = maxIntensity;
    this.anomalyField = field;
    this.inAnomaly = inside;
    const targetFog = this.baseFog * (inside ? 2.6 + maxIntensity * 1.4 : 1);
    this.engine.scene.fog.density += (targetFog - this.engine.scene.fog.density) * Math.min(1, dt * 1.4);
  }

  /* ---------------- drone ---------------- */
  spawnDrone(ship, cb) {
    this.removeDrone();
    const group = new THREE.Group();
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x20262f, metalness: 0.9, roughness: 0.3, emissive: 0x2a0a0e, emissiveIntensity: 0.6,
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(3.4, 0), coreMat);
    group.add(core);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(4.8, 0.28, 6, 24),
      new THREE.MeshBasicMaterial({ color: 0xff4050, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
    const eye = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.engine.glowTex, color: 0xff3344, transparent: true, opacity: 0.95,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    eye.scale.set(13, 13, 1);
    group.add(eye);
    group.position.set(this.world.centerX(ship.pos.z - 420), (this.rng() - 0.5) * 30, ship.pos.z - 420);
    this.scene.add(group);

    this.drone = {
      mesh: group,
      radius: 7,
      big: false,
      sci: false,
      damage: 24,
      health: 90,
      maxHealth: 90,
      spin: new THREE.Vector3(0.6, 0.9, 0.4),
      vel: new THREE.Vector3(0, 0, 0),
      passed: false,
      minDist: Infinity,
      alive: true,
      type: 'drone',
      hit: false,
      age: 0,
      identified: false,
      phase: 'shadow',
      distance: 999,
      heading: new THREE.Vector3(),
      escape: new THREE.Vector3(),
      ring,
      eye,
    };
    this.world.obstacles.push(this.drone);
    cb?.onEvent?.('drone-spawn');
    this.audio?.sfx('warning');
  }

  updateDrone(dt, ship, cb) {
    const d = this.drone;
    if (!d) return;
    if (!d.alive) {
      this.effects.explosion(d.mesh.position.clone(), 1.4, 0xff4455);
      this.audio?.sfx('explosion');
      this.removeDrone();
      cb?.onEvent?.('drone-destroyed');
      return;
    }
    d.age += dt;
    d.mesh.rotation.x += dt * 0.8;
    d.mesh.rotation.y += dt * 0.6;
    d.ring.rotation.z += dt * 2.2;

    const delta = ship.pos.clone().sub(d.mesh.position);
    d.distance = delta.length();
    d.heading.copy(delta).normalize();
    d.escape.copy(d.heading).multiplyScalar(-1);

    if (!d.identified && (d.age > 2.2 || d.distance < this.state.radarRange() * 1.35)) {
      d.identified = true;
      cb?.onEvent?.('drone-identified');
    }

    if (d.age < 8) d.phase = 'shadow';
    else if (d.age < 26) d.phase = 'pursuit';
    else d.phase = 'evade';

    let desired;
    if (d.phase === 'shadow') {
      const side = Math.sin(d.age * 0.7) * 70;
      const target = new THREE.Vector3(ship.pos.x + side, ship.pos.y + 18, ship.pos.z - 120);
      desired = target.sub(d.mesh.position).normalize().multiplyScalar(72);
    } else if (d.phase === 'pursuit') {
      desired = delta.normalize().multiplyScalar(88);
    } else {
      desired = d.escape.clone().multiplyScalar(110);
    }
    d.vel.lerp(desired, Math.min(1, dt * 0.85));
    // Se il drone finisce dietro la nave, rientra nel settore davanti.
    if (d.mesh.position.z > ship.pos.z + 80) {
      d.mesh.position.z = ship.pos.z - 180;
      d.mesh.position.x = ship.pos.x + (this.rng() - 0.5) * 90;
      d.vel.set(0, 0, -40);
    }
    // La posizione è integrata da World.update, che gestisce anche le collisioni.

    this.droneContact = {
      type: 'drone',
      identified: d.identified,
      distance: d.distance,
      phase: d.phase,
      heading: { x: d.heading.x, y: d.heading.y },
      escape: { x: d.escape.x, y: d.escape.y },
      mesh: d.mesh,
    };

    if (d.age > 34) {
      this.removeDrone();
      cb?.onEvent?.('drone-escape');
    }
  }

  /* ---------------- asteroide gigante ---------------- */
  spawnGiant(ship, cb) {
    const z = ship.pos.z - 1000;
    const xs = [-172, -96, 2, 102, 176];
    xs.forEach((x, i) => {
      const ast = this.world.spawnAsteroid({
        x: this.world.centerX(z) + x,
        y: (this.rng() - 0.5) * 30,
        z: z - i * 18,
        radius: 30 + this.rng() * 9,
        big: true,
        health: 260,
        damage: 26,
      });
      if (ast) {
        ast.vel.z = 8 + this.rng() * 5;
        ast.setpiece = true;
      }
    });
    for (let i = 0; i < 14; i += 1) {
      this.world.spawnAsteroid({
        x: this.world.centerX(z) + (this.rng() - 0.5) * 330,
        y: (this.rng() - 0.5) * 120,
        z: z - 120 - this.rng() * 200,
        radius: 4 + this.rng() * 8,
      });
    }
    this.giant = { triggered: true };
    cb?.onEvent?.('giant-start');
  }

  /* ---------------- recupero a tempo ---------------- */
  startSalvage(ship, cb) {
    const z = ship.pos.z - 820;
    const group = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(9, 0.55, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0x55e6a5, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    group.add(ring);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.engine.glowTex, color: 0x55e6a5, transparent: true, opacity: 0.6,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    glow.scale.set(46, 46, 1);
    group.add(glow);
    group.position.set(this.world.centerX(z) + 64, 18, z);
    this.scene.add(group);
    this.salvage = { group, ring, pos: group.position.clone(), time: 22, max: 22, done: false };
    cb?.onEvent?.('salvage-start');
  }

  updateSalvage(dt, ship, cb) {
    const s = this.salvage;
    if (!s || s.done) return;
    s.time -= dt;
    s.group.rotation.y += dt * 0.6;
    s.ring.rotation.x = Math.sin(performance.now() * 0.001) * 0.7;
    const d = s.pos.distanceTo(ship.pos);
    const clearSalvage = () => {
      s.done = true;
      this.scene.remove(s.group);
      s.group.traverse?.((o) => {
        if (o.geometry) o.geometry.dispose?.();
        if (o.material) o.material.dispose?.();
      });
      this.salvage = null;
    };
    if (d < 26) {
      clearSalvage();
      this.effects.explosion(s.pos, 0.9, 0x55e6a5);
      this.audio?.sfx('checkpoint');
      cb?.onEvent?.('salvage-success');
      return;
    }
    if (s.time <= 0) {
      clearSalvage();
      cb?.onEvent?.('salvage-fail');
    }
  }

  /**
   * Effetti attivi nello stesso momento. Non è un elenco di "un solo
   * avviso": tempesta, anomalia, drone e recupero possono sovrapporsi e
   * l'HUD deve poterli mostrare insieme.
   */
  activeEffects() {
    const effects = [];
    if (this.storm) effects.push({ type: 'storm', label: 'TEMPESTA' });
    if (this.inAnomaly) effects.push({ type: 'anomaly', label: 'ANOMALIA' });
    if (this.drone?.alive && this.droneContact?.identified) {
      effects.push({ type: 'drone', label: this.droneContact.phase === 'pursuit' ? 'DRONE IN INSEGUIMENTO' : 'DRONE' });
    }
    if (this.salvage) effects.push({ type: 'salvage', label: 'RECUPERO' });
    return effects;
  }

  /* ---------------- director ---------------- */
  update(dt, ship, cb) {
    if (!this.zone) return;
    this.simTime += dt;
    const progress = Math.min(1, Math.max(0, ship.distance / this.zone.length));

    for (const s of this.schedule) {
      if (!s.done && progress >= s.at) {
        s.done = true;
        this.trigger(s.type, ship, cb);
      }
    }

    if (this.warning) {
      this.warning.time -= dt;
      if (this.warning.time <= 0) this.warning = null;
    }
    this.updateStorm(dt, ship, cb);
    this.updateAnomalies(dt, ship, cb);
    this.updateDrone(dt, ship, cb);
    this.updateSalvage(dt, ship, cb);

    if (this.salvage) {
      this.salvageHud = { time: Math.max(0, this.salvage.time), max: this.salvage.max };
    } else {
      this.salvageHud = null;
    }
  }
}
