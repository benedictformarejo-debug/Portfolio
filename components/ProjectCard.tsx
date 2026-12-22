import Link from "next/link";
import type { Entry } from "../lib/projects";
import DeviceMedia from "./DeviceMedia";

export default function ProjectCard({ entry }: { entry: Entry }) {
  return (
    <Link className="card" href={`/work/${entry.slug}`}>
      <div className="thumb canvas" style={{ aspectRatio: entry.ratio ?? "4/3" }}>
        <DeviceMedia {...entry} alt={entry.name} />
      </div>
      <div className="cap">
        <div>
          <strong>{entry.name}</strong>
          <span className="sub">{entry.sub}</span>
        </div>
        {entry.year && <time>{entry.year}</time>}
      </div>
    </Link>
  );
}
