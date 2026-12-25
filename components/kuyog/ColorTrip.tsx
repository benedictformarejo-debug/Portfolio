"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import TripPicture from "./TripPicture";

const steps = [
  ["Everyone joined", "8 going"],
  ["Dates picked", "Feb 12 to 15"],
  ["Place picked", "6 votes"],
  ["Ambag settled", "All paid"],
];
const moods = ["Drawing na naman?", "Taking shape", "Taking shape", "Almost ready", "Arat na!"];

export default function ColorTrip() {
  const [done, setDone] = useState([true, true, false, false]);
  const count = done.filter(Boolean).length;

  return (
    <div className="kg-trip">
      <TripPicture photo="siargao" steps={count} label={`Guyam Island in Siargao from above, ${count * 25}% colored in`} />
      <div className="kg-body">
        <div className="kg-name">
          <div><strong>Siargao</strong><span className={count === 4 ? "yes" : undefined}>{moods[count]}</span></div>
          <b role="status">{count * 25}%</b>
        </div>
        <div className="kg-steps">
          {steps.map(([label, detail], i) => (
            <button key={label} type="button" aria-pressed={done[i]} onClick={() => setDone(done.map((d, n) => (n === i ? !d : d)))}>
              <i aria-hidden="true"><Check /></i>{label}<small>{done[i] ? detail : "Not yet"}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
