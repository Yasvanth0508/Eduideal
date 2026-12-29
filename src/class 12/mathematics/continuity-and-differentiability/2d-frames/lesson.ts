import { hill } from "../../shared/hill";
import { track } from "../../shared/track";

const x = String.raw;
/* Frames for the learning hub. */
export const chain = hill({
  title: "sin (x² + 5): two gears",
  y: x`\sin(x^2+5)`,
  dy: x`2x\cos(x^2+5)`,
  x: [-2.2, 2.2],
  panel: {
    kind: "chain",
    boxes: [
      ["x² + 5", "x^2+5", "2x"],
      ["sin u", x`\sin u`, x`\cos u`],
    ],
  },
});
export const product = hill({
  title: "x · sin x: two parts",
  y: x`x\sin x`,
  dy: x`\sin x+x\cos x`,
  x: [-1, 7],
  panel: {
    kind: "bars",
    rows: [
      ["u′ · v = sin x", x`\sin x`],
      ["u · v′ = x cos x", x`x\cos x`],
    ],
    total: ["slope", x`\sin x+x\cos x`],
  },
});
export const corner = hill({
  title: "|x|: a road with a corner",
  y: "|x|",
  dy: x`\frac{x}{|x|}`,
  x: [-3, 3],
  corners: [{ x: 0, left: -1, right: 1 }],
  loose: true,
});
export const sine = hill({
  title: "sin x: the slope is cos x",
  y: x`\sin x`,
  dy: x`\cos x`,
  x: [-1.6, 6.4],
  panel: {
    kind: "bars",
    rows: [
      ["height sin x", x`\sin x`],
      ["slope cos x", x`\cos x`],
    ],
  },
});
export const power = hill({
  title: "xˣ: x is below and above",
  y: "x^x",
  dy: x`x^x(1+\log x)`,
  x: [0.05, 2],
  panel: {
    kind: "bars",
    rows: [
      ["from the base", "x^x"],
      ["from the exponent", x`x^x\log x`],
    ],
    total: ["slope", x`x^x(1+\log x)`],
  },
});
export const bend = hill({
  title: "Bowl or hat?",
  y: "x^3-3x",
  dy: "3x^2-3",
  ddy: "6x",
  x: [-2.1, 2.1],
});
export const circle = track({
  title: "x² + y² = 25",
  kind: "circle",
  path: (t) => [5 * Math.cos(t), 5 * Math.sin(t)],
  slope: x`-\frac xy`,
  rest: { a: 0, b: 0 },
  t: [0.1, 3.04],
  view: { x: [-9, 9], y: [-1.6, 8.4] },
  tall: { x: [-6.4, 6.4], y: [-4, 9] },
  equation: ["x² + y²", "x^2+y^2", 25],
  end: "The slope is −x/y at every place of the circle.",
});
