import type { Vec } from "../shared/space";

/** Whole numbers stay whole, others get two digits. */
export const n = (value: number) => {
  const text = String(Number(value.toFixed(2)) || 0);
  return text;
};
/** Number inside a product: negative numbers get brackets. */
export const b = (value: number) => (value < 0 ? `(${n(value)})` : n(value));
/** 2î + 3ĵ − k̂ in TeX. */
export function ijk(v: Vec) {
  let text = "";
  (["\\hat i", "\\hat j", "\\hat k"] as const).forEach((letter, i) => {
    const part = Number(n(v[i]));
    if (!part) return;
    const size = Math.abs(part) === 1 ? "" : n(Math.abs(part));
    const sign = part < 0 ? "-" : text ? "+" : "";
    text += `${sign}${size}${letter}`;
  });
  return text || "\\vec 0";
}
/** r = (a) + λ(b) in TeX. */
export const line = (from: Vec, to: Vec, letter = "\\lambda") =>
  from.some((part) => part)
    ? `\\vec r = (${ijk(from)})+${letter}(${ijk(to)})`
    : `\\vec r = ${letter}${to.filter((part) => part).length > 1 ? `(${ijk(to)})` : ijk(to)}`;
/** The two lines of exercise 11.2, question 10, as the question gives them. */
export const LINES_10: [string, string] = [
  "\\frac{1-x}{3} = \\frac{7y-14}{2p} = \\frac{z-3}{2}",
  "\\frac{7-7x}{3p} = \\frac{y-5}{1} = \\frac{6-z}{5}",
];
/** Largest square inside a whole number: √50 is 5√2. */
export function root(value: number): [out: number, inside: number] {
  for (let k = Math.floor(Math.sqrt(value)); k > 1; k--)
    if (value % (k * k) === 0) return [k, value / (k * k)];
  return [1, value];
}
export const rootTex = (value: number) => {
  const [out, inside] = root(value);
  if (inside === 1) return String(out);
  return `${out === 1 ? "" : out}\\sqrt{${inside}}`;
};
