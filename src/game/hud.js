/* =========================================================
   HUD — interfaccia di bordo, radar, comunicazioni
   ========================================================= */
export class HUD {
  constructor(audio) {
    this.audio = audio;
    this.el = {};
    const ids = [
      'hud', 'hud-zone', 'hud-objective', 'hud-progress-fill', 'hud-progress-pct',
      'hud-cp-next', 'hud-cp-dist', 'radar', 'hud-radar-range',
      'bar-shield', 'bar-hull', 'bar-energy', 'bar-boost',
      'val-shield', 'val-hull', 'val-energy', 'val-nuke',
      'hud-speed', 'throttle-fill', 'speed-state',
      'res-crystals', 'res-materials', 'res-data', 'res-samples',
      'hud-nickname', 'reticle', 'reticle-label', 'scan-prompt', 'comms',
      'comms-from', 'comms-text', 'toasts', 'warnings', 'hud-hint',
      'boss-banner', 'boss-title', 'cockpit-frame',
      'cpf-zone', 'cpf-speed', 'cpf-target', 'cpf-shield', 'cpf-hull', 'cpf-energy',
      'cpf-alert', 'vignette', 'touch',
    ];
    ids.forEach((id) => { this.el[id] = document.getElementById(id); });
    this.radarCtx = this.el.radar?.getContext('2d') || null;
    this.radarAngle = 0;
    this.cache = {};
    this.commsQueue = [];
    this.commsTimer = 0;
    this.commsActive = false;
    this.hintTimer = 0;
    this.bossTimer = 0;
    this.toastTimers = [];
    this.cockpit = false;
    this.warnText = null;
    this.scanVisible = false;
  }

  show() {
    this.el.hud?.classList.remove('hidden');
    if (document.body.classList.contains('touch-device')) {
      this.el.touch?.classList.remove('hidden');
    }
  }

  hide() {
    this.el.hud?.classList.add('hidden');
    this.el.touch?.classList.add('hidden');
    this.el.comms?.classList.add('hidden');
    this.el['scan-prompt']?.classList.add('hidden');
    this.el.warnings.textContent = '';
    this.el['hud-hint'].textContent = '';
  }

  reset() {
    this.cache = {};
    this.hintText = null;
    this.hintTimer = 0;
    this.bossTimer = 0;
    this.commsQueue = [];
    this.commsActive = false;
    this.commsTimer = 0;
    this.el.comms?.classList.add('hidden');
    this.el.toasts.innerHTML = '';
    this.el.warnings.textContent = '';
    this.el['hud-hint'].textContent = '';
    this.el.reticle?.classList.add('hidden');
    this.el['scan-prompt']?.classList.add('hidden');
    this.el['boss-banner']?.classList.add('hidden');
    this.setCockpit(false, null);
    this.el.vignette?.classList.remove('hit', 'boost');
    this.warnText = null;
    this.scanVisible = false;
  }

  setCockpit(enabled, values) {
    this.cockpit = enabled;
    if (enabled) {
      this.el['cockpit-frame']?.classList.remove('hidden');
    } else {
      this.el['cockpit-frame']?.classList.add('hidden');
    }
    if (values) this.updateCockpit(values);
  }

  updateCockpit(v) {
    if (!this.cockpit) return;
    this.el['cpf-zone'].textContent = v.zone || '—';
    this.el['cpf-speed'].textContent = v.speed || '0';
    this.el['cpf-target'].textContent = v.target || '—';
    this.el['cpf-shield'].style.width = `${v.shield}%`;
    this.el['cpf-hull'].style.width = `${v.hull}%`;
    this.el['cpf-energy'].style.width = `${v.energy}%`;
    this.el['cpf-alert'].classList.toggle('hidden', !v.alert);
  }

  toast(text, kind = '', duration = 2.8) {
    if (!this.el.toasts) return;
    const div = document.createElement('div');
    div.className = `toast ${kind}`;
    div.textContent = text;
    this.el.toasts.appendChild(div);
    if (this.el.toasts.children.length > 4) this.el.toasts.firstChild?.remove();
    const t = setTimeout(() => {
      div.classList.add('out');
      setTimeout(() => div.remove(), 450);
    }, duration * 1000);
    this.toastTimers.push(t);
  }

  comms(speaker, text, duration = 5.2) {
    this.commsQueue.push({ speaker, text, duration });
  }

  updateComms(dt) {
    if (!this.el.comms) return;
    if (!this.commsActive) {
      if (this.commsQueue.length === 0) return;
      const next = this.commsQueue.shift();
      this.el['comms-from'].textContent = next.speaker;
      this.el['comms-text'].textContent = next.text;
      this.el.comms.classList.remove('hidden');
      this.commsActive = true;
      this.commsTimer = next.duration;
      this.audio?.sfx('comms');
    } else {
      this.commsTimer -= dt;
      if (this.commsTimer <= 0) {
        this.commsActive = false;
        this.el.comms.classList.add('hidden');
      }
    }
  }

  setWarning(text) {
    if (text === this.warnText) return;
    this.warnText = text;
    this.el.warnings.textContent = text || '';
  }

  hint(text, duration = 6) {
    if (text === this.hintText) return;
    this.hintText = text;
    this.el['hud-hint'].textContent = text || '';
    this.hintTimer = duration;
  }

  bossBanner(text, duration = 3.4) {
    this.el['boss-title'].textContent = text;
    this.el['boss-banner'].classList.remove('hidden');
    this.bossTimer = duration;
  }

  damageFlash() {
    this.el.vignette?.classList.add('hit');
    clearTimeout(this.flashT);
    this.flashT = setTimeout(() => this.el.vignette?.classList.remove('hit'), 280);
  }

  setBoostVisual(on) {
    this.el.vignette?.classList.toggle('boost', !!on);
  }

  setTargetScreen(visible, x, y, label, isNuke) {
    const r = this.el.reticle;
    if (!r) return;
    if (!visible) { r.classList.add('hidden'); return; }
    r.classList.remove('hidden');
    r.classList.toggle('nuke', !!isNuke);
    r.style.left = `${x}px`;
    r.style.top = `${y}px`;
    this.el['reticle-label'].textContent = label;
  }

  setScan(visible, progress = 0) {
    const p = this.el['scan-prompt'];
    if (!p) return;
    p.classList.toggle('hidden', !visible);
    if (visible) {
      const b = p.querySelector('.scan-text span');
      if (b) b.innerHTML = `RALLENTA E TIENI PREMUTO <em>E</em> · ${Math.round(progress * 100)}%`;
      const ring = p.querySelector('.scan-ring');
      if (ring) ring.style.borderColor = progress > 0 ? `rgba(95,231,255,${0.4 + progress * 0.6})` : '';
    }
    this.scanVisible = visible;
  }

  update(dt, session) {
    const e = this.el;
    const ship = session.ship;
    const st = session.state;

    this.updateComms(dt);
    if (this.hintTimer > 0) {
      this.hintTimer -= dt;
      if (this.hintTimer <= 0) { this.el['hud-hint'].textContent = ''; this.hintText = null; }
    }
    if (this.bossTimer > 0) {
      this.bossTimer -= dt;
      if (this.bossTimer <= 0) this.el['boss-banner'].classList.add('hidden');
    }

    e['hud-zone'].textContent = session.zone.name;
    e['hud-objective'].textContent = session.objective;
    const mp = Math.round(session.missionProgress * 100);
    if (mp !== this.cache.mp) {
      e['hud-progress-fill'].style.width = `${mp}%`;
      e['hud-progress-pct'].textContent = `${mp}%`;
      this.cache.mp = mp;
    }
    e['hud-cp-next'].textContent = session.nextCheckpointName;
    const cpKm = Math.max(0, (session.zone.length - ship.distance) / 100);
    e['hud-cp-dist'].textContent = `${cpKm.toFixed(1)} KM`;

    const shieldPct = Math.max(0, Math.round((ship.shield / ship.shieldMax) * 100));
    const hullPct = Math.max(0, Math.round(ship.hull));
    const energyPct = Math.min(100, Math.round((ship.energy / st.energyMax()) * 100));
    e['bar-shield'].style.width = `${shieldPct}%`;
    e['bar-hull'].style.width = `${hullPct}%`;
    e['bar-energy'].style.width = `${energyPct}%`;
    e['bar-boost'].style.width = `${Math.max(0, ship.boostCharge)}%`;
    if (this.cache.shield !== shieldPct) { e['val-shield'].textContent = shieldPct; this.cache.shield = shieldPct; }
    if (this.cache.hull !== hullPct) { e['val-hull'].textContent = hullPct; this.cache.hull = hullPct; }
    if (this.cache.energy !== energyPct) { e['val-energy'].textContent = energyPct; this.cache.energy = energyPct; }
    const nukes = Math.max(0, ship.nukes);
    if (this.cache.nukes !== nukes) { e['val-nuke'].textContent = nukes; this.cache.nukes = nukes; }

    e['hud-speed'].textContent = ship.speedDisplay;
    e['throttle-fill'].style.width = `${Math.min(100, (ship.speed / (st.maxSpeed() * st.boostPower())) * 100)}%`;
    e['speed-state'].textContent = ship.boosting ? 'IMPULSO' : ship.speed > st.cruiseSpeed() * 1.15 ? 'ACCELERAZIONE' : ship.speed < st.cruiseSpeed() * 0.8 ? 'DECELERAZIONE' : 'CROCIERA';

    e['res-crystals'].textContent = st.data.resources.crystals;
    e['res-materials'].textContent = st.data.resources.materials;
    e['res-data'].textContent = st.data.resources.data;
    e['res-samples'].textContent = st.data.resources.samples;
    e['hud-nickname'].textContent = st.nickname;

    // reticolo di puntamento
    const target = session.weapons.lockTarget;
    if (target) {
      const v = target.mesh.position.clone().project(session.engine.camera);
      const onScreen = v.z < 1 && Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15;
      const w = window.innerWidth; const h = window.innerHeight;
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      const label = target.type === 'drone' ? 'UNITÀ OSTILE' : target.big ? 'ASTEROIDE MAGGIORE' : 'BERSAGLIO';
      this.setTargetScreen(onScreen, x, y, label, target.big);
    } else {
      this.setTargetScreen(false);
    }

    // prompt scansione
    if (session.scanTarget && !session.scanTarget.scanned) {
      this.setScan(true, session.scanProgress);
    } else {
      this.setScan(false);
    }

    // radar
    this.drawRadar(session, dt);

    // avvisi
    let warn = null;
    if (session.hazards.warning) warn = session.hazards.warning.text;
    else if (session.hazards.salvageHud) {
      warn = `RECUPERO: ${Math.ceil(session.hazards.salvageHud.time)}s`;
    } else if (session.hazards.inAnomaly) warn = 'CAMPO GRAVITAZIONALE INSTABILE';
    else if (ship.hull < 30 && ship.alive) warn = 'INTEGRITÀ STRUTTURALE CRITICA';
    else if (session.stormActive) warn = 'TEMPESTA DI DETRITI';
    this.setWarning(warn);
    this.setBoostVisual(ship.boosting);

    if (this.cockpit) {
      this.updateCockpit({
        zone: session.zone.name,
        speed: ship.speedDisplay,
        target: target ? (target.type === 'drone' ? 'OSTILE' : target.big ? 'GRANDE' : 'ROCCIA') : '—',
        shield: shieldPct,
        hull: hullPct,
        energy: energyPct,
        alert: session.nearestDistance < 55,
      });
    }
  }

  drawRadar(session, dt) {
    const ctx = this.radarCtx;
    if (!ctx) return;
    const S = 180;
    const cx = S / 2; const cy = S / 2; const R = S / 2 - 8;
    this.radarAngle += dt * 1.3;
    ctx.clearRect(0, 0, S, S);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = 'rgba(4, 16, 28, 0.55)';
    ctx.fillRect(0, 0, S, S);

    ctx.strokeStyle = 'rgba(95, 231, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, (R / 3) * i, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
    ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
    ctx.stroke();

    // sweep
    const grad = ctx.createConicGradient
      ? ctx.createConicGradient(this.radarAngle, cx, cy)
      : null;
    if (grad) {
      grad.addColorStop(0, 'rgba(95,231,255,0.22)');
      grad.addColorStop(0.12, 'rgba(95,231,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
    }

    const range = session.state.radarRange();
    const k = R / range;
    const ship = session.ship;

    const plot = (x, y, color, size, ring) => {
      let px = cx + (x - ship.pos.x) * k;
      let py = cy + (y - ship.pos.z) * k;
      const d = Math.hypot(px - cx, py - cy);
      if (d > R) {
        if (!ring) return;
        px = cx + ((px - cx) / d) * R;
        py = cy + ((py - cy) / d) * R;
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fill();
    };

    session.hazards.anomalies.forEach((a) => {
      const px = cx + (a.pos.x - ship.pos.x) * k;
      const py = cy + (a.pos.z - ship.pos.z) * k;
      ctx.strokeStyle = 'rgba(178,124,255,0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(px, py, Math.max(5, a.radius * k), 0, Math.PI * 2);
      ctx.stroke();
    });

    session.world.obstacles.forEach((a) => {
      if (!a.alive) return;
      const dist = a.mesh.position.distanceTo(ship.pos);
      if (dist > range) {
        plot(a.mesh.position.x, a.mesh.position.z, 'rgba(255,154,60,0.28)', 1.2, true);
        return;
      }
      if (a.type === 'drone') plot(a.mesh.position.x, a.mesh.position.z, '#ff4d5e', 4, true);
      else if (a.sci) plot(a.mesh.position.x, a.mesh.position.z, '#55e6a5', 3.2, true);
      else if (a.big) plot(a.mesh.position.x, a.mesh.position.z, '#ff9a3c', 2.6, true);
      else plot(a.mesh.position.x, a.mesh.position.z, 'rgba(215,236,255,0.85)', 1.4, true);
    });

    session.world.collectibles.forEach((c) => {
      if (c.mesh.position.distanceTo(ship.pos) > range) return;
      ctx.fillStyle = 'rgba(95,231,255,0.9)';
      ctx.fillRect(cx + (c.mesh.position.x - ship.pos.x) * k - 1, cy + (c.mesh.position.z - ship.pos.z) * k - 1, 2, 2);
    });

    if (session.world.station) {
      const s = session.world.station.position;
      if (s.distanceTo(ship.pos) < range * 1.8) {
        const px = cx + (s.x - ship.pos.x) * k;
        const py = cy + (s.z - ship.pos.z) * k;
        ctx.strokeStyle = '#5fe7ff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // nave
    ctx.fillStyle = '#5fe7ff';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 6);
    ctx.lineTo(cx - 5, cy + 5);
    ctx.lineTo(cx + 5, cy + 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(95, 231, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    const rangeEl = this.el['hud-radar-range'];
    const label = `${(range / 100).toFixed(1)} KM`;
    if (this.cache.radar !== label) { rangeEl.textContent = label; this.cache.radar = label; }
  }
}
