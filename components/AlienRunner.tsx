"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const SIZE = 0.66; // alien width, as a multiple of the heading font size
const GAP = 0; // space between the "l" and the alien (negative = overlaps)
const FOOT = 0; // move the feet down (+) or up (-), in heading font sizes
const START = 0.5; // seconds before it starts running

const GREEN = "#5bc63a";
const DARK = "#3d8f2a";
const INK = "#111";

const ORIGINS: [string, string][] = [
  [".al-char", "100 243"],
  [".al-legA", "92 178"],
  [".al-legB", "114 178"],
  [".al-armA", "62 134"],
  [".al-armB", "138 134"],
  [".al-ant", "104 38"],
  [".al-body", "100 190"],
  [".al-eye", "72 100"],
];

const POSE: [string, number][] = [
  [".al-char", -10],
  [".al-legA", 6],
  [".al-legB", -22],
  [".al-armA", 85],
  [".al-armB", 25],
  [".al-ant", 0],
];

export default function AlienRunner() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const sec = el.parentElement as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = (s: string) => Array.from(el.querySelectorAll<SVGElement>(s));
    const run: gsap.core.Tween[] = [];
    let tl: gsap.core.Timeline | null = null;
    let timer = 0;
    let done = false;

    ORIGINS.forEach(([s, o]) => gsap.set(q(s), { svgOrigin: o }));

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
      const baseline = h1.getBoundingClientRect().bottom - sr.top - fs * 0.2065;
      return {
        startX: sr.width - w,
        endX: lr.right - sr.left + fs * GAP,
        y: baseline + fs * FOOT - h * 0.9393,
      };
    };

    const swing = (s: string, from: number, to: number, d: number, prop: "rotation" | "y" = "rotation") =>
      run.push(
        gsap.fromTo(
          q(s),
          { [prop]: from },
          { [prop]: to, duration: d, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }
        )
      );

    const idle = () => {
      gsap.to(q(".al-body"), { scaleY: 1.025, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.fromTo(q(".al-ant"), { rotation: -6 }, { rotation: 6, duration: 1.3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(q(".al-armA"), { rotation: 79, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap
        .timeline({ repeat: -1, repeatDelay: 2.6 })
        .to(q(".al-eye"), { scaleY: 0.1, duration: 0.07 })
        .to(q(".al-eye"), { scaleY: 1, duration: 0.09 });
    };

    const lean = () => {
      run.forEach((t) => t.kill());
      tl = gsap.timeline();
      POSE.forEach(([s, r]) =>
        tl!.to(q(s), { rotation: r, duration: 0.55, ease: s === ".al-char" || s === ".al-armA" ? "back.out(2)" : "power2.out" }, 0)
      );
      tl.to(q(".al-char"), { y: 0, duration: 0.4 }, 0).add(idle);
      done = true;
    };

    const walk = () => {
      const m = measure();
      if (!m) return;
      gsap.set(el, { x: m.startX, y: m.y, opacity: 0 });
      gsap.to(el, { opacity: 1, duration: 0.35 });
      gsap.set(q(".al-char"), { rotation: -9 });
      run.forEach((t) => t.play());
      const tw: gsap.core.Tween = gsap.to(el, {
        x: m.endX,
        duration: Math.max(1.8, Math.abs(m.startX - m.endX) / 260),
        ease: "power1.out",
        onUpdate: () => run.forEach((t) => t.timeScale(0.7 + 0.9 * (1 - tw.progress()))),
        onComplete: lean,
      });
    };

    const onResize = () => {
      if (!done) return;
      const m = measure();
      if (m) gsap.set(el, { x: m.endX, y: m.y });
    };
    window.addEventListener("resize", onResize);

    if (reduce) {
      const m = measure();
      if (m) gsap.set(el, { x: m.endX, y: m.y, opacity: 1 });
      POSE.forEach(([s, r]) => gsap.set(q(s), { rotation: r }));
      done = true;
    } else {
      swing(".al-legA", -45, 45, 0.2);
      swing(".al-legB", 45, -45, 0.2);
      swing(".al-armA", 55, -55, 0.2);
      swing(".al-armB", -55, 55, 0.2);
      swing(".al-ant", 12, 30, 0.2);
      swing(".al-char", 0, -7, 0.1, "y");
      timer = window.setTimeout(walk, START * 1000);
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      tl?.kill();
      gsap.killTweensOf([el, ...q("*")]);
    };
  }, []);

  return (
    <div ref={wrap} className="sp-walker" aria-hidden="true">
      <svg viewBox="0 -20 200 280" style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}>
        <ellipse cx="100" cy="245" rx="50" ry="6" fill="rgba(0,0,0,.12)" />
        <g className="al-char">
          <path className="al-legB" d="M104 178H124V228Q124 240 112 240H88Q76 240 76 232Q76 224 88 224H104Z" fill={DARK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <path className="al-legA" d="M82 178H102V228Q102 240 90 240H66Q54 240 54 232Q54 224 66 224H82Z" fill={GREEN} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <rect className="al-armB" x="130" y="128" width="16" height="38" rx="8" fill={DARK} stroke={INK} strokeWidth="6" />
          <g className="al-body">
            <g className="al-ant">
              <path d="M104 38C102 14 120 12 126 0" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
              <path d="M104 38C102 14 120 12 126 0" fill="none" stroke={GREEN} strokeWidth="6" strokeLinecap="round" />
              <circle cx="126" cy="-2" r="10" fill={GREEN} stroke={INK} strokeWidth="6" />
            </g>
            <path d="M100 30C140 30 152 80 150 130C148 170 135 188 100 188C65 188 52 170 50 130C48 80 60 30 100 30Z" fill={GREEN} stroke={INK} strokeWidth="7" strokeLinejoin="round" />
            <path d="M120 44C144 64 147 100 145 130C143 166 132 183 106 183C128 158 131 92 120 44Z" fill={DARK} />
            <g className="al-eye">
              <circle cx="72" cy="100" r="32" fill="#fff" stroke={INK} strokeWidth="7" />
              <ellipse cx="62" cy="104" rx="12" ry="10" fill={INK} />
              <circle cx="58" cy="100" r="3" fill="#fff" />
            </g>
          </g>
          <rect className="al-armA" x="54" y="128" width="16" height="38" rx="8" fill={GREEN} stroke={INK} strokeWidth="6" />
        </g>
      </svg>
    </div>
  );
}