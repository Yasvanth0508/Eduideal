import { num, type Story } from "../../shared/frames";

const deg = (v: number) => `${num(v, 0)}°`;
/** Three steps and the straight way for the vector i + 2j + 3k. */
export const box: Story = {
  title: "i + 2j + 3k",
  control: {
    id: "box",
    label: "Fly the drone",
    min: 0,
    max: 4,
    step: 0.02,
    initial: 3.6,
    display: (v) =>
      v >= 3 ? "straight way" : ["x-step", "y-step", "z-step"][Math.floor(v)],
  },
  readouts: () => [
    ["Steps", "1, 2, 3"],
    ["Length", "√14 ≈ 3.74"],
    ["Cosines", "1/√14, 2/√14, 3/√14"],
  ],
};
/** Field between a and b. The pole is a × b. */
export const turn: Story = {
  title: "a × b",
  control: {
    id: "turn",
    label: "Turn vector b",
    min: 0,
    max: 180,
    step: 1,
    initial: 60,
    display: deg,
  },
  readouts: (v) => [
    ["Angle", deg(v)],
    ["Area", num(6 * Math.sin((v * Math.PI) / 180))],
    ["Length of a × b", num(6 * Math.sin((v * Math.PI) / 180))],
  ],
};
/** Unit vectors perpendicular to a + b and a − b. */
export const pole: Story = {
  title: "A pole on the plane of a + b and a − b",
  control: {
    id: "pole",
    label: "Length and side of the pole",
    min: -1.6,
    max: 1.6,
    step: 0.02,
    initial: 1,
    display: (v) => num(v),
  },
  readouts: (v) => [
    ["Length", num(Math.abs(v))],
    ["Unit vector?", Math.abs(Math.abs(v) - 1) < 0.03 ? "yes" : "no"],
    ["Angle to both", "90°"],
  ],
};
