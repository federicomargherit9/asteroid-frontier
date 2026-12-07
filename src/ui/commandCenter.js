/* =========================================================
   CENTRO DI COMANDO — ambiente 2D interattivo
   ---------------------------------------------------------
   Non è un ambiente 3D percorribile: è una sala di comando
   disegnata a schermo con terminali selezionabili. La
   limitazione è dichiarata nell'interfaccia e nel manuale.
   ========================================================= */
import {
  narrativeSnapshot, questionsForChapter, answerFor, recordingMeta, linkedRecordings,
  chapterForCheckpoint, CHAPTER_TITLES, DIARY_LABELS, briefingTranscript,
} from '../core/narrative.js';
import { ZONES, SCIENCE, LOGS, fmt } from '../core/story.js';
import { OrionEye } from './orion.js';

function esc(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtDate(ts) {
  try {
    return new Date(ts).toLocaleString('it-IT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  } catch (err) {
    return '—';
  }
}

export class CommandCenter {
  constructor({ state, audio, onOpenMap, onReplayBriefing, onClose }) {
    this.state = state;
    this.audio = audio;
    this.onOpenMap = onOpenMap || (() => {});
    this.onReplayBriefing = onReplayBriefing || (() => {});
    this.onCloseCallback = onClose || (() => {});
    this.isOpen = false;
    this.console = 'map';
    this.selection = null;
    this.time = 0;
    this.snapshot = null;
    this.arrivalTimer = null;

    this.root = document.getElementById('screen-command');
    this.room = document.getElementById('cc-room');
    this.content = document.getElementById('cc-content');
    this.status = document.getElementById('cc-status');
    this.ghost = document.getElementById('cc-ghost');
    this.eye = new OrionEye(document.getElementById('cc-eye'));

    this.room?.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-console]');
      if (!btn) return;
      this.select(btn.dataset.console);
      this.audio?.sfx?.('click');
    });

    this.content?.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-cc-action]');
      if (!btn) return;
      this.handleAction(btn.dataset.ccAction, btn.dataset);
    });

    window.addEventListener('resize', () => {
      if (this.isOpen) this.eye.resize();
    });
  }

  chapter() {
    return Math.max(1, Math.min(6, this.state.ensureNarrative().chapter || chapterForCheckpoint(this.state.data.checkpoint)));
  }

  open(arrivalFrame = null) {
    if (!this.root) return;
    this.isOpen = true;
    this.snapshot = narrativeSnapshot(this.state);
    const n = this.state.ensureNarrative();
    if (n.visits === 0) {
      this.state.addDiary({
        kind: 'command',
        title: 'Prima visita al centro di comando',
        text: 'Mappa stellare, archivio, terminale scientifico, diario e terminale Orion sono operativi.',
        zone: ZONES[Math.min(this.state.data.zone, ZONES.length - 1)]?.name,
      });
    }
    n.visits = (n.visits || 0) + 1;
    this.state.save();
    this.renderStatus();
    this.renderConsoles();
    this.showArrivalFrame(arrivalFrame);
    this.select(this.selection ? this.console : 'map');
    window.setTimeout(() => this.eye.resize(), 30);
  }

  showArrivalFrame(dataUrl) {
    const wrap = document.getElementById('cc-arrival');
    const img = document.getElementById('cc-arrival-img');
    if (!wrap || !img) return;
    clearTimeout(this.arrivalTimer);
    if (!dataUrl) { wrap.classList.add('hidden'); return; }
    img.src = dataUrl;
    wrap.classList.remove('hidden');
    // Riavvia l'animazione anche quando il centro di comando viene riaperto
    // dalla stessa schermata (mappa/archivio).
    wrap.style.animation = 'none';
    void wrap.offsetWidth;
    wrap.style.animation = '';
    this.arrivalTimer = window.setTimeout(() => wrap.classList.add('hidden'), 2450);
  }

  close() {
    this.isOpen = false;
    this.selection = null;
    clearTimeout(this.arrivalTimer);
  }

  renderStatus() {
    const ch = this.chapter();
    const n = this.state.ensureNarrative();
    const uncanny = ch >= 6;
    this.root?.classList.toggle('cc-uncanny', uncanny);
    this.ghost?.classList.toggle('hidden', !uncanny);
    if (this.status) {
      this.status.innerHTML = uncanny
        ? `<span>CAPITOLO 06 · IL FARO</span><b class="cc-warn">UN PANNELLO CHE NON RICORDA DI AVER ATTIVATO È ACCESO</b><em>TERMINALE 02 · ACCESSO 03:47</em>`
        : `<span>CAPITOLO ${String(ch).padStart(2, '0')} · ${CHAPTER_TITLES[ch - 1]}</span><b>${this.state.nickname}</b><em>${n.diary.length} voci nel diario · ${n.fragments.length} frammenti</em>`;
    }
  }

  renderConsoles() {
    this.room?.querySelectorAll('[data-console]').forEach((btn) => {
      const active = btn.dataset.console === this.console;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  select(id) {
    this.console = id || 'map';
    this.selection = null;
    this.renderConsoles();
    this.renderContent();
  }

  handleAction(action, data) {
    switch (action) {
      case 'open-map':
        this.onOpenMap();
        break;
      case 'log':
        this.selection = { type: 'log', id: data.id };
        this.renderContent();
        this.audio?.sfx?.('comms');
        break;
      case 'science':
        this.selection = { type: 'science', id: data.id };
        this.renderContent();
        break;
      case 'briefing':
        this.selection = { type: 'briefing', chapter: Number(data.chapter) };
        this.renderContent();
        break;
      case 'question':
        this.state.askOrion(data.id);
        this.selection = { type: 'answer', id: data.id };
        this.renderContent();
        this.audio?.sfx?.('comms');
        break;
      case 'speak': {
        const entry = this.findLog(data.id);
        if (entry) this.audio?.speak?.(entry.text, entry.kind);
        break;
      }
      case 'replay':
        this.onReplayBriefing(Number(data.chapter));
        break;
      default:
        break;
    }
  }

  findLog(id) {
    return LOGS.find((l) => l.id === id)
      || (this.state.ensureNarrative().fragments || []).find((f) => f.id === id)
      || null;
  }

  renderContent() {
    if (!this.content) return;
    this.snapshot = narrativeSnapshot(this.state);
    this.renderStatus();
    switch (this.console) {
      case 'archive': this.content.innerHTML = this.archiveHtml(); break;
      case 'science': this.content.innerHTML = this.scienceHtml(); break;
      case 'diary': this.content.innerHTML = this.diaryHtml(); break;
      case 'orion': this.content.innerHTML = this.orionHtml(); break;
      case 'ghost': this.content.innerHTML = this.ghostHtml(); break;
      case 'map':
      default: this.content.innerHTML = this.mapHtml(); break;
    }
  }

  mapHtml() {
    const ch = this.chapter();
    const checkpoint = this.state.data.checkpoint || 0;
    const rows = ZONES.map((zone, idx) => {
      const done = idx < checkpoint;
      const current = idx === ch - 1;
      const locked = !done && !current;
      return `<div class="cc-sector ${done ? 'done' : ''} ${current ? 'current' : ''} ${locked ? 'locked' : ''}">
        <div class="cc-sector-num">${String(idx + 1).padStart(2, '0')}</div>
        <div class="cc-sector-main">
          <b>${esc(zone.name)}</b>
          <span>${esc(zone.checkpoint.name)}</span>
        </div>
        <div class="cc-sector-state">${done ? 'COMPLETATO' : current ? 'IN CORSO' : 'NON ESPLORATO'}</div>
      </div>`;
    }).join('');
    const uncanny = ch >= 6
      ? '<div class="cc-uncanny-row">TRACCIA NON SPIEGATA · OLTRE GIOVE · FIRMA PIÙ RECENTE DEL FARO</div>'
      : '';
    return `
      <div class="cc-section-head"><span>MAPPA STELLARE</span><b>${checkpoint} / 6 CHECKPOINT</b></div>
      <p class="cc-note">Posizione, settori completati e destinazioni note. La mappa completa si apre nel visualizzatore di navigazione.</p>
      <div class="cc-sector-list">${rows}</div>
      ${uncanny}
      <div class="cc-actions"><button class="btn primary" data-cc-action="open-map">APRI MAPPA COMPLETA</button></div>`;
  }

  archiveHtml() {
    const unlocked = this.state.data.logs || [];
    const fragments = this.state.ensureNarrative().fragments || [];
    const seen = this.state.ensureNarrative().briefingsSeen || [];
    const logs = LOGS.map((log) => {
      const open = unlocked.includes(log.id);
      return `<button class="cc-row ${open ? '' : 'locked'}" data-cc-action="log" data-id="${log.id}" ${open ? '' : 'disabled'}>
        <span class="cc-row-kind">${open ? esc(log.kind) : 'DATI NON ACQUISITI'}</span>
        <b>${open ? esc(log.title) : '— — —'}</b>
        <em>${open ? 'REGISTRAZIONE' : 'BLOCCATA'}</em>
      </button>`;
    }).join('');
    const frags = fragments.length
      ? fragments.map((f) => `<button class="cc-row" data-cc-action="log" data-id="${esc(f.id)}">
          <span class="cc-row-kind">${esc(f.kind)}</span>
          <b>${esc(f.title)}</b>
          <em>FRAMMENTO</em>
        </button>`).join('')
      : '<div class="cc-empty">Nessun frammento narrativo recuperato durante l\'esplorazione.</div>';

    const briefings = CHAPTER_TITLES.map((title, idx) => {
      const ch = idx + 1;
      const has = seen.includes(ch);
      return `<button class="cc-row ${has ? '' : 'locked'}" data-cc-action="briefing" data-chapter="${ch}" ${has ? '' : 'disabled'}>
        <span class="cc-row-kind">CAPITOLO ${String(ch).padStart(2, '0')}</span>
        <b>${esc(title)}</b>
        <em>${has ? 'RIVEDI' : 'NON ARCHIVIATO'}</em>
      </button>`;
    }).join('');

    return `
      <div class="cc-section-head"><span>ARCHIVIO</span><b>${unlocked.length} / ${LOGS.length} REGISTRAZIONI</b></div>
      <p class="cc-note">Registrazioni recuperate, frammenti e trascrizioni dei briefing. Ogni voce resta consultabile. I documenti non hanno un sistema separato: i contenuti testuali sono archiviati come registrazioni e frammenti.</p>
      <div class="cc-subhead">REGISTRAZIONI DI ESPLORATORI PRECEDENTI</div>
      <div class="cc-list">${logs}${frags}</div>
      <div class="cc-subhead">BRIEFING DI ORION · ARCHIVIO</div>
      <div class="cc-list">${briefings}</div>
      ${this.detailHtml()}`;
  }

  scienceHtml() {
    const unlocked = this.state.data.science || [];
    const n = this.state.ensureNarrative();
    const rows = SCIENCE.map((entry) => {
      const open = unlocked.includes(entry.id);
      return `<button class="cc-row ${open ? '' : 'locked'}" data-cc-action="science" data-id="${entry.id}" ${open ? '' : 'disabled'}>
        <span class="cc-row-kind">${open ? esc(entry.kind) : 'DATI NON ACQUISITI'}</span>
        <b>${open ? esc(entry.title) : '— — —'}</b>
        <em>${open ? 'ANALISI' : 'BLOCCATA'}</em>
      </button>`;
    }).join('');
    return `
      <div class="cc-section-head"><span>TERMINALE SCIENTIFICO</span><b>${unlocked.length} / ${SCIENCE.length} SCOPERTE</b></div>
      <p class="cc-note">Scansioni, caratteristiche dei corpi e anomalie rilevate. Solo i dati realmente acquisiti sono visibili.</p>
      <div class="cc-science-stats">
        <div><span>ANOMALIE</span><b>${n.anomalies}</b></div>
        <div><span>DRONI</span><b>${n.drones}</b></div>
        <div><span>SCANSIONI</span><b>${this.state.data.stats?.scans || 0}</b></div>
        <div><span>ORBITE</span><b>${n.orbits}</b></div>
        <div><span>FRAMMENTI</span><b>${n.fragments.length}</b></div>
      </div>
      <div class="cc-list">${rows}</div>
      ${this.detailHtml()}`;
  }

  diaryHtml() {
    const n = this.state.ensureNarrative();
    const entries = [...n.diary].reverse();
    if (this.chapter() >= 6) {
      entries.unshift({
        kind: 'system',
        title: 'Modifica non attribuita al comandante',
        text: 'Registro 06 · accesso 03:47 · terminale 02. Firmatario: —',
        zone: 'IL FARO',
        at: Date.now(),
      });
    }
    const rows = entries.length
      ? entries.map((entry) => `<div class="cc-diary-row">
          <div class="cc-diary-meta"><span>${esc(DIARY_LABELS[entry.kind] || 'EVENTO')}</span><em>${fmtDate(entry.at)}</em></div>
          <b>${esc(entry.title)}</b>
          ${entry.text ? `<p>${esc(entry.text)}</p>` : ''}
          <div class="cc-diary-zone">${esc(entry.zone || 'MISSIONE A.F.-01')} · CAPITOLO ${String(entry.chapter || 1).padStart(2, '0')}</div>
        </div>`).join('')
      : '<div class="cc-empty">Il diario è vuoto. Ogni scoperta, registrazione e checkpoint verrà annotato automaticamente.</div>';
    return `
      <div class="cc-section-head"><span>DIARIO DI MISSIONE</span><b>${entries.length} VOCI</b></div>
      <p class="cc-note">Cronologia degli eventi realmente vissuti. Gli eventi narrativi già conclusi non si ripetono al caricamento.</p>
      <div class="cc-diary">${rows}</div>`;
  }

  orionHtml() {
    const ch = this.chapter();
    const n = this.state.ensureNarrative();
    const questions = questionsForChapter(ch);
    const rows = questions.map((q) => {
      const asked = n.questionsAsked.includes(q.id);
      return `<button class="cc-row cc-question ${asked ? 'asked' : ''}" data-cc-action="question" data-id="${q.id}">
        <span class="cc-row-kind">${asked ? 'DOMANDA GIÀ POSTA' : 'DISPONIBILE'}</span>
        <b>${esc(q.label)}</b>
        <em>${asked ? 'RIVEDI' : 'CHIEDI'}</em>
      </button>`;
    }).join('');
    const uncanny = ch >= 6
      ? '<div class="cc-uncanny-row">DUE RISPOSTE SONO PIÙ BREVI DEL PREVISTO. I REGISTRI DI ORION NON SONO COMPLETI.</div>'
      : '';
    return `
      <div class="cc-section-head"><span>TERMINALE ORION</span><b>CAPITOLO ${String(ch).padStart(2, '0')}</b></div>
      <p class="cc-note">Dialogo a risposte predefinite e ramificate, diverse per capitolo. Non è un modello linguistico conversazionale e non funziona offline come tale.</p>
      <div class="cc-orion-state">
        <span>STATO</span><b>${ch <= 2 ? 'PROFESSIONALE' : ch <= 4 ? 'INCERTO' : 'ENIGMATICO'}</b>
        <em>${n.questionsAsked.length} domande poste</em>
      </div>
      <div class="cc-list">${rows}</div>
      ${uncanny}
      ${this.detailHtml()}`;
  }

  ghostHtml() {
    return `
      <div class="cc-section-head cc-warn"><span>TERMINALE 02</span><b>ACCESSO NON REGISTRATO</b></div>
      <p class="cc-note">Il terminale non compare nella planimetria della sala. La schermata mostra dati che il comandante non ricorda di aver richiesto.</p>
      <div class="cc-ghost-log">
        <div><span>03:47:12</span><b>RICHIESTA MAPPA · SETTORE 06</b><em>UTENTE: —</em></div>
        <div><span>03:47:14</span><b>APERTURA REGISTRO HELIOS-9</b><em>UTENTE: —</em></div>
        <div><span>03:47:19</span><b>TRACCIA AGGIUNTA · OLTRE GIOVE</b><em>UTENTE: —</em></div>
        <div><span>03:48:01</span><b>CHIUSURA SESSIONE</b><em>UTENTE: ORION</em></div>
      </div>
      <p class="cc-note">Nessuna azione è disponibile. Il registro non può essere modificato dal comandante.</p>`;
  }

  detailHtml() {
    if (!this.selection) return '';
    const sel = this.selection;
    if (sel.type === 'answer') {
      const q = questionsForChapter(this.chapter()).find((x) => x.id === sel.id);
      const res = answerFor(sel.id, this.chapter());
      if (!q || !res) return '<div class="cc-detail"><div class="cc-empty">Risposta non disponibile per questo capitolo.</div></div>';
      return `<div class="cc-detail">
        <div class="cc-detail-head"><span>ORION · RISPOSTA CONTESTUALE</span><b>CAPITOLO ${String(res.chapter).padStart(2, '0')}</b></div>
        <h4>${esc(q.label)}</h4>
        <p>${esc(fmt(res.answer, this.state.nickname))}</p>
        <div class="cc-detail-foot">RISPOSTA PREDEFINITA · NESSUNA GENERAZIONE LIBERA</div>
      </div>`;
    }
    if (sel.type === 'briefing') {
      const ch = sel.chapter;
      const seen = this.state.ensureNarrative().briefingsSeen.includes(ch);
      const stored = this.state.ensureNarrative().transcripts?.[String(ch)];
      const source = Array.isArray(stored) && stored.length ? stored : (seen ? briefingTranscript(ch, this.snapshot) : []);
      const transcript = seen
        ? source.map((b) => `<p class="cc-line"><span>${esc(b.section)}</span>${esc(fmt(b.text, this.state.nickname))}</p>`).join('')
        : '<div class="cc-empty">Briefing non ancora archiviato.</div>';
      return `<div class="cc-detail">
        <div class="cc-detail-head"><span>TRASCRIZIONE · CAPITOLO ${String(ch).padStart(2, '0')}</span><b>${esc(CHAPTER_TITLES[ch - 1])}</b></div>
        <div class="cc-transcript">${transcript}</div>
        ${seen ? `<div class="cc-actions"><button class="btn primary" data-cc-action="replay" data-chapter="${ch}">RIVEDI IL BRIEFING</button></div>` : ''}
      </div>`;
    }
    if (sel.type === 'log') {
      const entry = this.findLog(sel.id);
      const meta = recordingMeta(sel.id);
      const unlocked = this.state.data.logs || [];
      const isFragment = (this.state.ensureNarrative().fragments || []).some((f) => f.id === sel.id);
      if (!entry) return '';
      const links = isFragment ? [] : linkedRecordings(sel.id, unlocked);
      return `<div class="cc-detail">
        <div class="cc-detail-head"><span>${esc(entry.kind)}</span><b>${isFragment ? 'FRAMMENTO' : 'REGISTRAZIONE'}</b></div>
        <h4>${esc(entry.title)}</h4>
        <div class="cc-meta-grid">
          <div><span>MITTENTE</span><b>${esc(meta.sender)}</b></div>
          <div><span>DATA</span><b>${esc(meta.date)}</b></div>
          <div><span>PROVENIENZA</span><b>${esc(meta.source)}</b></div>
        </div>
        <p>${esc(entry.text)}</p>
        ${links.length ? `<div class="cc-links"><span>COLLEGAMENTI</span>${links.map((l) => `<b class="${l.unlocked ? '' : 'locked'}">${esc(l.title)}</b>`).join('')}</div>` : ''}
        <div class="cc-actions"><button class="btn" data-cc-action="speak" data-id="${esc(sel.id)}">RIASCOLTA</button></div>
      </div>`;
    }
    if (sel.type === 'science') {
      const entry = SCIENCE.find((s) => s.id === sel.id);
      if (!entry) return '';
      return `<div class="cc-detail">
        <div class="cc-detail-head"><span>${esc(entry.kind)}</span><b>DATI ACQUISITI</b></div>
        <h4>${esc(entry.title)}</h4>
        <p>${esc(entry.text)}</p>
        <p class="cc-meaning">SIGNIFICATO — ${esc(entry.meaning)}</p>
      </div>`;
    }
    return '';
  }

  resize() {
    this.eye.resize();
  }

  update(dt) {
    if (!this.isOpen) return;
    this.time += dt;
    const ch = this.chapter();
    const glitch = ch >= 6 ? 0.22 : ch >= 3 ? 0.1 : 0;
    this.eye.draw(this.time, ch <= 2 ? 'professionale' : ch <= 4 ? 'incerto' : 'enigmatico', 0.35, glitch);
  }

  render() {
    // la sala usa lo sfondo 3D già attivo; il rendering avviene nel loop
  }
}
