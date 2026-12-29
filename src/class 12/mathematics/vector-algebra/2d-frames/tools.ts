import type { P } from "../../shared/board";
import { num } from "../../shared/frames";

export type V3 = readonly [number, number, number];
export const dot = (a: P, b: P) =>
  a.reduce((sum, n, i) => sum + n * (b[i] ?? 0), 0);
export const len = (a: P) => Math.sqrt(dot(a, a));
export const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const add = (a: P, b: P): P => a.map((n, i) => n + (b[i] ?? 0));
export const times = (a: P, k: number): P => a.map((n) => n * k);
export const minus = (a: P, b: P): P => add(a, times(b, -1));
export const between = (a: P, b: P) =>
  (Math.acos(Math.min(1, Math.max(-1, dot(a, b) / (len(a) * len(b))))) * 180) /
  Math.PI;
export const cap = (v: number) => Math.min(1, Math.max(0, v));
/** Place in the plane from length and angle in degrees. */
export const polar = (r: number, degrees: number): [number, number] => [
  r * Math.cos((degrees * Math.PI) / 180),
  r * Math.sin((degrees * Math.PI) / 180),
];
export const show = (n: number) => num(Math.abs(n) < 0.005 ? 0 : n);
/** "(1, −2, 3)" */
export const place = (p: P) => `(${p.map((n) => show(n)).join(", ")})`;
/** All corners of the box between two points. */
export const corners = (a: P, b: P): P[] =>
  [0, 1, 2, 3, 4, 5, 6, 7].map((n) =>
    [0, 1, 2].map((i) => ((n >> i) & 1 ? (b[i] ?? 0) : (a[i] ?? 0))),
  );
