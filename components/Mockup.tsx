import type { CSSProperties, ReactNode } from "react";
import { ChevronLeft, ChevronRight, Copy, Lock, PanelLeft, Plus, RotateCw, Share } from "lucide-react";
import { stillFor, videoFor } from "../lib/videos";
import LoopVideo from "./LoopVideo";

type Props = {
  kind: "browser" | "phone";
  video?: string; // file name in public/videos, without .mp4
  label?: string; // describes the screen for screen readers
  address?: string; // browser only: text in the address bar
  style?: CSSProperties;
  children?: ReactNode; // drawn on the screen instead of a video or screenshot
};

function SafariBar({ address }: { address?: string }) {
  return (
    <div className="bar" aria-hidden="true">
      <span className="lights"><b /><b /><b /></span>
      <PanelLeft /><ChevronLeft /><ChevronRight className="off" />
      <span className="address">{address && <><Lock />{address}</>}<RotateCw className="reload" /></span>
      <Share /><Plus /><Copy />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="status" aria-hidden="true">
      <span>9:41</span>
      <svg viewBox="0 0 66 14" fill="currentColor">
        <rect x="0" y="9" width="3" height="4" rx=".8" /><rect x="4.6" y="6.5" width="3" height="6.5" rx=".8" />
        <rect x="9.2" y="4" width="3" height="9" rx=".8" /><rect x="13.8" y="1" width="3" height="12" rx=".8" />
        <path d="M28.5 13 31 10.4a3.6 3.6 0 0 0-5 0Z" />
        <path d="M23.6 7.9a7 7 0 0 1 9.8 0M21 5.2a10.7 10.7 0 0 1 15 0" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="40.5" y="1.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45" />
        <rect x="42" y="3" width="18" height="8" rx="2" /><path d="M63 5v4c1-.3 1.6-1.1 1.6-2S64 5.3 63 5Z" opacity=".5" />
      </svg>
    </div>
  );
}

// An iPhone or a Safari window. It plays its video, or shows a screenshot, or a gradient if there is neither.
export default function Mockup({ kind, video, label = "", address, style, children }: Props) {
  const src = videoFor(video);
  const still = stillFor(video);
  const phone = kind === "phone";
  const full = still?.full || children;
  return (
    <div className={phone ? "dev" : "win"} style={style}>
      {!phone && <SafariBar address={address} />}
      <div className={full ? `glass full${still?.light ? " light" : ""}` : "glass"} style={still && { background: `linear-gradient(${still.bg} 50%, ${still.foot ?? still.bg} 50%)` }}>
        {phone && <StatusBar />}
        {children ?? (src ? (
          <LoopVideo src={src} poster={still?.src} label={label} />
        ) : still ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="screen" src={still.src} alt={label} />
        ) : (
          <i />
        ))}
        {phone && <span className="home-bar" />}
      </div>
    </div>
  );
}
