/* =========================================================
   CINEMATICS — introduzione e sequenza finale
   ========================================================= */
import * as THREE from 'three';
import { createShipModel } from '../game/ship.js';
import { ENDING, fmt } from '../core/story.js';
import { gameState } from '../core/state.js';

export class Cinematics {
  constructor(engine) {
    this.engine = engine;
    this.renderer = engine.renderer;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02060c);
    this.scene.fog = new THREE.FogExp2(0x040a14, 0.00035);
    this.camera = new THREE.PerspectiveCamera(55, 16 / 9, 1, 14000);

    this.dom = {
      root: document.getElementById('cinematic'),
      caption: document.getElementById('cine-caption'),
      speaker: document.getElementById('cine-speaker'),
      title: document.getElementById('cine-title'),
      hint: document.getElementById('cine-hint'),
      skip: document.getElementById('cine-skip'),
    };

    this.active = false;
    this.mode = null;
    this.beats = [];
    this.index = 0;
    this.beatTime = 0;
    this.t = 0;
    this.waiting = false;
    this.waitTimer = 0;
    this.finished = false;
    this.onDone = null;
    this.beatsElapsed = 0;

    this.buildScene();
    window.addEventListener('resize', () => this.resize());
    this.dom.root?.addEventListener('click', () => {
      if (this.waiting) this.finish();
    });
  }

  buildScene() {
    const rand = (seed) => {
      let a = seed;
      return () => {
        a = (a * 1664525 + 1013904223) % 4294967296;
        return a / 4294967296;
      };
    };
    const r = rand(2167);

    // stelle
    const starGeo = new THREE.BufferGeometry();
    const count = 1500;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const rad = 3000 + r() * 3000;
      const a = r() * Math.PI * 2;
      const b = Math.acos(2 * r() - 1);
      pos[i * 3] = rad * Math.sin(b) * Math.cos(a);
      pos[i * 3 + 1] = rad * Math.cos(b) * 0.7;
      pos[i * 3 + 2] = rad * Math.sin(b) * Math.sin(a);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0xcfe4ff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0.9, depthWrite: false,
    })));

    this.scene.add(new THREE.HemisphereLight(0x5f8fb0, 0x080c12, 1.1));
    const sun = new THREE.DirectionalLight(0xffe6c8, 2.2);
    sun.position.set(1200, 900, 600);
    this.scene.add(sun);
    const key = new THREE.PointLight(0x5fe7ff, 4000, 1400);
    key.position.set(0, 100, -380);
    this.scene.add(key);
    const violet = new THREE.PointLight(0xb27cff, 2600, 1200);
    violet.position.set(-200, -80, -520);
    this.scene.add(violet);

    // Giove
    this.jupiter = new THREE.Group();
    const jMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      this.engine.jupiterMesh.material,
    );
    this.jupiter.add(jMesh);
    const jHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.engine.glowTex, color: 0xffd9a8, transparent: true, opacity: 0.4,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    jHalo.scale.set(3.2, 3.2, 1);
    this.jupiter.add(jHalo);
    this.jupiter.scale.setScalar(760);
    this.jupiter.position.set(-1500, 550, -3400);
    this.scene.add(this.jupiter);

    // Marte
    this.mars = new THREE.Group();
    const mMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 40, 28),
      this.engine.mars.children[0].material,
    );
    this.mars.add(mMesh);
    const mHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.engine.glowTex, color: 0xff9a6a, transparent: true, opacity: 0.25,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    mHalo.scale.set(3, 3, 1);
    this.mars.add(mHalo);
    this.mars.scale.setScalar(230);
    this.mars.position.set(320, -80, -1350);
    this.scene.add(this.mars);

    // struttura misteriosa
    this.structure = new THREE.Group();
    this.structure.position.set(0, 40, -520);
    const metal = new THREE.MeshStandardMaterial({
      color: 0x1a3546, metalness: 0.92, roughness: 0.30,
      emissive: 0x0d3c52, emissiveIntensity: 0.9,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x8ff2ff, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const outer = new THREE.Mesh(new THREE.TorusGeometry(255, 11, 16, 96), metal);
    outer.rotation.x = 0.22;
    outer.rotation.y = 0.1;
    this.structure.add(outer);
    const outerGlow = new THREE.Mesh(new THREE.TorusGeometry(255, 1.6, 8, 96), glowMat);
    outerGlow.rotation.copy(outer.rotation);
    this.structure.add(outerGlow);

    const mid = new THREE.Mesh(new THREE.TorusGeometry(180, 5, 12, 80), metal);
    mid.rotation.set(0.9, 0.2, 0.2);
    this.structure.add(mid);
    const midGlow = new THREE.Mesh(new THREE.TorusGeometry(180, 1.1, 8, 80), glowMat.clone());
    midGlow.material.color.setHex(0xb27cff);
    midGlow.rotation.copy(mid.rotation);
    this.structure.add(midGlow);

    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(230, 3, 3), metal);
      spoke.position.set(Math.cos(a) * 125, Math.sin(a) * 125, 0);
      spoke.rotation.z = a;
      this.structure.add(spoke);
    }

    const monolith = new THREE.Mesh(new THREE.BoxGeometry(34, 300, 34), new THREE.MeshStandardMaterial({
      color: 0x0b1622, metalness: 0.9, roughness: 0.2,
      emissive: 0x4b2a7a, emissiveIntensity: 0.55,
    }));
    this.structure.add(monolith);
    for (let i = 0; i < 7; i += 1) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(36, 2, 36), glowMat.clone());
      band.material.color.setHex(0x7fe9ff);
      band.position.y = -120 + i * 40;
      this.structure.add(band);
    }
    this.core = new THREE.Mesh(new THREE.SphereGeometry(24, 24, 18), new THREE.MeshBasicMaterial({
      color: 0xd8feff, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.structure.add(this.core);
    const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.engine.glowTex, color: 0x9fefff, transparent: true, opacity: 0.75,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    coreGlow.scale.set(340, 340, 1);
    this.structure.add(coreGlow);
    this.coreGlow = coreGlow;

    for (let i = 0; i < 26; i += 1) {
      const a = r() * Math.PI * 2;
      const rad = 300 + r() * 400;
      const rock = new THREE.Mesh(
        new THREE.IcosahedronGeometry(6 + r() * 16, 1),
        new THREE.MeshStandardMaterial({ color: 0x6a6e78, roughness: 0.95, flatShading: true }),
      );
      rock.position.set(Math.cos(a) * rad, (r() - 0.5) * 260, Math.sin(a) * rad);
      rock.rotation.set(r() * 6, r() * 6, r() * 6);
      rock.userData.spin = new THREE.Vector3(r() * 0.2, r() * 0.2, r() * 0.2);
      this.structure.add(rock);
    }
    this.scene.add(this.structure);

    // nave
    this.ship = createShipModel(gameState.data.cosmetics);
    this.ship.scale.setScalar(1.6);
    this.ship.position.set(0, 20, 700);
    this.scene.add(this.ship);

    this.camPos = new THREE.Vector3(60, 60, 900);
    this.camLook = new THREE.Vector3(0, 60, -520);
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
  }

  resize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
  }

  /* ---------------- INTRO ---------------- */
  startIntro(nickname, onDone) {
    this.nickname = nickname;
    this.mode = 'intro';
    this.onDone = onDone;
    this.active = true;
    this.finished = false;
    this.waiting = false;
    this.t = 0;
    this.index = 0;
    this.beatTime = 0;
    this.beatsElapsed = 0;

    this.structure.visible = false;
    this.mars.visible = true;
    this.jupiter.position.set(-1500, 600, -3400);
    this.jupiter.scale.setScalar(700);
    this.ship.position.set(0, 0, 0);
    this.ship.rotation.set(0, 0, 0);
    this.ship.scale.setScalar(1.3);
    this.ship.userData.applyCosmetics?.(gameState.data.cosmetics);

    this.beats = [
      { text: 'A.D. 2167 · Stazione orbitale Ares, Marte.', dur: 4.0, cam: 'introWide' },
      { text: 'La Commissione Scientifica Interplanetaria ha autorizzato la missione A.F.-01.', dur: 4.4, cam: 'introShip' },
      {
        speaker: 'BASE DI CONTROLLO',
        text: 'Torre Ares a {name}: decollo autorizzato. Il segnale proviene dalla fascia degli asteroidi, oltre la portata dei nostri sensori.',
        dur: 5.6,
        cam: 'introShip',
      },
      { text: 'Una sorgente sconosciuta. Un solo pilota. Nessuna possibilità di soccorso.', dur: 4.6, cam: 'introMars' },
      {
        speaker: 'ORION · A.I. DI BORDO',
        text: 'Comandante {name}, sistemi nominali. La rotta è tracciata. La missione ha inizio.',
        dur: 4.8,
        cam: 'introShip',
      },
    ];
    this.showDom();
    this.enterBeat(0);
  }

  /* ---------------- ENDING ---------------- */
  startEnding(nickname, onDone, opts = {}) {
    this.nickname = nickname;
    this.deepTruth = !!opts.deep;
    this.extraBeats = Array.isArray(opts.extraBeats) ? opts.extraBeats : [];
    this.mode = 'ending';
    this.onDone = onDone;
    this.active = true;
    this.finished = false;
    this.waiting = false;
    this.t = 0;
    this.index = 0;
    this.beatTime = 0;
    this.beatsElapsed = 0;

    this.structure.visible = true;
    this.mars.visible = false;
    this.jupiter.position.set(-1700, 620, -3600);
    this.jupiter.scale.setScalar(900);
    this.ship.position.set(0, 20, 760);
    this.ship.rotation.set(0, 0, 0);
    this.ship.scale.setScalar(1.7);
    this.ship.userData.applyCosmetics?.(gameState.data.cosmetics);
    this.camera.position.set(60, 80, 960);
    this.camPos.set(60, 80, 960);
    this.camLook.set(0, 60, -520);

    const b = (text, cam, dur = 4.8) => ({ text, cam, dur });
    const s = (speaker, text, cam, dur = 5.0) => ({ speaker, text, cam, dur });
    if (this.deepTruth) {
      this.beats = [
        b('Aveva ascoltato ogni registrazione. Ogni risposta portava a una domanda più grande.', 'orbit', 4.8),
        s('ORION', 'Comandante {name}, lei ha visto ciò che gli altri non hanno voluto vedere. Il Faro non era una fine.', 'close', 5.2),
      ];
    } else {
      this.beats = [];
    }
    this.beats.push(
      b(ENDING.approach[0], 'approach', 5.2),
      b(ENDING.approach[1], 'approach', 4.8),
      b(ENDING.approach[2], 'wide', 4.8),
      s('BASE DI CONTROLLO', '{name}... la struttura... risponda... vi prego...', 'structure', 5.0),
      b(ENDING.discovery[0], 'structure', 5.4),
      b(ENDING.discovery[1], 'orbit', 5.2),
      s('ORION', 'Comandante {name}, non siamo soli. E il faro lo sapeva da molto tempo.', 'close', 5.0),
      b(ENDING.story[0], 'wide', 4.8),
      b(ENDING.story[1], 'orbit', 4.6),
      s('ORION', '"Non siamo i primi. Ma potremmo essere i primi a scegliere."', 'close', 5.2),
      b(ENDING.story[3], 'jupiter', 5.2),
      ...this.extraBeats.map((beat) => s(beat.speaker || 'ORION', beat.text, 'close', 6.2)),
      b(ENDING.finale[0], 'structure', 4.6),
      b(ENDING.finale[1], 'last', 4.4),
    );
    this.showDom();
    this.enterBeat(0);
  }

  showDom() {
    this.dom.root?.classList.remove('hidden');
    this.dom.title?.classList.add('hidden');
    this.dom.hint?.classList.add('hidden');
    this.dom.caption?.classList.remove('show');
    this.dom.speaker?.classList.remove('show');
    if (this.dom.skip) this.dom.skip.style.display = '';
    this.resize();
  }

  enterBeat(i) {
    this.index = i;
    this.beatTime = 0;
    const beat = this.beats[i];
    if (!beat) return this.showTitle();
    const isSpeaker = !!beat.speaker;
    if (this.dom.caption) {
      this.dom.caption.textContent = isSpeaker ? '' : fmt(beat.text, this.nickname);
      this.dom.caption.classList.toggle('show', !isSpeaker);
    }
    if (this.dom.speaker) {
      this.dom.speaker.textContent = isSpeaker ? fmt(beat.text, this.nickname) : '';
      this.dom.speaker.classList.toggle('show', isSpeaker);
    }
  }

  nextBeat() {
    if (this.index + 1 >= this.beats.length) {
      if (this.mode === 'intro') this.finish();
      else this.showTitle();
      return;
    }
    this.enterBeat(this.index + 1);
  }

  showTitle() {
    this.waiting = true;
    this.waitTimer = 9;
    this.dom.caption?.classList.remove('show');
    this.dom.speaker?.classList.remove('show');
    this.dom.title?.classList.remove('hidden');
    this.dom.hint?.classList.remove('hidden');
    if (this.dom.skip) this.dom.skip.style.display = 'none';
    this.camera.position.set(180, 120, 420);
    this.camPos.set(180, 120, 420);
    this.camLook.set(0, 40, -520);
  }

  finish() {
    if (this.finished) return;
    this.finished = true;
    this.active = false;
    this.waiting = false;
    this.dom.root?.classList.add('hidden');
    const cb = this.onDone;
    this.onDone = null;
    cb?.();
  }

  skip() {
    if (!this.active) return;
    if (this.mode === 'intro') this.finish();
    else {
      this.beats = this.beats.slice(0, this.index + 1);
      this.showTitle();
      this.waitTimer = 1.2;
    }
  }

  /* ---------------- update ---------------- */
  update(dt) {
    if (!this.active) return;
    this.t += dt;
    this.beatsElapsed += dt;
    if (this.waiting) {
      this.waitTimer -= dt;
      this.updateScene(dt, null);
      this.idleCamera(dt);
      if (this.waitTimer <= 0) this.finish();
      return;
    }
    const beat = this.beats[this.index];
    if (!beat) return;
    this.beatTime += dt;
    if (this.beatTime >= beat.dur) this.nextBeat();
    this.updateScene(dt, beat);
    this.updateCamera(dt, beat);
  }

  updateScene(dt, beat) {
    if (this.mode === 'intro') {
      this.ship.position.y = Math.sin(this.t * 0.6) * 0.7;
      this.ship.rotation.z = Math.sin(this.t * 0.35) * 0.05;
      this.ship.rotation.y = Math.sin(this.t * 0.2) * 0.1;
      this.mars.rotation.y += dt * 0.01;
    } else {
      const z = Math.max(-140, 760 - this.t * 48);
      this.ship.position.set(Math.sin(this.t * 0.25) * 6, 20 + Math.sin(this.t * 0.4) * 2, z);
      this.ship.rotation.y = Math.PI * 0.02 * Math.sin(this.t * 0.3);
      this.ship.rotation.z = Math.sin(this.t * 0.35) * 0.04;
      this.structure.rotation.y += dt * 0.008;
      this.structure.rotation.z = Math.sin(this.t * 0.07) * 0.03;
      this.structure.children.forEach((c) => {
        if (c.userData.spin) {
          c.rotation.x += c.userData.spin.x * dt;
          c.rotation.y += c.userData.spin.y * dt;
        }
      });
      this.core.scale.setScalar(1 + Math.sin(this.t * 1.4) * 0.06);
      this.coreGlow.material.opacity = 0.6 + Math.sin(this.t * 0.9) * 0.15;
    }
    const flames = this.ship.userData.flames || [];
    flames.forEach((f, i) => f.scale.set(1, 0.8 + Math.sin(this.t * 7 + i) * 0.15, 1));
  }

  updateCamera(dt, beat) {
    const p = Math.min(1, this.beatTime / beat.dur);
    const ship = this.ship.position;
    let target;
    let look;
    switch (beat.cam) {
      case 'introWide':
        target = new THREE.Vector3(70, 32, 92);
        look = new THREE.Vector3(0, 4, -40);
        break;
      case 'introShip':
        target = new THREE.Vector3(
          Math.cos(this.t * 0.25) * 26,
          7 + Math.sin(this.t * 0.4) * 2,
          Math.sin(this.t * 0.25) * 26,
        );
        look = new THREE.Vector3(0, 2, 0);
        break;
      case 'introMars':
        target = new THREE.Vector3(-30, 24, 80);
        look = new THREE.Vector3(150, 10, -600);
        break;
      case 'approach':
        target = new THREE.Vector3(ship.x + 90, ship.y + 42, ship.z + 210);
        look = new THREE.Vector3(0, 70, -520);
        break;
      case 'structure':
        target = new THREE.Vector3(420 - p * 100, 150 + p * 40, 380);
        look = new THREE.Vector3(0, 60, -520);
        break;
      case 'orbit': {
        const a = 0.3 + this.t * 0.07;
        target = new THREE.Vector3(Math.cos(a) * 620, 180 + Math.sin(this.t * 0.2) * 40, -520 + Math.sin(a) * 620);
        look = new THREE.Vector3(0, 50, -520);
        break;
      }
      case 'wide':
        target = new THREE.Vector3(1000, 500, 1100);
        look = new THREE.Vector3(-200, 140, -600);
        break;
      case 'close':
        target = new THREE.Vector3(ship.x - 55, ship.y + 18, ship.z + 78);
        look = new THREE.Vector3(0, 60, -520);
        break;
      case 'jupiter':
        target = new THREE.Vector3(500, 260, 200);
        look = new THREE.Vector3(-1600, 580, -3500);
        break;
      case 'last':
        target = new THREE.Vector3(120, 45, 180);
        look = new THREE.Vector3(0, 60, -520);
        break;
      default:
        target = new THREE.Vector3(180, 120, 420);
        look = new THREE.Vector3(0, 40, -520);
    }
    this.camPos.lerp(target, Math.min(1, dt * 1.5));
    this.camLook.lerp(look, Math.min(1, dt * 1.6));
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
  }

  idleCamera(dt) {
    const a = this.t * 0.04;
    const target = new THREE.Vector3(Math.cos(a) * 560, 170, -520 + Math.sin(a) * 560);
    this.camPos.lerp(target, Math.min(1, dt * 0.4));
    this.camLook.lerp(new THREE.Vector3(0, 50, -520), Math.min(1, dt * 0.4));
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
  }

  /** mantiene la scena finale come sfondo animato */
  idle(dt) {
    this.t += dt;
    if (this.structure.visible) {
      this.structure.rotation.y += dt * 0.008;
      this.core.scale.setScalar(1 + Math.sin(this.t * 1.4) * 0.06);
      const flames = this.ship.userData.flames || [];
      flames.forEach((f, i) => f.scale.set(1, 0.8 + Math.sin(this.t * 7 + i) * 0.15, 1));
    }
    const a = this.t * 0.035;
    const target = new THREE.Vector3(Math.cos(a) * 520, 190, -520 + Math.sin(a) * 520);
    this.camPos.lerp(target, Math.min(1, dt * 0.5));
    this.camLook.lerp(new THREE.Vector3(0, 60, -520), Math.min(1, dt * 0.5));
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
  }

  hold() {
    this.active = false;
    this.waiting = false;
    this.dom.root?.classList.add('hidden');
    if (!this.structure.visible) {
      this.structure.visible = true;
      this.mars.visible = false;
      this.ship.position.set(0, 20, 120);
    }
  }

  render() {
    this.renderer.setClearColor(0x02060c, 1);
    this.renderer.render(this.scene, this.camera);
  }
}
