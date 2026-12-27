import { num, px } from "./frames";

type Spot = [x: number, y: number];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export const rad = (deg: number) => (deg * Math.PI) / 180;

/** 150 becomes "5π/6". Other angles are written in degrees. */
export function piName(deg: number) {
  const whole = Math.round(deg);
  if (Math.abs(deg - whole) > 1e-6 || whole % 15) return `${num(deg, 1)}°`;
  if (!whole) return "0";
  const by = gcd(Math.abs(whole), 180);
  const [top, below] = [Math.abs(whole) / by, 180 / by];
  return `${whole < 0 ? "−" : ""}${top === 1 ? "" : top}π${below === 1 ? "" : `/${below}`}`;
}
/** "150° = 5π/6" */
export const angleText = (deg: number) => {
  const name = piName(deg);
  return name.includes("π") ? `${num(deg, 1)}° = ${name}` : `${num(deg, 1)}°`;
};
const KNOWN: [value: number, name: string][] = [
  [0, "0"],
  [0.5, "1/2"],
  [Math.SQRT1_2, "1/√2"],
  [Math.sqrt(3) / 2, "√3/2"],
  [1, "1"],
  [1 / Math.sqrt(3), "1/√3"],
  [Math.sqrt(3), "√3"],
  [2, "2"],
  [Math.SQRT2, "√2"],
  [2 / Math.sqrt(3), "2/√3"],
];
/** Exact name of a value of sine, cosine, tangent … */
export const exact = (value: number) => {
  const found = KNOWN.find(([v]) => Math.abs(v - Math.abs(value)) < 1e-6);
  return found ? `${value < -1e-9 ? "−" : ""}${found[1]}` : num(value);
};

/** Place on a circle. Angles grow against the clock. */
export const around = ([cx, cy]: Spot, r: number, deg: number): Spot => [
  cx + r * Math.cos(rad(deg)),
  cy - r * Math.sin(rad(deg)),
];
/** Path along a circle from one angle to another one. */
export function bow(at: Spot, r: number, from: number, to: number) {
  const n = Math.max(2, Math.ceil(Math.abs(to - from) / 6));
  return `M${Array.from({ length: n + 1 }, (_, i) =>
    around(at, r, from + ((to - from) * i) / n)
      .map(px)
      .join(" "),
  ).join("L")}`;
}
