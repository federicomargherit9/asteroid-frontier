/* =========================================================
   EFFECTS — particelle, esplosioni, onde d'urto (pooling)
   ========================================================= */
import * as THREE from 'three';

const MAX_PARTICLES = 720;

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.cursor = 0;
    this.positions = new Float32Array(MAX_PARTICLES * 3);
    this.colors = new Float32Array(MAX_PARTICLES * 3);
    this.sizes = new Float32Array(MAX_PARTICLES);
    this.vel = Array.from({ length: MAX_PARTICLES }, () => new THREE.Vector3());
    this.life = new Float32Array(MAX_PARTICLES);
    this.maxLife = new Float32Array(MAX_PARTICLES);
    this.baseColor = Array.from({ length: MAX_PARTICLES }, () => new THREE.Color());

    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      this.positions[i * 3 + 1] = -99999;
      this.sizes[i] = 0;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        varying vec3 vColor;
        void main() {
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (260.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(vColor, a);
        }
      `,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);

    this.rings = [];
    const ringGeo = new THREE.SphereGeometry(1, 18, 12);
    for (let i = 0; i < 10; i += 1) {
      const mat2 = new THREE.MeshBasicMaterial({
        color: 0xffaa66, transparent: true, opacity: 0,
        wireframe: true, depthWrite: false, blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(ringGeo, mat2);
      mesh.visible = false;
      scene.add(mesh);
      this.rings.push({ mesh, life: 0, max: 1, scale: 1 });
    }

    // Raggio di scansione scientifica: cilindro verde additivo dalla prua
    // al corpo analizzato, con un nucleo luminoso più sottile.
    this.scanBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 1.7, 1, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x55e6a5, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      }),
    );
    this.scanBeamCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.42, 1, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xd8ffe9, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      }),
    );
    this.scanBeam.visible = false;
    this.scanBeamCore.visible = false;
    this.scanBeam.frustumCulled = false;
    this.scanBeamCore.frustumCulled = false;
    scene.add(this.scanBeam, this.scanBeamCore);
    this._beamMid = new THREE.Vector3();
    this._beamDir = new THREE.Vector3();
    this._beamUp = new THREE.Vector3(0, 1, 0);
    this._beamQuat = new THREE.Quaternion();
  }

  /** Aggiorna il raggio verde di scansione (intensità 0 = spento). */
  setScanBeam(start, end, intensity = 0) {
    const active = start && end && intensity > 0.01;
    this.scanBeam.visible = !!active;
    this.scanBeamCore.visible = !!active;
    if (!active) return;
    this._beamDir.copy(end).sub(start);
    const len = this._beamDir.length();
    if (len < 0.5) {
      this.scanBeam.visible = false;
      this.scanBeamCore.visible = false;
      return;
    }
    this._beamDir.normalize();
    this._beamMid.copy(start).add(end).multiplyScalar(0.5);
    this._beamQuat.setFromUnitVectors(this._beamUp, this._beamDir);
    const pulse = 0.9 + Math.sin(performance.now() * 0.02) * 0.1;
    for (const mesh of [this.scanBeam, this.scanBeamCore]) {
      mesh.position.copy(this._beamMid);
      mesh.quaternion.copy(this._beamQuat);
      mesh.scale.set(pulse, len, pulse);
    }
    this.scanBeam.material.opacity = 0.16 + intensity * 0.24;
    this.scanBeamCore.material.opacity = 0.3 + intensity * 0.4;
  }

  spawn(pos, vel, color, size, life) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % MAX_PARTICLES;
    this.positions[i * 3] = pos.x;
    this.positions[i * 3 + 1] = pos.y;
    this.positions[i * 3 + 2] = pos.z;
    this.vel[i].copy(vel);
    this.baseColor[i].set(color);
    this.colors[i * 3] = this.baseColor[i].r;
    this.colors[i * 3 + 1] = this.baseColor[i].g;
    this.colors[i * 3 + 2] = this.baseColor[i].b;
    this.sizes[i] = size;
    this.life[i] = life;
    this.maxLife[i] = life;
  }

  explosion(pos, scale = 1, color = 0xffb066) {
    const count = Math.min(46, Math.round(20 + scale * 16));
    for (let i = 0; i < count; i += 1) {
      const dir = new THREE.Vector3(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
      ).normalize();
      const speed = (12 + Math.random() * 42) * scale;
      this.spawn(
        pos, dir.multiplyScalar(speed),
        Math.random() > 0.35 ? color : 0xffffff,
        (4 + Math.random() * 9) * scale,
        0.5 + Math.random() * 1.1,
      );
    }
    // nucleo luminoso
    for (let i = 0; i < 8; i += 1) {
      const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(8 * scale);
      this.spawn(pos, v, 0xfff4d8, (16 + Math.random() * 12) * scale, 0.25 + Math.random() * 0.3);
    }
    this.shockwave(pos, scale, color);
  }

  impact(pos, color = 0x8fe6ff) {
    for (let i = 0; i < 12; i += 1) {
      const dir = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
      this.spawn(pos, dir.multiplyScalar(14 + Math.random() * 18), color, 2.5 + Math.random() * 4, 0.25 + Math.random() * 0.3);
    }
  }

  sparks(pos, color = 0xffcc88, count = 10, spread = 20) {
    for (let i = 0; i < count; i += 1) {
      const dir = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
      this.spawn(pos, dir.multiplyScalar(spread * (0.4 + Math.random())), color, 2 + Math.random() * 3, 0.3 + Math.random() * 0.5);
    }
  }

  shockwave(pos, scale = 1, color = 0x9fe9ff) {
    const slot = this.rings.find((r) => r.life <= 0) || this.rings[0];
    slot.life = 0.9;
    slot.max = 0.9;
    slot.scale = 6 * scale;
    slot.mesh.position.copy(pos);
    slot.mesh.material.color.set(color);
    slot.mesh.visible = true;
    slot.mesh.scale.setScalar(1);
    slot.mesh.material.opacity = 0.75;
  }

  clear() {
    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      this.life[i] = 0;
      this.sizes[i] = 0;
      this.positions[i * 3 + 1] = -99999;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aSize.needsUpdate = true;
    this.rings.forEach((r) => { r.life = 0; r.mesh.visible = false; });
    this.setScanBeam(null, null, 0);
  }

  update(dt) {
    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        this.sizes[i] = 0;
        this.positions[i * 3 + 1] = -99999;
        continue;
      }
      const p = i * 3;
      this.positions[p] += this.vel[i].x * dt;
      this.positions[p + 1] += this.vel[i].y * dt;
      this.positions[p + 2] += this.vel[i].z * dt;
      this.vel[i].multiplyScalar(1 - Math.min(0.95, dt * 1.6));
      const t = this.life[i] / this.maxLife[i];
      this.colors[p] = this.baseColor[i].r * t;
      this.colors[p + 1] = this.baseColor[i].g * t;
      this.colors[p + 2] = this.baseColor[i].b * t;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aColor.needsUpdate = true;
    this.points.geometry.attributes.aSize.needsUpdate = true;

    this.rings.forEach((r) => {
      if (r.life <= 0) return;
      r.life -= dt;
      const t = 1 - Math.max(0, r.life) / r.max;
      r.mesh.scale.setScalar(1 + t * r.scale);
      r.mesh.material.opacity = (1 - t) * 0.6;
      if (r.life <= 0) r.mesh.visible = false;
    });
  }
}
