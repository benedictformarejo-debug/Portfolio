"use client";
import { Volume2, VolumeX } from "lucide-react";
import { useSaved } from "./saved";
import { setSound } from "./sound";

export default function SoundSwitch() {
  const on = useSaved("sound") !== "off";
  return (
    <button type="button" role="switch" aria-checked={on} className="snd" onClick={() => setSound(!on)}>
      Sound
      <span className="snd-track"><span className="snd-knob"><Volume2 /><VolumeX /></span></span>
    </button>
  );
}
