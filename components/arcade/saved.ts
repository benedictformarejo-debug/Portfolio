import { useSyncExternalStore } from "react";

// Small values kept in the browser, such as best scores. If storage is blocked they last until the page closes.
const memory = new Map<string, string>();
const listeners = new Set<() => void>();
const name = (key: string) => `arcade-${key}`;

export function read(key: string): string | null {
  if (memory.has(key)) return memory.get(key)!;
  try { return localStorage.getItem(name(key)); } catch { return null; }
}
export function save(key: string, value: string) {
  memory.set(key, value);
  try { localStorage.setItem(name(key), value); } catch { /* kept in memory */ }
  listeners.forEach((run) => run());
}
const listen = (run: () => void) => {
  listeners.add(run);
  return () => { listeners.delete(run); };
};
export const useSaved = (key: string) => useSyncExternalStore(listen, () => read(key), () => null);

/** Keep `score` if it beats the saved one. */
export function saveBest(key: string, score: number, lowerWins = false) {
  const best = Number(read(key) ?? NaN);
  if (Number.isNaN(best) || (lowerWins ? score < best : score > best)) save(key, String(score));
}
