import { withModels, type Question, type Way } from "../shared/exercises";
import type { Story } from "../shared/frames";
import { bridgeModel, cliffModel, holeModel } from "./3d-models/stories";
import * as road from "./2d-frames/roads";
import { continuityWay, free, RULE, type Check, type Pair } from "./ways";

const x = String.raw;
const PI = Math.PI;
/** All three numbers come from the same rule. */
const one = (c: string, rule: string, value: string, at: number): Check => ({
  c,
  left: [rule, value],
  right: [rule, value],
  value: [rule, value],
  ok: true,
  at,
});
const LIMIT: Pair = [
  x`\lim_{x\to c}f(x) = f(c)`,
  "Continuous: the limit and the value are equal.",
];
const POLY: Pair = [
  x`\lim_{x\to c}p(x) = p(c)`,
  "For a polynomial you may simply put in c. A polynomial has no gap.",
];
const TRIG: Pair = [
  x`\sin x,\ \cos x\ \text{are continuous}`,
  "Sine and cosine have no gap.",
];
const SUMS: Pair = [
  x`f\pm g,\quad f\cdot g,\quad \frac fg\ (g\ne 0)`,
  "Built from continuous functions, they are again continuous.",
];
const COMPOSE: Pair = [
  x`g(f(x))`,
  "One continuous function inside another one is continuous.",
];
const C: Pair = ["c", "any place on the x-axis"];
const FC: Pair = ["f(c)", "value of the function at $c$"];
const K: Pair = ["k", "the number that we look for"];
interface Item {
  n: number;
  ask: string;
  topic: string;
  story: Story;
  ways: Way[];
  answer: string;
}
const cases = (...rows: [value: string, when: string][]) =>
  x`f(x) = \begin{cases}${rows.map(([value, when]) => x`${value}, & \text{if } ${when}`).join(x`\\ `)}\end{cases}`;
const where =
  "Find all points of discontinuity of $f$, where $f$ is defined by\n";
const discuss =
  "Discuss the continuity of the function $f$, where $f$ is defined by\n";
const poly = (places: string) =>
  `On both sides $f$ is a polynomial, and a polynomial has no gap. So only ${places} must be checked.`;

/** Continuity at every place c. */
const everywhere = ({
  rule,
  value,
  why,
  extra = [],
  at = 0,
  result = "So $f$ is continuous at every place.",
}: {
  rule: string;
  value: string;
  why: string;
  extra?: [string, string][];
  at?: number;
  result?: string;
}): Way =>
  free(
    "Take any place c",
    "What works for any c works everywhere.",
    [
      LIMIT,
      ...(rule.includes("sin") || rule.includes("cos") ? [TRIG, SUMS] : [POLY]),
    ],
    [C, FC],
    [
      [
        "Limit and value",
        x`$$\lim_{x\to c}${rule} = ${value}$$
$$f(c) = ${value}$$`,
        at,
      ],
      ["Result", `Both are equal. ${result}`, at],
    ],
    [
      "What must we show?",
      x`The limit for $x\to c$ and the value $f(c)$ must be equal, for **every** $c$.`,
      at,
    ],
    [
      "Limit",
      x`${why}
$$\lim_{x\to c}${rule} = ${value}$$`,
      at,
    ],
    ...extra.map(([t, text]): [string, string, number] => [t, text, at]),
    ["Value", x`$$f(c) = ${value}$$`, at],
    ["Result", `Limit and value are equal. ${result}`, at],
  );
/** Close the road: both ends must be equal. */
const closing = ({
  left,
  right,
  solve,
  result,
  at,
  c,
  letters = [K],
  value = false,
}: {
  left: [string, string];
  right: [string, string];
  solve: string[];
  result: string;
  at: [number, number];
  c: string;
  letters?: Pair[];
  value?: boolean;
}): Way =>
  free(
    value ? "Limit = value" : "Left end = right end",
    value
      ? "The limit at the place must be equal to the given value."
      : "Both roads must have the same height at the place where they meet.",
    [RULE.limit],
    [
      [x`x\to c^-`, "x comes from the left"],
      [x`x\to c^+`, "x comes from the right"],
      ...letters,
    ],
    [
      [
        "Both sides",
        x`$$\lim_{x\to ${c}^-}f(x) = ${left[0]} = ${left[1]}$$
$$${value ? `f(${c})` : x`\lim_{x\to ${c}^+}f(x)`} = ${right[0] === right[1] ? right[1] : `${right[0]} = ${right[1]}`}$$`,
        at[0],
      ],
      [
        "Make them equal",
        `${solve.map((line) => `$$${line}$$`).join("\n")}\n${result}`,
        at[1],
      ],
    ],
    [
      "Left side",
      x`Put $x = ${c}$ into the rule of the left side.
$$\lim_{x\to ${c}^-}f(x) = ${left[0]} = ${left[1]}$$`,
      at[0],
    ],
    [
      value ? "Value" : "Right side",
      x`${value ? "The value is given." : `Put $x = ${c}$ into the rule of the right side.`}
$$${value ? `f(${c})` : x`\lim_{x\to ${c}^+}f(x)`} = ${right[0] === right[1] ? right[1] : `${right[0]} = ${right[1]}`}$$`,
      at[0],
    ],
    ["Make them equal", x`$$${solve[0]}$$`, at[1]],
    [
      "Solve",
      `${
        solve
          .slice(1)
          .map((line) => `$$${line}$$`)
          .join("\n") || `$$${solve[0]}$$`
      }\n${result}`,
      at[1],
    ],
  );

const list: Item[] = [
  {
    n: 1,
    ask: "Prove that the function $f(x) = 5x-3$ is continuous at $x = 0$, at $x = -3$ and at $x = 5$.",
    topic: "A straight road",
    story: road.r1,
    ways: [
      continuityWay({
        name: "Limit = value",
        idea: "Put each number into the rule. The limit and the value must be equal.",
        formulas: [POLY],
        checks: [
          one("0", x`5\times 0-3`, "-3", 0),
          one("-3", x`5\times(-3)-3`, "-18", -3),
          one("5", x`5\times 5-3`, "22", 5),
        ],
        rest: "$f$ is a polynomial. Left and right of each place the same rule is used.",
        result: "$f$ is continuous at $0$, at $-3$ and at $5$. (Proved)",
      }),
    ],
    answer: "Continuous at all three places",
  },
  {
    n: 2,
    ask: "Examine the continuity of the function $f(x) = 2x^2-1$ at $x = 3$.",
    topic: "A road that gets steeper",
    story: road.r2,
    ways: [
      continuityWay({
        name: "Limit = value",
        idea: "Put 3 into the rule. The limit and the value must be equal.",
        formulas: [POLY],
        checks: [one("3", x`2\times 3^2-1`, "17", 3)],
        rest: "$f$ is a polynomial. Left and right of 3 the same rule is used.",
        result: "$f$ is continuous at $x = 3$.",
      }),
    ],
    answer: "$f$ is continuous at $x = 3$",
  },
  {
    n: 4,
    ask: "Prove that the function $f(x) = x^n$ is continuous at $x = n$, where $n$ is a positive integer.",
    topic: "A power at a special place",
    story: road.r4,
    ways: [
      free(
        "Limit = value",
        "Put n into the rule for the limit and for the value.",
        [LIMIT, POLY],
        [
          ["n", "a positive integer: 1, 2, 3, …"],
          ["n^n", "n multiplied n times with itself"],
        ],
        [
          [
            "Limit and value",
            x`$$\lim_{x\to n}x^n = n^n$$
$$f(n) = n^n$$`,
            2,
          ],
          [
            "Result",
            "Both are equal. So $f$ is continuous at $x = n$. (Proved)",
            2,
          ],
        ],
        [
          "Look at one example",
          x`For $n = 2$ we have $f(x) = x^2$ and the place $x = 2$. The limit is $2^2 = 4$ and the value is $4$.`,
          1.6,
        ],
        [
          "Limit for any n",
          x`$x^n$ is a polynomial. So we may put in $n$.
$$\lim_{x\to n}x^n = n^n$$`,
          2,
        ],
        ["Value", x`$$f(n) = n^n$$`, 2],
        [
          "Result",
          "Limit and value are equal. So $f$ is continuous at $x = n$, for every positive integer $n$. (Proved)",
          2.4,
        ],
      ),
    ],
    answer: "$f$ is continuous at $x = n$",
  },
  {
    n: 5,
    ask: `Is the function $f$ defined by\n$$${cases(["x", x`x\le 1`], ["5", "x>1"])}$$\ncontinuous at $x = 0$? At $x = 1$? At $x = 2$?`,
    topic: "One cliff between two roads",
    story: road.r5,
    ways: [
      continuityWay({
        idea: "Check the three places. Only at 1 does the rule change.",
        checks: [
          one("0", "0", "0", 0),
          {
            c: "1",
            left: ["1", "1"],
            right: ["5", "5"],
            value: ["1", "1"],
            ok: false,
            at: 1.2,
          },
          one("2", "5", "5", 2),
        ],
        rest: "Near 0 the rule is always $x$. Near 2 the rule is always 5. At 1 the rule changes.",
        result: "Continuous at $0$ and $2$, **not** continuous at $1$.",
      }),
    ],
    answer: "Continuous at $x = 0$ and $x = 2$, not continuous at $x = 1$",
  },
  {
    n: 6,
    ask: `${where}$$${cases(["2x+3", x`x\le 2`], ["2x-3", "x>2"])}$$`,
    topic: "Two roads that do not fit together",
    story: road.r6,
    ways: [
      continuityWay({
        checks: [
          {
            c: "2",
            left: [x`2\times 2+3`, "7"],
            right: [x`2\times 2-3`, "1"],
            value: [x`2\times 2+3`, "7"],
            ok: false,
            at: 2.2,
          },
        ],
        rest: poly("$x = 2$"),
        result: "$x = 2$ is the only point of discontinuity.",
      }),
    ],
    answer: "Discontinuous at $x = 2$",
  },
  {
    n: 7,
    ask: `${where}$$${cases(["|x|+3", x`x\le -3`], ["-2x", "-3<x<3"], ["6x+2", x`x\ge 3`])}$$`,
    topic: "Three roads, two places to check",
    story: road.r7,
    ways: [
      continuityWay({
        checks: [
          {
            c: "-3",
            left: [x`|-3|+3 = 3+3`, "6"],
            right: [x`-2\times(-3)`, "6"],
            value: [x`|-3|+3 = 3+3`, "6"],
            ok: true,
            at: -2.8,
          },
          {
            c: "3",
            left: [x`-2\times 3`, "-6"],
            right: [x`6\times 3+2`, "20"],
            value: [x`6\times 3+2`, "20"],
            ok: false,
            at: 3.2,
          },
        ],
        rest: "Inside each part the rule has no gap. So only $x = -3$ and $x = 3$ must be checked. For $x<0$ is $|x| = -x$.",
        result: "$x = 3$ is the only point of discontinuity.",
      }),
    ],
    answer: "Discontinuous at $x = 3$",
  },
  {
    n: 8,
    ask: `${where}$$${cases([x`\dfrac{|x|}{x}`, x`x\ne 0`], ["0", "x = 0"])}$$`,
    topic: "A jump from −1 to 1",
    story: road.r8,
    ways: [
      continuityWay({
        formulas: [
          [
            x`|x| = \begin{cases}x, & x\ge 0\\ -x, & x<0\end{cases}`,
            "The absolute value takes away a minus sign.",
          ],
        ],
        checks: [
          {
            c: "0",
            left: [x`\frac{-x}{x}`, "-1"],
            right: [x`\frac{x}{x}`, "1"],
            value: ["0", "0"],
            ok: false,
            at: 0.1,
          },
        ],
        rest: "For $x<0$ the function is always $-1$, and for $x>0$ it is always $1$. So only $x = 0$ must be checked.",
        result: "$x = 0$ is the only point of discontinuity.",
      }),
    ],
    answer: "Discontinuous at $x = 0$",
  },
  {
    n: 9,
    ask: `${where}$$${cases([x`\dfrac{x}{|x|}`, "x<0"], ["-1", x`x\ge 0`])}$$`,
    topic: "A flat road",
    story: road.r9,
    ways: [
      continuityWay({
        formulas: [
          [
            x`|x| = -x\ \text{ for } x<0`,
            "The absolute value takes away a minus sign.",
          ],
        ],
        checks: [
          {
            c: "0",
            left: [x`\frac{x}{-x}`, "-1"],
            right: ["-1", "-1"],
            value: ["-1", "-1"],
            ok: true,
            at: 0.1,
          },
        ],
        rest: x`For $x<0$ is $\frac{x}{|x|} = \frac{x}{-x} = -1$. So $f$ is $-1$ on both sides. Only $x = 0$ must be checked.`,
        result: "There is no point of discontinuity.",
      }),
    ],
    answer: "No point of discontinuity",
  },
  {
    n: 10,
    ask: `${where}$$${cases(["x+1", x`x\ge 1`], ["x^2+1", "x<1"])}$$`,
    topic: "A bowl and a straight road",
    story: road.r10,
    ways: [
      continuityWay({
        checks: [
          {
            c: "1",
            left: [x`1^2+1`, "2"],
            right: [x`1+1`, "2"],
            value: [x`1+1`, "2"],
            ok: true,
            at: 1.1,
          },
        ],
        rest: poly("$x = 1$"),
        result: "There is no point of discontinuity.",
      }),
    ],
    answer: "No point of discontinuity",
  },
  {
    n: 11,
    ask: `${where}$$${cases(["x^3-3", x`x\le 2`], ["x^2+1", "x>2"])}$$`,
    topic: "Two curves that fit together",
    story: road.r11,
    ways: [
      continuityWay({
        checks: [
          {
            c: "2",
            left: [x`2^3-3`, "5"],
            right: [x`2^2+1`, "5"],
            value: [x`2^3-3`, "5"],
            ok: true,
            at: 2.1,
          },
        ],
        rest: poly("$x = 2$"),
        result: "There is no point of discontinuity.",
      }),
    ],
    answer: "No point of discontinuity",
  },
  {
    n: 12,
    ask: `${where}$$${cases(["x^{10}-1", x`x\le 1`], ["x^2", "x>1"])}$$`,
    topic: "A cliff of height 1",
    story: road.r12,
    ways: [
      continuityWay({
        checks: [
          {
            c: "1",
            left: [x`1^{10}-1`, "0"],
            right: [x`1^2`, "1"],
            value: [x`1^{10}-1`, "0"],
            ok: false,
            at: 1.1,
          },
        ],
        rest: poly("$x = 1$"),
        result: "$x = 1$ is the only point of discontinuity.",
      }),
    ],
    answer: "Discontinuous at $x = 1$",
  },
  {
    n: 13,
    ask: `Is the function defined by\n$$${cases(["x+5", x`x\le 1`], ["x-5", "x>1"])}$$\na continuous function?`,
    topic: "A deep cliff",
    story: road.r13,
    ways: [
      continuityWay({
        checks: [
          {
            c: "1",
            left: [x`1+5`, "6"],
            right: [x`1-5`, "-4"],
            value: [x`1+5`, "6"],
            ok: false,
            at: 1.2,
          },
        ],
        rest: poly("$x = 1$"),
        result:
          "No, $f$ is not a continuous function. It is discontinuous at $x = 1$.",
      }),
    ],
    answer: "No, $f$ is not continuous at $x = 1$",
  },
  {
    n: 14,
    ask: `${discuss}$$${cases(["3", x`0\le x\le 1`], ["4", "1<x<3"], ["5", x`3\le x\le 10`])}$$`,
    topic: "A road with two steps",
    story: road.r14,
    ways: [
      continuityWay({
        checks: [
          {
            c: "1",
            left: ["3", "3"],
            right: ["4", "4"],
            value: ["3", "3"],
            ok: false,
            at: 1.2,
          },
          {
            c: "3",
            left: ["4", "4"],
            right: ["5", "5"],
            value: ["5", "5"],
            ok: false,
            at: 3.2,
          },
        ],
        rest: "Inside each part $f$ is a fixed number. A flat road has no gap. So only $x = 1$ and $x = 3$ must be checked.",
        result:
          "$f$ is discontinuous at $x = 1$ and $x = 3$. At all other places from 0 to 10 it is continuous.",
      }),
    ],
    answer: "Not continuous at $x = 1$ and $x = 3$",
  },
  {
    n: 15,
    ask: `${discuss}$$${cases(["2x", "x<0"], ["0", x`0\le x\le 1`], ["4x", "x>1"])}$$`,
    topic: "Two places: one fits, one does not",
    story: road.r15,
    ways: [
      continuityWay({
        checks: [
          {
            c: "0",
            left: [x`2\times 0`, "0"],
            right: ["0", "0"],
            value: ["0", "0"],
            ok: true,
            at: 0.1,
          },
          {
            c: "1",
            left: ["0", "0"],
            right: [x`4\times 1`, "4"],
            value: ["0", "0"],
            ok: false,
            at: 1.1,
          },
        ],
        rest: "All three rules are polynomials. So only $x = 0$ and $x = 1$ must be checked.",
        result: "$x = 1$ is the only point of discontinuity.",
      }),
    ],
    answer: "$x = 1$ is the only point of discontinuity",
  },
  {
    n: 16,
    ask: `${discuss}$$${cases(["-2", x`x\le -1`], ["2x", x`-1<x\le 1`], ["2", "x>1"])}$$`,
    topic: "Flat, up, flat again",
    story: road.r16,
    ways: [
      continuityWay({
        checks: [
          {
            c: "-1",
            left: ["-2", "-2"],
            right: [x`2\times(-1)`, "-2"],
            value: ["-2", "-2"],
            ok: true,
            at: -0.9,
          },
          {
            c: "1",
            left: [x`2\times 1`, "2"],
            right: ["2", "2"],
            value: [x`2\times 1`, "2"],
            ok: true,
            at: 1.1,
          },
        ],
        rest: "All three rules are polynomials. So only $x = -1$ and $x = 1$ must be checked.",
        result: "$f$ is continuous at every place.",
      }),
    ],
    answer: "$f$ is continuous everywhere",
  },
  {
    n: 17,
    ask: `Find the relationship between $a$ and $b$ so that the function $f$ defined by\n$$${cases(["ax+1", x`x\le 3`], ["bx+3", "x>3"])}$$\nis continuous at $x = 3$.`,
    topic: "Close the road with a and b",
    story: road.b17,
    ways: [
      closing({
        c: "3",
        left: [x`a\cdot 3+1`, "3a+1"],
        right: [x`b\cdot 3+3`, "3b+3"],
        solve: ["3a+1 = 3b+3", "3a = 3b+2", x`a = b+\frac23`],
        result:
          "Many pairs are possible. In the picture $b = 1$ is an example.",
        at: [0.5, 1.65],
        letters: [["a,\\ b", "two numbers in the rule"]],
      }),
    ],
    answer: x`$a = b+\dfrac23$`,
  },
  {
    n: 18,
    ask: x`For what value of $\lambda$ is the function defined by
$$f(x) = \begin{cases}\lambda(x^2-2x), & \text{if } x\le 0\\ 4x+1, & \text{if } x>0\end{cases}$$
continuous at $x = 0$? What about continuity at $x = 1$?`,
    topic: "A gap that cannot be closed",
    story: road.b18,
    ways: [
      free(
        "Compare both sides at 0",
        "See if λ can change the end of the left road.",
        [RULE.limit],
        [[x`\lambda`, "the number that we look for (say: lambda)"]],
        [
          [
            "At x = 0",
            x`$$\lim_{x\to 0^-}f(x) = \lambda(0-0) = 0$$
$$\lim_{x\to 0^+}f(x) = 4\times 0+1 = 1$$
$0\ne 1$, for every $\lambda$.`,
            1,
          ],
          [
            "At x = 1",
            x`Near 1 the rule is always $4x+1$.
$$\lim_{x\to 1}f(x) = 4\times 1+1 = 5 = f(1)$$
Continuous, for every $\lambda$.`,
            -1,
          ],
        ],
        [
          "Left side of 0",
          x`$$\lim_{x\to 0^-}\lambda(x^2-2x) = \lambda\cdot 0 = 0$$
Zero times any number is zero. So $\lambda$ has no effect.`,
          0.5,
        ],
        ["Right side of 0", x`$$\lim_{x\to 0^+}(4x+1) = 1$$`, 0.5],
        [
          "Compare",
          x`$0$ and $1$ are never equal. So **no** value of $\lambda$ makes $f$ continuous at $x = 0$.`,
          1.3,
        ],
        [
          "What about 1?",
          x`$1>0$, so the rule is $4x+1$ on both sides of 1. The letter $\lambda$ is not in it.
$$\lim_{x\to 1}f(x) = 5 = f(1)$$
$f$ is continuous at $x = 1$ for every $\lambda$.`,
          -1,
        ],
      ),
    ],
    answer: x`No value of $\lambda$ at $x = 0$. At $x = 1$ it is continuous for every $\lambda$.`,
  },
  {
    n: 19,
    ask: "Show that the function defined by $g(x) = x-[x]$ is discontinuous at all integral points. Here $[x]$ denotes the greatest integer less than or equal to $x$.",
    topic: "A road like a saw",
    story: road.r19,
    ways: [
      free(
        "Check any integer n",
        "Just left of n the greatest integer is still n − 1.",
        [
          RULE.limit,
          [
            x`[x] = n\ \text{ for } n\le x<n+1`,
            "Greatest integer: round down.",
          ],
        ],
        [
          ["n", "any integer: …, −1, 0, 1, 2, …"],
          ["[x]", "the greatest integer that is not larger than $x$"],
        ],
        [
          [
            "Left and right of n",
            x`$$\lim_{x\to n^-}(x-[x]) = n-(n-1) = 1$$
$$\lim_{x\to n^+}(x-[x]) = n-n = 0$$`,
            1.1,
          ],
          [
            "Result",
            "The two limits are different. So $g$ is discontinuous at every integer. (Shown)",
            2.1,
          ],
        ],
        [
          "Try numbers near 2",
          x`$[1.9] = 1$, so $g(1.9) = 0.9$. And $[1.99] = 1$, so $g(1.99) = 0.99$. The height comes nearer and nearer to 1.`,
          1.9,
        ],
        [
          "Left of n",
          x`A little left of $n$ is $[x] = n-1$.
$$\lim_{x\to n^-}(x-[x]) = n-(n-1) = 1$$`,
          1.9,
        ],
        [
          "Right of n",
          x`A little right of $n$ is $[x] = n$.
$$\lim_{x\to n^+}(x-[x]) = n-n = 0$$`,
          2.1,
        ],
        [
          "Compare",
          "$1$ and $0$ are different. The road falls down at every integer. So $g$ is discontinuous at all integral points. (Shown)",
          2.1,
        ],
      ),
    ],
    answer: "At each integer the left limit is $1$ and the right limit is $0$.",
  },
  {
    n: 20,
    ask: x`Is the function defined by $f(x) = x^2-\sin x+5$ continuous at $x = \pi$?`,
    topic: "A road at the place π",
    story: road.r20,
    ways: [
      continuityWay({
        name: "Limit = value",
        idea: "Put π into the rule.",
        formulas: [TRIG, SUMS],
        checks: [one(x`\pi`, x`\pi^2-0+5`, x`\pi^2+5`, PI + 0.05)],
        rest: x`$x^2$, $\sin x$ and $5$ have no gap. So their sum has no gap. Remember: $\sin\pi = 0$.`,
        result: x`Yes, $f$ is continuous at $x = \pi$.`,
      }),
    ],
    answer: x`Yes, continuous at $x = \pi$`,
  },
];
const trig = (
  label: string,
  tex: string,
  value: string,
  story: Story,
  op: string,
) => ({
  label,
  ask: `$f(x) = ${tex}$`,
  story,
  ways: [
    everywhere({
      rule: `(${tex})`,
      value,
      at: 1,
      why: `Sine and cosine are continuous. So their ${op} is also continuous, and we may put in $c$.`,
    }),
  ],
  answer: "Continuous everywhere",
});
const missing = (
  label: string,
  name: string,
  below: string,
  zeros: string,
  story: Story,
) => ({
  label,
  ask: `$f(x) = ${name}$`,
  story,
  ways: [
    free(
      "Write it as a fraction",
      "A fraction of two continuous functions has gaps only where the lower part is 0.",
      [[`${name} = ${below}`, "Definition."], SUMS],
      [["n", x`any integer, written $n\in\mathbf Z$`]],
      [
        ["Fraction", `$$${name} = ${below}$$\nSine and cosine are continuous.`],
        [
          "Where is the lower part 0?",
          `$$${zeros}$$\nAt these places the function is not defined. At **all other** places it is continuous.`,
        ],
      ],
      ["Write it as a fraction", `$$${name} = ${below}$$`],
      ["Upper and lower part", "Both are continuous for all real numbers."],
      [
        "Where is the lower part 0?",
        `Division by 0 is not allowed.\n$$${zeros}$$`,
      ],
      [
        "Result",
        "Continuous at every place of its domain, that means everywhere except at these places.",
      ],
    ),
  ],
  answer: `Continuous except at $${zeros}$`,
});
const middle = (story: Story) => (story.control.min + story.control.max) / 2;
/** Steps without a place get the middle of the picture. */
const placed = <T extends { story: Story; ways: Way[] }>(part: T): T => ({
  ...part,
  ways: part.ways.map((way) => {
    const put = <S extends { at?: number }>(steps: S[]) =>
      steps.map((step) => ({ ...step, at: step.at ?? middle(part.story) }));
    return {
      ...way,
      steps: put(way.steps),
      detail: way.detail && { ...way.detail, steps: put(way.detail.steps) },
    };
  }),
});
const more: Question[] = [
  {
    n: 3,
    ask: "Examine the following functions for continuity.",
    topic: "Four roads",
    parts: [
      {
        label: "(a)",
        ask: "$f(x) = x-5$",
        story: road.r3a,
        ways: [
          everywhere({
            rule: "(x-5)",
            value: "c-5",
            at: 3,
            why: "$x-5$ is a polynomial. So we may put in $c$.",
          }),
        ],
        answer: "Continuous everywhere",
      },
      {
        label: "(b)",
        ask: x`$f(x) = \dfrac{1}{x-5},\ x\ne 5$`,
        story: road.r3b,
        ways: [
          everywhere({
            rule: x`\frac{1}{x-5}`,
            value: x`\frac{1}{c-5}`,
            at: 8,
            why: x`$5$ does not belong to the domain. For every other $c$ the lower part $c-5$ is not 0. So we may put in $c$.`,
            result: "So $f$ is continuous at every place of its domain.",
          }),
        ],
        answer: "Continuous at every point of its domain",
      },
      {
        label: "(c)",
        ask: x`$f(x) = \dfrac{x^2-25}{x+5},\ x\ne -5$`,
        story: road.r3c,
        ways: [
          everywhere({
            rule: x`\frac{x^2-25}{x+5}`,
            value: "c-5",
            at: -2,
            why: x`Factorise: $x^2-25 = (x+5)(x-5)$. For $x\ne -5$ the part $x+5$ cancels, and $f(x) = x-5$.`,
            result: "So $f$ is continuous at every place of its domain.",
          }),
        ],
        answer: "Continuous at every point of its domain",
      },
      {
        label: "(d)",
        ask: "$f(x) = |x-5|$",
        story: road.r3d,
        ways: [
          continuityWay({
            formulas: [
              [
                x`|x-5| = \begin{cases}x-5, & x\ge 5\\ 5-x, & x<5\end{cases}`,
                "Write the absolute value with two rules.",
              ],
            ],
            checks: [
              {
                c: "5",
                left: [x`5-5`, "0"],
                right: [x`5-5`, "0"],
                value: [x`|5-5|`, "0"],
                ok: true,
                at: 5.1,
              },
            ],
            rest: "For $x<5$ the rule is $5-x$, for $x>5$ it is $x-5$. Both are polynomials. So only $x = 5$ must be checked.",
            result: "$f$ is continuous everywhere.",
          }),
        ],
        answer: "Continuous everywhere",
      },
    ],
  },
  {
    n: 21,
    ask: "Discuss the continuity of the following functions:",
    topic: "Waves built from sine and cosine",
    parts: [
      trig("(a)", x`\sin x+\cos x`, x`\sin c+\cos c`, road.r21a, "sum"),
      trig("(b)", x`\sin x-\cos x`, x`\sin c-\cos c`, road.r21b, "difference"),
      trig(
        "(c)",
        x`\sin x\cdot\cos x`,
        x`\sin c\cdot\cos c`,
        road.r21c,
        "product",
      ),
    ],
  },
  {
    n: 22,
    ask: "Discuss the continuity of the cosine, cosecant, secant and cotangent functions.",
    topic: "Where are these roads missing?",
    parts: [
      {
        label: "(a)",
        ask: x`$f(x) = \cos x$`,
        story: road.r22a,
        ways: [
          everywhere({
            rule: x`\cos x`,
            value: x`\cos c`,
            at: 1,
            why: "The cosine wave has no gap. So we may put in $c$.",
          }),
        ],
        answer: "Continuous everywhere",
      },
      missing(
        "(b)",
        x`\text{cosec}\,x`,
        x`\frac{1}{\sin x}`,
        x`x = n\pi,\ n\in\mathbf Z`,
        road.r22b,
      ),
      missing(
        "(c)",
        x`\sec x`,
        x`\frac{1}{\cos x}`,
        x`x = (2n+1)\frac{\pi}{2},\ n\in\mathbf Z`,
        road.r22c,
      ),
      missing(
        "(d)",
        x`\cot x`,
        x`\frac{\cos x}{\sin x}`,
        x`x = n\pi,\ n\in\mathbf Z`,
        road.r22d,
      ),
    ],
  },
];
const composed = (
  n: number,
  ask: string,
  topic: string,
  story: Story,
  inside: [string, string],
  outside: [string, string],
  at: number,
): Item => ({
  n,
  ask,
  topic,
  story,
  ways: [
    free(
      "One function inside another one",
      "If both functions have no gap, the composite function has no gap.",
      [COMPOSE],
      [
        ["g", `the inside: $g(x) = ${inside[0]}$`],
        ["h", `the outside: $h(t) = ${outside[0]}$`],
      ],
      [
        [
          "Two functions",
          `$$g(x) = ${inside[0]},\\quad h(t) = ${outside[0]}$$\n$$f(x) = h(g(x))$$`,
          at,
        ],
        [
          "Result",
          `${inside[1]} ${outside[1]} So $f$ is continuous. (Shown)`,
          at,
        ],
      ],
      [
        "Look for the inside",
        `First calculate $${inside[0]}$.\n$$g(x) = ${inside[0]}$$`,
        at,
      ],
      ["Then the outside", `$$h(t) = ${outside[0]}$$\n$$f(x) = h(g(x))$$`, at],
      ["Is the inside continuous?", inside[1], at],
      ["Is the outside continuous?", outside[1], at],
      [
        "Result",
        "Both have no gap. So the composite function has no gap: $f$ is continuous for all real numbers. (Shown)",
        at,
      ],
    ),
  ],
  answer: "$f$ is a continuous function",
});
const last: Item[] = [
  {
    n: 23,
    ask: `Find all points of discontinuity of $f$, where\n$$${cases([x`\dfrac{\sin x}{x}`, "x<0"], ["x+1", x`x\ge 0`])}$$`,
    topic: "A wave that runs into a straight road",
    story: road.r23,
    ways: [
      continuityWay({
        formulas: [
          [
            x`\lim_{x\to 0}\frac{\sin x}{x} = 1`,
            "Important limit from class 11.",
          ],
        ],
        checks: [
          {
            c: "0",
            left: [x`\lim_{x\to 0^-}\frac{\sin x}{x}`, "1"],
            right: [x`0+1`, "1"],
            value: [x`0+1`, "1"],
            ok: true,
            at: 0.1,
          },
        ],
        rest: x`For $x<0$ is $\frac{\sin x}{x}$ continuous, because $x\ne 0$. For $x>0$ is $x+1$ a polynomial. So only $x = 0$ must be checked.`,
        result: "There is no point of discontinuity.",
      }),
    ],
    answer: "No point of discontinuity",
  },
  {
    n: 24,
    ask: `Determine if $f$ defined by\n$$${cases([x`x^2\sin\dfrac1x`, x`x\ne 0`], ["0", "x = 0"])}$$\nis a continuous function.`,
    topic: "Smaller and smaller waves",
    story: road.r24,
    ways: [
      free(
        "Between two parabolas",
        x`$\sin\frac1x$ is never larger than 1 and never smaller than −1.`,
        [
          LIMIT,
          [x`-1\le\sin\frac1x\le 1`, "Sine is always between −1 and 1."],
          [
            x`-x^2\le x^2\sin\frac1x\le x^2`,
            "So the function is caught between two parabolas.",
          ],
        ],
        [C, FC],
        [
          [
            "Limit at 0",
            x`$$-x^2\le x^2\sin\frac1x\le x^2$$
Both outer sides go to 0. So
$$\lim_{x\to 0}x^2\sin\frac1x = 0 = f(0)$$`,
            0.02,
          ],
          [
            "Result",
            x`For $x\ne 0$ there is no gap. So $f$ is continuous for all $x\in\mathbf R$.`,
            0.15,
          ],
        ],
        [
          "Places other than 0",
          x`For $x\ne 0$ the functions $x^2$, $\frac1x$ and sine have no gap. So $f$ has no gap there.`,
          0.2,
        ],
        [
          "What happens near 0?",
          x`$\sin\frac1x$ goes up and down faster and faster. But it stays between $-1$ and $1$.`,
          0.08,
        ],
        ["Multiply with x²", x`$$-x^2\le x^2\sin\frac1x\le x^2$$`, 0.05],
        [
          "Limit",
          x`$-x^2$ and $x^2$ both go to 0. The function between them must also go to 0.
$$\lim_{x\to 0}x^2\sin\frac1x = 0$$`,
          0.02,
        ],
        [
          "Compare with the value",
          x`$f(0) = 0$. Limit and value are equal. So $f$ is continuous for all $x\in\mathbf R$.`,
          0.01,
        ],
      ),
    ],
    answer: x`Yes, continuous for all $x\in\mathbf R$`,
  },
  {
    n: 25,
    ask: `Examine the continuity of $f$, where $f$ is defined by\n$$${cases([x`\sin x-\cos x`, x`x\ne 0`], ["-1", "x = 0"])}$$`,
    topic: "A single stone at the right height",
    story: road.r25,
    ways: [
      continuityWay({
        formulas: [TRIG, SUMS],
        checks: [
          {
            c: "0",
            left: [x`\sin 0-\cos 0`, "-1"],
            right: [x`\sin 0-\cos 0`, "-1"],
            value: ["-1", "-1"],
            ok: true,
            at: 0.1,
          },
        ],
        rest: x`$\sin x-\cos x$ has no gap. So only $x = 0$ must be checked, where the value is given alone. Remember: $\sin 0 = 0$ and $\cos 0 = 1$.`,
        result: x`$f$ is continuous for all $x\in\mathbf R$.`,
      }),
    ],
    answer: x`Continuous for all $x\in\mathbf R$`,
  },
  {
    n: 26,
    ask: x`Find the value of $k$ so that the function $f$ is continuous at $x = \frac{\pi}{2}$.
$$f(x) = \begin{cases}\dfrac{k\cos x}{\pi-2x}, & \text{if } x\ne\frac{\pi}{2}\\ 3, & \text{if } x = \frac{\pi}{2}\end{cases}$$`,
    topic: "Lift the road up to the stone",
    story: road.b26,
    ways: [
      free(
        "Limit = value",
        x`Write $x = \frac{\pi}{2}+h$. Then h goes to 0.`,
        [
          LIMIT,
          [
            x`\cos\left(\frac{\pi}{2}+h\right) = -\sin h`,
            "Cosine and sine are shifted by a quarter turn.",
          ],
          [
            x`\lim_{h\to 0}\frac{\sin h}{h} = 1`,
            "Important limit from class 11.",
          ],
        ],
        [["h", x`small distance from $\frac{\pi}{2}$`], K],
        [
          [
            "Use h",
            x`$$\frac{k\cos x}{\pi-2x} = \frac{-k\sin h}{-2h} = \frac k2\cdot\frac{\sin h}{h}$$`,
            2,
          ],
          [
            "Limit",
            x`$$\lim_{x\to\frac{\pi}{2}}f(x) = \frac k2\cdot 1 = \frac k2$$`,
            4,
          ],
          ["Make it equal to 3", x`$$\frac k2 = 3\ \Rightarrow\ k = 6$$`, 6],
        ],
        [
          "Why not simply put in?",
          x`At $x = \frac{\pi}{2}$ we get $\frac{k\cdot 0}{0}$. This has no value. So we need the limit.`,
          1,
        ],
        [
          "Use a small distance h",
          x`Let $x = \frac{\pi}{2}+h$. If $x$ goes to $\frac{\pi}{2}$, then $h$ goes to 0.
$$\cos x = \cos\left(\frac{\pi}{2}+h\right) = -\sin h$$`,
          2,
        ],
        [
          "Lower part",
          x`$$\pi-2x = \pi-2\left(\frac{\pi}{2}+h\right) = -2h$$`,
          3,
        ],
        [
          "Put both in",
          x`$$\frac{k\cdot(-\sin h)}{-2h} = \frac k2\cdot\frac{\sin h}{h}$$`,
          4,
        ],
        [
          "Limit",
          x`$\frac{\sin h}{h}$ goes to 1. So the road reaches the height $\frac k2$.`,
          5,
        ],
        [
          "Make it equal to the value",
          x`$$\frac k2 = 3$$
$$k = 6$$`,
          6,
        ],
      ),
    ],
    answer: "$k = 6$",
  },
  {
    n: 27,
    ask: `Find the value of $k$ so that the function $f$ is continuous at $x = 2$.\n$$${cases(["kx^2", x`x\le 2`], ["3", "x>2"])}$$`,
    topic: "Lift the left road",
    story: road.b27,
    ways: [
      closing({
        c: "2",
        left: [x`k\cdot 2^2`, "4k"],
        right: ["3", "3"],
        solve: ["4k = 3", x`k = \frac34`],
        result: "",
        at: [0.4, 0.75],
      }),
    ],
    answer: x`$k = \dfrac34$`,
  },
  {
    n: 28,
    ask: x`Find the value of $k$ so that the function $f$ is continuous at $x = \pi$.
$$${cases(["kx+1", x`x\le\pi`], [x`\cos x`, x`x>\pi`])}$$`,
    topic: "Tilt the left road",
    story: road.b28,
    ways: [
      closing({
        c: x`\pi`,
        left: [x`k\cdot\pi+1`, x`k\pi+1`],
        right: [x`\cos\pi`, "-1"],
        solve: [x`k\pi+1 = -1`, x`k\pi = -2`, x`k = -\frac{2}{\pi}`],
        result: "",
        at: [-0.2, -0.64],
      }),
    ],
    answer: x`$k = -\dfrac{2}{\pi}$`,
  },
  {
    n: 29,
    ask: `Find the value of $k$ so that the function $f$ is continuous at $x = 5$.\n$$${cases(["kx+1", x`x\le 5`], ["3x-5", "x>5"])}$$`,
    topic: "Tilt the left road",
    story: road.b29,
    ways: [
      closing({
        c: "5",
        left: [x`k\cdot 5+1`, "5k+1"],
        right: [x`3\times 5-5`, "10"],
        solve: ["5k+1 = 10", "5k = 9", x`k = \frac95`],
        result: "",
        at: [0.8, 1.8],
      }),
    ],
    answer: x`$k = \dfrac95$`,
  },
  {
    n: 30,
    ask: `Find the values of $a$ and $b$ such that the function defined by\n$$${cases(["5", x`x\le 2`], ["ax+b", "2<x<10"], ["21", x`x\ge 10`])}$$\nis a continuous function.`,
    topic: "Build a ramp from 5 to 21",
    story: road.b30,
    ways: [
      free(
        "Both ends must fit",
        "The road must be closed at 2 and at 10. This gives two equations.",
        [RULE.limit],
        [
          ["a", "slope of the ramp"],
          ["b", "height of the ramp at $x = 0$"],
        ],
        [
          [
            "Two equations",
            x`$$\text{at } x = 2:\quad 2a+b = 5$$
$$\text{at } x = 10:\quad 10a+b = 21$$`,
            1,
          ],
          [
            "Subtract",
            x`$$8a = 16\ \Rightarrow\ a = 2$$
$$b = 5-2\times 2 = 1$$`,
            2,
          ],
        ],
        [
          "Close the road at x = 2",
          x`The flat road has the height 5. The ramp begins at $2a+b$.
$$2a+b = 5$$`,
          0.5,
        ],
        [
          "Close the road at x = 10",
          x`The ramp ends at $10a+b$. The next road has the height 21.
$$10a+b = 21$$`,
          1.2,
        ],
        [
          "Subtract the first equation from the second",
          x`$b$ disappears.
$$8a = 16$$
$$a = 2$$`,
          2,
        ],
        [
          "Find b",
          x`$$2\times 2+b = 5$$
$$b = 1$$`,
          2,
        ],
        [
          "Test",
          x`$$2\times 2+1 = 5$$
$$2\times 10+1 = 21$$`,
          2,
        ],
      ),
      free(
        "Slope of the ramp",
        "The ramp is a straight line through two known points.",
        [
          [
            x`a = \frac{y_2-y_1}{x_2-x_1}`,
            "Slope of a line: how much up for one step to the right.",
          ],
        ],
        [
          ["a", "slope of the ramp"],
          ["b", "height of the ramp at $x = 0$"],
        ],
        [
          [
            "Slope",
            x`The ramp goes from $(2, 5)$ to $(10, 21)$.
$$a = \frac{21-5}{10-2} = \frac{16}{8} = 2$$`,
            2,
          ],
          ["Height at 0", x`$$b = 5-2\times 2 = 1$$`, 2],
        ],
        [
          "Two points of the ramp",
          "To close the road, the ramp must begin at $(2, 5)$ and end at $(10, 21)$.",
          1,
        ],
        ["Slope", x`$$a = \frac{21-5}{10-2} = 2$$`, 2],
        [
          "Height at 0",
          x`Go from $x = 2$ back to $x = 0$. For each step we lose 2.
$$b = 5-2\times 2 = 1$$`,
          2,
        ],
      ),
    ],
    answer: "$a = 2,\\ b = 1$",
  },
  composed(
    31,
    x`Show that the function defined by $f(x) = \cos(x^2)$ is a continuous function.`,
    "Narrow waves without a gap",
    road.r31,
    ["x^2", "$x^2$ is a polynomial. It has no gap."],
    [x`\cos t`, "The cosine has no gap."],
    1.4,
  ),
  composed(
    32,
    x`Show that the function defined by $f(x) = |\cos x|$ is a continuous function.`,
    "Sharp corners, but no gap",
    road.r32,
    [x`\cos x`, "The cosine has no gap."],
    ["|t|", "The absolute value has a corner at 0, but no gap."],
    1.7,
  ),
  composed(
    33,
    x`Examine that $\sin|x|$ is a continuous function.`,
    "Two mirror waves",
    road.r33,
    ["|x|", "The absolute value has a corner at 0, but no gap."],
    [x`\sin t`, "The sine has no gap."],
    0.2,
  ),
  {
    n: 34,
    ask: "Find all the points of discontinuity of $f$ defined by $f(x) = |x|-|x+1|$.",
    topic: "Three straight roads",
    story: road.r34,
    ways: [
      continuityWay({
        name: "Write it without bars",
        idea: "The signs change at −1 and at 0. So write three rules.",
        before: [
          "Three rules",
          x`$$f(x) = \begin{cases}1, & x<-1\\ -2x-1, & -1\le x\le 0\\ -1, & x>0\end{cases}$$`,
          -2,
        ],
        checks: [
          {
            c: "-1",
            left: ["1", "1"],
            right: [x`-2\times(-1)-1`, "1"],
            value: [x`-2\times(-1)-1`, "1"],
            ok: true,
            at: -0.9,
          },
          {
            c: "0",
            left: [x`-2\times 0-1`, "-1"],
            right: ["-1", "-1"],
            value: [x`-2\times 0-1`, "-1"],
            ok: true,
            at: 0.1,
          },
        ],
        rest: x`For $x<-1$: $-x+(x+1) = 1$. Between: $-x-(x+1) = -2x-1$. For $x>0$: $x-(x+1) = -1$. All are polynomials. So only $-1$ and $0$ must be checked.`,
        result: "There is no point of discontinuity.",
      }),
      free(
        "Difference of continuous functions",
        "Both absolute values have no gap.",
        [SUMS, COMPOSE],
        [
          ["|x|", "distance of $x$ from 0"],
          ["|x+1|", "distance of $x$ from $-1$"],
        ],
        [
          [
            "Look at the parts",
            "$|x|$ and $|x+1|$ are continuous for all real numbers.",
            -1,
          ],
          [
            "Subtract",
            "The difference of two continuous functions is continuous. So there is no point of discontinuity.",
            1,
          ],
        ],
        ["First part", "$|x|$ has a corner at 0, but no gap.", 0],
        ["Second part", "$|x+1|$ has a corner at $-1$, but no gap.", -1],
        [
          "Subtract",
          "The difference of two continuous functions is again continuous. So there is no point of discontinuity.",
          1,
        ],
      ),
    ],
    answer: "No point of discontinuity",
  },
];

export const questions51: Question[] = withModels(
  [...list, ...more, ...last]
    .map((question) =>
      "parts" in question
        ? { ...question, parts: question.parts.map(placed) }
        : placed(question),
    )
    .sort((a, b) => a.n - b.n),
  { "3 (c)": holeModel, "6": cliffModel, "30": bridgeModel },
);
