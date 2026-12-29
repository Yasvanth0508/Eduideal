import { mirror7, turn1 } from "../2d-frames/boards";
import type { Story } from "../../shared/frames";

/** The towers change places over the diagonal. */
const swap = (story: Story, say: string): Story => ({
  ...story,
  control: {
    id: "swap",
    label: "Move every tower to its mirror place",
    min: 0,
    max: 1,
    step: 0.02,
    initial: 0,
    display: (v) => `${Math.round(v * 100)} %`,
  },
  readouts: () => [["Result", say]],
});
export const towers = {
  turn: swap(turn1.ii, "rows became columns"),
  sym: swap(mirror7.i, "the city looks the same"),
  skew: swap(mirror7.ii, "up and down have changed"),
};
