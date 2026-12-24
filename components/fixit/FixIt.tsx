"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { sounds } from "../arcade/sound";
import CloseUp from "./CloseUp";
import Desk from "./Desk";
import { TICKETS, type Part } from "./tickets";

export default function FixIt() {
  const [at, setAt] = useState(0);
  const [checked, setChecked] = useState<Part[]>([]);
  const [last, setLast] = useState<Part | null>(null);
  const [phase, setPhase] = useState<"look" | "close" | "fixed">("look");
  const next = useRef<HTMLButtonElement>(null), side = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (phase !== "fixed") return;
    next.current?.focus({ preventScroll: true });
    // On phones the reply may be above the screen, so bring it into view.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    side.current?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
  }, [phase]);

  const ticket = TICKETS[at], fixed = phase === "fixed", done = fixed && at === TICKETS.length - 1;
  const wrong = checked.filter((p) => p !== ticket.cause).length;

  const check = (part: Part) => {
    setLast(part);
    if (!checked.includes(part)) setChecked([...checked, part]);
    if (part === ticket.cause) {
      sounds.hit();
      setPhase("close");
    } else sounds.flip();
  };
  const open = (n: number) => {
    sounds.tap();
    setAt(n);
    setChecked([]);
    setLast(null);
    setPhase("look");
  };
  const solve = () => {
    setPhase("fixed");
    sounds.win();
  };

  return (
    <section className="play-card fx" aria-label="Fix It">
      <div className="fx-side" ref={side}>
        <p className="fx-count"><span>Ticket {at + 1} of {TICKETS.length}</span><span className="fx-dots" aria-hidden="true">{TICKETS.map((_, i) => <i key={i} data-on={i < at || (i === at && fixed)} data-now={i === at} />)}</span></p>
        <div className="fx-chat" key={at} aria-live="polite">
          <small>{ticket.from}</small>
          <p>{ticket.message}</p>
          {fixed && <p className="late">{ticket.thanks}</p>}
        </div>
        {fixed ? (
          <div className="fx-done">
            <p><Check aria-hidden="true" />{ticket.lesson}</p>
            {done ? (
              <div className="fx-end"><a href="#real-job">Bonus task <ArrowRight aria-hidden="true" /></a><button ref={next} type="button" aria-label="Play again" onClick={() => open(0)}><RotateCcw /></button></div>
            ) : (
              <button ref={next} type="button" className="fx-next" onClick={() => open(at + 1)}>Next ticket <ArrowRight aria-hidden="true" /></button>
            )}
          </div>
        ) : (
          <a className="fx-skip" href="#real-job">Skip to the real job</a>
        )}
      </div>
      <div className="fx-scene" data-close={phase === "close"}>
        <Desk ticket={at} fixed={fixed} checked={checked} hint={phase === "look" && wrong >= 3 ? ticket.cause : null} busy={phase !== "look"} onCheck={check} />
        <p className="fx-clue" role="status" data-on={phase === "look"}><span key={last ?? "start"}>{last ? ticket.clues[last] : "Tap things on the desk to check them"}</span></p>
        {phase === "close" && <CloseUp key={at} part={ticket.cause} todo={ticket.todo} onFixed={solve} onClose={() => setPhase("look")} />}
      </div>
    </section>
  );
}
