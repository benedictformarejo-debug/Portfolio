import { useRef, type KeyboardEvent, type PointerEvent } from "react";

/**
 * One button that starts a game and then plays it. While playing it reacts the moment it is pressed.
 * Otherwise it waits for a full click, so scrolling past on a phone doesn't start a game.
 */
export function usePress(playing: boolean, act: (time: number) => void, start: () => void) {
  const used = useRef(false); // this press already did something, so ignore the click that follows
  return {
    onPointerDown: (e: PointerEvent) => {
      used.current = playing && e.button === 0;
      if (used.current) act(e.timeStamp);
    },
    onClick: () => {
      if (used.current) used.current = false;
      else if (playing) act(performance.now());
      else start();
    },
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      if (e.repeat) return;
      if (playing) act(e.timeStamp);
      else start();
    },
    onKeyUp: (e: KeyboardEvent) => { if (e.key === " ") e.preventDefault(); },
  };
}
