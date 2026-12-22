import Features from "../../../components/Features";
import Mockup from "../../../components/Mockup";
import { SiReact, SiSupabase, SiNodedotjs, SiGreensock, SiFramer, SiPostgresql } from "react-icons/si";
import { CalendarDays, MessageCircle, TrendingUp } from "lucide-react";

const tiles = [
  { name: "React", Icon: SiReact, bg: "#20232a", color: "#61DAFB", col: 2, row: 1 },
  { name: "Node.js", Icon: SiNodedotjs, bg: "#ffffff", color: "#5FA04E", col: 3, row: 1, fade: true },
  { name: "GSAP", Icon: SiGreensock, bg: "#ffffff", color: "#88CE02", col: 1, row: 2, fade: true },
  { name: "Supabase", Icon: SiSupabase, bg: "#ffffff", color: "#3ECF8E", col: 2, row: 2, hero: true },
  { name: "PostgreSQL", Icon: SiPostgresql, bg: "#4169E1", color: "#ffffff", col: 3, row: 2, fade: true },
  { name: "Framer Motion", Icon: SiFramer, bg: "#0055FF", color: "#ffffff", col: 2, row: 3, fade: true },
];

export default function Oceano() {
  return (
    <div className="page">
      <div className="stage">
        <Mockup kind="browser" address="Oceano Con Vista" video="oceano-hero" label="A quick tour of Oceano Con Vista" />
        <Mockup kind="phone" video="oceano-hero-phone" label="Browsing rooms on a phone" />
      </div>

      <div className="narrow">
        <h1 className="title">Oceano Con Vista</h1>
        <p className="subt">A resort booking platform that connects guests, staff and admins</p>
        <hr className="divider" />
        <p className="intro">
          For my capstone, I built a booking platform where guests reserve rooms, staff answer
          questions in real time, and admins see how the resort is doing. One app replaces bookings,
          messages and finances scattered across different places.
        </p>
      </div>

      <div className="center">
        <h2>Core Features</h2>
        <p>Guests book and chat in a few taps, while the resort runs reservations and revenue from the same app.</p>
      </div>
      <Features />
      <p className="mini-note">Guests, messages and revenue are sample data.</p>

      <div className="center">
        <h2>Book a stay <CalendarDays className="hicon" style={{ color: "#3b82f6" }} /> in a few taps</h2>
        <p>Pick dates, choose check-in and check-out times, and confirm. Guests can reschedule or cancel with a reason.</p>
      </div>
      <div className="stage">
        <Mockup kind="browser" address="Oceano Con Vista" video="oceano-booking" label="Booking a stay" />
      </div>

      <div className="center" style={{ marginTop: 24 }}>
        <h2>Talk to the front desk <MessageCircle className="hicon" style={{ color: "#22c55e" }} /> in real time</h2>
        <p>Each guest gets their own thread. Staff reply from a shared inbox, live through Supabase Realtime.</p>
      </div>
      <div className="stage">
        <Mockup kind="phone" video="oceano-chat" label="A guest chatting with the front desk" style={{ position: "relative", inset: "auto", width: "min(260px, 56%)" }} />
      </div>

      <div className="center" style={{ marginTop: 24 }}>
        <h2>See the business <TrendingUp className="hicon" style={{ color: "#f59e0b" }} /> at a glance</h2>
        <p>Admins get revenue from paid bookings, guest counts and cancellation reasons, filtered by time range. They can also ask in plain words, and AI finds the right chart.</p>
      </div>
      <div className="stage">
        <Mockup kind="browser" address="Oceano Con Vista" video="oceano-dashboard" label="An admin asking the dashboard for revenue and guests, and getting two charts" />
      </div>

      <div className="two">
        <div>
          <span className="label">Tools for the stay</span>
          <h2>How can a small resort run bookings, messages and finances in one place?</h2>
          <p>
            Resorts often juggle separate tools for each job. I wanted one product that felt as simple
            as sending a message, while handling the details behind it.
          </p>
        </div>
        <div className="tiles">
          {tiles.map(({ name, Icon, bg, color, col, row, fade, hero }) => (
            <b
              key={name}
              title={name}
              className={`${fade ? "fade" : ""} ${hero ? "lead" : ""}`}
              style={{ background: bg, gridColumn: col, gridRow: row }}
            >
              <Icon size={56} color={color} aria-label={name} />
            </b>
          ))}
        </div>
      </div>

      <div className="insight">
        <span className="label">Approach</span>
        <h2>Three people, one product</h2>
        <div className="three">
          <div><h3>Guests</h3><p>How do they book and change plans with the fewest steps?</p></div>
          <div><h3>Staff</h3><p>How do they answer guests quickly without switching tools?</p></div>
          <div><h3>Admins</h3><p>How do they see revenue and cancellations without building a report?</p></div>
        </div>
      </div>

      <div className="insight">
        <span className="label">Key insights</span>
        <h2>Small details decide whether a booking feels easy</h2>
        <p>These are the decisions I kept coming back to while building.</p>
        <div className="cards2">
          <div className="canvas"><h3>Make times unmistakable</h3><p>A clear check-in picker and an obvious check-out time prevent the most common booking mix-ups.</p></div>
          <div className="canvas"><h3>Capture why guests cancel</h3><p>Asking for a reason turns cancellations into data the admin dashboard can chart.</p></div>
        </div>
      </div>
    </div>
  );
}
