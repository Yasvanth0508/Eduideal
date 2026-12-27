import { num, type Story } from "../../shared/frames";

/** Balloon: the volume grows by 84π in each second. */
export const balloon: Story = {
  title: "The balloon",
  control: {
    id: "balloon",
    label: "Blow air into the balloon",
    min: 0,
    max: 6,
    step: 0.05,
    initial: 1.5,
    display: (v) => `t = ${num(v, 1)} s`,
  },
  readouts: (v) => [
    ["Radius r", num(Math.cbrt(63 * v + 27))],
    ["Volume", `${num(36 + 84 * v, 0)}π`],
    ["Air each second", "84π"],
  ],
};
/** Walk on the surface z = y² − x² at the height 4. */
export const level: Story = {
  title: "y² − x² = 4: a path at one height",
  control: {
    id: "level",
    label: "Walk along the path",
    min: -2.4,
    max: 2.4,
    step: 0.02,
    initial: -1,
    display: (v) => `x = ${num(v)}`,
  },
  readouts: (v) => {
    const y = -Math.sqrt(4 + v * v);
    return [
      ["Place", `(${num(v)}, ${num(y)})`],
      ["Slope · y", num(v)],
      ["Height y² − x²", "4"],
    ];
  },
};
