import { existsSync } from "node:fs";
import path from "node:path";

// Server only. Returns the URL of public/videos/<name>.mp4, or undefined if it isn't there yet.
export function videoFor(name?: string) {
  if (!name) return undefined;
  const file = `${name}.mp4`;
  return existsSync(path.join(process.cwd(), "public", "videos", file)) ? `/videos/${file}` : undefined;
}

// Screenshot shown until the video with the same name exists.
// On a phone, `bg` fills the strip beside the Dynamic Island and `foot` the one behind the home bar,
// so match them to the top and bottom of the screenshot. A `full` one (780x1720) runs behind both,
// with a white clock and home bar, or dark ones if it is also `light`.
const stills: Record<string, { src: string; bg: string; foot?: string; full?: boolean; light?: boolean }> = {
  "oceano-hero": { src: "/oceano/home.jpg", bg: "#1b241d" },
  "oceano-hero-phone": { src: "/oceano/phone-home-2.jpg", bg: "#1b241d", full: true },
  "oceano-tap": { src: "/oceano/tap-sheet.jpg", bg: "#fff", full: true },
  "oceano-receipt": { src: "/oceano/tap-done.jpg", bg: "#f5f2ec", full: true },
  "oceano-booking": { src: "/oceano/booking.jpg", bg: "#f5f2ec" },
  "oceano-chat": { src: "/oceano/chat.jpg", bg: "#fff", foot: "#f9fafb" },
  "kuyog-trips": { src: "/kuyog/trips.jpg", bg: "#f3f6fb", full: true, light: true },
  "kuyog-trip": { src: "/kuyog/trip.jpg", bg: "#f3f6fb", full: true, light: true },
  "kuyog-vote": { src: "/kuyog/vote.jpg", bg: "#f3f6fb", full: true, light: true },
  "kuyog-places": { src: "/kuyog/places.jpg", bg: "#f3f6fb", full: true, light: true },
  "kuyog-friends": { src: "/kuyog/friends.jpg", bg: "#f3f6fb", full: true, light: true },
  "kuyog-ambag": { src: "/kuyog/ambag.jpg", bg: "#f3f6fb", full: true, light: true },
  "kuyog-ambag-dark": { src: "/kuyog/ambag-dark.jpg", bg: "#0b1222", full: true },
  "shookt": { src: "/shookt/home.jpg", bg: "#fff" },
  "oceano-dashboard": { src: "/oceano/dashboard.jpg", bg: "#fff" },
};
export const stillFor = (name?: string) => (name ? stills[name] : undefined);
