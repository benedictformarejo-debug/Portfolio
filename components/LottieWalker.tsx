"use client";
import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";
import gsap from "gsap";

const SIZE = 0.8; // character width, as a multiple of the heading font size
const GAP = -0.04; // space between the "l" and the character (negative = leaning on it)
const FOOT = 0; // push the feet down (+) or up (-), in heading font sizes
const IDLE = 0.35; // 0 to 1: which frame of the run cycle to freeze on

export default function LottieWalker({ src }: { src: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const bx = box.current;
    if (!el || !bx) return;
    const sec = el.parentElement as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    let done = false;
    let timer = 0;
    let anim: AnimationItem | null = null;

    const measure = () => {
      const l = sec.querySelector<HTMLElement>(".sp-ch:last-child");
      const h1 = sec.querySelector<HTMLElement>(".sp-big");
      if (!l || !h1) return null;
      const fs = parseFloat(getComputedStyle(l).fontSize);
      const sr = sec.getBoundingClientRect();
      const lr = l.getBoundingClientRect();
      const w = fs * SIZE;
      el.style.width = `${w}px`;
      const h = el.offsetHeight;
      return {
        startX: sr.width - w,
        endX: lr.right - sr.left + fs * GAP,
        y: h1.getBoundingClientRect().bottom - sr.top - fs * 0.2065 + fs * FOOT - h,
      };
    };

    const freeze = () => {
      if (!anim) return;
      anim.goToAndStop(Math.floor(IDLE * (anim.totalFrames - 1)), true);
      done = true;
    };

    const walk = () => {
      const m = measure();
      if (!m || !anim || dead) return;
      gsap.set(el, { x: m.startX, y: m.y, opacity: 0 });
      gsap.to(el, { opacity: 1, duration: 0.4 });
      anim.setSpeed(1.8);
      anim.play();
      gsap.to(el, {
        x: m.endX,
        duration: Math.max(1.8, Math.abs(m.startX - m.endX) / 240),
        ease: "power1.out",
        onUpdate: function () {
          anim?.setSpeed(0.2 + 1.6 * (1 - this.progress()));
        },
        onComplete: freeze,
      });
    };

    const onResize = () => {
      if (!done) return;
      const m = measure();
      if (m) gsap.set(el, { x: m.endX, y: m.y });
    };
    window.addEventListener("resize", onResize);

    import("lottie-web").then((mod) => {
      if (dead) return;
      anim = mod.default.loadAnimation({
        container: bx,
        renderer: "svg",
        loop: true,
        autoplay: false,
        path: src,
      });
      anim.addEventListener("DOMLoaded", () => {
        if (reduce) {
          const m = measure();
          if (m) gsap.set(el, { x: m.endX, y: m.y, opacity: 1 });
          freeze();
        } else {
          timer = window.setTimeout(walk, 500);
        }
      });
    });

    return () => {
      dead = true;
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      gsap.killTweensOf(el);
      anim?.destroy();
    };
  }, [src]);

  return (
    <div ref={wrap} className="sp-walker" aria-hidden="true">
      <div ref={box} />
    </div>
  );
}