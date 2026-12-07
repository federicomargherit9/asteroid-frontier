/* =========================================================
   ORION — occhio olografico, corridoio in prima persona,
   briefing di fine capitolo con sottotitoli e archivio
   ========================================================= */
import * as THREE from 'three';
import { buildBriefing, narrativeSnapshot, orionMood, chapterForCheckpoint, CHAPTER_TITLES } from '../core/narrative.js';
import { fmt } from '../core/story.js';
import { gameState } from '../core/state.js';

/* ---------------------------------------------------------
   OCCHIO OLOGRAFICO — canvas 2D, nessun modello 3D esterno
   --------------------------------------------------------- */
export class OrionEye {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas?.getContext('2d') || null;
    this.w = 0;
    this.h = 0;
    this.dpr = 1;
    this.resize();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(80, Math.round(rect.width || 300));
    const h = Math.max(80, Math.round(rect.height || 300));
    if (w === this.w && h === this.h && dpr === this.dpr) return;
    this.w = w;
    this.h = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  draw(time, mood = 'professionale', activity = 0.35, glitch = 0) {
    if (!this.ctx) return;
    this.resize();
    const ctx = this.ctx;
    const { w, h, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.34;
    const t = time;
    const uncertain = mood === 'incerto';
    const enigmatic = mood === 'enigmatico';
    const baseHue = enigmatic ? 0.58 : 0.54;
    const pulse = 0.5 + Math.sin(t * 1.6) * 0.5;
    const flicker = uncertain && Math.sin(t * 9.7) > 0.965 ? 0.45 : 1;
    if (uncertain && Math.random() < 0.012) glitch = Math.max(glitch, 0.7);

    /* alone esterno */
    const halo = ctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 2.1);
    halo.addColorStop(0, `rgba(70, 200, 255, ${0.30 * flicker})`);
    halo.addColorStop(0.45, `rgba(40, 120, 255, ${0.13 * flicker})`);
    halo.addColorStop(1, 'rgba(10, 30, 70, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    /* anelli orbitali */
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 3; i += 1) {
      const r = R * (1.16 + i * 0.13);
      const a = t * (0.12 + i * 0.05) + i * 1.7;
      ctx.beginPath();
      ctx.arc(0, 0, r, a, a + Math.PI * (1.25 - i * 0.15));
      ctx.strokeStyle = `rgba(95, 231, 255, ${0.34 - i * 0.08})`;
      ctx.lineWidth = i === 0 ? 1.6 : 1;
      ctx.stroke();
      const dotA = a + Math.PI * (1.25 - i * 0.15);
      ctx.beginPath();
      ctx.arc(Math.cos(dotA) * r, Math.sin(dotA) * r, 1.8 + i * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(170, 246, 255, 0.85)';
      ctx.fill();
    }
    ctx.restore();

    /* iride */
    ctx.save();
    ctx.translate(cx, cy + Math.sin(t * 0.8) * R * 0.012);
    const iris = ctx.createRadialGradient(0, 0, R * 0.12, 0, 0, R);
    iris.addColorStop(0, enigmatic ? '#0a2a6e' : '#082448');
    iris.addColorStop(0.35, enigmatic ? '#1b55cf' : '#1257a8');
    iris.addColorStop(0.72, enigmatic ? '#4fd8ff' : '#2f9ed8');
    iris.addColorStop(1, 'rgba(6, 18, 38, 0.95)');
    ctx.beginPath();
    ctx.ellipse(0, 0, R, R * 0.92, 0, 0, Math.PI * 2);
    ctx.fillStyle = iris;
    ctx.fill();

    /* fibre dell'iride */
    ctx.globalAlpha = 0.55 * flicker;
    for (let i = 0; i < 64; i += 1) {
      const a = (i / 64) * Math.PI * 2 + t * 0.045;
      const r0 = R * (0.3 + (i % 5) * 0.045);
      const r1 = R * (0.82 + (i % 7) * 0.017);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * 0.92);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1 * 0.92);
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(150, 245, 255, 0.8)' : 'rgba(55, 160, 220, 0.55)';
      ctx.lineWidth = i % 4 === 0 ? 1.2 : 0.6;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    /* bulbo / pupilla digitale */
    const pupilR = R * (0.30 + pulse * 0.025 + activity * 0.02);
    ctx.beginPath();
    ctx.arc(0, 0, pupilR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(2, 8, 18, 0.94)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, pupilR * 0.58, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(95, 231, 255, 0.34)';
    ctx.lineWidth = 1;
    ctx.stroke();

    /* segmenti digitali attorno alla pupilla */
    const segs = 18;
    for (let i = 0; i < segs; i += 1) {
      const a = (i / segs) * Math.PI * 2 + t * 0.35;
      const active = (i + Math.floor(t * 3)) % 5 < 2;
      if (!active) continue;
      const r0 = pupilR * 1.12;
      const r1 = pupilR * (1.22 + ((i * 7) % 9) * 0.014);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.strokeStyle = `rgba(150, 248, 255, ${0.55 + pulse * 0.35})`;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    /* nucleo luminoso */
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, pupilR * 0.55);
    core.addColorStop(0, 'rgba(230, 255, 255, 0.95)');
    core.addColorStop(0.35, 'rgba(95, 231, 255, 0.75)');
    core.addColorStop(1, 'rgba(20, 80, 160, 0)');
    ctx.beginPath();
    ctx.arc(0, 0, pupilR * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = core;
    ctx.fill();

    /* riflesso */
    ctx.beginPath();
    ctx.ellipse(-R * 0.26, -R * 0.3, R * 0.2, R * 0.09, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(220, 250, 255, 0.12)';
    ctx.fill();

    /* circuiti */
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      const r = R * 1.34;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      ctx.fillStyle = i % 2 ? 'rgba(95, 231, 255, 0.65)' : 'rgba(178, 124, 255, 0.55)';
      ctx.fillRect(x - 2, y - 2, 4, 4);
      ctx.strokeStyle = 'rgba(95, 231, 255, 0.22)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(Math.cos(a) * R * 1.18, Math.sin(a) * R * 1.18);
      ctx.stroke();
    }

    /* interferenza */
    if (glitch > 0.05) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.8, glitch);
      for (let i = 0; i < 5; i += 1) {
        const y = -R + (i / 5) * R * 2 + Math.sin(t * 17 + i) * 8;
        const off = (Math.sin(t * 23 + i * 4) * 0.5 + 0.5) * R * 0.18 * glitch;
        ctx.fillStyle = i % 2 ? 'rgba(95, 231, 255, 0.30)' : 'rgba(178, 124, 255, 0.24)';
        ctx.fillRect(-R + off, y, R * 2, 2 + (i % 3));
      }
      ctx.restore();
    }

    ctx.restore();
  }
}

/* ---------------------------------------------------------
   BRIEFING — corridoio 3D + occhio + sottotitoli
   --------------------------------------------------------- */
// L'ingresso è una soglia, non una seconda introduzione: la versione
// normale dura meno di cinque secondi, il replay meno di due.
const CORRIDOR_TIME = 4.4;
const CORRIDOR_REPLAY_TIME = 1.9;

export class OrionBriefing {
  constructor(engine) {
    this.engine = engine;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02060c);
    this.scene.fog = new THREE.FogExp2(0x030a14, 0.028);
    this.camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.1, 220);
    this.camera.position.set(0, 1.62, 18);

    this.dom = {
      root: document.getElementById('briefing'),
      eye: document.getElementById('orion-eye'),
      eyeWrap: document.getElementById('brief-eye-wrap'),
      title: document.getElementById('brief-title'),
      kicker: document.getElementById('brief-kicker'),
      section: document.getElementById('brief-section'),
      speaker: document.getElementById('brief-speaker'),
      text: document.getElementById('brief-text'),
      caption: document.getElementById('brief-caption'),
      dots: document.getElementById('brief-dots'),
      pause: document.getElementById('brief-pause'),
      next: document.getElementById('brief-next'),
      skip: document.getElementById('brief-skip'),
      topSkip: document.getElementById('brief-top-skip'),
      state: document.getElementById('brief-state'),
    };

    this.eye = new OrionEye(this.dom.eye);
    this.active = false;
    this.phase = 'idle';
    this.paused = false;
    this.chapter = 1;
    this.beats = [];
    this.index = 0;
    this.typed = 0;
    this.beatTime = 0;
    this.beatLimit = 8;
    this.time = 0;
    this.corridorTime = 0;
    this.roomAngle = 0;
    this.onDone = null;
    this.replay = false;
    this.nickname = 'COMANDANTE';
    this.snapshot = null;

    this.buildCorridor();
    this.bind();
    window.addEventListener('resize', () => this.resize());
  }

  buildCorridor() {
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x0a141f, metalness: 0.62, roughness: 0.55 });
    const ribMat = new THREE.MeshStandardMaterial({ color: 0x122636, metalness: 0.78, roughness: 0.4 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x5fe7ff });
    const softGlow = new THREE.MeshBasicMaterial({ color: 0x2a8ba8, transparent: true, opacity: 0.35 });

    this.scene.add(new THREE.HemisphereLight(0x2f6a8a, 0x03070c, 0.85));
    const key = new THREE.PointLight(0x5fe7ff, 34, 40, 2);
    key.position.set(0, 2.4, -4);
    this.scene.add(key);
    const doorLight = new THREE.PointLight(0x8ff2ff, 26, 30, 2);
    doorLight.position.set(0, 2.2, -25);
    this.scene.add(doorLight);
    const roomLight = new THREE.PointLight(0xb27cff, 20, 26, 2);
    roomLight.position.set(0, 2.4, -33);
    this.scene.add(roomLight);

    const floor = new THREE.Mesh(new THREE.BoxGeometry(7, 0.24, 52), wallMat);
    floor.position.set(0, -2.3, -8);
    this.scene.add(floor);
    const ceiling = new THREE.Mesh(new THREE.BoxGeometry(7, 0.24, 52), wallMat);
    ceiling.position.set(0, 2.3, -8);
    this.scene.add(ceiling);

    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.6, 52), wallMat);
      wall.position.set(side * 3.5, 0, -8);
      this.scene.add(wall);
      // strisce luminose continue
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 46), glowMat);
      strip.position.set(side * 3.38, 1.55, -7);
      this.scene.add(strip);
      const lowStrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 46), softGlow);
      lowStrip.position.set(side * 3.38, -1.7, -7);
      this.scene.add(lowStrip);
      // costole
      for (let z = 15; z >= -21; z -= 3) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.3, 0.28), ribMat);
        rib.position.set(side * 3.34, 0, z);
        this.scene.add(rib);
      }
    }
    for (let z = 15; z >= -21; z -= 3) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.14, 0.26), ribMat);
      rib.position.set(0, 2.16, z);
      this.scene.add(rib);
    }

    // portello di accesso alla sala di comando
    this.door = new THREE.Group();
    this.door.position.set(0, 0, -24.5);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.45, 0.4), ribMat);
    topBeam.position.set(0, 1.78, 0);
    this.door.add(topBeam);
    const bottomBeam = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.4, 0.4), ribMat);
    bottomBeam.position.set(0, -2, 0);
    this.door.add(bottomBeam);
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.4, 0.4), ribMat);
      post.position.set(side * 2.55, 0, 0);
      this.door.add(post);
    }
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x183244, metalness: 0.72, roughness: 0.35, emissive: 0x0a2432, emissiveIntensity: 0.6 });
    this.doorL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.5, 0.16), panelMat);
    this.doorL.position.set(-1.15, -0.2, 0.18);
    this.door.add(this.doorL);
    this.doorR = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.5, 0.16), panelMat);
    this.doorR.position.set(1.15, -0.2, 0.18);
    this.door.add(this.doorR);
    this.doorSeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 3.4, 0.3),
      new THREE.MeshBasicMaterial({ color: 0x5fe7ff, transparent: true, opacity: 0.9 }),
    );
    this.doorSeam.position.set(0, -0.2, 0.26);
    this.door.add(this.doorSeam);
    this.scene.add(this.door);

    // sala di comando oltre il portello
    const roomFloor = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 16), wallMat);
    roomFloor.position.set(0, -2.3, -33);
    this.scene.add(roomFloor);
    const roomCeil = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 16), wallMat);
    roomCeil.position.set(0, 2.6, -33);
    this.scene.add(roomCeil);
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 5, 16), wallMat);
      wall.position.set(side * 7, 0, -33);
      this.scene.add(wall);
    }
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 0.22), wallMat);
    backWall.position.set(0, 0, -41);
    this.scene.add(backWall);

    // consolle centrale e anello olografico
    const consoleBody = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.9, 1.1, 32), ribMat);
    consoleBody.position.set(0, -1.65, -32.5);
    this.scene.add(consoleBody);
    const consoleTop = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 0.1, 32), new THREE.MeshBasicMaterial({ color: 0x123a50 }));
    consoleTop.position.set(0, -1.08, -32.5);
    this.scene.add(consoleTop);
    this.holoRing = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.035, 8, 64), new THREE.MeshBasicMaterial({
      color: 0x5fe7ff, transparent: true, opacity: 0.72,
    }));
    this.holoRing.position.set(0, 0.2, -33.5);
    this.holoRing.rotation.x = 0.12;
    this.scene.add(this.holoRing);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.02, 8, 48), new THREE.MeshBasicMaterial({
      color: 0xb27cff, transparent: true, opacity: 0.4,
    }));
    ring2.position.set(0, 0.2, -33.5);
    ring2.rotation.x = 0.6;
    this.holoRing.add(ring2);

    // pannelli laterali della sala
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i += 1) {
        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 1.2, 2.2),
          new THREE.MeshBasicMaterial({ color: i === 1 ? 0x1f6f92 : 0x0d2b3d, transparent: true, opacity: 0.9 }),
        );
        panel.position.set(side * 6.82, 0.4 + i * 0.1, -28 - i * 3);
        this.scene.add(panel);
      }
    }

    this.camPos = new THREE.Vector3(0, 1.62, 18);
    this.lookAt = new THREE.Vector3(0, 1.5, -30);
  }

  bind() {
    this.dom.pause?.addEventListener('click', () => this.togglePause());
    this.dom.next?.addEventListener('click', () => this.next());
    this.dom.skip?.addEventListener('click', () => this.finish());
    this.dom.topSkip?.addEventListener('click', () => this.finish());
    this.dom.text?.addEventListener('click', () => this.next());
  }

  resize() {
    if (!this.active) return;
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.eye.resize();
  }

  start(chapter, opts = {}) {
    this.chapter = Math.max(1, Math.min(6, chapter));
    this.replay = !!opts.replay;
    this.onDone = opts.onDone || null;
    this.nickname = opts.nickname || gameState.nickname || 'COMANDANTE';
    this.snapshot = opts.snapshot || narrativeSnapshot(gameState);
    this.beats = buildBriefing(this.chapter, this.snapshot);
    this.active = true;
    this.phase = 'corridor';
    this.paused = false;
    this.index = 0;
    this.typed = 0;
    this.beatTime = 0;
    this.time = 0;
    this.corridorTime = 0;
    this.corridorDuration = this.replay ? CORRIDOR_REPLAY_TIME : CORRIDOR_TIME;
    this.reduceMotion = document.body.classList.contains('reduce-motion')
      || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.doorOpen = 0;
    this.roomAngle = 0;

    this.dom.root?.classList.remove('hidden');
    this.dom.root?.classList.remove('paused');
    this.dom.eyeWrap?.classList.add('hidden');
    this.dom.text.textContent = '';
    this.dom.speaker.textContent = '';
    this.dom.section.textContent = 'RITORNO ALLA NAVE';
    this.dom.kicker.textContent = `CAPITOLO ${String(this.chapter).padStart(2, '0')} · BRIEFING DI FINE SETTORE`;
    this.dom.title.textContent = CHAPTER_TITLES[this.chapter - 1];
    this.dom.caption.textContent = 'RITORNO ALLA NAVE';
    this.dom.caption.classList.add('show');
    this.dom.state.textContent = 'SEQUENZA IN PRIMA PERSONA · SALA DI COMANDO';
    this.dom.dots.innerHTML = this.beats.map(() => '<i></i>').join('');
    this.dom.pause.textContent = 'PAUSA';
    if (this.dom.topSkip) this.dom.topSkip.textContent = 'SALTA CORRIDOIO ▸';
    if (this.dom.skip) {
      this.dom.skip.textContent = 'SALTA CORRIDOIO ▸';
      this.dom.skip.style.display = '';
    }
    if (this.dom.next) this.dom.next.style.display = 'none';

    this.doorL.position.x = -1.15;
    this.doorR.position.x = 1.15;
    if (this.doorSeam) this.doorSeam.visible = true;
    this.camera.position.set(0, 1.62, 18);
    this.camera.lookAt(0, 1.5, -30);
    this.resize();
  }

  corridorCaption(p) {
    if (p < 0.26) return 'RITORNO ALLA NAVE';
    if (p < 0.52) return 'CORRIDOIO DI COMANDO';
    if (p < 0.76) return 'ACCESSO ALLA SALA DI COMANDO';
    return 'ORION · A.I. DI BORDO';
  }

  enterEye() {
    if (!this.active) return;
    this.phase = 'eye';
    if (this.dom.topSkip) this.dom.topSkip.textContent = 'SALTA BRIEFING ▸';
    if (this.dom.skip) this.dom.skip.textContent = 'SALTA BRIEFING ▸';
    this.dom.caption.classList.remove('show');
    this.dom.eyeWrap.classList.remove('hidden');
    this.dom.section.textContent = 'BRIEFING';
    this.dom.state.textContent = 'SOTTOTITOLI · NESSUNA VOCE REGISTRATA · ARCHIVIO DISPONIBILE';
    if (this.dom.next) this.dom.next.style.display = '';
    this.enterBeat(0);
  }

  enterBeat(i) {
    this.index = i;
    const beat = this.beats[i];
    if (!beat) { this.finish(); return; }
    this.typed = 0;
    this.beatTime = 0;
    const text = fmt(beat.text, this.nickname);
    this.fullText = text;
    const words = text.split(/\s+/).filter(Boolean).length;
    this.beatLimit = Math.min(17, Math.max(5.2, 2.8 + words * 0.30));
    this.dom.text.textContent = '';
    this.dom.speaker.textContent = beat.speaker || 'ORION';
    this.dom.section.textContent = beat.section || 'BRIEFING';
    this.dom.dots.querySelectorAll('i').forEach((dot, idx) => {
      dot.classList.toggle('done', idx < i);
      dot.classList.toggle('active', idx === i);
    });
    this.dom.text.classList.toggle('dynamic', !!beat.dynamic);
  }

  next() {
    if (!this.active || this.paused) return;
    if (this.phase === 'corridor') { this.corridorTime = this.corridorDuration; return; }
    if (this.typed < this.fullText.length) {
      this.typed = this.fullText.length;
      this.dom.text.textContent = this.fullText;
      return;
    }
    if (this.index + 1 >= this.beats.length) this.finish();
    else this.enterBeat(this.index + 1);
  }

  togglePause() {
    if (!this.active) return;
    this.paused = !this.paused;
    this.dom.root?.classList.toggle('paused', this.paused);
    if (this.dom.pause) this.dom.pause.textContent = this.paused ? 'RIPRENDI' : 'PAUSA';
    if (this.dom.state) this.dom.state.textContent = this.paused
      ? 'SEQUENZA IN PAUSA · NESSUN DATO PERSO'
      : 'SOTTOTITOLI · NESSUNA VOCE REGISTRATA · ARCHIVIO DISPONIBILE';
  }

  finish() {
    if (!this.active) return;
    this.active = false;
    this.phase = 'idle';
    this.paused = false;
    this.dom.root?.classList.add('hidden');
    this.dom.eyeWrap?.classList.add('hidden');
    this.dom.caption?.classList.remove('show');
    if (!this.replay && this.chapter >= 1) {
      gameState.saveBriefingTranscript(this.chapter, this.beats);
      gameState.markBriefingSeen(this.chapter);
    }
    const cb = this.onDone;
    this.onDone = null;
    cb?.();
  }

  /** Chiude la sequenza senza eseguire il callback (cambio schermata). */
  cancel() {
    this.active = false;
    this.phase = 'idle';
    this.paused = false;
    this.onDone = null;
    this.dom.root?.classList.add('hidden');
    this.dom.eyeWrap?.classList.add('hidden');
    this.dom.caption?.classList.remove('show');
  }

  update(dt) {
    if (!this.active) return;
    this.time += dt;
    if (this.paused) {
      this.eye.draw(this.time, orionMood(this.chapter), 0.12, 0.08);
      return;
    }
    if (this.phase === 'corridor') {
      this.corridorTime = Math.min(this.corridorDuration, this.corridorTime + dt);
      const p = this.corridorTime / this.corridorDuration;
      this.updateCorridor(p, dt);
      this.dom.caption.textContent = this.corridorCaption(p);
      if (p >= 1) this.enterEye();
      return;
    }

    this.updateRoomCamera(dt);
    const before = this.typed;
    this.typed = Math.min(this.fullText.length, this.typed + dt * 58);
    if (Math.floor(this.typed / 3) !== Math.floor(before / 3)) {
      this.dom.text.textContent = this.fullText.slice(0, Math.floor(this.typed));
    }
    if (this.typed >= this.fullText.length) {
      if (this.dom.text.textContent !== this.fullText) this.dom.text.textContent = this.fullText;
      this.beatTime += dt;
      if (this.beatTime >= this.beatLimit) this.next();
    }
    const glitch = orionMood(this.chapter) === 'incerto' ? 0.14 : orionMood(this.chapter) === 'enigmatico' ? 0.08 : 0;
    this.eye.draw(this.time, orionMood(this.chapter), this.typed < this.fullText.length ? 0.8 : 0.3, glitch);
  }

  updateCorridor(p, dt) {
    const z = 18 - p * 44;
    const swayX = this.reduceMotion ? 0 : Math.sin(p * 9) * 0.05;
    const swayY = this.reduceMotion ? 0 : Math.sin(p * 24) * 0.018;
    const lookY = this.reduceMotion ? 0 : Math.sin(p * 6) * 0.03;
    this.camera.position.set(swayX, 1.6 + swayY, z);
    this.camera.lookAt(0, 1.45 + lookY, -30);
    const open = Math.max(0, Math.min(1, (p - 0.56) / 0.26));
    const eased = open * open * (3 - 2 * open);
    this.doorL.position.x = -1.15 - eased * 1.7;
    this.doorR.position.x = 1.15 + eased * 1.7;
    if (this.doorSeam) this.doorSeam.visible = eased < 0.55;
    if (!this.reduceMotion) {
      this.holoRing.rotation.z += dt * 0.35;
      this.holoRing.scale.setScalar(1 + Math.sin(this.time * 1.8) * 0.02);
    }
  }

  /**
   * Fotogramma dell'arrivo nella sala, riusato come soglia visiva del
   * Centro di Comando 2D. Non avvia né interrompe il briefing.
   */
  captureArrivalFrame() {
    if (this.active) return null;
    const renderer = this.engine?.renderer;
    if (!renderer || !renderer.domElement) return null;
    const prevPos = this.camera.position.clone();
    const prevQuat = this.camera.quaternion.clone();
    const prevAspect = this.camera.aspect;
    const prevDoorL = this.doorL.position.x;
    const prevDoorR = this.doorR.position.x;
    const prevSeam = this.doorSeam?.visible;
    try {
      // Stessa inquadratura dell'ingresso nella sala (updateRoomCamera a
      // angolo zero), con il portello già aperto.
      this.camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      this.camera.updateProjectionMatrix();
      this.camera.position.set(0, 1.7, -24.3);
      this.camera.lookAt(0, 0.25, -33.5);
      this.doorL.position.x = -2.85;
      this.doorR.position.x = 2.85;
      if (this.doorSeam) this.doorSeam.visible = false;
      renderer.setRenderTarget(null);
      renderer.render(this.scene, this.camera);
      return renderer.domElement.toDataURL('image/jpeg', 0.78);
    } catch (err) {
      return null;
    } finally {
      this.camera.position.copy(prevPos);
      this.camera.quaternion.copy(prevQuat);
      this.camera.aspect = prevAspect;
      this.camera.updateProjectionMatrix();
      this.doorL.position.x = prevDoorL;
      this.doorR.position.x = prevDoorR;
      if (this.doorSeam) this.doorSeam.visible = !!prevSeam;
    }
  }

  updateRoomCamera(dt) {
    this.roomAngle += dt * 0.055;
    const a = this.roomAngle;
    this.camera.position.set(Math.sin(a) * 3.1, 1.7 + Math.sin(this.time * 0.4) * 0.05, -26.5 + Math.cos(a) * 2.2);
    this.camera.lookAt(0, 0.25, -33.5);
  }

  render() {
    if (!this.active) return;
    this.engine.renderer.setClearColor(0x02060c, 1);
    this.engine.renderer.render(this.scene, this.camera);
  }
}
