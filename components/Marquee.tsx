import Link from "next/link";
import { entries } from "../lib/projects";

export default function Marquee() {
  const items = entries.filter((e) => e.group === "beyond");
  const set = [...items, ...items];
  const track = [...set, ...set]; // two identical halves so the loop is seamless
  return (
    <div className="mq">
      <div className="mqt">
        {track.map((e, i) => (
          <Link key={i} className="mqi" href={`/work/${e.slug}`}>
            <span>{e.name}</span>
            <i style={{ background: e.tint }} />
          </Link>
        ))}
      </div>
    </div>
  );
}
