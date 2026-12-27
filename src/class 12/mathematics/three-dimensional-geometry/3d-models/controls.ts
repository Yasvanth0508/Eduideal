import { num, type Control, type Story } from "../../shared/frames";
import { add, feet, less, size, type Vec } from "../../shared/space";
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

const slide = (label: string, initial = 1): Control => ({
  id: "v",
  label,
  min: 0,
  max: 1,
  step: 0.01,
  initial,
  display: (v) => `${num(v * 100, 0)} %`,
});
type Change = Pick<Story, "control" | "readouts">;
const opened = (story: Story, rows: [string, string][]): Change => ({
  control: slide("Open the angles"),
  readouts: () => rows.concat(story.readouts(1).slice(3)),
});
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
const moved = (pair: Pair, shortest: string): Change => ({
  control: slide("Move P and Q to the shortest place", 0),
  readouts: (v) => {
    const [p, q] = ends(pair, v);
    return [
      ["Distance PQ now", num(size(less(q, p)))],
      ["Shortest distance", shortest],
    ];
  },
});

export const changes = {
  threeAngles: opened(threeAngles, [
    ["l = cos 90°", "0"],
    ["m = cos 135°", "−0.71"],
    ["n = cos 45°", "0.71"],
  ]),
  equalAngles: opened(equalAngles, [
    ["l = m = n", "± 0.577"],
    ["Angle with each axis", "54.7°"],
  ]),
  fromRatios: {
    control: slide("Walk along the axes"),
    readouts: (): [string, string][] => [
      ["Length at the end", "22"],
      ["l, m, n", "−9/11, 6/11, −2/11"],
    ],
  },
  angle8a: opened(angle8a, [
    ["cos θ = 19/21", "0.905"],
    ["Angle θ", "25.2°"],
  ]),
  gap12: moved(PAIRS.gap12, "3√2/2 = 2.12"),
  gapM4: moved(PAIRS.gapM4, "9"),
};
const change = (story: Story, by: Change): Story => ({ ...story, ...by });
/** The same sliders for the full models. */
export const cosines = {
  threeAngles: change(threeAngles, changes.threeAngles),
  equalAngles: change(equalAngles, changes.equalAngles),
  fromRatios: change(fromRatios, changes.fromRatios),
};
export const running = { run4, run5 };
export const angles = { angle8a: change(angle8a, changes.angle8a), searchP };
export const gaps = {
  gap12: change(gap12, changes.gap12),
  gapM4: change(gapM4, changes.gapM4),
};
