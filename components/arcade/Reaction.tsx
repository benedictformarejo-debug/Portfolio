"use client";
import { useEffect, useRef, useState } from "react";
import { saveBest, useSaved } from "./saved";
import { sounds } from "./sound";
import { usePress } from "./usePress";

type Phase = "ready" | "wait" | "go" | "early" | "done";

export default function Reaction() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [ms, setMs] = useState(0);
  const best = useSaved("reaction");
  const timer = useRef(0), shown = useRef(0);
  useEffect(() => {
    // Leaving the tab would spoil the timing, so start over.
    const hide = () => { if (document.hidden) { window.clearTimeout(timer.current); setPhase((p) => (p === "wait" || p === "go" ? "ready" : p)); } };
    document.addEventListener("visibilitychange", hide);
    return () => { window.clearTimeout(timer.current); document.removeEventListener("visibilitychange", hide); };
  }, []);
  // Start timing from the frame that shows green.
  useEffect(() => {
    if (phase !== "go") return;
    shown.current = 0;
    const frame = requestAnimationFrame((now) => { shown.current = now; });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const start = () => {
    sounds.tap();
    setPhase("wait");
    timer.current = window.setTimeout(() => setPhase("go"), 1300 + Math.random() * 2400);
  };
  const act = (time: number) => {
    window.clearTimeout(timer.current);
    if (phase === "wait" || !shown.current || time < shown.current) {
      sounds.miss();
      setPhase("early");
      return;
    }
    const took = Math.max(1, Math.round(time - shown.current));
    setMs(took);
    saveBest("reaction", took, true);
    sounds.hit();
    setPhase("done");
  };

  const press = usePress(phase === "wait" || phase === "go", act, start);
  const [big, small] = {
    ready: ["Tap to start", "Then wait for green"], wait: ["Wait…", "Not yet"], go: ["Tap!", "Now"],
    early: ["Too soon", "Tap to try again"], done: [`${ms} ms`, "Tap to try again"],
  }[phase];
  return (
    <section className="play-card arc-react" aria-label="Reaction test">
      <header><h2>Reaction</h2><p>{best ? `Best ${best} ms` : "How fast are you?"}</p></header>
      <button type="button" className="re-pad" data-phase={phase} {...press}>
        <span key={phase} role="status"><b>{big}</b><small>{small}</small></span>
      </button>
    </section>
  );
}
