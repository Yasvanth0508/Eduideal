import { way, withDetails, type Exercise } from "../shared/exercises";
import * as picture from "./2d-frames/regions";
import * as models from "./3d-models/stories";
import { details81, detailsMisc8 } from "./detailed-solutions";
import { sheet81, sheetMisc } from "./formula-sheet";
import { patterns81, patternsMisc8 } from "./patterns";

const x = String.raw;
const { PI } = Math;
const STRIPS =
  "Cut the region into thin upright strips. One strip has the area $y\\,dx$. The integral adds them all.";

const book: Exercise[] = [
  {
    id: "8.1",
    title: "Exercise 8.1",
    about: "Area under simple curves",
    sheet: sheet81,
    questions: [
      {
        n: 1,
        ask: x`Find the area of the region bounded by the ellipse $\dfrac{x^2}{16}+\dfrac{y^2}{9} = 1$.`,
        topic: "Ellipse",
        story: picture.ellipse169,
        solid: models.ellipse169,
        ways: [
          way(
            "Integral with strips",
            STRIPS,
            [
              "Read the ellipse",
              x`Compare with $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2} = 1$.
$$a = 4,\qquad b = 3$$
The ellipse is the same on both sides of the $x$-axis and of the $y$-axis. So the whole area is 4 times the first quarter.`,
              0.4,
            ],
            [
              "Find y",
              x`$$\frac{y^2}{9} = 1-\frac{x^2}{16} = \frac{16-x^2}{16}$$
$$y = \frac34\sqrt{16-x^2}$$
In the first quarter $y$ is positive.`,
              1.2,
            ],
            [
              "Write the area",
              x`In the first quarter $x$ goes from 0 to 4.
$$A = 4\int_0^4 y\,dx = 4\cdot\frac34\int_0^4\sqrt{16-x^2}\,dx$$
$$= 3\int_0^4\sqrt{4^2-x^2}\,dx$$`,
              2.2,
            ],
            [
              "Integrate",
              x`Use $\displaystyle\int\sqrt{a^2-x^2}\,dx = \frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}$ with $a = 4$.
$$A = 3\left[\frac{x}{2}\sqrt{16-x^2}+8\sin^{-1}\frac{x}{4}\right]_0^4$$`,
              3.2,
            ],
            [
              "Put the limits",
              x`$$A = 3\left[(0+8\sin^{-1}1)-(0+0)\right]$$
$$= 3\times 8\times\frac{\pi}{2} = 12\pi$$`,
              4,
            ],
          ),
          way(
            "Known result πab",
            "The same integral for any ellipse gives the area $\\pi ab$. Use it to check your answer.",
            [
              "Find a and b",
              x`$$a^2 = 16\ \Rightarrow\ a = 4$$
$$b^2 = 9\ \Rightarrow\ b = 3$$`,
              2,
            ],
            [
              "Use the result",
              x`$$A = \pi ab = \pi\times 4\times 3 = 12\pi$$`,
              4,
            ],
          ),
        ],
        answer: x`Area $= 12\pi$ square units`,
      },
      {
        n: 2,
        ask: x`Find the area of the region bounded by the ellipse $\dfrac{x^2}{4}+\dfrac{y^2}{9} = 1$.`,
        topic: "Ellipse",
        story: picture.ellipse49,
        solid: models.ellipse49,
        ways: [
          way(
            "Integral with strips",
            STRIPS,
            [
              "Read the ellipse",
              x`$$a = 2\ \text{ (along the } x\text{-axis)}$$
$$b = 3\ \text{ (along the } y\text{-axis)}$$
Now the ellipse stands upright. The whole area is again 4 times the first quarter.`,
              0.2,
            ],
            [
              "Find y",
              x`$$\frac{y^2}{9} = 1-\frac{x^2}{4} = \frac{4-x^2}{4}$$
$$y = \frac32\sqrt{4-x^2}$$`,
              0.6,
            ],
            [
              "Write the area",
              x`$$A = 4\int_0^2 y\,dx = 4\cdot\frac32\int_0^2\sqrt{4-x^2}\,dx$$
$$= 6\int_0^2\sqrt{2^2-x^2}\,dx$$`,
              1.1,
            ],
            [
              "Integrate and put the limits",
              x`$$A = 6\left[\frac{x}{2}\sqrt{4-x^2}+2\sin^{-1}\frac{x}{2}\right]_0^2$$
$$= 6\left[0+2\sin^{-1}1\right]$$
$$= 6\times 2\times\frac{\pi}{2} = 6\pi$$`,
              2,
            ],
          ),
          way(
            "Known result πab",
            "The same integral for any ellipse gives the area $\\pi ab$. Use it to check your answer.",
            ["Find a and b", x`$$a = 2,\qquad b = 3$$`, 1],
            [
              "Use the result",
              x`$$A = \pi ab = \pi\times 2\times 3 = 6\pi$$`,
              2,
            ],
          ),
        ],
        answer: x`Area $= 6\pi$ square units`,
      },
      {
        n: 3,
        ask: x`Area lying in the first quadrant and bounded by the circle $x^2+y^2 = 4$ and the lines $x = 0$ and $x = 2$ is`,
        options: [
          x`$\pi$`,
          x`$\dfrac{\pi}{2}$`,
          x`$\dfrac{\pi}{3}$`,
          x`$\dfrac{\pi}{4}$`,
        ],
        topic: "Circle",
        story: picture.quarterCircle,
        ways: [
          way(
            "Integral with strips",
            STRIPS,
            [
              "Find y",
              x`The radius is 2. In the first quadrant $y$ is positive.
$$y = \sqrt{4-x^2}$$`,
              0.5,
            ],
            ["Write the area", x`$$A = \int_0^2\sqrt{4-x^2}\,dx$$`, 1.2],
            [
              "Integrate and put the limits",
              x`$$A = \left[\frac{x}{2}\sqrt{4-x^2}+2\sin^{-1}\frac{x}{2}\right]_0^2$$
$$= 0+2\times\frac{\pi}{2} = \pi$$`,
              2,
            ],
          ),
          way(
            "Quarter of a circle",
            "The region is exactly one quarter of the circle.",
            ["Whole circle", x`$$\pi r^2 = \pi\times 2^2 = 4\pi$$`, 1],
            ["One quarter", x`$$A = \frac{4\pi}{4} = \pi$$`, 2],
          ),
        ],
        answer: x`(A) $\pi$`,
      },
      {
        n: 4,
        ask: x`Area of the region bounded by the curve $y^2 = 4x$, $y$-axis and the line $y = 3$ is`,
        options: ["2", x`$\dfrac94$`, x`$\dfrac93$`, x`$\dfrac92$`],
        topic: "Parabola",
        story: picture.sideways,
        ways: [
          way(
            "Flat strips",
            "The region touches the $y$-axis. So use flat strips: one strip has the length $x$ and the thickness $dy$.",
            [
              "Find x",
              x`$$y^2 = 4x\ \Rightarrow\ x = \frac{y^2}{4}$$
This is the length of a strip.`,
              1,
            ],
            [
              "Write the area",
              x`The strips go from $y = 0$ up to $y = 3$.
$$A = \int_0^3 x\,dy = \int_0^3\frac{y^2}{4}\,dy$$`,
              2,
            ],
            [
              "Integrate and put the limits",
              x`$$A = \frac14\left[\frac{y^3}{3}\right]_0^3 = \frac{1}{12}\left(27-0\right) = \frac94$$`,
              3,
            ],
          ),
          way(
            "Rectangle minus the part below",
            "Take the rectangle around the region. Then take away the area under the curve.",
            [
              "Find the corner",
              x`At $y = 3$: $9 = 4x$, so $x = \dfrac94$.
$$\text{Rectangle} = \frac94\times 3 = \frac{27}{4}$$`,
              3,
            ],
            [
              "Area under the curve",
              x`$$\int_0^{9/4}2\sqrt x\,dx = 2\cdot\frac23\left[x^{\frac32}\right]_0^{9/4}$$
$$= \frac43\times\frac{27}{8} = \frac92$$`,
              3,
            ],
            [
              "Subtract",
              x`$$A = \frac{27}{4}-\frac92 = \frac{27-18}{4} = \frac94$$`,
              3,
            ],
          ),
        ],
        answer: x`(B) $\dfrac94$`,
      },
    ],
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 8",
    sheet: sheetMisc,
    questions: [
      {
        n: 1,
        ask: "Find the area under the given curves and given lines:",
        topic: "Area under a curve",
        parts: [
          {
            label: "(i)",
            ask: x`$y = x^2,\ x = 1,\ x = 2$ and $x$-axis`,
            story: picture.square,
            ways: [
              way(
                "Integral with strips",
                STRIPS,
                [
                  "Look at the region",
                  x`Between $x = 1$ and $x = 2$ the curve lies above the $x$-axis. So
$$A = \int_1^2 y\,dx = \int_1^2 x^2\,dx$$`,
                  1.3,
                ],
                ["Integrate", x`$$A = \left[\frac{x^3}{3}\right]_1^2$$`, 1.6],
                [
                  "Put the limits",
                  x`$$A = \frac{2^3}{3}-\frac{1^3}{3} = \frac83-\frac13 = \frac73$$`,
                  2,
                ],
              ),
            ],
            answer: x`Area $= \dfrac73$ square units`,
          },
          {
            label: "(ii)",
            ask: x`$y = x^4,\ x = 1,\ x = 5$ and $x$-axis`,
            story: picture.fourth,
            ways: [
              way(
                "Integral with strips",
                STRIPS,
                [
                  "Look at the region",
                  x`The curve $y = x^4$ lies above the $x$-axis.
$$A = \int_1^5 x^4\,dx$$`,
                  2,
                ],
                ["Integrate", x`$$A = \left[\frac{x^5}{5}\right]_1^5$$`, 3.5],
                [
                  "Put the limits",
                  x`$$A = \frac{5^5-1^5}{5} = \frac{3125-1}{5}$$
$$= \frac{3124}{5} = 624.8$$`,
                  5,
                ],
              ),
            ],
            answer: x`Area $= 624.8$ square units`,
          },
        ],
      },
      {
        n: 2,
        ask: x`Sketch the graph of $y = |x+3|$ and evaluate $\displaystyle\int_{-6}^{0}|x+3|\,dx$.`,
        topic: "Modulus",
        story: picture.modulus,
        ways: [
          way(
            "Split the integral",
            "The modulus changes its form at $x = -3$. So cut the integral there.",
            [
              "Write without the modulus",
              x`$$|x+3| = -(x+3)\quad\text{for } x < -3$$
$$|x+3| = x+3\quad\text{for } x \ge -3$$
The graph is a V with its corner at $(-3,0)$. It goes through $(-6,3)$ and $(0,3)$.`,
              -5,
            ],
            [
              "Split at x = −3",
              x`$$\int_{-6}^{0}|x+3|\,dx$$
$$= \int_{-6}^{-3}-(x+3)\,dx+\int_{-3}^{0}(x+3)\,dx$$`,
              -3,
            ],
            [
              "First part",
              x`$$-\left[\frac{x^2}{2}+3x\right]_{-6}^{-3}$$
$$= -\left[\left(\frac92-9\right)-(18-18)\right] = \frac92$$`,
              -3,
            ],
            [
              "Second part and sum",
              x`$$\left[\frac{x^2}{2}+3x\right]_{-3}^{0} = 0-\left(\frac92-9\right) = \frac92$$
$$\frac92+\frac92 = 9$$`,
              0,
            ],
          ),
          way(
            "Two triangles",
            "The picture shows two equal right triangles. Their area needs no integral.",
            [
              "Size of one triangle",
              x`The base goes from $-3$ to 0, so it is 3. The height is $|0+3| = 3$.
$$\frac12\times 3\times 3 = \frac92$$`,
              -3,
            ],
            ["Both triangles", x`$$2\times\frac92 = 9$$`, 0],
          ),
        ],
        answer: x`$\displaystyle\int_{-6}^{0}|x+3|\,dx = 9$`,
      },
      {
        n: 3,
        ask: x`Find the area bounded by the curve $y = \sin x$ between $x = 0$ and $x = 2\pi$.`,
        topic: "Sine",
        story: picture.sineWave,
        solid: models.sineWave,
        ways: [
          way(
            "Add both parts",
            "The part below the axis gives a negative integral. An area is never negative, so take its absolute value.",
            [
              "Look at the sign",
              x`- From 0 to $\pi$ the curve is above the $x$-axis.
- From $\pi$ to $2\pi$ it is below the $x$-axis.
$$A = \int_0^{\pi}\sin x\,dx+\left|\int_{\pi}^{2\pi}\sin x\,dx\right|$$`,
              1.2,
            ],
            [
              "First part",
              x`$$\Big[-\cos x\Big]_0^{\pi} = -\cos\pi+\cos 0$$
$$= 1+1 = 2$$`,
              PI,
            ],
            [
              "Second part",
              x`$$\Big[-\cos x\Big]_{\pi}^{2\pi} = -\cos 2\pi+\cos\pi$$
$$= -1-1 = -2$$
$$|-2| = 2$$`,
              5,
            ],
            [
              "Sum",
              x`$$A = 2+2 = 4$$
**Common mistake:** $\displaystyle\int_0^{2\pi}\sin x\,dx = 0$. This is not the area, because the two parts cancel.`,
              2 * PI,
            ],
          ),
          way(
            "Use the symmetry",
            "The part below the axis has the same shape as the part above.",
            ["One hill", x`$$\int_0^{\pi}\sin x\,dx = 2$$`, PI],
            ["Two equal parts", x`$$A = 2\times 2 = 4$$`, 2 * PI],
          ),
        ],
        answer: x`Area $= 4$ square units`,
      },
      {
        n: 4,
        ask: x`Area bounded by the curve $y = x^3$, the $x$-axis and the ordinates $x = -2$ and $x = 1$ is`,
        options: [
          x`$-9$`,
          x`$-\dfrac{15}{4}$`,
          x`$\dfrac{15}{4}$`,
          x`$\dfrac{17}{4}$`,
        ],
        topic: "Cubic",
        story: picture.cubeCurve,
        solid: models.cubeCurve,
        ways: [
          way(
            "Add both parts",
            "The part below the axis gives a negative integral. An area is never negative, so take its absolute value.",
            [
              "Look at the sign",
              x`For $x < 0$ the curve is below the axis, for $x > 0$ it is above.
$$A = \left|\int_{-2}^{0}x^3\,dx\right|+\int_0^1x^3\,dx$$`,
              -1.2,
            ],
            [
              "Part below the axis",
              x`$$\left[\frac{x^4}{4}\right]_{-2}^{0} = 0-\frac{16}{4} = -4$$
$$|-4| = 4$$`,
              0,
            ],
            [
              "Part above the axis",
              x`$$\left[\frac{x^4}{4}\right]_0^1 = \frac14$$`,
              0.8,
            ],
            [
              "Sum",
              x`$$A = 4+\frac14 = \frac{17}{4}$$
Without the absolute value you get $-\dfrac{15}{4}$. That is option (B), the trap in this question.`,
              1,
            ],
          ),
        ],
        answer: x`(D) $\dfrac{17}{4}$`,
      },
      {
        n: 5,
        ask: x`The area bounded by the curve $y = x|x|$, $x$-axis and the ordinates $x = -1$ and $x = 1$ is given by`,
        options: ["0", x`$\dfrac13$`, x`$\dfrac23$`, x`$\dfrac43$`],
        topic: "Modulus",
        story: picture.signedSquare,
        ways: [
          way(
            "Add both parts",
            "First write $x|x|$ without the modulus. Then add the parts below and above the axis.",
            [
              "Write without the modulus",
              x`$$y = x^2\quad\text{if } x > 0$$
$$y = -x^2\quad\text{if } x < 0$$
So the curve is below the axis on the left, and above it on the right.`,
              -0.6,
            ],
            [
              "Write the area",
              x`$$A = \left|\int_{-1}^{0}-x^2\,dx\right|+\int_0^1x^2\,dx$$`,
              0,
            ],
            [
              "Integrate",
              x`$$\left|\left[-\frac{x^3}{3}\right]_{-1}^{0}\right| = \left|0-\frac13\right| = \frac13$$
$$\left[\frac{x^3}{3}\right]_0^1 = \frac13$$`,
              0.6,
            ],
            ["Sum", x`$$A = \frac13+\frac13 = \frac23$$`, 1],
          ),
          way(
            "Use the symmetry",
            "Both parts have the same shape. One is only turned around the origin.",
            ["One part", x`$$\int_0^1x^2\,dx = \frac13$$`, 0],
            ["Two equal parts", x`$$A = 2\times\frac13 = \frac23$$`, 1],
          ),
        ],
        answer: x`(C) $\dfrac23$`,
      },
    ],
  },
];
export const integralsExercises: Exercise[] = [
  { ...withDetails(book[0], details81), patterns: patterns81 },
  { ...withDetails(book[1], detailsMisc8), patterns: patternsMisc8 },
];
