/* =========================================================
   WEAPONS — cannone ionizzante e sistema nucleare
   ========================================================= */
import * as THREE from 'three';

export class Weapons {
  constructor(engine, world, ship, state, effects, audio) {
    this.engine = engine;
    this.scene = engine.scene;
    this.world = world;
    this.ship = ship;
    this.state = state;
    this.effects = effects;
    this.audio = audio;

    this.ionActive = false;
    this.lockTarget = null;
    this.lockDistance = 0;
    this.nukeCooldown = 0;
    this.impactTimer = 0;
    this.destroyed = 0;

    this.beamGroup = new THREE.Group();
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xd8fbff, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x2fd6ff, transparent: true, opacity: 0.35,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.beamCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1, 8), coreMat);
    this.beamGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1, 10), glowMat);
    this.beamGroup.add(this.beamCore, this.beamGlow);
    this.beamGroup.visible = false;
    this.scene.add(this.beamGroup);

    this.torpedoes = [];
    const torGeo = new THREE.SphereGeometry(0.9, 10, 8);
    const torMat = new THREE.MeshBasicMaterial({ color: 0xffd08a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
    for (let i = 0; i < 6; i += 1) {
      const mesh = new THREE.Mesh(torGeo, torMat);
      mesh.visible = false;
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: engine.glowTex, color: 0xffaa55, transparent: true, opacity: 0.9,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      glow.scale.set(12, 12, 1);
      mesh.add(glow);
      this.scene.add(mesh);
      this.torpedoes.push({ mesh, active: false, target: null, vel: new THREE.Vector3(), life: 0 });
    }
    this.nukeFlash = 0;
  }

  reset() {
    this.ionActive = false;
    this.audio?.stopBeam();
    this.lockTarget = null;
    this.nukeCooldown = 0;
    this.beamGroup.visible = false;
    this.torpedoes.forEach((t) => { t.active = false; t.mesh.visible = false; });
  }

  findTarget() {
    const range = this.state.lockRange();
    const origin = this.ship.noseWorld;
    let best = null;
    let bestScore = Infinity;
    for (const a of this.world.obstacles) {
      if (!a.alive) continue;
      // I corpi scientifici non ancora analizzati sono bersagli di orbita,
      // non di fuoco: un colpo accidentale non deve cancellare una scoperta.
      if (a.sci && !a.scanned) continue;
      const isDrone = a.type === 'drone';
      // Un drone è la minaccia immediata: portata leggermente maggiore e
      // cono di aggancio più ampio, così è davvero abbattibile.
      const targetRange = isDrone ? range * 1.2 : range;
      const to = a.mesh.position.clone().sub(origin);
      const dist = to.length();
      if (dist > targetRange) continue;
      const dot = to.clone().normalize().dot(this.ship.forward);
      const minDot = isDrone ? 0.72 : 0.86 - (this.state.level('targeting') - 1) * 0.012;
      if (dot < minDot) continue;
      // I droni hanno la precedenza su rocce e corpi scientifici; tra i
      // corpi rocciosi restano favoriti quelli grandi.
      const sizeBonus = isDrone ? 0.18 : a.big ? 0.55 : a.radius > 16 ? 0.8 : 1;
      const score = (dist / targetRange) * sizeBonus * (1.25 - dot);
      if (score < bestScore) { bestScore = score; best = a; }
    }
    return best;
  }

  update(dt, ctrl) {
    this.nukeCooldown = Math.max(0, this.nukeCooldown - dt);
    // Se il reattore è a secco il cannone è fisicamente offline: nessun
    // raggio residuo, nemmeno per un frame.
    if (this.ionActive && (this.ship.energyLocked || !this.ship.alive)) {
      this.ionActive = false;
      this.beamGroup.visible = false;
      this.audio?.stopBeam();
    }
    this.lockTarget = this.findTarget();
    if (this.lockTarget) this.lockDistance = this.lockTarget.mesh.position.distanceTo(this.ship.pos);

    /* ----- cannone ionizzante ----- */
    const wantIon = ctrl.ion && !this.ship.energyLocked && !this.ship.repairing && this.lockTarget && this.ship.energy > 0.5 && this.ship.alive;
    if (wantIon) {
      const target = this.lockTarget;
      const drain = this.state.ionDrain();
      if (this.ship.energy <= drain * dt) {
        // L'ultimo impulso disponibile non basta: il cannone si spegne e
        // resta offline fino al 100% di energia.
        this.ship.energy = 0;
        this.ship.energyLocked = true;
        this.ship.shieldActive = false;
        this.ionActive = false;
        this.beamGroup.visible = false;
        this.audio?.stopBeam();
      } else {
        if (!this.ionActive) {
          this.ionActive = true;
          this.audio?.startBeam();
        }
        this.ship.energy -= drain * dt;
        target.health -= this.state.ionDamage() * dt;
        this.impactTimer -= dt;
        if (this.impactTimer <= 0) {
          this.impactTimer = 0.07;
          this.effects.impact(target.mesh.position.clone(), 0x9fe9ff);
        }
        this.audio?.updateBeam();
        this.drawBeam(target.mesh.position);
        if (target.health <= 0) {
          this.world.destroyAsteroid(target);
          this.audio?.sfx('explosion');
          this.destroyed += 1;
          ctrl.onDestroy?.(target);
          this.lockTarget = null;
          this.beamGroup.visible = false;
        }
      }
    } else if (this.ionActive) {
      this.ionActive = false;
      this.beamGroup.visible = false;
      this.audio?.stopBeam();
    }

    /* ----- siluri nucleari ----- */
    this.torpedoes.forEach((t) => {
      if (!t.active) return;
      t.life -= dt;
      t.mesh.position.addScaledVector(t.vel, dt);
      if (t.target && t.target.alive) {
        const d = t.mesh.position.distanceTo(t.target.mesh.position);
        if (d < 16) this.detonate(t);
      } else if (t.life <= 0) {
        this.detonate(t);
      }
      if (t.life <= 0) {
        t.active = false;
        t.mesh.visible = false;
      }
    });
  }

  drawBeam(targetPos) {
    const origin = this.ship.noseWorld;
    const dir = targetPos.clone().sub(origin);
    const len = dir.length();
    if (len < 0.01) return;
    const mid = origin.clone().add(dir.clone().multiplyScalar(0.5));
    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
    this.beamGroup.visible = true;
    this.beamGroup.position.copy(mid);
    this.beamGroup.quaternion.copy(quat);
    this.beamGroup.scale.set(1, len, 1);
    const jitter = 0.8 + Math.random() * 0.35;
    this.beamGlow.scale.set(jitter, 1, jitter);
    this.beamCore.scale.set(0.8 + Math.random() * 0.4, 1, 0.8 + Math.random() * 0.4);
    this.beamGroup.children.forEach((c) => { c.material.opacity = 0.5 + Math.random() * 0.4; });
  }

  fireNuke() {
    if (!this.ship.alive) return { ok: false, reason: 'NAVE INATTIVA' };
    if (this.nukeCooldown > 0) return { ok: false, reason: 'SISTEMA IN RICARICA' };
    if (this.ship.nukes <= 0) return { ok: false, reason: 'MUNIZIONI ESAURITE · RIFORNIMENTO ALLA STAZIONE' };
    if (!this.lockTarget) return { ok: false, reason: 'NESSUN BERSAGLIO AGGANCIATO' };
    const t = this.torpedoes.find((x) => !x.active);
    if (!t) return { ok: false, reason: 'TUBA DI LANCIO OCCUPATA' };
    this.ship.nukes -= 1;
    this.nukeCooldown = this.state.nukeReload();
    this.state.data.stats.nukesFired += 1;
    t.active = true;
    t.target = this.lockTarget;
    t.life = 3.2;
    t.mesh.visible = true;
    t.mesh.position.copy(this.ship.noseWorld);
    const dir = this.lockTarget.mesh.position.clone().sub(this.ship.noseWorld).normalize();
    t.vel.copy(dir.multiplyScalar(620));
    this.audio?.sfx('nuke');
    return { ok: true };
  }

  detonate(t) {
    const pos = t.target && t.target.alive ? t.target.mesh.position.clone() : t.mesh.position.clone();
    const target = t.target;
    t.active = false;
    t.mesh.visible = false;
    this.effects.explosion(pos, 2.4, 0xffc27a);
    this.audio?.sfx('explosion');
    this.engine.addShake(0.9);
    if (target && target.alive) {
      const radius = target.radius;
      this.world.destroyAsteroid(target);
      this.destroyed += 1;
      // frammenti: rischio calcolato
      if (radius > 14 && !target.sci) {
        const count = Math.min(5, 2 + Math.floor(radius / 12));
        for (let i = 0; i < count; i += 1) {
          const angle = (i / count) * Math.PI * 2 + Math.random();
          this.world.spawnFragment(
            pos.clone().add(new THREE.Vector3(Math.cos(angle) * radius * 0.5, (Math.random() - 0.5) * 8, Math.sin(angle) * radius * 0.5)),
            3.5 + Math.random() * 3.5,
            new THREE.Vector3(Math.cos(angle) * 16, (Math.random() - 0.5) * 12, Math.sin(angle) * 16),
          );
        }
      }
      if (radius > 20) this.effects.shockwave(pos, 3.2, 0xffaa66);
    }
    t.target = null;
  }
}
