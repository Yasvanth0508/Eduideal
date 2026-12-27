import { sheet } from "../shared/exercises";

const x = String.raw;
const area = [
  [
    "Upright strips",
    x`A = \int_a^b y\,dx = \int_a^b f(x)\,dx`,
    "Region between the curve and the x-axis.",
  ],
  [
    "Flat strips",
    x`A = \int_c^d x\,dy = \int_c^d g(y)\,dy`,
    "Region between the curve and the y-axis.",
  ],
  [
    "Below the x-axis",
    x`A = \left|\int_a^b f(x)\,dx\right|`,
    "An area is never negative.",
  ],
] as const;
const oval = [
  [
    "Ellipse",
    x`\frac{x^2}{a^2}+\frac{y^2}{b^2} = 1,\quad A = \pi ab`,
    "Four equal quarters.",
    "ellipse-area",
  ],
  ["Circle", x`x^2+y^2 = r^2,\quad A = \pi r^2`, "Four equal quarters."],
] as const;

/** Exercise 8.1. */
export const sheet81 = sheet({
  "Area with an integral": area,
  "Circle and ellipse": [
    ...oval,
    [
      "Upper half of the ellipse",
      x`y = \frac{b}{a}\sqrt{a^2-x^2}`,
      "From the equation of the ellipse.",
    ],
    [
      "One quarter",
      x`\frac{A}{4} = \frac{b}{a}\int_0^a\sqrt{a^2-x^2}\,dx`,
      "Questions 1 to 3.",
    ],
  ],
  "Integrals you need": [
    [
      "Square root",
      x`\int\sqrt{a^2-x^2}\,dx = \frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}`,
      "Add C for the general integral.",
    ],
    [
      "Power",
      x`\int x^n\,dx = \frac{x^{n+1}}{n+1}`,
      "n is not −1.",
      "power-area",
    ],
    ["Useful value", x`\sin^{-1}1 = \frac{\pi}{2}`, "In radians."],
  ],
  "Parabola y² = 4ax": [
    [
      "Area to the y-axis",
      x`A = \int_0^k\frac{y^2}{4a}\,dy = \frac{k^3}{12a}`,
      "Question 4: a = 1 and k = 3.",
      "parabola-area",
    ],
  ],
});

/** Miscellaneous exercise of chapter 8. */
export const sheetMisc = sheet({
  "Area with an integral": area,
  "Curve crosses the x-axis": [
    [
      "Crossing at c",
      x`A = \left|\int_a^c f(x)\,dx\right|+\left|\int_c^b f(x)\,dx\right|`,
      "Questions 3, 4 and 5.",
    ],
  ],
  Modulus: [
    [
      "Without the modulus",
      x`|u| = u\ \ (u \ge 0),\quad |u| = -u\ \ (u < 0)`,
      "Questions 2 and 5.",
    ],
    ["Corner of |x + k|", x`x = -k`, "Cut the integral at this point."],
  ],
  "Integrals you need": [
    [
      "Power",
      x`\int_a^b x^n\,dx = \frac{b^{n+1}-a^{n+1}}{n+1}`,
      "Questions 1, 4 and 5.",
      "power-area",
    ],
    ["Sine", x`\int\sin x\,dx = -\cos x`, "Question 3.", "sine-area"],
    ["Useful values", x`\cos 0 = 1,\quad \cos\pi = -1`, "Question 3."],
  ],
});
