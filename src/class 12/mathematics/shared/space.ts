export type Vec = [x: number, y: number, z: number];

export const add = (a: Vec, b: Vec, t = 1): Vec => [
  a[0] + t * b[0],
  a[1] + t * b[1],
  a[2] + t * b[2],
];
export const less = (a: Vec, b: Vec) => add(a, b, -1);
export const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const size = (a: Vec) => Math.sqrt(dot(a, a));
export const unit = (a: Vec): Vec => {
  const l = size(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
/** Angle between two directions in degrees. */
export const angle = (a: Vec, b: Vec) =>
  (Math.acos(Math.min(1, Math.max(-1, dot(a, b) / (size(a) * size(b) || 1)))) *
    180) /
  Math.PI;
/** Ends of the shortest way between two lines. */
export function feet(p: Vec, b: Vec, q: Vec, c: Vec): [Vec, Vec] {
  const w = less(p, q);
  const [bb, bc, cc] = [dot(b, b), dot(b, c), dot(c, c)];
  const below = bb * cc - bc * bc;
  const s = (bc * dot(c, w) - cc * dot(b, w)) / below;
  const t = (bb * dot(c, w) - bc * dot(b, w)) / below;
  return [add(p, b, s), add(q, c, t)];
}

/* ---------- Camera ---------- */

/** Camera that looks from `eye`. The z-axis points upwards if it can. */
export function camera(eye: Vec, up: Vec = [0, 0, 1]): [Vec, Vec, Vec] {
  const d = unit(eye);
  const flat = add(up, d, -dot(up, d));
  const u = size(flat) > 0.05 ? unit(flat) : unit(add([0, 1, 0], d, -d[1]));
  return [cross(u, d), u, d];
}
