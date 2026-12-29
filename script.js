// ==================== STORY DATA FOR ALL 5 MOODS ====================
const MOODS = [
  {
    id: "happy",
    name: "Happy",
    emoji: "😊",
    caption: "Chapter I: Golden Light — Sunbeams break through the blossoms; warmth fills the hill.",
    activities: [
      { id: "h1", icon: "📸", title: "Golden Photo", time: "5m" },
      { id: "h2", icon: "🚶", title: "Sunny Walk", time: "10m" },
      { id: "h3", icon: "💬", title: "Send Kind Text", time: "3m" },
      { id: "h4", icon: "📝", title: "Write 3 Wins", time: "5m" },
      { id: "h5", icon: "🎨", title: "Playful Doodle", time: "10m" },
      { id: "h6", icon: "🍪", title: "Make a Treat", time: "15m" }
    ],
    music: [
      { id: "hm1", icon: "🎸", title: "Acoustic Indie", sound: "acoustic" },
      { id: "hm2", icon: "🎧", title: "Upbeat Pop", sound: "upbeat_pop" },
      { id: "hm3", icon: "🎹", title: "Soft Piano", sound: "piano_soft" },
      { id: "hm4", icon: "🎺", title: "Jazz Hop", sound: "lofi_chill" },
      { id: "hm5", icon: "🌴", title: "Tropical Breeze", sound: "upbeat_pop" },
      { id: "hm6", icon: "🎻", title: "Gentle Strings", sound: "strings" }
    ]
  },
  {
    id: "calm",
    name: "Calm",
    emoji: "😌",
    caption: "Chapter II: Still Waters — A cool breeze settles; nothing needs to be rushed.",
    activities: [
      { id: "c1", icon: "🍵", title: "Warm Tea Pause", time: "5m" },
      { id: "c2", icon: "📖", title: "Read a Chapter", time: "15m" },
      { id: "c3", icon: "🪟", title: "Sky Watching", time: "5m" },
      { id: "c4", icon: "🧘", title: "Slow Stretch", time: "7m" },
      { id: "c5", icon: "📓", title: "Quiet Journal", time: "10m" },
      { id: "c6", icon: "🪴", title: "Tidy One Corner", time: "8m" }
    ],
    music: [
      { id: "cm1", icon: "🌧️", title: "Rain & Piano", sound: "rain_piano" },
      { id: "cm2", icon: "🎧", title: "Chill Lo-fi", sound: "lofi_chill" },
      { id: "cm3", icon: "🌊", title: "Ocean Waves", sound: "ocean" },
      { id: "cm4", icon: "🪕", title: "Soft Folk", sound: "acoustic" },
      { id: "cm5", icon: "🌲", title: "Forest Ambient", sound: "brown_noise" },
      { id: "cm6", icon: "🎻", title: "Gentle Strings", sound: "strings" }
    ]
  },
  {
    id: "energetic",
    name: "Energetic",
    emoji: "⚡",
    caption: "Chapter III: Rising Wind — Sparks in the air; turn this momentum into motion.",
    activities: [
      { id: "e1", icon: "🏃", title: "Brisk Walk", time: "12m" },
      { id: "e2", icon: "🚀", title: "Power Sprint", time: "20m" },
      { id: "e3", icon: "🤸", title: "Jump & Stretch", time: "5m" },
      { id: "e4", icon: "💡", title: "5 Bold Ideas", time: "8m" },
      { id: "e5", icon: "🧹", title: "Power Tidy", time: "10m" },
      { id: "e6", icon: "📞", title: "Call a Friend", time: "10m" }
    ],
    music: [
      { id: "em1", icon: "⚡", title: "Electronic Pulse", sound: "electronic" },
      { id: "em2", icon: "🎧", title: "Synthwave Run", sound: "synthwave" },
      { id: "em3", icon: "🎸", title: "Indie Rock", sound: "rock" },
      { id: "em4", icon: "🔥", title: "High-BPM Synth", sound: "electronic" },
      { id: "em5", icon: "🥁", title: "Upbeat Pop", sound: "upbeat_pop" },
      { id: "em6", icon: "🎺", title: "Funk Brass", sound: "upbeat_pop" }
    ]
  },
  {
    id: "sad",
    name: "Sad",
    emoji: "🌧️",
    caption: "Chapter IV: Gentle Rain — Even the quietest rain nourishes the roots beneath.",
    activities: [
      { id: "s1", icon: "💧", title: "Drink Water", time: "2m" },
      { id: "s2", icon: "🛋️", title: "Cozy Rest", time: "10m" },
      { id: "s3", icon: "✍️", title: "Write Thoughts", time: "10m" },
      { id: "s4", icon: "🚶", title: "Slow Walk", time: "10m" },
      { id: "s5", icon: "🎬", title: "Comfort Clip", time: "8m" },
      { id: "s6", icon: "🤝", title: "Text a Friend", time: "5m" }
    ],
    music: [
      { id: "sm1", icon: "🌧️", title: "Rainy Lo-fi", sound: "rain_piano" },
      { id: "sm2", icon: "🎹", title: "Soft Piano", sound: "piano_soft" },
      { id: "sm3", icon: "🎻", title: "Gentle Strings", sound: "strings" },
      { id: "sm4", icon: "🌊", title: "Ocean Waves", sound: "ocean" },
      { id: "sm5", icon: "🎸", title: "Soft Folk", sound: "acoustic" },
      { id: "sm6", icon: "🌲", title: "Deep Brown Noise", sound: "brown_noise" }
    ]
  },
  {
    id: "stressed",
    name: "Stressed",
    emoji: "😮‍💨",
    caption: "Chapter V: Soft Mist — Step back from the noise; breathe until the fog clears.",
    activities: [
      { id: "st1", icon: "🌬️", title: "Box Breathing", time: "4m" },
      { id: "st2", icon: "🗒️", title: "Brain-Dump List", time: "6m" },
      { id: "st3", icon: "📵", title: "Mute Alerts", time: "15m" },
      { id: "st4", icon: "🙆", title: "Neck Release", time: "5m" },
      { id: "st5", icon: "🧊", title: "Cool Splash", time: "2m" },
      { id: "st6", icon: "👀", title: "Eye Break", time: "3m" }
    ],
    music: [
      { id: "stm1", icon: "🥣", title: "Singing Bowls", sound: "singing_bowls" },
      { id: "stm2", icon: "🌲", title: "Forest Ambient", sound: "brown_noise" },
      { id: "stm3", icon: "🎧", title: "Deep Brown Noise", sound: "brown_noise" },
      { id: "stm4", icon: "🎻", title: "Gentle Strings", sound: "strings" },
      { id: "stm5", icon: "🌊", title: "Ocean Waves", sound: "ocean" },
      { id: "stm6", icon: "🌧️", title: "Rain & Piano", sound: "rain_piano" }
    ]
  }
];

// ==================== WEB AUDIO API SOUNDSCAPE ENGINE (SMOOTH FADES) ====================
const audioEngine = {
  ctx: null,
  master: null,
  trackGain: null,
  timers: [],
  nodes: [],
  fadeTimer: null,
  activeTrackId: null,
  muted: false,
  targetVolume: 0.3,

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.targetVolume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  },

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(muted ? 0 : this.targetVolume, now, 0.08);
    }
  },

  teardownNodes() {
    this.timers.forEach((id) => window.clearInterval(id));
    this.timers = [];
    this.nodes.forEach((node) => {
      try {
        if (typeof node.stop === "function") node.stop();
        if (typeof node.disconnect === "function") node.disconnect();
      } catch (_) {}
    });
    this.nodes = [];
    if (this.trackGain) {
      try { this.trackGain.disconnect(); } catch (_) {}
      this.trackGain = null;
    }
  },

  stop(fadeMs = 420) {
    if (this.fadeTimer) {
      window.clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }
    this.activeTrackId = null;
    if (!this.ctx || !this.trackGain) {
      this.teardownNodes();
      return;
    }
    const now = this.ctx.currentTime;
    this.trackGain.gain.cancelScheduledValues(now);
    this.trackGain.gain.setValueAtTime(Math.max(0.0001, this.trackGain.gain.value), now);
    this.trackGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeMs / 1000);
    this.fadeTimer = window.setTimeout(() => {
      this.teardownNodes();
      this.fadeTimer = null;
    }, fadeMs + 40);
  },

  addNode(node) {
    this.nodes.push(node);
    return node;
  },

  createNoiseBuffer(mode = "brown", seconds = 4) {
    const sr = this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(1, sr * seconds, sr);
    const data = buffer.getChannelData(0);
    if (mode === "pink") {
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.04) * 1.4;
      }
    } else {
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (last + 0.028 * white) / 1.028;
        last = data[i];
        data[i] *= 3.4;
      }
    }
    return buffer;
  },

  playTone(freq, duration, type = "sine", peak = 0.2, offset = 0) {
    if (!this.trackGain) return;
    const now = this.ctx.currentTime + offset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.trackGain);
    osc.start(now);
    osc.stop(now + duration + 0.06);
  },

  startNoiseLayer(mode, filterType, freq, q, gainVal) {
    const src = this.addNode(this.ctx.createBufferSource());
    src.buffer = this.createNoiseBuffer(mode, 4);
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    filter.Q.value = q;

    const gain = this.ctx.createGain();
    gain.gain.value = gainVal;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.trackGain);
    src.start();
    return { src, filter, gain };
  },

  startPad(freqs, type = "sine", gainVal = 0.09) {
    freqs.forEach((f) => {
      const osc = this.addNode(this.ctx.createOscillator());
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = f;
      gain.gain.value = gainVal;
      osc.connect(gain);
      gain.connect(this.trackGain);
      osc.start();
    });
  },

  play(track) {
    if (this.activeTrackId === track.id) {
      this.stop();
      return false;
    }

    if (this.fadeTimer) {
      window.clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }
    this.teardownNodes();
    this.ensureContext();

    this.trackGain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    this.trackGain.gain.setValueAtTime(0.0001, now);
    this.trackGain.gain.exponentialRampToValueAtTime(1, now + 0.55);
    this.trackGain.connect(this.master);

    this.activeTrackId = track.id;
    const s = track.sound;
    let step = 0;

    if (s === "rain_piano") {
      // Soft filtered pink-noise rain + warm electric piano chords
      this.startNoiseLayer("pink", "bandpass", 1050, 0.55, 0.28);
      const chords = [
        [220, 261.63, 329.63, 392],
        [196, 246.94, 293.66, 369.99],
        [174.61, 220, 261.63, 329.63]
      ];
      const run = () => {
        chords[step++ % chords.length].forEach((f, i) => this.playTone(f, 2.8, "sine", 0.09, i * 0.14));
      };
      run();
      this.timers.push(window.setInterval(run, 2900));
    } else if (s === "ocean" || s === "brown_noise") {
      // Low-pass filtered brown-noise waves slowly swelling in and out
      const layer = this.startNoiseLayer("brown", "lowpass", s === "ocean" ? 360 : 280, 0.7, 0.5);
      const lfo = this.addNode(this.ctx.createOscillator());
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = s === "ocean" ? 0.12 : 0.08;
      lfoGain.gain.value = s === "ocean" ? 240 : 120;
      lfo.connect(lfoGain);
      lfoGain.connect(layer.filter.frequency);
      lfo.start();
    } else if (s === "lofi_chill" || s === "acoustic" || s === "piano_soft") {
      // Mellow warm chord progressions with gentle plucked notes
      const chords = s === "piano_soft"
        ? [[261.63, 329.63, 392], [220, 261.63, 329.63], [174.61, 220, 261.63], [196, 246.94, 293.66]]
        : [[261.63, 329.63, 392, 493.88], [220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63]];
      const wave = s === "acoustic" ? "triangle" : "sine";
      const run = () => {
        const chord = chords[step++ % chords.length];
        chord.forEach((f, idx) => this.playTone(f, s === "acoustic" ? 1.3 : 2.5, wave, 0.11, idx * 0.18));
      };
      run();
      this.timers.push(window.setInterval(run, s === "lofi_chill" ? 1900 : 2300));
    } else if (s === "upbeat_pop" || s === "electronic" || s === "synthwave" || s === "rock") {
      // Soft rhythmic synth pulse + bright energetic arpeggios
      const seq = s === "rock"
        ? [146.83, 146.83, 174.61, 196, 220, 196, 174.61, 146.83]
        : s === "synthwave"
          ? [130.81, 196, 261.63, 329.63, 146.83, 220, 293.66, 349.23]
          : [261.63, 329.63, 392, 523.25, 392, 329.63, 293.66, 392];
      const tempo = s === "electronic" ? 240 : s === "rock" ? 270 : 300;
      const run = () => {
        const f = seq[step % seq.length];
        this.playTone(f, 0.28, s === "rock" ? "square" : "triangle", s === "rock" ? 0.06 : 0.11);
        if (step % 2 === 0) this.playTone(72, 0.16, "sine", 0.26);
        step++;
      };
      run();
      this.timers.push(window.setInterval(run, tempo));
    } else if (s === "singing_bowls" || s === "strings") {
      // Warm harmonic bell/pad tones with slow fade-in
      if (s === "strings") {
        this.startPad([196, 293.66, 392], "sine", 0.085);
      } else {
        this.startPad([174.61, 261.63], "sine", 0.09);
        const bells = [523.25, 659.25, 783.99, 587.33];
        const ring = () => this.playTone(bells[step++ % bells.length], 4.2, "sine", 0.11);
        ring();
        this.timers.push(window.setInterval(ring, 3600));
      }
    }

    return true;
  }
};

// ==================== APP STATE ====================
const state = {
  currentMoodId: null,
  activityBatch: {},
  musicBatch: {},
  doneActivities: new Set(),
  playingTrackId: null
};

MOODS.forEach((m) => {
  state.activityBatch[m.id] = 0;
  state.musicBatch[m.id] = 0;
});

// ==================== DOM REFERENCES ====================
const body = document.body;
const screenHome = document.getElementById("screenHome");
const screenDetail = document.getElementById("screenDetail");
const moodGrid = document.getElementById("moodGrid");
const moodSwitcher = document.getElementById("moodSwitcher");
const backBtn = document.getElementById("backBtn");
const brandBtn = document.getElementById("brandBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const muteBtn = document.getElementById("muteBtn");
const muteIcon = document.getElementById("muteIcon");
const muteLabel = document.getElementById("muteLabel");

const chapterCaption = document.getElementById("chapterCaption");
const activitiesGrid = document.getElementById("activitiesGrid");
const musicGrid = document.getElementById("musicGrid");
const weatherParticles = document.getElementById("weatherParticles");
const toastMsg = document.getElementById("toastMsg");
const srAnnouncer = document.getElementById("srAnnouncer");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

let toastTimeout = null;

// ==================== HELPERS ====================
function getMoodById(id) {
  return MOODS.find((m) => m.id === id) || MOODS[0];
}

function getSliceOfThree(list, startIndex) {
  return [0, 1, 2].map((i) => list[(startIndex + i) % list.length]);
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function announce(msg) {
  srAnnouncer.textContent = "";
  window.setTimeout(() => {
    srAnnouncer.textContent = msg;
  }, 25);
}

function showToast(text) {
  if (!toastMsg) return;
  toastMsg.textContent = text;
  toastMsg.hidden = false;
  if (toastTimeout) window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toastMsg.hidden = true;
  }, 2200);
}

function stopActiveMusic() {
  if (state.playingTrackId !== null || audioEngine.activeTrackId !== null) {
    audioEngine.stop();
    state.playingTrackId = null;
  }
}

// ==================== WEATHER PARTICLE ENGINE ====================
function renderWeather(moodId) {
  weatherParticles.innerHTML = "";
  if (reducedMotionQuery.matches) return;

  const frag = document.createDocumentFragment();
  if (moodId === "default") {
    for (let i = 0; i < 12; i++) {
      const p = document.createElement("span");
      p.className = "petal petal--default";
      const s = rand(8, 13);
      p.style.cssText = `width:${s}px;height:${s * 0.72}px;left:${rand(0, 100)}%;--dur:${rand(12, 20)}s;--delay:${rand(-18, 0)}s`;
      frag.appendChild(p);
    }
  } else if (moodId === "happy") {
    for (let i = 0; i < 24; i++) {
      const p = document.createElement("span");
      p.className = "petal petal--happy";
      const s = rand(9, 15);
      p.style.cssText = `width:${s}px;height:${s * 0.74}px;left:${rand(-5, 100)}%;--dur:${rand(7.5, 13)}s;--delay:${rand(-13, 0)}s`;
      frag.appendChild(p);
    }
  } else if (moodId === "calm") {
    for (let i = 0; i < 16; i++) {
      const p = document.createElement("span");
      p.className = "petal petal--calm";
      const s = rand(8, 14);
      p.style.cssText = `width:${s}px;height:${s * 0.7}px;left:${rand(-10, 90)}%;--dur:${rand(14, 24)}s;--delay:${rand(-22, 0)}s`;
      frag.appendChild(p);
    }
  } else if (moodId === "energetic") {
    for (let i = 0; i < 26; i++) {
      const p = document.createElement("span");
      p.className = "petal petal--energetic";
      const s = rand(9, 15);
      p.style.cssText = `width:${s}px;height:${s * 0.68}px;left:${rand(-15, 70)}%;top:${rand(-10, 70)}%;--dur:${rand(2.8, 5.2)}s;--delay:${rand(-5, 0)}s`;
      frag.appendChild(p);
    }
    for (let i = 0; i < 9; i++) {
      const w = document.createElement("span");
      w.className = "wind-streak";
      w.style.cssText = `width:${rand(110, 220)}px;top:${rand(8, 84)}%;--dur:${rand(1.3, 2.4)}s;--delay:${rand(-2.4, 0)}s`;
      frag.appendChild(w);
    }
  } else if (moodId === "sad") {
    for (let i = 0; i < 60; i++) {
      const r = document.createElement("span");
      r.className = "raindrop";
      r.style.cssText = `height:${rand(18, 42)}px;left:${rand(0, 112)}%;--dur:${rand(0.9, 1.5)}s;--delay:${rand(-1.6, 0)}s`;
      frag.appendChild(r);
    }
  } else if (moodId === "stressed") {
    for (let i = 0; i < 20; i++) {
      const m = document.createElement("span");
      m.className = "mote";
      const s = rand(6, 15);
      m.style.cssText = `width:${s}px;height:${s}px;left:${rand(2, 96)}%;top:${rand(6, 92)}%;--dur:${rand(22, 36)}s;--delay:${rand(-20, 0)}s`;
      frag.appendChild(m);
    }
  }
  weatherParticles.appendChild(frag);
}

if (typeof reducedMotionQuery.addEventListener === "function") {
  reducedMotionQuery.addEventListener("change", () => renderWeather(state.currentMoodId || "default"));
}

// ==================== TREE PETAL BURST ====================
function spawnPetalBurst(clientX, clientY) {
  if (reducedMotionQuery.matches) return;
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("span");
    p.className = "burst-petal";
    const angle = (Math.PI * 2 * i) / 14 + rand(-0.25, 0.25);
    const dist = rand(48, 128);
    p.style.left = `${clientX}px`;
    p.style.top = `${clientY}px`;
    p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--dy", `${Math.sin(angle) * dist - rand(10, 34)}px`);
    p.style.setProperty("--rot", `${rand(120, 420)}deg`);
    document.body.appendChild(p);
    window.setTimeout(() => p.remove(), 950);
  }
}

document.querySelectorAll(".tree-gap").forEach((gap) => {
  gap.addEventListener("click", (e) => spawnPetalBurst(e.clientX, e.clientY));
});

// ==================== RENDER FUNCTIONS ====================
function createMoodButtons(container, activeId) {
  container.innerHTML = "";
  MOODS.forEach((mood) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glass-pill mood-pill ${mood.id === activeId ? "is-selected" : ""}`;
    btn.dataset.moodId = mood.id;
    btn.setAttribute("aria-pressed", mood.id === activeId ? "true" : "false");
    btn.innerHTML = `<span aria-hidden="true">${mood.emoji}</span><span>${mood.name}</span>`;
    btn.addEventListener("click", () => selectMood(mood.id));
    container.appendChild(btn);
  });
}

function updateRitualLight(mood) {
  const current = getSliceOfThree(mood.activities, state.activityBatch[mood.id] || 0);
  const doneCount = current.filter((a) => state.doneActivities.has(a.id)).length;
  body.setAttribute("data-done-count", String(doneCount));
}

function renderActivities(mood) {
  const items = getSliceOfThree(mood.activities, state.activityBatch[mood.id] || 0);
  activitiesGrid.innerHTML = "";

  items.forEach((act) => {
    const isDone = state.doneActivities.has(act.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glass-pill activity-pill pill-slide-in ${isDone ? "is-done" : ""}`;
    btn.setAttribute("aria-pressed", isDone ? "true" : "false");
    btn.innerHTML = `
      <span class="check-circle" aria-hidden="true">${isDone ? "✓" : ""}</span>
      <span aria-hidden="true">${act.icon}</span>
      <span class="pill-title">${act.title}</span>
      <span class="pill-meta">${isDone ? "Done" : act.time}</span>
    `;

    btn.addEventListener("click", () => {
      if (state.doneActivities.has(act.id)) {
        state.doneActivities.delete(act.id);
        announce(`Marked ${act.title} as not done.`);
      } else {
        state.doneActivities.add(act.id);
        showToast("✨ Nice work! The light grows brighter.");
        announce(`Nice work! Completed ${act.title}.`);
      }
      renderActivities(mood);
    });

    activitiesGrid.appendChild(btn);
  });

  updateRitualLight(mood);
}

function renderMusic(mood) {
  const items = getSliceOfThree(mood.music, state.musicBatch[mood.id] || 0);
  musicGrid.innerHTML = "";

  items.forEach((track) => {
    const isPlaying = state.playingTrackId === track.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glass-pill music-pill pill-slide-in ${isPlaying ? "is-playing" : ""}`;
    btn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    btn.innerHTML = `
      <span aria-hidden="true">${track.icon}</span>
      <span>${track.title}</span>
      ${
        isPlaying
          ? `<span class="pill-meta">• Now Playing</span><span class="equalizer" aria-hidden="true"><span></span><span></span><span></span></span>`
          : ""
      }
    `;

    btn.addEventListener("click", () => {
      const started = audioEngine.play(track);
      state.playingTrackId = started ? track.id : null;
      renderMusic(mood);
      announce(started ? `Now playing ${track.title}.` : `Stopped ${track.title}.`);
    });

    musicGrid.appendChild(btn);
  });
}

// ==================== NAVIGATION & CONTROLS ====================
function selectMood(moodId) {
  stopActiveMusic();
  state.currentMoodId = moodId;
  const mood = getMoodById(moodId);

  body.setAttribute("data-mood", mood.id);
  renderWeather(mood.id);
  chapterCaption.textContent = mood.caption;

  createMoodButtons(moodSwitcher, mood.id);
  renderActivities(mood);
  renderMusic(mood);

  screenHome.classList.remove("is-active");
  screenHome.hidden = true;
  screenDetail.hidden = false;
  window.requestAnimationFrame(() => screenDetail.classList.add("is-active"));
  announce(`Entered ${mood.name}. ${mood.caption}`);
}

function goHome() {
  stopActiveMusic();
  state.currentMoodId = null;
  body.setAttribute("data-mood", "default");
  body.setAttribute("data-done-count", "0");
  renderWeather("default");

  screenDetail.classList.remove("is-active");
  screenDetail.hidden = true;
  screenHome.hidden = false;
  window.requestAnimationFrame(() => screenHome.classList.add("is-active"));
  announce("Returned to opening scene.");
}

backBtn.addEventListener("click", goHome);
brandBtn.addEventListener("click", goHome);

surpriseBtn.addEventListener("click", () => {
  const pick = MOODS[Math.floor(Math.random() * MOODS.length)];
  selectMood(pick.id);
});

shuffleBtn.addEventListener("click", () => {
  if (!state.currentMoodId) return;
  stopActiveMusic();
  const mood = getMoodById(state.currentMoodId);

  shuffleBtn.classList.remove("is-spinning");
  void shuffleBtn.offsetWidth;
  shuffleBtn.classList.add("is-spinning");

  state.activityBatch[mood.id] = (state.activityBatch[mood.id] + 3) % mood.activities.length;
  state.musicBatch[mood.id] = (state.musicBatch[mood.id] + 3) % mood.music.length;

  renderActivities(mood);
  renderMusic(mood);
  announce(`New chapter mix for ${mood.name}.`);
});

muteBtn.addEventListener("click", () => {
  const nextMuted = !audioEngine.muted;
  audioEngine.setMuted(nextMuted);
  muteBtn.classList.toggle("is-muted", nextMuted);
  muteBtn.setAttribute("aria-pressed", nextMuted ? "true" : "false");
  muteIcon.textContent = nextMuted ? "🔇" : "🔊";
  muteLabel.textContent = nextMuted ? "Muted" : "Sound";
  announce(nextMuted ? "Sound muted." : "Sound unmuted.");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.currentMoodId !== null) {
    goHome();
    const first = moodGrid.querySelector(".mood-pill");
    if (first) first.focus();
  }
});

// ==================== SUBTLE PARALLAX (SHARP, FLAT ON BG) ====================
(function initParallax() {
  const root = document.documentElement;
  let targetX = 0, targetY = 0, curX = 0, curY = 0;

  window.addEventListener("mousemove", (e) => {
    if (reducedMotionQuery.matches) return;
    targetX = (e.clientX / window.innerWidth) * 2 - 1;
    targetY = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
  });

  function tick() {
    if (!reducedMotionQuery.matches) {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      root.style.setProperty("--bg-tx", `${(-curX * 6).toFixed(1)}px`);
      root.style.setProperty("--bg-ty", `${(-curY * 6).toFixed(1)}px`);
      root.style.setProperty("--mid-tx", `${(-curX * 16).toFixed(1)}px`);
      root.style.setProperty("--mid-ty", `${(-curY * 16).toFixed(1)}px`);
      root.style.setProperty("--fg-tx", `${(-curX * 26).toFixed(1)}px`);
      root.style.setProperty("--fg-ty", `${(-curY * 26).toFixed(1)}px`);
    } else {
      root.style.setProperty("--bg-tx", "0px");
      root.style.setProperty("--bg-ty", "0px");
      root.style.setProperty("--mid-tx", "0px");
      root.style.setProperty("--mid-ty", "0px");
      root.style.setProperty("--fg-tx", "0px");
      root.style.setProperty("--fg-ty", "0px");
    }
    window.requestAnimationFrame(tick);
  }
  window.requestAnimationFrame(tick);
})();

// ==================== INIT ====================
createMoodButtons(moodGrid, null);
renderWeather("default");
