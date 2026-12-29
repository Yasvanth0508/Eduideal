import type { Story } from "../../shared/frames";
import { b30, r3c, r6 } from "../2d-frames/roads";
import { slabs18 } from "../2d-frames/slabs";
import { thread, wheel } from "../2d-frames/tracks";

export const roads = { cliff: r6, hole: r3c, ramp: b30 };
export const boxes = { grow: slabs18 };
export const paths = { wheel, thread };
/** Three gears: u = 2x and y = 3u. */
export const gears: Record<string, Story> = {
  chain: {
    title: "Three gears",
    control: {
      id: "turns",
      label: "Turn the first gear (x)",
      min: 0,
      max: 1,
      step: 0.01,
      initial: 0,
      display: (v) => `${v.toFixed(2)} turns`,
    },
    readouts: (v) => [
      ["x", `${v.toFixed(2)} turns`],
      ["u = 2x", `${(2 * v).toFixed(2)} turns`],
      ["y = 3u", `${(6 * v).toFixed(2)} turns`],
    ],
  },
};
