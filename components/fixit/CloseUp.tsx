"use client";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { X } from "lucide-react";
import { sounds } from "../arcade/sound";
import type { Part } from "./tickets";

type Fix = { onFixed: () => void };

function Plug({ onFixed }: Fix) {
  const [state, setState] = useState<"out" | "drag" | "in">("out");
  const plug = useRef<HTMLButtonElement>(null), box = useRef<HTMLDivElement>(null);
  const from = useRef<{ x: number; reach: number; at: number } | null>(null), timer = useRef(0), dragged = useRef(false);
  useEffect(() => { plug.current?.focus({ preventScroll: true }); return () => window.clearTimeout(timer.current); }, []);
  const push = () => {
    if (state === "in") return;
    from.current = null;
    setState("in");
    sounds.drop();
    timer.current = window.setTimeout(onFixed, 650);
  };
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || state === "in") return;
    dragged.current = false;
    from.current = { x: e.clientX, reach: box.current!.offsetWidth * 0.3, at: 0 };
    plug.current!.setPointerCapture(e.pointerId);
    setState("drag");
  };
  const move = (e: PointerEvent) => {
    const d = from.current;
    if (!d) return;
    d.at = Math.min(1, Math.max(-0.15, (e.clientX - d.x) / d.reach));
    if (Math.abs(e.clientX - d.x) > 4) dragged.current = true;
    box.current!.style.setProperty("--at", String(d.at));
    if (d.at > 0.94) push();
  };
  const up = () => {
    if (!from.current) return;
    from.current = null;
    setState("out");
    box.current!.style.setProperty("--at", "0");
  };
  return (
    <div className="cu-plug" ref={box} data-state={state}>
      <span className="cu-socket" aria-hidden="true"><i /><i /></span>
      <button ref={plug} type="button" className="cu-cord" aria-label="Push the plug in" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onClick={(e) => { if (e.detail === 0 && !dragged.current) push(); }} onKeyDown={(e) => { if (e.key === "ArrowRight") push(); }}><span><i /><i /></span></button>
    </div>
  );
}

const ROWS = [["Tab", "Q", "W", "E", "R"], ["Caps Lock", "A", "S", "D", "F"], ["Shift", "Z", "X", "C", "V"]];
function Keys({ onFixed }: Fix) {
  const [off, setOff] = useState(false), [wrong, setWrong] = useState("");
  const first = useRef<HTMLButtonElement>(null), timer = useRef(0);
  useEffect(() => { first.current?.focus({ preventScroll: true }); return () => window.clearTimeout(timer.current); }, []);
  const tap = (key: string) => {
    if (off) return;
    if (key !== "Caps Lock") { sounds.flip(); setWrong(key); return; }
    sounds.drop();
    setWrong("");
    setOff(true);
    timer.current = window.setTimeout(onFixed, 800);
  };
  return (
    <div className="cu-keys">
      {ROWS.map((row, r) => (
        <div key={r}>{row.map((k) => (
          <button key={k} type="button" ref={k === "Tab" ? first : undefined} onClick={() => tap(k)} aria-label={k === "Caps Lock" ? `Caps Lock, light ${off ? "off" : "on"}` : k}>{k.split(" ")[0]}{k === "Caps Lock" && <i data-on={!off} />}</button>
        ))}</div>
      ))}
      <p role="status">{off ? "Caps Lock is off" : wrong ? `Not ${wrong}. Look for the light.` : ""}</p>
    </div>
  );
}

function Router({ onFixed }: Fix) {
  const [state, setState] = useState<"stuck" | "holding" | "starting" | "online">("stuck");
  const button = useRef<HTMLButtonElement>(null), timer = useRef(0);
  useEffect(() => { button.current?.focus({ preventScroll: true }); return () => window.clearTimeout(timer.current); }, []);
  const restart = () => {
    window.clearTimeout(timer.current);
    setState("starting");
    sounds.miss();
    timer.current = window.setTimeout(() => {
      setState("online");
      sounds.hit();
      timer.current = window.setTimeout(onFixed, 650);
    }, 1900);
  };
  const start = () => {
    if (state !== "stuck") return;
    sounds.tap();
    setState("holding");
    timer.current = window.setTimeout(restart, 1100); // the same as the ring in fixit.css
  };
  const stop = () => {
    if (state !== "holding") return;
    window.clearTimeout(timer.current);
    setState("stuck");
  };
  const key = (e: KeyboardEvent, act: () => void) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (!e.repeat) act();
  };
  return (
    <div className="cu-router" data-state={state}>
      <div aria-hidden="true"><i /><i /><i /></div>
      <button ref={button} type="button" aria-label="Hold to restart the router" onPointerDown={(e) => { if (e.button === 0) start(); }} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onBlur={stop}
        onKeyDown={(e) => key(e, start)} onKeyUp={(e) => key(e, stop)} onContextMenu={(e) => e.preventDefault()} onClick={(e) => { if (e.detail === 0 && state === "stuck") restart(); }}>
        <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" /><circle cx="40" cy="40" r="36" className="ring" pathLength="100" /><path d="M40 26v14M30.5 31a14 14 0 1 0 19 0" /></svg>
      </button>
      <p role="status">{{ stuck: "Red means it’s stuck", holding: "Keep holding…", starting: "Starting up…", online: "Back online" }[state]}</p>
    </div>
  );
}

export default function CloseUp({ part, todo, onFixed, onClose }: Fix & { part: Part; todo: string; onClose: () => void }) {
  const Tool = part === "outlet" ? Plug : part === "keyboard" ? Keys : Router;
  return (
    <div className="cu" role="group" aria-label={todo} style={{ "--at": 0 } as CSSProperties} onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}>
      <header><h3>{todo}</h3><button type="button" aria-label="Go back to the desk" onClick={onClose}><X /></button></header>
      <Tool onFixed={onFixed} />
    </div>
  );
}
