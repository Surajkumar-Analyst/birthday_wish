let ctx = null;
let master = null;
let noiseBuffer = null;

let musicBus = null;
let musicTimer = null;
let musicType = null;
let musicGeneration = 0;
let musicNodes = new Set();

function createMusicBus(level = 0.5, fadeIn = 1.4) {
  const context = ensureContext();
  if (!context) return null;
  const bus = context.createGain();
  bus.gain.setValueAtTime(0.0001, context.currentTime);
  bus.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), context.currentTime + fadeIn);
  bus.connect(master);
  musicBus = bus;
  return bus;
}

function scheduleTone(bus, freq, start, duration, options = {}) {
  if (!ctx || !bus) return;
  try {
    const {
      type = 'triangle',
      gain = 0.03,
      attack = 0.02,
      release = 0.2,
      detune = 0,
    } = options;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    osc.detune.value = detune;
    const peak = Math.max(0.0002, gain);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(peak, start + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(duration, attack + 0.05));
    osc.connect(env);
    env.connect(bus);
    osc.start(start);
    osc.stop(start + Math.max(duration, attack + 0.05) + 0.05);
    musicNodes.add(osc);
    osc.onended = () => {
      musicNodes.delete(osc);
      try {
        env.disconnect();
      } catch {
        /* ignore */
      }
    };
  } catch {
    /* music is a nice-to-have */
  }
}

function stopAllMusic(fade = 0.5) {
  musicGeneration += 1;
  if (musicTimer) {
    clearTimeout(musicTimer);
    musicTimer = null;
  }
  const bus = musicBus;
  const nodes = musicNodes;
  musicBus = null;
  musicType = null;
  musicNodes = new Set();
  if (!bus || !ctx) {
    nodes.forEach((node) => {
      try {
        node.stop(0);
        node.disconnect();
      } catch {
        /* ignore */
      }
    });
    return;
  }
  try {
    const t = ctx.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), t);
    bus.gain.exponentialRampToValueAtTime(0.0001, t + fade);
  } catch {
    /* ignore */
  }
  setTimeout(() => {
    nodes.forEach((node) => {
      try {
        node.stop(0);
        node.disconnect();
      } catch {
        /* ignore */
      }
    });
    try {
      bus.disconnect();
    } catch {
      /* ignore */
    }
  }, (fade + 0.1) * 1000);
}

function startBirthdaySong() {
  if (!sound.enabled) return;
  stopAllMusic(0.25);
  const context = ensureContext();
  if (!context) return;
  const bus = createMusicBus(0.8, 0.5);
  if (!bus) return;
  musicType = 'birthday';
  const generation = musicGeneration;
  const beat = 0.28;
  const notes = {
    G4: 392.0,
    A4: 440.0,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
  };
  const melody = [
    ['G4', 1], ['G4', 1], ['A4', 2], ['G4', 2], ['C5', 2], ['B4', 4],
    ['G4', 1], ['G4', 1], ['A4', 2], ['G4', 2], ['D5', 2], ['C5', 4],
    ['G4', 1], ['G4', 1], ['G5', 2], ['E5', 2], ['C5', 2], ['B4', 2], ['A4', 4],
    ['F5', 1], ['F5', 1], ['E5', 2], ['C5', 2], ['D5', 2], ['C5', 4],
  ];
  const phraseBeats = [12, 12, 14, 12];
  const pads = [
    [261.63, 329.63, 392.0],
    [196.0, 246.94, 293.66],
    [261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63],
  ];

  const start = context.currentTime + 0.12;
  let padStart = start;
  phraseBeats.forEach((beats, i) => {
    pads[i].forEach((freq, j) => {
      scheduleTone(bus, freq, padStart, beats * beat * 0.96, {
        type: 'sine',
        gain: j === 0 ? 0.016 : 0.011,
        attack: 0.5,
        release: 0.8,
      });
    });
    padStart += beats * beat;
  });

  let cursor = start;
  melody.forEach(([note, beats]) => {
    const freq = notes[note];
    scheduleTone(bus, freq, cursor, beats * beat * 0.92, {
      type: 'triangle',
      gain: 0.052,
      attack: 0.015,
      release: 0.14,
    });
    scheduleTone(bus, freq * 2, cursor, beats * beat * 0.55, {
      type: 'sine',
      gain: 0.012,
      attack: 0.015,
      release: 0.1,
    });
    cursor += beats * beat;
  });

  const totalMs = (cursor - context.currentTime + 0.9) * 1000;
  musicTimer = setTimeout(() => {
    if (generation === musicGeneration) stopAllMusic(0.9);
  }, totalMs);
}

function startRomanticLoop() {
  if (!sound.enabled) return;
  if (musicType === 'romantic' && musicBus) return;
  stopAllMusic(0.35);
  const context = ensureContext();
  if (!context) return;
  const bus = createMusicBus(0.9, 1.8);
  if (!bus) return;
  musicType = 'romantic';
  const generation = musicGeneration;
  const bar = 2.25;
  const chords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [174.61, 220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66, 329.63],
  ];
  let loopCount = 0;

  const scheduleLoop = (loopStart) => {
    if (generation !== musicGeneration) return;
    chords.forEach((chord, chordIndex) => {
      const chordStart = loopStart + chordIndex * bar;
      chord.forEach((freq, noteIndex) => {
        scheduleTone(bus, freq, chordStart, bar * 0.98, {
          type: 'sine',
          gain: noteIndex === 0 ? 0.018 : 0.012,
          attack: 0.45,
          release: 0.7,
        });
      });
      [0, 1, 2, 3, 4, 5].forEach((step) => {
        const freq = chord[(step * 2 + chordIndex) % chord.length];
        const octave = step % 2 === 0 ? 2 : 1;
        scheduleTone(bus, freq * octave, chordStart + 0.12 + step * 0.36, 0.85, {
          type: 'triangle',
          gain: 0.032,
          attack: 0.02,
          release: 0.28,
        });
      });
      if (loopCount % 2 === 0) {
        scheduleTone(bus, chord[2] * 4, chordStart + bar - 0.45, 0.7, {
          type: 'sine',
          gain: 0.01,
          attack: 0.03,
          release: 0.3,
        });
      }
    });
    loopCount += 1;
    const total = bar * chords.length;
    musicTimer = setTimeout(() => scheduleLoop(loopStart + total), total * 1000 - 150);
  };

  scheduleLoop(context.currentTime + 0.2);
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtor();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
    } catch (error) {
      console.error('Audio unavailable', error);
      return null;
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function getNoiseBuffer(context) {
  if (!noiseBuffer) {
    const length = Math.floor(context.sampleRate * 2);
    noiseBuffer = context.createBuffer(1, length, context.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  return noiseBuffer;
}

const sound = {
  enabled: true,

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (!this.enabled) stopAllMusic(0.2);
  },

  unlock() {
    const context = ensureContext();
    return Boolean(context);
  },

  tone(freq = 440, options = {}) {
    if (!this.enabled) return;
    const context = ensureContext();
    if (!context) return;
    try {
      const {
        duration = 0.12,
        type = 'sine',
        gain = 0.08,
        delay = 0,
        slideTo = null,
        attack = 0.008,
      } = options;
      const start = context.currentTime + delay;
      const osc = context.createOscillator();
      const env = context.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), start + duration);
      env.gain.setValueAtTime(0.0001, start);
      env.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), start + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(env);
      env.connect(master);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    } catch (error) {
      /* audio is a nice-to-have */
    }
  },

  noise(options = {}) {
    if (!this.enabled) return;
    const context = ensureContext();
    if (!context) return;
    try {
      const {
        duration = 0.3,
        gain = 0.12,
        filterType = 'bandpass',
        frequency = 1200,
        endFrequency = null,
        q = 1,
        delay = 0,
      } = options;
      const start = context.currentTime + delay;
      const src = context.createBufferSource();
      src.buffer = getNoiseBuffer(context);
      const filter = context.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(frequency, start);
      if (endFrequency) {
        filter.frequency.exponentialRampToValueAtTime(Math.max(60, endFrequency), start + duration);
      }
      filter.Q.value = q;
      const env = context.createGain();
      env.gain.setValueAtTime(0.0001, start);
      env.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), start + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      src.connect(filter);
      filter.connect(env);
      env.connect(master);
      src.start(start);
      src.stop(start + duration + 0.05);
    } catch (error) {
      /* ignore */
    }
  },

  click() {
    this.tone(740, { duration: 0.07, type: 'sine', gain: 0.055 });
    this.tone(1100, { duration: 0.05, type: 'triangle', gain: 0.025, delay: 0.02 });
  },

  pop() {
    this.tone(420, { duration: 0.09, type: 'sine', gain: 0.09, slideTo: 900 });
    this.tone(1250, { duration: 0.06, type: 'triangle', gain: 0.03, delay: 0.03 });
  },

  back() {
    this.tone(480, { duration: 0.08, type: 'sine', gain: 0.05, slideTo: 300 });
  },

  wrong() {
    this.tone(320, { duration: 0.16, type: 'triangle', gain: 0.07, slideTo: 240 });
    this.tone(240, { duration: 0.22, type: 'sine', gain: 0.06, delay: 0.13, slideTo: 180 });
  },

  chime() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
      this.tone(freq, {
        duration: 0.5,
        type: 'sine',
        gain: 0.06,
        delay: i * 0.075,
        attack: 0.01,
      });
    });
  },

  sparkle() {
    [1568, 1976, 2349, 2637].forEach((freq, i) => {
      this.tone(freq, { duration: 0.2, type: 'triangle', gain: 0.025, delay: i * 0.05 });
    });
  },

  whoosh() {
    this.noise({ duration: 0.45, gain: 0.09, frequency: 320, endFrequency: 2200, q: 0.8 });
  },

  blow() {
    this.noise({ duration: 0.7, gain: 0.13, filterType: 'lowpass', frequency: 900, endFrequency: 180, q: 0.6 });
    this.tone(180, { duration: 0.5, type: 'sine', gain: 0.03, slideTo: 90 });
  },

  party() {
    this.noise({ duration: 0.35, gain: 0.16, filterType: 'highpass', frequency: 900, q: 0.5 });
    this.tone(220, { duration: 0.18, type: 'sine', gain: 0.12, slideTo: 60 });
    setTimeout(() => this.chime(), 90);
    setTimeout(() => this.sparkle(), 420);
  },

  birthdaySong() {
    startBirthdaySong();
  },

  romanticMusic() {
    startRomanticLoop();
  },

  stopMusic(fade = 0.5) {
    stopAllMusic(fade);
  },

  haptic(pattern = 8) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch {
      /* ignore */
    }
  },
};

export default sound;
