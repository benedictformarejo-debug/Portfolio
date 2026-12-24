"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { saveBest, useSaved } from "../arcade/saved";
import { sounds } from "../arcade/sound";
import { moveWire, pinList, scramble, WIRES, wrongPins } from "./wires";

type Step = "ready" | "order" | "trim" | "push" | "crimp" | "test" | "pass" | "fail";
const LIMIT = 60, HOLD = 900; // seconds, ms
const PARTS = ["order", "trim", "push", "crimp"] as const;

// The drawing is 360 by 340. These are the places things move to.
const MID = 180, CUT = 130, BLADE = 24, CLIP_UP = 6, CLIP_ON = 98;
const LONG = [114, 92, 122, 100, 110, 88, 118, 98]; // uneven tips before trimming
const FIRST = [4, 1, 6, 0, 3, 7, 2, 5];
const gapAt = (step: Step) => (step === "ready" || step === "order" ? 40 : step === "trim" ? 27 : 13);
const slot = (pin: number, gap: number) => MID + (pin - 3.5) * gap;
const wirePath = (x: number, tip: number) => {
  const root = MID + (x - MID) * 0.13;
  return `M${root.toFixed(1)} 300C${root.toFixed(1)} 262 ${x.toFixed(1)} 276 ${x.toFixed(1)} 232V${tip.toFixed(1)}`;
};
const start = () => ({
  x: WIRES.map((_, w) => slot(FIRST.indexOf(w), 40)), tip: [...LONG], thick: 16,
  blade: BLADE, clip: -160, jaw: -1,
  hold: null as null | { wire?: number; x: number; y: number }, // what the finger is dragging
  bits: WIRES.map(() => ({ y: 0, speed: 0, on: false })),
});

// True once when Enter or Space goes down, and never while it is held.
function pressed(e: KeyboardEvent) {
  if (e.key !== "Enter" && e.key !== " ") return false;
  e.preventDefault();
  return !e.repeat;
}

export default function Crimp() {
  const [step, setStep] = useState<Step>("ready");
  const [order, setOrder] = useState(FIRST);
  const [seconds, setSeconds] = useState(0);
  const [took, setTook] = useState(0);
  const [lit, setLit] = useState(0);
  const [squeeze, setSqueeze] = useState(false);
  const best = useSaved("crimp");
  const svg = useRef<SVGSVGElement>(null), action = useRef<HTMLButtonElement>(null);
  const sim = useRef(start()), live = useRef({ step, order, squeeze }), wake = useRef(() => {});
  const began = useRef(0), crimped = useRef(0), timer = useRef(0);

  /* Move everything smoothly towards where it belongs, and rest once it is there. */
  useEffect(() => {
    const root = svg.current!, wires = [...root.querySelectorAll<SVGGElement>("[data-wire]")], bits = [...root.querySelectorAll<SVGPathElement>("[data-bit]")];
    const blade = root.querySelector("[data-blade]")!, clip = root.querySelector("[data-clip]")!, jaws = [...root.querySelectorAll("[data-jaw]")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0;
    const tick = (now: number) => {
      const s = sim.current, { step: at, order: pins, squeeze: closing } = live.current, dt = Math.min(Math.max(now - last, 1), 34) / 1000;
      last = now;
      let moving = !!s.hold;
      const go = (from: number, to: number, time: number) => {
        const next = still.matches || Math.abs(to - from) < 0.05 ? to : from + (to - from) * (1 - Math.exp(-dt / time));
        if (next !== to) moving = true;
        return next;
      };
      const gap = gapAt(at);
      s.thick = go(s.thick, gap > 30 ? 16 : gap > 20 ? 14 : 10.5, 0.12);
      WIRES.forEach((_, w) => {
        const held = s.hold?.wire === w;
        s.x[w] = go(s.x[w], held ? s.hold!.x : slot(pins.indexOf(w), gap), held ? 0.025 : 0.085);
        const whole = at === "ready" || at === "order";
        if (at === "trim" && s.tip[w] < CUT && s.blade > s.x[w]) {
          s.bits[w] = { y: 0, speed: -40, on: true };
          s.tip[w] = CUT;
          sounds.snip(pins.indexOf(w));
        } else if (whole) s.tip[w] = go(s.tip[w], LONG[w] - (held ? 10 : 0), 0.08);
        const d = wirePath(s.x[w], s.tip[w]), [hit, ...lines] = wires[w].children;
        hit.setAttribute("x", String(s.x[w] - 20));
        lines.forEach((line, i) => { line.setAttribute("d", d); line.setAttribute("stroke-width", String(i ? s.thick : s.thick + 2.5)); });
        const bit = s.bits[w];
        if (bit.on) {
          bit.speed += 900 * dt;
          bit.y += bit.speed * dt;
          bits[w].setAttribute("d", `M${s.x[w].toFixed(1)} ${CUT - 3}V${LONG[w]}`);
          bits[w].setAttribute("transform", `translate(0 ${bit.y.toFixed(1)}) rotate(${(bit.y * 0.3 * (w % 2 ? 1 : -1)).toFixed(1)} ${s.x[w].toFixed(1)} 110)`);
          bits[w].style.opacity = String(Math.max(0, 1 - bit.y / 230));
          if (bit.y > 240 || still.matches) { bit.on = false; bits[w].style.opacity = "0"; }
          moving = true;
        }
      });
      s.blade = go(s.blade, at === "trim" ? (s.hold ? Math.max(s.blade, s.hold.x) : s.blade) : at === "order" || at === "ready" ? BLADE : 420, 0.03);
      const clipTo = at === "push" ? (s.hold ? s.hold.y : CLIP_UP) : at === "crimp" || at === "test" || at === "pass" || at === "fail" ? CLIP_ON : -160;
      s.clip = go(s.clip, clipTo, s.hold ? 0.025 : 0.1);
      s.jaw = go(s.jaw, at === "crimp" ? (closing ? 1 : 0) : -1, closing ? 0.2 : 0.11);
      blade.setAttribute("transform", `translate(${s.blade.toFixed(1)} ${CUT})`);
      clip.setAttribute("transform", `translate(${MID} ${s.clip.toFixed(1)})`);
      jaws.forEach((jaw, i) => { const away = s.jaw < 0 ? 66 - s.jaw * 260 : 66 - s.jaw * 22; jaw.setAttribute("transform", `translate(${MID + (i ? away : -away)} 150) scale(${i ? -1 : 1} 1)`); });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    wake.current = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    wake.current();
    return () => { cancelAnimationFrame(frame); wake.current = () => {}; };
  }, []);
  useEffect(() => { live.current = { step, order, squeeze }; wake.current(); }, [step, order, squeeze]);

  /* The clock runs while you work and stops while the tester does. */
  const working = (PARTS as readonly string[]).includes(step);
  useEffect(() => {
    if (!working) return;
    let shown = -1;
    const read = () => {
      const now = Math.floor((performance.now() - began.current) / 1000);
      if (now === shown) return;
      if (shown >= 0 && now >= LIMIT - 10 && now < LIMIT) sounds.tick();
      if (shown >= 0 && now === LIMIT) sounds.miss();
      shown = now;
      setSeconds(now);
    };
    const id = window.setInterval(read, 100);
    return () => window.clearInterval(id);
  }, [working]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  /* The tester lights up one pin at a time. */
  useEffect(() => {
    if (step !== "test") return;
    const bad = wrongPins(order);
    let pin = 0, id = 0;
    const next = () => {
      pin += 1;
      setLit(pin);
      if (bad.includes(pin)) sounds.miss();
      else sounds.rise(pin);
      id = window.setTimeout(pin < 8 ? next : () => {
        if (bad.length) return setStep("fail");
        const time = Math.round((crimped.current - began.current) / 100) / 10;
        setTook(time);
        saveBest("crimp", time, true);
        sounds.win();
        setStep("pass");
      }, pin < 8 ? 170 : 420);
    };
    id = window.setTimeout(next, 450);
    return () => window.clearTimeout(id);
  }, [step, order]);

  // Keep keyboard players on the thing they need next.
  useEffect(() => {
    if (step === "ready" || step === "test") return;
    const target = step === "trim" ? "[data-blade]" : step === "push" ? "[data-clip]" : step === "order" ? "[data-wire]" : null;
    if (target) svg.current!.querySelector<SVGGElement>(target)!.focus({ preventScroll: true });
    else action.current?.focus({ preventScroll: true });
  }, [step]);

  const begin = () => {
    sounds.tap();
    began.current = performance.now();
    setSeconds(0);
    setLit(0);
    setOrder(scramble());
    setStep("order");
  };
  const redo = () => {
    sounds.tap();
    began.current += performance.now() - crimped.current; // testing didn't cost any time
    setLit(0);
    setStep("order");
  };
  const toTrim = () => { sounds.tap(); sim.current.blade = BLADE; setStep("trim"); };
  const cutAll = () => {
    sim.current.hold = { x: 345, y: 0 };
    wake.current();
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { sim.current.hold = null; setStep("push"); }, 420);
  };
  const pushOn = () => { sim.current.hold = null; sounds.drop(); setStep("crimp"); };

  // Screen position to drawing position. The drawing can be narrower than its box, so ask the browser.
  const place = (e: { clientX: number; clientY: number }) => {
    const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse());
    return { x, y };
  };
  const grab = useRef(0), finger = useRef<number | null>(null); // which pointer is dragging
  const down = (e: PointerEvent<SVGSVGElement>) => {
    // A new grab replaces an old one, so a missed release can never freeze the game.
    if (e.button !== 0 || !e.isPrimary || (sim.current.hold && finger.current === null)) return;
    const { x, y } = place(e);
    if (step === "order") {
      const pin = Math.min(7, Math.max(0, Math.round((x - MID) / 40 + 3.5)));
      if (Math.abs(x - slot(pin, 40)) > 20 || y < 50 || y > 262) return;
      sim.current.hold = { wire: order[pin], x, y };
    } else if (step === "trim") sim.current.hold = { x: Math.min(x, sim.current.blade), y };
    else if (step === "push") sim.current.hold = { x, y: sim.current.clip };
    else return;
    grab.current = step === "trim" ? x - sim.current.blade : y;
    finger.current = e.pointerId;
    wake.current();
  };
  // Follow the drag anywhere in the window, even when the pointer leaves the drawing.
  useEffect(() => {
    const drop = () => { finger.current = null; sim.current.hold = null; wake.current(); };
    const move = (e: globalThis.PointerEvent) => {
      const hold = sim.current.hold;
      if (!hold || finger.current !== e.pointerId) return;
      if (e.buttons === 0) return drop(); // let go somewhere we couldn't see
      const { x, y } = place(e);
      if (step === "order" && hold.wire !== undefined) {
        hold.x = Math.min(334, Math.max(26, x));
        const to = Math.min(7, Math.max(0, Math.round((x - MID) / 40 + 3.5)));
        if (order[to] !== hold.wire) { setOrder(moveWire(order, hold.wire, to)); sounds.flip(); }
      } else if (step === "trim") {
        hold.x = x - Math.min(grab.current, 40);
        if (hold.x > 300) { finger.current = null; cutAll(); }
      } else if (step === "push") {
        hold.y = Math.min(CLIP_ON, Math.max(CLIP_UP - 8, CLIP_UP + y - grab.current));
        if (hold.y > CLIP_ON - 8) { finger.current = null; pushOn(); }
      }
      wake.current();
    };
    const up = (e: globalThis.PointerEvent) => { if (finger.current === e.pointerId) drop(); };
    const away = () => { if (finger.current !== null) drop(); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("blur", away);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("blur", away);
    };
  });
  const wireKey = (e: KeyboardEvent, wire: number) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!by || step !== "order") return;
    e.preventDefault();
    const to = order.indexOf(wire) + by;
    if (to < 0 || to > 7) return;
    setOrder(moveWire(order, wire, to));
    sounds.flip();
  };

  const finish = () => {
    window.clearTimeout(timer.current);
    crimped.current = performance.now();
    setSqueeze(false);
    sounds.squeeze();
    setLit(0);
    setStep("test");
  };
  const press = () => {
    if (step !== "crimp" || squeeze) return;
    setSqueeze(true);
    sounds.tap();
    timer.current = window.setTimeout(finish, HOLD);
  };
  const release = () => {
    if (!squeeze) return;
    window.clearTimeout(timer.current);
    setSqueeze(false);
  };

  const bad = wrongPins(order), left = LIMIT - seconds, late = took > LIMIT;
  const [title, hint] = ({
    ready: ["Your turn", best ? `Your best is ${best} seconds` : "Can you crimp a cable in 60 seconds?"],
    order: ["1. Line up the wires", "Drag them to match the guide"],
    trim: ["2. Trim the ends", "Drag the scissors to the right"],
    push: ["3. Add the connector", "Drag it down onto the wires"],
    crimp: ["4. Crimp it", "Squeeze until it clicks"],
    test: ["Testing…", "All 8 lights should turn green"],
    pass: [`${took} seconds`, late ? "It works! Just a little late." : "You beat the clock!"],
    fail: ["Not quite", `Wrong ${bad.length === 1 ? "wire" : "wires"} at ${pinList(bad)}`],
  } satisfies Record<Step, [string, string]>)[step];

  return (
    <section className="play-card cr" id="crimp" aria-label="Crimping challenge" data-step={step}>
      <header>
        <div role="status"><h3>{title}</h3><p>{hint}</p></div>
        {step !== "pass" && <p className="cr-clock" data-low={working && left <= 10} aria-hidden="true">{left >= 0 ? left : `+${-left}`}</p>}
      </header>
      <div className="cr-stage">
        <ol className="cr-guide" data-on={step === "ready" || step === "order" || step === "fail"} aria-label="Wire order">
          {WIRES.map((w, i) => <li key={w.name} aria-label={w.name}><i className={w.striped ? "striped" : undefined} style={{ color: w.color }} /><span aria-hidden="true">{i + 1}</span></li>)}
        </ol>
        <svg ref={svg} viewBox="0 0 360 340" onPointerDown={down} onDragStart={(e) => e.preventDefault()}>
          <g className="cr-wires" aria-label="Wires" role="group">
            {WIRES.map((w, i) => {
              const d = wirePath(slot(FIRST.indexOf(i), 40), LONG[i]);
              return (
                <g key={w.name} data-wire={i} role="button" tabIndex={step === "order" ? 0 : -1} aria-label={`${w.name}, place ${order.indexOf(i) + 1} of 8. Use the left and right arrow keys to move it.`} onKeyDown={(e) => wireKey(e, i)}>
                  <rect x={slot(FIRST.indexOf(i), 40) - 20} y="56" width="40" height="200" rx="12" fill="transparent" />
                  <path d={d} className="edge" strokeWidth="18.5" /><path d={d} stroke={w.striped ? "#fff" : w.color} strokeWidth="16" />
                  {w.striped && <path d={d} stroke={w.color} strokeWidth="16" strokeDasharray="9 11" />}
                </g>
              );
            })}
          </g>
          {WIRES.map((w, i) => <path key={i} data-bit={i} d="" stroke={w.color} strokeWidth="13" style={{ opacity: 0 }} />)}
          <path d="M150 296a10 10 0 0 1 10-10h40a10 10 0 0 1 10 10v54h-60Z" className="cr-jacket" />
          <path d={`M18 ${CUT}H342`} className="cr-line" />
          <g data-clip role="button" tabIndex={step === "push" ? 0 : -1} aria-label="Put the connector on" transform={`translate(${MID} -160)`} onKeyDown={(e) => { if (pressed(e) && step === "push") pushOn(); }}>
            <path d="M-60 12A12 12 0 0 1-48 0H48A12 12 0 0 1 60 12V118A8 8 0 0 1 52 126H-52A8 8 0 0 1-60 118Z" className="cr-clip" />
            {WIRES.map((_, i) => <rect key={i} x={(i - 3.5) * 13 - 3.5} y="8" width="7" height="24" rx="2" className="cr-pin" />)}
            <rect x="-22" y="74" width="44" height="66" rx="9" className="cr-latch" />
          </g>
          {[0, 1].map((i) => <g key={i} data-jaw={i} transform={`translate(${i ? 520 : -160} 150)`}><path d="M0-34H-16C-60-34-96-14-150-8V34C-96 34-60 44-16 40H0A6 6 0 0 0 6 34V-28A6 6 0 0 0 0-34Z" className="cr-jaw" /><path d="M-400-8H-150C-120-11-100-17-80-23V38C-104 36-126 34-150 34H-400Z" className="cr-grip" /></g>)}
          <g data-blade role="button" tabIndex={step === "trim" ? 0 : -1} aria-label="Cut the ends" className="cr-blade" transform={`translate(${BLADE} ${CUT})`} onKeyDown={(e) => { if (pressed(e) && step === "trim") cutAll(); }}>
            <circle r="22" /><g transform="translate(-11 -11) scale(.92)"><circle cx="6" cy="6" r="3" /><path d="M8.12 8.12 12 12M20 4 8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8 20 20" /></g>
          </g>
          <g className="cr-lights" data-on={step === "test" || step === "pass" || step === "fail"}>
            <rect x="78" y="18" width="204" height="56" rx="20" />
            {WIRES.map((_, i) => <g key={i} transform={`translate(${MID + (i - 3.5) * 23} 40)`} data-light={lit > i ? (order[i] === i ? "good" : "bad") : "off"}><circle r="7" /><text y="23">{i + 1}</text></g>)}
          </g>
        </svg>
      </div>
      <div className="cr-foot">
        {step === "ready" && <button type="button" className="cr-main" onClick={begin}>Start the clock</button>}
        {step === "order" && <button type="button" className="cr-main" onClick={toTrim}>Looks right <ArrowRight aria-hidden="true" /></button>}
        {(step === "trim" || step === "push" || step === "test") && <p className="cr-dots" aria-hidden="true">{PARTS.map((part, i) => <i key={part} data-on={step === "test" || i <= PARTS.indexOf(step)} />)}</p>}
        {step === "crimp" && (
          <button ref={action} type="button" className="cr-main cr-hold" data-on={squeeze} onPointerDown={(e) => { if (e.button === 0) press(); }} onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onBlur={release}
            onKeyDown={(e) => { if (pressed(e)) press(); }} onKeyUp={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); release(); } }} onContextMenu={(e) => e.preventDefault()} onClick={(e) => { if (e.detail === 0) finish(); }}>Hold to squeeze</button>
        )}
        {step === "fail" && <button ref={action} type="button" className="cr-main" onClick={redo}>Cut it off and redo</button>}
        {step === "pass" && <button ref={action} type="button" className="cr-main" onClick={begin}><RotateCcw aria-hidden="true" /> Go again</button>}
      </div>
    </section>
  );
}
