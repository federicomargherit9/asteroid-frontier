/* =========================================================
   WORLD — fascia degli asteroidi procedurale, relitti, stazioni
   ========================================================= */
import * as THREE from 'three';
import { ZONES, SCIENCE } from '../core/story.js';
import { rngFor } from '../core/rng.js';

const ZONE_SCIENCE = [
  ['olivine', 'ice', 'magnetite', 'silicate', 'amino'],
  ['metallic', 'lyra', 'magnetite', 'amino', 'silicate'],
  ['helios', 'gravity', 'plasma', 'amino', 'ringdust'],
  ['prime', 'gravity', 'plasma', 'microfossil', 'silicate'],
  ['prime', 'second', 'ringdust', 'microfossil', 'magnetite'],
  ['beacon', 'prime', 'plasma', 'microfossil', 'second'],
];
const ZONE_WRECKS = [
  [{ log: 'log_ares', frac: 0.52, side: 1 }],
  [{ log: 'log_lyra', frac: 0.48, side: -1 }],
  [{ log: 'log_helios1', frac: 0.3, side: 1 }, { log: 'log_helios2', frac: 0.74, side: -1 }],
  [{ log: 'log_alpha', frac: 0.44, side: 1 }],
  [{ log: 'log_orion', frac: 0.58, side: -1 }],
  [{ log: 'log_beacon', frac: 0.46, side: 1 }],
];

const PICKUP_TYPES = {
  crystals: { color: 0x5fe7ff, emissive: 0x1a7d96, geometry: 'octa' },
  materials: { color: 0xff9a3c, emissive: 0x8a4210, geometry: 'tetra' },
  data: { color: 0xb27cff, emissive: 0x4a2380, geometry: 'box' },
  samples: { color: 0x55e6a5, emissive: 0x186b46, geometry: 'dodeca' },
};

function mulberry32(seed) {
  let a = seed;
  return function rand() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildAsteroidGeometry(seed, detail) {
  const geo = new THREE.IcosahedronGeometry(1, detail);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const colors = [];
  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x; const ny = v.y; const nz = v.z;
    const n = Math.sin(nx * 2.7 + seed * 1.7) * Math.cos(ny * 3.1 + seed * 2.3) * Math.sin(nz * 2.3 + seed * 3.1);
    const bumps = Math.sin(nx * 7.1 + seed) * 0.5 + Math.cos(ny * 5.3 + seed * 2) * 0.5;
    const r = 1 + n * 0.27 + bumps * 0.08;
    v.multiplyScalar(r);
    pos.setXYZ(i, v.x, v.y, v.z);
    const shade = 0.5 + (ny * 0.5 + 0.5) * 0.34 + n * 0.1;
    colors.push(shade * 1.0, shade * 0.94, shade * 0.86);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function buildStation(glowTex) {
  const group = new THREE.Group();
  const hull = new THREE.MeshStandardMaterial({ color: 0x8a97a6, metalness: 0.75, roughness: 0.42 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x39434f, metalness: 0.8, roughness: 0.5 });
  const glow = new THREE.MeshStandardMaterial({ color: 0xffb066, emissive: 0xff7a2a, emissiveIntensity: 2.2 });

  const ring = new THREE.Mesh(new THREE.TorusGeometry(26, 2.6, 12, 40), hull);
  group.add(ring);
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(18, 0.8, 8, 32), dark);
  group.add(innerRing);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5.4, 30, 12), hull);
  group.add(hub);
  const hubCap = new THREE.Mesh(new THREE.ConeGeometry(4.4, 6, 12), dark);
  hubCap.position.y = 17;
  group.add(hubCap);

  for (let i = 0; i < 4; i += 1) {
    const angle = (i / 4) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 22), dark);
    spoke.position.set(Math.cos(angle) * 11, Math.sin(angle) * 11, 0);
    spoke.rotation.z = angle;
    group.add(spoke);
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.85, 8, 8), glow);
    light.position.set(Math.cos(angle) * 25, Math.sin(angle) * 25, 0);
    group.add(light);
  }
  for (let i = 0; i < 6; i += 1) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(9, 0.25, 4.2), new THREE.MeshStandardMaterial({
      color: 0x1b3652, metalness: 0.6, roughness: 0.35, emissive: 0x0d2138, emissiveIntensity: 0.8,
    }));
    const a = (i / 6) * Math.PI * 2;
    panel.position.set(Math.cos(a) * 34, Math.sin(a) * 5, Math.sin(a) * 12);
    panel.rotation.y = a;
    group.add(panel);
  }

  const beacon = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: 0xffb066, transparent: true, opacity: 0.85,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  beacon.scale.set(90, 90, 1);
  group.add(beacon);

  group.userData.ring = ring;
  group.userData.beacon = beacon;
  return group;
}

function buildWreck(rand, glowTex) {
  const group = new THREE.Group();
  const hull = new THREE.MeshStandardMaterial({ color: 0x586270, metalness: 0.8, roughness: 0.62 });
  const burnt = new THREE.MeshStandardMaterial({ color: 0x262d35, metalness: 0.6, roughness: 0.9 });
  const torn = new THREE.MeshStandardMaterial({ color: 0x3d4653, metalness: 0.75, roughness: 0.7, side: THREE.DoubleSide });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 7, 24, 10, 1, true), hull);
  body.rotation.x = Math.PI / 2;
  group.add(body);

  const broken = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 8, 6, 10, 1, true), torn);
  broken.rotation.x = Math.PI / 2;
  broken.rotation.z = 0.4;
  broken.position.set(3, 1, 12);
  group.add(broken);

  for (let i = 0; i < 7; i += 1) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(2 + rand() * 5, 0.3, 3 + rand() * 5), rand() > 0.5 ? hull : burnt);
    plate.position.set((rand() - 0.5) * 16, (rand() - 0.5) * 10, (rand() - 0.5) * 22);
    plate.rotation.set(rand() * 2, rand() * 2, rand() * 2);
    group.add(plate);
  }
  const wing = new THREE.Mesh(new THREE.BoxGeometry(16, 0.4, 4.5), burnt);
  wing.position.set(9, -1, -2);
  wing.rotation.z = 0.32;
  group.add(wing);
  const wing2 = wing.clone();
  wing2.position.x = -8;
  wing2.rotation.z = -0.5;
  wing2.rotation.y = 0.5;
  group.add(wing2);

  const core = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: 0xff5a4a, transparent: true, opacity: 0.6,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  core.scale.set(24, 24, 1);
  group.add(core);
  group.userData.core = core;
  return group;
}

export class World {
  constructor(engine, state, effects, seed = 0xA57E2167) {
    this.engine = engine;
    this.scene = engine.scene;
    this.state = state;
    this.effects = effects;
    this.seed = seed >>> 0;
    this.rng = rngFor(this.seed, 1);
    this.onEvent = () => {};
    this.quality = 'high';

    this.asteroidGroup = new THREE.Group();
    this.pickupGroup = new THREE.Group();
    this.poiGroup = new THREE.Group();
    this.scene.add(this.asteroidGroup, this.pickupGroup, this.poiGroup);

    this.obstacles = [];
    this.collectibles = [];
    this.wrecks = [];
    this.sciTargets = [];
    this.pois = [];
    this.avoided = 0;
    this.scanTarget = null;

    this.setQuality('high');
    this.buildPools();
  }

  setQuality(q) {
    this.quality = q;
    // La qualita' grafica non cambia il numero di corpi nel corridoio:
    // un replay deve attraversare la stessa densita' su ogni preset.
    this.viewDistance = 900;
    this.maxActive = 195;
    this.densityFactor = 1;
  }

  setSeed(seed) {
    this.seed = (Number(seed) || 0) >>> 0;
    this.rng = rngFor(this.seed, 1);
  }

  buildPools() {
    const gl = this.engine.glowTex;
    this.smallGeos = [];
    this.bigGeos = [];
    for (let i = 0; i < 8; i += 1) this.smallGeos.push(buildAsteroidGeometry(i + 1, 1));
    for (let i = 0; i < 5; i += 1) this.bigGeos.push(buildAsteroidGeometry(i + 40, 2));

    this.rockMat = new THREE.MeshStandardMaterial({
      vertexColors: true, flatShading: true, roughness: 0.96, metalness: 0.05, color: 0xffffff,
    });
    this.carbonMat = new THREE.MeshStandardMaterial({
      vertexColors: true, flatShading: true, roughness: 1, metalness: 0.02, color: 0xb6ada0,
    });
    this.sciMat = new THREE.MeshStandardMaterial({
      vertexColors: true, flatShading: true, roughness: 0.7, metalness: 0.25,
      emissive: 0x1a5a70, emissiveIntensity: 0.65, color: 0xffffff,
    });
    // I bolidi sono rocce incandescenti: materiale dedicato, non condiviso
    // con gli asteroidi normali, così restano riconoscibili a colpo d'occhio.
    this.bolideMat = new THREE.MeshStandardMaterial({
      vertexColors: true, flatShading: true, roughness: 0.5, metalness: 0.35,
      emissive: 0xff4a12, emissiveIntensity: 1.5, color: 0xffb48a,
    });

    this.asteroidPool = [];
    for (let i = 0; i < 215; i += 1) {
      const mesh = new THREE.Mesh(this.smallGeos[i % this.smallGeos.length], this.rockMat);
      mesh.visible = false;
      this.asteroidGroup.add(mesh);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: gl, color: 0x86eeff, transparent: true, opacity: 0.55,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      halo.scale.set(2.6, 2.6, 1);
      halo.visible = false;
      mesh.add(halo);
      // Scia additiva usata solo dai bolidi, per rendere leggibile la
      // traiettoria ad alta velocità sul radar e nello spazio.
      const trail = new THREE.Sprite(new THREE.SpriteMaterial({
        map: gl, color: 0xff7a3c, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      // Scala locale: il mesh del corpo viene moltiplicato per il raggio.
      trail.scale.set(3.2, 1.8, 1);
      trail.position.z = 3.4;
      trail.visible = false;
      mesh.add(trail);
      this.asteroidPool.push({ mesh, halo, trail, active: false });
    }

    this.pickupGeos = {
      octa: new THREE.OctahedronGeometry(1.1, 0),
      tetra: new THREE.TetrahedronGeometry(1.15, 0),
      box: new THREE.BoxGeometry(1.1, 1.1, 1.1),
      dodeca: new THREE.DodecahedronGeometry(1.0, 0),
    };
    this.pickupMats = {};
    for (const [type, cfg] of Object.entries(PICKUP_TYPES)) {
      this.pickupMats[type] = new THREE.MeshStandardMaterial({
        color: cfg.color, emissive: cfg.emissive, emissiveIntensity: 1.1,
        metalness: 0.5, roughness: 0.25,
      });
    }
    this.pickupPool = [];
    for (let i = 0; i < 90; i += 1) {
      const mesh = new THREE.Mesh(this.pickupGeos.octa, this.pickupMats.crystals);
      mesh.visible = false;
      this.pickupGroup.add(mesh);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: gl, color: 0x9fefff, transparent: true, opacity: 0.6,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      halo.scale.set(4, 4, 1);
      mesh.add(halo);
      this.pickupPool.push({ mesh, halo, active: false });
    }

    this.stationMat = new THREE.MeshStandardMaterial({ color: 0x8a97a6, metalness: 0.75, roughness: 0.42 });
    this.wreckMats = [];
  }

  centerX(z) {
    return Math.sin(z * 0.0011) * 34 + Math.sin(z * 0.00037) * 18;
  }

  reset(zoneIdx, startDistance = 0) {
    this.zoneIdx = zoneIdx;
    this.zone = ZONES[zoneIdx];
    this.length = this.zone.length;
    this.startDistance = Math.max(0, Math.min(this.length - 100, startDistance));

    this.obstacles.forEach((a) => this.recycleAsteroid(a));
    this.obstacles.length = 0;
    this.collectibles.forEach((c) => this.recyclePickup(c));
    this.collectibles.length = 0;
    this.asteroidPool.forEach((p) => { p.active = false; p.mesh.visible = false; p.halo.visible = false; });
    this.pickupPool.forEach((p) => { p.active = false; p.mesh.visible = false; });

    while (this.poiGroup.children.length) {
      const c = this.poiGroup.children.pop();
      c.traverse?.((o) => {
        if (o.geometry) o.geometry.dispose?.();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose?.());
          else o.material.dispose?.();
        }
      });
    }
    this.wrecks = [];
    this.sciTargets = [];
    this.pois = [];
    this.avoided = 0;
    this.scanTarget = null;
    this.scanProgress = 0;
    this.checkpointFired = false;
    this.emitAccum = 0;
    this.rng = rngFor(this.seed, (zoneIdx + 1) * 17);
    this.bolideTimer = 18 + this.rng() * 14;

    this.spawnCursor = -this.startDistance - 320;
    this.destroyedCount = 0;

    // stazione / checkpoint in fondo al settore
    this.station = buildStation(this.engine.glowTex);
    this.station.position.set(this.centerX(-this.length), 0, -this.length + 55);
    this.poiGroup.add(this.station);
    this.pois.push({ type: 'checkpoint', name: ZONES[zoneIdx].checkpoint.name, z: -this.length, discovered: true });

    // asteroidi scientifici: cinque corpi per settore, ciascuno con una
    // scoperta diversa da analizzare. Restano vicini all'asse del corridoio
    // (e alla quota raggiungibile) così l'orbita non esce mai dalla mappa.
    const sciIds = ZONE_SCIENCE[zoneIdx] || ZONE_SCIENCE[0];
    // Le cinque finestre scientifiche vengono distribuite tra il punto di
    // ripresa e il fondo del settore: ripartendo da un checkpoint intermedio
    // nessun corpo deve nascere già dietro la nave, fuori portata.
    const startFrac = Math.max(0, Math.min(0.9, this.startDistance / this.length));
    const firstFrac = Math.min(0.91, Math.max(0.14, startFrac + 0.06));
    const lastFrac = 0.95;
    const fracs = Array.from({ length: 5 }, (_, i) => firstFrac + ((lastFrac - firstFrac) * i) / 4);
    fracs.forEach((frac, i) => {
      const sid = sciIds[i % sciIds.length];
      const z = -this.length * frac;
      const x = this.centerX(z) + (i % 2 === 0 ? -1 : 1) * (46 + (i % 3) * 7);
      const y = (i % 2 === 0 ? 16 : -18) + (i >= 3 ? 4 : 0);
      const ast = this.spawnAsteroid({ x, y, z, radius: 16 + (i % 2) * 2.5, sci: true, scanId: sid });
      if (ast) {
        ast.health = 240;
        ast.maxHealth = 240;
        ast.scanReward = true;
        // Un corpo scientifico resta fermo nella fascia: deriva e spin
        // renderebbero l'orbita e la finestra di scansione imprevedibili.
        ast.vel.set(0, 0, 0);
        this.sciTargets.push(ast);
        const entry = SCIENCE.find((s) => s.id === sid);
        this.pois.push({ type: 'science', name: entry?.title || 'Corpo scientifico', z, discovered: false, ast });
      }
    });

    // relitti
    (ZONE_WRECKS[zoneIdx] || []).forEach((w) => {
      const z = -this.length * w.frac;
      const x = this.centerX(z) + w.side * 105;
      const y = w.side * 26;
      const rand = mulberry32(zoneIdx * 77 + w.frac * 1000);
      const mesh = buildWreck(rand, this.engine.glowTex);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rand() * 2;
      mesh.rotation.z = (rand() - 0.5) * 0.5;
      this.poiGroup.add(mesh);
      const beacon = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.engine.glowTex, color: 0x5fe7ff, transparent: true, opacity: 0.5,
        depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      beacon.scale.set(40, 40, 1);
      mesh.add(beacon);
      const rec = { mesh, logId: w.log, triggered: false, position: mesh.position.clone(), beacon, spin: 0.02 + rand() * 0.03 };
      this.wrecks.push(rec);
      this.pois.push({ type: 'wreck', name: 'Relitto spaziale', z, discovered: false, wreck: rec });
    });

    // sciame dimostrativo iniziale lontano
    if (this.spawnCursor > -300) this.spawnCursor = -300;
  }

  /* ---------------- spawn ---------------- */
  freeAsteroid() {
    return this.asteroidPool.find((p) => !p.active) || null;
  }

  spawnAsteroid(opts) {
    if (this.obstacles.length >= this.maxActive) return null;
    const slot = this.freeAsteroid();
    if (!slot) return null;
    const {
      x = 0, y = 0, z = 0, radius = 10, big = false, sci = false, bolide = false,
      vel = null, damage = null, spin = null, health = null,
    } = opts;
    const r = mulberry32(Math.round((z + 4000) * 13 + (x + 200) * 7 + (y + 200) * 3));
    const mesh = slot.mesh;
    mesh.geometry = big ? this.bigGeos[Math.floor(r() * this.bigGeos.length)] : this.smallGeos[Math.floor(r() * this.smallGeos.length)];
    mesh.material = sci ? this.sciMat : bolide ? this.bolideMat : (r() > 0.62 ? this.carbonMat : this.rockMat);
    mesh.scale.setScalar(radius);
    mesh.position.set(x, y, z);
    mesh.rotation.set(r() * 6.28, r() * 6.28, r() * 6.28);
    mesh.visible = true;
    slot.active = true;
    slot.halo.visible = sci;
    slot.halo.material.color.setHex(sci ? 0x7fe9ff : 0xffffff);
    slot.halo.material.opacity = 0.55;
    slot.halo.scale.set(2.4, 2.4, 1);
    if (slot.trail) {
      slot.trail.visible = bolide;
      slot.trail.material.opacity = bolide ? 0.55 : 0;
    }

    const ast = {
      mesh, radius, big, sci,
      scanId: opts.scanId || null,
      health: health ?? (big ? radius * 4.5 : radius * 3.6),
      maxHealth: health ?? (big ? radius * 4.5 : radius * 3.6),
      damage: damage ?? Math.round(8 + radius * 0.55),
      spin: spin || new THREE.Vector3((r() - 0.5) * 0.35, (r() - 0.5) * 0.35, (r() - 0.5) * 0.35),
      vel: vel || new THREE.Vector3((r() - 0.5) * 8, (r() - 0.5) * 6, (r() - 0.5) * 14),
      passed: false,
      minDist: Infinity,
      alive: true,
      type: bolide ? 'bolide' : 'asteroid',
      scanned: false,
      trail: slot.trail || null,
      halo: slot.halo || null,
      age: 0,
    };
    ast.basePos = new THREE.Vector3(x, y, z);
    this.obstacles.push(ast);
    return ast;
  }

  /**
   * Bolide: asteroide incandescente che attraversa il corridoio a velocità
   * molto alta, con una traiettoria laterale che cambia continuamente.
   * Viaggia da solo oppure in gruppo (2-4 unità ravvicinate).
   */
  spawnBolide(ship, group = 1) {
    const count = Math.max(1, Math.min(4, Math.round(group)));
    let spawned = 0;
    for (let i = 0; i < count; i += 1) {
      const z = ship.pos.z - 1200 - this.rng() * 260 - i * 55;
      const spread = count > 1 ? 46 : 0;
      const x = this.centerX(z) + (count > 1
        ? (i - (count - 1) / 2) * spread
        : (this.rng() - 0.5) * 80);
      const y = (this.rng() - 0.5) * 64 + (count > 1 ? (i % 2 ? 22 : -22) : 0);
      const radius = 4 + this.rng() * 5.5;
      const a = this.spawnAsteroid({
        x, y, z, radius, bolide: true, damage: 9, health: 60,
        spin: new THREE.Vector3(this.rng() * 2, this.rng() * 2, this.rng() * 2),
      });
      if (!a) continue;
      a.vel.set((this.rng() - 0.5) * 30, (this.rng() - 0.5) * 20, 155 + this.rng() * 95);
      a.wobble = this.rng() * Math.PI * 2;
      a.wobbleFreq = 1.3 + this.rng() * 0.9;
      a.wobbleAmp = 26 + this.rng() * 22;
      spawned += 1;
    }
    return spawned;
  }

  spawnSlice(z) {
    const zone = this.zone;
    // Onde di densità: tratti molto popolati alternati a corridoi più aperti.
    const wave = 0.55 + 1.75 * (0.5 + 0.5 * Math.sin(z * 0.0036 + (this.zoneIdx || 0) * 2.1));
    const surge = this.rng() < 0.09 ? 1.9 : 1;
    const count = Math.max(1, Math.round(zone.density * 0.95 * this.densityFactor * wave * surge * (0.78 + this.rng() * 0.5)));
    for (let i = 0; i < count; i += 1) {
      if (this.obstacles.length >= this.maxActive) return;
      const x = this.centerX(z) + (this.rng() * 2 - 1) * 168;
      const y = (this.rng() * 2 - 1) * 94;
      const big = this.rng() < zone.bigChance;
      const radius = big
        ? 23 + this.rng() * 21
        : zone.minR + Math.pow(this.rng(), 1.7) * (zone.maxR - zone.minR);
      const ast = this.spawnAsteroid({ x, y, z, radius, big });
      if (ast) ast.vel.z = -(this.rng() * 12);
    }

    // cluster di asteroidi (piú frequenti nei tratti densi)
    if (this.rng() < 0.12 + (wave > 1.5 ? 0.16 : 0)) {
      const cx = this.centerX(z) + (this.rng() - 0.5) * 120;
      const cy = (this.rng() - 0.5) * 60;
      for (let i = 0; i < 5; i += 1) {
        this.spawnAsteroid({
          x: cx + (this.rng() - 0.5) * 55,
          y: cy + (this.rng() - 0.5) * 40,
          z: z + (this.rng() - 0.5) * 45,
          radius: 5 + this.rng() * 7,
        });
      }
    }

    // raccoglibili
    if (this.rng() < 0.19) {
      this.spawnPickupCluster(z - 25);
    }
  }

  spawnPickupCluster(z) {
    const types = ['crystals', 'crystals', 'materials', 'data', 'samples'];
    const count = 3 + Math.floor(this.rng() * 4);
    const cx = this.centerX(z) + (this.rng() - 0.5) * 150;
    const cy = (this.rng() - 0.5) * 80;
    for (let i = 0; i < count; i += 1) {
      const slot = this.pickupPool.find((p) => !p.active);
      if (!slot) return;
      const type = types[Math.floor(this.rng() * types.length)];
      const cfg = PICKUP_TYPES[type];
      const mesh = slot.mesh;
      mesh.geometry = this.pickupGeos[cfg.geometry];
      mesh.material = this.pickupMats[type];
      mesh.scale.setScalar(1.1 + this.rng() * 0.5);
      mesh.position.set(
        cx + Math.sin(i * 1.2) * 13,
        cy + Math.cos(i * 1.4) * 9,
        z - i * 9,
      );
      mesh.rotation.set(this.rng() * 3, this.rng() * 3, this.rng() * 3);
      mesh.visible = true;
      slot.active = true;
      slot.halo.material.color.setHex(cfg.color);
      slot.halo.material.opacity = 0.65;
      const col = { mesh, type, active: true, spin: 0.6 + this.rng() };
      this.collectibles.push(col);
    }
  }

  recycleAsteroid(a) {
    a.alive = false;
    const slot = this.asteroidPool.find((p) => p.mesh === a.mesh);
    if (slot) {
      slot.active = false;
      slot.mesh.visible = false;
      slot.halo.visible = false;
      if (slot.trail) {
        slot.trail.visible = false;
        slot.trail.material.opacity = 0;
      }
    }
  }

  recyclePickup(c) {
    c.active = false;
    c.mesh.visible = false;
    const slot = this.pickupPool.find((p) => p.mesh === c.mesh);
    if (slot) slot.active = false;
  }

  /* ---------------- update ---------------- */
  update(dt, ship, opts = {}) {
    const view = this.viewDistance;
    // I bolidi compaiono dopo il primo tratto, poi a intervalli irregolari:
    // a volte soli, a volte in gruppo. La minaccia resta imprevisible.
    if (ship.distance > 850) {
      this.bolideTimer = Math.max(0, this.bolideTimer - dt);
      if (this.bolideTimer <= 0 && this.obstacles.length < this.maxActive - 12) {
        this.bolideTimer = 34 + this.rng() * 30;
        const group = this.rng() < 0.34 ? 2 + Math.floor(this.rng() * 2) : 1;
        const spawned = this.spawnBolide(ship, group);
        if (spawned) opts.onBolideSpawn?.(spawned);
      }
    }
    let guard = 0;
    while (this.spawnCursor > ship.pos.z - view && guard < 60) {
      this.spawnSlice(this.spawnCursor);
      this.spawnCursor -= 70;
      guard += 1;
    }

    // asteroidi
    for (let i = this.obstacles.length - 1; i >= 0; i -= 1) {
      const a = this.obstacles[i];
      if (!a.alive) { this.obstacles.splice(i, 1); continue; }
      if (a.type === 'bolide') {
        // Correzione laterale continua: la traiettoria non è prevedibile e
        // costringe a una manovra evasiva, non a un semplice calcolo.
        a.age += dt;
        // Le correzioni tardive sono volutamente smorzate: il bolide resta
        // imprevedibile da lontano, ma non cambia rotta all'ultimo istante.
        const late = Math.min(1, Math.max(0.22, a.mesh.position.distanceTo(ship.pos) / 280));
        a.vel.x += Math.sin(a.age * a.wobbleFreq + a.wobble) * a.wobbleAmp * late * dt;
        a.vel.y += Math.cos(a.age * a.wobbleFreq * 0.83 + a.wobble * 1.7) * a.wobbleAmp * 0.7 * late * dt;
        a.vel.x = Math.max(-70, Math.min(70, a.vel.x));
        if (a.trail) {
          const speed = a.vel.length();
          a.trail.material.opacity = 0.55 + Math.sin(a.age * 6.7 + a.wobble) * 0.18;
          a.trail.scale.set(2.4 + speed * 0.007, 1.3 + speed * 0.004, 1);
        }
      }
      a.mesh.position.addScaledVector(a.vel, dt);
      a.mesh.rotation.x += a.spin.x * dt;
      a.mesh.rotation.y += a.spin.y * dt;
      a.mesh.rotation.z += a.spin.z * dt;

      const d = a.mesh.position.distanceTo(ship.pos);
      if (a.type !== 'drone') a.minDist = Math.min(a.minDist, d);

      // Leggibilità dei pericoli in ombra: un alone discreto accompagna i
      // corpi che stanno per entrare nel raggio di manovra. I corpi
      // scientifici mantengono il loro alone di scansione, i bolidi quello
      // arancione della scia. L'alone è un segnale di prossimità, non una
      // decorazione applicata a ogni asteroide.
      if (a.halo && a.type !== 'drone') {
        const science = !!a.sci;
        const closeHazard = !a.passed && d < 140;
        const hazard = a.type === 'bolide' || closeHazard;
        a.halo.visible = science || hazard;
        if (science) {
          if (!a.scanned) {
            a.halo.material.color.setHex(0x7fe9ff);
            a.halo.material.opacity = 0.4 + Math.max(0, 1 - d / 500) * 0.25;
            a.halo.scale.set(2.4, 2.4, 1);
          }
        } else if (hazard) {
          const proximity = Math.max(0, Math.min(1, 1 - d / 180));
          a.halo.material.color.setHex(a.type === 'bolide' ? 0xff6a30 : 0xffb066);
          a.halo.material.opacity = a.type === 'bolide' ? 0.5 : 0.14 + proximity * 0.4;
          const haloScale = a.type === 'bolide' ? 2.5 : 1.9 + proximity * 0.8;
          a.halo.scale.set(haloScale, haloScale, 1);
        }
      }

      if (a.type === 'bolide' && !a.passed && d < 38 && !a.hit && !a.whizzed) {
        a.whizzed = true;
        opts.onBolidePass?.(a);
      }

      if (!a.passed && a.mesh.position.z > ship.pos.z + 12) {
        a.passed = true;
        if (a.minDist < 80 && !a.hit) {
          this.avoided += 1;
          opts.onAvoid?.(a);
        }
        if (a.sci && !a.scanned) opts.onSciencePassed?.(a);
      }

      // Un corpo scientifico non ancora analizzato non viene mai rimosso:
      // resta sul radar e può essere recuperato con la manovra assistita.
      if (a.type !== 'drone' && !(a.sci && !a.scanned) && a.mesh.position.z > ship.pos.z + (a.type === 'bolide' ? 260 : 140)) {
        this.recycleAsteroid(a);
        this.obstacles.splice(i, 1);
        continue;
      }
      if (a.mesh.position.z < -this.length - 1400) {
        this.recycleAsteroid(a);
        this.obstacles.splice(i, 1);
      }
    }

    // raccoglibili
    for (let i = this.collectibles.length - 1; i >= 0; i -= 1) {
      const c = this.collectibles[i];
      if (!c.active) { this.collectibles.splice(i, 1); continue; }
      c.mesh.rotation.y += dt * c.spin;
      c.mesh.rotation.x += dt * c.spin * 0.4;
      const d = c.mesh.position.distanceTo(ship.pos);
      if (d < 34) {
        const dir = ship.pos.clone().sub(c.mesh.position).normalize();
        c.mesh.position.addScaledVector(dir, (1 - d / 34) * 60 * dt + 14 * dt);
      }
      if (d < 9.5) {
        this.recyclePickup(c);
        this.collectibles.splice(i, 1);
        opts.onPickup?.(c.type, c.mesh.position.clone());
      }
    }

    // relitti
    for (const w of this.wrecks) {
      w.mesh.rotation.y += w.spin * dt;
      if (w.beacon) w.beacon.material.opacity = 0.32 + Math.sin(performance.now() * 0.004) * 0.2;
      if (!w.triggered) {
        const d = w.position.distanceTo(ship.pos);
        if (d < 76) {
          w.triggered = true;
          opts.onWreck?.(w);
        } else if (d < 700) {
          const poi = this.pois.find((p) => p.wreck === w);
          if (poi) poi.discovered = true;
        }
      }
    }

    // stazione
    if (this.station) {
      this.station.rotation.y += dt * 0.04;
      this.station.rotation.z = Math.sin(performance.now() * 0.0004) * 0.14;
      const b = this.station.userData.beacon;
      if (b) b.material.opacity = 0.55 + Math.sin(performance.now() * 0.003) * 0.25;
      if (!this.checkpointFired && ship.distance >= this.length - 12) {
        this.checkpointFired = true;
        opts.onCheckpoint?.();
      }
    }

    // obiettivi scientifici
    let closest = null;
    let best = Infinity;
    for (const ast of this.sciTargets) {
      if (!ast.alive || ast.scanned) continue;
      const halo = this.asteroidPool.find((p) => p.mesh === ast.mesh)?.halo;
      if (halo) halo.material.opacity = 0.4 + Math.sin(performance.now() * 0.004) * 0.2;
      const d = ast.mesh.position.distanceTo(ship.pos);
      if (d < best && d < 70) { best = d; closest = ast; }
      if (d < 550) {
        const poi = this.pois.find((p) => p.ast === ast);
        if (poi) poi.discovered = true;
      }
    }
    this.scanTarget = closest;
    this.scanDistance = best;
  }

  completeScan(ast) {
    if (!ast || ast.scanned) return null;
    ast.scanned = true;
    ast.health = 1;
    const slot = this.asteroidPool.find((p) => p.mesh === ast.mesh);
    if (slot) slot.halo.material.color.setHex(0x55e6a5);
    this.effects.impact(ast.mesh.position.clone(), 0x55e6a5);
    const entry = SCIENCE.find((s) => s.id === ast.scanId) || null;
    const poi = this.pois.find((p) => p.ast === ast);
    if (poi) {
      poi.discovered = true;
      poi.scanned = true;
    }
    return entry;
  }

  destroyAsteroid(ast) {
    if (!ast || !ast.alive) return;
    this.effects.explosion(ast.mesh.position.clone(), Math.min(2.2, 0.6 + ast.radius / 18), ast.sci ? 0x7fe9ff : 0xffb066);
    this.recycleAsteroid(ast);
    const idx = this.obstacles.indexOf(ast);
    if (idx >= 0) this.obstacles.splice(idx, 1);
    if (ast.sci) {
      const i = this.sciTargets.indexOf(ast);
      if (i >= 0) this.sciTargets.splice(i, 1);
      // Anche il POI della mappa sparisce: non deve restare un contatto
      // scientifico fantasma dopo che il corpo è stato distrutto.
      const poi = this.pois.find((p) => p.ast === ast);
      if (poi) poi.destroyed = true;
    }
  }

  spawnFragment(pos, radius, vel) {
    const a = this.spawnAsteroid({
      x: pos.x, y: pos.y, z: pos.z, radius,
      big: false,
      damage: Math.max(6, Math.round(radius * 0.4)),
      spin: new THREE.Vector3(this.rng() * 0.9, this.rng() * 0.9, this.rng() * 0.9),
    });
    if (a) a.vel.copy(vel);
    return a;
  }

  spawnDebrisField(z, width = 260) {
    for (let i = 0; i < 5; i += 1) {
      this.spawnAsteroid({
        x: this.centerX(z) + (this.rng() - 0.5) * width,
        y: (this.rng() - 0.5) * 130,
        z: z + (this.rng() - 0.5) * 120,
        radius: 3 + this.rng() * 6,
        damage: 7,
      });
    }
  }

  nearestInCone(origin, range, minDot = 0.9) {
    let best = null;
    let bestScore = Infinity;
    const dir = new THREE.Vector3(0, 0, -1);
    for (const a of this.obstacles) {
      if (!a.alive) continue;
      const to = a.mesh.position.clone().sub(origin);
      const dist = to.length();
      if (dist > range) continue;
      const dot = to.normalize().dot(dir);
      if (dot < minDot) continue;
      const score = dist * (1.2 - dot);
      if (score < bestScore) { bestScore = score; best = a; }
    }
    return best;
  }
}
