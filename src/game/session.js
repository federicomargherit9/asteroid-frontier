/* =========================================================
   SESSION — ciclo di gioco, obiettivi, checkpoint, eventi
   ========================================================= */
import * as THREE from 'three';
import { ZONES, fmt, RESOURCE_NAMES, LOGS, SCIENCE } from '../core/story.js';
import { Effects } from './effects.js';
import { World } from './world.js';
import { Hazards } from './hazards.js';
import { Weapons } from './weapons.js';
import { Ship } from './ship.js';

const ZONE_TOTAL = ZONES.reduce((a, z) => a + z.length, 0);

export class GameSession {
  constructor({ engine, state, input, audio, hud, callbacks = {} }) {
    this.engine = engine;
    this.state = state;
    this.input = input;
    this.audio = audio;
    this.hud = hud;
    this.callbacks = callbacks;

    this.effects = new Effects(engine.scene);
    this.world = new World(engine, state, this.effects);
    this.hazards = new Hazards(engine, this.world, state, this.effects, audio);
    this.ship = new Ship(engine, state);
    this.weapons = new Weapons(engine, this.world, this.ship, state, this.effects, audio);

    this.active = false;
    this.paused = false;
    this.dead = false;
    this.deathHandled = false;
    this.cockpit = false;
    this.zoneIdx = 0;
    this.zone = ZONES[0];
    this.progress = 0;
    this.missionProgress = 0;
    this.nearestDistance = 999;
    this.scanProgress = 0;
    this.scanTarget = null;
    this.zoneTime = 0;
    this.avoided = 0;
    this.scans = 0;
    this.msgCooldown = 0;
    this.objective = '';
    this.nextCheckpointName = '';
    this.checkpointActive = false;
    this.ionEmptyWarned = false;
    this.firedIntro = new Set();
    this.tutorialShown = new Set();
    this.hideWorld();
    this.hud.hide();
  }

  /* ---------------- lifecycle ---------------- */
  start(zoneIdx = 0) {
    const idx = Math.max(0, Math.min(ZONES.length - 1, zoneIdx));
    this.zoneIdx = idx;
    this.zone = ZONES[idx];
    this.active = true;
    this.paused = false;
    this.dead = false;
    this.deathHandled = false;
    this.checkpointActive = false;
    this.progress = 0;
    this.zoneTime = 0;
    this.avoided = 0;
    this.scans = 0;
    this.scanProgress = 0;
    this.scanTarget = null;
    this.nearestDistance = 999;
    this.firedIntro = new Set();
    this.tutorialShown = new Set();
    this.msgCooldown = 0;
    this.objective = this.zone.objective;
    this.nextCheckpointName = this.zone.checkpoint.name;
    this.ionEmptyWarned = false;
    this.lastZone = false;

    this.engine.setZone(idx, false);
    this.engine.menuGroup.visible = false;
    this.engine.menuActive = false;
    this.showWorld();

    this.world.reset(idx);
    this.hazards.reset(idx);
    this.ship.reset(0, idx);
    this.ship.applyCosmetics(this.state.data.cosmetics);
    this.weapons.reset();
    this.effects.clear();
    this.effects.points.visible = true;

    this.cockpit = false;
    this.ship.setCockpit(false);
    this.hud.reset();
    this.hud.show();
    this.hud.setCockpit(false, null);
    this.audio.setMusicMode('ambient');
    this.audio.setEngine(0.4, false, true);

    this.missionProgress = this.zoneOffset(idx) / ZONE_TOTAL;
    this.snapCamera();
    this.updateHudOnce();
    this.hud.toast(`${this.zone.name} · ${(this.zone.length / 100).toFixed(0)} KM`, '', 3.2);
  }

  zoneOffset(idx) {
    let sum = 0;
    for (let i = 0; i < idx; i += 1) sum += ZONES[i].length;
    return sum;
  }

  showWorld() {
    this.ship.model.visible = true;
    this.world.asteroidGroup.visible = true;
    this.world.pickupGroup.visible = true;
    this.world.poiGroup.visible = true;
    this.hazards.group.visible = true;
    this.effects.points.visible = true;
    this.weapons.beamGroup.visible = false;
  }

  hideWorld() {
    if (this.ship) this.ship.model.visible = false;
    if (this.world) {
      this.world.asteroidGroup.visible = false;
      this.world.pickupGroup.visible = false;
      this.world.poiGroup.visible = false;
    }
    if (this.hazards) {
      this.hazards.group.visible = false;
      if (this.hazards.drone?.mesh) this.hazards.drone.mesh.visible = false;
    }
    if (this.effects) this.effects.points.visible = false;
    if (this.weapons) {
      this.weapons.beamGroup.visible = false;
      this.weapons.torpedoes.forEach((t) => { t.mesh.visible = false; });
    }
  }

  stop() {
    this.active = false;
    this.paused = false;
    this.hideWorld();
    this.hud.hide();
    this.audio.stopBeam();
    this.audio.setEngine(0, false, false);
    this.flushStats();
  }

  setPaused(p) {
    this.paused = p;
    if (p) {
      this.audio.stopBeam();
      this.weapons.ionActive = false;
      this.weapons.beamGroup.visible = false;
      this.audio.setEngine(0, false, false);
    } else {
      this.audio.setEngine(0.4, false, true);
    }
  }

  /* ---------------- controls ---------------- */
  readControls() {
    return {
      x: this.input.axisX,
      y: (this.state.data.settings.invertY ? -1 : 1) * this.input.axisY,
      throttle: this.input.accelInput,
      boost: this.input.boostHeld,
      shield: this.input.shieldHeld,
      ion: this.input.ionHeld,
    };
  }

  handleActions() {
    if (this.input.consume('nuke')) this.fireNuke();
    if (this.input.consume('cockpit')) this.toggleCockpit();
  }

  toggleCockpit() {
    this.cockpit = !this.cockpit;
    this.ship.setCockpit(this.cockpit);
    this.hud.setCockpit(this.cockpit, {
      zone: this.zone.name, speed: this.ship.speedDisplay, target: '—',
      shield: Math.round((this.ship.shield / this.ship.shieldMax) * 100),
      hull: Math.round(this.ship.hull), energy: Math.round(this.ship.energy), alert: false,
    });
    this.hud.toast(this.cockpit ? 'VISUALE COCKPIT' : 'VISUALE ESTERNA', '', 1.5);
    this.snapCamera();
  }

  fireNuke() {
    const res = this.weapons.fireNuke();
    if (res.ok) {
      this.hud.toast('CARICA NUCLEARE LANCIATA', 'warn', 1.8);
      this.hud.setWarning('ORDIGNO NUCLEARE IN VOLO');
      setTimeout(() => { if (!this.dead) this.hud.setWarning(this.hazards.warning?.text || null); }, 700);
    } else {
      this.hud.toast(res.reason, 'warn', 1.8);
      this.audio.sfx('error');
    }
  }

  /* ---------------- main update ---------------- */
  update(dt) {
    if (!this.active) return;
    dt = Math.min(0.05, dt);

    if (this.dead) {
      this.deathTimer -= dt;
      this.effects.update(dt);
      this.engine.updateEnvironment(dt);
      this.cameraDrift(dt);
      this.hud.update(dt, this);
      if (this.deathTimer <= 0 && !this.deathHandled) {
        this.deathHandled = true;
        this.callbacks.onDeath?.(this.summary());
      }
      return;
    }
    if (this.paused || this.checkpointActive) {
      this.effects.update(dt);
      this.engine.updateEnvironment(dt);
      return;
    }

    this.msgCooldown = Math.max(0, this.msgCooldown - dt);
    this.zoneTime += dt;
    this.state.data.stats.time += dt;
    this.state.data.stats.distance += (this.ship.speed * dt) / 100;

    this.handleActions();
    const ctrl = this.readControls();
    this.ship.update(dt, ctrl, {
      centerX: this.world.centerX(this.ship.pos.z),
      halfW: 158,
      halfH: 88,
    });

    this.world.update(dt, this.ship, {
      onPickup: (type, pos) => this.onPickup(type, pos),
      onWreck: (w) => this.onWreck(w),
      onCheckpoint: () => this.reachCheckpoint(),
      onAvoid: () => { this.avoided += 1; this.state.data.stats.avoided += 1; },
    });

    this.hazards.update(dt, this.ship, {
      onWarning: (type, text) => {
        this.hud.bossBanner(text[0], 3.2);
        this.hud.comms('ORION', fmt(text[1] || '', this.state.nickname), 4.5);
        this.audio.sfx('warning');
      },
      onEvent: (name) => this.hazardEvent(name),
      onDamage: (hit) => this.applyDamage(hit),
    });

    this.weapons.update(dt, {
      ion: ctrl.ion,
      onDestroy: (ast) => this.onAsteroidDestroyed(ast),
    });

    if (this.input.ionHeld && !this.weapons.lockTarget && this.msgCooldown <= 0 && this.ship.energy > 5) {
      this.hud.toast('CANNONE IONICO · NESSUN BERSAGLIO AGGANCIATO', 'warn', 1.6);
      this.msgCooldown = 2.6;
    }

    this.handleCollisions(dt);
    this.handleScan(dt);
    this.updateStory();
    this.updateTutorial();
    this.updateObjective();
    this.updateCamera(dt);
    this.hud.update(dt, this);
    this.engine.updateEnvironment(dt);
    this.effects.update(dt);

    const speedRatio = this.ship.speed / Math.max(1, this.state.maxSpeed());
    this.engine.setSpeedDust(speedRatio, true, this.ship.boosting);
    this.audio.setEngine(speedRatio, this.ship.boosting, true);
    const danger = Math.min(1, Math.max(this.hazards.warning ? 0.8 : 0, 1 - this.nearestDistance / 90));
    this.audio.update(dt, { danger, active: true });
    if (danger > 0.75 && this.audio.musicMode !== 'danger') this.audio.setMusicMode('danger');
    else if (danger < 0.4 && this.audio.musicMode === 'danger') this.audio.setMusicMode('ambient');

    // fine zona per superamento distanza (fallback)
    if (!this.world.checkpointFired && this.ship.distance >= this.zone.length) {
      this.world.checkpointFired = true;
      this.reachCheckpoint();
    }

    if (this.ship.energy <= 0.5 && this.input.ionHeld && !this.ionEmptyWarned) {
      this.ionEmptyWarned = true;
      this.hud.toast('ENERGIA ESAURITA — CANNONE IONICO OFFLINE', 'danger', 2.4);
      this.audio.sfx('error');
    } else if (this.ship.energy > 15) {
      this.ionEmptyWarned = false;
    }

    this.progress = Math.min(1, this.ship.distance / this.zone.length);
    this.missionProgress = Math.min(1, (this.zoneOffset(this.zoneIdx) + Math.min(this.ship.distance, this.zone.length)) / ZONE_TOTAL);
  }

  updateHudOnce() { this.hud.update(0.016, this); }

  /* ---------------- collisions ---------------- */
  handleCollisions(dt) {
    const ship = this.ship;
    const shipR = 4.8;
    let nearest = 999;
    for (const a of this.world.obstacles) {
      if (!a.alive) continue;
      const d = a.mesh.position.distanceTo(ship.pos);
      const surface = d - a.radius;
      if (surface < nearest) nearest = surface;
      const hitR = a.radius * 0.8 + shipR;
      if (d < hitR && !a.hit) {
        a.hit = true;
        let dmg = a.damage * (0.6 + Math.min(1.3, ship.speed / 150) * 0.5);
        if (a.type === 'drone') dmg = a.damage;
        const result = ship.damage(Math.round(dmg), a.type);
        const mid = a.mesh.position.clone().lerp(ship.pos, 0.5);
        this.effects.impact(mid, a.type === 'drone' ? 0xff5a4a : 0xffc08a);
        this.audio.sfx('hit');
        this.hud.damageFlash();
        this.state.data.stats.collisions += 1;
        if (result) {
          if (result.shieldBroken) this.hud.toast('SCUDO COLLASSATO', 'danger', 2.2);
          if (result.destroyed) { this.die(); return; }
        }
        if (a.type === 'drone') {
          a.alive = false;
          this.hud.toast('UNITÀ OSTILE DISTRUTTA', 'good', 2);
        } else {
          const push = ship.pos.clone().sub(a.mesh.position).normalize();
          const force = a.big ? 3 : 10;
          ship.vx += push.x * force;
          ship.vy += push.y * force;
          a.vel.addScaledVector(push, a.big ? 1 : 14);
        }
      }
    }
    this.nearestDistance = Math.max(0, nearest);
  }

  applyDamage(hit) {
    this.hud.damageFlash();
    this.state.data.stats.collisions += 1;
    if (hit.destroyed) this.die();
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    this.deathTimer = 1.9;
    this.deathHandled = false;
    this.state.data.stats.deaths += 1;
    this.ship.model.visible = false;
    this.effects.explosion(this.ship.pos.clone(), 3.4, 0xffaa66);
    this.engine.addShake(1.6);
    this.audio.sfx('explosion');
    this.audio.stopBeam();
    this.audio.setEngine(0, false, false);
    this.hud.setWarning('SEGNALE PERSO');
    this.hud.setScan(false);
    this.hud.setTargetScreen(false);
    this.state.save();
  }

  /* ---------------- pickups, wrecks, scans ---------------- */
  onPickup(type, pos) {
    this.state.addResources({ [type]: 1 });
    this.audio.sfx('pickup');
    this.effects.impact(pos, type === 'crystals' ? 0x5fe7ff : type === 'materials' ? 0xff9a3c : type === 'data' ? 0xb27cff : 0x55e6a5);
    if (type === 'crystals') {
      this.ship.energy = Math.min(this.state.energyMax(), this.ship.energy + 7);
      this.ship.boostCharge = Math.min(100, this.ship.boostCharge + 5);
    }
    this.hud.toast(`+1 ${RESOURCE_NAMES[type]}`, 'good', 1.6);
  }

  onWreck(w) {
    const log = LOGS.find((l) => l.id === w.logId);
    const isNew = this.state.unlockLog(w.logId);
    this.state.addResources({ crystals: 35, materials: 12, data: 4, samples: 1 });
    this.audio.sfx('scanDone');
    this.hud.toast(isNew ? 'REGISTRAZIONE RECUPERATA' : 'DATI GIÀ ARCHIVIATI', 'good', 3);
    if (log) {
      this.hud.comms(`REGISTRAZIONE · ${log.title}`, `"${log.text}"`, 8);
    }
    this.effects.explosion(w.position.clone(), 0.6, 0x5fe7ff);
    this.hud.bossBanner('MISSIONE SECONDARIA COMPLETATA', 2.8);
  }

  handleScan(dt) {
    const target = this.world.scanTarget;
    this.scanTarget = target && !target.scanned ? target : null;
    if (!this.scanTarget) {
      this.scanProgress = Math.max(0, this.scanProgress - dt * 1.5);
      return;
    }
    const slow = this.ship.speed < this.state.cruiseSpeed() * 1.06;
    if (!slow) {
      this.hud.hint('Rallenta per avviare la scansione scientifica', 2);
      this.scanProgress = Math.max(0, this.scanProgress - dt);
      return;
    }
    this.hud.hint('Tieni premuto E per scansionare il corpo celeste', 2);
    if (this.input.scanHeld) {
      // aggancio magnetico: la nave rallenta automaticamente durante la scansione
      this.ship.speed = Math.min(this.ship.speed, this.state.cruiseSpeed() * 0.55);
      this.scanProgress += dt / 2.1;
      this.audio.setEngine(0.25, false, true);
      if (this.scanProgress >= 1) {
        this.scanProgress = 0;
        const entry = this.world.completeScan(target);
        if (entry) {
          const isNew = this.state.unlockScience(entry.id);
          this.state.addResources({ crystals: 45, materials: 12, data: 3, samples: 1 });
          this.scans += 1;
          this.audio.sfx('scanDone');
          this.hud.toast(`SCOPERTA: ${entry.title}`, 'good', 3.6);
          this.hud.comms('ORION', fmt(
            isNew
              ? `Dati archiviati, comandante {name}. "${entry.title}" è ora nel database scientifico.`
              : `Nuova scansione completata. I dati confermano il record già presente, {name}.`,
            this.state.nickname,
          ), 6);
          this.hud.bossBanner('ANALISI COMPLETATA', 2.4);
        }
        this.scanTarget = null;
      }
    } else {
      this.scanProgress = Math.max(0, this.scanProgress - dt * 0.9);
    }
  }

  onAsteroidDestroyed(ast) {
    this.state.addResources({ crystals: 2, materials: 1 });
    this.effects.explosion(ast.mesh.position.clone(), 0.8, 0xffb066);
    if (ast.big) this.hud.toast('BERSAGLIO DISTRUTTO', 'good', 1.8);
  }

  /* ---------------- narrative ---------------- */
  updateStory() {
    const p = this.progress;
    this.zone.intro.forEach((line, i) => {
      if (p >= line.at && !this.firedIntro.has(i)) {
        this.firedIntro.add(i);
        this.hud.comms(line.speaker, fmt(line.text, this.state.nickname), 6.4);
      }
    });
  }

  updateTutorial() {
    if (this.zoneIdx !== 0) return;
    const steps = [
      [1.2, 'A / D manovra laterale · W / S quota · SHIFT accelera'],
      [9, 'Raccogli i cristalli ◈ e i materiali per potenziare la nave'],
      [18, 'Gli asteroidi con l\'alone ciano possono essere scansionati'],
      [27, 'F cannone ionico · G carica nucleare · C cockpit · M mappa · ESC pausa'],
    ];
    steps.forEach(([t, text], i) => {
      if (this.zoneTime >= t && !this.tutorialShown.has(i)) {
        this.tutorialShown.add(i);
        this.hud.hint(text, 7);
      }
    });
  }

  updateObjective() {
    if (this.hazards.salvage) this.objective = 'Raggiungi il beacon di recupero prima che si spenga';
    else if (this.scanTarget) this.objective = 'Corpo scientifico rilevato — rallenta e scansiona';
    else if (this.world.scanTarget === null && this.ship.distance > this.zone.length * 0.15 && this.ship.distance < this.zone.length * 0.9) {
      this.objective = this.zone.objective;
    } else this.objective = this.zone.objective;
  }

  hazardEvent(name) {
    switch (name) {
      case 'storm-start':
        this.hud.toast('TEMPESTA IN ARRIVO — 4 SECONDI', 'danger', 3);
        this.audio.sfx('alarm');
        break;
      case 'storm-active':
        this.hud.bossBanner('TEMPESTA DI DETRITI', 2.6);
        break;
      case 'storm-end':
        this.hud.toast('TEMPESTA SUPERATA', 'good', 2);
        break;
      case 'anomaly-enter':
        this.hud.toast('CAMPO GRAVITAZIONALE — CONTROLLI INSTABILI', 'danger', 2.6);
        break;
      case 'drone-spawn':
        this.hud.comms('ORION', fmt('Comandante {name}, unità non identificata in avvicinamento. Non risponde. Suggerisco di abbatterla.', this.state.nickname), 5);
        break;
      case 'drone-destroyed':
        this.hud.toast('DRONE NEUTRALIZZATO', 'good', 2);
        break;
      case 'drone-escape':
        this.hud.toast('IL DRONE HA PERSO LA TRACCIA', 'good', 2);
        break;
      case 'giant-start':
        this.hud.comms('ORION', fmt('Corpo roccioso gigante frammentato davanti a noi. Cerchi un varco, {name}.', this.state.nickname), 5);
        break;
      case 'salvage-start':
        this.hud.comms('ORION', fmt('Beacon di soccorso attivo, comandante {name}. Ha 22 secondi per raggiungerlo.', this.state.nickname), 5);
        break;
      case 'salvage-success':
        this.state.addResources({ crystals: 90, materials: 35, data: 6, samples: 3 });
        this.hud.toast('RECUPERO COMPLETATO · +90 CRISTALLI', 'good', 3.4);
        this.hud.bossBanner('MISSIONE SECONDARIA COMPLETATA', 2.8);
        break;
      case 'salvage-fail':
        this.hud.toast('BEACON SPENTO — RECUPERO PERDUTO', 'warn', 2.6);
        break;
      default: break;
    }
  }

  /* ---------------- checkpoint ---------------- */
  reachCheckpoint() {
    if (this.checkpointActive) return;
    this.checkpointActive = true;
    this.audio.sfx('checkpoint');
    this.audio.stopBeam();
    this.weapons.ionActive = false;
    this.weapons.beamGroup.visible = false;
    this.hud.setScan(false);

    const integrity = this.ship.hull / 100;
    const stars = this.state.completeCheckpoint(this.zoneIdx, {
      integrity,
      scans: this.scans,
      avoided: this.avoided,
    });
    this.state.addResources({
      crystals: 55 + this.zoneIdx * 15,
      materials: 20 + this.zoneIdx * 8,
      data: 5,
      samples: 2,
    });
    this.ship.refillAtCheckpoint();
    this.engine.scene.fog.density = this.zone.palette.fogDensity;
    this.flushStats();

    const isLast = this.zoneIdx >= ZONES.length - 1;
    const payload = {
      zoneIdx: this.zoneIdx,
      zone: this.zone,
      stars,
      integrity,
      scans: this.scans,
      avoided: this.avoided,
      distance: this.ship.distance,
      time: this.zoneTime,
      isLast,
      summary: this.summary(),
    };

    if (isLast) {
      this.state.finishCampaign();
      this.hud.hide();
      this.callbacks.onComplete?.(payload);
    } else {
      this.hud.hide();
      this.callbacks.onCheckpoint?.(payload);
    }
  }

  continueFromCheckpoint() {
    if (this.zoneIdx >= ZONES.length - 1) return;
    this.checkpointActive = false;
    this.start(this.zoneIdx + 1);
  }

  flushStats() {
    this.state.save();
  }

  summary() {
    return {
      nickname: this.state.nickname,
      zoneIdx: this.zoneIdx,
      zoneName: this.zone.name,
      progress: Math.round(this.missionProgress * 100),
      distance: Math.round((this.zoneOffset(this.zoneIdx) + this.ship.distance) / 100),
      integrity: Math.round(this.ship.hull),
      scans: this.scans,
      avoided: this.avoided,
      time: this.zoneTime,
      stars: this.state.zoneStars[this.zoneIdx] || 0,
      resources: { ...this.state.data.resources },
      science: this.state.data.science.length,
      logs: this.state.data.logs.length,
    };
  }

  /* ---------------- camera ---------------- */
  snapCamera() {
    const cam = this.engine.camera;
    cam.up.set(0, 1, 0);
    if (this.cockpit) {
      this.ship.cockpitPosition(cam.position);
      cam.lookAt(this.ship.pos.x, this.ship.pos.y + 0.6, this.ship.pos.z - 90);
      cam.fov = 76;
    } else {
      cam.position.set(this.ship.pos.x * 0.8, this.ship.pos.y + 7.4, this.ship.pos.z + 24.5);
      cam.lookAt(this.ship.pos.x, this.ship.pos.y + 1, this.ship.pos.z - 60);
      cam.fov = 62;
    }
    cam.updateProjectionMatrix();
  }

  updateCamera(dt) {
    const cam = this.engine.camera;
    const ship = this.ship;
    let fov;
    if (this.cockpit) {
      const desired = new THREE.Vector3();
      ship.cockpitPosition(desired);
      cam.position.lerp(desired, Math.min(1, dt * 14));
      cam.up.set(0, 1, 0);
      cam.lookAt(ship.pos.x + ship.vx * 0.12, ship.pos.y + 0.5 + ship.vy * 0.1, ship.pos.z - 90);
      cam.rotateZ(ship.bank * 0.22);
      fov = 76;
    } else {
      const desired = new THREE.Vector3(
        ship.pos.x * 0.82,
        ship.pos.y + 7.4 + ship.vy * 0.02,
        ship.pos.z + 24.5,
      );
      cam.position.lerp(desired, Math.min(1, dt * 6.5));
      cam.up.set(0, 1, 0);
      cam.lookAt(ship.pos.x + ship.vx * 0.09, ship.pos.y + 1.0 + ship.vy * 0.05, ship.pos.z - 60);
      fov = 62 + (ship.boosting ? 6 : 0) + Math.min(3, (ship.speed / this.state.maxSpeed()) * 3);
    }
    if (Math.abs(cam.fov - fov) > 0.05) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 4);
      cam.updateProjectionMatrix();
    }
  }

  cameraDrift(dt) {
    const cam = this.engine.camera;
    const ship = this.ship;
    const desired = new THREE.Vector3(ship.pos.x * 0.9, ship.pos.y + 9, ship.pos.z + 32);
    cam.position.lerp(desired, Math.min(1, dt * 2));
    cam.lookAt(ship.pos.x, ship.pos.y, ship.pos.z);
  }

  get stormActive() { return !!this.hazards.storm; }
}
