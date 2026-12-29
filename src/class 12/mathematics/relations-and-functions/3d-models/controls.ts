import { evenGap, fours } from "../2d-frames/arrows";
import {
  halves,
  integerSquare,
  naturalSquare,
  threeToFour,
} from "../2d-frames/houses";
import type { Story } from "../../shared/frames";

/** The balls roll into the trays when the tests are done. */
const sorted = (story: Story, all: string): Story => ({
  ...story,
  control: {
    id: "roll",
    label: "Roll the balls into their trays",
    min: 0,
    max: 1,
    step: 0.02,
    initial: 0,
    display: (v) => `${Math.round(v * 100)} %`,
  },
  readouts: () => [["Classes", all]],
});
export const trays = {
  fours: sorted(fours, "4 classes"),
  even: sorted(evenGap, "2 classes"),
};
export const jars = {
  square: naturalSquare,
  integers: integerSquare,
  halves,
  small: threeToFour,
};
