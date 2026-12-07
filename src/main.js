/* =========================================================
   ASTEROID FRONTIER — bootstrap, routing schermate, game loop
   ========================================================= */
import './styles.css';
import { Engine } from './game/engine.js';
import { gameState } from './core/state.js';
import { ZONES, fmt, SCIENCE, LOGS, TOTAL_CHECKPOINTS } from './core/story.js';
import {
  narrativeSnapshot, chapterForZone, CHAPTER_TITLES, recordingMeta, linkedRecordings,
  briefingTranscript, finaleVariants,
} from './core/narrative.js';
import { input } from './core/input.js';
import { BINDING_ACTIONS, KEYBOARD_ROWS, DEFAULT_BINDINGS, cloneBindings, keyLabel } from './core/bindings.js';
import { AudioEngine } from './core/audio.js';
import { HUD } from './game/hud.js';
import { GameSession } from './game/session.js';
import { Hangar } from './ui/hangar.js';
import { MapView } from './ui/map.js';
import { Cinematics } from './ui/cinematics.js';
import { FlightSimulator } from './ui/simulator.js';
import { OrionBriefing } from './ui/orion.js';
import { CommandCenter } from './ui/commandCenter.js';
import { FrameProfiler } from './core/perf.js';

/* ---------------- istanze ---------------- */
// Engine, sessione e scene 3D vengono create solo quando il contesto WebGL 2
// è disponibile: così un avvio fallito può mostrare un errore e riprovare.
let engine = null;
let session = null;
let cinematics = null;
let briefing = null;
let bootAttempts = 0;
let booted = false;
let bootWatchdog = null;
let menuTimer = null;
let bootReadyCallback = null;
let lastBootError = null;
let diagnosticReturn = null;
let lastDiagnostic = null;
let saveErrorTimer = null;
let loopStarted = false;

const audio = new AudioEngine(gameState.data.settings);
const hud = new HUD(audio);
const hangar = new Hangar(gameState, handleHangarChange);
const mapView = new MapView();
const command = new CommandCenter({
  state: gameState,
  audio,
  onOpenMap: () => openMap('command'),
  onReplayBriefing: (chapter) => replayChapterBriefing(chapter),
  onClose: () => closeCommandCenter(),
});
const simulator = new FlightSimulator(document.getElementById('sim-canvas'), {
  getBindings: () => bindings(),
  getProgress: () => gameState.trainingStages(),
  onProgress: (list) => gameState.saveTrainingStages(list),
  getRepairDuration: () => gameState.repairDuration(),
});

/* ---------------- stato UI ---------------- */
let mode = 'boot';
const FIXED_STEP = 1 / 60;
const MAX_CATCHUP_STEPS = 12;
let simAccumulator = 0;
let lastLoopMode = mode;
const perf = new FrameProfiler(180);
let hangarReturn = 'menu';
let mapReturn = 'playing';
let archiveReturn = 'menu';
let archiveTab = 'science';
let commandReturn = 'pause';
let lastCheckpointPayload = null;
let settingsReturn = 'menu';
let manualReturn = 'menu';
let manualPreLaunch = false;
let bindingCapture = null;
let finalePayload = null;
let lastRunSummary = null;

/* ---------------- helper ---------------- */
const $ = (id) => document.getElementById(id);
function hideScreens() {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
}
function showScreen(id) {
  hideScreens();
  $(id)?.classList.add('active');
}
function starHtml(n, size = '') {
  const stars = [];
  for (let i = 0; i < 3; i += 1) stars.push(`<span class="${i < n ? '' : 'off'}">★</span>`);
  return `<span class="stars ${size}">${stars.join('')}</span>`;
}
function formatTime(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function resolveQuality(q) {
  if (q !== 'auto') return q;
  const cores = navigator.hardwareConcurrency || 4;
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (coarse) return cores >= 8 ? 'medium' : 'low';
  return cores >= 6 ? 'high' : 'medium';
}

function applyMotionPreference() {
  const explicit = !!gameState.data.settings?.reducedMotion;
  const system = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  document.body.classList.toggle('reduce-motion', explicit || system);
}

/* ---------------- MANUALE DI VOLO ---------------- */
let manualTouchView = input.touchDevice;

function closeTouchMore() {
  const sheet = $('touch-more');
  const btn = $('touch-more-btn');
  if (!sheet || sheet.classList.contains('hidden')) return;
  sheet.classList.add('hidden');
  btn?.setAttribute('aria-expanded', 'false');
}

function toggleTouchMore() {
  const sheet = $('touch-more');
  const btn = $('touch-more-btn');
  if (!sheet) return;
  const open = sheet.classList.contains('hidden');
  sheet.classList.toggle('hidden', !open);
  btn?.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function handleHudContext() {
  if (mode !== 'playing') return;
  const btn = $('touch-context');
  const action = btn?.dataset.primary || 'target';
  if (action === 'repair') session.toggleRepair();
  else if (action === 'approach') session.toggleApproach();
  else if (action === 'scan') session.toggleScan();
  else session.cycleTarget();
}

function bindings() {
  return cloneBindings(gameState.data.settings.bindings);
}

function renderKeyboard(el, rows, b, mini = false) {
  if (!el) return;
  const actionsByCode = new Map();
  Object.entries(b).forEach(([action, codes]) => {
    codes.forEach((code) => {
      if (!actionsByCode.has(code)) actionsByCode.set(code, []);
      actionsByCode.get(code).push(action);
    });
  });
  const bound = new Set(actionsByCode.keys());
  el.innerHTML = rows.map((row) => {
    const keys = row.filter((code) => !mini || bound.has(code));
    if (!keys.length) return '';
    return `<div class="mkb-row">${keys.map((code) => {
      const acts = actionsByCode.get(code) || [];
      const title = acts.map((a) => BINDING_ACTIONS.find((x) => x.id === a)?.label || a).join(' · ');
      return `<kbd data-code="${code}" data-tut-code="${code}" class="${acts.length ? 'bound' : ''}" title="${title}">${keyLabel(code)}</kbd>`;
    }).join('')}</div>`;
  }).join('');
}

function renderManual() {
  const b = bindings();
  const keyboard = $('manual-keyboard');
  const touch = $('manual-touch');
  const controls = $('manual-controls');
  const showTouch = manualTouchView && input.touchDevice;
  keyboard?.classList.toggle('hidden', showTouch);
  touch?.classList.toggle('hidden', !showTouch);
  renderKeyboard(keyboard, KEYBOARD_ROWS, b);

  const groups = [...new Set(BINDING_ACTIONS.map((a) => a.group))];
  controls.innerHTML = groups.map((group) => `
    <div class="mc-group">
      <div class="mc-group-title">${group}</div>
      ${BINDING_ACTIONS.filter((a) => a.group === group).map((a) => `
        <div class="mc-control">
          <span>${a.label}</span>
          <b>${b[a.id].map(keyLabel).join(' / ')}${showTouch ? ` · ${a.touch}` : ''}</b>
        </div>`).join('')}
    </div>`).join('');

  const start = $('manual-start');
  if (start) {
    const inFlight = manualReturn === 'playing' && !!session?.active;
    const backToDiagnostic = manualReturn === 'boot' || manualReturn === 'diagnostic';
    start.textContent = manualPreLaunch
      ? 'INIZIA LA MISSIONE'
      : inFlight
        ? 'RIPRENDI IL VOLO'
        : backToDiagnostic
          ? 'TORNA ALLA DIAGNOSTICA'
          : 'TORNA AL MENU';
    start.dataset.action = manualPreLaunch ? 'manual-start' : 'close-manual';
  }
  const touchBtn = document.querySelector('[data-action="manual-touch"]');
  if (touchBtn) {
    touchBtn.classList.toggle('hidden', !input.touchDevice);
    touchBtn.textContent = showTouch ? 'VISTA TASTIERA' : 'VISTA TOUCH';
  }
  simulator.setBindings(b);
  simulator.resize();
}

function openManual(returnTo = 'playing', preLaunch = false) {
  manualReturn = returnTo;
  manualPreLaunch = preLaunch;
  if (session?.active && !preLaunch) session.setPaused(true);
  hud.hide();
  $('touch')?.classList.add('hidden');
  renderManual();
  showScreen('screen-manual');
  mode = 'manual';
  simulator.open();
  audio.sfx('ui');
}

function closeManual() {
  simulator.close();
  if (manualPreLaunch) {
    manualPreLaunch = false;
    showMenu();
    return;
  }
  if (manualReturn === 'boot') { showBootError(lastBootError); return; }
  if (manualReturn === 'diagnostic') { showDiagnosticScreen(); return; }
  if (manualReturn === 'pause') { showPauseScreen(); return; }
  if (manualReturn === 'checkpoint') { mode = 'checkpoint'; showScreen('screen-checkpoint'); return; }
  if (manualReturn === 'playing' && session?.active) {
    hideScreens();
    hud.show();
    mode = 'playing';
    session.setPaused(false);
    return;
  }
  showMenu();
}

function renderTutorialKeys() {
  const board = $('tutorial-keys');
  if (!board) return;
  renderKeyboard(board, KEYBOARD_ROWS, bindings(), true);
}

/* ---------------- RIMAPPATURA TASTI ---------------- */
function renderKeybindings() {
  const el = $('keybindings');
  if (!el) return;
  const b = bindings();
  el.innerHTML = BINDING_ACTIONS.map((a) => `
    <div class="kb-row ${bindingCapture === a.id ? 'capturing' : ''}">
      <span>${a.label}</span>
      <div class="kb-keys">${b[a.id].map((code) => `<kbd>${keyLabel(code)}</kbd>`).join('')}</div>
      <button class="mini-btn" data-bind="${a.id}">${bindingCapture === a.id ? 'PREMI UN TASTO…' : 'MODIFICA'}</button>
    </div>`).join('');
}

function captureBinding(action) {
  bindingCapture = action;
  input.enabled = false;
  renderKeybindings();
}

function applyCapturedBinding(code) {
  const action = bindingCapture;
  bindingCapture = null;
  input.enabled = true;
  if (!action) return;
  if (code === 'Escape') { renderKeybindings(); return; }
  // Ctrl resta fuori dalle associazioni: combinato con altri tasti apre
  // scorciatoie del browser (Ctrl+F, Ctrl+R, Ctrl+S) durante il volo.
  if (code.startsWith('Control')) { audio.sfx('error'); renderKeybindings(); return; }
  const b = bindings();
  const previous = b[action][0];
  for (const [other, codes] of Object.entries(b)) {
    if (other === action) continue;
    const idx = codes.indexOf(code);
    if (idx >= 0) {
      if (previous) codes[idx] = previous;
      else codes.splice(idx, 1);
    }
  }
  b[action] = [code, ...b[action].filter((c) => c !== code)].slice(0, 2);
  gameState.data.settings.bindings = cloneBindings(b);
  gameState.save();
  input.setBindings(b);
  renderKeybindings();
  renderManual();
  renderTutorialKeys();
  audio.sfx('click');
}

/* ---------------- PWA ---------------- */
let deferredInstallPrompt = null;

function isStandalone() {
  return window.matchMedia?.('(display-mode: standalone)')?.matches || navigator.standalone === true;
}

function refreshInstallButton() {
  $('install-app')?.classList.toggle('hidden', isStandalone());
}

function promptInstall() {
  if (deferredInstallPrompt) {
    const prompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    prompt.prompt();
    prompt.userChoice?.then((choice) => {
      if (choice?.outcome === 'accepted') refreshInstallButton();
    });
    return;
  }
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  infoModal(
    'INSTALLA ASTEROID FRONTIER',
    ios
      ? 'Tocca il pulsante Condividi di Safari, poi scegli "Aggiungi a Home" per installare il gioco come app.'
      : 'Apri il menu del browser e scegli "Installa app" (Chrome/Edge) oppure "Aggiungi alla schermata Home" per installare il gioco.',
  );
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  refreshInstallButton();
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  $('install-app')?.classList.add('hidden');
});

function setupPwa() {
  refreshInstallButton();
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    });
  }
}

/* ---------------- avvio ---------------- */
function webgl2Available() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch (err) {
    return false;
  }
}

function showBootLoading() {
  mode = 'boot';
  showScreen('screen-boot');
  $('boot-loading')?.classList.remove('hidden');
  $('boot-error')?.classList.add('hidden');
  const bar = $('boot-loading')?.querySelector('.boot-bar i');
  if (bar) {
    bar.style.animation = 'none';
    void bar.offsetWidth;
    bar.style.animation = '';
  }
}

function showBootError(err) {
  lastBootError = err instanceof Error ? err : new Error(String(err || 'Errore di inizializzazione sconosciuto.'));
  clearTimeout(bootWatchdog);
  clearTimeout(menuTimer);
  bootWatchdog = null;
  menuTimer = null;
  // Se l'avvio era già iniziato ma è andato in timeout, il runtime va
  // smontato: altrimenti «Riprova» vedrebbe booted=true e lascerebbe lo
  // spinner senza ricreare né il renderer né il canvas.
  if (booted || engine || session) {
    try { session?.stop?.(); } catch (stopErr) { console.warn(stopErr); }
    try { engine?.dispose?.(); } catch (disposeErr) { console.warn(disposeErr); }
    engine = null;
    session = null;
    cinematics = null;
    briefing = null;
    booted = false;
  }
  mode = 'boot';
  showScreen('screen-boot');
  $('boot-loading')?.classList.add('hidden');
  $('boot-error')?.classList.remove('hidden');
  const title = $('boot-error-title');
  if (title) {
    title.textContent = /timeout/i.test(lastBootError.message)
      ? 'AVVIO NON COMPLETATO'
      : 'WEBGL 2 NON DISPONIBILE';
  }
  const detail = $('boot-error-detail');
  if (detail) {
    const reason = lastBootError?.message ? String(lastBootError.message) : 'Errore di inizializzazione sconosciuto.';
    detail.textContent = `DETTAGLIO TECNICO · ${reason}`;
  }
  console.error('[Asteroid Frontier] Avvio WebGL fallito:', lastBootError);
}

function createRuntime() {
  if (booted) return;
  if (!webgl2Available()) {
    throw new Error('Il browser non espone un contesto WebGL 2. Verifica l\'accelerazione hardware e aggiorna i driver della scheda grafica.');
  }

  // Al secondo tentativo il canvas precedente può contenere un contesto
  // grafico non valido: ne uso uno nuovo prima di ricreare il renderer.
  let canvas = document.getElementById('scene');
  if (bootAttempts > 0 && canvas) {
    const fresh = canvas.cloneNode(false);
    canvas.replaceWith(fresh);
    canvas = fresh;
  }
  bootAttempts += 1;

  engine = new Engine(canvas);
  engine.contextLossHandler = handleContextLost;
  session = new GameSession({
    engine,
    state: gameState,
    input,
    audio,
    hud,
    callbacks: {
      onCheckpoint: (payload) => showCheckpoint(payload),
      onDeath: (summary) => showGameOver(summary),
      onComplete: (payload) => handleMissionComplete(payload),
      onSaveError: (err) => showSaveError(err),
    },
  });
  cinematics = new Cinematics(engine);
  briefing = new OrionBriefing(engine);
  booted = true;
  try {
    boot();
  } catch (err) {
    booted = false;
    engine?.dispose?.();
    engine = null;
    session = null;
    cinematics = null;
    briefing = null;
    throw err;
  }
}

function tryBoot() {
  if (booted) return;
  showBootLoading();
  clearTimeout(bootWatchdog);
  bootWatchdog = window.setTimeout(() => {
    if (!booted) {
      showBootError(new Error('Timeout di inizializzazione: il motore 3D non ha risposto entro 9 secondi. Riprova o apri il manuale 2D.'));
    }
  }, 9000);
  try {
    createRuntime();
  } catch (err) {
    booted = false;
    engine?.dispose?.();
    engine = null;
    session = null;
    cinematics = null;
    briefing = null;
    showBootError(err);
  }
  if (booted) {
    clearTimeout(bootWatchdog);
    bootWatchdog = null;
  }
}

function boot() {
  setupPwa();
  applyMotionPreference();
  engine.setQuality(resolveQuality(gameState.data.settings.quality));
  session.world.setQuality(resolveQuality(gameState.data.settings.quality));
  audio.applyVolumes(gameState.data.settings);
  input.setBindings(gameState.data.settings.bindings);
  renderTutorialKeys();
  updateMenuInfo();
  renderChapters();
  menuTimer = window.setTimeout(() => {
    if (!booted || mode !== 'boot') return;
    const next = bootReadyCallback;
    bootReadyCallback = null;
    if (next) next();
    else showMenu();
  }, 2050);
  if (!loopStarted) {
    loopStarted = true;
    requestAnimationFrame(loop);
  }
}

/* ---------------- ERRORI RUNTIME / CONTESTO WEBGL ---------------- */
function showSaveError(info) {
  const el = $('save-error');
  if (!el) return;
  const text = $('save-error-text');
  if (text) {
    text.textContent = info?.message
      ? `I progressi non sono stati scritti: ${info.message}`
      : 'I progressi non sono stati scritti. Verifica lo spazio disponibile e riprova.';
  }
  el.classList.remove('hidden');
  clearTimeout(saveErrorTimer);
  // Il banner resta finché il giocatore non lo chiude o il salvataggio
  // successivo riesce: un errore di persistenza non deve sparire in silenzio.
  saveErrorTimer = null;
}

function hideSaveError() {
  $('save-error')?.classList.add('hidden');
  clearTimeout(saveErrorTimer);
  saveErrorTimer = null;
}

function handleContextLost() {
  if (mode === 'diagnostic') return;
  diagnosticReturn = {
    mode,
    zoneIdx: session?.zoneIdx ?? gameState.resumeZone(),
    intent: session?.intent || 'resume',
  };
  lastDiagnostic = {
    title: 'SEGNALE VIDEO PERSO',
    text: 'Il contesto WebGL è stato interrotto durante la sessione. I progressi sono al sicuro nei checkpoint; puoi riprovare a ricreare il motore 3D oppure consultare il manuale 2D.',
    detail: 'WEBGL CONTEXT LOST · il canvas non è più collegato al renderer.',
  };
  if (session?.active) session.setPaused(true);
  showDiagnosticScreen();
}

function showDiagnosticScreen() {
  if (!lastDiagnostic) {
    lastDiagnostic = {
      title: 'DIAGNOSTICA DI BORDO',
      text: 'Il motore grafico non è disponibile. Puoi riprovare o consultare il manuale 2D.',
      detail: 'Nessun dettaglio tecnico disponibile.',
    };
  }
  mode = 'diagnostic';
  hud.hide();
  $('touch')?.classList.add('hidden');
  $('diag-title').textContent = lastDiagnostic.title;
  $('diag-text').textContent = lastDiagnostic.text;
  $('diag-detail').textContent = lastDiagnostic.detail || '';
  hideScreens();
  showScreen('screen-diagnostic');
  audio.setMusicMode('menu');
}

function retryRuntime() {
  const returnState = diagnosticReturn;
  diagnosticReturn = null;
  lastDiagnostic = null;
  if (session) { try { session.stop(); } catch (err) { console.warn(err); } }
  try { engine?.dispose?.(); } catch (err) { console.warn(err); }
  engine = null;
  session = null;
  cinematics = null;
  briefing = null;
  booted = false;
  bootReadyCallback = () => {
    if (returnState?.mode === 'playing') {
      startZone(returnState.zoneIdx, {
        intent: returnState.intent,
        restoreHull: returnState.intent !== 'replay',
      });
      return;
    }
    if (returnState?.mode === 'finale') { showFinaleScreen(); return; }
    if (returnState?.mode === 'briefing' || returnState?.mode === 'cinematic') { continueMission(); return; }
    // Checkpoint, pausa, mappa e menu rientrano dal menu: il checkpoint è già
    // persistito e «Continua» ricostruisce il percorso corretto.
    showMenu();
  };
  tryBoot();
}

/* ---------------- MENU ---------------- */
function showMenu() {
  simulator.close();
  mode = 'menu';
  bindingCapture = null;
  input.enabled = true;
  manualPreLaunch = false;
  briefing.cancel();
  command.close();
  if (session.active) session.stop();
  session.hideWorld();
  hud.hide();
  $('touch')?.classList.add('hidden');
  $('modal')?.classList.add('hidden');
  $('cinematic')?.classList.add('hidden');
  hideScreens();
  engine.showMenuScene(true);
  engine.menuActive = true;
  engine.scene.fog.color.setHex(0x040a16);
  engine.scene.fog.density = 0.00035;
  engine.setMenuCosmetics(gameState.data.cosmetics);
  engine.mars.visible = false;
  showScreen('screen-menu');
  updateMenuInfo();
  audio.setMusicMode('menu');
  audio.setEngine(0, false, false);
}

function updateMenuInfo() {
  const data = gameState.data;
  const has = gameState.hasProgress;
  const zone = ZONES[Math.min(data.zone, ZONES.length - 1)];
  $('menu-nickname').textContent = gameState.nickname;
  $('menu-zone').textContent = has ? zone.name : 'NON INIZIATA';
  $('menu-progress').textContent = `${Math.round((Math.min(TOTAL_CHECKPOINTS, data.checkpoint) / TOTAL_CHECKPOINTS) * 100)}%`;
  $('menu-progress-fill').style.width = `${(Math.min(TOTAL_CHECKPOINTS, data.checkpoint) / TOTAL_CHECKPOINTS) * 100}%`;
  $('menu-checkpoint').textContent = `${data.checkpoint} / ${TOTAL_CHECKPOINTS}`;
  $('menu-crystals').textContent = data.resources.crystals;
  $('menu-data').textContent = data.resources.data;
  $('menu-continue-info').textContent = has
    ? (data.chapter1Complete ? 'FINALE' : `CP ${data.checkpoint} / ${TOTAL_CHECKPOINTS}`)
    : '—';
  const continueLabel = document.querySelector('[data-action="continue"] span');
  if (continueLabel) continueLabel.textContent = data.chapter1Complete ? 'RIVEDI IL FINALE' : 'CONTINUA';
  $('menu-note').textContent = !has
    ? 'Nessun salvataggio. Avvia una nuova missione per iniziare.'
    : data.chapter1Complete
      ? 'Capitolo 1 completato. Il segnale continua oltre Giove.'
      : `Missione in corso · settore ${zone.name} · ${data.science.length} scoperte archiviate.`;
  const contBtn = document.querySelector('[data-action="continue"]');
  if (contBtn) contBtn.disabled = !has;
  $('credits-nickname').textContent = gameState.nickname;
}

function newMission() {
  mode = 'menu';
  showScreen('screen-nickname');
  const field = $('nickname-input');
  field.value = gameState.nickname === 'COMANDANTE' ? '' : gameState.nickname;
  $('nickname-hint').classList.remove('error');
  $('nickname-hint').textContent = '2–14 caratteri · lettere, numeri, trattino, underscore';
  window.setTimeout(() => field.focus(), 120);
  audio.setMusicMode('menu');
}

function startMission() {
  const raw = ($('nickname-input').value || '').trim().toUpperCase();
  if (!/^[A-Z0-9_-]{2,14}$/.test(raw)) {
    $('nickname-hint').classList.add('error');
    $('nickname-hint').textContent = 'Nominativo non valido: usa 2–14 caratteri tra lettere, numeri, - e _.';
    $('nickname-input').focus();
    audio.sfx('error');
    return;
  }
  gameState.startMission(raw);
  updateMenuInfo();
  if (!gameState.data.manualSeen) {
    openManual('prelaunch', true);
    return;
  }
  launchMission(raw);
}

function launchMission(raw = gameState.nickname) {
  simulator.close();
  gameState.data.manualSeen = true;
  gameState.save();
  if (session.active) session.stop();
  hideScreens();
  hud.hide();
  $('touch')?.classList.add('hidden');
  mode = 'cinematic';
  audio.init();
  audio.applyVolumes(gameState.data.settings);
  // Il filmato introduttivo non è volo: usa la partitura epica, senza motori.
  audio.setMusicMode('menu');
  audio.setEngine(0, false, false);
  cinematics.startIntro(raw, () => startZone(0));
}

function continueMission() {
  if (!gameState.hasProgress) { newMission(); return; }
  const plan = gameState.resumePlan();
  if (plan.kind === 'finale') { showFinaleScreen(); return; }
  if (plan.kind === 'ending') { playEndingSequence(null); return; }
  if (plan.kind === 'briefing-finale') {
    playChapterBriefing(6, () => playEndingSequence(null));
    return;
  }
  if (plan.kind === 'briefing') {
    playChapterBriefing(plan.chapter, () => startZone(plan.zone, { intent: 'resume' }));
    return;
  }
  startZone(plan.zone, { intent: 'resume' });
}

/* ---------------- CHAPITERS ---------------- */
function openChapters() {
  mode = 'menu';
  renderChapters();
  showScreen('screen-chapters');
}

function renderChapters() {
  const list = $('chapters-list');
  if (!list) return;
  list.innerHTML = ZONES.map((z, i) => {
    const unlocked = gameState.isZoneUnlocked(i);
    const stars = gameState.data.zoneStars[i] || 0;
    return `<div class="chapter ${unlocked ? '' : 'locked'}" data-zone="${i}">
      <div class="ch-num">SETTORE ${String(i + 1).padStart(2, '0')}</div>
      <div>
        <div class="ch-name">${z.title.toUpperCase()}</div>
        <div class="ch-desc">${z.tagline}</div>
      </div>
      <div class="ch-foot"><span>${(z.length / 100).toFixed(0)} KM</span>${starHtml(stars)}</div>
      ${unlocked ? '' : '<span class="lock">BLOCCATO</span>'}
    </div>`;
  }).join('');
}

/* ---------------- GIOCO ---------------- */
function startZone(zoneIdx, options = {}) {
  briefing.cancel();
  command.close();
  const intent = options.intent || 'resume';
  if (intent !== 'replay') {
    gameState.ensureNarrative().chapter = Math.max(1, Math.min(6, zoneIdx + 1));
    gameState.save();
  }
  mode = 'playing';
  hideScreens();
  $('modal')?.classList.add('hidden');
  $('cinematic')?.classList.add('hidden');
  engine.menuActive = false;
  engine.menuGroup.visible = false;
  engine.mars.visible = !!ZONES[zoneIdx]?.mars;
  session.start(zoneIdx, null, { intent, restoreHull: !!options.restoreHull, seed: options.seed });
  const q = resolveQuality(gameState.data.settings.quality);
  session.world.setQuality(q);
  audio.init();
  audio.applyVolumes(gameState.data.settings);
  audio.setMusicMode('ambient');
  audio.sfx('checkpoint');
}

function showPauseScreen() {
  if (!session.active) { showMenu(); return; }
  mode = 'paused';
  session.setPaused(true);
  hud.hide();
  showScreen('screen-pause');
  $('touch')?.classList.add('hidden');
  $('pause-info').innerHTML = `
    PILOTA <b>${gameState.nickname}</b><br>
    SETTORE <b>${session.zone.name}</b><br>
    AVANZAMENTO <b>${Math.round(session.missionProgress * 100)}%</b><br>
    TEMPO <b>${formatTime(session.zoneTime)}</b><br>
    INTEGRITÀ <b>${Math.round(session.ship.hull)}%</b>`;
  audio.sfx('ui');
}

function togglePause(paused) {
  if (paused && mode === 'playing') {
    showPauseScreen();
  } else if (!paused && mode === 'paused') {
    hideScreens();
    hud.show();
    mode = 'playing';
    session.setPaused(false);
    audio.sfx('ui');
  }
}

function showCheckpoint(payload) {
  lastCheckpointPayload = payload;
  mode = 'checkpoint';
  if (session?.active) session.setPaused(true);
  hud.hide();
  $('touch')?.classList.add('hidden');
  $('cp-kicker').textContent = payload.replay
    ? `REPLAY · CHECKPOINT ${String(payload.zoneIdx + 1).padStart(2, '0')}`
    : `CHECKPOINT ${String(payload.zoneIdx + 1).padStart(2, '0')} RAGGIUNTO`;
  $('cp-title').textContent = payload.zone.checkpoint.name;
  $('cp-text').textContent = fmt(payload.zone.checkpoint.text, gameState.nickname);
  $('cp-stars').innerHTML = starHtml(payload.stars);
  const bestTime = payload.bestTime ?? payload.time;
  $('cp-stats').innerHTML = `
    <div><span>INTEGRITÀ SCAFO</span><b>${Math.round(payload.integrity * 100)}%</b></div>
    <div><span>SCANSIONI</span><b>${payload.scans}</b></div>
    <div><span>ASTEROIDI EVITATI</span><b>${payload.avoided}</b></div>
    <div><span>TEMPO SETTORE</span><b>${formatTime(payload.time)}</b></div>
    <div><span>MIGLIOR TEMPO</span><b>${formatTime(bestTime)}</b></div>
    <div><span>DISTANZA</span><b>${(payload.distance / 100).toFixed(1)} KM</b></div>
    <div><span>MISSIONE</span><b>${Math.round((Math.min(TOTAL_CHECKPOINTS, gameState.data.checkpoint) / TOTAL_CHECKPOINTS) * 100)}%</b></div>`;
  const prog = (Math.min(TOTAL_CHECKPOINTS, gameState.data.checkpoint) / TOTAL_CHECKPOINTS) * 100;
  $('cp-progress-fill').style.width = `${prog}%`;
  $('cp-progress').textContent = `${Math.round(prog)}%`;
  $('cp-sector').textContent = payload.zone.name;
  const next = ZONES[payload.zoneIdx + 1];
  $('cp-next').textContent = next ? next.checkpoint.name : 'ORIGINE';
  $('cp-distance').textContent = next ? `${(next.length / 100).toFixed(0)} KM` : '—';
  $('cp-crystals').textContent = gameState.data.resources.crystals;
  $('cp-data').textContent = gameState.data.resources.data;
  const note = $('cp-note');
  if (note) {
    if (payload.saveError) {
      note.textContent = 'SALVATAGGIO NON RIUSCITO · NESSUN PROGRESSO SCRITTO. RIPROVA PRIMA DI CONTINUARE.';
      note.classList.add('danger-text');
    } else if (payload.replay) {
      note.textContent = 'REPLAY · NESSUN PREMIO DUPLICATO. STELLE E TEMPO MIGLIORI SONO CONSERVATI.';
      note.classList.remove('danger-text');
    } else {
      note.textContent = payload.reward
        ? 'CHECKPOINT SALVATO · RICOMPENSA REGISTRATA NELLA STESSA TRANSAZIONE.'
        : 'CHECKPOINT SALVATO · RICOMPENSA GIÀ INCASSATA IN PRECEDENZA.';
      note.classList.remove('danger-text');
    }
  }
  const retrySave = $('cp-retry-save');
  if (retrySave) retrySave.classList.toggle('hidden', !payload.saveError);
  const abortBtn = document.querySelector('[data-action="cp-abort"]');
  if (abortBtn) {
    abortBtn.textContent = payload.saveError
      ? 'TORNA AL MENU SENZA SALVARE'
      : payload.replay
        ? 'TORNA AL MENU'
        : 'SALVA E TORNA AL MENU';
  }
  const continueBtn = document.querySelector('[data-action="continue-mission"]');
  if (continueBtn) {
    continueBtn.disabled = !!payload.saveError;
    const label = continueBtn.querySelector('span') || continueBtn;
    label.textContent = payload.replay ? 'TORNA AL MENU' : 'CONTINUA MISSIONE';
  }
  showScreen('screen-checkpoint');
  audio.sfx('checkpoint');
}

function showGameOver(summary) {
  mode = 'dead';
  lastRunSummary = summary;
  hud.hide();
  $('touch')?.classList.add('hidden');
  $('gameover-text').textContent = fmt(
    `Comandante {name}, lo scafo ha ceduto. La scatola nera è stata recuperata dalla base di controllo. È possibile riprendere la missione dall'ultimo checkpoint raggiunto.`,
    gameState.nickname,
  );
  $('gameover-stats').innerHTML = `
    <div><span>SETTORE</span><b>${summary.zoneName}</b></div>
    <div><span>AVANZAMENTO</span><b>${summary.progress}%</b></div>
    <div><span>ASTEROIDI EVITATI</span><b>${summary.avoided}</b></div>
    <div><span>SCANSIONI</span><b>${summary.scans}</b></div>
    <div><span>TEMPO</span><b>${formatTime(summary.time)}</b></div>
    <div><span>INTEGRITÀ</span><b>${summary.integrity}%</b></div>`;
  showScreen('screen-gameover');
  audio.setMusicMode('menu');
  audio.sfx('error');
}

function retryCheckpoint() {
  const z = Math.min(ZONES.length - 1, session.zoneIdx);
  startZone(z, {
    intent: session.intent || 'resume',
    restoreHull: session.intent !== 'replay',
  });
}

/* ---------------- SISTEMA NARRATIVO ---------------- */
function playChapterBriefing(chapter, after, opts = {}) {
  const ch = Math.max(1, Math.min(6, chapter));
  if (session.active) session.setPaused(true);
  hud.hide();
  $('touch')?.classList.add('hidden');
  hideScreens();
  mode = 'briefing';
  audio.setMusicMode('menu');
  audio.sfx('ui');
  briefing.start(ch, {
    nickname: gameState.nickname,
    replay: !!opts.replay,
    snapshot: narrativeSnapshot(gameState),
    onDone: () => {
      hideScreens();
      after?.();
    },
  });
}

function replayChapterBriefing(chapter) {
  playChapterBriefing(chapter, () => openCommandCenter(commandReturn), { replay: true });
}

function handleMissionComplete(payload) {
  lastCheckpointPayload = payload;
  if (!gameState.hasBriefing(6)) {
    playChapterBriefing(6, () => playEndingSequence(payload));
  } else {
    playEndingSequence(payload);
  }
}

function continueAfterCheckpoint() {
  const payload = lastCheckpointPayload;
  if (payload?.saveError) { audio.sfx('error'); return; }
  if (payload?.replay) { showMenu(); return; }
  const chapter = payload ? Math.min(6, payload.zoneIdx + 1) : 1;
  if (payload && !gameState.hasBriefing(chapter)) {
    playChapterBriefing(chapter, () => {
      hideScreens();
      session.continueFromCheckpoint();
      mode = 'playing';
      hud.show();
    });
    return;
  }
  hideScreens();
  session.continueFromCheckpoint();
  mode = 'playing';
}

function openCommandCenter(returnTo = 'pause') {
  commandReturn = returnTo;
  if (session.active) session.setPaused(true);
  hud.hide();
  $('touch')?.classList.add('hidden');
  hideScreens();
  showScreen('screen-command');
  mode = 'command';
  // L'ingresso 2D riusa il fotogramma d'arrivo del corridoio: la sala non
  // appare più come un taglio netto dopo il briefing.
  const arrivalFrame = briefing?.captureArrivalFrame?.() || null;
  command.open(arrivalFrame);
  audio.sfx('ui');
}

function closeCommandCenter() {
  command.close();
  if (commandReturn === 'pause' && session.active) { showPauseScreen(); return; }
  if (commandReturn === 'checkpoint') { mode = 'checkpoint'; showScreen('screen-checkpoint'); return; }
  if (commandReturn === 'finale') { showFinaleScreen(); return; }
  showMenu();
}

/* ---------------- HANGAR ---------------- */
function openHangar(context = 'menu', returnTo = 'menu') {
  if (session.active) session.setPaused(true);
  hangarReturn = returnTo;
  mode = 'hangar';
  hud.hide();
  $('touch')?.classList.add('hidden');
  showScreen('screen-hangar');
  hangar.open(context);
  audio.sfx('ui');
}

function closeHangar() {
  hangar.close();
  if (hangarReturn === 'pause') { showPauseScreen(); return; }
  if (hangarReturn === 'checkpoint') { mode = 'checkpoint'; showScreen('screen-checkpoint'); return; }
  showMenu();
}

function handleHangarChange(what) {
  engine.setMenuCosmetics(gameState.data.cosmetics);
  if (session.active) session.ship.applyCosmetics(gameState.data.cosmetics);
  if (what === 'purchase') audio.sfx('checkpoint');
  else audio.sfx('click');
}

/* ---------------- ARCHIVIO ---------------- */
function openArchive(tab = 'science', returnTo = 'menu') {
  archiveReturn = returnTo;
  archiveTab = tab;
  if (returnTo === 'pause' && session.active) session.setPaused(true);
  hideScreens();
  showScreen('screen-archive');
  mode = 'archive';
  renderArchive(tab);
  audio.sfx('ui');
}

function renderArchive(tab) {
  archiveTab = tab;
  document.querySelectorAll('[data-archive]').forEach((t) => t.classList.toggle('active', t.dataset.archive === tab));
  const items = $('archive-items');
  const detail = $('archive-detail');
  if (!items || !detail) return;

  if (tab === 'comms') {
    const log = gameState.data.commsLog || [];
    items.innerHTML = log.length
      ? log.slice().reverse().map((entry, revIdx) => {
        const idx = log.length - 1 - revIdx;
        return `<div class="arc-item" data-comm-index="${idx}">
          <div class="ai-kind">${entry.speaker} · ${entry.zone || 'MISSIONE'}</div>
          <div class="ai-title">${entry.text.length > 78 ? `${entry.text.slice(0, 77)}…` : entry.text}</div>
        </div>`;
      }).join('')
      : '<div class="ad-empty">Nessuna comunicazione registrata. La base e Orion parleranno durante la missione.</div>';
    detail.innerHTML = '<div class="ad-empty">Seleziona una comunicazione per riascoltarla.</div>';
    return;
  }

  if (tab === 'briefing') {
    const seen = gameState.ensureNarrative().briefingsSeen;
    items.innerHTML = CHAPTER_TITLES.map((title, idx) => {
      const ch = idx + 1;
      const has = seen.includes(ch);
      return `<div class="arc-item ${has ? '' : 'locked'}" data-arc-briefing="${ch}">
        <div class="ai-kind">CAPITOLO ${String(ch).padStart(2, '0')} · BRIEFING</div>
        <div class="ai-title">${title}</div>
        <div class="mc-note">${has ? 'ARCHIVIATO · RIVEDI' : 'NON ANCORA VISUALIZZATO'}</div>
      </div>`;
    }).join('');
    detail.innerHTML = '<div class="ad-empty">Seleziona un briefing per rileggere la trascrizione e rivedere la sequenza.</div>';
    return;
  }

  if (tab === 'stats') {
    items.innerHTML = ZONES.map((z, i) => `
      <div class="arc-item" data-zone-stat="${i}">
        <div class="ai-kind">SETTORE ${String(i + 1).padStart(2, '0')}</div>
        <div class="ai-title">${z.title}</div>
        <div>${starHtml(gameState.data.zoneStars[i] || 0)}</div>
      </div>`).join('');
    const s = gameState.data.stats;
    const stars = gameState.data.zoneStars.reduce((a, b) => a + b, 0);
    detail.innerHTML = `
      <div class="ad-kind">RAPPORTO FINALE DI MISSIONE</div>
      <h3>Statistiche di ${gameState.nickname}</h3>
      <div class="stat-grid">
        <div class="stat-cell"><span>DISTANZA PERCORSA</span><b>${(s.distance).toFixed(1)} KM</b></div>
        <div class="stat-cell"><span>TEMPO DI VOLO</span><b>${formatTime(s.time)}</b></div>
        <div class="stat-cell"><span>ASTEROIDI EVITATI</span><b>${s.avoided}</b></div>
        <div class="stat-cell"><span>COLLISIONI</span><b>${s.collisions}</b></div>
        <div class="stat-cell"><span>SCANSIONI</span><b>${s.scans}</b></div>
        <div class="stat-cell"><span>REGISTRAZIONI</span><b>${s.logsFound} / ${LOGS.length}</b></div>
        <div class="stat-cell"><span>CRISTALLI RACCOLTI</span><b>${s.crystals}</b></div>
        <div class="stat-cell"><span>CARICHE NUCLEARI</span><b>${s.nukesFired}</b></div>
        <div class="stat-cell"><span>MISSIONI AVVIATE</span><b>${s.runs}</b></div>
        <div class="stat-cell"><span>PERDITE DI SEGNALE</span><b>${s.deaths}</b></div>
        <div class="stat-cell"><span>STELLE TOTALI</span><b>${stars} / ${ZONES.length * 3}</b></div>
        <div class="stat-cell"><span>SCOPERTE</span><b>${gameState.data.science.length} / ${SCIENCE.length}</b></div>
      </div>`;
    return;
  }

  const fragments = gameState.ensureNarrative().fragments || [];
  const source = tab === 'science' ? SCIENCE : [...LOGS, ...fragments];
  const unlocked = tab === 'science' ? gameState.data.science : gameState.data.logs;
  items.innerHTML = source.map((entry) => {
    const isFragment = tab === 'logs' && !LOGS.some((l) => l.id === entry.id);
    const isOpen = isFragment || unlocked.includes(entry.id);
    return `<div class="arc-item ${isOpen ? '' : 'locked'}" data-arc-id="${entry.id}" data-arc-kind="${tab}">
      <div class="ai-kind">${isOpen ? entry.kind : 'DATI NON ACQUISITI'}</div>
      <div class="ai-title">${isOpen ? entry.title : '— — —'}</div>
    </div>`;
  }).join('');
  detail.innerHTML = '<div class="ad-empty">Seleziona una voce per leggerne il contenuto.</div>';
}

function showCommsEntry(index) {
  const entries = gameState.data.commsLog || [];
  const entry = entries[index];
  if (!entry) return;
  document.querySelectorAll('#archive-items .arc-item').forEach((el) => el.classList.toggle('active', Number(el.dataset.commIndex) === index));
  const detail = $('archive-detail');
  detail.innerHTML = `
    <div class="ad-kind">COMUNICAZIONE · ${entry.speaker}</div>
    <h3>${entry.zone || 'MISSIONE A.F.-01'}</h3>
    <p>${entry.text}</p>
    <button class="btn" data-replay-comms="${index}">RIASCOLTA</button>
    <div class="mc-note">ARCHIVIATA · ${new Date(entry.at || Date.now()).toLocaleString('it-IT')}</div>`;
  audio.sfx('comms');
}

function showArchiveEntry(id, kind) {
  if (kind === 'comms') { showCommsEntry(Number(id)); return; }
  const fragments = gameState.ensureNarrative().fragments || [];
  const fragment = kind === 'logs' ? fragments.find((f) => f.id === id) : null;
  const source = kind === 'science' ? SCIENCE : LOGS;
  const unlocked = kind === 'science' ? gameState.data.science : gameState.data.logs;
  const entry = fragment || source.find((e) => e.id === id);
  if (!entry) return;
  document.querySelectorAll('#archive-items .arc-item').forEach((el) => el.classList.toggle('active', el.dataset.arcId === id));
  const detail = $('archive-detail');
  if (!fragment && !unlocked.includes(id)) {
    detail.innerHTML = `<div class="ad-kind">ACCESSO NEGATO</div><h3>Dati non acquisiti</h3><p>Questa voce non è ancora presente nel database. Scansiona i corpi celesti e recupera le registrazioni dai relitti.</p>`;
    return;
  }
  let metaHtml = '';
  let linksHtml = '';
  if (kind === 'logs') {
    const meta = fragment
      ? { sender: 'ARCHIVIO DI BORDO', date: '2167', source: fragment.zone || 'FONTE NON IDENTIFICATA' }
      : recordingMeta(id);
    const links = fragment ? [] : linkedRecordings(id, gameState.data.logs);
    metaHtml = `<div class="cc-meta-grid">
      <div><span>MITTENTE</span><b>${meta.sender}</b></div>
      <div><span>DATA</span><b>${meta.date}</b></div>
      <div><span>PROVENIENZA</span><b>${meta.source}</b></div>
    </div>`;
    linksHtml = links.length
      ? `<div class="cc-links"><span>COLLEGAMENTI</span>${links.map((l) => `<b class="${l.unlocked ? '' : 'locked'}">${l.title}</b>`).join('')}</div>`
      : '';
  }
  detail.innerHTML = `
    <div class="ad-kind">${entry.kind}</div>
    <h3>${entry.title}</h3>
    ${metaHtml}
    <p>${entry.text}</p>
    ${entry.meaning ? `<p class="ad-meaning">SIGNIFICATO — ${entry.meaning}</p>` : ''}
    ${linksHtml}
    ${kind === 'logs' ? `<div class="cc-actions"><button class="btn" data-replay-log="${entry.id}">RIASCOLTA</button></div>` : ''}
    <div class="mc-note">ARCHIVIATO · A.D. 2167 · MISSIONE A.F.-01</div>`;
  audio.sfx('click');
}

function showArchiveBriefing(ch) {
  const n = gameState.ensureNarrative();
  const seen = n.briefingsSeen.includes(ch);
  const stored = n.transcripts?.[String(ch)];
  const lines = seen
    ? (Array.isArray(stored) && stored.length ? stored : briefingTranscript(ch, narrativeSnapshot(gameState)))
    : [];
  document.querySelectorAll('#archive-items .arc-item').forEach((el) => el.classList.toggle('active', Number(el.dataset.arcBriefing) === ch));
  const detail = $('archive-detail');
  if (!seen) {
    detail.innerHTML = `<div class="ad-kind">BRIEFING · CAPITOLO ${String(ch).padStart(2, '0')}</div><h3>Non ancora visualizzato</h3><p>Questo briefing non è presente nell'archivio. Verrà registrato al termine del settore corrispondente.</p>`;
    return;
  }
  detail.innerHTML = `
    <div class="ad-kind">TRASCRIZIONE · CAPITOLO ${String(ch).padStart(2, '0')}</div>
    <h3>${CHAPTER_TITLES[ch - 1]}</h3>
    <div class="cc-transcript">${lines.map((b) => `<p class="cc-line"><span>${b.section}</span>${fmt(b.text, gameState.nickname)}</p>`).join('')}</div>
    <div class="cc-actions"><button class="btn primary" data-replay-briefing="${ch}">RIVEDI IL BRIEFING</button></div>
    <div class="mc-note">ARCHIVIATO · A.D. 2167 · ORION A.I. DI BORDO</div>`;
  audio.sfx('comms');
}

function closeArchive() {
  if (archiveReturn === 'pause') {
    if (session.active) showPauseScreen();
    else showMenu();
    return;
  }
  if (archiveReturn === 'finale') { showFinaleScreen(); return; }
  showMenu();
}

/* ---------------- IMPOSTAZIONI ---------------- */
function openSettings(returnTo = 'menu') {
  settingsReturn = returnTo;
  const s = gameState.data.settings;
  $('vol-music').value = Math.round(s.music * 100);
  $('vol-sfx').value = Math.round(s.sfx * 100);
  $('vol-comms').value = Math.round(s.comms * 100);
  $('out-music').textContent = `${Math.round(s.music * 100)}%`;
  $('out-sfx').textContent = `${Math.round(s.sfx * 100)}%`;
  $('out-comms').textContent = `${Math.round(s.comms * 100)}%`;
  $('quality').value = s.quality;
  $('invert-y').checked = !!s.invertY;
  $('reduced-motion').checked = !!s.reducedMotion;
  $('setting-nickname').value = gameState.nickname;
  renderKeybindings();
  if (returnTo === 'pause' && session.active) session.setPaused(true);
  showScreen('screen-settings');
  mode = 'settings';
  audio.sfx('ui');
}

function saveSettings() {
  const s = gameState.data.settings;
  s.music = Number($('vol-music').value) / 100;
  s.sfx = Number($('vol-sfx').value) / 100;
  s.comms = Number($('vol-comms').value) / 100;
  s.quality = $('quality').value;
  s.invertY = $('invert-y').checked;
  s.reducedMotion = $('reduced-motion').checked;
  const nickRaw = ($('setting-nickname').value || '').trim().toUpperCase();
  if (/^[A-Z0-9_-]{2,14}$/.test(nickRaw)) gameState.nickname = nickRaw;
  gameState.save();
  input.setBindings(s.bindings);
  applyMotionPreference();
  renderManual();
  renderTutorialKeys();
  audio.applyVolumes(s);
  audio.setMusicMode(mode === 'playing' ? 'ambient' : 'menu');
  const q = resolveQuality(s.quality);
  engine.setQuality(q);
  session.world.setQuality(q);
  updateMenuInfo();
  closeSettings();
}

function closeSettings() {
  bindingCapture = null;
  input.enabled = true;
  audio.applyVolumes(gameState.data.settings);
  if (settingsReturn === 'pause') {
    if (session.active) showPauseScreen();
    else showMenu();
    return;
  }
  showMenu();
}

/* ---------------- MAPPA ---------------- */
function openMap(returnTo = 'playing') {
  mapReturn = returnTo;
  if (session.active) session.setPaused(true);
  hud.hide();
  $('touch')?.classList.add('hidden');
  const active = session.active;
  const zoneIdx = active ? session.zoneIdx : Math.min(ZONES.length - 1, gameState.data.checkpoint);
  const zone = ZONES[zoneIdx];
  const zoneProgress = active ? session.progress : 0;
  const missionProgress = active
    ? session.missionProgress
    : Math.min(1, gameState.data.checkpoint / TOTAL_CHECKPOINTS);
  const totalLength = ZONES.reduce((sum, z) => sum + z.length, 0);
  const traveled = active
    ? session.zoneOffset(session.zoneIdx) + session.ship.distance
    : Math.min(totalLength, gameState.data.stats.distance * 100);
  const remaining = Math.max(0, totalLength - traveled);
  const jupiterStart = ZONES.slice(0, 4).reduce((sum, z) => sum + z.length, 0);
  const jupiterText = traveled < jupiterStart
    ? `${((jupiterStart - traveled) / 100).toFixed(0)} KM`
    : 'SETTORE ATTUALE';
  const marsText = `${(traveled / 100).toFixed(0)} KM ALLE SPALLE`;
  mapView.open({
    zoneIdx,
    zoneProgress,
    missionProgress,
    checkpoint: gameState.data.checkpoint,
    world: active ? session.world : null,
    hazards: active ? session.hazards : null,
    distanceTraveled: traveled,
    distanceRemaining: remaining,
    totalLength,
    nextObjective: zone.objective,
    nextObjectiveDetail: zone.objectiveDetail,
  });
  $('map-progress-fill').style.width = `${Math.round(missionProgress * 100)}%`;
  $('map-progress').textContent = `${Math.round(missionProgress * 100)}%`;
  $('map-sector').textContent = zone.name;
  $('map-position').textContent = active ? `${(zoneProgress * 100).toFixed(0)}% DEL SETTORE` : 'ULTIMO SALVATAGGIO';
  $('map-traveled').textContent = `${(traveled / 100).toFixed(0)} KM`;
  $('map-remaining').textContent = `${(remaining / 100).toFixed(0)} KM`;
  $('map-mars').textContent = marsText;
  $('map-jupiter').textContent = jupiterText;
  $('map-next').textContent = zone.checkpoint.name;
  $('map-objective').textContent = zone.objective;
  $('map-objective-detail').textContent = zone.objectiveDetail || '';
  $('map-dest').textContent = 'ORIGINE DEL SEGNALE';
  $('map-note').textContent = active
    ? `Comandante ${gameState.nickname}, la posizione si aggiorna in tempo reale. Prossima stazione: ${zone.checkpoint.name}.`
    : 'Mappa del salvataggio. Avvia la missione per visualizzare la posizione in tempo reale.';
  showScreen('screen-map');
  mode = 'map';
  audio.sfx('ui');
}

function closeMap() {
  if (mapReturn === 'playing' && session.active) {
    hideScreens();
    hud.show();
    mode = 'playing';
    session.setPaused(false);
    return;
  }
  if (mapReturn === 'command') { openCommandCenter(commandReturn); return; }
  if (mapReturn === 'pause') {
    if (session.active) showPauseScreen();
    else showMenu();
    return;
  }
  if (mapReturn === 'finale') { showFinaleScreen(); return; }
  showMenu();
}

/* ---------------- FINALE ---------------- */
function playEndingSequence(payload) {
  finalePayload = payload;
  const snap = narrativeSnapshot(gameState);
  if (session.active) session.stop();
  hud.hide();
  hideScreens();
  $('touch')?.classList.add('hidden');
  mode = 'cinematic';
  audio.init();
  audio.setMusicMode('ending');
  cinematics.startEnding(gameState.nickname, () => showFinaleScreen(), {
    deep: isDeepDiscovery(),
    extraBeats: finaleVariants(snap),
  });
}

function isDeepDiscovery() {
  return gameState.data.science.length >= 6 && gameState.data.logs.length >= 3;
}

function showFinaleScreen() {
  if (!gameState.data.endingSeen) gameState.markEndingSeen();
  mode = 'finale';
  hideScreens();
  hud.hide();
  cinematics.hold();
  const data = gameState.data;
  const stars = data.zoneStars.reduce((a, b) => a + b, 0);
  const deep = isDeepDiscovery();
  $('finale-title').textContent = 'ORIGINE';
  $('finale-kicker').textContent = deep ? 'CAPITOLO 1 · SCOPERTA COMPLETA' : 'CAPITOLO 1 · COMPLETATO';
  const snap = narrativeSnapshot(gameState);
  const base = deep
    ? fmt(
      `Comandante {name}, ha ascoltato tutte le voci che la fascia conservava. La missione A.F.-01 è conclusa, ma ciò che ha scoperto cambia la storia dell'esplorazione umana: il Faro puntava verso la Terra, ma non era un ordine. Era un invito. E oltre Giove, qualcuno ha risposto.`,
      gameState.nickname,
    )
    : fmt(
      `Comandante {name}, la missione A.F.-01 è conclusa. La struttura resta in silenzio oltre Giove, e il segnale che vi ha condotto fin qui puntava verso la Terra, ma non era un ordine: era un invito rivolto a chi sapeva ascoltare. E voi avete ascoltato.`,
      gameState.nickname,
    );
  const archiveLine = snap.logsCount >= 5
    ? ` Le registrazioni recuperate (${snap.logsCount} su ${LOGS.length}) ricostruiscono una parte considerevole degli eventi precedenti.`
    : snap.logsCount > 0
      ? ` Le registrazioni recuperate (${snap.logsCount} su ${LOGS.length}) aggiungono prospettive, ma la storia resta incompleta.`
      : ' Nessuna registrazione è stata recuperata: alcune informazioni rimangono inaccessibili.';
  $('finale-text').textContent = base + archiveLine;
  $('finale-stats').innerHTML = `
    <div class="stat-cell"><span>DISTANZA PERCORSA</span><b>${data.stats.distance.toFixed(0)} KM</b></div>
    <div class="stat-cell"><span>TEMPO DI MISSIONE</span><b>${formatTime(data.stats.time)}</b></div>
    <div class="stat-cell"><span>ASTEROIDI EVITATI</span><b>${data.stats.avoided}</b></div>
    <div class="stat-cell"><span>SCANSIONI</span><b>${data.stats.scans}</b></div>
    <div class="stat-cell"><span>SCOPERTE</span><b>${data.science.length} / ${SCIENCE.length}</b></div>
    <div class="stat-cell"><span>REGISTRAZIONI</span><b>${data.logs.length} / ${LOGS.length}</b></div>
    <div class="stat-cell"><span>STELLE</span><b>${stars} / ${ZONES.length * 3}</b></div>
    <div class="stat-cell"><span>CRISTALLI</span><b>${data.resources.crystals}</b></div>`;
  showScreen('screen-finale');
  audio.setMusicMode('ending');
}

/* ---------------- MODALE ---------------- */
function infoModal(title, text) {
  $('modal-title').textContent = title;
  $('modal-text').textContent = text;
  $('modal-actions').innerHTML = '<button class="btn primary" id="modal-ok">CHIUDI</button>';
  $('modal').classList.remove('hidden');
  $('modal-ok').onclick = () => $('modal').classList.add('hidden');
}

function confirmModal(title, text, label, onConfirm) {
  $('modal-title').textContent = title;
  $('modal-text').textContent = text;
  const actions = $('modal-actions');
  actions.innerHTML = `<button class="btn" id="modal-cancel">ANNULLA</button><button class="btn danger" id="modal-ok">${label}</button>`;
  $('modal').classList.remove('hidden');
  $('modal-cancel').onclick = () => $('modal').classList.add('hidden');
  $('modal-ok').onclick = () => {
    $('modal').classList.add('hidden');
    onConfirm();
  };
}

/* ---------------- AZIONI ---------------- */
function handleAction(action) {
  switch (action) {
    case 'new-game': newMission(); break;
    case 'continue': continueMission(); break;
    case 'chapters': openChapters(); break;
    case 'menu-manual': openManual('menu'); break;
    case 'hangar': openHangar('menu', 'menu'); break;
    case 'archive': openArchive('science', 'menu'); break;
    case 'settings': openSettings('menu'); break;
    case 'credits': showScreen('screen-credits'); mode = 'menu'; break;
    case 'install-app': promptInstall(); break;
    case 'hud-manual': closeTouchMore(); if (mode === 'playing') openManual('playing'); break;
    case 'pause-archive': openArchive('comms', 'pause'); break;
    case 'pause-manual': openManual('pause'); break;
    case 'cp-manual': openManual('checkpoint'); break;
    case 'close-manual': closeManual(); break;
    case 'manual-start':
      if (manualPreLaunch) {
        manualPreLaunch = false;
        hideScreens();
        launchMission();
      } else closeManual();
      break;
    case 'manual-touch':
      manualTouchView = !manualTouchView;
      renderManual();
      break;
    case 'sim-start': simulator.start(); break;
    case 'sim-reset': simulator.reset(); break;
    case 'sim-pause': simulator.togglePause(); break;
    case 'sim-approach': simulator.press('approach'); break;
    case 'sim-repair': simulator.press('repair'); break;
    case 'touch-more': toggleTouchMore(); break;
    case 'hud-context': handleHudContext(); break;
    case 'reset-bindings':
      bindingCapture = null;
      input.enabled = true;
      gameState.data.settings.bindings = cloneBindings(DEFAULT_BINDINGS);
      gameState.save();
      input.setBindings(gameState.data.settings.bindings);
      renderKeybindings();
      renderManual();
      renderTutorialKeys();
      audio.sfx('click');
      break;
    case 'back-menu': showMenu(); break;
    case 'start-mission': startMission(); break;
    case 'close-hangar': closeHangar(); break;
    case 'back-from-archive': closeArchive(); break;
    case 'back-settings': closeSettings(); break;
    case 'save-settings': saveSettings(); break;
    case 'reset-save':
      confirmModal(
        'AZZERARE IL SALVATAGGIO?',
        'Tutti i progressi, le risorse, i potenziamenti e le scoperte scientifiche andranno persi. L\'operazione non può essere annullata.',
        'AZZERA TUTTO',
        () => {
          gameState.reset();
          updateMenuInfo();
          showMenu();
        },
      );
      break;
    case 'resume': togglePause(false); break;
    case 'pause-map': openMap('pause'); break;
    case 'pause-hangar': openHangar('checkpoint', 'pause'); break;
    case 'pause-settings': openSettings('pause'); break;
    case 'abort': session.stop(); showMenu(); break;
    case 'continue-mission':
      continueAfterCheckpoint();
      break;
    case 'pause-command': openCommandCenter('pause'); break;
    case 'cp-command': openCommandCenter('checkpoint'); break;
    case 'finale-command': openCommandCenter('finale'); break;
    case 'close-command': closeCommandCenter(); break;
    case 'cp-hangar': openHangar('checkpoint', 'checkpoint'); break;
    case 'cp-abort': session.stop(); showMenu(); break;
    case 'retry-checkpoint': retryCheckpoint(); break;
    case 'cp-retry-save': session.retryCheckpointSave(); break;
    case 'diag-retry': retryRuntime(); break;
    case 'diag-manual': openManual('diagnostic'); break;
    case 'diag-reload': window.location.reload(); break;
    case 'save-error-retry':
      if (gameState.save()) hideSaveError();
      else showSaveError(gameState.lastSaveError);
      break;
    case 'save-error-close': hideSaveError(); break;
    case 'gameover-menu': session.stop(); showMenu(); break;
    case 'close-map': closeMap(); break;
    case 'hud-map': closeTouchMore(); openMap('playing'); break;
    case 'hud-repair': if (mode === 'playing') session.toggleRepair(); break;
    case 'hud-view': closeTouchMore(); if (mode === 'playing') session.toggleCockpit(); break;
    case 'hud-pause': closeTouchMore(); if (mode === 'playing') showPauseScreen(); break;
    case 'skip-cinematic': cinematics.skip(); break;
    case 'replay-ending':
      mode = 'cinematic';
      hideScreens();
      cinematics.startEnding(gameState.nickname, () => showFinaleScreen(), {
        deep: isDeepDiscovery(),
        extraBeats: finaleVariants(narrativeSnapshot(gameState)),
      });
      break;
    case 'finale-archive': openArchive('stats', 'finale'); break;
    case 'finale-stats': openArchive('stats', 'finale'); break;
    case 'finale-menu': showMenu(); break;
    default: break;
  }
}

/* ---------------- EVENTI ---------------- */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  initAudioOnce();
  audio.sfx('ui');
  handleAction(btn.dataset.action);
});

$('chapters-list')?.addEventListener('click', (e) => {
  const card = e.target.closest('.chapter');
  if (!card || card.classList.contains('locked')) return;
  const idx = Number(card.dataset.zone);
  if (!Number.isInteger(idx)) return;
  startZone(idx, { intent: idx < gameState.data.checkpoint ? 'replay' : 'resume' });
});

$('archive-items')?.addEventListener('click', (e) => {
  const item = e.target.closest('.arc-item');
  if (!item) return;
  if (item.dataset.zoneStat != null) return;
  if (item.dataset.commIndex != null) { showCommsEntry(Number(item.dataset.commIndex)); return; }
  if (item.dataset.arcBriefing) { showArchiveBriefing(Number(item.dataset.arcBriefing)); return; }
  if (item.dataset.arcId) showArchiveEntry(item.dataset.arcId, item.dataset.arcKind);
});

$('archive-detail')?.addEventListener('click', (e) => {
  const replayLog = e.target.closest('[data-replay-log]');
  if (replayLog) {
    const id = replayLog.dataset.replayLog;
    const fragments = gameState.ensureNarrative().fragments || [];
    const entry = LOGS.find((l) => l.id === id) || fragments.find((f) => f.id === id);
    if (entry) audio.speak(entry.text, entry.kind);
    return;
  }
  const replay = e.target.closest('[data-replay-briefing]');
  if (replay) {
    const ch = Number(replay.dataset.replayBriefing);
    playChapterBriefing(ch, () => openArchive('briefing', archiveReturn), { replay: true });
    return;
  }
  const btn = e.target.closest('[data-replay-comms]');
  if (!btn) return;
  const entry = gameState.data.commsLog[Number(btn.dataset.replayComms)];
  if (entry) audio.speak(entry.text, entry.speaker);
});

$('keybindings')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-bind]');
  if (!btn) return;
  captureBinding(btn.dataset.bind);
});

document.querySelectorAll('[data-archive]').forEach((tab) => {
  tab.addEventListener('click', () => renderArchive(tab.dataset.archive));
});

let settingsPreview = false;
['music', 'sfx', 'comms'].forEach((key) => {
  const slider = $(`vol-${key}`);
  slider?.addEventListener('input', () => {
    $(`out-${key}`).textContent = `${slider.value}%`;
    settingsPreview = true;
    if (audio.started) {
      audio.applyVolumes({
        music: Number($('vol-music').value) / 100,
        sfx: Number($('vol-sfx').value) / 100,
        comms: Number($('vol-comms').value) / 100,
      });
    }
  });
});

$('nickname-input')?.addEventListener('input', (e) => {
  e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 14);
});
$('nickname-input')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') startMission();
});
$('nickname-input')?.addEventListener('focus', () => { audio.init(); });

window.addEventListener('keydown', (e) => {
  if (bindingCapture) {
    e.preventDefault();
    e.stopPropagation();
    applyCapturedBinding(e.code);
    return;
  }
  if (mode === 'briefing') {
    if (e.code === 'Escape') { e.preventDefault(); briefing.togglePause(); return; }
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); briefing.next(); return; }
    return;
  }
  if (mode === 'command' && e.code === 'Escape') { closeCommandCenter(); return; }
  initAudioOnce();
  const pauseKey = input.codesFor('pause').includes(e.code);
  const mapKey = input.codesFor('map').includes(e.code);
  const helpKey = input.codesFor('help').includes(e.code);
  if (mode === 'playing') {
    if (pauseKey || e.code === 'Escape') showPauseScreen();
    else if (mapKey) openMap('playing');
    else if (helpKey) openManual('playing');
    return;
  }
  if (mode === 'manual') {
    // In addestramento ESC/PAUSA sospende il percorso; CHIUDI esce dal manuale.
    if (pauseKey || e.code === 'Escape') {
      if (!simulator.handleEscape()) closeManual();
    }
    return;
  }
  if (pauseKey || e.code === 'Escape') {
    if (mode === 'paused') togglePause(false);
    else if (mode === 'map') closeMap();
    else if (mode === 'hangar') closeHangar();
    else if (mode === 'settings') closeSettings();
    else if (mode === 'archive') closeArchive();
    else if (mode === 'manual') closeManual();
    else if (mode === 'cinematic') cinematics.skip();
    else if (mode === 'finale') showMenu();
  }
  if (helpKey && (mode === 'paused')) openManual('pause');
});

window.addEventListener('resize', () => {
  cinematics?.resize();
  briefing?.resize();
  if (mode === 'command') command.resize();
  if (mode === 'map') mapView.resize();
  if (mode === 'hangar') hangar.resize();
  if (mode === 'manual') simulator.resize();
});

function initAudioOnce() {
  if (!audio.started) {
    audio.init();
    audio.applyVolumes(gameState.data.settings);
    audio.setMusicMode(mode === 'playing' ? 'ambient' : 'menu');
  }
}

/* ---------------- LOOP ---------------- */
let lastTime = performance.now();
function loop(now) {
  const realDt = Math.min(0.2, (now - lastTime) / 1000 || 0.016);
  const dt = Math.min(0.05, realDt);
  lastTime = now;
  if (mode !== lastLoopMode) {
    lastLoopMode = mode;
    simAccumulator = 0;
  }
  let scene3dMs = 0;

  switch (mode) {
    case 'menu':
      engine.updateMenu(dt);
      engine.updateEnvironment(dt);
      engine.render();
      break;
    case 'playing':
      // Passo fisso: 15, 30 e 60 Hz arrivano alla stessa simulazione. Il
      // catch-up e' limitato per non trasformare un frame lungo in spirale.
      simAccumulator += realDt;
      let steps = 0;
      while (simAccumulator >= FIXED_STEP && steps < MAX_CATCHUP_STEPS && mode === 'playing') {
        session.update(FIXED_STEP);
        simAccumulator -= FIXED_STEP;
        steps += 1;
      }
      if (steps === MAX_CATCHUP_STEPS) simAccumulator = Math.min(simAccumulator, FIXED_STEP);
      {
        const renderStart = performance.now();
        engine.render();
        scene3dMs = performance.now() - renderStart;
        perf.frame(realDt * 1000);
        perf.phase('radar', hud.profile.radar || 0);
        perf.phase('dom', hud.profile.dom || 0);
        perf.phase('scene3d', scene3dMs);
      }
      break;
    case 'paused':
    case 'checkpoint':
      engine.updateEnvironment(dt);
      engine.render();
      break;
    case 'map':
      mapView.tick(dt);
      engine.render();
      break;
    case 'hangar':
      hangar.render(dt);
      break;
    case 'dead':
      engine.render();
      break;
    case 'cinematic':
      cinematics.update(dt);
      cinematics.render();
      break;
    case 'briefing':
      briefing.update(dt);
      briefing.render();
      break;
    case 'command':
      engine.updateEnvironment(dt);
      engine.render();
      command.update(dt);
      break;
    case 'finale':
      cinematics.idle(dt);
      cinematics.render();
      break;
    default:
      break;
  }

  // Fuori dal volo la musica continua a scorrere: menu, pausa, mappa,
  // archivio e filmati usano la stessa partitura epico-scientifica.
  if (mode !== 'playing') audio.update(dt, { danger: 0, active: false });

  // In manuale il simulatore consuma le pressioni nel proprio tick: qui non
  // vanno cancellate prima che le legga.
  if (mode !== 'manual') input.endFrame();
  if (mode === 'playing' && perf.count() >= 90) {
    const target = input.touchDevice ? 33.3 : 16.7;
    if (perf.p95('frame') > target * 1.06) engine?.degradeQuality?.();
  }
  requestAnimationFrame(loop);
}

$('boot-retry')?.addEventListener('click', () => tryBoot());
$('boot-reload')?.addEventListener('click', () => window.location.reload());
$('boot-manual')?.addEventListener('click', () => openManual('boot'));
gameState.onSaveError((info) => showSaveError(info));
gameState.onSaveSuccess(() => hideSaveError());
if (gameState.lastSaveError) showSaveError(gameState.lastSaveError);
tryBoot();

/* evita menu contestuale durante il volo */
document.addEventListener('contextmenu', (e) => {
  if (mode === 'playing') e.preventDefault();
});

/* hook di sviluppo per verifiche automatiche */
if (import.meta.env.DEV) {
  window.__AF = {
    get mode() { return mode; },
    get session() { return session; },
    get engine() { return engine; },
    get cinematics() { return cinematics; },
    get briefing() { return briefing; },
    gameState, hud, audio, input, mapView, hangar, simulator,
    command,
    startZone, showMenu, openMap, closeMap, openManual, closeManual, openArchive,
    openSettings, showFinaleScreen, openHangar, openCommandCenter, closeCommandCenter,
    playChapterBriefing, handleMissionComplete, continueAfterCheckpoint, replayChapterBriefing,
    loseWebGLContext: () => engine?.simulateContextLoss?.(),
    retryRuntime, showDiagnosticScreen, resumePlan: () => gameState.resumePlan(),
    perf: () => perf.snapshot(),
    perfReset: () => perf.reset(),
    fixedStep: FIXED_STEP,
    maxCatchupSteps: MAX_CATCHUP_STEPS,
  };
}
