import Link from "next/link";
import { Play } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { entries } from "../lib/projects";
import { WIRES } from "./fixit/wires";
import "./beyond.css";

/* Each preview is drawn in its finished state and the loop in beyond.css plays up to it,
   so visitors who prefer less motion still see a complete picture. */

function OneTap() {
  return (
    <>
      <rect x="82" y="28" width="156" height="184" rx="22" fill="#fff" />
      <path d="M94 54a14 14 0 0 1 14-14h104a14 14 0 0 1 14 14v46H94Z" fill="#bfe3f5" />
      <circle cx="200" cy="60" r="8" fill="#ffe08a" />
      <path d="M94 88c22-20 38-16 54-4s38 12 78-10v18a8 8 0 0 1-8 8H102a8 8 0 0 1-8-8Z" fill="#5f8b74" />
      <rect x="94" y="112" width="84" height="9" rx="4.5" fill="#2b2d34" /><rect x="94" y="128" width="56" height="7" rx="3.5" fill="#d5d7de" />
      <rect className="by-button" x="94" y="156" width="132" height="42" rx="21" fill="#2fa86a" />
      <text className="by-ask" x="160" y="181.5">Confirm booking</text>
      <g className="by-done"><path d="m127 177 6 6 11-12" /><text x="172" y="181.5">Booked</text></g>
      <circle className="by-ring" cx="160" cy="177" r="16" /><circle className="by-finger" cx="160" cy="177" r="15" />
    </>
  );
}

const FROM = [4, 1, 6, 0, 3, 7, 2, 5]; // where each wire starts
function Wires() {
  return (
    <>
      {WIRES.map((w, i) => (
        <g key={w.name} className="by-wire" style={{ "--from": `${(FROM[i] - i) * 17}px`, "--i": i } as CSSProperties}>
          <path d={`M${160 + (i - 3.5) * 17} 104V250`} stroke={w.striped ? "#fff" : w.color} strokeWidth="13" />
          {w.striped && <path d={`M${160 + (i - 3.5) * 17} 104V250`} stroke={w.color} strokeWidth="13" strokeDasharray="8 9" />}
        </g>
      ))}
      <g className="by-clip">
        <rect x="84" y="66" width="152" height="112" rx="14" fill="rgba(232,240,255,.62)" stroke="rgba(80,100,150,.45)" strokeWidth="2" />
        {WIRES.map((w, i) => <rect key={w.name} x={156 + (i - 3.5) * 17} y="75" width="8" height="28" rx="2.5" fill="#e3b341" />)}
        <rect x="132" y="138" width="56" height="58" rx="11" fill="rgba(255,255,255,.62)" stroke="rgba(80,100,150,.35)" strokeWidth="1.5" />
      </g>
      <g className="by-tester">
        <rect x="80" y="20" width="160" height="30" rx="15" fill="#2b2d34" />
        {WIRES.map((w, i) => <circle key={w.name} className="by-light" style={{ "--i": i } as CSSProperties} cx={160 + (i - 3.5) * 17} cy="35" r="5" />)}
      </g>
    </>
  );
}

const BLOCKS = [["#fff3d6", "#f2d08c", "#dcb266"], ["#ffd9a0", "#f3a65a", "#d98639"], ["#ffb59c", "#f07f5e", "#d2603f"], ["#ffb0c8", "#ee7aa0", "#cf5a82"], ["#dcc2ff", "#ab85ee", "#8a63d2"]];
function Blocks() {
  return (
    <g className="by-stack">
      <path d="M100 188 160 218 220 188V250H100Z" fill="#fff" opacity=".28" /><path d="M160 158 220 188 160 218 100 188Z" fill="#fff" opacity=".5" />
      {BLOCKS.map(([top, left, right], i) => (
        <g key={top} transform={`translate(0 ${-24 * i})`}>
          <g className={`by-block b${i}`} style={{ "--side": i % 2 ? 1 : -1 } as CSSProperties}>
            <path d="M160 134 220 164 160 194 100 164Z" fill={top} /><path d="M100 164 160 194V218L100 188Z" fill={left} /><path d="M160 194 220 164V188L160 218Z" fill={right} />
          </g>
        </g>
      ))}
    </g>
  );
}

const PREVIEWS: Record<string, { art: ReactNode; play?: boolean }> = {
  "one-tap": { art: <OneTap /> },
  "it-support": { art: <Wires />, play: true },
  "tiny-arcade": { art: <Blocks />, play: true },
};

export default function Beyond() {
  return (
    <div className="grid by">
      {entries.filter((e) => e.group === "beyond").map((e) => (
        <Link key={e.slug} className="card" href={`/work/${e.slug}`}>
          <div className="thumb by-thumb" style={{ background: e.tint }}>
            <svg viewBox="0 0 320 240" aria-hidden="true">{PREVIEWS[e.slug]?.art}</svg>
            {PREVIEWS[e.slug]?.play && <span className="by-play"><Play aria-hidden="true" /> Play</span>}
          </div>
          <div className="cap"><div><strong>{e.name}</strong><span className="sub">{e.sub}</span></div></div>
        </Link>
      ))}
    </div>
  );
}
