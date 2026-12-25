import Beyond from "../components/Beyond";
import LiveClock from "../components/LiveClock";
import Logos, { AI } from "../components/Logos";
import ProjectCard from "../components/ProjectCard";
import Talk from "../components/Talk";
import { entries } from "../lib/projects";

export default function Home() {
  const cols = [0, 1, 2].map((c) =>
    entries.filter((e) => e.group !== "beyond" && e.col === c)
  );

  return (
    <div className="page">
      <div className="hello">
        <span>
          Hello there, kumusta!<span className="pron">/ku·mus·ta/</span>
        </span>
        <LiveClock />
      </div>

      <p className="hero">
        <b>I’m Benedict. I build web apps that feel simple to use,</b> and I’m learning generative AI{" "}
        <Logos items={AI} />… to make the next ones more helpful for the people who use them.
      </p>
      <p className="where">IT student in Davao City, Philippines</p>

      <div className="rule">
        <span className="label">Craft</span>
        <div className="grid">
          {cols.map((col, i) => (
            <div className="col" key={i} style={i === 1 ? { marginTop: 56 } : undefined}>
              {col.map((e) => (
                <ProjectCard key={e.slug} entry={e} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="rule" style={{ marginTop: 72 }}>
        <span className="label">Beyond the grid</span>
        <Beyond />
      </div>

      <Talk />
    </div>
  );
}
