import {
  detail,
  type Detail,
  type Details,
  type Line,
} from "../shared/exercises";
import { problems } from "./problems";
import { corners, valueOf, type Problem, type Rule, type Spot } from "./region";

/* Most steps are calculated from the numbers of the problems. */

const x = String.raw;
/** Whole numbers and fractions in TeX. */
function frac(n: number, big = false) {
  for (const below of [1, 2, 3, 4, 5, 19]) {
    const top = n * below;
    if (Math.abs(top - Math.round(top)) > 1e-6) continue;
    const whole = Math.round(Math.abs(top));
    const minus = n < -1e-9 ? "-" : "";
    return below === 1
      ? `${minus}${whole}`
      : `${minus}\\${big ? "d" : ""}frac{${whole}}{${below}}`;
  }
  return String(n);
}
const spot = ([a, b]: Spot, big = false) =>
  `\\left(${frac(a, big)},\\ ${frac(b, big)}\\right)`;
/** 3x − 2y in TeX. */
const sum = (a: number, b: number, letters: [string, string] = ["x", "y"]) => {
  const part = (n: number, letter: string, first: boolean) =>
    n === 0
      ? ""
      : `${n < 0 ? "-" : first ? "" : "+"}${Math.abs(n) === 1 ? "" : Math.abs(n)}${letter}`;
  return part(a, letters[0], true) + part(b, letters[1], a === 0);
};
const SIGN = { "≤": "\\le", "≥": "\\ge" } as const;
const times = (n: number, value: string) =>
  `${n < 0 ? `(${n})` : n}\\times ${value.startsWith("-") ? `(${value})` : value}`;

const FORMULAS: Detail["formulas"] = [
  [
    x`Z = px+qy`,
    "The number that must be largest or smallest. It is called the objective function.",
  ],
  [
    x`\text{best }Z\text{ is at a corner}`,
    "For a closed region: calculate Z at every corner. The largest value is the maximum, the smallest is the minimum.",
  ],
];
const LETTERS: Detail["letters"] = [
  ["x, y", "the two numbers that we may choose"],
  ["Z", "the result that we want to make as large or as small as possible"],
  ["\\le,\\ \\ge", "at most, at least. These rules are called constraints"],
];

/** Draw one boundary line and find the allowed side. */
function drawLine({ a, b, c, sign }: Rule, i: number, at: number): Line {
  const line = `${sum(a, b)} = ${c}`;
  const name = `Line ${i + 1}`;
  const ask = `$$0 ${SIGN[sign]} ${c}$$`;
  const right = sign === "≤" ? 0 <= c : 0 >= c;
  if (b === 0)
    return [
      `${name}: draw it`,
      x`$x = ${c}$ is an upright line through ${c} on the $x$-axis. The rule says $x ${SIGN[sign]} ${c}$, so we need its ${sign === "≥" ? "right" : "left"} side.`,
      at,
    ];
  if (c === 0) {
    // A line through the origin: the origin cannot be the test point.
    const y = -a / b;
    const value = a;
    const good = sign === "≤" ? value <= 0 : value >= 0;
    return [
      `${name}: draw it`,
      x`The rule is $${sum(a, b)} ${SIGN[sign]} 0$. The line $${line}$ goes through the origin. A second point: for $x = ${b === -2 ? 2 : 1}$ we get $y = ${frac(y * (b === -2 ? 2 : 1))}$.
The origin lies on the line, so we test another point: $(1,0)$.
$$${sum(a, b, [`\\times 1`, `\\times 0`])
        .replace(/^\\times 1/, "1")
        .replace("-\\times 0", "-0")
        .replace("+\\times 0", "+0")} = ${value}$$
Is $${value} ${SIGN[sign]} 0$? ${good ? "Yes. So we need the side of $(1,0)$, below the line." : "No. So we need the other side, above the line."}`,
      at,
    ];
  }
  return [
    `${name}: draw it`,
    x`First make a line: $${line}$. Two points are enough.
- $x = 0$: $${sum(0, b)} = ${c}$, so $y = ${frac(c / b)}$. Point $(0,\ ${frac(c / b)})$.
- $y = 0$: $${sum(a, 0)} = ${c}$, so $x = ${frac(c / a)}$. Point $(${frac(c / a)},\ 0)$.
Which side is allowed? Test the origin $(0,0)$.
${ask}
${right ? "This is true. So we take the side **with** the origin." : "This is false. So we take the side **away from** the origin."}`,
    at,
  ];
}
/** Z at every corner. */
function values(problem: Problem, at: number): Line {
  const { p, q } = problem;
  const lines = corners(problem).map((point) => {
    const [a, b] = point;
    const [u, v] = [p * a, q * b];
    return `- At $${spot(point, true)}$: $${times(p, frac(a, true))}+${times(q, frac(b, true))}$, that is $${frac(u, true)}${v < 0 ? "-" : "+"}${frac(Math.abs(v), true)}$. So $Z = ${frac(valueOf(problem, point), true)}$.`;
  });
  return [
    "Calculate Z at every corner",
    `Put the two numbers of each corner into $Z = ${sum(p, q)}$.
${lines.join("\n")}`,
    at,
  ];
}
const what = (goal: Problem["goal"]) =>
  goal === "max"
    ? "as **large** as possible (maximise)"
    : goal === "min"
      ? "as **small** as possible (minimise)"
      : "first as **small** and then as **large** as possible";

function cornerDetail(
  problem: Problem,
  z: number[],
  meet: Line[],
  ...end: Line[]
): Detail {
  const at = (i: number) => z[Math.min(i, z.length - 1)];
  const list = corners(problem);
  return detail(
    FORMULAS,
    LETTERS,
    [
      "What do we have to do?",
      `Think of a game. You may choose two numbers $x$ and $y$, but you must follow all rules. Make $Z = ${sum(problem.p, problem.q)}$ ${what(problem.goal)}.
The rules $x \\ge 0$ and $y \\ge 0$ only say: no negative numbers. So we stay in the first quadrant.`,
      at(0),
    ],
    ...problem.rules.map((rule, i) => drawLine(rule, i, at(i + 1))),
    [
      "The allowed region",
      list.length
        ? `Colour the part where **all** rules are true. This is the green part. Its corners are ${list.map((point) => `$${spot(point, true)}$`).join(", ")}. ${meet.length ? "Some corners lie on the axes. The others are places where two lines meet. We calculate them now." : "All of them lie on the axes."}`
        : "Colour the part where **all** rules are true. Look carefully: is there such a part?",
      at(3),
    ],
    ...meet,
    ...(list.length ? [values(problem, at(4))] : []),
    ...end,
  );
}
/** The method with the moving line. */
const movingDetail = (problem: Problem, ...lines: Line[]): Detail =>
  detail(
    [
      [
        `${sum(problem.p, problem.q)} = Z`,
        "All points on this line give the same Z.",
      ],
    ],
    LETTERS,
    ...lines,
  );

const { q1, q2, q3, q4, q5, q6, q7, q8, q9 } = problems;
export const details121: Details = {
  "1": [
    cornerDetail(
      q1,
      [2, 6, 9, 11, 13],
      [],
      [
        "Compare",
        x`The values are 0, 12 and 16. The largest one is 16. The region is closed, so this is really the maximum: $Z = 16$ at $(0,4)$.`,
        16,
      ],
    ),
    movingDetail(
      q1,
      [
        "The idea",
        "Take a ruler. All points along the ruler have the same $Z$. Push the ruler away from the origin without turning it. $Z$ gets larger and larger. How far can you push it, until it leaves the green region?",
        2,
      ],
      [
        "Start with a small Z",
        x`For $Z = 4$ the ruler is the line $3x+4y = 4$. It cuts the green region. So 4 is possible, but it is not the best.`,
        4,
      ],
      [
        "Push it",
        x`For $Z = 12$ it goes through the corner $(4,0)$. There is still green behind it.`,
        12,
      ],
      [
        "The last touch",
        x`For $Z = 16$ it touches only the corner $(0,4)$.
$$3\times 0+4\times 4 = 16$$`,
        16,
      ],
      [
        "One step more",
        x`For $Z = 17$ it touches nothing green. So 16 is the maximum.`,
        17,
      ],
    ),
  ],
  "2": [
    cornerDetail(
      q2,
      [14, 10, 6, 3, -4],
      [
        [
          "Where do the two lines meet?",
          x`$$3x+2y = 12$$
$$x+2y = 8$$
Both have $2y$. Subtract the second line from the first one, and $2y$ goes away.
$$2x = 12-8 = 4$$
$$x = 2$$
Put it into the second line: $2+2y = 8$, so $y = 3$. The corner is $(2,3)$.`,
          6,
        ],
      ],
      [
        "Compare",
        x`The values are 0, $-12$, 6 and 16. The smallest one is $-12$. The region is closed, so the minimum is $Z = -12$ at $(4,0)$.`,
        -12,
      ],
    ),
  ],
  "3": [
    cornerDetail(
      q3,
      [2, 4, 6, 8, 11],
      [
        [
          "Where do the two lines meet?",
          x`$$3x+5y = 15$$
$$5x+2y = 10$$
We want the same number before $y$. Take the first line 2 times and the second line 5 times.
$$6x+10y = 30$$
$$25x+10y = 50$$
Subtract.
$$19x = 20$$
$$x = \frac{20}{19}$$`,
          8,
        ],
        [
          "Find y",
          x`Put $x$ into the second line.
$$5\times\frac{20}{19} = \frac{100}{19}$$
$$2y = 10-\frac{100}{19} = \frac{90}{19}$$
$$y = \frac{45}{19}$$`,
          10,
        ],
      ],
      [
        "Compare",
        x`$\dfrac{235}{19}$ is about 12.37. This is more than 10, 9 and 0. So the maximum is $\dfrac{235}{19}$ at $\left(\dfrac{20}{19},\dfrac{45}{19}\right)$.`,
        12.35,
      ],
    ),
  ],
  "4": [
    cornerDetail(
      q4,
      [16, 14, 12, 11, 9],
      [
        [
          "Where do the two lines meet?",
          x`$$x+3y = 3$$
$$x+y = 2$$
Both have $x$. Subtract the second line from the first one.
$$2y = 1$$
$$y = \frac12$$
Then $x = 2-\dfrac12 = \dfrac32$.`,
          10,
        ],
      ],
      [
        "Compare",
        x`The values are 9, 7 and 10. The smallest one is 7. But wait: this region is **open**. It goes on without end. So we must make one more test.`,
        8,
      ],
      [
        "Extra test for an open region",
        x`Is there a green point with $Z$ less than 7? Look at the line $3x+5y = 7$. Push it a little towards the origin. It touches nothing green any more. So no green point has a smaller $Z$. The minimum is really 7.`,
        7,
      ],
    ),
  ],
  "5": [
    cornerDetail(
      q5,
      [3, 6, 9, 11, 15],
      [
        [
          "Where do the two lines meet?",
          x`$$x+2y = 10$$
$$3x+y = 15$$
From the second line: $y = 15-3x$. Put this into the first line.
$$x+2(15-3x) = 10$$
$$x+30-6x = 10$$
$$-5x = -20$$
$$x = 4$$
Then $y = 15-12 = 3$. The corner is $(4,3)$.`,
          12,
        ],
      ],
      [
        "Compare",
        x`The values are 0, 15, 18 and 10. The largest one is 18. The region is closed, so the maximum is $Z = 18$ at $(4,3)$.`,
        18,
      ],
    ),
    movingDetail(
      q5,
      [
        "The idea",
        "Take a ruler. All points along it have the same $Z$. Push it away from the origin without turning it, until it leaves the green region.",
        3,
      ],
      [
        "Start with a small Z",
        x`For $Z = 6$ the line $3x+2y = 6$ cuts the green region. There is much green behind it.`,
        6,
      ],
      [
        "Push it",
        x`For $Z = 10$ it goes through $(0,5)$. For $Z = 15$ it goes through $(5,0)$. There is still some green left.`,
        15,
      ],
      [
        "The last touch",
        x`For $Z = 18$ it touches only the corner $(4,3)$.
$$3\times 4+2\times 3 = 18$$
One step more, and it touches nothing green. So 18 is the maximum.`,
        18,
      ],
    ),
  ],
  "6": [
    cornerDetail(
      q6,
      [13, 12, 11, 10, 8],
      [],
      [
        "Compare",
        x`Both corners give 6! So the smallest corner value is 6. The region is open, so we make the extra test.`,
        7,
      ],
      [
        "Extra test for an open region",
        x`Is there a green point with $x+2y$ less than 6? No, because the second rule says $x+2y \ge 6$. So the minimum is 6.`,
        5.5,
      ],
      [
        "Why more than two points?",
        x`The line for $Z = 6$ is $x+2y = 6$. This is the same line as the edge of the region! So **every** point of this edge gives 6. Try two of them.
$$2+2\times 2 = 6$$
$$4+2\times 1 = 6$$
So $(2,2)$ and $(4,1)$ are answers too.`,
        6,
      ],
    ),
  ],
  "7": [
    cornerDetail(
      q7,
      [250, 350, 400, 450, 350],
      [
        [
          "Where does line 3 meet line 2?",
          x`Line 3 says $x = 2y$. Put it into $x+y = 60$.
$$2y+y = 60$$
$$3y = 60$$
$$y = 20$$
Then $x = 2\times 20 = 40$. The corner is $(40,20)$.`,
          400,
        ],
        [
          "Where does line 3 meet line 1?",
          x`Put $x = 2y$ into $x+2y = 120$.
$$4y = 120$$
$$y = 30$$
Then $x = 2\times 30 = 60$. The corner is $(60,30)$.`,
          500,
        ],
      ],
      [
        "The smallest value",
        x`The smallest value is 300. The minimum is $Z = 300$ at $(60,0)$.`,
        300,
      ],
      [
        "The largest value",
        x`600 comes **two** times: at $(120,0)$ and at $(60,30)$. Then every point of the edge between them gives 600 too.`,
        600,
      ],
    ),
  ],
  "8": [
    cornerDetail(
      q8,
      [60, 150, 220, 300, 200],
      [
        [
          "Where does line 2 meet line 1?",
          x`Line 2 says $y = 2x$. Put it into $x+2y = 100$.
$$x+4x = 100$$
$$5x = 100$$
$$x = 20$$
Then $y = 2\times 20 = 40$. The corner is $(20,40)$.`,
          100,
        ],
        [
          "Where does line 2 meet line 3?",
          x`Put $y = 2x$ into $2x+y = 200$.
$$4x = 200$$
$$x = 50$$
Then $y = 2\times 50 = 100$. The corner is $(50,100)$.`,
          250,
        ],
      ],
      [
        "The smallest value",
        x`100 comes **two** times: at $(0,50)$ and at $(20,40)$. So every point of the edge between them gives the minimum 100.`,
        100,
      ],
      [
        "The largest value",
        x`The largest value is 400. The maximum is $Z = 400$ at $(0,200)$.`,
        400,
      ],
    ),
  ],
  "9": [
    cornerDetail(
      q9,
      [-7, -6, -5, -4, -2],
      [
        [
          "Where do the lines meet?",
          x`Line 1 and line 2: put $x = 3$ into $x+y = 5$. Then $y = 2$. The corner is $(3,2)$.
Line 2 and line 3: subtract $x+y = 5$ from $x+2y = 6$. Then $y = 1$ and $x = 4$. The corner is $(4,1)$.`,
          -3,
        ],
      ],
      [
        "Compare",
        x`The values are $-6$, $-2$ and 1. The largest one is 1. But the region is **open**. So we must make the extra test.`,
        1,
      ],
      [
        "Extra test for an open region",
        x`Is there a green point with a larger $Z$? Try $(3,5)$. It follows all rules: $3 \ge 3$, $3+5 \ge 5$ and $3+10 \ge 6$.
$$-3+2\times 5 = 7$$
7 is more than 1. And $(3,50)$ gives 97. It never stops.`,
        7,
      ],
      [
        "Say the result",
        x`$Z$ can be as large as we like. So there is **no maximum**.`,
        8.5,
      ],
    ),
  ],
  "10": [
    detail(
      [
        [x`y \ge x+1`, "First rule, written for y: go on or above this line."],
        [x`y \le x`, "Second rule, written for y: go on or below this line."],
      ],
      LETTERS,
      [
        "What do we have to do?",
        "Choose $x$ and $y$, so that $Z = x+y$ is as large as possible. But both rules must be true at the same time.",
        1,
      ],
      [
        "The first rule",
        x`$$x-y \le -1$$
Add $y$ and add 1 on both sides.
$$x+1 \le y$$
So $y$ must be **at least one more** than $x$. These are the points above the blue line.`,
        3,
      ],
      [
        "The second rule",
        x`$$-x+y \le 0$$
Add $x$ on both sides.
$$y \le x$$
So $y$ must be **at most as large** as $x$. These are the points below the orange line.`,
        5,
      ],
      [
        "Can both be true?",
        x`Take $x = 5$. The first rule wants $y$ to be 6 or more. The second rule wants $y$ to be 5 or less. This is impossible! It is the same for every $x$.`,
        6,
      ],
      [
        "Say the result",
        x`No point follows both rules. There is no allowed region, so $Z$ has no maximum.`,
        8,
      ],
    ),
  ],
};
