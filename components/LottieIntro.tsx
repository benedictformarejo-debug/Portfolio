"use client";
import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

export default function LottieIntro({ src }: { src: string }) {
  const box = useRef<HTMLDivElement>(null);
  const anim = useRef<AnimationItem | null>(null);

  useEffect(() => {
    let dead = false;
    let launched = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("lottie-web").then((m) => {
      if (dead || !box.current) return;
      const a = m.default.loadAnimation({
        container: box.current,
        renderer: "svg",
        loop: false,
        autoplay: false,
        path: src,
      });
      anim.current = a;
      a.addEventListener("DOMLoaded", () => {
        if (reduce) {
          a.goToAndStop(a.totalFrames - 1, true);
          window.dispatchEvent(new Event("sp-launch"));
        } else {
          window.setTimeout(() => !dead && a.play(), 400);
        }
      });
      a.addEventListener("enterFrame", () => {
        if (!launched && a.currentFrame / a.totalFrames > 0.25) {
          launched = true;
          window.dispatchEvent(new Event("sp-launch"));
        }
      });
    });
    return () => {
      dead = true;
      anim.current?.destroy();
      anim.current = null;
    };
  }, [src]);

  const replay = () => {
    const a = anim.current;
    if (a && a.isPaused) a.goToAndPlay(0, true);
  };

  return <div ref={box} className="sp-fly" onMouseEnter={replay} aria-hidden="true" />;
}