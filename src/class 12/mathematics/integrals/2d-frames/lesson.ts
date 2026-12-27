import { findRoad } from "../../shared/find-road";
import { tank } from "../../shared/tank";

const x = String.raw;
const PI = Math.PI;
/* Frames for the learning hub. */
export const search = findRoad({
  title: "Which road has the slope 2x?",
  f: "2x",
  F: "x^2",
  x: [-2, 2],
});
export const wave = findRoad({
  title: "The slope is cos x, the road is sin x",
  f: x`\cos x`,
  F: x`\sin x`,
  x: [-PI, 2 * PI],
});
export const sum = findRoad({
  title: "Three parts, one after the other",
  f: "x^2-2x+1",
  F: x`\frac{x^3}{3}-x^2+x`,
  x: [-1, 3],
  panel: {
    kind: "bars",
    rows: [
      ["x²", "x^2"],
      ["−2x", "-2x"],
      ["1", "1"],
    ],
    total: ["f(x)", "x^2-2x+1"],
  },
});
export const gears = findRoad({
  title: "2x cos (x²): the derivative of x² is there",
  f: x`2x\cos(x^2)`,
  F: x`\sin(x^2)`,
  x: [-2.2, 2.2],
  panel: {
    kind: "chain",
    boxes: [
      ["t = x²", "x^2", "2x"],
      ["sin t", x`\sin u`, x`\cos u`],
    ],
  },
});
export const double = findRoad({
  title: "sin² x = ½ − ½ cos 2x",
  f: x`\sin^2x`,
  F: x`\frac x2-\frac{\sin 2x}{4}`,
  x: [-PI, PI],
  panel: {
    kind: "bars",
    rows: [
      ["½", x`\frac12`],
      ["−½ cos 2x", x`-\frac12\cos 2x`],
    ],
    total: ["sin² x", x`\frac12-\frac12\cos 2x`],
  },
});
export const arctan = findRoad({
  title: "1 over (x² + 1)",
  f: x`\frac{1}{x^2+1}`,
  F: x`\tan^{-1}x`,
  x: [-4, 4],
});
export const split = findRoad({
  title: "x over (x + 1)(x + 2)",
  f: x`\frac{x}{(x+1)(x+2)}`,
  F: x`2\log|x+2|-\log|x+1|`,
  x: [-0.6, 6],
  panel: {
    kind: "bars",
    rows: [
      ["−1/(x + 1)", x`-\frac{1}{x+1}`],
      ["2/(x + 2)", x`\frac{2}{x+2}`],
    ],
    total: ["f(x)", x`-\frac{1}{x+1}+\frac{2}{x+2}`],
  },
});
export const parts = findRoad({
  title: "x · sin x: the product rule backwards",
  f: x`x\sin x`,
  F: x`-x\cos x+\sin x`,
  x: [0, 6.6],
  panel: {
    kind: "bars",
    rows: [
      ["(u · V)′", x`-\cos x+x\sin x`],
      ["− u′ · V", x`\cos x`],
    ],
    total: ["f(x)", x`x\sin x`],
  },
});
export const circle = findRoad({
  title: "Half a circle: √(4 − x²)",
  f: x`\sqrt{4-x^2}`,
  F: x`\frac x2\sqrt{4-x^2}+2\sin^{-1}\frac x2`,
  x: [-1.99, 1.99],
});
export const water = tank({
  title: "f(x) = 4 − x²: how much water?",
  f: "4-x^2",
  F: x`4x-\frac{x^3}{3}`,
  from: 0,
  to: 2,
  ends: ["0", "2"],
  total: ["16/3", x`\frac{16}{3}`],
});
export const borders = tank({
  title: "x over (x² + 1): t goes from 1 to 2",
  f: x`\frac{x}{x^2+1}`,
  F: x`\frac12\log(x^2+1)`,
  from: 0,
  to: 1,
  ends: ["0", "1"],
  total: ["½ log 2", x`\frac12\log 2`],
  kid: 2,
});
export const mirror = tank({
  title: "Blue and orange share a rectangle",
  f: x`\sin^2x`,
  F: x`\frac x2-\frac{\sin 2x}{4}`,
  from: 0,
  to: PI / 2,
  ends: ["0", "π/2"],
  total: ["π/4", x`\frac{\pi}{4}`],
  mirror: { f: x`\cos^2x`, own: "sin² x", name: "cos² x", sum: "1" },
  kid: 3,
  note: "Together they always reach the height 1. So each part gets half of the rectangle.",
});
