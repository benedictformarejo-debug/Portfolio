"use client";
import { useState } from "react";

// The same sentences the real site shows.
const cases = [
  { name: "No internet", say: "You’re offline, so we can’t see the latest earthquakes. We’ll check again as soon as your internet is back.", note: "If this browser already saved some quakes, it shows those with the time they were saved." },
  { name: "USGS is down", say: "We can’t reach the earthquake data right now. It could be USGS or your connection. PHIVOLCS may have the latest.", note: "It adds a Try again button and a link to PHIVOLCS." },
  { name: "A quiet month", say: "It’s been quiet. USGS lists no earthquakes of magnitude 4 or higher around the Philippines in the last 30 days.", note: "No quakes is an answer too, so it doesn’t look like an error." },
];

export default function BreakIt() {
  const [at, setAt] = useState(0);
  return (
    <div className="sk-break">
      <div role="group" aria-label="Choose what goes wrong">
        {cases.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{name}</button>)}
      </div>
      <div aria-live="polite"><div key={at}><p className="say">{cases[at].say}</p><p>{cases[at].note}</p></div></div>
    </div>
  );
}
