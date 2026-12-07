/* =========================================================
   AUDIO — sintesi procedurale WebAudio
   musica ambient, motori, allarmi, comunicazioni
   ========================================================= */

const MUSIC_MODES = {
  off: { gain: 0, cut: 620, rumble: 0.1 },
  menu: { gain: 0.66, cut: 1500, rumble: 0.014 },
  danger: { gain: 0.55, cut: 980, rumble: 0.1 },
  ending: { gain: 0.4, cut: 420, rumble: 0.1 },
  ambient: { gain: 0.42, cut: 620, rumble: 0.1 },
};

export class AudioEngine {
  constructor(settings) {
    this.ctx = null;
    this.started = false;
    this.settings = settings || { music: 0.55, sfx: 0.8, comms: 0.7 };
    this.volumes = { ...this.settings };
    this.musicTimer = 0;
    this.chordIndex = 0;
    this.intensity = 0;
    this.chords = [
      [55, 82.41, 110, 164.81],
      [49, 73.42, 98, 146.83],
      [43.65, 65.41, 87.31, 130.81],
      [58.27, 87.31, 116.54, 174.61],
    ];
    this.padVoices = [];
    this.engineRunning = false;
    this.engineGain = null;
    this.lastAlarm = 0;
    this.musicMode = 'menu';
    // Ducking della musica: gli allarmi devono restare intelligibili anche
    // quando il giocatore ha alzato il volume della colonna sonora.
    this.musicDuck = 1;
    this.duckUntil = 0;

    // Partitura del menu / pausa: epica e scientifica, con accordi larghi,
    // un motivo di ottoni sintetici e nessun brusio di motore.
    this.menuTimer = 0;
    this.menuChord = 0;
    this.menuChords = [
      [73.42, 146.83, 220.0, 293.66],   // Re minore
      [58.27, 116.54, 174.61, 233.08],  // Si bemolle
      [87.31, 174.61, 261.63, 349.23],  // Fa
      [65.41, 130.81, 196.0, 261.63],   // Do
    ];
  }

  init() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
    } catch (err) {
      console.warn('Audio non disponibile.', err);
      return;
    }
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.0001;
    this.musicGain.connect(this.master);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.volumes.sfx * 0.7;
    this.sfxGain.connect(this.master);
    this.commsGain = this.ctx.createGain();
    this.commsGain.gain.value = this.volumes.comms * 0.55;
    this.commsGain.connect(this.master);

    this.noiseBuffer = this.makeNoise(2.2);
    this.buildPad();
    this.started = true;
    this.applyVolumes(this.volumes);
    this.startEngine();
  }

  makeNoise(seconds) {
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      d[i] = last * 3.5;
    }
    return buf;
  }

  musicModeConfig() {
    return MUSIC_MODES[this.musicMode] || MUSIC_MODES.ambient;
  }

  refreshMusicGain(constant = 0.6) {
    if (!this.started) return;
    const target = Math.max(0.0001, (this.volumes.music ?? 0.5) * this.musicModeConfig().gain * 0.5 * (this.musicDuck ?? 1));
    this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, constant);
  }

  /** Abbassa temporaneamente la musica sotto allarmi e avvisi. */
  duckMusic(amount = 0.42, seconds = 1.3) {
    if (!this.started) return;
    this.musicDuck = Math.min(this.musicDuck ?? 1, amount);
    this.duckUntil = Math.max(this.duckUntil || 0, performance.now() + seconds * 1000);
    this.refreshMusicGain(0.08);
  }

  applyVolumes(v) {
    this.volumes = { ...this.volumes, ...v };
    if (!this.started) return;
    this.sfxGain.gain.setTargetAtTime((this.volumes.sfx ?? 0.8) * 0.7, this.ctx.currentTime, 0.1);
    const comms = Math.max(0, Math.min(1, this.volumes.comms ?? 0.7));
    if (comms <= 0.001) {
      // A 0 il canale deve essere davvero muto, non solo quasi muto.
      this.commsGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.commsGain.gain.setValueAtTime(0, this.ctx.currentTime);
    } else {
      this.commsGain.gain.setTargetAtTime(comms * 0.55, this.ctx.currentTime, 0.1);
    }
    if (comms <= 0.001 && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (err) { /* noop */ }
    }
    this.refreshMusicGain(0.2);
  }

  buildPad() {
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.Q.value = 2.2;
    filter.connect(this.musicGain);
    this.padFilter = filter;

    for (let i = 0; i < 4; i += 1) {
      const osc = this.ctx.createOscillator();
      osc.type = i % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.value = 55;
      const g = this.ctx.createGain();
      g.gain.value = 0.09;
      const detune = this.ctx.createOscillator();
      const detGain = this.ctx.createGain();
      detune.frequency.value = 0.08 + i * 0.03;
      detGain.gain.value = 4 + i * 2;
      detune.connect(detGain);
      detGain.connect(osc.detune);
      detune.start();
      osc.connect(g);
      g.connect(filter);
      osc.start();
      this.padVoices.push({ osc, gain: g });
    }

    // deep space rumble
    const rumble = this.ctx.createOscillator();
    rumble.type = 'sine';
    rumble.frequency.value = 28;
    const rg = this.ctx.createGain();
    rg.gain.value = 0.12;
    rumble.connect(rg);
    rg.connect(this.musicGain);
    rumble.start();
    this.rumble = rg;
  }

  setMusicMode(mode) {
    const enteringMenu = mode === 'menu' && this.musicMode !== 'menu';
    this.musicMode = mode;
    if (!this.started) return;
    this.refreshMusicGain(0.6);
    const config = this.musicModeConfig();
    if (this.padFilter) this.padFilter.frequency.setTargetAtTime(config.cut, this.ctx.currentTime, 1.2);
    if (this.rumble) {
      // Fuori dal volo il sub-basso resta appena percettibile: il brusio
      // continuo non deve sovrastare la musica del menu.
      this.rumble.gain.setTargetAtTime(config.rumble, this.ctx.currentTime, 1.4);
    }
    // La partitura riparte solo quando si entra nel menu, non a ogni
    // riapertura di una schermata in pausa.
    if (enteringMenu) {
      this.menuTimer = 0;
      this.menuChord = 0;
    }
  }

  setIntensity(v) {
    this.intensity = Math.max(0, Math.min(1, v));
  }

  /* ---------------- engine loop ---------------- */
  startEngine() {
    if (!this.started || this.engineRunning) return;
    this.engineRunning = true;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 180;
    filter.Q.value = 0.9;
    const g = this.ctx.createGain();
    g.gain.value = 0.0;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start();
    this.engineSrc = src;
    this.engineFilter = filter;
    this.engineGain = g;

    const hum = this.ctx.createOscillator();
    hum.type = 'sawtooth';
    hum.frequency.value = 42;
    const hg = this.ctx.createGain();
    hg.gain.value = 0.0;
    const hf = this.ctx.createBiquadFilter();
    hf.type = 'lowpass';
    hf.frequency.value = 320;
    hum.connect(hf);
    hf.connect(hg);
    hg.connect(this.sfxGain);
    hum.start();
    this.humGain = hg;
    this.humOsc = hum;
  }

  setEngine(speedRatio, boosting, active) {
    if (!this.engineRunning || !this.ctx) return;
    const t = this.ctx.currentTime;
    const base = active ? 0.055 + speedRatio * 0.1 + (boosting ? 0.08 : 0) : 0.0;
    this.engineGain.gain.setTargetAtTime(base, t, 0.18);
    this.engineFilter.frequency.setTargetAtTime(140 + speedRatio * 520 + (boosting ? 260 : 0), t, 0.2);
    this.humGain.gain.setTargetAtTime(active ? 0.012 + speedRatio * 0.02 : 0, t, 0.2);
    this.humOsc.frequency.setTargetAtTime(38 + speedRatio * 34, t, 0.3);
  }

  /* ---------------- music scheduler ---------------- */
  update(dt, opts = {}) {
    if (!this.started) return;
    const { danger = 0, active = false } = opts;
    // Ripristino graduale dopo il ducking; non riporto la musica di colpo
    // al volume pieno appena finisce l'allarme.
    if (performance.now() > (this.duckUntil || 0) && (this.musicDuck ?? 1) < 0.999) {
      this.musicDuck += (1 - this.musicDuck) * Math.min(1, dt * 1.6);
      if (this.musicDuck > 0.995) this.musicDuck = 1;
      this.refreshMusicGain(0.2);
    }
    if (this.musicMode === 'menu') {
      this.updateMenuScore(dt);
      return;
    }
    if (this.musicMode === 'off') return;
    this.musicTimer -= dt;
    this.intensity += ((danger || 0) - this.intensity) * Math.min(1, dt * 0.4);
    if (this.musicTimer <= 0) {
      this.musicTimer = active ? 3.6 : 7.2;
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
      const chord = this.chords[this.chordIndex];
      const t = this.ctx.currentTime;
      this.padVoices.forEach((v, i) => {
        const f = chord[i % chord.length] * (i >= 2 ? 2 : 1);
        v.osc.frequency.setTargetAtTime(f, t, 1.6);
      });
      if (this.rumble) this.rumble.gain.setTargetAtTime(0.1 + this.intensity * 0.12, t, 2);
      if (active) this.playArp(chord, this.intensity);
      if (this.padFilter) this.padFilter.frequency.setTargetAtTime(520 + this.intensity * 900, t, 1.5);
    }
    if (active && this.intensity > 0.72) {
      this.lastAlarm -= dt;
      if (this.lastAlarm <= 0) {
        this.lastAlarm = 2.6;
        this.sfx('alarm');
      }
    }
  }

  /** Partitura epico-scientifica delle schermate senza volo. */
  updateMenuScore(dt) {
    this.menuTimer -= dt;
    if (this.menuTimer > 0) return;
    this.menuTimer = 7.4;
    const t = this.ctx.currentTime;
    const chord = this.menuChords[this.menuChord];
    this.menuChord = (this.menuChord + 1) % this.menuChords.length;

    this.padVoices.forEach((v, i) => {
      const f = chord[i % chord.length] * (i >= 2 ? 2 : 1);
      v.osc.frequency.setTargetAtTime(f, t, 2.2);
    });
    if (this.padFilter) {
      this.padFilter.frequency.setTargetAtTime(1400 + (this.menuChord % 3) * 260, t, 2.4);
    }
    if (this.rumble) this.rumble.gain.setTargetAtTime(0.014, t, 2);

    // Fondamentale lunga, come un coro di ottoni lontano.
    this.tone(chord[0] * 0.5, 3.4, 'sine', 0.09, t, this.musicGain, chord[0] * 0.48);
    this.tone(chord[0], 2.6, 'triangle', 0.05, t + 0.02, this.musicGain);

    // Motivo scientifico: salita e discesa sopra l'accordo, con eco all'ottava.
    const motif = [chord[2] * 2, chord[3] * 2, chord[2] * 3, chord[3] * 2, chord[1] * 4, chord[2] * 2];
    motif.forEach((f, i) => {
      const when = t + 0.45 + i * 0.92;
      this.tone(f, 1.8, 'triangle', 0.03, when, this.musicGain);
      this.tone(f * 2, 0.9, 'sine', 0.012, when + 0.2, this.musicGain);
    });
  }

  playArp(chord, intensity) {
    if (!this.started) return;
    const t = this.ctx.currentTime;
    const notes = [chord[1] * 4, chord[2] * 4, chord[3] * 2, chord[2] * 4, chord[1] * 8];
    notes.forEach((f, i) => {
      this.tone(f, 0.28, 'triangle', 0.035 + intensity * 0.03, t + i * 0.19, this.musicGain);
    });
  }

  tone(freq, dur, type, gain, when, dest, glideTo) {
    if (!this.ctx) return;
    const t = when ?? this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, glideTo), t + dur);
    const attack = Math.min(0.045, dur * 0.28);
    const release = Math.min(0.18, Math.max(0.03, dur * 0.22));
    const hold = Math.max(attack, dur - release);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + attack);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain * 0.7), t + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(dest || this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  noise(dur, freq, gain, type = 'lowpass', when, dest, glideTo) {
    if (!this.ctx) return;
    const t = when ?? this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (glideTo) f.frequency.exponentialRampToValueAtTime(Math.max(40, glideTo), t + dur);
    const g = this.ctx.createGain();
    const attack = Math.min(0.05, dur * 0.28);
    const release = Math.min(0.2, Math.max(0.03, dur * 0.22));
    const hold = Math.max(attack, dur - release);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + attack);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain * 0.7), t + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest || this.sfxGain);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  sfx(name, opts = {}) {
    if (!this.started || !this.ctx) return;
    const t = this.ctx.currentTime;
    switch (name) {
      case 'ui':
        this.tone(680, 0.07, 'square', 0.05, t, this.sfxGain);
        this.tone(1020, 0.05, 'sine', 0.03, t + 0.03, this.sfxGain);
        break;
      case 'click':
        this.tone(420, 0.05, 'square', 0.04);
        break;
      case 'hit':
        this.noise(0.5, 900, 0.5, 'lowpass', t, this.sfxGain, 90);
        this.tone(70, 0.4, 'sine', 0.35, t, this.sfxGain, 32);
        this.tone(180, 0.2, 'square', 0.12, t, this.sfxGain, 60);
        break;
      case 'explosion':
        this.noise(1.4, 1400, 0.7, 'lowpass', t, this.sfxGain, 60);
        this.tone(60, 1.1, 'sine', 0.4, t, this.sfxGain, 24);
        this.noise(0.4, 3200, 0.2, 'highpass', t, this.sfxGain, 800);
        break;
      case 'nuke':
        this.tone(300, 0.7, 'sawtooth', 0.09, t, this.sfxGain, 70);
        this.noise(0.8, 2200, 0.2, 'highpass', t, this.sfxGain, 300);
        break;
      case 'pickup':
        this.tone(880, 0.09, 'sine', 0.06, t, this.sfxGain);
        this.tone(1320, 0.12, 'sine', 0.05, t + 0.07, this.sfxGain);
        break;
      case 'scan':
        this.tone(440, 0.5, 'sine', 0.05, t, this.sfxGain, 1500);
        this.tone(660, 0.5, 'triangle', 0.03, t + 0.1, this.sfxGain, 1800);
        break;
      case 'scanDone':
        this.tone(700, 0.14, 'sine', 0.06, t, this.sfxGain);
        this.tone(1050, 0.18, 'sine', 0.06, t + 0.12, this.sfxGain);
        this.tone(1400, 0.3, 'sine', 0.05, t + 0.26, this.sfxGain);
        break;
      case 'alarm':
        this.duckMusic(0.38, 1.4);
        this.tone(520, 0.16, 'square', 0.05, t, this.sfxGain);
        this.tone(390, 0.16, 'square', 0.05, t + 0.2, this.sfxGain);
        break;
      case 'warning':
        this.duckMusic(0.52, 1.5);
        this.tone(300, 0.25, 'sawtooth', 0.06, t, this.sfxGain);
        this.tone(240, 0.25, 'sawtooth', 0.06, t + 0.3, this.sfxGain);
        break;
      case 'checkpoint':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(f, 0.5, 'triangle', 0.07, t + i * 0.12, this.sfxGain);
        });
        break;
      case 'boost':
        this.noise(0.9, 700, 0.28, 'bandpass', t, this.sfxGain, 2600);
        this.tone(150, 0.5, 'sawtooth', 0.08, t, this.sfxGain, 420);
        break;
      case 'shield':
        this.tone(320, 0.4, 'sine', 0.1, t, this.sfxGain, 900);
        this.noise(0.3, 2400, 0.1, 'bandpass', t, this.sfxGain);
        break;
      case 'comms':
        this.noise(0.22, 1800, 0.13, 'bandpass', t, this.commsGain);
        this.tone(760, 0.09, 'sine', 0.04, t + 0.05, this.commsGain);
        break;
      case 'error':
        this.tone(160, 0.18, 'square', 0.08, t, this.sfxGain);
        break;
      default:
        break;
    }
  }

  /** Continuous ion beam hum while firing. */
  startBeam() {
    if (!this.started || this.beamOn) return;
    this.beamOn = true;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = this.ctx.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.value = 240;
    f.type = 'bandpass';
    f.frequency.value = 1100;
    f.Q.value = 3;
    g.gain.value = 0.0001;
    osc.connect(f); f.connect(g); g.connect(this.sfxGain);
    osc.start();
    this.beamOsc = osc;
    this.beamGain = g;
    // Attacco più graduale: il cannone ionico non deve più "cliccare"
    // quando viene acceso.
    g.gain.setTargetAtTime(0.05, this.ctx.currentTime, 0.18);
  }

  updateBeam() {
    if (this.beamOsc && this.ctx) {
      this.beamOsc.frequency.setTargetAtTime(220 + Math.random() * 90, this.ctx.currentTime, 0.05);
    }
  }

  stopBeam() {
    if (!this.beamOn || !this.ctx) return;
    this.beamOn = false;
    const t = this.ctx.currentTime;
    this.beamGain.gain.setTargetAtTime(0.0001, t, 0.22);
    const osc = this.beamOsc;
    setTimeout(() => { try { osc.stop(); } catch (e) { /* noop */ } }, 520);
    this.beamOsc = null;
    this.beamGain = null;
  }

  /** Riascolta una comunicazione archiviata con la sintesi vocale, se disponibile. */
  speak(text, speaker = '') {
    const volume = Math.max(0, Math.min(1, this.volumes.comms ?? 0.7));
    if (!text || !('speechSynthesis' in window)) return false;
    if (volume <= 0.001) {
      try { window.speechSynthesis.cancel(); } catch (err) { /* noop */ }
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      utter.lang = 'it-IT';
      utter.rate = 0.92;
      utter.pitch = speaker.includes('ORION') ? 0.72 : 1;
      utter.volume = volume;
      // Il cue radio è parte delle comunicazioni: a volume 0 deve tacere
      // insieme alla sintesi, non restare l'unico suono residuo.
      this.sfx('comms');
      window.speechSynthesis.speak(utter);
      return true;
    } catch (err) {
      return false;
    }
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend();
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
}
