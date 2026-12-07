/* =========================================================
   HUD — interfaccia di bordo, radar, comunicazioni
   ========================================================= */
import { keyLabel } from '../core/bindings.js';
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
      'cpf-alert', 'vignette', 'touch', 'touch-context',
      'damage-state', 'sensor-panel', 'sensor-text', 'sensor-phase',
      'anomaly-panel', 'anomaly-bar', 'anomaly-val', 'anomaly-state', 'anomaly-cost',
      'tutorial-guide', 'tutorial-key', 'tutorial-text', 'tutorial-keys', 'scan-fill',
      'scan-title', 'scan-hint', 'scan-phase', 'scan-pct',
      'target-panel', 'tp-kind', 'tp-name', 'tp-dist', 'tp-hint', 'tp-range', 'tp-eta',
      'tp-orbit', 'tp-orbit-label', 'tp-orbit-state', 'tp-orbit-name', 'tp-orbit-action',
      'repair-panel', 'rp-fill', 'rp-pct', 'rp-state', 'rp-reason', 'rp-cost', 'rp-have', 'rp-time', 'energy-lock',
      'rp-title', 'rp-e',
      'scan-analysis', 'sa-kind', 'sa-title', 'sa-pct', 'sa-findings', 'sa-meaning', 'sa-state',
      'maneuver-overlay', 'maneuver-sub', 'boost-state', 'touch-context-key',
    ];
    ids.forEach((id) => { this.el[id] = document.getElementById(id); });
    this.radarCtx = this.el.radar?.getContext('2d') || null;
    this.profile = { dom: 0, radar: 0 };
    this.el.radar?.addEventListener('pointerdown', (ev) => {
      const session = this.lastSession;
      if (!session) return;
      const r = this.el.radar.getBoundingClientRect();
      const px = ((ev.clientX - r.left) / r.width) * 180;
      const py = ((ev.clientY - r.top) / r.height) * 180;
      const nx = (px / 180 - 0.5) * 2;
      const ny = (py / 180 - 0.5) * 2;
      // Il radar disegna i contatti fuori portata sul bordo: il confronto
      // avviene in pixel, così anche quei punti restano selezionabili.
      const range = session.state.radarRange();
      const k = 82 / range;
      const ship = session.ship;
      let best = null;
      // Il radar è disegnato a 180 unità ma sullo schermo può essere molto
      // più piccolo: la tolleranza va espressa in pixel CSS, non in unità
      // del canvas, altrimenti su touch i contatti al bordo sono intoccabili.
      const cssScale = 180 / Math.max(1, r.width);
      const touch = ev.pointerType === 'touch' || ev.pointerType === 'pen';
      let bestD = (touch ? 30 : 24) * cssScale;
      for (const t of session.radarTargets()) {
        let dx = (t.mesh.position.x - ship.pos.x) * k;
        let dy = (t.mesh.position.z - ship.pos.z) * k;
        const d = Math.hypot(dx, dy);
        if (d > 82) { dx = (dx / d) * 82; dy = (dy / d) * 82; }
        const dist = Math.hypot(90 + dx - px, 90 + dy - py);
        if (dist < bestD) { bestD = dist; best = t; }
      }
      if (best) session.setSelected(best, true);
      else session.selectRadarAt(nx, ny);
    });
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
    this.danger = false;
    this.commsActiveItem = null;
    this.commsGap = 0;
    this.tutorialKey = null;
  }

  show() {
    this.el.hud?.classList.remove('hidden');
    if (document.body.classList.contains('touch-device')) {
      this.el.touch?.classList.remove('hidden');
    }
    if (this.commsActive && this.commsActiveItem) {
      this.el.comms?.classList.remove('hidden');
    }
  }

  hide() {
    this.el.hud?.classList.add('hidden');
    this.el.touch?.classList.add('hidden');
    this.el.comms?.classList.add('hidden');
    this.el['scan-prompt']?.classList.add('hidden');
    this.el['scan-analysis']?.classList.add('hidden');
    this.el.warnings.textContent = '';
    this.el['hud-hint'].textContent = '';
    this.hideManeuver();
  }

  showManeuver(title, subtitle = '') {
    const el = this.el['maneuver-overlay'];
    if (!el) return;
    const heading = el.querySelector('.maneuver-title');
    if (heading) heading.textContent = title || 'MANOVRA DI RECUPERO';
    if (this.el['maneuver-sub']) this.el['maneuver-sub'].textContent = subtitle;
    el.classList.add('show');
  }

  hideManeuver() {
    this.el['maneuver-overlay']?.classList.remove('show');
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
    this.el['scan-analysis']?.classList.add('hidden');
    this.el['boss-banner']?.classList.add('hidden');
    this.hideManeuver();
    this._scanAnalysisSig = null;
    this.setCockpit(false, null);
    this.el.vignette?.classList.remove('hit', 'boost', 'damage-light', 'damage-medium', 'damage-heavy');
    this.el.hud?.classList.remove('critical', 'damage-light', 'damage-medium', 'damage-heavy');
    this.setSensorContact(null);
    this.setAnomaly(0, false);
    this.setTutorialAction([], null);
    this.warnText = null;
    this.scanVisible = false;
    this.danger = false;
    this.commsActiveItem = null;
    this.commsGap = 0;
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

  /**
   * Le comunicazioni sono sempre serializzate: una voce importante non viene
   * mai interrotta. Le urgenti superano in coda quelle non urgenti.
   */
  comms(speaker, text, duration = 5.2, priority = 0) {
    const clean = String(text || '').trim();
    if (!clean) return;
    if (this.commsActiveItem && this.commsActiveItem.text === clean) return;
    if (this.commsQueue.some((q) => q.text === clean)) return;
    const entry = {
      speaker,
      text: clean,
      duration: Math.max(duration, Math.min(12, clean.length * 0.052)),
      priority,
    };
    const idx = this.commsQueue.findIndex((q) => q.priority < priority);
    if (idx >= 0) this.commsQueue.splice(idx, 0, entry);
    else this.commsQueue.push(entry);
  }

  setDanger(danger) {
    this.danger = !!danger;
  }

  updateComms(dt) {
    if (!this.el.comms) return;
    if (this.commsGap > 0) this.commsGap = Math.max(0, this.commsGap - dt);
    if (!this.commsActive) {
      if (this.commsQueue.length === 0 || this.commsGap > 0) return;
      let index = 0;
      if (this.danger) {
        index = this.commsQueue.findIndex((q) => q.priority >= 1);
        if (index < 0) return;
      }
      const next = this.commsQueue.splice(index, 1)[0];
      this.commsActiveItem = next;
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
        this.commsActiveItem = null;
        this.el.comms.classList.add('hidden');
        this.commsGap = 0.35;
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

  damageFlash(tier = 'light') {
    const v = this.el.vignette;
    if (!v) return;
    v.classList.remove('damage-light', 'damage-medium', 'damage-heavy');
    v.classList.add('hit', `damage-${tier}`);
    clearTimeout(this.flashT);
    this.flashT = setTimeout(() => v.classList.remove('hit', 'damage-light', 'damage-medium', 'damage-heavy'), tier === 'heavy' ? 520 : 320);
  }

  setDamageState(tier, hull = 100) {
    const hud = this.el.hud;
    if (!hud) return;
    hud.classList.toggle('critical', hull < 30);
    hud.classList.toggle('damage-medium', hull < 65 && hull >= 30);
    hud.classList.toggle('damage-heavy', hull < 30);
    const labels = {
      light: 'IMPATTO LIEVE · SCAFO STABILE',
      medium: 'IMPATTO MEDIO · VERIFICARE INTEGRITÀ',
      heavy: 'IMPATTO GRAVE · DANNI STRUTTURALI',
    };
    if (this.el['damage-state']) {
      this.el['damage-state'].textContent = tier ? labels[tier] : (hull < 30 ? 'INTEGRITÀ CRITICA' : '');
      this.el['damage-state'].classList.toggle('hidden', !tier && hull >= 30);
    }
  }

  setSensorContact(contact) {
    this.sensorContact = contact;
    const panel = this.el['sensor-panel'];
    if (!panel) return;
    if (!contact || !contact.identified) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    const phase = contact.phase === 'pursuit' ? 'INSEGUIMENTO' : contact.phase === 'evade' ? 'FUGA' : 'OSSERVAZIONE';
    this.el['sensor-text'].textContent = `DRONE · ${(contact.distance / 100).toFixed(1)} KM`;
    this.el['sensor-phase'].textContent = phase;
    panel.classList.toggle('danger', contact.phase === 'pursuit');
  }

  setAnomaly(intensity, stabilizing = false, costKey = 'Q') {
    const panel = this.el['anomaly-panel'];
    if (!panel) return;
    const active = intensity > 0.02;
    panel.classList.toggle('hidden', !active);
    if (!active) return;
    panel.classList.toggle('stabilized', stabilizing);
    this.el['anomaly-bar'].style.width = `${Math.round(intensity * 100)}%`;
    this.el['anomaly-val'].textContent = `${Math.round(intensity * 100)}%`;
    this.el['anomaly-state'].textContent = stabilizing
      ? 'STABILIZZATORE ATTIVO'
      : `CAMPO INSTABILE · ${costKey} PER STABILIZZARE`;
    if (this.el['anomaly-cost']) {
      this.el['anomaly-cost'].textContent = `${costKey} · -18 ENERGIA/s${stabilizing ? ' · IN USO' : ''}`;
    }
  }

  setTutorialAction(codes, text) {
    this.tutorialKey = codes && codes.length ? codes[0] : null;
    const guide = this.el['tutorial-guide'];
    const key = this.el['tutorial-key'];
    const label = this.el['tutorial-text'];
    const board = this.el['tutorial-keys'];
    guide?.classList.toggle('hidden', !text);
    if (key) {
      key.classList.toggle('hidden', !text);
      key.textContent = codes && codes.length ? keyLabel(codes[0]) : '—';
    }
    if (label) label.textContent = text || '';
    if (board) {
      board.classList.toggle('hidden', !text);
      board.querySelectorAll('kbd').forEach((k) => {
        k.classList.toggle('lit', !!text && (codes || []).includes(k.dataset.tutCode));
      });
    }
  }

  setBoostVisual(on) {
    this.el.vignette?.classList.toggle('boost', !!on);
  }

  formatEta(seconds) {
    if (seconds == null || !Number.isFinite(seconds)) return 'ETA —';
    const total = Math.max(0, Math.round(seconds));
    if (total < 1) return 'ETA 0 s';
    if (total < 60) return `ETA ${total} s`;
    return `ETA ${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  }

  updateTargetPanel(session) {
    const info = session.targetInfo?.();
    const orbit = session.ship.approachTarget;
    const scanTarget = session.scanTarget;
    const panel = this.el['target-panel'];
    if (!panel) return;
    if (!info && !orbit && !scanTarget) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    panel.classList.toggle('locked', !!info);
    if (info) {
      if (this.el['tp-kind']) this.el['tp-kind'].textContent = info.kind;
      if (this.el['tp-name']) this.el['tp-name'].textContent = info.name;
      if (this.el['tp-dist']) {
        this.el['tp-dist'].textContent = info.distance < 1000
          ? `${Math.round(info.distance)} U`
          : `${(info.distance / 100).toFixed(1)} KM`;
      }
      if (this.el['tp-hint']) this.el['tp-hint'].textContent = info.action;
      if (this.el['tp-range']) {
        this.el['tp-range'].textContent = info.orbiting
          ? 'IN ORBITA'
          : info.atEdge
            ? 'BORDO RADAR · FUORI PORTATA'
            : info.nearEdge ? 'AL BORDO PORTATA' : 'ENTRO PORTATA';
      }
      if (this.el['tp-eta']) this.el['tp-eta'].textContent = info.orbiting ? 'ETA 0 s' : this.formatEta(info.eta);
    } else {
      if (this.el['tp-kind']) this.el['tp-kind'].textContent = 'NESSUN CONTATTO';
      if (this.el['tp-name']) this.el['tp-name'].textContent = orbit ? 'Orbita attiva' : '—';
      if (this.el['tp-dist']) this.el['tp-dist'].textContent = '—';
      if (this.el['tp-range']) this.el['tp-range'].textContent = '—';
      if (this.el['tp-eta']) this.el['tp-eta'].textContent = '—';
      if (this.el['tp-hint']) this.el['tp-hint'].textContent = `${session.key('target')} · AGGANCIA`;
    }

    const orbitBox = this.el['tp-orbit'];
    if (orbitBox) {
      const body = orbit || scanTarget;
      orbitBox.classList.toggle('hidden', !body);
      if (body) {
        const label = session.targetLabel(body);
        const orbiting = !!orbit && session.ship.orbiting;
        const isOrbitBody = !!orbit && body === orbit;
        if (this.el['tp-orbit-label']) this.el['tp-orbit-label'].textContent = isOrbitBody ? 'CORPO ORBITATO' : 'PROSSIMO E';
        if (this.el['tp-orbit-state']) {
          this.el['tp-orbit-state'].textContent = isOrbitBody
            ? (orbiting ? 'ORBITA STABILE' : 'AVVICINAMENTO')
            : session.scanPrompt ? 'A PORTATA' : 'FUORI PORTATA · R';
        }
        if (this.el['tp-orbit-name']) this.el['tp-orbit-name'].textContent = label.name;
        if (this.el['tp-orbit-action']) {
          const scanKey = session.key('scan');
          const approachKey = session.key('approach');
          if (isOrbitBody && body.sci && !body.scanned) {
            this.el['tp-orbit-action'].textContent = session.scanLatched
              ? `${scanKey} · ANNULLA`
              : `${scanKey} → ${session.scanProgress > 0.005 ? `RIPRENDI ${Math.round(session.scanProgress * 100)}%` : 'SCANSIONA'}`;
          } else if (isOrbitBody && body.sci && body.scanned) {
            this.el['tp-orbit-action'].textContent = `${approachKey} · ESCI · ${scanKey} —`;
          } else if (isOrbitBody) {
            this.el['tp-orbit-action'].textContent = `${approachKey} · ESCI · ${scanKey} —`;
          } else {
            this.el['tp-orbit-action'].textContent = `${approachKey} → AVVICINA · ${scanKey} DOPO`;
          }
        }
      }
    }
  }

  updateRepairPanel(session, hullPct) {
    const panel = this.el['repair-panel'];
    if (!panel) return;
    const preview = session.repairPreview();
    const active = session.repairActive;
    // Durante una scansione il pannello sinistro è occupato dall'analisi:
    // la riparazione non è disponibile e non deve sovrapporsi.
    const scanBusy = !active && (!!session.scanReport || session.ship.scanning);
    const overlay = document.body.classList.contains('touch-device')
      && window.matchMedia?.('(max-width: 700px) and (orientation: portrait)').matches;
    const show = (active || (preview.hullOk && (!overlay || session.repairPreviewOpen))) && !scanBusy;
    panel.classList.toggle('hidden', !show);
    panel.classList.toggle('blocked', !active && !preview.canStart);
    panel.classList.toggle('active', active);
    if (!show) return;

    const pct = active
      ? Math.round((1 - session.repairTime / Math.max(0.1, session.repairDuration)) * 100)
      : hullPct;
    if (this.el['rp-pct']) this.el['rp-pct'].textContent = active ? `${pct}%` : `SCAFO ${pct}%`;
    if (this.el['rp-title']) this.el['rp-title'].textContent = `RIPARAZIONE SCAFO · ${session.key('repair')}`;
    if (this.el['rp-fill']) this.el['rp-fill'].style.width = `${active ? pct : 0}%`;
    if (this.el['rp-cost']) this.el['rp-cost'].textContent = `${preview.cost.crystals}◈ · ${preview.cost.materials}▰ · A CONCLUSIONE`;
    if (this.el['rp-have']) this.el['rp-have'].textContent = `${preview.resources.crystals}◈ · ${preview.resources.materials}▰`;
    if (this.el['rp-e']) {
      const body = session.ship.approachTarget || session.scanTarget;
      this.el['rp-e'].textContent = body
        ? `${session.key('scan')} → ${session.targetLabel(body).name}`
        : `${session.key('scan')} → NESSUN CORPO`;
    }
    if (this.el['rp-time']) {
      const rate = active ? Math.round(session.repairRate * 100) : 100;
      this.el['rp-time'].textContent = `${preview.duration.toFixed(1).replace('.', ',')} s · ENERGIA ${preview.energyPct}%${active ? ` · RITMO ${rate}%` : ''}`;
    }
    if (this.el['rp-reason']) {
      const outcome = session.repairOutcome;
      const last = !active && outcome && performance.now() - outcome.at < 9000
        ? ` · ULTIMO: ${outcome.full ? 'PIENO' : 'PARZIALE'} ${outcome.cost.crystals}◈·${outcome.cost.materials}▰`
        : '';
      this.el['rp-reason'].textContent = (active
        ? (preview.safety.safe
          ? `FINESTRA SICURA · ${preview.energyPct >= 90 ? 'ENERGIA ≥ 90% = TEMPO PIENO' : `ENERGIA ${preview.energyPct}% · RITMO ${Math.round(session.repairRate * 100)}%`}`
          : `RISCHIO · ${preview.safety.reason}`)
        : (preview.reason || preview.safety.reason)) + last;
    }
    if (this.el['rp-state']) {
      if (active) this.el['rp-state'].textContent = `${session.key('repair')} · ANNULLA · COSTO PARZIALE ${preview.partial.crystals}◈·${preview.partial.materials}▰`;
      else if (preview.canStart) this.el['rp-state'].textContent = `${session.key('repair')} · RIPARA · PAGO A CONCLUSIONE`;
      else this.el['rp-state'].textContent = `BLOCCATA · ${preview.reason}`;
    }
  }

  /**
   * Un solo tasto contestuale sul touch: segue il ciclo operativo del corpo
   * agganciato (avvicina → scansiona/annulla → esci), altrimenti aggancia.
   * La riparazione vive nel suo pannello e nel foglio ALTRI.
   */
  updateTouchContext(session) {
    const btn = this.el['touch-context'];
    if (!btn) return;
    const ship = session.ship;
    let context = 'target';
    let label = 'TARGET';
    let title = 'Aggancia il prossimo contatto (T)';
    let action = 'target';
    if (session.repairActive) {
      context = 'repair-cancel';
      label = 'ANNULLA';
      action = 'repair';
      title = `Annulla riparazione (${session.key('repair')}) · costo parziale`;
    } else if (ship.orbiting) {
      const orbit = ship.approachTarget;
      if (orbit?.sci && !orbit.scanned) {
        context = 'scan';
        action = 'scan';
        if (session.scanLatched) {
          label = 'ANNULLA';
          title = `Annulla la scansione (${session.key('scan')}) · l'orbita resta stabile`;
        } else if (session.scanProgress > 0.005) {
          label = 'RIPRENDI';
          title = `Riprendi dal ${Math.round(session.scanProgress * 100)}% (${session.key('scan')})`;
        } else {
          label = 'SCANSIONA';
          title = `Avvia la scansione (${session.key('scan')}) · l'orbita resta stabile`;
        }
      } else {
        context = 'exit';
        action = 'approach';
        label = 'ESCI';
        title = `Esci dall'orbita (${session.key('approach')})`;
      }
    } else if (session.approachActive || ship.approachTarget) {
      context = 'approach-cancel';
      action = 'approach';
      label = 'ANNULLA';
      title = `Annulla l'avvicinamento (${session.key('approach')})`;
    } else {
      const info = session.targetInfo?.();
      const bolide = session.selectedTarget?.type === 'bolide';
      if (info && !bolide) {
        context = 'approach';
        action = 'approach';
        label = 'AVVICINA';
        title = info.action || `Avvicina e orbita (${session.key('approach')})`;
      } else {
        context = 'target';
        action = 'target';
        title = `Aggancia il prossimo contatto (${session.key('target')})`;
      }
    }
    if (btn.dataset.context !== context) btn.dataset.context = context;
    if (btn.dataset.primary !== action) btn.dataset.primary = action;
    const span = btn.querySelector('span');
    if (span && span.textContent !== label) span.textContent = label;
    const key = this.el['touch-context-key'];
    const keyText = session.key(action);
    if (key && key.textContent !== keyText) key.textContent = keyText;
    if (btn.title !== title) btn.title = title;
    if (btn.getAttribute('aria-label') !== title) btn.setAttribute('aria-label', title);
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

  setScan(visible, progress = 0, hint = null, title = null, phase = null) {
    const p = this.el['scan-prompt'];
    if (!p) return;
    p.classList.toggle('hidden', !visible);
    if (visible) {
      const b = this.el['scan-hint'];
      if (b) b.innerHTML = hint || `TOCCA <em>E</em> PER AVVIARE O ANNULLARE · ${Math.round(progress * 100)}%`;
      if (this.el['scan-title']) this.el['scan-title'].textContent = title || 'OGGETTO SCIENTIFICO';
      if (this.el['scan-phase']) this.el['scan-phase'].textContent = phase || '';
      if (this.el['scan-pct']) this.el['scan-pct'].textContent = `${Math.round(progress * 100)}%`;
      const ring = p.querySelector('.scan-ring');
      if (ring) ring.style.borderColor = progress > 0 ? `rgba(85,230,165,${0.4 + progress * 0.6})` : '';
      if (this.el['scan-fill']) this.el['scan-fill'].style.width = `${Math.round(progress * 100)}%`;
    }
    this.scanVisible = visible;
  }

  updateScanAnalysis(session) {
    const panel = this.el['scan-analysis'];
    if (!panel) return;
    const report = session.scanReport;
    const target = session.scanTarget;
    const live = !!target && !target.scanned && session.scanPrompt !== false;
    // Se lo scafo è danneggiato e la scansione è in pausa, lascio il pannello
    // riparazione in primo piano: la quota resta visibile nel bersaglio/orbita.
    const show = !session.repairActive
      && (!!report || (live && (session.ship.scanning
        || (session.ship.hull >= 99.5 && session.scanProgress > 0.005))));
    panel.classList.toggle('hidden', !show);
    if (!show) { this._scanAnalysisSig = null; return; }

    const title = report ? report.title : session.scanTitle;
    const kind = report ? report.kind : (session.scanKind || 'ANALISI SCIENTIFICA');
    const findings = report ? report.findings : session.scanParts.slice(0, session.scanRevealed);
    const meaning = report ? report.meaning : '';
    const progress = report ? 100 : Math.round(session.scanProgress * 100);
    const sig = `${title}|${kind}|${findings.length}|${report ? 1 : 0}|${meaning ? 1 : 0}`;
    if (sig !== this._scanAnalysisSig) {
      this._scanAnalysisSig = sig;
      this.el['sa-kind'].textContent = kind;
      this.el['sa-title'].textContent = title || 'CORPO SCIENTIFICO';
      const list = this.el['sa-findings'];
      list.innerHTML = '';
      findings.forEach((text, i) => {
        const li = document.createElement('li');
        li.textContent = text;
        li.style.animationDelay = `${i * 0.05}s`;
        list.appendChild(li);
      });
      const meaningEl = this.el['sa-meaning'];
      meaningEl.textContent = meaning || '';
      meaningEl.classList.toggle('hidden', !meaning);
    }
    const orbiting = !!(session.ship.orbiting && session.ship.approachTarget?.scanned);
    this.el['sa-pct'].textContent = `${progress}%`;
    this.el['sa-state'].textContent = report
      ? (orbiting ? 'ANALISI COMPLETA · ORBITA MANTENUTA' : 'ANALISI COMPLETA · R PER ORBITARE')
      : session.ship.scanning
        ? `RAGGIO ATTIVO · ${session.key('scan')} PER ANNULLARE · ORBITA STABILE`
        : session.ship.orbiting
          ? session.scanProgress > 0.005
            ? `IN PAUSA · ${session.key('scan')} PER RIPRENDERE DAL ${Math.round(session.scanProgress * 100)}%`
            : `ORBITA STABILE · ${session.key('scan')} PER AVVIARE`
          : `AVVICINATI E PREMI ${session.key('scan')}`;
    panel.classList.toggle('report', !!report);
  }

  update(dt, session) {
    const profileStart = performance.now();
    const e = this.el;
    const ship = session.ship;
    const st = session.state;
    this.lastSession = session;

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
    // Con il reattore a secco lo scudo è davvero offline: la barra si spegne
    // e resta tale finché l'energia non torna al 100%.
    const shieldBar = e['bar-shield']?.parentElement;
    shieldBar?.classList.toggle('offline', ship.energyLocked);
    const shieldDisplay = ship.energyLocked ? 'OFF' : shieldPct;
    if (this.cache.shield !== shieldDisplay) { e['val-shield'].textContent = shieldDisplay; this.cache.shield = shieldDisplay; }
    if (this.cache.hull !== hullPct) { e['val-hull'].textContent = hullPct; this.cache.hull = hullPct; }
    if (this.cache.energy !== energyPct) { e['val-energy'].textContent = energyPct; this.cache.energy = energyPct; }
    const nukes = Math.max(0, ship.nukes);
    if (this.cache.nukes !== nukes) { e['val-nuke'].textContent = nukes; this.cache.nukes = nukes; }

    this.updateRepairPanel(session, hullPct);
    this.el['energy-lock']?.classList.toggle('hidden', !ship.energyLocked);

    e['hud-speed'].textContent = ship.speedDisplay;
    e['throttle-fill'].style.width = `${Math.min(100, (ship.speed / (st.maxSpeed() * st.boostPower())) * 100)}%`;
    e['speed-state'].textContent = ship.scanning
      ? 'SCANSIONE SCIENTIFICA'
      : ship.orbiting
        ? 'ORBITA STABILE'
        : session.approachActive
          ? 'AVVICINAMENTO ASSISTITO'
          : ship.boosting
            ? 'IMPULSO EVASIVO'
            : ship.mode === 'repair'
              ? 'RIPARAZIONE'
              : ship.emergency
                ? 'EMERGENZA · SPINTA MASSIMA'
                : ship.energyLocked
                ? 'ENERGIA IN RICARICA'
                : ship.mode === 'maneuver'
                  ? 'MANOVRA'
                  : 'CROCIERA';
    if (e['boost-state']) {
      e['boost-state'].textContent = ship.boosting
        ? 'IMPULSO EVASIVO'
        : ship.emergency ? 'EMERGENZA · SPINTA' : 'IMPULSO PRONTO';
      e['boost-state'].dataset.state = ship.boosting ? 'boost' : ship.emergency ? 'emergency' : 'ready';
    }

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
      const label = target.type === 'drone' ? 'UNITÀ OSTILE' : target.type === 'bolide' ? 'BOLIDE · SCHIVA' : target.big ? 'ASTEROIDE MAGGIORE' : 'BERSAGLIO';
      this.setTargetScreen(onScreen, x, y, label, target.big);
    } else {
      this.setTargetScreen(false);
    }

    this.updateScanAnalysis(session);

    // prompt scansione
    if (session.scanTarget && !session.scanTarget.scanned && session.scanPrompt !== false) {
      this.setScan(true, session.scanProgress, session.scanHint, session.scanTitle, session.scanPhase);
    } else {
      this.setScan(false);
    }

    // contatto selezionato (radar o T) e corpo orbitato sono due cose
    // diverse: il pannello le mostra separatamente.
    this.updateTargetPanel(session);

    this.updateTouchContext(session);

    // danno, sensori e anomalia (il drone conta solo se esiste ancora)
    const droneContact = session.hazards.drone?.alive ? session.hazards.droneContact : null;
    this.setDamageState(ship.hitFlash > 0 ? ship.lastImpact?.tier : null, hullPct);
    this.setSensorContact(droneContact);
    this.setAnomaly(
      session.hazards.anomalyIntensity || 0,
      ship.stabilizing,
      session.input?.touchDevice ? 'STAB' : 'Q',
    );

    // radar
    this.drawRadar(session, dt);

    // avvisi
    let warn = null;
    if (session.bolideThreat?.visible) {
      const th = session.bolideThreat;
      const dir = th.direction === 'SINISTRA' ? 'SX' : th.direction === 'DESTRA' ? 'DX' : 'FRONTE';
      const alt = th.relativeAltitude >= 0 ? `+${th.relativeAltitude}` : `${th.relativeAltitude}`;
      const swarm = th.swarm ? `SCIAME ${th.count} · ` : '';
      warn = `${swarm}BOLIDE T ${th.eta.toFixed(1)}s · DIR ${dir} · Q ${alt} · VARCO ${th.gap}`;
    } else if (session.activeHazards?.length > 1) {
      warn = `${session.activeHazards.map((h) => h.label).join(' · ')} · EFFETTI CONCORRENTI`;
    } else if (session.hazards.warning) warn = session.hazards.warning.text;
    else if (session.hazards.salvageHud) {
      warn = `RECUPERO: ${Math.ceil(session.hazards.salvageHud.time)}s`;
    } else if (session.hazards.inAnomaly) {
      const stopKey = session.input?.touchDevice ? 'STAB' : 'Q';
      const pct = Math.round((session.hazards.anomalyIntensity || 0) * 100);
      warn = session.input?.touchDevice
        ? `ANOMALIA ${pct}% · ${stopKey} -18 ENERGIA/s${ship.stabilizing ? ' · ATTIVO' : ''}`
        : ship.stabilizing
          ? `ANOMALIA ${pct}% · STABILIZZATORE ATTIVO · -18 ENERGIA/s`
          : `ANOMALIA ${pct}% · ${stopKey} PER STABILIZZARE · -18 ENERGIA/s`;
    } else if (droneContact?.identified && droneContact.phase === 'pursuit' && droneContact.distance < 160) {
      warn = 'DRONE IN INSEGUIMENTO · MANOVRA EVASIVA';
    } else if (session.bolideNear) {
      const d = Math.round(session.bolideNear.mesh.position.distanceTo(ship.pos));
      warn = `BOLIDE · ${d} U · TRAIETTORIA INSTABILE`;
    } else if (ship.hull < 30 && ship.alive) warn = 'INTEGRITÀ STRUTTURALE CRITICA';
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
    this.profile.dom = Math.max(0, performance.now() - profileStart - (this.profile.radar || 0));
  }

  drawRadar(session, dt) {
    const profileStart = performance.now();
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

    // interferenza gravitazionale
    const interference = session.hazards.anomalyIntensity || 0;
    if (interference > 0.03) {
      ctx.save();
      ctx.globalAlpha = 0.25 + interference * 0.4;
      ctx.strokeStyle = 'rgba(178,124,255,0.7)';
      for (let i = 0; i < 7; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const r0 = R * (0.15 + Math.random() * 0.7);
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, 2 + Math.random() * 10, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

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

    const selected = session.selectedTarget;
    session.world.obstacles.forEach((a) => {
      if (!a.alive) return;
      // Un drone distrutto non deve restare sul radar come contatto fantasma.
      if (a.type === 'drone' && a !== session.hazards.drone) return;
      const dist = a.mesh.position.distanceTo(ship.pos);
      // Mostro solo contatti realmente presenti in portata (più l'eventuale
      // bersaglio selezionato sul bordo): niente allarmi per corpi lontani.
      if (dist > range && selected !== a) return;
      if (a.type === 'drone') plot(a.mesh.position.x, a.mesh.position.z, '#ff4d5e', 4, true);
      else if (a.type === 'bolide') {
        plot(a.mesh.position.x, a.mesh.position.z, '#ff8a3c', 3.4, true);
        // Scia lunga: rende leggibile la direzione del bolide anche a radar.
        const bx = cx + (a.mesh.position.x - ship.pos.x) * k;
        const by = cy + (a.mesh.position.z - ship.pos.z) * k;
        ctx.strokeStyle = 'rgba(255,110,50,0.8)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx - a.vel.x * k * 0.4, by - a.vel.z * k * 0.4);
        ctx.stroke();
      }
      // Un corpo già analizzato non è più un allarme scientifico: resta una
      // roccia neutra, mentre i corpi ancora da studiare restano verdi.
      else if (a.sci && !a.scanned) plot(a.mesh.position.x, a.mesh.position.z, '#55e6a5', 3.2, true);
      else if (a.big) plot(a.mesh.position.x, a.mesh.position.z, '#ff9a3c', 2.6, true);
      else plot(a.mesh.position.x, a.mesh.position.z, 'rgba(215,236,255,0.7)', 1.4, true);
      if (selected === a) {
        let px = cx + (a.mesh.position.x - ship.pos.x) * k;
        let py = cy + (a.mesh.position.z - ship.pos.z) * k;
        const d = Math.hypot(px - cx, py - cy);
        if (d > R) {
          px = cx + ((px - cx) / d) * R;
          py = cy + ((py - cy) / d) * R;
        }
        ctx.strokeStyle = a.type === 'drone' ? '#ff4d5e' : '#5fe7ff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(px, py, 7 + Math.sin(this.radarAngle * 3) * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // vettore di fuga del drone tracciato
    const drone = session.hazards.drone;
    if (drone && drone.alive && session.hazards.droneContact?.identified) {
      const px = cx + (drone.mesh.position.x - ship.pos.x) * k;
      const py = cy + (drone.mesh.position.z - ship.pos.z) * k;
      const esc = session.hazards.droneContact.escape;
      ctx.strokeStyle = 'rgba(255,77,94,0.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + esc.x * 18, py + esc.y * 18);
      ctx.stroke();
    }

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
        if (selected?.isStation) {
          ctx.strokeStyle = '#55e6a5';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(px, py, 9, 0, Math.PI * 2);
          ctx.stroke();
        }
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
    this.profile.radar = performance.now() - profileStart;
  }
}
