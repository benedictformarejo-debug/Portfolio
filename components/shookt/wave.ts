// The shape of a shake, from -1 to 1: quiet, a small first wave, then the big one that fades out.
const POINTS = 420;
const START = 0.24;

const SHAPE = (() => {
  let seed = 11;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: POINTS + 1 }, (_, i) => {
    const t = i / POINTS - START;
    const size = t < 0 ? 0 : t < 0.07 ? 0.16 : Math.exp(-(t - 0.07) * 6.5);
    return (i % 2 ? 1 : -1) * (0.35 + 0.65 * next()) * size;
  });
})();

export const wavePath = (width: number, height: number) =>
  SHAPE.map((v, i) => `${i ? "L" : "M"}${((i / POINTS) * width).toFixed(1)} ${(v * height + (i % 2 ? 0.6 : -0.6)).toFixed(1)}`).join("");
