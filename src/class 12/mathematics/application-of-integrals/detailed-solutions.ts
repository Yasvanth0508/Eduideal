import { detail, type Details } from "../shared/exercises";

const x = String.raw;
const { PI } = Math;
const AREA: [string, string] = [
  x`A = \int_a^b y\,dx`,
  "Area under a curve from x = a to x = b. The long S means: add very many thin strips.",
];
const POWER: [string, string] = [
  x`\int x^n\,dx = \frac{x^{n+1}}{n+1}`,
  "Make the power one larger. Then divide by the new power.",
];
const LIMITS: [string, string] = [
  x`\Big[F(x)\Big]_a^b = F(b)-F(a)`,
  "Put the upper number, put the lower number, and subtract.",
];
const ROOT: [string, string] = [
  x`\begin{aligned}&\int\sqrt{a^2-x^2}\,dx\\ &= \frac x2\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac xa\end{aligned}`,
  "A ready formula from the book. We use it for circles and ellipses.",
];
const ELLIPSE: [string, string] = [
  x`\frac{x^2}{a^2}+\frac{y^2}{b^2} = 1`,
  "Equation of an ellipse with its middle at the origin.",
];
const AB: [string, string][] = [
  ["a", "half of the width: from the middle along the $x$-axis"],
  ["b", "half of the height: from the middle along the $y$-axis"],
];
const A: [string, string] = ["A", "the area that we want"];
const STRIP: [string, string] = [
  x`y\,dx`,
  "area of one thin strip: height $y$ times width $dx$",
];
const PLAN =
  "How do you find the area of a shape with a round edge? Cut it into very many thin strips. Each strip is nearly a rectangle. Add all strips. This adding is called **integration**.";

/** Ellipse with the half axes a (along x) and b. */
const ellipse = (a: number, b: number, area: number) => [
  detail(
    [ELLIPSE, AREA, ROOT, LIMITS],
    [...AB, A, STRIP],
    ["The idea", PLAN, 0.1 * a],
    [
      "Read a and b",
      x`Below $x^2$ stands ${a * a}, and below $y^2$ stands ${b * b}. These are squares.
$$a = \sqrt{${a * a}} = ${a}$$
$$b = \sqrt{${b * b}} = ${b}$$`,
      0.2 * a,
    ],
    [
      "One quarter is enough",
      x`The ellipse looks the same left and right, and above and below. So it has four equal quarters. We find the area of **one** quarter and take it 4 times.`,
      0.3 * a,
    ],
    [
      "Find the height of a strip",
      x`We need $y$ alone.
$$\frac{y^2}{${b * b}} = 1-\frac{x^2}{${a * a}} = \frac{${a * a}-x^2}{${a * a}}$$
$$y = \frac{${b}}{${a}}\sqrt{${a * a}-x^2}$$`,
      0.45 * a,
    ],
    [
      "Write the area",
      x`In the first quarter $x$ goes from 0 to ${a}. Do not forget the 4.
$$A = 4\times\frac{${b}}{${a}}\int_0^{${a}}\sqrt{${a * a}-x^2}\,dx$$
$$4\times\frac{${b}}{${a}} = ${(4 * b) / a}$$`,
      0.6 * a,
    ],
    [
      "Use the ready formula",
      x`Here $a = ${a}$, so $\dfrac{a^2}{2} = ${(a * a) / 2}$.
$$\left[\frac x2\sqrt{${a * a}-x^2}+${(a * a) / 2}\sin^{-1}\frac{x}{${a}}\right]_0^{${a}}$$`,
      0.8 * a,
    ],
    [
      "Put the upper number",
      x`At $x = ${a}$ the root is $\sqrt{${a * a}-${a * a}} = 0$. The second part is $\sin^{-1}1$. This asks: which angle has the sine 1? It is $90^\circ$, that is $\dfrac{\pi}{2}$.
$$${(a * a) / 2}\times\frac{\pi}{2} = ${(a * a) / 4}\pi$$`,
      a,
    ],
    [
      "Put the lower number and multiply",
      x`At $x = 0$ both parts are 0. So the integral is $${(a * a) / 4 === 1 ? "" : (a * a) / 4}\pi$.
$$${(4 * b) / a}\times ${(a * a) / 4} = ${area}$$
The whole area is $${area}\pi$ square units.`,
      a,
    ],
  ),
  detail(
    [
      ELLIPSE,
      [
        x`A = \pi ab`,
        "Area of any ellipse. For a circle a and b are equal, and we get πr².",
      ],
    ],
    [...AB, A],
    [
      "The idea",
      "A circle with the radius $r$ has the area $\\pi\\times r\\times r$. An ellipse is a circle that is stretched. So one $r$ becomes $a$ and the other one becomes $b$.",
      0.3 * a,
    ],
    [
      "Read a and b",
      x`$$a = \sqrt{${a * a}} = ${a}$$
$$b = \sqrt{${b * b}} = ${b}$$`,
      0.6 * a,
    ],
    [
      "Multiply",
      x`$$${a}\times ${b} = ${a * b}$$
$$A = ${a * b}\pi$$
It is the same answer. In the exam show the integral, and use this to check it.`,
      a,
    ],
  ),
];

export const details81: Details = {
  "1": ellipse(4, 3, 12),
  "2": ellipse(2, 3, 6),
  "3": [
    detail(
      [
        ["x^2+y^2 = r^2", "Circle with the radius r around the origin."],
        AREA,
        ROOT,
      ],
      [["r", "the radius"], A, STRIP],
      ["The idea", PLAN, 0.2],
      [
        "Read the radius",
        x`$$r = \sqrt4 = 2$$
The first quadrant is the part on the right above the $x$-axis. There $x$ goes from 0 to 2.`,
        0.4,
      ],
      [
        "Find the height of a strip",
        x`$$y^2 = 4-x^2$$
$$y = \sqrt{4-x^2}$$`,
        0.7,
      ],
      ["Write the area", x`$$A = \int_0^2\sqrt{4-x^2}\,dx$$`, 1],
      [
        "Use the ready formula",
        x`With $a = 2$ we have $\dfrac{a^2}{2} = 2$.
$$\left[\frac x2\sqrt{4-x^2}+2\sin^{-1}\frac x2\right]_0^2$$`,
        1.4,
      ],
      [
        "Put the numbers",
        x`At $x = 2$: the root is 0, and $\sin^{-1}1$ is $\dfrac{\pi}{2}$.
$$2\times\frac{\pi}{2} = \pi$$
At $x = 0$ both parts are 0. So the area is $\pi$: option (A).`,
        2,
      ],
    ),
    detail(
      [[x`\pi r^2`, "Area of a whole circle."]],
      [["r", "the radius"], A],
      [
        "Look at the picture",
        "The region is exactly one quarter of the circle, like one piece of a pizza that is cut into four.",
        0.6,
      ],
      [
        "Whole circle",
        x`$$2\times 2 = 4$$
The whole circle has the area $4\pi$.`,
        1.2,
      ],
      [
        "One quarter",
        x`$$\frac44 = 1$$
So the quarter has the area $\pi$: option (A).`,
        2,
      ],
    ),
  ],
  "4": [
    detail(
      [
        [
          x`A = \int_c^d x\,dy`,
          "Area with flat strips. Now the strips lie down.",
        ],
        [
          x`\int y^2\,dy = \frac{y^3}{3}`,
          "Power one larger, divide by the new power.",
        ],
        LIMITS,
      ],
      [
        A,
        [x`x\,dy`, "area of one flat strip: length $x$ times thickness $dy$"],
      ],
      [
        "Which strips?",
        "The region touches the **$y$-axis**. So it is easier to use strips that lie flat. Each one begins at the $y$-axis and ends at the curve.",
        0.5,
      ],
      [
        "Find the length of a strip",
        x`We need $x$ alone.
$$4x = y^2$$
$$x = \frac{y^2}{4}$$`,
        1,
      ],
      [
        "From where to where?",
        x`The curve begins at the origin, $y = 0$. The line on top is $y = 3$.
$$A = \int_0^3\frac{y^2}{4}\,dy$$`,
        1.6,
      ],
      [
        "Integrate",
        x`$\dfrac14$ waits in front. $y^2$ becomes $\dfrac{y^3}{3}$.
$$4\times 3 = 12$$
$$A = \left[\frac{y^3}{12}\right]_0^3$$`,
        2.3,
      ],
      [
        "Put the numbers",
        x`$$3\times 3\times 3 = 27$$
$$\frac{27}{12}-0 = \frac94$$
This is option (B).`,
        3,
      ],
    ),
    detail(
      [
        [
          x`\text{region} = \text{rectangle}-\text{rest}`,
          "Take the whole rectangle and cut the rest away.",
        ],
        POWER,
      ],
      [A, ["x, y", "coordinates of a point of the curve"]],
      [
        "The idea",
        "Draw a rectangle around the region. It contains our region and the part **under** the curve. Take that part away.",
        2,
      ],
      [
        "Find the corner",
        x`Put $y = 3$ into the curve.
$$9 = 4x$$
$$x = \frac94$$`,
        3,
      ],
      ["Area of the rectangle", x`$$\frac94\times 3 = \frac{27}{4}$$`, 3],
      [
        "Area under the curve",
        x`$y = 2\sqrt x$. The root is the power $\dfrac12$. Integrated it is $\dfrac23x^{\frac32}$.
$$2\times\frac23 = \frac43$$
$\sqrt{\dfrac94} = \dfrac32$, and three times itself:
$$\frac32\times\frac32\times\frac32 = \frac{27}{8}$$
$$\frac43\times\frac{27}{8} = \frac92$$`,
        3,
      ],
      [
        "Subtract",
        x`$$\frac{27}{4}-\frac92 = \frac{27}{4}-\frac{18}{4} = \frac94$$
The same answer: option (B).`,
        3,
      ],
    ),
  ],
};

export const detailsMisc8: Details = {
  "1 (i)": [
    detail(
      [AREA, POWER, LIMITS],
      [A, STRIP],
      ["The idea", PLAN, 1.05],
      [
        "Height of a strip",
        x`The curve is $y = x^2$. So a strip at the place $x$ has the height $x^2$. The strips go from $x = 1$ to $x = 2$.
$$A = \int_1^2x^2\,dx$$`,
        1.3,
      ],
      [
        "Integrate",
        x`The power 2 becomes 3. Divide by 3.
$$A = \left[\frac{x^3}{3}\right]_1^2$$`,
        1.6,
      ],
      [
        "Put the numbers",
        x`$$2\times 2\times 2 = 8$$
$$1\times 1\times 1 = 1$$
$$\frac83-\frac13 = \frac73$$
The area is $\dfrac73$ square units, about 2.33.`,
        2,
      ],
    ),
  ],
  "1 (ii)": [
    detail(
      [AREA, POWER, LIMITS],
      [A, STRIP],
      ["The idea", PLAN, 1.4],
      [
        "Height of a strip",
        x`The curve is $y = x^4$. The strips go from $x = 1$ to $x = 5$.
$$A = \int_1^5x^4\,dx$$`,
        2,
      ],
      [
        "Integrate",
        x`The power 4 becomes 5. Divide by 5.
$$A = \left[\frac{x^5}{5}\right]_1^5$$`,
        3.5,
      ],
      ["Power of 5", x`$$5\times 5\times 5\times 5\times 5 = 3125$$`, 4.5],
      [
        "Put the numbers",
        x`$$\frac{3125}{5}-\frac15 = 625-0.2 = 624.8$$
The area is 624.8 square units.`,
        5,
      ],
    ),
  ],
  "2": [
    detail(
      [
        [
          x`|x+3| = x+3\ \text{ if }\ x \ge -3`,
          "Nothing changes, because x + 3 is not negative.",
        ],
        [
          x`|x+3| = -(x+3)\ \text{ if }\ x < -3`,
          "Here x + 3 is negative. The minus makes it positive.",
        ],
        POWER,
        LIMITS,
      ],
      [["|\\ |", "absolute value: the number without its minus sign"]],
      [
        "What does the graph look like?",
        x`Try some numbers.
- $x = -6$: $|-3|$ is 3
- $x = -3$: $|0|$ is 0
- $x = 0$: $|3|$ is 3
It is a **V** with its corner at $-3$.`,
        -5.5,
      ],
      [
        "Cut at the corner",
        x`Left and right of $-3$ the rule is different. So we make two integrals: from $-6$ to $-3$, and from $-3$ to 0.`,
        -4.5,
      ],
      [
        "Integrate x + 3",
        x`$x$ becomes $\dfrac{x^2}{2}$. 3 becomes $3x$.
$$F(x) = \frac{x^2}{2}+3x$$`,
        -4,
      ],
      [
        "Three values of F",
        x`At $-6$:
$$\frac{36}{2}-18 = 0$$
At $-3$:
$$\frac92-9 = -\frac92$$
At 0 the value is 0.`,
        -3,
      ],
      [
        "Left part",
        x`Upper minus lower, with the extra minus of this side.
$$-\left(-\frac92-0\right) = \frac92$$`,
        -3,
      ],
      ["Right part", x`$$0-\left(-\frac92\right) = \frac92$$`, -1],
      ["Add", x`$$\frac92+\frac92 = 9$$`, 0],
    ),
    detail(
      [[x`\frac12\times\text{base}\times\text{height}`, "Area of a triangle."]],
      [A],
      [
        "Look at the picture",
        "Below the V there are two right triangles of the same size. For triangles we need no integral.",
        -5,
      ],
      [
        "One triangle",
        x`The base goes from $-3$ to 0, so it is 3 long. The height at $x = 0$ is 3.
$$\frac12\times 3\times 3 = \frac92$$`,
        -3,
      ],
      ["Two triangles", x`$$2\times\frac92 = 9$$`, 0],
    ),
  ],
  "3": [
    detail(
      [
        AREA,
        [x`\int\sin x\,dx = -\cos x`, "The integral of sine is minus cosine."],
        [
          x`\cos 0 = 1,\quad \cos\pi = -1,\quad \cos 2\pi = 1`,
          "Values of the cosine.",
        ],
      ],
      [A, [x`\pi`, "as an angle: $180^\\circ$"]],
      [
        "Look at the curve",
        x`The sine curve makes one hill **above** the axis, from 0 to $\pi$. Then it makes one valley **below** the axis, from $\pi$ to $2\pi$.`,
        0.6,
      ],
      [
        "Be careful",
        x`Below the axis the integral gives a **minus** number. But an area is never negative. So we calculate both parts alone and take the second one without its minus.`,
        1.6,
      ],
      [
        "First part: the hill",
        x`$$\Big[-\cos x\Big]_0^{\pi} = -\cos\pi+\cos 0$$
$$-(-1)+1 = 2$$`,
        PI,
      ],
      [
        "Second part: the valley",
        x`$$\Big[-\cos x\Big]_{\pi}^{2\pi} = -\cos 2\pi+\cos\pi$$
$$-1-1 = -2$$
Without the minus: 2.`,
        5,
      ],
      [
        "Add",
        x`$$2+2 = 4$$
If you forget the rule and just add, you get $2-2 = 0$. This is not the area!`,
        2 * PI,
      ],
    ),
    detail(
      [[x`\int_0^{\pi}\sin x\,dx = 2`, "Area of one hill of the sine curve."]],
      [A],
      [
        "Look at the picture",
        "The valley has the same shape as the hill. It is only turned upside down.",
        2,
      ],
      [
        "Area of the hill",
        x`$$-\cos\pi+\cos 0$$
$$-(-1)+1 = 2$$`,
        PI,
      ],
      ["Two equal parts", x`$$2\times 2 = 4$$`, 2 * PI],
    ),
  ],
  "4": [
    detail(
      [AREA, POWER, LIMITS],
      [A, ["|\\ |", "the number without its minus sign"]],
      [
        "Look at the curve",
        x`$y = x^3$. For negative $x$ the curve is **below** the axis: $(-2)^3 = -8$. For positive $x$ it is above.`,
        -1.7,
      ],
      [
        "Cut at 0",
        x`So we need two integrals: from $-2$ to 0, and from 0 to 1. The first one will be negative. We take it without its minus.`,
        -1,
      ],
      [
        "Integrate",
        x`The power 3 becomes 4. Divide by 4.
$$F(x) = \frac{x^4}{4}$$`,
        -0.5,
      ],
      [
        "Part below the axis",
        x`$$(-2)\times(-2)\times(-2)\times(-2) = 16$$
$$0-\frac{16}{4} = -4$$
Without the minus: 4.`,
        0,
      ],
      ["Part above the axis", x`$$\frac14-0 = \frac14$$`, 0.8],
      [
        "Add",
        x`$$4+\frac14 = \frac{17}{4}$$
This is option (D). Option (B) is the trap: $-4+\dfrac14 = -\dfrac{15}{4}$. An area is never negative!`,
        1,
      ],
    ),
  ],
  "5": [
    detail(
      [
        [
          x`x|x| = x^2\ \text{ if }\ x > 0`,
          "For positive x the absolute value changes nothing.",
        ],
        [x`x|x| = -x^2\ \text{ if }\ x < 0`, "For negative x one minus stays."],
        POWER,
        LIMITS,
      ],
      [A, ["|x|", "the number $x$ without its minus sign"]],
      [
        "Try some numbers",
        x`$$1\times 1 = 1$$
$$(-1)\times 1 = -1$$
So the curve is below the axis on the left and above it on the right.`,
        -0.8,
      ],
      [
        "Cut at 0",
        x`Left part: $y = -x^2$ from $-1$ to 0. Right part: $y = x^2$ from 0 to 1.`,
        -0.3,
      ],
      [
        "Left part",
        x`$-x^2$ becomes $-\dfrac{x^3}{3}$. At 0 it is 0. At $-1$ it is $\dfrac13$.
$$0-\frac13 = -\frac13$$
Without the minus: $\dfrac13$.`,
        0,
      ],
      [
        "Right part",
        x`$x^2$ becomes $\dfrac{x^3}{3}$.
$$\frac13-0 = \frac13$$`,
        0.7,
      ],
      [
        "Add",
        x`$$\frac13+\frac13 = \frac23$$
This is option (C).`,
        1,
      ],
    ),
    detail(
      [POWER],
      [A],
      [
        "Look at the picture",
        "The left part has the same shape as the right part. It is only turned around the origin. So both areas are equal.",
        -0.5,
      ],
      [
        "Area of the right part",
        x`$$\int_0^1x^2\,dx = \left[\frac{x^3}{3}\right]_0^1$$
$$\frac13-0 = \frac13$$`,
        0.6,
      ],
      ["Two equal parts", x`$$2\times\frac13 = \frac23$$`, 1],
    ),
  ],
};
