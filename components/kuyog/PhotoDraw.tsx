"use client";
import { useState } from "react";

// A real photo over its own pencil drawing. Dragging the slider moves the pencil.
export default function PhotoDraw() {
  const [x, setX] = useState(62);
  return (
    <div className="kg-photo">
      <div style={{ "--x": `${x}%` } as React.CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/kuyog/places/boracay-drawing.jpg" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/kuyog/places/boracay.jpg" alt="A straw umbrella on the white sand of Boracay" />
        <svg viewBox="-20 -90 60 100" aria-hidden="true"><g transform="rotate(28)">
          <path d="M0 0l-7-16h14Z" fill="#f3d3a4" /><path d="M0 0l-2.6-6h5.2Z" fill="#14213d" />
          <path d="M-7-16h14v-46h-14Z" fill="#ffb720" /><path d="M-7-62h14v-9a4 4 0 0 0-4-4h-6a4 4 0 0 0-4 4Z" fill="#ff8d9b" />
        </g></svg>
        <input type="range" min="0" max="100" value={x} onChange={(e) => setX(+e.target.value)} aria-label="How much of the photo is colored in" />
      </div>
    </div>
  );
}
