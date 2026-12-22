"use client";
import { useEffect, useRef, useState } from "react";

type Props = { src?: string; alt?: string; className?: string };

// Starts blurred and faded, then "settles" once it scrolls into view.
export default function FogPhoto({ src, alt = "", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSettled(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`ph ${className}${settled ? " settled" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt={alt} />}
    </div>
  );
}
