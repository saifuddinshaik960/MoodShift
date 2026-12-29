# 🌸 MoodShift

An interactive, story-driven mood-adaptive web experience where every emotion transforms the atmosphere, weather, and soundscape around a solitary cherry blossom tree.

**Live Demo:** [https://saifuddinshaik960.github.io/MoodShift/](https://saifuddinshaik960.github.io/MoodShift/)

## ✨ Highlights

- **3-Act Visual Narrative:** Guides users from an uncluttered opening scene (*Act I*) into a mood-responsive living chapter (*Act II*) and actionable micro-rituals with ambient audio (*Act III*).
- **5 Dynamic Mood Chapters:** Smooth 1-second visual and atmospheric transitions across **Happy**, **Calm**, **Energetic**, **Sad**, and **Stressed**—plus a **Let Fate Choose (Surprise Me)** mode.
- **Mood-Reactive Tree & Weather Layers:** Targeted canopy color shifts, gentle breathing/wind sway animations, and non-blocking particle layers (sunbeams, drifting petals, falling rain, and mist) keep the central tree expressive while preserving full clickability.
- **Built-In Web Audio API Soundscapes:** Synthesizes genre-matched ambient audio directly in the browser (filtered rain with warm chords, ocean waves, mellow lo-fi progressions, energetic synth pulses, and harmonic singing bowls) with zero external audio files.
- **High-Contrast Frosted-Glass UI:** Compact dark glass pills with mood-matched accent borders, animated equalizer bars for active tracks, activity completion light rewards, shuffle suggestions, keyboard navigation, and `prefers-reduced-motion` support.

## 🛠️ Tech Stack

- **Frontend:** Semantic HTML5, Modern CSS3 (Custom Properties, Backdrop Filters, Keyframe Animations)
- **Logic & Audio:** Vanilla JavaScript (ES6+), Web Audio API
- **Hosting:** GitHub Pages

## 📁 Project Structure

```text
MoodShift/
├── index.html       # 3-Act story layout and accessible glass pill controls
├── styles.css       # Frosted-glass styling, mood themes, and weather particle layers
├── script.js        # Mood state engine, activity/music shuffling, and Web Audio synthesizer
└── background.png   # Central cherry blossom landscape asset
```

## 🚀 Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/saifuddinshaik960/MoodShift.git
   cd MoodShift
   ```
2. Open `index.html` directly in any modern browser (or serve with VS Code Live Server / `npx serve .`).
