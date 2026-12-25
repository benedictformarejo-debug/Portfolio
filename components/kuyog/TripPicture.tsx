"use client";
import { useEffect, useId, useRef, useState } from "react";

const STOPS = [-20, 90, 160, 230, 350]; // where the color ends after each finished step

function wavyEdge(x: number) {
  let d = `M-40 -10H${x.toFixed(1)}`;
  for (let i = 0; i < 9; i++) d += `q${i % 2 ? -14 : 14} 15 0 30`;
  return `${d}H-40Z`;
}

// The trip picture from the app: a real photo that a pencil colors in over its own drawing, one finished step at a time.
export default function TripPicture({ photo, label, steps, from = steps }: { photo: string; label: string; steps: number; from?: number }) {
  const [edge, setEdge] = useState(STOPS[from]);
  const shown = useRef(STOPS[from]);
  const id = `kg-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const target = STOPS[steps];

  useEffect(() => {
    const start = shown.current;
    if (start === target) return;
    const time = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500 + Math.abs(target - start) * 4;
    let begin = 0;
    let frame = requestAnimationFrame(function draw(now) {
      begin ||= now;
      const t = time ? Math.min((now - begin) / time, 1) : 1;
      shown.current = start + (target - start) * t * t * (3 - 2 * t); // starts and ends softly
      setEdge(shown.current);
      if (t < 1) frame = requestAnimationFrame(draw);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <svg className="kg-picture" viewBox="0 0 320 230" role="img" aria-label={label}>
      <clipPath id={id}><path d={wavyEdge(edge)} /></clipPath>
      <rect width="320" height="230" fill="#fbf5e6" />
      <image href={`/kuyog/places/${photo}-drawing.jpg`} width="320" height="230" preserveAspectRatio="xMidYMid slice" />
      <image href={`/kuyog/places/${photo}.jpg`} width="320" height="230" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
      {edge > -19 && edge < 349 && (
        <g transform={`translate(${edge.toFixed(1)} 118) rotate(28)`}>
          <path d="M0 0l-7-16h14Z" fill="#f3d3a4" /><path d="M0 0l-2.6-6h5.2Z" fill="#14213d" />
          <path d="M-7-16h14v-46h-14Z" fill="#ffb720" /><path d="M-7-62h14v-9a4 4 0 0 0-4-4h-6a4 4 0 0 0-4 4Z" fill="#ff8d9b" />
        </g>
      )}
    </svg>
  );
}
