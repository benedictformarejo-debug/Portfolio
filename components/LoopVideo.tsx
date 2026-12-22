"use client";
import { useEffect, useRef } from "react";

// Silent looping clip that only plays while on screen.
// Visitors who prefer reduced motion get a still frame with controls instead.
export default function LoopVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // play() rejects if the browser blocks autoplay; the first frame stays visible.
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return <video ref={ref} className="screen" src={src} poster={poster} aria-label={label} muted loop playsInline preload="metadata" />;
}
