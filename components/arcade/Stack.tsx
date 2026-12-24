"use client";
import { useEffect, useRef, useState } from "react";
import { saveBest, useSaved } from "./saved";
import { sounds } from "./sound";
import { land, SIZE, type Block } from "./land";
import { usePress } from "./usePress";

const TALL = 20, REACH = 135; // block height, and how far it slides each way
const hueAt = (level: number) => (228 + level * 6) % 360;

type Falling = Block & { y: number; level: number; speed: number; push: number; axis: "x" | "z"; age: number };
type Ring = Block & { y: number; age: number };
const newGame = () => ({
  tower: [{ x: 0, z: 0, w: SIZE, d: SIZE }] as Block[],
  moving: { x: -REACH, z: 0, w: SIZE, d: SIZE } as Block | null,
  axis: "x" as "x" | "z", way: 1, streak: 0, view: 0, drop: 0,
  falling: [] as Falling[], rings: [] as Ring[],
});

export default function Stack() {
  const canvas = useRef<HTMLCanvasElement>(null), card = useRef<HTMLElement>(null);
  const game = useRef(newGame());
  const [phase, setPhase] = useState<"ready" | "playing" | "over">("ready");
  const [score, setScore] = useState(0);
  const best = useSaved("stack");
  const live = useRef(phase);
  useEffect(() => { live.current = phase; }, [phase]);

  const start = () => {
    game.current = newGame();
    setScore(0);
    setPhase("playing");
    sounds.tap();
  };
  const drop = () => {
    const g = game.current;
    if (!g.moving) return;
    const level = g.tower.length, y = level * TALL;
    const { stays, cut, perfect } = land(g.tower[level - 1], g.moving, g.axis, g.streak);
    if (cut) {
      const push = Math.sign(cut[g.axis] - g.tower[level - 1][g.axis]) || 1;
      g.falling.push({ ...cut, y, level, speed: 0, push, axis: g.axis, age: 0 });
    }
    if (!stays) {
      g.moving = null;
      saveBest("stack", level - 1);
      setPhase("over");
      sounds.over();
      return;
    }
    g.streak = perfect ? g.streak + 1 : 0;
    if (perfect) {
      g.rings.push({ ...stays, y: y + TALL, age: 0 });
      sounds.perfect(g.streak);
    } else sounds.drop();
    g.tower.push(stays);
    g.drop = 1;
    g.axis = g.axis === "x" ? "z" : "x";
    g.way = level % 4 < 2 ? 1 : -1;
    g.moving = { ...stays, [g.axis]: stays[g.axis] - REACH * g.way };
    setScore(level);
  };

  useEffect(() => {
    const el = canvas.current!, panel = card.current!, ctx = el.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, W = 0, H = 0;

    const draw = () => {
      const g = game.current, s = Math.min(W / 320, H / 400), ox = W / 2, oy = H * 0.52;
      const at = (x: number, y: number, z: number): [number, number] => [ox + (x - z) * 0.866 * s, oy + ((x + z) * 0.5 - y + g.view) * s];
      const face = (points: [number, number][], fill: string) => {
        ctx.beginPath();
        points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle = fill;
        ctx.fill();
        ctx.stroke(); // hides hairline gaps between faces
      };
      const box = (b: Block, y: number, level: number, tall = TALL) => {
        const x0 = b.x - b.w / 2, x1 = b.x + b.w / 2, z0 = b.z - b.d / 2, z1 = b.z + b.d / 2, h = hueAt(level), up = y + tall;
        face([at(x0, up, z1), at(x1, up, z1), at(x1, y, z1), at(x0, y, z1)], `hsl(${h} 58% 60%)`);
        face([at(x1, up, z0), at(x1, up, z1), at(x1, y, z1), at(x1, y, z0)], `hsl(${h} 50% 48%)`);
        face([at(x0, up, z0), at(x1, up, z0), at(x1, up, z1), at(x0, up, z1)], `hsl(${h} 74% 74%)`);
      };
      const loose = (front: boolean) => g.falling.forEach((f) => {
        if (f.push > 0 !== front) return;
        ctx.globalAlpha = Math.max(0, 1 - f.age / 0.9);
        box({ ...f, [f.axis]: f[f.axis] + f.push * f.age * 46 }, f.y, f.level);
        ctx.globalAlpha = 1;
      });

      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 0.6;
      ctx.lineJoin = "round";
      loose(false);
      const first = Math.max(0, g.tower.length - 26);
      g.tower.slice(first).forEach((b, i) => {
        const level = first + i, newest = level === g.tower.length - 1 && level > 0;
        box(b, level * TALL - (level ? 0 : 300) + (newest ? g.drop * 7 : 0), level, level ? TALL : TALL + 300);
      });
      g.rings.forEach((r) => {
        const p = r.age / 0.6, grow = p * 34, x0 = r.x - r.w / 2 - grow, x1 = r.x + r.w / 2 + grow, z0 = r.z - r.d / 2 - grow, z1 = r.z + r.d / 2 + grow;
        ctx.beginPath();
        [at(x0, r.y, z0), at(x1, r.y, z0), at(x1, r.y, z1), at(x0, r.y, z1)].forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
        ctx.closePath();
        ctx.lineWidth = 3 * (1 - p);
        ctx.strokeStyle = `hsl(${hueAt(g.tower.length)} 80% 70% / ${1 - p})`;
        ctx.stroke();
        ctx.lineWidth = 0.6;
      });
      if (g.moving) box(g.moving, g.tower.length * TALL, g.tower.length);
      loose(true);
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max(now - last, 0), 34) / 1000, g = game.current, playing = live.current === "playing";
      last = now;
      if (g.moving && (playing || !still.matches)) {
        const speed = playing ? Math.min(125 + g.tower.length * 3, 260) : 80, middle = g.tower[g.tower.length - 1][g.axis];
        const next = g.moving[g.axis] + g.way * speed * dt;
        if (Math.abs(next - middle) > REACH) g.way = next > middle ? -1 : 1;
        g.moving[g.axis] = Math.min(middle + REACH, Math.max(middle - REACH, next));
      }
      const ease = 1 - Math.exp(-dt / 0.13);
      g.view += ((g.tower.length - 1) * TALL - g.view) * ease;
      g.drop *= Math.exp(-dt / 0.05);
      g.falling.forEach((f) => { f.age += dt; f.speed += 760 * dt; f.y -= f.speed * dt; });
      g.falling = g.falling.filter((f) => f.age < 0.9);
      g.rings.forEach((r) => { r.age += dt; });
      g.rings = g.rings.filter((r) => r.age < 0.6);
      panel.style.setProperty("--hue", String(Math.round(228 + (g.view / TALL) * 6)));
      draw();
      frame = requestAnimationFrame(tick);
    };

    const size = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      W = el.clientWidth; H = el.clientHeight;
      el.width = W * ratio; el.height = H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    size.observe(el);
    // Only draw while the game is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    seen.observe(el);
    return () => { cancelAnimationFrame(frame); size.disconnect(); seen.disconnect(); };
  }, []);

  const press = usePress(phase === "playing", drop, start);
  return (
    <section className="play-card arc-stack" ref={card} aria-label="Stack">
      <canvas ref={canvas} aria-hidden="true" />
      <header><h2>Stack</h2><p>{best ? `Best ${best}` : "Line them up"}</p></header>
      <p className="st-score" key={score} data-on={phase !== "ready"} aria-hidden="true">{score}</p>
      <p className="st-hint" data-on={phase !== "playing"} aria-hidden="true">{phase === "over" ? "Tap to play again" : "Tap to start"}</p>
      <p role="status" className="sr-only">{phase === "over" ? `Game over. You stacked ${score}.` : ""}</p>
      <button type="button" className="st-pad" data-playing={phase === "playing"} aria-label={phase === "playing" ? "Drop the block" : phase === "over" ? "Play Stack again" : "Start Stack"} {...press} />
    </section>
  );
}
