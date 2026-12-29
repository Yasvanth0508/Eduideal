import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
} from "../shared/exercises";
import type { Spot } from "../shared/people";
import * as land from "./2d-frames/land";
import type { Pair } from "./ways";

const x = String.raw;
const AREA: Pair = [
  x`\Delta = \frac12\begin{vmatrix}x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1\end{vmatrix}`,
  "Area of a triangle with three corners. Take the value without a minus sign.",
];
const AREA2: Pair = [
  x`\Delta = \frac12\left[x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right]`,
  "The same formula, already expanded.",
];
const LINE: Pair = [
  x`\begin{vmatrix}x & y & 1\\ x_1 & y_1 & 1\\ x_2 & y_2 & 1\end{vmatrix} = 0`,
  "Three points are on one line if their triangle has the area 0.",
];
const POINTS: Pair[] = [
  [
    x`(x_1, y_1),\ (x_2, y_2),\ (x_3, y_3)`,
    "the three corners of the triangle",
  ],
  [x`\Delta`, "area of the triangle"],
];
const rows = (points: Spot[]) =>
  x`\begin{vmatrix}${points.map(([a, b]) => `${a} & ${b} & 1`).join(x`\\ `)}\end{vmatrix}`;
const factor = (n: number) => (n < 0 ? `(${n})` : String(n));
/** "2(1 − 8) + 1(8 − 7) + 10(7 − 1)" */
function areaWay(points: Spot[], end: number): Way {
  const [[a, b], [c, d], [e, f]] = points;
  const parts = [a * (d - f), c * (f - b), e * (b - d)];
  const work = x`${factor(a)}\left(${d}-${factor(f)}\right)+${factor(c)}\left(${f}-${factor(b)}\right)+${factor(e)}\left(${b}-${factor(d)}\right)`;
  const inner = x`${a}\left(${d - f}\right)+${factor(c)}\left(${f - b}\right)+${factor(e)}\left(${b - d}\right)`;
  const sum = parts.reduce((p, q) => p + q, 0);
  const chain = parts
    .map((p, i) => (i && p >= 0 ? `+${p}` : String(p)))
    .join("");
  const half =
    Math.abs(sum) % 2
      ? x`\frac{${Math.abs(sum)}}{2}`
      : String(Math.abs(sum) / 2);
  const minus: Line[] =
    sum < 0
      ? [
          [
            "No negative area",
            `The determinant is negative, because we went around the field the other way. An area is positive. So we take $${Math.abs(sum)}$.`,
            end,
          ],
        ]
      : [];
  return solve(
    "Determinant",
    "Write the corners into the determinant, with 1 in the last column.",
    [
      ["Write the determinant", `$$\\Delta = \\frac12${rows(points)}$$`, 1],
      ["Expand", `$$${work}$$\n$$= ${chain} = ${sum}$$`, 1],
      [
        "Take half",
        x`$$\Delta = \frac12\times ${Math.abs(sum)} = ${half}$$`,
        end,
      ],
    ],
    detail(
      [AREA, AREA2],
      POINTS,
      [
        "Write the corners",
        `One corner in each row, and the last column is 1.\n$$\\Delta = \\frac12${rows(points)}$$`,
        1,
      ],
      [
        "Differences of y",
        `$$y_2-y_3 = ${d}-${factor(f)} = ${d - f}$$\n$$y_3-y_1 = ${f}-${factor(b)} = ${f - b}$$\n$$y_1-y_2 = ${b}-${factor(d)} = ${b - d}$$`,
        1,
      ],
      ["Multiply with x and add", `$$${inner}$$\n$$= ${chain} = ${sum}$$`, 1],
      ...minus,
      [
        "Take half",
        x`$$\Delta = \frac12\times ${Math.abs(sum)} = ${half}$$
So the area is $${half}$ square units.`,
        end,
      ],
    ),
  );
}
const boxWay = (
  [wide, high, box]: number[],
  cuts: [name: string, work: string][],
  gone: string,
  area: string,
  end: number,
): Way =>
  solve(
    "Box minus corners",
    "Put a box around the triangle and cut away what is too much.",
    [
      ["Box", x`$$${wide}\times ${high} = ${box}$$`, 2],
      ["Cut away", cuts.map(([, work]) => `$$${work}$$`).join("\n"), end - 0.1],
      ["What is left", `$$${box}-${gone} = ${area}$$`, end],
    ],
    detail(
      [
        [
          x`\text{box} = \text{width}\times\text{height}`,
          "Area of a rectangle.",
        ],
        [
          x`\text{corner} = \frac12\times\text{base}\times\text{height}`,
          "Area of a right triangle.",
        ],
      ],
      [
        [x`\text{width}`, "largest $x$ minus smallest $x$"],
        [x`\text{height}`, "largest $y$ minus smallest $y$"],
      ],
      [
        "Draw the box",
        x`The box touches the field at its corners. Its area is
$$${wide}\times ${high} = ${box}$$`,
        2,
      ],
      ...cuts.map(([name, work], i): Line => [
        `Cut away: ${name}`,
        `$$${work}$$`,
        i + 3,
      ]),
      [
        "Take it away",
        `$$${box}-${gone} = ${area}$$\nThis is the same area as with the determinant.`,
        end,
      ],
    ),
  );

const movingWay = ({
  matrix,
  given,
  short,
  long,
  picks,
}: {
  matrix: string;
  given: string;
  short: string;
  long: Line[];
  picks: [number, number];
}): Way =>
  solve(
    "Determinant = ± 2 × area",
    "The area is known. The determinant may be positive **or** negative.",
    [
      ["Write the area", x`$$\frac12${matrix} = \pm ${given}$$`, picks[0]],
      ["Solve both cases", short, picks[1]],
    ],
    detail(
      [
        AREA2,
        [
          x`\frac12\cdot\text{determinant} = \pm\text{area}`,
          "The area is positive, but the determinant can have both signs.",
        ],
      ],
      [...POINTS, ["k", "the number that we look for"]],
      ...long,
    ),
  );

export const questions42: Question[] = [
  {
    n: 1,
    ask: "Find the area of the triangle with vertices at the points given in each of the following.",
    topic: "Fields with three posts",
    parts: [
      {
        label: "(i)",
        ask: "$(1, 0),\\ (6, 0),\\ (4, 3)$",
        story: land.field1i,
        ways: [
          areaWay(
            [
              [1, 0],
              [6, 0],
              [4, 3],
            ],
            4,
          ),
          boxWay(
            [5, 3, 15],
            [
              ["left corner", x`\frac12\times 3\times 3 = 4.5`],
              ["right corner", x`\frac12\times 2\times 3 = 3`],
            ],
            "4.5-3",
            "7.5",
            4,
          ),
        ],
        answer: x`$\dfrac{15}{2}$ square units`,
      },
      {
        label: "(ii)",
        ask: "$(2, 7),\\ (1, 1),\\ (10, 8)$",
        story: land.field1ii,
        ways: [
          areaWay(
            [
              [2, 7],
              [1, 1],
              [10, 8],
            ],
            6,
          ),
          boxWay(
            [9, 7, 63],
            [
              ["large triangle below", x`\frac12\times 9\times 7 = 31.5`],
              ["thin triangle on the left", x`\frac12\times 1\times 6 = 3`],
              ["thin triangle on top", x`\frac12\times 8\times 1 = 4`],
              ["small square", x`1\times 1 = 1`],
            ],
            "31.5-3-4-1",
            "23.5",
            6,
          ),
        ],
        answer: x`$\dfrac{47}{2}$ square units`,
      },
      {
        label: "(iii)",
        ask: "$(-2, -3),\\ (3, 2),\\ (-1, -8)$",
        story: land.field1iii,
        ways: [
          areaWay(
            [
              [-2, -3],
              [3, 2],
              [-1, -8],
            ],
            5,
          ),
          boxWay(
            [5, 10, 50],
            [
              ["upper corner", x`\frac12\times 5\times 5 = 12.5`],
              ["right corner", x`\frac12\times 4\times 10 = 20`],
              ["thin corner on the left", x`\frac12\times 1\times 5 = 2.5`],
            ],
            "12.5-20-2.5",
            "15",
            5,
          ),
        ],
        answer: "$15$ square units",
      },
    ],
  },
  {
    n: 2,
    ask: "Show that the points $A(a, b+c)$, $B(b, c+a)$ and $C(c, a+b)$ are collinear.",
    topic: "Three children on one straight path",
    story: land.path2,
    ways: [
      solve(
        "Area is zero",
        "Three points are on one line if the determinant is 0.",
        [
          [
            "Write the determinant",
            x`$$\begin{vmatrix}a & b+c & 1\\ b & c+a & 1\\ c & a+b & 1\end{vmatrix}$$`,
            5,
          ],
          [
            "Expand",
            x`$$a(c-b)+b(a-c)+c(b-a)$$
$$= ac-ab+ab-bc+bc-ac = 0$$`,
            3,
          ],
          [
            "Result",
            "The area is 0. So A, B and C are collinear. (Shown)",
            1.5,
          ],
        ],
        detail(
          [AREA2, LINE],
          [
            [x`a,\ b,\ c`, "any three numbers"],
            [x`\text{collinear}`, "on one straight line"],
          ],
          [
            "Differences of y",
            x`$$y_2-y_3 = (c+a)-(a+b) = c-b$$
$$y_3-y_1 = (a+b)-(b+c) = a-c$$
$$y_1-y_2 = (b+c)-(c+a) = b-a$$`,
            5,
          ],
          ["Multiply with x", x`$$a(c-b)+b(a-c)+c(b-a)$$`, 4],
          ["Open the brackets", x`$$= ac-ab+ab-bc+bc-ac$$`, 3],
          [
            "Cancel",
            x`Every product comes two times, once with plus and once with minus.
$$= 0$$`,
            2,
          ],
          [
            "Result",
            "The triangle has no area. So the three points are on one line.",
            1.5,
          ],
        ),
      ),
      solve(
        "Add x and y",
        "Look for a rule that all three points follow.",
        [
          [
            "Add the coordinates",
            x`$$\text{Point A: } a+(b+c)$$
$$\text{Point B: } b+(c+a)$$
$$\text{Point C: } c+(a+b)$$`,
            5,
          ],
          [
            "One line",
            x`The sum is always $a+b+c$. So all three points are on the line $x+y = a+b+c$. (Shown)`,
            1.5,
          ],
        ],
        detail(
          [
            [
              "x+y = s",
              "All points with the same sum are on one straight line.",
            ],
          ],
          [["s", "the sum $a+b+c$"]],
          ["Point A", x`$$x+y = a+(b+c) = a+b+c$$`, 5],
          [
            "Points B and C",
            x`$$b+(c+a) = a+b+c$$
$$c+(a+b) = a+b+c$$`,
            3,
          ],
          [
            "One line",
            x`All points fit to the equation $x+y = a+b+c$. This is a straight line. So the points are collinear.`,
            1.5,
          ],
        ),
      ),
    ],
    answer: "The area is $0$, so the points are collinear.",
  },
  {
    n: 3,
    ask: "Find the values of $k$ if the area of the triangle is 4 sq. units and the vertices are",
    topic: "Where must the child stand?",
    parts: [
      {
        label: "(i)",
        ask: "$(k, 0),\\ (4, 0),\\ (0, 2)$",
        story: land.field3i,
        ways: [
          movingWay({
            matrix: x`\begin{vmatrix}k & 0 & 1\\ 4 & 0 & 1\\ 0 & 2 & 1\end{vmatrix}`,
            given: "4",
            short: x`$$-2k+8 = \pm 8$$
$$-2k+8 = 8\ \Rightarrow\ k = 0$$
$$-2k+8 = -8\ \Rightarrow\ k = 8$$`,
            picks: [2, 8],
            long: [
              [
                "Put in the points",
                x`$$k(0-2)+4(2-0)+0(0-0)$$
$$= -2k+8$$`,
                2,
              ],
              [
                "Use the area",
                x`Half of it is $\pm 4$. So it is $\pm 8$.
$$-2k+8 = \pm 8$$`,
                2,
              ],
              [
                "First case: plus",
                x`$$-2k+8 = 8$$
$$-2k = 0,\quad k = 0$$`,
                0,
              ],
              [
                "Second case: minus",
                x`$$-2k+8 = -8$$
$$-2k = -16,\quad k = 8$$`,
                8,
              ],
              [
                "Look at the picture",
                "Both flags are 4 steps away from the post $(4, 0)$: one on the left, one on the right.",
                8,
              ],
            ],
          }),
          solve(
            "Base and height",
            "Two corners are on the x-axis. So the base lies on the axis.",
            [
              [
                "Height",
                x`The third corner $(0, 2)$ is 2 above the axis. So the height is 2.
$$\frac12\times\text{base}\times 2 = 4\ \Rightarrow\ \text{base} = 4$$`,
                2,
              ],
              [
                "Go 4 steps from (4, 0)",
                x`$$k = 4-4 = 0$$
$$k = 4+4 = 8$$`,
                8,
              ],
            ],
            detail(
              [
                [
                  x`\Delta = \frac12\times\text{base}\times\text{height}`,
                  "Area of a triangle.",
                ],
              ],
              [
                [x`\text{base}`, "distance between $(k, 0)$ and $(4, 0)$"],
                [x`\text{height}`, "distance of $(0, 2)$ from the x-axis"],
              ],
              [
                "Find the height",
                "The corner $(0, 2)$ is 2 units above the x-axis. The height is 2.",
                2,
              ],
              [
                "Find the base",
                x`$$\frac12\times\text{base}\times 2 = 4$$
So the base must be 4.`,
                2,
              ],
              [
                "Walk from the post",
                x`The child must be 4 units away from $(4, 0)$. To the left: $k = 4-4 = 0$. To the right: $k = 4+4 = 8$.`,
                8,
              ],
            ),
          ),
        ],
        answer: "$k = 0$ or $k = 8$",
      },
      {
        label: "(ii)",
        ask: "$(-2, 0),\\ (0, 4),\\ (0, k)$",
        story: land.field3ii,
        ways: [
          movingWay({
            matrix: x`\begin{vmatrix}-2 & 0 & 1\\ 0 & 4 & 1\\ 0 & k & 1\end{vmatrix}`,
            given: "4",
            short: x`$$-2(4-k) = \pm 8$$
$$4-k = -4\ \Rightarrow\ k = 8$$
$$4-k = 4\ \Rightarrow\ k = 0$$`,
            picks: [2, 8],
            long: [
              [
                "Put in the points",
                x`$$-2(4-k)+0(k-0)+0(0-4)$$
$$= -2(4-k)$$`,
                2,
              ],
              [
                "Use the area",
                x`$$-2(4-k) = \pm 8$$
Divide by $-2$:
$$4-k = \mp 4$$`,
                2,
              ],
              ["First case", x`$$4-k = -4,\quad k = 8$$`, 8],
              ["Second case", x`$$4-k = 4,\quad k = 0$$`, 0],
              [
                "Look at the picture",
                "Both flags are 4 steps away from the post $(0, 4)$: one above, one below.",
                0,
              ],
            ],
          }),
        ],
        answer: "$k = 0$ or $k = 8$",
      },
    ],
  },
  {
    n: 4,
    ask: "Find the equation of the line, using determinants.",
    topic: "A drone in one line with two posts",
    parts: [
      {
        label: "(i)",
        ask: "Line joining $(1, 2)$ and $(3, 6)$",
        story: land.line4i,
        ways: [
          lineWay(
            [1, 2],
            [3, 6],
            x`x(2-6)+1(6-y)+3(y-2)`,
            "-4x+2y",
            x`2y = 4x\ \Rightarrow\ y = 2x`,
            "Divide by 2: $y = 2x$.",
            x`$(1, 2)$: $2 = 2\times 1$ fits. $(3, 6)$: $6 = 2\times 3$ fits.`,
            [4, 10],
          ),
        ],
        answer: "$y = 2x$",
      },
      {
        label: "(ii)",
        ask: "Line joining $(3, 1)$ and $(9, 3)$",
        story: land.line4ii,
        ways: [
          lineWay(
            [3, 1],
            [9, 3],
            x`x(1-3)+3(3-y)+9(y-1)`,
            "-2x+6y",
            x`-2x+6y = 0\ \Rightarrow\ x-3y = 0`,
            "Divide by $-2$: $x-3y = 0$.",
            x`$(3, 1)$: $3-3\times 1 = 0$ fits. $(9, 3)$: $9-3\times 3 = 0$ fits.`,
            [4.5, 2],
          ),
        ],
        answer: "$x-3y = 0$",
      },
    ],
  },
  {
    n: 5,
    ask: "If the area of a triangle is 35 sq. units with vertices $(2, -6)$, $(5, 4)$ and $(k, 4)$, then $k$ is",
    options: ["(A) $12$", "(B) $-2$", "(C) $-12, -2$", "(D) $12, -2$"],
    topic: "Two places with the area 35",
    story: land.field5,
    ways: [
      movingWay({
        matrix: x`\begin{vmatrix}2 & -6 & 1\\ 5 & 4 & 1\\ k & 4 & 1\end{vmatrix}`,
        given: "35",
        short: x`$$50-10k = \pm 70$$
$$50-10k = 70\ \Rightarrow\ k = -2$$
$$50-10k = -70\ \Rightarrow\ k = 12$$
Answer **(D)**.`,
        picks: [3, 12],
        long: [
          [
            "Put in the points",
            x`$$2(4-4)+5(4-(-6))+k(-6-4)$$
$$= 0+50-10k$$`,
            3,
          ],
          [
            "Use the area",
            x`Half of it is $\pm 35$. So it is $\pm 70$.
$$50-10k = \pm 70$$`,
            3,
          ],
          [
            "First case: plus",
            x`$$50-10k = 70$$
$$-10k = 20,\quad k = -2$$`,
            -2,
          ],
          [
            "Second case: minus",
            x`$$50-10k = -70$$
$$-10k = -120,\quad k = 12$$`,
            12,
          ],
          ["Choose", "Both numbers are right. Answer **(D)**.", 12],
        ],
      }),
      solve(
        "Base and height",
        "Two corners have the same height y = 4. So the base is horizontal.",
        [
          [
            "Height",
            x`$$4-(-6) = 10$$
$$\frac12\times\text{base}\times 10 = 35\ \Rightarrow\ \text{base} = 7$$`,
            3,
          ],
          [
            "Go 7 steps from (5, 4)",
            x`$$k = 5-7 = -2$$
$$k = 5+7 = 12$$
Answer **(D)**.`,
            12,
          ],
        ],
        detail(
          [
            [
              x`\Delta = \frac12\times\text{base}\times\text{height}`,
              "Area of a triangle.",
            ],
          ],
          [
            [x`\text{base}`, "distance between $(5, 4)$ and $(k, 4)$"],
            [x`\text{height}`, "distance of $(2, -6)$ from the line $y = 4$"],
          ],
          [
            "Find the height",
            x`From $y = -6$ up to $y = 4$:
$$4-(-6) = 10$$`,
            3,
          ],
          [
            "Find the base",
            x`$$\frac12\times\text{base}\times 10 = 35$$
$$\text{base} = 7$$`,
            3,
          ],
          [
            "Walk from the post",
            x`7 steps to the left: $k = 5-7 = -2$. And 7 steps to the right: $k = 5+7 = 12$. Answer **(D)**.`,
            12,
          ],
        ),
      ),
    ],
    answer: "(D) $12, -2$",
  },
];

function lineWay(
  [a, b]: Spot,
  [c, d]: Spot,
  expanded: string,
  simple: string,
  short: string,
  close: string,
  test: string,
  [from, hit]: [number, number],
): Way {
  return solve(
    "Area of ABP is zero",
    "Take any point $P(x, y)$ on the line. Then A, B and P have the area 0.",
    [
      [
        "Write the condition",
        x`$$\begin{vmatrix}x & y & 1\\ ${a} & ${b} & 1\\ ${c} & ${d} & 1\end{vmatrix} = 0$$`,
        from,
      ],
      ["Expand", `$$${expanded} = 0$$\n$$${simple} = 0$$`, hit],
      ["Simplify", `$$${short}$$`, hit],
    ],
    detail(
      [LINE, AREA2],
      [
        ["P(x, y)", "any point on the line"],
        [x`A,\ B`, "the two given points"],
      ],
      [
        "The idea",
        "If the drone P is beside the line, the triangle ABP has an area. If P is **on** the line, the triangle is flat. Then the area is 0.",
        from,
      ],
      [
        "Write the condition",
        x`P is in the first row, then A, then B.
$$\begin{vmatrix}x & y & 1\\ ${a} & ${b} & 1\\ ${c} & ${d} & 1\end{vmatrix} = 0$$`,
        from,
      ],
      ["Expand", `$$${expanded} = 0$$`, hit],
      ["Put equal parts together", `$$${simple} = 0$$\n${close}`, hit],
      ["Test", test, hit],
    ),
  );
}
