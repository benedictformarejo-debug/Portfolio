"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { Check, Lock, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./tapbook.css";

gsap.registerPlugin(ScrollTrigger);

// Each step is one unit of the timeline. These follow Oceano's real booking code.
const STEPS = [
  { where: "Oceano Con Vista", title: "One tap.", text: "A guest taps Confirm Booking. Scroll to see everything that happens next." },
  { where: "The phone", title: "It sends the stay, not the price.", text: "The room, the dates, the guests and their contact details go to the server. Any price that comes along is ignored." },
  { where: "The server", title: "The server does the math.", text: "It looks up the room’s real rate and works out the total itself, so nobody can edit the price in their browser." },
  { where: "The server", title: "Are those nights free?", text: "It looks for paid or confirmed bookings that overlap. One match and the request stops here." },
  { where: "The database", title: "Saved, but not paid yet.", text: "The booking gets its own reference code and waits as pending." },
  { where: "The payment", title: "Half now, half on arrival.", text: "PayMongo takes the 50% downpayment, then messages the server. The server checks the signature before it believes it." },
  { where: "The dashboard", title: "The resort sees it live.", text: "Supabase Realtime tells the open dashboard that something changed. Nobody has to refresh." },
  { where: "The phone", title: "Booked.", text: "The guest gets a receipt and an email. To them, it was a tap and a payment." },
];

// Pieces of the real booking sheet, cut from public/oceano/price.png: [top, height] in that image.
const K = 0.2744; // image pixels to phone pixels
const PIECES: [string, number, number][] = [
  ["price", 40, 132],
  ["sent", 204, 122],
  ["sent", 344, 122],
  ["sent", 484, 122],
  ["price", 624, 80],
  ["price", 734, 304],
  ["button", 1068, 106],
];

const DAYS = Array.from({ length: 11 }, (_, i) => i + 6);
const BARS = [38, 52, 44, 66, 58, 84];
const REVENUE = [201750, 216000]; // sample data: the downpayment is the difference
const peso = (n: number) => `₱${Math.round(n).toLocaleString("en-US")}`;

export default function TapBook({ sheet, receipt }: { sheet: ReactNode; receipt: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut", duration: 0.3, lazy: false } });
      const show = (s: string, at: number, vars: gsap.TweenVars = {}) =>
        tl.fromTo(s, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, ease: "power2.out", ...vars }, at);
      const hide = (s: string, at: number) => tl.to(s, { autoAlpha: 0, y: -30, duration: 0.2, ease: "power2.in" }, at);

      STEPS.forEach((_, i) => {
        if (i > 0) show(`.tb-c${i}`, i, { duration: 0.25 });
        if (i < STEPS.length - 1) hide(`.tb-c${i}`, i + 0.8);
      });

      // 0. The tap
      tl.fromTo(".tb-finger", { autoAlpha: 0, scale: 1.7 }, { autoAlpha: 1, scale: 1, duration: 0.22 }, 0.35)
        .to(".tb-button", { scale: 0.95, duration: 0.1 }, 0.52)
        .to(".tb-button", { scale: 1, duration: 0.12 }, 0.64)
        .to(".tb-finger", { autoAlpha: 0, scale: 1.5, duration: 0.18 }, 0.64);

      // 1. The screen comes apart. What gets sent stays bright.
      tl.to(".tb-phone", { rotationX: 8, rotationY: 34, scale: 0.88, x: -58, duration: 0.55 }, 0.85);
      PIECES.forEach((_, i) => tl.to(`.tb-p${i}`, { z: 60 + i * 9, duration: 0.55 }, 0.87 + i * 0.012));
      tl.to(".tb-price, .tb-button", { opacity: 0.12, duration: 0.2 }, 1.42)
        .to(".tb-sent", { z: "+=95", scale: 1.1, boxShadow: "0 18px 34px -10px rgba(20,40,34,.38)", duration: 0.25 }, 1.42);

      // 2. The sent pieces become the booking, which travels through every step after this.
      tl.to(".tb-phone", { y: 420, scale: 0.5, autoAlpha: 0, duration: 0.4 }, 1.82)
        .fromTo(".tb-ticket", { autoAlpha: 0, y: 190, scale: 0.6 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "power2.out" }, 1.86);
      show(".tb-math", 2.12);
      tl.fromTo(".tb-math li", { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.12, stagger: 0.1, ease: "power2.out" }, 2.25)
        .to(".tb-unknown", { autoAlpha: 0, y: -12, duration: 0.12 }, 2.62)
        .fromTo(".tb-total", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.14 }, 2.66);
      hide(".tb-math", 2.84);

      // 3. The dates
      show(".tb-cal", 3.02);
      tl.fromTo(".tb-ours", { autoAlpha: 0, y: -70 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: "power3.out" }, 3.26)
        .fromTo(".tb-free", { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.14, ease: "back.out(2)" }, 3.56);
      hide(".tb-cal", 3.84);

      // 4. The row
      show(".tb-rows", 4.02);
      tl.fromTo(".tb-new", { height: 0, autoAlpha: 0 }, { height: 46, autoAlpha: 1, duration: 0.24 }, 4.24)
        .fromTo(".tb-ref, .tb-pending", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16 }, 4.4);
      hide(".tb-rows", 4.84);

      // 5. The payment
      show(".tb-pay", 5.02);
      tl.fromTo(".tb-half", { scaleX: 0 }, { scaleX: 1, duration: 0.2 }, 5.2)
        .fromTo(".tb-msg", { left: "28%", autoAlpha: 0 }, { left: "56%", autoAlpha: 1, duration: 0.24 }, 5.36)
        .fromTo(".tb-sig", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 5.58)
        .to(".tb-pending", { autoAlpha: 0, duration: 0.08 }, 5.68)
        .fromTo(".tb-paid", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 5.72);
      hide(".tb-pay", 5.84);

      // 6. The booking lands on the dashboard
      const money = { v: REVENUE[0] };
      const amount = root.current?.querySelector(".tb-money");
      show(".tb-dash", 5.96, { duration: 0.32 });
      tl.to(".tb-ticket", { y: 262, scale: 0.5, duration: 0.32 }, 6.14)
        .to(".tb-ticket", { autoAlpha: 0, duration: 0.1 }, 6.38)
        .fromTo(".tb-live", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 6.38)
        .to(money, { v: REVENUE[1], duration: 0.26, onUpdate: () => { if (amount) amount.textContent = peso(money.v); } }, 6.44)
        .fromTo(".tb-bar:last-child", { scaleY: 0.8 }, { scaleY: 1, duration: 0.26 }, 6.44);
      hide(".tb-dash", 6.86);

      // 7. Back together
      tl.set(".tb-receipt", { autoAlpha: 1 }, 6.8)
        .set(".tb-piece", { autoAlpha: 0 }, 6.8)
        .to(".tb-phone", { rotationX: 0, rotationY: 0, rotationZ: 0, scale: 1, x: 0, y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 6.95)
        .to({}, { duration: 0.35 }, 7.45);

      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        ...(reduce
          ? // Reduced motion: jump to each finished step instead of animating between them.
            { onUpdate: (self) => void tl.time(Math.min(Math.floor(self.progress * STEPS.length), STEPS.length - 1) + (self.progress < 1 / STEPS.length ? 0 : 0.78)) }
          : { animation: tl, scrub: 0.6 }),
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="tb" ref={root} style={{ "--steps": STEPS.length } as CSSProperties}>
      <div className="tb-pin">
        <div className="tb-text">
          {STEPS.map((s, i) => (
            <div key={s.title} className={`tb-cap tb-c${i}`}>
              <span className="label">{s.where}</span>
              {i === 0 ? <h1>{s.title}</h1> : <h2>{s.title}</h2>}
              <p>{s.text}</p>
              {i === STEPS.length - 1 && <Link className="tb-link" href="/work/oceano-con-vista">See the whole project</Link>}
            </div>
          ))}
        </div>

        <div className="tb-stage" aria-hidden="true">
          <div className="tb-scene">
            <div className="tb-phone">
              {sheet}
              {PIECES.map(([kind, top, height], i) => (
                <div
                  key={top}
                  className={`tb-piece tb-${kind} tb-p${i}`}
                  style={{ top: 218 + top * K, height: height * K, backgroundPosition: `${-46 * K}px ${-top * K}px` }}
                />
              ))}
              <div className="tb-receipt tb-off">{receipt}</div>
              <span className="tb-finger tb-off" />
            </div>

            <div className="tb-math tb-panel tb-off">
              <span className="tb-h"><Lock /> Worked out on the server</span>
              <ul>
                <li>₱15,000 × 2 nights <b>₱30,000</b></li>
                <li>Monday night, 10% off <b className="tb-good">−₱1,500</b></li>
                <li className="tb-sum">Total <b>₱28,500</b></li>
                <li className="tb-no"><X /> Price from the browser <b>Ignored</b></li>
              </ul>
            </div>

            <div className="tb-cal tb-panel tb-off">
              <span className="tb-h">Urania, January 2027 <em className="tb-free tb-off"><Check /> Free</em></span>
              <div className="tb-days">{DAYS.map((d) => <span key={d}>{d}</span>)}</div>
              <div className="tb-lane">
                <i style={{ left: "4.5%", width: "27.3%" }}>Booked</i>
                <i className="tb-ours tb-off" style={{ left: "40.9%", width: "18.2%" }}>Ana</i>
                <i style={{ left: "68.2%", width: "27.3%" }}>Booked</i>
              </div>
            </div>

            <div className="tb-rows tb-panel tb-off">
              <span className="tb-h">bookings</span>
              <div className="tb-new tb-off"><p className="tb-row"><code>OCV-7K2Q9D</code> Urania <em className="tb-wait">Pending</em></p></div>
              <p className="tb-row"><code>OCV-M4T8XA</code> Oceanus Room <em className="tb-in">Checked in</em></p>
              <p className="tb-row"><code>OCV-B9R3LE</code> Cronus Room <em className="tb-ok">Confirmed</em></p>
            </div>

            <div className="tb-pay tb-panel tb-off">
              <div className="tb-split"><i className="tb-half" /><span>₱14,250 now</span><span>₱14,250 on arrival</span></div>
              <div className="tb-wire"><b>PayMongo</b><i className="tb-msg tb-off">paid</i><b>Server</b></div>
              <span className="tb-sig tb-off"><Check /> Signature checked</span>
            </div>

            <div className="tb-dash tb-panel tb-off">
              <span className="tb-h">Admin overview <em className="tb-ok">Live</em></span>
              <small>Total revenue this month</small>
              <strong className="tb-money">{peso(REVENUE[0])}</strong>
              <div className="tb-bars">{BARS.map((h, i) => <i key={i} className="tb-bar" style={{ height: `${h}%` }} />)}</div>
              <span className="tb-h">Recent bookings</span>
              <div className="tb-slot"><p className="tb-row tb-live tb-off"><span>Ana Santos</span> Urania <b>₱28,500</b></p></div>
              <p className="tb-row"><span>Marco Reyes</span> Oceanus Room <b>₱30,000</b></p>
              <p className="tb-row"><span>Paolo Cruz</span> Cronus Room <b>₱15,000</b></p>
            </div>

            <div className="tb-ticket tb-off">
              <div className="tb-top">
                <span>Booking</span>
                <span className="tb-chips"><em className="tb-pending tb-wait tb-off">Pending</em><em className="tb-paid tb-ok tb-off">Half paid</em></span>
              </div>
              <h3>Urania</h3>
              <p>Jan 10 to 12, 2027 · 1 guest</p>
              <div className="tb-foot">
                <code className="tb-ref tb-off">OCV-7K2Q9D</code>
                <span className="tb-price-slot"><b className="tb-unknown">₱ ?</b><b className="tb-total tb-off">₱28,500</b></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
