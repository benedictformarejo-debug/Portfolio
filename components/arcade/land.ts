export type Block = { x: number; z: number; w: number; d: number };
export const SIZE = 100;
const CLOSE = 4; // this near counts as perfect

/** Drop `top` onto `below` along one axis: what stays, what gets cut off, and whether it was perfect. */
export function land(below: Block, top: Block, axis: "x" | "z", streak: number) {
  const side = axis === "x" ? "w" : "d";
  const off = top[axis] - below[axis], keep = below[side] - Math.abs(off);
  if (keep <= 0) return { stays: null, cut: top, perfect: false };
  if (Math.abs(off) <= CLOSE) {
    // Three perfect drops in a row start giving a little size back.
    const grow = streak >= 2 ? 6 : 0;
    return { stays: { ...top, [axis]: below[axis], w: Math.min(SIZE, top.w + grow), d: Math.min(SIZE, top.d + grow) } as Block, cut: null, perfect: true };
  }
  return {
    stays: { ...top, [axis]: below[axis] + off / 2, [side]: keep } as Block,
    cut: { ...top, [axis]: below[axis] + (Math.sign(off) * below[side]) / 2 + off / 2, [side]: Math.abs(off) } as Block,
    perfect: false,
  };
}
