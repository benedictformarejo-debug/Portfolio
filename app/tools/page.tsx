const groups = [
  { title: "Frontend", items: ["React", "Next.js", "GSAP", "Framer Motion"] },
  { title: "Backend and database", items: ["Node.js", "Express", "Supabase", "PostgreSQL"] },
  { title: "Learning: generative AI", items: ["Claude", "ChatGPT", "Gemini"] },
  { title: "Mobile", items: [] as string[] }, // TODO: add yours
  { title: "Design and workflow", items: [] as string[] }, // TODO: add yours
].filter((g) => g.items.length > 0); // empty groups stay hidden until you fill them

export default function Tools() {
  return (
    <div className="page">
      <span className="label">Tools</span>
      <div className="tools">
        {groups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <p>
              {g.items.map((t) => (
                <span key={t}>
                  {t}
                  <br />
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
