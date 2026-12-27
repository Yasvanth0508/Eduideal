import type { Question } from "../shared/exercises";
import { fractions, road, swap, type Fractions, type Swap } from "./ways";

const x = String.raw;
const LOG = "Number over (x plus something): logarithm.";
/** Substitution first, then partial fractions with t. */
const both = (F: string, info: Swap, split: string[]) =>
  swap(F, {
    ...info,
    name: "Substitution, then partial fractions",
    extra: [
      ...(info.extra ?? []),
      [
        "Partial fractions with t",
        split.map((line) => `$$${line}$$`).join("\n"),
      ],
    ],
    used: ["inv", ...(info.used ?? [])],
  });
const item = (
  n: number,
  f: string,
  F: string,
  topic: string,
  range: [number, number],
  info: Fractions,
) =>
  road({
    n,
    f,
    F,
    topic,
    ask: `Integrate the rational function:\n$$${f}$$`,
    look: { x: range },
    plan: fractions(F, info),
  });

export const questions75: Question[] = [
  item(
    1,
    x`\frac{x}{(x+1)(x+2)}`,
    x`2\log|x+2|-\log|x+1|`,
    "Two brackets, two small fractions",
    [-0.75, 4],
    {
      form: x`\frac{x}{(x+1)(x+2)} = \frac{A}{x+1}+\frac{B}{x+2}`,
      equal: "x = A(x+2)+B(x+1)",
      find: [x`x = -1:\quad A = -1`, x`x = -2:\quad -2 = -B,\quad B = 2`],
      parts: [
        [x`-\frac{1}{x+1}`, x`-\log|x+1|`, LOG],
        [x`\frac{2}{x+2}`, x`2\log|x+2|`],
      ],
      close: [
        "Another form",
        x`The logarithm rules give the form of the book:
$$\log\frac{(x+2)^2}{|x+1|}+C$$`,
      ],
    },
  ),
  item(
    2,
    x`\frac{1}{x^2-9}`,
    x`\frac16\log\left|\frac{x-3}{x+3}\right|`,
    "Difference of two squares",
    [3.2, 9],
    {
      factors: "x^2-9 = (x-3)(x+3)",
      form: x`\frac{1}{(x-3)(x+3)} = \frac{A}{x-3}+\frac{B}{x+3}`,
      equal: "1 = A(x+3)+B(x-3)",
      find: [
        x`x = 3:\quad 1 = 6A,\quad A = \frac16`,
        x`x = -3:\quad 1 = -6B,\quad B = -\frac16`,
      ],
      parts: [
        [x`\frac{1}{6(x-3)}`, x`\frac16\log|x-3|`, LOG],
        [x`-\frac{1}{6(x+3)}`, x`-\frac16\log|x+3|`],
      ],
      close: [
        "Put the logarithms together",
        x`$$\frac16\log|x-3|-\frac16\log|x+3| = \frac16\log\left|\frac{x-3}{x+3}\right|$$`,
      ],
    },
  ),
  item(
    3,
    x`\frac{3x-1}{(x-1)(x-2)(x-3)}`,
    x`\log|x-1|-5\log|x-2|+4\log|x-3|`,
    "Three brackets",
    [3.25, 9],
    {
      form: x`\frac{3x-1}{(x-1)(x-2)(x-3)} = \frac{A}{x-1}+\frac{B}{x-2}+\frac{C}{x-3}`,
      equal: "3x-1 = A(x-2)(x-3)+B(x-1)(x-3)+C(x-1)(x-2)",
      find: [
        x`x = 1:\quad 2 = 2A,\quad A = 1`,
        x`x = 2:\quad 5 = -B,\quad B = -5`,
        x`x = 3:\quad 8 = 2C,\quad C = 4`,
      ],
      parts: [
        [x`\frac{1}{x-1}`, x`\log|x-1|`, LOG],
        [x`-\frac{5}{x-2}`, x`-5\log|x-2|`],
        [x`\frac{4}{x-3}`, x`4\log|x-3|`],
      ],
    },
  ),
  item(
    4,
    x`\frac{x}{(x-1)(x-2)(x-3)}`,
    x`\frac12\log|x-1|-2\log|x-2|+\frac32\log|x-3|`,
    "Three brackets",
    [3.25, 9],
    {
      form: x`\frac{x}{(x-1)(x-2)(x-3)} = \frac{A}{x-1}+\frac{B}{x-2}+\frac{C}{x-3}`,
      equal: "x = A(x-2)(x-3)+B(x-1)(x-3)+C(x-1)(x-2)",
      find: [
        x`x = 1:\quad 1 = 2A,\quad A = \frac12`,
        x`x = 2:\quad 2 = -B,\quad B = -2`,
        x`x = 3:\quad 3 = 2C,\quad C = \frac32`,
      ],
      parts: [
        [x`\frac{1}{2(x-1)}`, x`\frac12\log|x-1|`, LOG],
        [x`-\frac{2}{x-2}`, x`-2\log|x-2|`],
        [x`\frac{3}{2(x-3)}`, x`\frac32\log|x-3|`],
      ],
    },
  ),
  item(
    5,
    x`\frac{2x}{x^2+3x+2}`,
    x`4\log|x+2|-2\log|x+1|`,
    "Factorise first",
    [-0.7, 5],
    {
      factors: "x^2+3x+2 = (x+1)(x+2)",
      form: x`\frac{2x}{(x+1)(x+2)} = \frac{A}{x+1}+\frac{B}{x+2}`,
      equal: "2x = A(x+2)+B(x+1)",
      find: [x`x = -1:\quad A = -2`, x`x = -2:\quad -4 = -B,\quad B = 4`],
      parts: [
        [x`-\frac{2}{x+1}`, x`-2\log|x+1|`, LOG],
        [x`\frac{4}{x+2}`, x`4\log|x+2|`],
      ],
    },
  ),
  item(
    6,
    x`\frac{1-x^2}{x(1-2x)}`,
    x`\frac x2+\log|x|-\frac34\log|1-2x|`,
    "The top is too large: divide first",
    [0.62, 4],
    {
      divide: x`\frac{1-x^2}{x(1-2x)} = \frac12+\frac{2-x}{2x(1-2x)}`,
      form: x`\frac{2-x}{x(1-2x)} = \frac Ax+\frac{B}{1-2x}`,
      equal: "2-x = A(1-2x)+Bx",
      find: [
        x`x = 0:\quad A = 2`,
        x`x = \frac12:\quad \frac32 = \frac B2,\quad B = 3`,
      ],
      parts: [
        [x`\frac12`, x`\frac x2`],
        [x`\frac1x`, x`\log|x|`, "Half of the numbers: A becomes 1."],
        [
          x`\frac{3}{2(1-2x)}`,
          x`-\frac34\log|1-2x|`,
          x`The inside $1-2x$ gives the factor $-\frac12$.`,
        ],
      ],
    },
  ),
  item(
    7,
    x`\frac{x}{(x^2+1)(x-1)}`,
    x`\frac12\log|x-1|-\frac14\log(x^2+1)+\frac12\tan^{-1}x`,
    "A square that has no factors",
    [1.15, 7],
    {
      form: x`\frac{x}{(x^2+1)(x-1)} = \frac{A}{x-1}+\frac{Bx+C}{x^2+1}`,
      equal: "x = A(x^2+1)+(Bx+C)(x-1)",
      find: [
        x`x = 1:\quad 1 = 2A,\quad A = \frac12`,
        x`\text{compare } x^2:\quad 0 = A+B,\quad B = -\frac12`,
        x`x = 0:\quad 0 = A-C,\quad C = \frac12`,
      ],
      parts: [
        [x`\frac{1}{2(x-1)}`, x`\frac12\log|x-1|`, LOG],
        [
          x`-\frac{x}{2(x^2+1)}`,
          x`-\frac14\log(x^2+1)`,
          x`Put $t = x^2+1$. The derivative $2x$ gives one more factor $\frac12$.`,
        ],
        [x`\frac{1}{2(x^2+1)}`, x`\frac12\tan^{-1}x`],
      ],
      used: ["atan"],
    },
  ),
  item(
    8,
    x`\frac{x}{(x-1)^2(x+2)}`,
    x`\frac29\log\left|\frac{x-1}{x+2}\right|-\frac{1}{3(x-1)}`,
    "A bracket with a square",
    [1.4, 7],
    {
      form: x`\frac{x}{(x-1)^2(x+2)} = \frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{C}{x+2}`,
      equal: "x = A(x-1)(x+2)+B(x+2)+C(x-1)^2",
      find: [
        x`x = 1:\quad 1 = 3B,\quad B = \frac13`,
        x`x = -2:\quad -2 = 9C,\quad C = -\frac29`,
        x`\text{compare } x^2:\quad 0 = A+C,\quad A = \frac29`,
      ],
      parts: [
        [x`\frac{2}{9(x-1)}`, x`\frac29\log|x-1|`, LOG],
        [
          x`\frac{1}{3(x-1)^2}`,
          x`-\frac{1}{3(x-1)}`,
          "Write $(x-1)^{-2}$. The power rule gives $-(x-1)^{-1}$.",
        ],
        [x`-\frac{2}{9(x+2)}`, x`-\frac29\log|x+2|`],
      ],
      used: ["power"],
    },
  ),
  item(
    9,
    x`\frac{3x+5}{x^3-x^2-x+1}`,
    x`\frac12\log\left|\frac{x+1}{x-1}\right|-\frac{4}{x-1}`,
    "Factorise in groups",
    [1.5, 7],
    {
      factors: "x^3-x^2-x+1 = x^2(x-1)-(x-1) = (x-1)^2(x+1)",
      form: x`\frac{3x+5}{(x-1)^2(x+1)} = \frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{C}{x+1}`,
      equal: "3x+5 = A(x-1)(x+1)+B(x+1)+C(x-1)^2",
      find: [
        x`x = 1:\quad 8 = 2B,\quad B = 4`,
        x`x = -1:\quad 2 = 4C,\quad C = \frac12`,
        x`\text{compare } x^2:\quad 0 = A+C,\quad A = -\frac12`,
      ],
      parts: [
        [x`-\frac{1}{2(x-1)}`, x`-\frac12\log|x-1|`, LOG],
        [
          x`\frac{4}{(x-1)^2}`,
          x`-\frac{4}{x-1}`,
          "Power rule for $(x-1)^{-2}$.",
        ],
        [x`\frac{1}{2(x+1)}`, x`\frac12\log|x+1|`],
      ],
      used: ["power"],
    },
  ),
  item(
    10,
    x`\frac{2x-3}{(x^2-1)(2x+3)}`,
    x`\frac52\log|x+1|-\frac{1}{10}\log|x-1|-\frac{12}{5}\log|2x+3|`,
    "Three brackets, one with 2x",
    [1.12, 7],
    {
      factors: "x^2-1 = (x-1)(x+1)",
      form: x`\frac{2x-3}{(x-1)(x+1)(2x+3)} = \frac{A}{x-1}+\frac{B}{x+1}+\frac{C}{2x+3}`,
      equal: "2x-3 = A(x+1)(2x+3)+B(x-1)(2x+3)+C(x-1)(x+1)",
      find: [
        x`x = 1:\quad -1 = 10A,\quad A = -\frac{1}{10}`,
        x`x = -1:\quad -5 = -2B,\quad B = \frac52`,
        x`x = -\frac32:\quad -6 = \frac54C,\quad C = -\frac{24}{5}`,
      ],
      parts: [
        [x`-\frac{1}{10(x-1)}`, x`-\frac{1}{10}\log|x-1|`, LOG],
        [x`\frac{5}{2(x+1)}`, x`\frac52\log|x+1|`],
        [
          x`-\frac{24}{5(2x+3)}`,
          x`-\frac{12}{5}\log|2x+3|`,
          "The inside $2x+3$ means: divide by 2.",
        ],
      ],
    },
  ),
  item(
    11,
    x`\frac{5x}{(x+1)(x^2-4)}`,
    x`\frac53\log|x+1|-\frac52\log|x+2|+\frac56\log|x-2|`,
    "Three brackets",
    [2.2, 9],
    {
      factors: "x^2-4 = (x-2)(x+2)",
      form: x`\frac{5x}{(x+1)(x+2)(x-2)} = \frac{A}{x+1}+\frac{B}{x+2}+\frac{C}{x-2}`,
      equal: "5x = A(x+2)(x-2)+B(x+1)(x-2)+C(x+1)(x+2)",
      find: [
        x`x = -1:\quad -5 = -3A,\quad A = \frac53`,
        x`x = -2:\quad -10 = 4B,\quad B = -\frac52`,
        x`x = 2:\quad 10 = 12C,\quad C = \frac56`,
      ],
      parts: [
        [x`\frac{5}{3(x+1)}`, x`\frac53\log|x+1|`, LOG],
        [x`-\frac{5}{2(x+2)}`, x`-\frac52\log|x+2|`],
        [x`\frac{5}{6(x-2)}`, x`\frac56\log|x-2|`],
      ],
    },
  ),
  item(
    12,
    x`\frac{x^3+x+1}{x^2-1}`,
    x`\frac{x^2}{2}+\frac12\log|x+1|+\frac32\log|x-1|`,
    "The top is too large: divide first",
    [1.12, 4],
    {
      divide: x`\frac{x^3+x+1}{x^2-1} = x+\frac{2x+1}{(x-1)(x+1)}`,
      form: x`\frac{2x+1}{(x-1)(x+1)} = \frac{A}{x+1}+\frac{B}{x-1}`,
      equal: "2x+1 = A(x-1)+B(x+1)",
      find: [
        x`x = -1:\quad -1 = -2A,\quad A = \frac12`,
        x`x = 1:\quad 3 = 2B,\quad B = \frac32`,
      ],
      parts: [
        ["x", x`\frac{x^2}{2}`],
        [x`\frac{1}{2(x+1)}`, x`\frac12\log|x+1|`, LOG],
        [x`\frac{3}{2(x-1)}`, x`\frac32\log|x-1|`],
      ],
      used: ["power"],
    },
  ),
  item(
    13,
    x`\frac{2}{(1-x)(1+x^2)}`,
    x`-\log|x-1|+\frac12\log(1+x^2)+\tan^{-1}x`,
    "A square that has no factors",
    [-4, 0.85],
    {
      form: x`\frac{2}{(1-x)(1+x^2)} = \frac{A}{1-x}+\frac{Bx+C}{1+x^2}`,
      equal: "2 = A(1+x^2)+(Bx+C)(1-x)",
      find: [
        x`x = 1:\quad 2 = 2A,\quad A = 1`,
        x`\text{compare } x^2:\quad 0 = A-B,\quad B = 1`,
        x`x = 0:\quad 2 = A+C,\quad C = 1`,
      ],
      parts: [
        [x`\frac{1}{1-x}`, x`-\log|x-1|`, "The inside $1-x$ gives a minus."],
        [
          x`\frac{x}{1+x^2}`,
          x`\frac12\log(1+x^2)`,
          "Half of derivative over function.",
        ],
        [x`\frac{1}{1+x^2}`, x`\tan^{-1}x`],
      ],
      used: ["atan"],
    },
  ),
  item(
    14,
    x`\frac{3x-1}{(x+2)^2}`,
    x`3\log|x+2|+\frac{7}{x+2}`,
    "The same bracket two times",
    [-1.2, 5],
    {
      form: x`\frac{3x-1}{(x+2)^2} = \frac{A}{x+2}+\frac{B}{(x+2)^2}`,
      equal: "3x-1 = A(x+2)+B",
      find: [x`x = -2:\quad B = -7`, x`\text{compare } x:\quad A = 3`],
      parts: [
        [x`\frac{3}{x+2}`, x`3\log|x+2|`, LOG],
        [
          x`-\frac{7}{(x+2)^2}`,
          x`\frac{7}{x+2}`,
          "Power rule: minus times minus is plus.",
        ],
      ],
      used: ["power"],
    },
  ),
  item(
    15,
    x`\frac{1}{x^4-1}`,
    x`\frac14\log\left|\frac{x-1}{x+1}\right|-\frac12\tan^{-1}x`,
    "Two times difference of squares",
    [1.12, 4],
    {
      factors: "x^4-1 = (x^2-1)(x^2+1) = (x-1)(x+1)(x^2+1)",
      form: x`\frac{1}{(x-1)(x+1)(x^2+1)} = \frac{A}{x-1}+\frac{B}{x+1}+\frac{Cx+D}{x^2+1}`,
      equal: "1 = A(x+1)(x^2+1)+B(x-1)(x^2+1)+(Cx+D)(x^2-1)",
      find: [
        x`x = 1:\quad 1 = 4A,\quad A = \frac14`,
        x`x = -1:\quad 1 = -4B,\quad B = -\frac14`,
        x`\text{compare } x^3:\quad C = 0,\qquad x = 0:\quad D = -\frac12`,
      ],
      parts: [
        [x`\frac{1}{4(x-1)}`, x`\frac14\log|x-1|`, LOG],
        [x`-\frac{1}{4(x+1)}`, x`-\frac14\log|x+1|`],
        [x`-\frac{1}{2(x^2+1)}`, x`-\frac12\tan^{-1}x`],
      ],
      used: ["atan"],
    },
  ),
  road({
    n: 16,
    f: x`\frac{1}{x(x^n+1)}`,
    F: x`\frac1n\log\left|\frac{x^n}{x^n+1}\right|`,
    topic: "Use the hint: multiply with xⁿ⁻¹",
    title: "f(x) = 1/(x (xⁿ + 1)) for n = 2",
    ask: x`Integrate the rational function:
$$\frac{1}{x(x^n+1)}$$
[Hint: multiply numerator and denominator by $x^{n-1}$ and put $x^n = t$]`,
    look: { x: [0.35, 4], rest: { n: 2 } },
    plan: both(
      x`\frac1n\log\left|\frac{x^n}{x^n+1}\right|`,
      {
        t: "x^n",
        dt: "nx^{n-1}",
        g: x`\frac{1}{n\,t(t+1)}`,
        G: x`\frac1n\log\left|\frac{t}{t+1}\right|`,
        why: "Multiply top and bottom with $x^{n-1}$. Then the derivative of $x^n$ stands on top.",
        extra: [
          [
            "Multiply",
            x`$$\frac{x^{n-1}}{x^n(x^n+1)}dx = \frac{dt}{n\,t(t+1)}$$`,
          ],
        ],
        letters: [["n", "a fixed number"]],
      },
      [x`\frac{1}{t(t+1)} = \frac1t-\frac{1}{t+1}`],
    ),
  }),
  road({
    n: 17,
    f: x`\frac{\cos x}{(1-\sin x)(2-\sin x)}`,
    F: x`\log\left|\frac{2-\sin x}{1-\sin x}\right|`,
    topic: "Use the hint: put sin x = t",
    ask: x`Integrate the function:
$$\frac{\cos x}{(1-\sin x)(2-\sin x)}$$
[Hint: put $\sin x = t$]`,
    look: { x: [-1.6, 1.1] },
    plan: both(
      x`\log\left|\frac{2-\sin x}{1-\sin x}\right|`,
      {
        t: x`\sin x`,
        dt: x`\cos x`,
        g: x`\frac{1}{(1-t)(2-t)}`,
        G: x`\log\left|\frac{2-t}{1-t}\right|`,
        why: x`$\cos x$ on top is the derivative of $\sin x$.`,
      },
      [x`\frac{1}{(1-t)(2-t)} = \frac{1}{1-t}-\frac{1}{2-t}`],
    ),
  }),
  item(
    18,
    x`\frac{(x^2+1)(x^2+2)}{(x^2+3)(x^2+4)}`,
    x`x+\frac{2}{\sqrt3}\tan^{-1}\frac{x}{\sqrt3}-3\tan^{-1}\frac x2`,
    "Only x² occurs: call it y",
    [-5, 5],
    {
      before: [
        [
          "Write y for x²",
          x`This is only for splitting the fraction.
$$\frac{(y+1)(y+2)}{(y+3)(y+4)}$$`,
        ],
      ],
      divide: x`\frac{(y+1)(y+2)}{(y+3)(y+4)} = 1-\frac{4y+10}{(y+3)(y+4)}`,
      form: x`\frac{4y+10}{(y+3)(y+4)} = \frac{A}{y+3}+\frac{B}{y+4}`,
      equal: "4y+10 = A(y+4)+B(y+3)",
      find: [x`y = -3:\quad A = -2`, x`y = -4:\quad -6 = -B,\quad B = 6`],
      parts: [
        ["1", "x"],
        [
          x`\frac{2}{x^2+3}`,
          x`\frac{2}{\sqrt3}\tan^{-1}\frac{x}{\sqrt3}`,
          "Minus A is $+2$.",
        ],
        [x`-\frac{6}{x^2+4}`, x`-3\tan^{-1}\frac x2`, x`$6\cdot\frac12 = 3$`],
      ],
      used: ["atanA"],
    },
  ),
  road({
    n: 19,
    f: x`\frac{2x}{(x^2+1)(x^2+3)}`,
    F: x`\frac12\log\left(\frac{x^2+1}{x^2+3}\right)`,
    topic: "2x is the derivative of x²",
    ask: x`Integrate the rational function:
$$\frac{2x}{(x^2+1)(x^2+3)}$$`,
    look: { x: [-4, 4] },
    plan: both(
      x`\frac12\log\left(\frac{x^2+1}{x^2+3}\right)`,
      {
        t: "x^2",
        dt: "2x",
        g: x`\frac{1}{(t+1)(t+3)}`,
        G: x`\frac12\log\left|\frac{t+1}{t+3}\right|`,
        why: "$2x$ on top is the derivative of $x^2$, and below there is only $x^2$.",
      },
      [
        x`\frac{1}{(t+1)(t+3)} = \frac12\left[\frac{1}{t+1}-\frac{1}{t+3}\right]`,
      ],
    ),
  }),
  road({
    n: 20,
    f: x`\frac{1}{x(x^4-1)}`,
    F: x`\frac14\log\left|\frac{x^4-1}{x^4}\right|`,
    topic: "Multiply with x³",
    ask: x`Integrate the rational function:
$$\frac{1}{x(x^4-1)}$$`,
    look: { x: [1.06, 2.6] },
    plan: both(
      x`\frac14\log\left|\frac{x^4-1}{x^4}\right|`,
      {
        t: "x^4",
        dt: "4x^3",
        g: x`\frac{1}{4t(t-1)}`,
        G: x`\frac14\log\left|\frac{t-1}{t}\right|`,
        why: "Multiply top and bottom with $x^3$. Then the derivative of $x^4$ stands on top.",
        extra: [
          ["Multiply", x`$$\frac{x^3}{x^4(x^4-1)}dx = \frac{dt}{4t(t-1)}$$`],
        ],
      },
      [x`\frac{1}{t(t-1)} = \frac{1}{t-1}-\frac1t`],
    ),
  }),
  road({
    n: 21,
    f: x`\frac{1}{e^x-1}`,
    F: x`\log\left|\frac{e^x-1}{e^x}\right|`,
    topic: "Use the hint: put eˣ = t",
    ask: x`Integrate the function:
$$\frac{1}{e^x-1}$$
[Hint: put $e^x = t$]`,
    look: { x: [0.2, 3.4] },
    plan: both(
      x`\log\left|\frac{e^x-1}{e^x}\right|`,
      {
        t: "e^x",
        dt: "e^x",
        g: x`\frac{1}{t(t-1)}`,
        G: x`\log\left|\frac{t-1}{t}\right|`,
        why: x`With $t = e^x$ is $dt = e^x\,dx = t\,dx$. So $dx = \frac{dt}{t}$.`,
        extra: [["Write dx with t", x`$$dx = \frac{dt}{t}$$`]],
      },
      [x`\frac{1}{t(t-1)} = \frac{1}{t-1}-\frac1t`],
    ),
  }),
  road({
    n: 22,
    f: x`\frac{x}{(x-1)(x-2)}`,
    F: x`\log\left|\frac{(x-2)^2}{x-1}\right|`,
    topic: "Two brackets, one logarithm",
    ask: x`$\displaystyle\int\frac{x\,dx}{(x-1)(x-2)}$ equals`,
    options: [
      x`(A) $\log\left|\frac{(x-1)^2}{x-2}\right|+C$`,
      x`(B) $\log\left|\frac{(x-2)^2}{x-1}\right|+C$`,
      x`(C) $\log\left|\left(\frac{x-1}{x-2}\right)^2\right|+C$`,
      x`(D) $\log|(x-1)(x-2)|+C$`,
    ],
    look: { x: [2.2, 8] },
    plan: fractions(x`\log\left|\frac{(x-2)^2}{x-1}\right|`, {
      form: x`\frac{x}{(x-1)(x-2)} = \frac{A}{x-1}+\frac{B}{x-2}`,
      equal: "x = A(x-2)+B(x-1)",
      find: [x`x = 1:\quad 1 = -A,\quad A = -1`, x`x = 2:\quad B = 2`],
      parts: [
        [x`-\frac{1}{x-1}`, x`-\log|x-1|`, LOG],
        [x`\frac{2}{x-2}`, x`2\log|x-2|`],
      ],
      close: [
        "Put the logarithms together",
        x`$$2\log|x-2|-\log|x-1| = \log\left|\frac{(x-2)^2}{x-1}\right|$$
Answer **(B)**.`,
      ],
    }),
    answer: x`(B) $\log\left|\frac{(x-2)^2}{x-1}\right|+C$`,
  }),
  road({
    n: 23,
    f: x`\frac{1}{x(x^2+1)}`,
    F: x`\log|x|-\frac12\log(x^2+1)`,
    topic: "One bracket and one square",
    ask: x`$\displaystyle\int\frac{dx}{x(x^2+1)}$ equals`,
    options: [
      x`(A) $\log|x|-\frac12\log(x^2+1)+C$`,
      x`(B) $\log|x|+\frac12\log(x^2+1)+C$`,
      x`(C) $-\log|x|+\frac12\log(x^2+1)+C$`,
      x`(D) $\frac12\log|x|+\log(x^2+1)+C$`,
    ],
    look: { x: [0.3, 4] },
    plan: fractions(x`\log|x|-\frac12\log(x^2+1)`, {
      form: x`\frac{1}{x(x^2+1)} = \frac Ax+\frac{Bx+C}{x^2+1}`,
      equal: "1 = A(x^2+1)+(Bx+C)x",
      find: [
        x`x = 0:\quad A = 1`,
        x`\text{compare } x^2:\quad 0 = A+B,\quad B = -1`,
        x`\text{compare } x:\quad C = 0`,
      ],
      parts: [
        [x`\frac1x`, x`\log|x|`],
        [
          x`-\frac{x}{x^2+1}`,
          x`-\frac12\log(x^2+1)`,
          "Half of derivative over function.",
        ],
      ],
    }),
    answer: x`(A) $\log|x|-\frac12\log(x^2+1)+C$`,
  }),
];
