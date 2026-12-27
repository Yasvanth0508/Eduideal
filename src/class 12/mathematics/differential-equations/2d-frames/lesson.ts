import { house } from "./floors";
import { grow } from "./grow";
import { sail } from "./sail";

const x = String.raw;
/* Frames for the learning hub. */
export const order = house({
  title: "Order 2, degree 3",
  equation: "(y″)³ + (y′)⁴ + y = 0",
  lamps: { 0: "y", 1: "(y′)⁴", 2: "(y″)³" },
  order: 2,
  degree: 3,
  kid: 2,
});
export const family = sail({
  title: "y′ = 2x: many paths",
  flow: ["1", "2x"],
  start: [0, 1],
  view: [-2.4, 2.4, -1, 5],
  equation: "y = x^2+C",
  constant: "y-x^2",
  others: [
    [0, 0],
    [0, 2],
    [0, 3],
  ],
});
export const circles = sail({
  title: "y · y′ = −x: circles",
  flow: ["y", "-x"],
  start: [0, 2],
  view: [-3.4, 3.4, -3, 3],
  round: true,
  equation: "x^2+y^2 = C",
  constant: "x^2+y^2",
  others: [
    [0, 1],
    [0, 2.8],
  ],
});
export const money = grow({
  title: "₹1000 at 8 % per year",
  kind: "money",
  f: x`1000e^{\frac{8t}{100}}`,
  letter: "t",
  from: 0,
  to: 12,
  first: 4,
  across: "time t (years)",
  up: "money P",
  unit: " years",
  label: "Let the years pass",
  goal: { at: 12.5 * Math.log(2), value: 2000, name: "double" },
  show: (value) => `₹${Math.round(value)}`,
  note: "More money brings more new money. So the line gets steeper and steeper.",
  kid: 4,
});
export const rays = sail({
  title: "Slope = (y² − x²) / 2xy",
  flow: ["2xy", "y^2-x^2"],
  start: [2, 2],
  view: [-0.8, 6, -2.8, 2.8],
  round: true,
  ray: true,
  equation: "x^2+y^2 = Cx",
  constant: x`\frac{x^2+y^2}{x}`,
  cards: [["v = y/x", x`\frac yx`]],
  others: [
    [1, 1],
    [2.7, 2.7],
  ],
});
export const linear = sail({
  title: "y′ + y = x",
  flow: ["1", "x-y"],
  start: [0, 2],
  view: [-1, 4, -2, 3],
  equation: "y = x-1+Ce^{-x}",
  constant: "(y-x+1)e^x",
  cards: [
    ["slope + P · y", "m+y"],
    ["Q", "x"],
  ],
  same: [0, 1],
  note: "Here P = 1 and Q = x. At every place slope + y gives exactly x.",
  others: [
    [0, 0.6],
    [0, -1.6],
  ],
});
