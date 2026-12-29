import { sheet } from "../shared/exercises";

const x = String.raw;
const cosines = [
  [
    "Direction cosines",
    x`l = \cos\alpha,\quad m = \cos\beta,\quad n = \cos\gamma`,
    "Angles with the x-, y- and z-axis.",
  ],
  [
    "Always true",
    x`l^2+m^2+n^2 = 1`,
    "Use it to check your answer.",
    "third-cosine",
  ],
] as const;
const ratios = [
  [
    "From ratios to cosines",
    x`l = \frac{a}{\sqrt{a^2+b^2+c^2}}`,
    "The same for m with b and for n with c.",
    "direction-cosine",
  ],
  [
    "Line through two points",
    x`x_2-x_1,\ \ y_2-y_1,\ \ z_2-z_1`,
    "These are direction ratios of the line PQ.",
  ],
  [
    "Distance of two points",
    x`PQ = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}`,
    "Length of the vector PQ.",
  ],
] as const;
const pairs = [
  [
    "Perpendicular",
    x`a_1a_2+b_1b_2+c_1c_2 = 0`,
    "The angle is 90°.",
    "angle-of-lines",
  ],
  [
    "Parallel",
    x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
    "The ratios are proportional.",
  ],
] as const;
const line = [
  [
    "Vector form",
    x`\vec r = \vec a+\lambda\vec b`,
    "Point a and direction b.",
    "point-on-line",
  ],
  [
    "Cartesian form",
    x`\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}`,
    "Point above, direction ratios below.",
  ],
] as const;
const gap = [
  [
    "Vector form",
    x`d = \left|\frac{(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)}{|\vec b_1\times\vec b_2|}\right|`,
    "Shortest distance of two skew lines.",
  ],
  [
    "Cross product",
    x`\vec b_1\times\vec b_2 = \begin{vmatrix}\hat i & \hat j & \hat k\\ a_1 & b_1 & c_1\\ a_2 & b_2 & c_2\end{vmatrix}`,
    "At right angles to both directions.",
  ],
] as const;
const angles = [
  [
    "Two directions",
    x`\cos\theta = \left|\frac{\vec b_1\cdot\vec b_2}{|\vec b_1|\,|\vec b_2|}\right|`,
    "θ is the acute angle.",
    "angle-of-lines",
  ],
  [
    "Dot product",
    x`\vec b_1\cdot\vec b_2 = a_1a_2+b_1b_2+c_1c_2`,
    "Multiply in pairs and add.",
  ],
] as const;

/** Exercise 11.1. */
export const sheet111 = sheet({
  "Direction cosines": cosines,
  "Direction ratios": ratios,
  "Points on one line": [
    [
      "A, B, C are collinear",
      x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
      "Compare the ratios of AB and BC.",
    ],
  ],
  "Useful values": [
    [
      "Cosines",
      x`\cos 90^\circ = 0,\quad \cos 45^\circ = \frac{1}{\sqrt2}`,
      "Question 1.",
    ],
    ["Second quadrant", x`\cos 135^\circ = -\frac{1}{\sqrt2}`, "Question 1."],
  ],
});

/** Exercise 11.2. */
export const sheet112 = sheet({
  "Equation of a line": [
    ...line,
    [
      "Through two points",
      x`\vec r = \vec a+\lambda(\vec b-\vec a)`,
      "a and b are the two points.",
    ],
  ],
  "Right angle and parallel": pairs,
  "Angle of two lines": angles,
  "Shortest distance": gap,
  "Direction ratios": [ratios[0], ratios[1]],
});

/** Miscellaneous exercise of chapter 11. */
export const sheetMisc = sheet({
  "Equation of a line": line,
  "Angle of two lines": [...angles, pairs[0]],
  "Shortest distance": gap,
  "Special directions": [
    [
      "Axes",
      x`x:\ 1,0,0\quad y:\ 0,1,0\quad z:\ 0,0,1`,
      "Direction ratios of the axes.",
    ],
    [
      "At right angles to both",
      x`\vec b = \vec b_1\times\vec b_2`,
      "Question 5.",
    ],
  ],
});
