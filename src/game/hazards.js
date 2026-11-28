/* =========================================================
   HAZARDS — eventi ambientali, anomalie, droni, tempeste
   ========================================================= */
import * as THREE from 'three';
import { ZONES } from '../core/story.js';

const SCHEDULE = {
  0: [{ at: 0.58, type: 'storm', mild: true }],
  1: [{ at: 0.46, type: 'anomaly' }, { at: 0.8, type: 'storm' }],
  2: [{ at: 0.26, type: 'anomaly' }, { at: 0.55, type: 'giant' }, { at: 0.82, type: 'storm' }],
  3: [{ at: 0.28, type: 'storm' }, { at: 0.52, type: 'drone' }, { at: 0.74, type: 'anomaly' }],
  4: [{ at: 0.24, type: 'giant' }, { at: 0.44, type: 'drone' }, { at: 0.62, type: 'storm' }, { at: 0.84, type: 'salvage' }],
  5: [{ at: 0.3, type: 'anomaly' }, { at: 0.5, type: 'storm' }, { at: 0.7, type: 'drone' }, { at: 0.86, type: 'salvage' }],
};

const WARNINGS = {
  storm: ['TEMPESTA DI DETRITI IN AVVICINAMENTO', 'Sciame ad alta velocità. Manovre evasive.'],
  anomaly: ['ANOMALIA GRAVITAZIONALE RILEVATA', 'Campo instabile: la navigazione sarà imprecisa.'],
  drone: ['CONTATTO NON IDENTIFICATO', 'Unità ostile in avvicinamento. Abbatterla o evitarla.'],
  giant: ['STRUTTURA ROCCIOSA GIGANTE', 'Corpo frammentato sulla rotta. Cercare un varco.'],
  salvage: ['SEGNALE DI SOCCORSO', 'Beacon di recupero attivo. Raggiungerlo prima che si spenga.'],
};

export class Hazards {
  constructor(engine, world, state, effects, audio) {
    this.engine = engine;
    this.scene = engine.scene;
    this.world = world;
    this.state = state;
    this.effects = effects;
    this.audio = audio;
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

  reset(zoneIdx) {
    this.zoneIdx = zoneIdx;
    this.zone = ZONES[zoneIdx];
    this.fired = {};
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
    this.schedule = (SCHEDULE[zoneIdx] || []).map((s) => ({
      ...s,
      done: false,
      at: Math.min(0.94, Math.max(0.08, s.at + (Math.random() - 0.5) * 0.06)),
    }));
    // evento imprevisto aggiuntivo nei settori avanzati
    if (zoneIdx >= 2 && Math.random() < 0.42) {
      const pool = ['storm', 'drone', 'anomaly'];
      this.schedule.push({
        type: pool[Math.floor(Math.random() * pool.length)],
        at: 0.15 + Math.random() * 0.65,
        done: false,
        extra: true,
      });
    }
    this.schedule.sort((x, y) => x.at - y.at);
  }

  removeAnomaly(a) {
    this.group.remove(a.group);
    a.group.traverse?.((o) => {
      if (o.geometry) o.geometry.dispose?.();
      if (o.material) o.material.dispose?.();
    });
  }

  removeDrone() {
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
    this.audio?.sfx('warning');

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
        const z = ship.pos.z - 560 - Math.random() * 260;
        const x = this.world.centerX(z) + (Math.random() - 0.5) * 300;
        const y = (Math.random() - 0.5) * 150;
        const a = this.world.spawnAsteroid({
          x, y, z,
          radius: 2.5 + Math.random() * 5,
          damage: s.mild ? 5 : 8,
          vel: new THREE.Vector3((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 22, 90 + Math.random() * 120),
          spin: new THREE.Vector3(Math.random() * 1.4, Math.random() * 1.4, Math.random() * 1.4),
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
    const z = ship.pos.z - 900;
    const group = new THREE.Group();
    const radius = 78;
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
      ring.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      group.add(ring);
      ring.userData.spin = 0.1 + i * 0.06;
    }
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.engine.glowTex, color: 0xb27cff, transparent: true, opacity: 0.4,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    glow.scale.set(radius * 4.4, radius * 4.4, 1);
    group.add(glow);

    const pos = new THREE.Vector3(this.world.centerX(z) + (Math.random() - 0.5) * 45, 0, z);
    group.position.copy(pos);
    this.group.add(group);
    this.anomalies.push({ group, pos: pos.clone(), radius, age: 0, inside: false });
    this.world.pois.push({ type: 'anomaly', name: 'Anomalia gravitazionale', z, discovered: true });
    cb?.onEvent?.('anomaly-spawn');
  }

  updateAnomalies(dt, ship, cb) {
    let inside = false;
    for (const a of this.anomalies) {
      a.age += dt;
      a.group.rotation.y += dt * 0.05;
      a.group.children.forEach((c) => { if (c.userData.spin) c.rotation.z += dt * c.userData.spin; });
      const d = a.pos.distanceTo(ship.pos);
      const inField = d < a.radius * 1.25;
      if (inField) {
        inside = true;
        const pull = ship.pos.clone().sub(a.pos).normalize().multiplyScalar(-26);
        ship.vx += pull.x * dt * 1.4;
        ship.vy += pull.y * dt * 1.4 + Math.sin(performance.now() * 0.003) * 12 * dt;
        if (!a.inside) {
          a.inside = true;
          cb?.onEvent?.('anomaly-enter');
          this.audio?.sfx('alarm');
        }
      } else if (a.inside && d > a.radius * 1.5) {
        a.inside = false;
      }
    }
    const targetFog = this.baseFog * (inside ? 2.6 : 1);
    this.engine.scene.fog.density += (targetFog - this.engine.scene.fog.density) * Math.min(1, dt * 1.4);
    this.inAnomaly = inside;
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
    group.position.set(this.world.centerX(ship.pos.z - 420), (Math.random() - 0.5) * 30, ship.pos.z - 420);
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
    const target = ship.pos.clone();
    const delta = target.clone().sub(d.mesh.position);
    const desired = delta.normalize().multiplyScalar(150);
    d.vel.lerp(desired, Math.min(1, dt * 1.4));
    d.mesh.position.addScaledVector(d.vel, dt);
    d.mesh.position.y += Math.sin(performance.now() * 0.004) * 6 * dt;
    if (d.age > 26) {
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
        y: (Math.random() - 0.5) * 30,
        z: z - i * 18,
        radius: 30 + Math.random() * 9,
        big: true,
        health: 260,
        damage: 26,
      });
      if (ast) {
        ast.vel.z = 8 + Math.random() * 5;
        ast.setpiece = true;
      }
    });
    for (let i = 0; i < 14; i += 1) {
      this.world.spawnAsteroid({
        x: this.world.centerX(z) + (Math.random() - 0.5) * 330,
        y: (Math.random() - 0.5) * 120,
        z: z - 120 - Math.random() * 200,
        radius: 4 + Math.random() * 8,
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

  /* ---------------- director ---------------- */
  update(dt, ship, cb) {
    if (!this.zone) return;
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
