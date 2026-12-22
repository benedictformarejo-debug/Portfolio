import { notFound } from "next/navigation";
import DeviceMedia from "../../../components/DeviceMedia";
import { entries, findEntry } from "../../../lib/projects";

// Every project is prerendered, and unknown slugs should wait for a real 404.
export const instant = false;

export function generateStaticParams() {
  return entries.filter((e) => e.slug !== "oceano-con-vista").map((e) => ({ slug: e.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(slug);
  if (!entry) notFound();

  // Device mockups stand on their own; photos and project names keep the framed cover.
  const device = !entry.image && entry.art !== "wordmark";

  return (
    <div className="page">
      <div className={device ? "stage" : "stage canvas"}>
        <div className="solo">
          <DeviceMedia {...entry} alt={entry.name} />
        </div>
      </div>
      <div className="narrow">
        <h1 className="title">{entry.name}</h1>
        <p className="subt">{entry.sub}</p>
        <hr className="divider" />
        <p className="intro">{entry.intro} A full write-up is coming soon.</p>
        <div className="meta">
          <div><h3>Type</h3><p>{entry.sub}</p></div>
          <div><h3>Role</h3><p>Design and development</p></div>
          <div><h3>Status</h3><p>Details coming soon</p></div>
        </div>
      </div>
    </div>
  );
}
