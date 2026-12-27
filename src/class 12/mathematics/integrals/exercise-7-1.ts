import type { Question } from "../shared/exercises";
import { road, sumOf, type Part, type Step } from "./ways";

const x = String.raw;
const half: Step = [
  "Write roots as powers",
  x`$$\sqrt x = x^{\frac12},\quad \frac{1}{\sqrt x} = x^{-\frac12}$$`,
];
const inspect = (f: string) =>
  `Find an anti derivative (or integral) of the following function by the method of inspection.\n$$${f}$$`;
const find = (f: string) => x`Find the integral:
$$\int${/[+-]/.test(f.replace(/\{[^{}]*\}|\([^()]*\)/g, "")) ? `\\left(${f}\\right)` : ` ${f}\\,`}dx$$`;
const plain = (
  F: string,
  parts: Part[],
  more: Parameters<typeof sumOf>[2] = {},
) => sumOf(F, parts, more);

export const questions71: Question[] = [
  road({
    n: 1,
    f: x`\sin 2x`,
    F: x`-\frac12\cos 2x`,
    topic: "Find a road with the slope sin 2x",
    ask: inspect(x`\sin 2x`),
    look: { x: [-1, 5] },
    plan: plain(
      x`-\frac12\cos 2x`,
      [
        [
          x`\sin 2x`,
          x`-\frac12\cos 2x`,
          "Think: the derivative of $\\cos 2x$ is $-2\\sin 2x$. We want only $\\sin 2x$. So multiply with $-\\frac12$.",
        ],
      ],
      { used: ["sin", "inside"] },
    ),
    answer: x`$-\frac12\cos 2x$ (or with $+C$)`,
  }),
  road({
    n: 2,
    f: x`\cos 3x`,
    F: x`\frac13\sin 3x`,
    topic: "Find a road with the slope cos 3x",
    ask: inspect(x`\cos 3x`),
    look: { x: [-1, 3.4] },
    plan: plain(
      x`\frac13\sin 3x`,
      [
        [
          x`\cos 3x`,
          x`\frac13\sin 3x`,
          "Think: the derivative of $\\sin 3x$ is $3\\cos 3x$. We want only $\\cos 3x$. So divide by 3.",
        ],
      ],
      { used: ["cos", "inside"] },
    ),
    answer: x`$\frac13\sin 3x$ (or with $+C$)`,
  }),
  road({
    n: 3,
    f: "e^{2x}",
    F: x`\frac12e^{2x}`,
    topic: "Steeper and steeper",
    ask: inspect("e^{2x}"),
    look: { x: [-1.6, 0.9] },
    plan: plain(
      x`\frac12e^{2x}`,
      [
        [
          "e^{2x}",
          x`\frac12e^{2x}`,
          "Think: the derivative of $e^{2x}$ is $2e^{2x}$. So divide by 2.",
        ],
      ],
      { used: ["exp", "inside"] },
    ),
    answer: x`$\frac12e^{2x}$ (or with $+C$)`,
  }),
  road({
    n: 4,
    f: "(ax+b)^2",
    F: x`\frac{1}{3a}(ax+b)^3`,
    topic: "A bracket with a square",
    ask: inspect("(ax+b)^2"),
    title: "f(x) = (ax + b)² for a = 1 and b = 1",
    look: { x: [-3.2, 1.2], rest: { a: 1, b: 1 } },
    plan: plain(
      x`\frac{1}{3a}(ax+b)^3`,
      [
        [
          "(ax+b)^2",
          x`\frac{1}{3a}(ax+b)^3`,
          "Think: the derivative of $(ax+b)^3$ is $3a(ax+b)^2$. So divide by $3a$.",
        ],
      ],
      {
        used: ["power", "inside"],
        letters: [["a,\\ b", "fixed numbers, and a is not 0"]],
      },
    ),
    answer: x`$\frac{1}{3a}(ax+b)^3$ (or with $+C$)`,
  }),
  road({
    n: 5,
    f: x`\sin 2x-4e^{3x}`,
    F: x`-\frac12\cos 2x-\frac43e^{3x}`,
    topic: "A wave and a cliff",
    ask: inspect(x`\sin 2x-4e^{3x}`),
    look: { x: [-3.4, 0.25] },
    plan: plain(
      x`-\frac12\cos 2x-\frac43e^{3x}`,
      [
        [
          x`\sin 2x`,
          x`-\frac12\cos 2x`,
          "The derivative of $\\cos 2x$ is $-2\\sin 2x$.",
        ],
        [
          "-4e^{3x}",
          x`-\frac43e^{3x}`,
          "The derivative of $e^{3x}$ is $3e^{3x}$. So divide by 3.",
        ],
      ],
      { used: ["sin", "exp", "inside"] },
    ),
    answer: x`$-\frac12\cos 2x-\frac43e^{3x}$ (or with $+C$)`,
  }),
  road({
    n: 6,
    f: "4e^{3x}+1",
    F: x`\frac43e^{3x}+x`,
    topic: "The number 1 gives x",
    ask: find("4e^{3x}+1"),
    look: { x: [-2.4, 0.35] },
    plan: plain(
      x`\frac43e^{3x}+x`,
      [
        ["4e^{3x}", x`\frac43e^{3x}`, "The inside $3x$ means: divide by 3."],
        ["1", "x", "The derivative of $x$ is 1."],
      ],
      { used: ["exp", "inside"] },
    ),
  }),
  road({
    n: 7,
    f: x`x^2\left(1-\frac{1}{x^2}\right)`,
    F: x`\frac{x^3}{3}-x`,
    topic: "Multiply first",
    ask: find(x`x^2\left(1-\frac{1}{x^2}\right)`),
    look: { x: [-2.2, 2.25] },
    plan: plain(
      x`\frac{x^3}{3}-x`,
      [
        ["x^2", x`\frac{x^3}{3}`, "Make the power 1 larger, then divide by 3."],
        ["-1", "-x"],
      ],
      {
        first: [
          ["Multiply first", x`$$x^2\left(1-\frac{1}{x^2}\right) = x^2-1$$`],
        ],
        used: ["power"],
      },
    ),
  }),
  road({
    n: 8,
    f: "ax^2+bx+c",
    F: x`\frac{ax^3}{3}+\frac{bx^2}{2}+cx`,
    topic: "Three parts with letters",
    ask: find("ax^2+bx+c"),
    title: "f(x) = ax² + bx + c for a = 1, b = −1, c = −1",
    look: { x: [-1.9, 2.6], rest: { a: 1, b: -1, c: -1 } },
    plan: plain(
      x`\frac{ax^3}{3}+\frac{bx^2}{2}+cx`,
      [
        ["ax^2", x`\frac{ax^3}{3}`, "The number $a$ stays in front."],
        ["bx", x`\frac{bx^2}{2}`],
        ["c", "cx", "A fixed number gives number times x."],
      ],
      { used: ["power"], letters: [["a,\\ b,\\ c", "fixed numbers"]] },
    ),
  }),
  road({
    n: 9,
    f: "2x^2+e^x",
    F: x`\frac23x^3+e^x`,
    topic: "A square and the exponential function",
    ask: find("2x^2+e^x"),
    look: { x: [-2, 1.7] },
    plan: plain(
      x`\frac23x^3+e^x`,
      [
        ["2x^2", x`\frac23x^3`, "Power 3, divided by 3. The 2 stays."],
        ["e^x", "e^x"],
      ],
      { used: ["power", "exp"] },
    ),
  }),
  road({
    n: 10,
    f: x`\left(\sqrt x-\frac{1}{\sqrt x}\right)^2`,
    F: x`\frac{x^2}{2}+\log|x|-2x`,
    topic: "Open the square first",
    ask: find(x`\left(\sqrt x-\frac{1}{\sqrt x}\right)^2`),
    look: { x: [0.22, 3.6] },
    plan: plain(
      x`\frac{x^2}{2}+\log|x|-2x`,
      [
        ["x", x`\frac{x^2}{2}`],
        [
          x`\frac1x`,
          x`\log|x|`,
          "The power would be −1. This is the special case: logarithm.",
        ],
        ["-2", "-2x"],
      ],
      {
        first: [
          [
            "Open the square",
            x`Use $(a-b)^2 = a^2-2ab+b^2$. The middle part is $2\cdot\sqrt x\cdot\frac{1}{\sqrt x} = 2$.
$$\left(\sqrt x-\frac{1}{\sqrt x}\right)^2 = x-2+\frac1x$$`,
          ],
        ],
        used: ["power", "inv"],
      },
    ),
  }),
  road({
    n: 11,
    f: x`\frac{x^3+5x^2-4}{x^2}`,
    F: x`\frac{x^2}{2}+5x+\frac4x`,
    topic: "Divide every part",
    ask: find(x`\frac{x^3+5x^2-4}{x^2}`),
    look: { x: [0.45, 3] },
    plan: plain(
      x`\frac{x^2}{2}+5x+\frac4x`,
      [
        ["x", x`\frac{x^2}{2}`],
        ["5", "5x"],
        [
          x`-\frac{4}{x^2}`,
          x`\frac4x`,
          x`Write $-4x^{-2}$. The new power is $-1$: $-4\cdot\frac{x^{-1}}{-1} = \frac4x$.`,
        ],
      ],
      {
        first: [
          [
            "Divide every part by x²",
            x`$$\frac{x^3+5x^2-4}{x^2} = x+5-\frac{4}{x^2}$$`,
          ],
        ],
        used: ["power"],
      },
    ),
  }),
  road({
    n: 12,
    f: x`\frac{x^3+3x+4}{\sqrt x}`,
    F: x`\frac27x^{\frac72}+2x^{\frac32}+8\sqrt x`,
    topic: "Divide by a root",
    ask: find(x`\frac{x^3+3x+4}{\sqrt x}`),
    look: { x: [0.05, 2.4] },
    plan: plain(
      x`\frac27x^{\frac72}+2x^{\frac32}+8\sqrt x`,
      [
        [
          x`x^{\frac52}`,
          x`\frac27x^{\frac72}`,
          x`$\frac52+1 = \frac72$. Dividing by $\frac72$ is the same as multiplying with $\frac27$.`,
        ],
        [x`3x^{\frac12}`, x`2x^{\frac32}`, x`$3\cdot\frac23 = 2$`],
        [x`4x^{-\frac12}`, x`8\sqrt x`, x`$4\cdot 2 = 8$`],
      ],
      {
        first: [
          half,
          [
            "Divide every part",
            x`$$\frac{x^3+3x+4}{\sqrt x} = x^{\frac52}+3x^{\frac12}+4x^{-\frac12}$$`,
          ],
        ],
        used: ["power"],
      },
    ),
  }),
  road({
    n: 13,
    f: x`\frac{x^3-x^2+x-1}{x-1}`,
    F: x`\frac{x^3}{3}+x`,
    topic: "Something cancels",
    ask: find(x`\frac{x^3-x^2+x-1}{x-1}`),
    look: { x: [-2, 2.03] },
    plan: plain(
      x`\frac{x^3}{3}+x`,
      [
        ["x^2", x`\frac{x^3}{3}`],
        ["1", "x"],
      ],
      {
        first: [
          [
            "Factorise the top",
            x`$$x^3-x^2+x-1 = x^2(x-1)+(x-1)$$
$$= (x-1)(x^2+1)$$`,
          ],
          ["Cancel x − 1", x`$$\frac{(x-1)(x^2+1)}{x-1} = x^2+1$$`],
        ],
        used: ["power"],
      },
    ),
  }),
  road({
    n: 14,
    f: x`(1-x)\sqrt x`,
    F: x`\frac23x^{\frac32}-\frac25x^{\frac52}`,
    topic: "Multiply with a root",
    ask: find(x`(1-x)\sqrt x`),
    look: { x: [0, 2.4] },
    plan: plain(
      x`\frac23x^{\frac32}-\frac25x^{\frac52}`,
      [
        [x`x^{\frac12}`, x`\frac23x^{\frac32}`],
        [x`-x^{\frac32}`, x`-\frac25x^{\frac52}`],
      ],
      {
        first: [
          half,
          [
            "Multiply",
            x`$x\cdot x^{\frac12} = x^{\frac32}$.
$$(1-x)\sqrt x = x^{\frac12}-x^{\frac32}$$`,
          ],
        ],
        used: ["power"],
      },
    ),
  }),
  road({
    n: 15,
    f: x`\sqrt x(3x^2+2x+3)`,
    F: x`\frac67x^{\frac72}+\frac45x^{\frac52}+2x^{\frac32}`,
    topic: "Three powers with fractions",
    ask: find(x`\sqrt x(3x^2+2x+3)`),
    look: { x: [0, 2] },
    plan: plain(
      x`\frac67x^{\frac72}+\frac45x^{\frac52}+2x^{\frac32}`,
      [
        [x`3x^{\frac52}`, x`\frac67x^{\frac72}`, x`$3\cdot\frac27 = \frac67$`],
        [x`2x^{\frac32}`, x`\frac45x^{\frac52}`, x`$2\cdot\frac25 = \frac45$`],
        [x`3x^{\frac12}`, x`2x^{\frac32}`, x`$3\cdot\frac23 = 2$`],
      ],
      {
        first: [
          half,
          [
            "Multiply",
            x`$$\sqrt x(3x^2+2x+3) = 3x^{\frac52}+2x^{\frac32}+3x^{\frac12}$$`,
          ],
        ],
        used: ["power"],
      },
    ),
  }),
  road({
    n: 16,
    f: x`2x-3\cos x+e^x`,
    F: x`x^2-3\sin x+e^x`,
    topic: "Three easy parts",
    ask: find(x`2x-3\cos x+e^x`),
    look: { x: [-3.4, 1.9] },
    plan: plain(
      x`x^2-3\sin x+e^x`,
      [
        ["2x", "x^2"],
        [x`-3\cos x`, x`-3\sin x`],
        ["e^x", "e^x"],
      ],
      { used: ["power", "cos", "exp"] },
    ),
  }),
  road({
    n: 17,
    f: x`2x^2-3\sin x+5\sqrt x`,
    F: x`\frac23x^3+3\cos x+\frac{10}{3}x^{\frac32}`,
    topic: "Three easy parts",
    ask: find(x`2x^2-3\sin x+5\sqrt x`),
    look: { x: [0, 3] },
    plan: plain(
      x`\frac23x^3+3\cos x+\frac{10}{3}x^{\frac32}`,
      [
        ["2x^2", x`\frac23x^3`],
        [x`-3\sin x`, x`3\cos x`, "Minus times minus is plus."],
        [
          x`5\sqrt x`,
          x`\frac{10}{3}x^{\frac32}`,
          x`$5\cdot\frac23 = \frac{10}{3}$`,
        ],
      ],
      { used: ["power", "sin"] },
    ),
  }),
  road({
    n: 18,
    f: x`\sec x(\sec x+\tan x)`,
    F: x`\tan x+\sec x`,
    topic: "Multiply, then the table",
    ask: find(x`\sec x(\sec x+\tan x)`),
    look: { x: [-1.35, 1.05] },
    plan: plain(
      x`\tan x+\sec x`,
      [
        [x`\sec^2x`, x`\tan x`],
        [x`\sec x\tan x`, x`\sec x`],
      ],
      {
        first: [
          ["Multiply", x`$$\sec x(\sec x+\tan x) = \sec^2x+\sec x\tan x$$`],
        ],
        used: ["sec2", "sectan"],
      },
    ),
  }),
  road({
    n: 19,
    f: x`\frac{\sec^2x}{\csc^2x}`,
    F: x`\tan x-x`,
    topic: "Turn it into a tangent",
    ask: x`Find the integral:
$$\int\frac{\sec^2x}{\text{cosec}^2x}\,dx$$`,
    look: { x: [-1.2, 1.2] },
    plan: plain(
      x`\tan x-x`,
      [
        [x`\sec^2x`, x`\tan x`],
        ["-1", "-x"],
      ],
      {
        first: [
          [
            "Use sine and cosine",
            x`$$\frac{\sec^2x}{\text{cosec}^2x} = \frac{\sin^2x}{\cos^2x} = \tan^2x$$`,
          ],
          ["Use the rule for tan²", x`$$\tan^2x = \sec^2x-1$$`],
        ],
        used: ["tan2", "sec2"],
      },
    ),
  }),
  road({
    n: 20,
    f: x`\frac{2-3\sin x}{\cos^2x}`,
    F: x`2\tan x-3\sec x`,
    topic: "Split the fraction",
    ask: find(x`\frac{2-3\sin x}{\cos^2x}`),
    look: { x: [-1.15, 1.2] },
    plan: plain(
      x`2\tan x-3\sec x`,
      [
        [x`2\sec^2x`, x`2\tan x`],
        [x`-3\sec x\tan x`, x`-3\sec x`],
      ],
      {
        first: [
          [
            "Split the fraction",
            x`$$\frac{2}{\cos^2x}-\frac{3\sin x}{\cos^2x}$$
$$= 2\sec^2x-3\sec x\tan x$$`,
          ],
        ],
        used: ["sec2", "sectan"],
      },
    ),
  }),
  road({
    n: 21,
    f: x`\sqrt x+\frac{1}{\sqrt x}`,
    F: x`\frac23x^{\frac32}+2x^{\frac12}`,
    topic: "Two roots",
    ask: x`The anti derivative of $\left(\sqrt x+\frac{1}{\sqrt x}\right)$ equals`,
    options: [
      x`(A) $\frac13x^{\frac13}+2x^{\frac12}+C$`,
      x`(B) $\frac23x^{\frac23}+\frac12x^2+C$`,
      x`(C) $\frac23x^{\frac32}+2x^{\frac12}+C$`,
      x`(D) $\frac32x^{\frac32}+\frac12x^{\frac12}+C$`,
    ],
    look: { x: [0.05, 4] },
    plan: plain(
      x`\frac23x^{\frac32}+2x^{\frac12}`,
      [
        [x`x^{\frac12}`, x`\frac23x^{\frac32}`],
        [
          x`x^{-\frac12}`,
          x`2x^{\frac12}`,
          x`$-\frac12+1 = \frac12$. Dividing by $\frac12$ means times 2.`,
        ],
      ],
      { first: [half], used: ["power"] },
    ),
    answer: x`(C) $\frac23x^{\frac32}+2x^{\frac12}+C$`,
  }),
  road({
    n: 22,
    f: x`4x^3-\frac{3}{x^4}`,
    F: x`x^4+\frac{1}{x^3}-\frac{129}{8}`,
    topic: "The road must go through a given point",
    ask: x`If $\frac{d}{dx}f(x) = 4x^3-\frac{3}{x^4}$ such that $f(2) = 0$, then $f(x)$ is`,
    title: "The road with the height 0 at x = 2",
    options: [
      x`(A) $x^4+\frac{1}{x^3}-\frac{129}{8}$`,
      x`(B) $x^3+\frac{1}{x^4}+\frac{129}{8}$`,
      x`(C) $x^4+\frac{1}{x^3}+\frac{129}{8}$`,
      x`(D) $x^3+\frac{1}{x^4}-\frac{129}{8}$`,
    ],
    look: { x: [0.55, 2.3], first: 2 },
    plan: (() => {
      const plan = plain(
        x`x^4+\frac{1}{x^3}`,
        [
          ["4x^3", "x^4"],
          [
            x`-\frac{3}{x^4}`,
            x`\frac{1}{x^3}`,
            x`Write $-3x^{-4}$. Then $-3\cdot\frac{x^{-3}}{-3} = x^{-3}$.`,
          ],
        ],
        {
          used: ["power"],
          letters: [["f(2) = 0", "the road has the height 0 at $x = 2$"]],
        },
      );
      const find = {
        title: "Find C with f(2) = 0",
        text: x`$$2^4+\frac{1}{2^3}+C = 0$$
$$C = -16-\frac18 = -\frac{129}{8}$$
So $f(x) = x^4+\frac{1}{x^3}-\frac{129}{8}$. Answer **(A)**.`,
        at: 2,
      };
      return {
        ...plan,
        way: {
          ...plan.way,
          steps: [...plan.way.steps, find],
          detail: {
            ...plan.way.detail!,
            steps: [...plan.way.detail!.steps, find],
          },
        },
      };
    })(),
    answer: x`(A) $x^4+\frac{1}{x^3}-\frac{129}{8}$`,
  }),
];
