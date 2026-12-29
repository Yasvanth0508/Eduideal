import type { Pattern } from "../shared/exercises";

const x = String.raw;
const ELLIPSE_AREA = x`A = 4\int_0^a y\,dx`;

export const patterns81: Pattern[] = [
  {
    name: "Area of a whole ellipse",
    spot: [
      "“bounded by the ellipse”",
      "The equation has $x^2$ and $y^2$ with **different** numbers below",
    ],
    rule: ELLIPSE_AREA,
    example: x`$\dfrac{x^2}{16}+\dfrac{y^2}{9} = 1$`,
    steps: [
      ["Read a and b: the roots of the numbers below.", "a = 4,\\ \\ b = 3"],
      ["Find y alone.", x`y = \frac34\sqrt{16-x^2}`],
      ["Write 4 times the first quarter.", x`3\int_0^4\sqrt{16-x^2}\,dx`],
      [
        "Use the formula for the root and put the limits.",
        x`3\times 8\times\frac{\pi}{2} = 12\pi`,
      ],
      ["Check with πab.", x`\pi\times 4\times 3 = 12\pi`],
    ],
    answer: x`$A = 12\pi$ square units`,
    trap: "Do not forget the factor **4**. The integral gives only one quarter.",
    questions: [1, 2],
  },
  {
    name: "Part of a circle",
    spot: [
      "“in the first quadrant”, “circle $x^2+y^2 = 4$”",
      "$x^2$ and $y^2$ with the **same** number",
    ],
    rule: x`y = \sqrt{r^2-x^2}`,
    example: x`$x^2+y^2 = 4$, from $x = 0$ to $x = 2$`,
    steps: [
      ["Read the radius: the root of the number.", "r = 2"],
      ["Find y alone.", x`y = \sqrt{4-x^2}`],
      ["Integrate from 0 to r.", x`\int_0^2\sqrt{4-x^2}\,dx = \pi`],
      ["Check: which part of πr² is it?", x`\frac{4\pi}{4} = \pi`],
    ],
    answer: x`$A = \pi$`,
    trap: "The number on the right is $r^2$, not $r$. For $x^2+y^2 = 4$ the radius is **2**.",
    questions: [3],
  },
  {
    name: "Region at the y-axis",
    spot: [
      "“bounded by the curve, **y-axis** and the line $y = 3$”",
      "The limits are given for $y$",
    ],
    rule: x`A = \int_c^d x\,dy`,
    example: x`$y^2 = 4x$, $y$-axis and $y = 3$`,
    steps: [
      ["Find x alone.", x`x = \frac{y^2}{4}`],
      ["Write the integral with dy.", x`\int_0^3\frac{y^2}{4}\,dy`],
      ["Integrate.", x`\left[\frac{y^3}{12}\right]_0^3`],
      ["Put the limits.", x`\frac{27}{12} = \frac94`],
    ],
    answer: x`$A = \dfrac94$`,
    trap: "With the $y$-axis use $x\\,dy$. If you use $y\\,dx$ here, you get the area on the **wrong side** of the curve.",
    questions: [4],
  },
];

export const patternsMisc8: Pattern[] = [
  {
    name: "Area under a curve above the axis",
    spot: [
      "“area under the given curves and given lines”",
      "The curve is never below the $x$-axis",
    ],
    rule: x`A = \int_a^b y\,dx`,
    example: x`$y = x^2$ from $x = 1$ to $x = 2$`,
    steps: [
      ["Write the integral with both limits.", x`\int_1^2x^2\,dx`],
      [
        "Power one larger, divide by the new power.",
        x`\left[\frac{x^3}{3}\right]_1^2`,
      ],
      ["Upper minus lower.", x`\frac83-\frac13 = \frac73`],
    ],
    answer: x`$A = \dfrac73$ square units`,
    trap: "Subtract the value at the **lower** limit too. It is not always 0.",
    questions: [1],
  },
  {
    name: "Integral with an absolute value",
    spot: [
      "$|x+3|$ or $x|x|$ in the question",
      "The graph has a corner, or two different parts",
    ],
    rule: x`|u| = u\ \text{ if }\ u \ge 0,\quad |u| = -u\ \text{ if }\ u < 0`,
    example: x`$\displaystyle\int_{-6}^{0}|x+3|\,dx$`,
    steps: [
      ["Find the place where the inside is 0.", "x+3 = 0,\\ \\ x = -3"],
      [
        "Cut the integral there.",
        x`\int_{-6}^{-3}-(x+3)\,dx+\int_{-3}^{0}(x+3)\,dx`,
      ],
      ["Calculate both parts.", x`\frac92\ \text{ and }\ \frac92`],
      ["Add.", x`\frac92+\frac92 = 9`],
    ],
    answer: x`$9$`,
    trap: "Do not integrate over the corner in one go. **Cut first.**",
    questions: [2, 5],
  },
  {
    name: "Curve above and below the axis",
    spot: [
      "“area bounded by the curve and the $x$-axis”",
      "The curve crosses the axis between the limits ($\\sin x$, $x^3$, $x|x|$)",
    ],
    rule: x`A = \left|\int_a^c y\,dx\right|+\left|\int_c^b y\,dx\right|`,
    example: x`$y = x^3$ from $x = -2$ to $x = 1$`,
    steps: [
      ["Find where the curve crosses the axis.", "x^3 = 0,\\ \\ x = 0"],
      ["Integrate each part alone.", x`0-\frac{16}{4} = -4`],
      ["Second part.", x`\frac14-0 = \frac14`],
      ["Add without the minus signs.", x`4+\frac14 = \frac{17}{4}`],
    ],
    answer: x`$A = \dfrac{17}{4}$`,
    trap: "One integral over everything lets the parts **cancel**. For $\\sin x$ from 0 to $2\\pi$ it gives 0. That is not the area.",
    questions: [3, 4, 5],
  },
];
