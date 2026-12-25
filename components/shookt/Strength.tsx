"use client";
import { useState } from "react";
import { wavePath } from "./wave";

const BASE = 5.3; // the quake on Dec 24, 2026
const SIZE = 11; // how tall its wave is drawn, in px
const EDGE = 150; // half the height of the paper

const round = (n: number) => (n < 10 ? n.toFixed(1).replace(".0", "") : Math.round(n).toLocaleString("en-US"));

// One step up in magnitude means waves 10 times bigger and about 32 times more energy.
export default function Strength() {
  const [mag, setMag] = useState(BASE);
  const step = mag - BASE;
  const waves = 10 ** Math.abs(step);
  const energy = 10 ** (1.5 * Math.abs(step));
  const height = SIZE * 10 ** step;
  const word = step > 0 ? "bigger" : "smaller";

  return (
    <div className="sk-strength">
      <div className="sk-sheet">
        <svg viewBox={`0 ${-EDGE} 1000 ${EDGE * 2}`} preserveAspectRatio="none" aria-hidden="true"><path d={wavePath(1000, height)} data-hot={step !== 0} /></svg>
        <strong>{mag.toFixed(1)}</strong>
        {height > EDGE && <em>Off the paper</em>}
      </div>
      <input type="range" min="4" max="7" step="0.1" value={mag} onChange={(e) => setMag(+e.target.value)} aria-label="Magnitude" aria-valuetext={`Magnitude ${mag.toFixed(1)}`} />
      <p role="status">
        {Math.abs(step) < 0.05
          ? "This is the 5.3 from December 24. Drag to compare."
          : <><b>{round(waves)}× {word} waves</b> than that 5.3, with about {round(energy)}× {step > 0 ? "more" : "less"} energy.</>}
      </p>
    </div>
  );
}
