"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { places } from "./places";
import TripPicture from "./TripPicture";

const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// The app's search in short: names first, then nicknames like "elyu", then the province.
function search(text: string) {
  const typed = simplify(text);
  if (!typed) return places.slice(0, 4);
  const score = ({ name, where, nicknames }: (typeof places)[number]) => {
    if (simplify(name).startsWith(typed)) return 4;
    if (nicknames.some((n) => n.startsWith(typed))) return 3;
    if (` ${simplify(name)}`.includes(` ${typed}`)) return 2;
    return simplify(where).startsWith(typed) ? 1 : 0;
  };
  return places.filter(score).sort((a, b) => score(b) - score(a)).slice(0, 4);
}

export default function PlaceSearch() {
  const [text, setText] = useState("palawan");
  const [picked, setPicked] = useState(() => places.find(({ name }) => name === "Coron")!);
  const [drawn, setDrawn] = useState(false); // the first photo is already colored in
  const found = search(text);

  return (
    <div className="kg-search">
      <div className="kg-find">
        <label><Search aria-hidden="true" /><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Where to?" aria-label="Search for a place" maxLength={24} autoComplete="off" spellCheck={false} /></label>
        <ul>
          {found.map((place) => (
            <li key={place.name}>
              <button type="button" aria-pressed={place === picked} onClick={() => { if (place !== picked) { setPicked(place); setDrawn(true); } }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/kuyog/places/thumb/${place.photo}.jpg`} alt="" width="48" height="48" />
                <span><b>{place.name}</b>{place.where}</span>
              </button>
            </li>
          ))}
        </ul>
        {found.length === 0 && <p>Not in this demo. Try “elyu”, “davao” or “palawan”.</p>}
        <span role="status" className="sr-only">{`${found.length} places found`}</span>
      </div>
      <div className="kg-big">
        <TripPicture key={picked.name} photo={picked.photo} steps={4} from={drawn ? 0 : 4} label={`Photo of ${picked.name}`} />
        <div><strong>{picked.name}</strong><span>{picked.where}</span></div>
      </div>
    </div>
  );
}
