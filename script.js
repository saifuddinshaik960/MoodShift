// ==================== DATA FOR ALL 5 MOODS ====================
const MOODS = [
  {
    id: "happy",
    name: "Happy",
    emoji: "😊",
    activities: [
      { id: "h1", icon: "🧘", title: "Box Breathing", minutes: 5, tip: "Inhale 4s, hold 4s, exhale 4s, hold 4s. Keep it light and steady." },
      { id: "h2", icon: "🚶", title: "Mindful Walk", minutes: 10, tip: "Walk slowly and notice three bright things around you." },
      { id: "h3", icon: "🙆", title: "Quick Stretch", minutes: 5, tip: "Reach overhead, roll your shoulders, and shake out your arms." },
      { id: "h4", icon: "📸", title: "Golden Photo", minutes: 5, tip: "Capture one small detail that makes you smile right now." },
      { id: "h5", icon: "📝", title: "Write 3 Wins", minutes: 4, tip: "List three good moments from today to savor later." },
      { id: "h6", icon: "💬", title: "Send a Compliment", minutes: 3, tip: "Text someone you appreciate and share your good energy." }
    ],
    music: [
      { id: "hm1", icon: "🎸", title: "Acoustic Indie", sound: "acoustic" },
      { id: "hm2", icon: "🎧", title: "Upbeat Lo-fi", sound: "lofi_up" },
      { id: "hm3", icon: "🎹", title: "Soft Piano", sound: "piano_bright" },
      { id: "hm4", icon: "🎺", title: "Jazz Hop", sound: "jazz" },
      { id: "hm5", icon: "🌴", title: "Tropical Breeze", sound: "tropical" },
      { id: "hm6", icon: "🥁", title: "Disco Groove", sound: "disco" }
    ]
  },
  {
    id: "calm",
    name: "Calm",
    emoji: "😌",
    activities: [
      { id: "c1", icon: "🍵", title: "Warm Tea Pause", minutes: 5, tip: "Sip slowly away from screens and enjoy the warmth." },
      { id: "c2", icon: "📖", title: "Read a Chapter", minutes: 15, tip: "Settle into a comfortable spot and read at an easy pace." },
      { id: "c3", icon: "🪟", title: "Sky Watching", minutes: 5, tip: "Rest your eyes on the horizon and follow the clouds." },
      { id: "c4", icon: "🧘", title: "Gentle Stretch", minutes: 7, tip: "Release your neck, jaw, and shoulders with slow breaths." },
      { id: "c5", icon: "📓", title: "Slow Journal", minutes: 10, tip: "Write a few honest lines about what feels peaceful today." },
      { id: "c6", icon: "🪴", title: "Tidy One Corner", minutes: 8, tip: "Clear one small spot slowly to keep your space light." }
    ],
    music: [
      { id: "cm1", icon: "🌧️", title: "Rain & Piano", sound: "rain_piano" },
      { id: "cm2", icon: "🎧", title: "Chill Lo-fi", sound: "lofi_calm" },
      { id: "cm3", icon: "🌊", title: "Ocean Waves", sound: "ocean" },
      { id: "cm4", icon: "🎻", title: "Soft Strings", sound: "strings" },
      { id: "cm5", icon: "🪕", title: "Warm Folk", sound: "acoustic" },
      { id: "cm6", icon: "🎷", title: "Café Jazz", sound: "jazz" }
    ]
  },
  {
    id: "energetic",
    name: "Energetic",
    emoji: "⚡",
    activities: [
      { id: "e1", icon: "🏃", title: "Brisk Walk", minutes: 12, tip: "Step out at a brisk pace and let the breeze reset your mind." },
      { id: "e2", icon: "🚀", title: "Power Sprint", minutes: 20, tip: "Pick one tough task and give it focused momentum." },
      { id: "e3", icon: "🤸", title: "Jump & Stretch", minutes: 5, tip: "Do 20 light jumps followed by a full-body stretch." },
      { id: "e4", icon: "💡", title: "5 Bold Ideas", minutes: 8, tip: "Jot down five exciting ideas without filtering yourself." },
      { id: "e5", icon: "🧹", title: "Power Tidy", minutes: 10, tip: "Race the timer to reset your desk or room." },
      { id: "e6", icon: "📞", title: "Call a Friend", minutes: 10, tip: "Catch up with someone while your energy is high." }
    ],
    music: [
      { id: "em1", icon: "⚡", title: "Electronic Pulse", sound: "electronic" },
      { id: "em2", icon: "🎸", title: "Alt Rock Riff", sound: "rock" },
      { id: "em3", icon: "🎧", title: "Synthwave Run", sound: "synthwave" },
      { id: "em4", icon: "🥁", title: "Dance Beat", sound: "disco" },
      { id: "em5", icon: "🔥", title: "Upbeat Tempo", sound: "lofi_up" },
      { id: "em6", icon: "🎺", title: "Funk Brass", sound: "tropical" }
    ]
  },
  {
    id: "sad",
    name: "Sad",
    emoji: "🌧️",
    activities: [
      { id: "s1", icon: "💧", title: "Drink Water", minutes: 2, tip: "Take one tiny, caring sip of water to gently reset." },
      { id: "s2", icon: "🛋️", title: "Cozy Rest", minutes: 10, tip: "Wrap up somewhere warm and rest without guilt." },
      { id: "s3", icon: "✍️", title: "Write Thoughts", minutes: 10, tip: "Put heavy feelings on paper so you don't hold them alone." },
      { id: "s4", icon: "🚶", title: "Slow Walk", minutes: 10, tip: "Fresh air and gentle movement can soften a rough hour." },
      { id: "s5", icon: "🎬", title: "Comfort Clip", minutes: 8, tip: "Watch something familiar and kind that feels safe." },
      { id: "s6", icon: "🤝", title: "Text a Friend", minutes: 5, tip: "A simple message can make the day feel much lighter." }
    ],
    music: [
      { id: "sm1", icon: "🎹", title: "Soft Piano", sound: "piano_sad" },
      { id: "sm2", icon: "🌧️", title: "Rainy Lo-fi", sound: "rain_piano" },
      { id: "sm3", icon: "🌙", title: "Late Night Pad", sound: "drone_soft" },
      { id: "sm4", icon: "🎻", title: "Gentle Strings", sound: "strings" },
      { id: "sm5", icon: "🌊", title: "Soft Waves", sound: "ocean" },
      { id: "sm6", icon: "🎸", title: "Quiet Acoustic", sound: "acoustic_slow" }
    ]
  },
  {
    id: "stressed",
    name: "Stressed",
    emoji: "😮‍💨",
    activities: [
      { id: "st1", icon: "🌬️", title: "Box Breathing", minutes: 4, tip: "Breathe in 4s, hold 4s, breathe out 4s, hold 4s." },
      { id: "st2", icon: "🗒️", title: "Brain-Dump List", minutes: 6, tip: "Write everything down and circle just ONE next step." },
      { id: "st3", icon: "📵", title: "Mute Alerts", minutes: 15, tip: "Put your phone face down and give your mind true quiet." },
      { id: "st4", icon: "🙆", title: "Neck Release", minutes: 5, tip: "Drop your shoulders and tilt your head slowly side to side." },
      { id: "st5", icon: "🧊", title: "Cool Splash", minutes: 2, tip: "Cool water on your face helps signal your body to slow down." },
      { id: "st6", icon: "👀", title: "Eye Break", minutes: 3, tip: "Look at something far away to soften tired eyes." }
    ],
    music: [
      { id: "stm1", icon: "🎶", title: "Binaural Calm", sound: "binaural" },
      { id: "stm2", icon: "🌲", title: "Forest Mist", sound: "forest" },
      { id: "stm3", icon: "🎹", title: "Slow Piano", sound: "piano_sad" },
      { id: "stm4", icon: "🔔", title: "Soft Chimes", sound: "chimes" },
      { id: "stm5", icon: "🌊", title: "Ocean Drift", sound: "ocean" },
      { id: "stm6", icon: "🎻", title: "Warm Drone", sound: "drone_soft" }
    ]
  }
];

// ==================== WEB AUDIO API SYNTH ENGINE ====================
const audioEngine = {
  ctx: null,
  master: null,
  timers: [],
  nodes: [],
  activeTrackId: null,

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.24;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  },

  stop() {
    this.timers.forEach((id) => window.clearInterval(id));
    this.timers = [];
    this.nodes.forEach((node) => {
      try {
        if (typeof node.stop === "function") node.stop();
        if (typeof node.disconnect === "function") node.disconnect();
      } catch (_) {}
    });
    this.nodes = [];
    this.activeTrackId = null;
  },

  addNode(node) {
    this.nodes.push(node);
    return node;
  },

  createNoiseBuffer(seconds = 3) {
    const sampleRate = this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(1, sampleRate * seconds, sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      // Smooth brown/pink-ish noise
      data[i] = (last + 0.04 * white) / 1.04;
      last = data[i];
      data[i] *= 2.8;
    }
    return buffer;
  },

  playTone(freq, duration, type = "sine", peak = 0.22, startOffset = 0) {
    const now = this.ctx.currentTime + startOffset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  },

  startNoiseLayer(filterType, freq, q, gainValue) {
    const src = this.addNode(this.ctx.createBufferSource());
    src.buffer = this.createNoiseBuffer(4);
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    filter.Q.value = q;

    const gain = this.ctx.createGain();
    gain.gain.value = gainValue;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start();
    return { src, filter, gain };
  },

  startDrone(freqs, type = "sine", gainVal = 0.1) {
    freqs.forEach((f) => {
      const osc = this.addNode(this.ctx.createOscillator());
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = f;
      gain.gain.value = gainVal;
      osc.connect(gain);
      gain.connect(this.master);
      osc.start();
    });
  },

  play(track) {
    if (this.activeTrackId === track.id) {
      this.stop();
      return false;
    }

    this.stop();
    this.ensureContext();
    this.activeTrackId = track.id;

    const s = track.sound;
    let step = 0;

    if (s === "acoustic" || s === "acoustic_slow") {
      const notes = s === "acoustic"
        ? [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 349.23, 440.0, 392.0]
        : [220.0, 261.63, 329.63, 293.66, 246.94, 329.63];
      const tempo = s === "acoustic" ? 420 : 880;
      const playStep = () => this.playTone(notes[step++ % notes.length], 0.9, "triangle", 0.22);
      playStep();
      this.timers.push(window.setInterval(playStep, tempo));
    } else if (s === "piano_bright" || s === "piano_sad") {
      const chords = s === "piano_bright"
        ? [[261.63, 329.63, 392.0], [293.66, 349.23, 440.0], [329.63, 392.0, 493.88], [349.23, 440.0, 523.25]]
        : [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66], [164.81, 196.0, 246.94]];
      const playStep = () => {
        const chord = chords[step++ % chords.length];
        chord.forEach((f, idx) => this.playTone(f, 2.2, "sine", 0.14, idx * 0.12));
      };
      playStep();
      this.timers.push(window.setInterval(playStep, s === "piano_bright" ? 1800 : 2600));
    } else if (s === "lofi_up" || s === "lofi_calm") {
      this.startNoiseLayer("lowpass", 900, 0.7, 0.08);
      const chords = s === "lofi_up"
        ? [[261.63, 329.63, 392.0, 493.88], [220.0, 261.63, 329.63, 392.0]]
        : [[196.0, 246.94, 293.66, 369.99], [174.61, 220.0, 261.63, 329.63]];
      const beatMs = s === "lofi_up" ? 560 : 760;
      const playStep = () => {
        if (step % 2 === 0) this.playTone(75, 0.18, "sine", 0.34);
        if (step % 4 === 0) {
          chords[(step / 4) % chords.length | 0].forEach((f) => this.playTone(f, 1.8, "triangle", 0.08));
        }
        step++;
      };
      playStep();
      this.timers.push(window.setInterval(playStep, beatMs));
    } else if (s === "rain_piano") {
      this.startNoiseLayer("bandpass", 1100, 0.6, 0.24);
      const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 329.63];
      const playStep = () => this.playTone(notes[step++ % notes.length], 2.4, "sine", 0.12);
      playStep();
      this.timers.push(window.setInterval(playStep, 1900));
    } else if (s === "ocean") {
      const layer = this.startNoiseLayer("lowpass", 420, 0.8, 0.36);
      const lfo = this.addNode(this.ctx.createOscillator());
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(layer.filter.frequency);
      lfo.start();
    } else if (s === "forest") {
      this.startNoiseLayer("bandpass", 650, 1.2, 0.18);
      const birdNotes = [880, 1046.5, 1174.66, 987.77];
      this.timers.push(window.setInterval(() => {
        const f = birdNotes[step++ % birdNotes.length];
        this.playTone(f, 0.28, "sine", 0.05);
        this.playTone(f * 1.12, 0.22, "sine", 0.04, 0.16);
      }, 2800));
    } else if (s === "electronic" || s === "synthwave") {
      const seq = s === "electronic"
        ? [130.81, 130.81, 164.81, 196.0, 146.83, 196.0, 220.0, 196.0]
        : [110.0, 164.81, 220.0, 261.63, 146.83, 220.0, 164.81, 196.0];
      const playStep = () => {
        this.playTone(seq[step % seq.length], 0.22, "sawtooth", 0.09);
        if (step % 2 === 0) this.playTone(68, 0.15, "sine", 0.32);
        step++;
      };
      playStep();
      this.timers.push(window.setInterval(playStep, s === "electronic" ? 240 : 300));
    } else if (s === "rock") {
      const riffs = [146.83, 146.83, 174.61, 196.0, 146.83, 220.0, 196.0, 174.61];
      const playStep = () => {
        const f = riffs[step++ % riffs.length];
        this.playTone(f, 0.24, "square", 0.08);
        this.playTone(f * 1.5, 0.22, "sawtooth", 0.05);
      };
      playStep();
      this.timers.push(window.setInterval(playStep, 280));
    } else if (s === "disco" || s === "tropical") {
      const notes = s === "disco"
        ? [261.63, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63]
        : [329.63, 392.0, 493.88, 587.33, 493.88, 392.0];
      const playStep = () => {
        this.playTone(notes[step % notes.length], 0.26, "triangle", 0.16);
        if (step % 2 === 0) this.playTone(90, 0.14, "sine", 0.26);
        step++;
      };
      playStep();
      this.timers.push(window.setInterval(playStep, s === "disco" ? 310 : 380));
    } else if (s === "jazz") {
      const chords = [
        [261.63, 311.13, 392.0, 466.16],
        [293.66, 349.23, 440.0, 523.25],
        [233.08, 293.66, 349.23, 440.0]
      ];
      const playStep = () => {
        chords[step++ % chords.length].forEach((f, idx) => this.playTone(f, 1.4, "sine", 0.11, idx * 0.04));
      };
      playStep();
      this.timers.push(window.setInterval(playStep, 1400));
    } else if (s === "strings" || s === "drone_soft") {
      this.startDrone(s === "strings" ? [196.0, 293.66, 392.0] : [130.81, 196.0, 246.94], "sine", 0.11);
    } else if (s === "binaural") {
      // Gentle calming beat difference (200 Hz & 206 Hz)
      this.startDrone([200, 206], "sine", 0.14);
    } else if (s === "chimes") {
      const notes = [523.25, 659.25, 783.99, 1046.5, 880.0];
      const playStep = () => this.playTone(notes[step++ % notes.length], 2.8, "sine", 0.14);
      playStep();
      this.timers.push(window.setInterval(playStep, 1850));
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
  playingTrackId: null,
  // Modal timer state
  activeActivity: null,
  timerSeconds: 0,
  timerRunning: false,
  timerInterval: null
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

const selectedMoodName = document.getElementById("selectedMoodName");
const selectedMoodEmoji = document.getElementById("selectedMoodEmoji");
const activitiesGrid = document.getElementById("activitiesGrid");
const musicGrid = document.getElementById("musicGrid");
const weatherParticles = document.getElementById("weatherParticles");

// Modal DOM
const activityModal = document.getElementById("activityModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalEmoji = document.getElementById("modalEmoji");
const modalTitle = document.getElementById("modalTitle");
const modalTip = document.getElementById("modalTip");
const timerDisplay = document.getElementById("timerDisplay");
const timerToggleBtn = document.getElementById("timerToggleBtn");
const timerResetBtn = document.getElementById("timerResetBtn");
const modalDoneBtn = document.getElementById("modalDoneBtn");

const srAnnouncer = document.getElementById("srAnnouncer");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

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

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function announce(msg) {
  srAnnouncer.textContent = "";
  window.setTimeout(() => {
    srAnnouncer.textContent = msg;
  }, 25);
}

// ==================== WEATHER PARTICLES ====================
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
    for (let i = 0; i < 56; i++) {
      const r = document.createElement("span");
      r.className = "raindrop";
      r.style.cssText = `height:${rand(18, 42)}px;left:${rand(0, 112)}%;--dur:${rand(0.95, 1.55)}s;--delay:${rand(-1.6, 0)}s`;
      frag.appendChild(r);
    }
  } else if (moodId === "stressed") {
    for (let i = 0; i < 18; i++) {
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

// ==================== RENDER MOOD BUTTONS ====================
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

// ==================== RENDER ACTIVITIES & MUSIC ====================
function renderActivities(mood) {
  const items = getSliceOfThree(mood.activities, state.activityBatch[mood.id] || 0);
  activitiesGrid.innerHTML = "";
  items.forEach((act) => {
    const isDone = state.doneActivities.has(act.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glass-pill activity-pill ${isDone ? "is-done" : ""}`;
    btn.innerHTML = `
      <span aria-hidden="true">${isDone ? "✅" : act.icon}</span>
      <span class="pill-title">${act.title}</span>
      <span class="pill-meta">• ${isDone ? "Done" : `${act.minutes}m`}</span>
    `;
    btn.addEventListener("click", () => openActivityModal(act));
    activitiesGrid.appendChild(btn);
  });
}

function renderMusic(mood) {
  const items = getSliceOfThree(mood.music, state.musicBatch[mood.id] || 0);
  musicGrid.innerHTML = "";
  items.forEach((track) => {
    const isPlaying = state.playingTrackId === track.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `glass-pill music-pill ${isPlaying ? "is-playing" : ""}`;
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

// ==================== ACTIVITY TIMER POPUP ====================
function pauseTimer() {
  if (state.timerInterval) {
    window.clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.timerRunning = false;
  timerToggleBtn.textContent = state.timerSeconds === 0 ? "▶ Done" : "▶ Start";
}

function openActivityModal(act) {
  pauseTimer();
  state.activeActivity = act;
  state.timerSeconds = act.minutes * 60;

  modalEmoji.textContent = act.icon;
  modalTitle.textContent = act.title;
  modalTip.textContent = act.tip;
  timerDisplay.textContent = formatTime(state.timerSeconds);
  timerToggleBtn.textContent = "▶ Start";

  const isDone = state.doneActivities.has(act.id);
  modalDoneBtn.textContent = isDone ? "↺ Undo Done" : "✓ Done";

  activityModal.hidden = false;
  timerToggleBtn.focus();
}

function closeActivityModal() {
  pauseTimer();
  activityModal.hidden = true;
  state.activeActivity = null;
}

timerToggleBtn.addEventListener("click", () => {
  if (!state.activeActivity) return;
  if (state.timerRunning) {
    pauseTimer();
    return;
  }
  if (state.timerSeconds <= 0) {
    state.timerSeconds = state.activeActivity.minutes * 60;
    timerDisplay.textContent = formatTime(state.timerSeconds);
  }
  state.timerRunning = true;
  timerToggleBtn.textContent = "⏸ Pause";
  state.timerInterval = window.setInterval(() => {
    state.timerSeconds -= 1;
    if (state.timerSeconds <= 0) {
      state.timerSeconds = 0;
      timerDisplay.textContent = "00:00";
      pauseTimer();
      announce(`${state.activeActivity.title} timer finished.`);
    } else {
      timerDisplay.textContent = formatTime(state.timerSeconds);
    }
  }, 1000);
});

timerResetBtn.addEventListener("click", () => {
  if (!state.activeActivity) return;
  pauseTimer();
  state.timerSeconds = state.activeActivity.minutes * 60;
  timerDisplay.textContent = formatTime(state.timerSeconds);
});

modalDoneBtn.addEventListener("click", () => {
  if (!state.activeActivity || !state.currentMoodId) return;
  const id = state.activeActivity.id;
  if (state.doneActivities.has(id)) {
    state.doneActivities.delete(id);
    announce(`Marked ${state.activeActivity.title} as not done.`);
  } else {
    state.doneActivities.add(id);
    announce(`Marked ${state.activeActivity.title} as done.`);
  }
  renderActivities(getMoodById(state.currentMoodId));
  closeActivityModal();
});

modalCloseBtn.addEventListener("click", closeActivityModal);
activityModal.addEventListener("click", (e) => {
  if (e.target === activityModal) closeActivityModal();
});

function stopActiveMusic() {
  if (state.playingTrackId !== null || audioEngine.activeTrackId !== null) {
    audioEngine.stop();
    state.playingTrackId = null;
  }
}

// ==================== NAVIGATION & EVENTS ====================
function selectMood(moodId) {
  stopActiveMusic();
  state.currentMoodId = moodId;
  const mood = getMoodById(moodId);

  body.setAttribute("data-mood", mood.id);
  renderWeather(mood.id);
  selectedMoodName.textContent = mood.name;
  selectedMoodEmoji.textContent = mood.emoji;

  createMoodButtons(moodSwitcher, mood.id);
  renderActivities(mood);
  renderMusic(mood);

  screenHome.classList.remove("is-active");
  screenHome.hidden = true;
  screenDetail.hidden = false;
  window.requestAnimationFrame(() => screenDetail.classList.add("is-active"));
  announce(`Switched to ${mood.name} mood.`);
}

function goHome() {
  stopActiveMusic();
  closeActivityModal();
  state.currentMoodId = null;
  body.setAttribute("data-mood", "default");
  renderWeather("default");

  screenDetail.classList.remove("is-active");
  screenDetail.hidden = true;
  screenHome.hidden = false;
  window.requestAnimationFrame(() => screenHome.classList.add("is-active"));
  announce("Returned to home screen.");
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
  announce(`Shuffled suggestions for ${mood.name}.`);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!activityModal.hidden) {
      closeActivityModal();
    } else if (state.currentMoodId !== null) {
      goHome();
    }
  }
});

// ==================== INIT ====================
createMoodButtons(moodGrid, null);
renderWeather("default");
