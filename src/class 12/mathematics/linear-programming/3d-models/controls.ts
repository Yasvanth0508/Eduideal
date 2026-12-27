import type { Story } from "../../shared/frames";
import {
  region1,
  region10,
  region5,
  region7,
  region8,
} from "../2d-frames/regions";

export const roofs = { q1: region1, q5: region5, q7: region7 };

const cuts = (story: Story, rules: number): Story => ({
  ...story,
  control: {
    id: "n",
    label: "Rules that are used",
    min: 0,
    max: rules,
    step: 0.05,
    initial: 0,
    display: (v) => `${Math.floor(v + 0.02)} of ${rules}`,
  },
  readouts: (v) => [
    ["Cuts done", `${Math.floor(v + 0.02)} of ${rules}`],
    ["x ≥ 0 and y ≥ 0", "from the beginning"],
  ],
});
export const sheets = {
  q5: cuts(region5, 2),
  q8: cuts(region8, 3),
  q10: cuts(region10, 2),
};
