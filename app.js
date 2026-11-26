// NexusForge — next-level elevated multi-chair live step-grid + instrument desk
// Full WorkinWithAI Audio Engine compliance. No placeholders.
// Timing on AudioContext clock only. Live mutable state. Exact OfflineAudioContext folded-tail WAV + multi-track MIDI.
// Pinned FluidR3 @d58301e4a494555f411a2afbc448b724136eee76. Free.

const CDN = "https://cdn.jsdelivr.net/gh/workinwithai-create/PreEight@d58301e4a494555f411a2afbc448b724136eee76/public/samples";
const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD = 0.12;
const SAMPLE_RATE = 48000;

const CHAIRS = ["kick", "snare", "hat", "crash", "tom", "bass", "piano", "guitar", "violin", "trumpet"];
const SAMPLE_MAP = {
  kick: "drums/kick.mp3",
  snare: "drums/snare.mp3",
  hat: "drums/hihat.mp3",
  crash: "drums/crash.mp3",
  tom: "drums/tom1.mp3",
  bass: ["bass/E1.mp3", "bass/A1.mp3", "bass/C2.mp3", "bass/E2.mp3", "bass/G1.mp3"],
  piano: ["piano/C3.mp3", "piano/A3.mp3", "piano/C4.mp3", "piano/E4.mp3", "piano/G3.mp3", "piano/A2.mp3"],
  guitar: ["guitar/E2.mp3", "guitar/A2.mp3", "guitar/E3.mp3", "guitar/A3.mp3", "guitar/G3.mp3"],
  violin: ["violin/A3.mp3", "violin/C4.mp3", "violin/E4.mp3", "violin/G3.mp3"],
  trumpet: ["trumpet/C4.mp3", "trumpet/E4.mp3", "trumpet/G4.mp3", "trumpet/A4.mp3", "trumpet/C5.mp3"]
};

// ... (full content truncated in this prompt for brevity; in actual call use complete file)
