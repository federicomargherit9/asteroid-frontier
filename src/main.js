/* =========================================================
   ASTEROID FRONTIER — bootstrap, routing schermate, game loop
   ========================================================= */
import './styles.css';
import { Engine } from './game/engine.js';
import { gameState } from './core/state.js';
import { ZONES, fmt, SCIENCE, LOGS, TOTAL_CHECKPOINTS } from './core/story.js';
import { input } from './core/input.js';
import { AudioEngine } from './core/audio.js';
import { HUD } from './game/hud.js';
import { GameSession } from './game/session.js';
import { Hangar } from './ui/hangar.js';
import { MapView } from './ui/map.js';
import { Cinematics } from './ui/cinematics.js';

/* ---------------- istanze ---------------- */
const engine = new Engine(document.getElementById('scene'));
const audio = new AudioEngine(gameState.data.settings);
const hud = new HUD(audio);
const session = new GameSession({
  engine,
  state: gameState,
  input,
  audio,
  hud,
  callbacks: {
    onCheckpoint: (payload) => showCheckpoint(payload),
    onDeath: (summary) => showGameOver(summary),
    onComplete: (payload) => playEndingSequence(payload),
  },
});
const hangar = new Hangar(gameState, handleHangarChange);
const mapView = new MapView();
const cinematics = new Cinematics(engine);

/* ---------------- stato UI ---------------- */
let mode = 'boot';
let hangarReturn = 'menu';
let mapReturn = 'playing';
let archiveReturn = 'menu';
let archiveTab = 'science';
let settingsReturn = 'menu';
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

/* ---------------- avvio ---------------- */
function boot() {
  engine.setQuality(resolveQuality(gameState.data.settings.quality));
  session.world.setQuality(resolveQuality(gameState.data.settings.quality));
  audio.applyVolumes(gameState.data.settings);
  updateMenuInfo();
  renderChapters();
  window.setTimeout(() => showMenu(), 2050);
  requestAnimationFrame(loop);
}

/* ---------------- MENU ---------------- */
function showMenu() {
  mode = 'menu';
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
  $('menu-continue-info').textContent = has ? `CP ${data.checkpoint} / ${TOTAL_CHECKPOINTS}` : '—';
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
  if (session.active) session.stop();
  hideScreens();
  hud.hide();
  $('touch')?.classList.add('hidden');
  mode = 'cinematic';
  audio.init();
  audio.applyVolumes(gameState.data.settings);
  audio.setMusicMode('ambient');
  cinematics.startIntro(raw, () => startZone(0));
}

function continueMission() {
  if (!gameState.hasProgress) { newMission(); return; }
  startZone(gameState.resumeZone());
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
function startZone(zoneIdx) {
  mode = 'playing';
  hideScreens();
  $('modal')?.classList.add('hidden');
  $('cinematic')?.classList.add('hidden');
  engine.menuActive = false;
  engine.menuGroup.visible = false;
  engine.mars.visible = !!ZONES[zoneIdx]?.mars;
  session.start(zoneIdx);
  const q = resolveQuality(gameState.data.settings.quality);
  session.world.setQuality(q);
  audio.init();
  audio.applyVolumes(gameState.data.settings);
  audio.setMusicMode('ambient');
  audio.sfx('checkpoint');
}

function showPauseScreen() {
  if (!session.active) return;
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
  mode = 'checkpoint';
  session.setPaused(true);
  hud.hide();
  $('touch')?.classList.add('hidden');
  $('cp-kicker').textContent = `CHECKPOINT ${String(payload.zoneIdx + 1).padStart(2, '0')} RAGGIUNTO`;
  $('cp-title').textContent = payload.zone.checkpoint.name;
  $('cp-text').textContent = fmt(payload.zone.checkpoint.text, gameState.nickname);
  $('cp-stars').innerHTML = starHtml(payload.stars);
  $('cp-stats').innerHTML = `
    <div><span>INTEGRITÀ SCAFO</span><b>${Math.round(payload.integrity * 100)}%</b></div>
    <div><span>SCANSIONI</span><b>${payload.scans}</b></div>
    <div><span>ASTEROIDI EVITATI</span><b>${payload.avoided}</b></div>
    <div><span>TEMPO SETTORE</span><b>${formatTime(payload.time)}</b></div>
    <div><span>DISTANZA</span><b>${(payload.distance / 100).toFixed(1)} KM</b></div>
    <div><span>MISSIONE</span><b>${Math.round(((payload.zoneIdx + 1) / TOTAL_CHECKPOINTS) * 100)}%</b></div>`;
  const prog = ((payload.zoneIdx + 1) / TOTAL_CHECKPOINTS) * 100;
  $('cp-progress-fill').style.width = `${prog}%`;
  $('cp-progress').textContent = `${Math.round(prog)}%`;
  $('cp-sector').textContent = payload.zone.name;
  const next = ZONES[payload.zoneIdx + 1];
  $('cp-next').textContent = next ? next.checkpoint.name : 'ORIGINE';
  $('cp-distance').textContent = next ? `${(next.length / 100).toFixed(0)} KM` : '—';
  $('cp-crystals').textContent = gameState.data.resources.crystals;
  $('cp-data').textContent = gameState.data.resources.data;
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
  audio.sfx('error');
}

function retryCheckpoint() {
  const z = Math.min(ZONES.length - 1, session.zoneIdx);
  startZone(z);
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
  if (returnTo === 'finale') mode = 'finale';
  else if (returnTo === 'pause') mode = 'paused';
  else mode = 'menu';
  renderArchive(tab);
  audio.sfx('ui');
}

function renderArchive(tab) {
  archiveTab = tab;
  document.querySelectorAll('[data-archive]').forEach((t) => t.classList.toggle('active', t.dataset.archive === tab));
  const items = $('archive-items');
  const detail = $('archive-detail');
  if (!items || !detail) return;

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

  const source = tab === 'science' ? SCIENCE : LOGS;
  const unlocked = tab === 'science' ? gameState.data.science : gameState.data.logs;
  items.innerHTML = source.map((entry) => {
    const isOpen = unlocked.includes(entry.id);
    return `<div class="arc-item ${isOpen ? '' : 'locked'}" data-arc-id="${entry.id}" data-arc-kind="${tab}">
      <div class="ai-kind">${isOpen ? entry.kind : 'DATI NON ACQUISITI'}</div>
      <div class="ai-title">${isOpen ? entry.title : '— — —'}</div>
    </div>`;
  }).join('');
  detail.innerHTML = '<div class="ad-empty">Seleziona una voce per leggerne il contenuto.</div>';
}

function showArchiveEntry(id, kind) {
  const source = kind === 'science' ? SCIENCE : LOGS;
  const unlocked = kind === 'science' ? gameState.data.science : gameState.data.logs;
  const entry = source.find((e) => e.id === id);
  if (!entry) return;
  document.querySelectorAll('#archive-items .arc-item').forEach((el) => el.classList.toggle('active', el.dataset.arcId === id));
  const detail = $('archive-detail');
  if (!unlocked.includes(id)) {
    detail.innerHTML = `<div class="ad-kind">ACCESSO NEGATO</div><h3>Dati non acquisiti</h3><p>Questa voce non è ancora presente nel database. Scansiona i corpi celesti e recupera le registrazioni dai relitti.</p>`;
    return;
  }
  detail.innerHTML = `
    <div class="ad-kind">${entry.kind}</div>
    <h3>${entry.title}</h3>
    <p>${entry.text}</p>
    <div class="mc-note">ARCHIVIATO · A.D. 2167 · MISSIONE A.F.-01</div>`;
  audio.sfx('click');
}

function closeArchive() {
  if (archiveReturn === 'pause') { showPauseScreen(); return; }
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
  $('setting-nickname').value = gameState.nickname;
  if (returnTo === 'pause' && session.active) session.setPaused(true);
  showScreen('screen-settings');
  mode = returnTo === 'pause' ? 'paused' : 'menu';
  audio.sfx('ui');
}

function saveSettings() {
  const s = gameState.data.settings;
  s.music = Number($('vol-music').value) / 100;
  s.sfx = Number($('vol-sfx').value) / 100;
  s.comms = Number($('vol-comms').value) / 100;
  s.quality = $('quality').value;
  s.invertY = $('invert-y').checked;
  const nickRaw = ($('setting-nickname').value || '').trim().toUpperCase();
  if (/^[A-Z0-9_-]{2,14}$/.test(nickRaw)) gameState.nickname = nickRaw;
  gameState.save();
  audio.applyVolumes(s);
  audio.setMusicMode(mode === 'playing' ? 'ambient' : 'menu');
  const q = resolveQuality(s.quality);
  engine.setQuality(q);
  session.world.setQuality(q);
  updateMenuInfo();
  closeSettings();
}

function closeSettings() {
  audio.applyVolumes(gameState.data.settings);
  if (settingsReturn === 'pause') { showPauseScreen(); return; }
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
  mapView.open({
    zoneIdx,
    zoneProgress,
    missionProgress,
    checkpoint: gameState.data.checkpoint,
    world: active ? session.world : null,
  });
  $('map-progress-fill').style.width = `${Math.round(missionProgress * 100)}%`;
  $('map-progress').textContent = `${Math.round(missionProgress * 100)}%`;
  $('map-sector').textContent = zone.name;
  $('map-position').textContent = active ? `${(zoneProgress * 100).toFixed(0)}% DEL SETTORE` : 'ULTIMO SALVATAGGIO';
  $('map-next').textContent = zone.checkpoint.name;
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
  if (mapReturn === 'pause') { showPauseScreen(); return; }
  if (mapReturn === 'finale') { showFinaleScreen(); return; }
  showMenu();
}

/* ---------------- FINALE ---------------- */
function playEndingSequence(payload) {
  finalePayload = payload;
  if (session.active) session.stop();
  hud.hide();
  hideScreens();
  $('touch')?.classList.add('hidden');
  mode = 'cinematic';
  audio.init();
  audio.setMusicMode('ending');
  cinematics.startEnding(gameState.nickname, () => showFinaleScreen(), { deep: isDeepDiscovery() });
}

function isDeepDiscovery() {
  return gameState.data.science.length >= 6 && gameState.data.logs.length >= 3;
}

function showFinaleScreen() {
  mode = 'finale';
  hideScreens();
  hud.hide();
  cinematics.hold();
  const data = gameState.data;
  const stars = data.zoneStars.reduce((a, b) => a + b, 0);
  const deep = isDeepDiscovery();
  $('finale-title').textContent = 'ORIGINE';
  $('finale-kicker').textContent = deep ? 'CAPITOLO 1 · SCOPERTA COMPLETA' : 'CAPITOLO 1 · COMPLETATO';
  $('finale-text').textContent = deep
    ? fmt(
      `Comandante {name}, ha ascoltato tutte le voci che la fascia conservava. La missione A.F.-01 è conclusa, ma ciò che ha scoperto cambia la storia dell'esplorazione umana: il Faro non era diretto alla Terra. Era un invito. E oltre Giove, qualcuno ha risposto.`,
      gameState.nickname,
    )
    : fmt(
      `Comandante {name}, la missione A.F.-01 è conclusa. La struttura resta in silenzio davanti a Giove, e il segnale che vi ha condotto fin qui ha lasciato una sola certezza: non era diretto alla Terra. Era diretto a voi.`,
      gameState.nickname,
    );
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
    case 'hangar': openHangar('menu', 'menu'); break;
    case 'archive': openArchive('science', 'menu'); break;
    case 'settings': openSettings('menu'); break;
    case 'credits': showScreen('screen-credits'); mode = 'menu'; break;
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
      hideScreens();
      session.continueFromCheckpoint();
      mode = 'playing';
      break;
    case 'cp-hangar': openHangar('checkpoint', 'checkpoint'); break;
    case 'cp-abort': session.stop(); showMenu(); break;
    case 'retry-checkpoint': retryCheckpoint(); break;
    case 'gameover-menu': session.stop(); showMenu(); break;
    case 'close-map': closeMap(); break;
    case 'hud-map': openMap('playing'); break;
    case 'hud-view': if (mode === 'playing') session.toggleCockpit(); break;
    case 'hud-pause': if (mode === 'playing') showPauseScreen(); break;
    case 'skip-cinematic': cinematics.skip(); break;
    case 'replay-ending':
      mode = 'cinematic';
      hideScreens();
      cinematics.startEnding(gameState.nickname, () => showFinaleScreen(), { deep: isDeepDiscovery() });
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
  startZone(idx);
});

$('archive-items')?.addEventListener('click', (e) => {
  const item = e.target.closest('.arc-item');
  if (!item) return;
  if (item.dataset.zoneStat != null) return;
  if (item.dataset.arcId) showArchiveEntry(item.dataset.arcId, item.dataset.arcKind);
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
  initAudioOnce();
  if (e.code === 'Escape') {
    if (mode === 'playing') showPauseScreen();
    else if (mode === 'paused') togglePause(false);
    else if (mode === 'map') closeMap();
    else if (mode === 'hangar') closeHangar();
    else if (mode === 'settings') closeSettings();
    else if (mode === 'archive') closeArchive();
    else if (mode === 'cinematic') cinematics.skip();
    else if (mode === 'finale') showMenu();
  }
  if (e.code === 'KeyM' && mode === 'playing') openMap('playing');
  if (e.code === 'KeyC' && mode === 'playing') session.toggleCockpit();
});

window.addEventListener('resize', () => {
  cinematics.resize();
  if (mode === 'map') mapView.resize();
  if (mode === 'hangar') hangar.resize();
});

function initAudioOnce() {
  if (!audio.started) {
    audio.init();
    audio.applyVolumes(gameState.data.settings);
    audio.setMusicMode(mode === 'playing' || mode === 'cinematic' ? 'ambient' : 'menu');
  }
}

/* ---------------- LOOP ---------------- */
let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
  lastTime = now;

  switch (mode) {
    case 'menu':
      engine.updateMenu(dt);
      engine.updateEnvironment(dt);
      engine.render();
      audio.update(dt, { danger: 0, active: false });
      break;
    case 'playing':
      session.update(dt);
      engine.render();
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
    case 'finale':
      cinematics.idle(dt);
      cinematics.render();
      break;
    default:
      break;
  }

  input.endFrame();
  requestAnimationFrame(loop);
}

boot();

/* evita menu contestuale durante il volo */
document.addEventListener('contextmenu', (e) => {
  if (mode === 'playing') e.preventDefault();
});

/* hook di sviluppo per verifiche automatiche */
if (import.meta.env.DEV) {
  window.__AF = {
    get mode() { return mode; },
    session, gameState, engine, cinematics, hud, audio, input, mapView, hangar,
    startZone, showMenu, openMap, showFinaleScreen, openHangar,
  };
}
