import { read, save } from "./saved";

// Every sound is made here with the Web Audio API, so there are no audio files to load.
let audio: AudioContext | null = null;
let out: GainNode | null = null;
const LOUD = 0.32;
export const soundOn = () => read("sound") !== "off";

function ready() {
  if (!soundOn()) return null;
  if (!audio) {
    audio = new AudioContext();
    out = audio.createGain();
    out.gain.value = LOUD;
    const soften = audio.createBiquadFilter();
    soften.type = "lowpass";
    soften.frequency.value = 5200;
    out.connect(soften).connect(audio.createDynamicsCompressor()).connect(audio.destination);
  }
  if (audio.state === "suspended") void audio.resume();
  return audio;
}

type Note = { to?: number; at?: number; long?: number; type?: OscillatorType; loud?: number };
function note(pitch: number, { to = pitch, at = 0, long = 0.16, type = "sine", loud = 0.5 }: Note = {}) {
  const ctx = ready();
  if (!ctx) return;
  const start = ctx.currentTime + at, osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(pitch, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + long);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(loud, start + 0.008); // a short fade in and out, so nothing clicks
  gain.gain.exponentialRampToValueAtTime(0.0001, start + long);
  osc.connect(gain).connect(out!);
  osc.start(start);
  osc.stop(start + long + 0.02);
}

// Five notes that sound good in any order, going up an octave every five steps.
const SCALE = [261.6, 293.7, 329.6, 392, 440];
const step = (n: number) => SCALE[n % 5] * 2 ** Math.min(3, Math.floor(n / 5));

export const sounds = {
  tap: () => note(420, { to: 560, long: 0.09, loud: 0.35 }),
  drop: () => { note(190, { to: 90, long: 0.14, type: "triangle", loud: 0.8 }); note(700, { to: 420, long: 0.05, loud: 0.15 }); },
  perfect: (streak: number) => { note(step(streak + 4), { long: 0.38, loud: 0.5 }); note(step(streak + 4) * 2, { long: 0.5, loud: 0.14, at: 0.03 }); },
  over: () => [392, 329.6, 261.6].forEach((p, i) => note(p, { at: i * 0.13, long: 0.32, type: "triangle", loud: 0.45 })),
  flip: () => note(620, { to: 880, long: 0.07, type: "triangle", loud: 0.3 }),
  match: (pairs: number) => { note(step(pairs + 2), { long: 0.26 }); note(step(pairs + 4), { at: 0.09, long: 0.36 }); },
  miss: () => note(240, { to: 180, long: 0.18, type: "triangle", loud: 0.4 }),
  tick: () => note(880, { long: 0.05, type: "triangle", loud: 0.22 }),
  snip: (n: number) => note(1250 + n * 60, { to: 700, long: 0.05, type: "triangle", loud: 0.3 }),
  squeeze: () => { note(150, { to: 70, long: 0.16, type: "triangle", loud: 0.9 }); note(1500, { to: 900, long: 0.04, at: 0.02, loud: 0.3 }); },
  rise: (n: number) => note(step(n + 1), { long: 0.2, loud: 0.4 }),
  hit: () => { note(660, { long: 0.12 }); note(990, { at: 0.07, long: 0.26 }); },
  win: () => [0, 2, 3, 5, 7].forEach((n, i) => note(step(n + 3), { at: i * 0.085, long: 0.42, loud: 0.42 })),
};

export function setSound(on: boolean) {
  save("sound", on ? "on" : "off");
  if (audio && out) out.gain.setTargetAtTime(on ? LOUD : 0, audio.currentTime, 0.015); // cut anything still playing
  if (on) sounds.hit();
}
