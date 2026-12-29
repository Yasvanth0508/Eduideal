import { add, feet, less, type Vec } from "../../shared/space";
import {
  angle8a,
  equalAngles,
  fromRatios,
  gap12,
  gapM4,
  run4,
  run5,
  searchP,
  threeAngles,
} from "../2d-frames/lines";

export interface Pair {
  a1: Vec;
  b1: Vec;
  a2: Vec;
  b2: Vec;
}
export const PAIRS: Record<"gap12" | "gapM4", Pair> = {
  gap12: { a1: [1, 2, 1], b1: [1, -1, 1], a2: [2, -1, -1], b2: [2, 1, 2] },
  gapM4: { a1: [6, 2, 2], b1: [1, -2, 2], a2: [-4, 0, -1], b2: [3, -2, -2] },
};
/** P and Q move from the given points to the feet of the shortest way. */
export function ends({ a1, b1, a2, b2 }: Pair, v: number): [Vec, Vec] {
  const [p, q] = feet(a1, b1, a2, b2);
  return [add(a1, less(p, a1), v), add(a2, less(q, a2), v)];
}

/** Each model has the slider and the numbers of its 2D frame. */
export const cosines = { threeAngles, equalAngles, fromRatios };
export const running = { run4, run5 };
export const angles = { angle8a, searchP };
export const gaps = { gap12, gapM4 };
