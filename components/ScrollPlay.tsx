"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./scrollplay.css";
import LottieScroll from "./LottieScroll";
import AlienRunner from "./AlienRunner";

gsap.registerPlugin(ScrollTrigger);

type Pt = [number, number];
const N = 120; // enough points for a smooth circle and sharp star tips

const ring = (f: (a: number) => Pt): Pt[] =>
  Array.from({ length: N }, (_, i) => f((i / N) * Math.PI * 2 - Math.PI / 2));

function resample(poly: Pt[], n: number): Pt[] {
  const pts = [...poly, poly[0]];
  const seg: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    seg.push(d);
    total += d;
  }
  return Array.from({ length: n }, (_, k) => {
    let t = (k / n) * total;
    let i = 0;
    while (i < seg.length - 1 && t > seg[i]) {
      t -= seg[i];
      i++;
    }
    const f = t / seg[i];
    return [
      pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
      pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
    ] as Pt;
  });
}

const polar = (deg: number, r: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
};

const SHAPES: Pt[][] = [
  ring((a) => [100 + 70 * Math.cos(a), 100 + 70 * Math.sin(a)]),
  ring((a) => {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return [
      100 + 70 * Math.sign(c) * Math.pow(Math.abs(c), 0.5),
      100 + 70 * Math.sign(s) * Math.pow(Math.abs(s), 0.5),
    ];
  }),
  resample([polar(-90, 82), polar(30, 82), polar(150, 82)], N),
  resample(
    Array.from({ length: 10 }, (_, i) => polar(-90 + i * 36, i % 2 === 0 ? 84 : 36)),
    N
  ),
];
const COLORS = [
  ["#7dd3fc", "#fde68a"],
  ["#fdba74", "#f472b6"],
  ["#a5b4fc", "#bae6fd"],
  ["#86efac", "#38bdf8"],
];
const NAMES = ["circle", "squircle", "triangle", "star"];

const WORDS = "Scroll slowly. None of this is useful, it is only here to be fun.".split(" ");
const STRIP = ["light", "easy", "smooth", "fun"];
const CARDS = [
  { l: "6%", t: "10%", w: 180, h: 220, c: ["#7dd3fc", "#fde68a"], s: 1.1, r: 5, label: "light" },
  { l: "34%", t: "38%", w: 220, h: 150, c: ["#fdba74", "#f472b6"], s: 1.6, r: -6, label: "soft" },
  { l: "62%", t: "6%", w: 160, h: 200, c: ["#a5b4fc", "#bae6fd"], s: 0.8, r: 4, label: "float" },
  { l: "70%", t: "50%", w: 200, h: 140, c: ["#86efac", "#38bdf8"], s: 1.3, r: -4, label: "easy" },
  { l: "12%", t: "62%", w: 150, h: 150, c: ["#fbcfe8", "#c4b5fd"], s: 1.9, r: 7, label: "play" },
];

export default function ScrollPlay() {
  const root = useRef<HTMLDivElement>(null);
  const shape = useRef<SVGSVGElement>(null);
  const poly = useRef<SVGPolygonElement>(null);
  const s1 = useRef<SVGStopElement>(null);
  const s2 = useRef<SVGStopElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const max = SHAPES.length - 1;

      const render = (p: number) => {
        const x = Math.min(Math.max(p, 0), max);
        const i = Math.min(Math.floor(x), max - 1);
        let f = x - i;
        f = f * f * (3 - 2 * f);
        const a = SHAPES[i];
        const b = SHAPES[i + 1];
        poly.current?.setAttribute(
          "points",
          a
            .map(
              (pt, k) =>
                `${(pt[0] + (b[k][0] - pt[0]) * f).toFixed(1)},${(pt[1] + (b[k][1] - pt[1]) * f).toFixed(1)}`
            )
            .join(" ")
        );
        s1.current?.setAttribute("stop-color", gsap.utils.interpolate(COLORS[i][0], COLORS[i + 1][0], f));
        s2.current?.setAttribute("stop-color", gsap.utils.interpolate(COLORS[i][1], COLORS[i + 1][1], f));
        if (shape.current) {
          shape.current.style.transform = `rotate(${x * 60}deg) scale(${1 + Math.sin(x * Math.PI) * 0.1})`;
        }
        if (tag.current) tag.current.textContent = NAMES[Math.round(x)];
      };
      render(0);

      if (reduce) return;

      gsap.from(".sp-ch", { yPercent: 110, opacity: 0, stagger: 0.06, duration: 1, ease: "power4.out" });

      const proxy = { v: 0 };
      gsap.to(proxy, {
        v: max,
        ease: "none",
        onUpdate: () => render(proxy.v),
        scrollTrigger: { trigger: ".sp-morph", start: "top top", end: "+=300%", pin: true, scrub: 0.6 },
      });

            gsap.fromTo(
        ".sp-land",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: ".sp-land", start: "top 100%", end: "top 75%", scrub: true },
        }
      );

      gsap.fromTo(
        ".sp-word",
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: ".sp-words", start: "top 80%", end: "bottom 50%", scrub: true },
        }
      );

      gsap.utils.toArray<HTMLElement>(".sp-card").forEach((el) => {
        const s = parseFloat(el.dataset.speed || "1");
        const r = parseFloat(el.dataset.rot || "0");
        gsap.fromTo(
          el,
          { y: 120 * s, rotation: -r },
          {
            y: -160 * s,
            rotation: r,
            ease: "none",
            scrollTrigger: { trigger: ".sp-floaters", start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      const p = path.current;
      const d = dot.current;
      if (p && d) {
        const L = p.getTotalLength();
        gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
        const start = p.getPointAtLength(0);
        d.setAttribute("cx", String(start.x));
        d.setAttribute("cy", String(start.y));
        ScrollTrigger.create({
          trigger: ".sp-line",
          start: "top 70%",
          end: "bottom 40%",
          onUpdate: (self) => {
            const len = L * self.progress;
            p.style.strokeDashoffset = String(L - len);
            const pt = p.getPointAtLength(len);
            d.setAttribute("cx", String(pt.x));
            d.setAttribute("cy", String(pt.y));
          },
        });
      }


      const strips = { trigger: ".sp-strips", start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo(".sp-strip.a", { xPercent: 0 }, { xPercent: -25, ease: "none", scrollTrigger: strips });
      gsap.fromTo(".sp-strip.b", { xPercent: -25 }, { xPercent: 0, ease: "none", scrollTrigger: strips });

      gsap.from(".sp-end h2", {
        scale: 0.8,
        opacity: 0,
        ease: "back.out(2)",
        duration: 1.1,
        scrollTrigger: { trigger: ".sp-end", start: "top 70%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="sp" ref={root}>
      <section className="sp-intro">
        <AlienRunner />
        <h1 className="sp-big" aria-label="Scroll">
          {"Scroll".split("").map((c, i) => (
            <span className="sp-ch" key={i} aria-hidden="true">
              {c}
            </span>
          ))}
        </h1>
        <p className="sp-sub">
          Just for fun. Keep going <span className="sp-arrow">↓</span>
        </p>
      </section>

      <section className="sp-morph">
        <svg ref={shape} viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <linearGradient id="spg" x1="0" y1="0" x2="1" y2="1">
              <stop ref={s1} offset="0" stopColor="#7dd3fc" />
              <stop ref={s2} offset="1" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <polygon ref={poly} fill="url(#spg)" />
        </svg>
        <span className="sp-tag" ref={tag}>
          circle
        </span>
      </section>

      <section className="sp-words">
        <p>
          {WORDS.map((w, i) => (
            <span className="sp-word" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>
      </section>

      <section className="sp-lottie">
        <LottieScroll src="/lottie/play.json" />
        <h2 className="sp-land" aria-label="Landing.">Land<span className="sp-slot" aria-hidden="true" />ng.</h2>
      </section>

      <section className="sp-floaters">
        {CARDS.map((c) => (
          <div
            key={c.label}
            className="sp-card"
            data-speed={c.s}
            data-rot={c.r}
            style={{
              left: c.l,
              top: c.t,
              width: c.w,
              height: c.h,
              background: `linear-gradient(160deg, ${c.c[0]}, ${c.c[1]})`,
            }}
          >
            {c.label}
          </div>
        ))}
      </section>

      <section className="sp-line">
        <svg viewBox="0 0 1000 240" aria-hidden="true">
          <path
            ref={path}
            d="M20 120 C 120 20, 220 220, 320 120 S 520 20, 620 120 S 820 220, 980 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle ref={dot} r="10" fill="#f472b6" cx="20" cy="120" />
        </svg>
      </section>

      <section className="sp-strips">
        <div className="sp-strip a">
          {[0, 1, 2, 3].map((n) =>
            STRIP.map((w) => (
              <span key={`${n}${w}`}>
                {w} <b>·</b>{" "}
              </span>
            ))
          )}
        </div>
        <div className="sp-strip b">
          {[0, 1, 2, 3].map((n) =>
            STRIP.map((w) => (
              <span key={`${n}${w}`}>
                {w} <b>·</b>{" "}
              </span>
            ))
          )}
        </div>
      </section>

      <section className="sp-end">
        <h2>That’s all.</h2>
        <p>Thanks for scrolling.</p>
      </section>
    </div>
  );
}