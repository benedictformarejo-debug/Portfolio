import type { KeyboardEvent, ReactNode } from "react";
import { PARTS, type Part } from "./tickets";

type Props = { ticket: number; fixed: boolean; checked: Part[]; hint: Part | null; busy: boolean; onCheck: (part: Part) => void };

// The part of the desk you can tap. The clear box makes small things easier to hit.
function Hotspot({ part, box, tick, props, children }: { part: Part; box: [number, number, number, number]; tick: [number, number]; props: Props; children: ReactNode }) {
  const { checked, hint, busy, onCheck } = props, seen = checked.includes(part);
  const key = (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    if (!busy) onCheck(part);
  };
  return (
    <g className="dk-part" data-part={part} data-hint={hint === part || undefined} role="button" tabIndex={busy ? -1 : 0} aria-disabled={busy} aria-label={`${PARTS[part]}${seen ? ", checked" : ""}`} onClick={() => { if (!busy) onCheck(part); }} onKeyDown={key}>
      <rect className="dk-hit" x={box[0]} y={box[1]} width={box[2]} height={box[3]} rx="16" />
      <g className="dk-art">{children}</g>
      <g className="dk-tick" data-on={seen} transform={`translate(${tick[0]} ${tick[1]})`}><g><circle r="13" /><path d="m-5 0 4 4 7-8" /></g></g>
    </g>
  );
}

function Screen({ ticket, fixed }: { ticket: number; fixed: boolean }) {
  return (
    <g clipPath="url(#dk-screen)">
      <rect x="226" y="112" width="328" height="204" fill="#17181c" />
      {ticket === 0 && !fixed && <g className="dk-float"><rect x="320" y="190" width="140" height="48" rx="12" fill="#2a2c33" /><text x="390" y="220" className="dk-t" fill="#c9cbd3">No signal</text></g>}
      {ticket === 1 && !fixed && (
        <g>
          <rect x="226" y="112" width="328" height="204" fill="url(#dk-wall)" />
          <circle cx="390" cy="164" r="24" fill="#fff" opacity=".9" /><path d="M378 172a12 12 0 0 1 24 0Z" fill="#5f6fe8" /><circle cx="390" cy="157" r="6" fill="#5f6fe8" />
          <g className="dk-shake"><rect x="310" y="204" width="160" height="34" rx="17" fill="#fff" /><text x="390" y="228" className="dk-t" fill="#33353c" letterSpacing="4">••••••••</text></g>
          <text x="390" y="266" className="dk-t dk-s" fill="#fff">Wrong password</text>
        </g>
      )}
      {ticket === 2 && !fixed && (
        <g>
          <rect x="226" y="112" width="328" height="204" fill="#f4f5f7" />
          <path d="M360 196a43 43 0 0 1 60 0M371 208a27 27 0 0 1 38 0" fill="none" stroke="#a5a8b2" strokeWidth="6" strokeLinecap="round" /><circle cx="390" cy="222" r="5" fill="#a5a8b2" /><path d="m364 230 52-52" stroke="#e0523f" strokeWidth="6" strokeLinecap="round" />
          <text x="390" y="268" className="dk-t" fill="#50535c">No internet</text>
        </g>
      )}
      {fixed && ticket < 2 && (
        <g className="dk-wake">
          <rect x="226" y="112" width="328" height="204" fill="url(#dk-wall)" />
          <path d="M226 270c60-50 120-40 180-14s100 20 148-22v82H226Z" fill="#fff" opacity=".22" /><path d="M226 292c70-34 130-20 190-6s90 8 138-14v44H226Z" fill="#fff" opacity=".28" />
          <text x="390" y="196" className="dk-t dk-l" fill="#fff">{ticket ? "Welcome back" : "Hello"}</text>
        </g>
      )}
      {fixed && ticket === 2 && (
        <g className="dk-wake">
          <rect x="226" y="112" width="328" height="204" fill="#202229" />
          {[["#f4a261", 238, 124], ["#5f6fe8", 394, 124], ["#2a9d8f", 238, 218], ["#d6489a", 394, 218]].map(([c, x, y], i) => (
            <g key={i} className="dk-face" style={{ animationDelay: `${i * 90}ms` }}><rect x={x} y={y} width="148" height="86" rx="10" fill={String(c)} /><circle cx={+x + 74} cy={+y + 36} r="15" fill="#fff" opacity=".92" /><path d={`M${+x + 46} ${+y + 86}a28 26 0 0 1 56 0Z`} fill="#fff" opacity=".92" /></g>
          ))}
        </g>
      )}
    </g>
  );
}

export default function Desk(props: Props) {
  const { ticket, fixed } = props, power = ticket > 0 || fixed, online = ticket < 2 || fixed;
  return (
    <svg className="dk" viewBox="0 0 800 600" data-power={power} aria-label="An office desk">
      <defs>
        <linearGradient id="dk-wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7f8df2" /><stop offset="1" stopColor="#d58be0" /></linearGradient>
        <clipPath id="dk-screen"><rect x="226" y="112" width="328" height="204" rx="8" /></clipPath>
        <clipPath id="dk-window"><rect x="48" y="86" width="126" height="150" rx="8" /></clipPath>
      </defs>
      <g aria-hidden="true">
        <rect x="38" y="76" width="146" height="170" rx="14" className="dk-frame" />
        <g clipPath="url(#dk-window)"><rect x="48" y="86" width="126" height="150" className="dk-sky" /><g className="dk-cloud"><circle cx="86" cy="150" r="16" /><circle cx="106" cy="142" r="21" /><circle cx="126" cy="152" r="14" /><rect x="72" y="150" width="68" height="16" rx="8" /></g></g>
        <path d="M111 86v150M48 161h126" className="dk-bar" />
        <rect x="0" y="424" width="800" height="104" className="dk-top" /><rect x="0" y="528" width="800" height="72" className="dk-front" />
        <ellipse cx="390" cy="436" rx="120" ry="9" className="dk-shade" /><ellipse cx="664" cy="440" rx="78" ry="9" className="dk-shade" /><ellipse cx="116" cy="436" rx="84" ry="8" className="dk-shade" />
      </g>

      <Hotspot part="outlet" box={[606, 54, 128, 128]} tick={[722, 74]} props={props}>
        <path className="dk-cable" d={ticket === 0 && !fixed ? "M676 142C740 150 748 190 712 240" : "M670 128C730 138 744 190 712 240"} />
        <rect x="628" y="72" width="84" height="92" rx="16" className="dk-plate" /><rect x="640" y="84" width="60" height="68" rx="12" className="dk-inset" />
        <g className="dk-plug" data-out={ticket === 0 && !fixed}><path d="M656 104v-14M684 104v-14" /><rect x="646" y="102" width="48" height="38" rx="11" /></g>
      </Hotspot>

      <Hotspot part="monitor" box={[206, 92, 368, 338]} tick={[572, 102]} props={props}>
        <path d="M356 332h68l8 86h-84Z" className="dk-neck" /><rect x="316" y="414" width="148" height="16" rx="8" className="dk-stand" />
        <rect x="214" y="100" width="352" height="240" rx="18" className="dk-case" /><Screen ticket={ticket} fixed={fixed} /><circle cx="390" cy="328" r="3.5" fill={power ? "#5fd38a" : "#e0a13f"} />
      </Hotspot>

      <Hotspot part="pc" box={[594, 212, 142, 218]} tick={[732, 222]} props={props}>
        <rect x="604" y="222" width="120" height="212" rx="16" className="dk-tower" /><rect x="618" y="238" width="70" height="7" rx="3.5" className="dk-slot" /><rect x="618" y="252" width="46" height="7" rx="3.5" className="dk-slot" />
        <circle cx="704" cy="248" r="8" className="dk-power" />
        <circle cx="664" cy="348" r="46" className="dk-vent" /><g className="dk-fan">{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M664 348c-6-16-2-32 12-38 8 12 4 28-12 38Z" transform={`rotate(${a} 664 348)`} />)}<circle cx="664" cy="348" r="7" /></g>
      </Hotspot>

      <Hotspot part="router" box={[24, 292, 184, 142]} tick={[196, 306]} props={props}>
        <path d="M62 384 48 306M170 384l14-78" className="dk-ant" /><rect x="38" y="378" width="156" height="54" rx="16" className="dk-router" />
        <g className="dk-lights" data-online={online}><circle cx="66" cy="405" r="6" /><circle cx="88" cy="405" r="6" /><circle cx="110" cy="405" r="6" /></g><rect x="142" y="401" width="32" height="8" rx="4" className="dk-slot" />
      </Hotspot>

      <Hotspot part="keyboard" box={[226, 436, 290, 110]} tick={[514, 448]} props={props}>
        <path d="M246 450h250l12 62a8 8 0 0 1-8 9H242a8 8 0 0 1-8-9Z" className="dk-keys" />
        {[0, 1, 2].map((r) => Array.from({ length: 11 }, (_, k) => <rect key={`${r}-${k}`} x={256 - r * 4 + k * (21.2 + r * 0.7)} y={458 + r * 15} width="17" height="11" rx="3" className="dk-key" />))}
        <rect x="310" y="504" width="122" height="10" rx="3" className="dk-key" />{ticket === 1 && !fixed && <circle cx="488" cy="454.5" r="3.5" fill="#46d17e" />}
      </Hotspot>

      <Hotspot part="mouse" box={[522, 436, 110, 110]} tick={[618, 448]} props={props}>
        <path d="M576 456c4-16 24-16 44-24" className="dk-cable thin" /><rect x="554" y="454" width="44" height="62" rx="22" className="dk-mouse" /><rect x="573" y="463" width="6" height="15" rx="3" className={power ? "dk-wheel on" : "dk-wheel"} />
      </Hotspot>
    </svg>
  );
}
