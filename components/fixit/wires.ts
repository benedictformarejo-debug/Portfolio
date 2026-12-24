export type Wire = { name: string; color: string; striped: boolean };

// The T568B standard, pin 1 to pin 8.
export const WIRES: Wire[] = [
  { name: "White orange", color: "#f08a24", striped: true }, { name: "Orange", color: "#f08a24", striped: false },
  { name: "White green", color: "#2fa35b", striped: true }, { name: "Blue", color: "#3f73e0", striped: false },
  { name: "White blue", color: "#3f73e0", striped: true }, { name: "Green", color: "#2fa35b", striped: false },
  { name: "White brown", color: "#8a5a35", striped: true }, { name: "Brown", color: "#8a5a35", striped: false },
];

/** Pins holding the wrong wire, counted from 1. `order[pin]` is the wire in that place. */
export const wrongPins = (order: number[]) => order.flatMap((wire, pin) => (wire === pin ? [] : [pin + 1]));

export function moveWire(order: number[], wire: number, to: number) {
  const next = order.filter((w) => w !== wire);
  next.splice(Math.min(7, Math.max(0, to)), 0, wire);
  return next;
}

export function scramble() {
  const order = WIRES.map((_, i) => i);
  do {
    for (let i = 7; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (wrongPins(order).length < 6);
  return order;
}

export function pinList(pins: number[]) {
  return pins.length < 2 ? String(pins[0] ?? "") : `${pins.slice(0, -1).join(", ")} and ${pins[pins.length - 1]}`;
}
