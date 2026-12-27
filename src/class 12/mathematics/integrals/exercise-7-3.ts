import type { Question } from "../shared/exercises";
import { road, sumOf, swap, type Pair } from "./ways";

const x = String.raw;
const HALF1: Pair = [
  x`\sin^2A = \frac{1-\cos 2A}{2},\quad \cos^2A = \frac{1+\cos 2A}{2}`,
  "A square becomes a double angle.",
];
const SC: Pair = [
  x`\sin A\cos B = \frac12\left[\sin(A+B)+\sin(A-B)\right]`,
  "A product becomes a sum.",
];
const CC: Pair = [
  x`\cos A\cos B = \frac12\left[\cos(A+B)+\cos(A-B)\right]`,
  "A product becomes a sum.",
];
const SS: Pair = [
  x`\sin A\sin B = \frac12\left[\cos(A-B)-\cos(A+B)\right]`,
  "A product becomes a sum.",
];
const HALFTAN: Pair = [
  x`1+\cos x = 2\cos^2\frac x2,\quad 1-\cos x = 2\sin^2\frac x2`,
  "Half angle formulas.",
];
const rule = "Use a formula for the product";
const NAME = "Change it with a formula first";

export const questions73: Question[] = [
  road({
    n: 1,
    f: x`\sin^2(2x+5)`,
    F: x`\frac x2-\frac18\sin(4x+10)`,
    topic: "A square becomes a double angle",
    look: { x: [-3, 1] },
    plan: sumOf(
      x`\frac x2-\frac18\sin(4x+10)`,
      [
        [x`\frac12`, x`\frac x2`],
        [
          x`-\frac12\cos(4x+10)`,
          x`-\frac18\sin(4x+10)`,
          "The inside $4x+10$ means: divide by 4.",
        ],
      ],
      {
        name: NAME,
        first: [
          ["Remove the square", x`$$\sin^2(2x+5) = \frac{1-\cos(4x+10)}{2}$$`],
        ],
        used: [HALF1, "cos", "inside"],
      },
    ),
  }),
  road({
    n: 2,
    f: x`\sin 3x\cos 4x`,
    F: x`-\frac{1}{14}\cos 7x+\frac12\cos x`,
    topic: "A product becomes a sum",
    look: { x: [-1.6, 3] },
    plan: sumOf(
      x`-\frac{1}{14}\cos 7x+\frac12\cos x`,
      [
        [
          x`\frac12\sin 7x`,
          x`-\frac{1}{14}\cos 7x`,
          "The inside $7x$ means: divide by 7.",
        ],
        [x`-\frac12\sin x`, x`\frac12\cos x`, "Minus times minus is plus."],
      ],
      {
        name: NAME,
        first: [
          [
            rule,
            x`$3x+4x = 7x$ and $3x-4x = -x$. Also $\sin(-x) = -\sin x$.
$$\sin 3x\cos 4x = \frac12\left[\sin 7x-\sin x\right]$$`,
          ],
        ],
        used: [SC, "sin", "inside"],
      },
    ),
  }),
  road({
    n: 3,
    f: x`\cos 2x\cos 4x\cos 6x`,
    F: x`\frac14\left[\frac{\sin 12x}{12}+x+\frac{\sin 8x}{8}+\frac{\sin 4x}{4}\right]`,
    topic: "Three cosines, two times the formula",
    look: { x: [-0.5, 2.1] },
    plan: sumOf(
      x`\frac14\left[\frac{\sin 12x}{12}+x+\frac{\sin 8x}{8}+\frac{\sin 4x}{4}\right]`,
      [
        [x`\frac14`, x`\frac x4`],
        [x`\frac14\cos 12x`, x`\frac{\sin 12x}{48}`],
        [x`\frac14\cos 8x`, x`\frac{\sin 8x}{32}`],
        [x`\frac14\cos 4x`, x`\frac{\sin 4x}{16}`],
      ],
      {
        name: NAME,
        first: [
          [
            "Take two of them",
            x`$$\cos 2x\cos 4x = \frac12\left[\cos 6x+\cos 2x\right]$$`,
          ],
          [
            "Multiply with cos 6x",
            x`$$\frac12\left[\cos^26x+\cos 2x\cos 6x\right]$$
$$= \frac14\left[1+\cos 12x+\cos 8x+\cos 4x\right]$$`,
          ],
        ],
        used: [CC, HALF1, "cos", "inside"],
      },
    ),
  }),
  road({
    n: 4,
    f: x`\sin^3(2x+1)`,
    F: x`-\frac12\cos(2x+1)+\frac16\cos^3(2x+1)`,
    topic: "Keep one sine for dt",
    look: { x: [-2, 2.4] },
    plan: swap(x`-\frac12\cos(2x+1)+\frac16\cos^3(2x+1)`, {
      t: x`\cos(2x+1)`,
      dt: x`-2\sin(2x+1)`,
      g: x`-\frac12(1-t^2)`,
      G: x`-\frac t2+\frac{t^3}{6}`,
      why: "The power 3 is odd. Keep one sine for $dt$. Change the other two into cosines.",
      extra: [
        [
          "Change two sines",
          x`$$\sin^3(2x+1) = \left(1-\cos^2(2x+1)\right)\sin(2x+1)$$`,
        ],
      ],
      used: ["one", "power"],
    }),
  }),
  road({
    n: 5,
    f: x`\sin^3x\cos^3x`,
    F: x`\frac16\cos^6x-\frac14\cos^4x`,
    topic: "Keep one sine for dt",
    look: { x: [-1.7, 3.4] },
    plan: swap(x`\frac16\cos^6x-\frac14\cos^4x`, {
      t: x`\cos x`,
      dt: x`-\sin x`,
      g: x`-(1-t^2)t^3`,
      G: x`\frac{t^6}{6}-\frac{t^4}{4}`,
      why: "Both powers are odd. Keep one sine for $dt$, and change the other two into cosines.",
      extra: [
        ["Change two sines", x`$$\sin^3x\cos^3x = (1-\cos^2x)\cos^3x\sin x$$`],
      ],
      used: ["one", "power"],
    }),
  }),
  road({
    n: 6,
    f: x`\sin x\sin 2x\sin 3x`,
    F: x`\frac14\left[\frac16\cos 6x-\frac14\cos 4x-\frac12\cos 2x\right]`,
    topic: "Three sines, two times the formula",
    look: { x: [-1.4, 3.3] },
    plan: sumOf(
      x`\frac14\left[\frac16\cos 6x-\frac14\cos 4x-\frac12\cos 2x\right]`,
      [
        [x`\frac14\sin 2x`, x`-\frac18\cos 2x`],
        [x`\frac14\sin 4x`, x`-\frac{1}{16}\cos 4x`],
        [x`-\frac14\sin 6x`, x`\frac{1}{24}\cos 6x`],
      ],
      {
        name: NAME,
        first: [
          [
            "Take two of them",
            x`$$\sin x\sin 2x = \frac12\left[\cos x-\cos 3x\right]$$`,
          ],
          [
            "Multiply with sin 3x",
            x`$$\frac12\left[\sin 3x\cos x-\sin 3x\cos 3x\right]$$
$$= \frac14\left[\sin 4x+\sin 2x-\sin 6x\right]$$`,
          ],
        ],
        used: [SS, SC, "sin", "inside"],
      },
    ),
  }),
  road({
    n: 7,
    f: x`\sin 4x\sin 8x`,
    F: x`\frac12\left[\frac14\sin 4x-\frac{1}{12}\sin 12x\right]`,
    topic: "A product becomes a difference",
    look: { x: [-0.8, 1.6] },
    plan: sumOf(
      x`\frac12\left[\frac14\sin 4x-\frac{1}{12}\sin 12x\right]`,
      [
        [x`\frac12\cos 4x`, x`\frac18\sin 4x`],
        [x`-\frac12\cos 12x`, x`-\frac{1}{24}\sin 12x`],
      ],
      {
        name: NAME,
        first: [
          [rule, x`$$\sin 4x\sin 8x = \frac12\left[\cos 4x-\cos 12x\right]$$`],
        ],
        used: [SS, "cos", "inside"],
      },
    ),
  }),
  road({
    n: 8,
    f: x`\frac{1-\cos x}{1+\cos x}`,
    F: x`2\tan\frac x2-x`,
    topic: "Half angles",
    look: { x: [-2.4, 2.4] },
    plan: sumOf(
      x`2\tan\frac x2-x`,
      [
        [
          x`\sec^2\frac x2`,
          x`2\tan\frac x2`,
          x`The inside $\frac x2$ means: divide by $\frac12$, so times 2.`,
        ],
        ["-1", "-x"],
      ],
      {
        name: NAME,
        first: [
          [
            "Use half angles",
            x`$$\frac{2\sin^2\frac x2}{2\cos^2\frac x2} = \tan^2\frac x2$$`,
          ],
          ["Change tan²", x`$$\tan^2\frac x2 = \sec^2\frac x2-1$$`],
        ],
        used: [HALFTAN, "tan2", "sec2", "inside"],
      },
    ),
  }),
  road({
    n: 9,
    f: x`\frac{\cos x}{1+\cos x}`,
    F: x`x-\tan\frac x2`,
    topic: "Add 1 and take it away",
    look: { x: [-2.4, 2.4] },
    plan: sumOf(
      x`x-\tan\frac x2`,
      [
        ["1", "x"],
        [
          x`-\frac12\sec^2\frac x2`,
          x`-\tan\frac x2`,
          x`$-\frac12\cdot 2\tan\frac x2$`,
        ],
      ],
      {
        name: NAME,
        first: [
          [
            "Add 1 and take it away",
            x`$$\frac{(1+\cos x)-1}{1+\cos x} = 1-\frac{1}{1+\cos x}$$`,
          ],
          [
            "Use the half angle",
            x`$$1-\frac{1}{2\cos^2\frac x2} = 1-\frac12\sec^2\frac x2$$`,
          ],
        ],
        used: [HALFTAN, "sec2", "inside"],
      },
    ),
  }),
  road({
    n: 10,
    f: x`\sin^4x`,
    F: x`\frac{3x}{8}-\frac14\sin 2x+\frac{1}{32}\sin 4x`,
    topic: "Two times the square formula",
    look: { x: [-1, 5] },
    plan: sumOf(
      x`\frac{3x}{8}-\frac14\sin 2x+\frac{1}{32}\sin 4x`,
      [
        [x`\frac38`, x`\frac{3x}{8}`],
        [x`-\frac12\cos 2x`, x`-\frac14\sin 2x`],
        [x`\frac18\cos 4x`, x`\frac{1}{32}\sin 4x`],
      ],
      {
        name: NAME,
        first: [
          [
            "Square of a square",
            x`$$\sin^4x = \left(\frac{1-\cos 2x}{2}\right)^2 = \frac14(1-2\cos 2x+\cos^22x)$$`,
          ],
          [
            "Remove the last square",
            x`$$\cos^22x = \frac{1+\cos 4x}{2}$$
$$\sin^4x = \frac38-\frac12\cos 2x+\frac18\cos 4x$$`,
          ],
        ],
        used: [HALF1, "cos", "inside"],
      },
    ),
  }),
  road({
    n: 11,
    f: x`\cos^42x`,
    F: x`\frac{3x}{8}+\frac18\sin 4x+\frac{1}{64}\sin 8x`,
    topic: "Two times the square formula",
    look: { x: [-0.8, 2.4] },
    plan: sumOf(
      x`\frac{3x}{8}+\frac18\sin 4x+\frac{1}{64}\sin 8x`,
      [
        [x`\frac38`, x`\frac{3x}{8}`],
        [x`\frac12\cos 4x`, x`\frac18\sin 4x`],
        [x`\frac18\cos 8x`, x`\frac{1}{64}\sin 8x`],
      ],
      {
        name: NAME,
        first: [
          [
            "Square of a square",
            x`$$\cos^42x = \left(\frac{1+\cos 4x}{2}\right)^2 = \frac14(1+2\cos 4x+\cos^24x)$$`,
          ],
          [
            "Remove the last square",
            x`$$\cos^24x = \frac{1+\cos 8x}{2}$$
$$\cos^42x = \frac38+\frac12\cos 4x+\frac18\cos 8x$$`,
          ],
        ],
        used: [HALF1, "cos", "inside"],
      },
    ),
  }),
  road({
    n: 12,
    f: x`\frac{\sin^2x}{1+\cos x}`,
    F: x`x-\sin x`,
    topic: "Something cancels",
    look: { x: [-3, 6.2] },
    plan: sumOf(
      x`x-\sin x`,
      [
        ["1", "x"],
        [x`-\cos x`, x`-\sin x`],
      ],
      {
        name: NAME,
        first: [
          [
            "Factorise the top",
            x`$$\sin^2x = 1-\cos^2x = (1-\cos x)(1+\cos x)$$`,
          ],
          ["Cancel", x`$$\frac{(1-\cos x)(1+\cos x)}{1+\cos x} = 1-\cos x$$`],
        ],
        used: ["one", "cos"],
      },
    ),
  }),
  road({
    n: 13,
    f: x`\frac{\cos 2x-\cos 2\alpha}{\cos x-\cos\alpha}`,
    F: x`2(\sin x+x\cos\alpha)`,
    topic: "Double angles that cancel",
    title: "f(x) for α = 1",
    look: { x: [-3, 4], rest: { α: 1 } },
    plan: sumOf(
      x`2(\sin x+x\cos\alpha)`,
      [
        [x`2\cos x`, x`2\sin x`],
        [
          x`2\cos\alpha`,
          x`2x\cos\alpha`,
          x`$\alpha$ is fixed. So $\cos\alpha$ is only a number.`,
        ],
      ],
      {
        name: NAME,
        first: [
          [
            "Double angles",
            x`$$\cos 2x-\cos 2\alpha = (2\cos^2x-1)-(2\cos^2\alpha-1)$$
$$= 2(\cos x-\cos\alpha)(\cos x+\cos\alpha)$$`,
          ],
          ["Cancel", x`$$f(x) = 2\cos x+2\cos\alpha$$`],
        ],
        used: [[x`\cos 2A = 2\cos^2A-1`, "Double angle."], "cos"],
        letters: [[x`\alpha`, "a fixed angle"]],
      },
    ),
  }),
  road({
    n: 14,
    f: x`\frac{\cos x-\sin x}{1+\sin 2x}`,
    F: x`-\frac{1}{\cos x+\sin x}`,
    topic: "A hidden square below",
    look: { x: [-0.5, 2.05] },
    plan: swap(x`-\frac{1}{\cos x+\sin x}`, {
      t: x`\cos x+\sin x`,
      dt: x`\cos x-\sin x`,
      g: x`\frac{1}{t^2}`,
      G: x`-\frac1t`,
      why: x`$1+\sin 2x$ is a complete square: $(\cos x+\sin x)^2$. Its inside has the derivative $\cos x-\sin x$.`,
      extra: [
        [
          "Find the square",
          x`$$1+\sin 2x = \sin^2x+\cos^2x+2\sin x\cos x$$
$$= (\cos x+\sin x)^2$$`,
        ],
      ],
      used: ["one", "power"],
    }),
  }),
  road({
    n: 15,
    f: x`\tan^32x\sec 2x`,
    F: x`\frac16\sec^32x-\frac12\sec 2x`,
    topic: "Keep sec times tan for dt",
    look: { x: [-0.62, 0.62] },
    plan: swap(x`\frac16\sec^32x-\frac12\sec 2x`, {
      t: x`\sec 2x`,
      dt: x`2\sec 2x\tan 2x`,
      g: x`\frac12(t^2-1)`,
      G: x`\frac{t^3}{6}-\frac t2`,
      why: x`The derivative of $\sec 2x$ is $2\sec 2x\tan 2x$. Keep this product, and change the rest into secants.`,
      extra: [
        [
          "Change tan²",
          x`$$\tan^22x\cdot(\sec 2x\tan 2x) = (\sec^22x-1)\cdot(\sec 2x\tan 2x)$$`,
        ],
      ],
      used: ["tan2", "power"],
    }),
  }),
  road({
    n: 16,
    f: x`\tan^4x`,
    F: x`\frac13\tan^3x-\tan x+x`,
    topic: "Change tan² two times",
    look: { x: [-1.1, 1.1] },
    plan: sumOf(
      x`\frac13\tan^3x-\tan x+x`,
      [
        [
          x`\tan^2x\sec^2x`,
          x`\frac13\tan^3x`,
          x`Put $t = \tan x$. Then $\sec^2x\,dx = dt$, and $\int t^2\,dt = \frac{t^3}{3}$.`,
        ],
        [x`-\sec^2x`, x`-\tan x`],
        ["1", "x"],
      ],
      {
        name: NAME,
        first: [
          [
            "Change one tan²",
            x`$$\tan^4x = \tan^2x(\sec^2x-1) = \tan^2x\sec^2x-\tan^2x$$`,
          ],
          ["Change the other one", x`$$-\tan^2x = -\sec^2x+1$$`],
        ],
        used: ["tan2", "sec2", "swap"],
      },
    ),
  }),
  road({
    n: 17,
    f: x`\frac{\sin^3x+\cos^3x}{\sin^2x\cos^2x}`,
    F: x`\sec x-\csc x`,
    topic: "Split the fraction",
    look: { x: [0.35, 1.25] },
    plan: sumOf(
      x`\sec x-\csc x`,
      [
        [x`\sec x\tan x`, x`\sec x`],
        [x`\csc x\cot x`, x`-\csc x`],
      ],
      {
        name: NAME,
        first: [
          [
            "Split the fraction",
            x`$$\frac{\sin^3x}{\sin^2x\cos^2x}+\frac{\cos^3x}{\sin^2x\cos^2x} = \frac{\sin x}{\cos^2x}+\frac{\cos x}{\sin^2x}$$
$$= \sec x\tan x+\csc x\cot x$$`,
          ],
        ],
        used: [
          "sectan",
          [
            x`\int\text{cosec}\,x\cot x\,dx = -\text{cosec}\,x+C`,
            "With a minus.",
          ],
        ],
      },
    ),
  }),
  road({
    n: 18,
    f: x`\frac{\cos 2x+2\sin^2x}{\cos^2x}`,
    F: x`\tan x`,
    topic: "The top is just 1",
    look: { x: [-1.25, 1.25] },
    plan: sumOf(x`\tan x`, [[x`\sec^2x`, x`\tan x`]], {
      name: NAME,
      first: [
        [
          "Double angle on top",
          x`$$\cos 2x = 1-2\sin^2x$$
$$\cos 2x+2\sin^2x = 1$$`,
        ],
        ["What is left", x`$$\frac{1}{\cos^2x} = \sec^2x$$`],
      ],
      used: [[x`\cos 2x = 1-2\sin^2x`, "Double angle."], "sec2"],
    }),
  }),
  road({
    n: 19,
    f: x`\frac{1}{\sin x\cos^3x}`,
    F: x`\log|\tan x|+\frac12\tan^2x`,
    topic: "Everything becomes a tangent",
    look: { x: [0.25, 1.15] },
    plan: swap(x`\log|\tan x|+\frac12\tan^2x`, {
      t: x`\tan x`,
      dt: x`\sec^2x`,
      g: x`\frac1t+t`,
      G: x`\log|t|+\frac{t^2}{2}`,
      why: x`Divide top and bottom by $\cos^4x$. Then only $\tan x$ and $\sec^2x$ are left.`,
      extra: [
        [
          "Divide by cos⁴ x",
          x`$$\frac{\sec^4x}{\tan x} = \frac{(1+\tan^2x)\sec^2x}{\tan x}$$
$$\frac{1+t^2}{t} = \frac1t+t$$`,
        ],
      ],
      used: ["tan2", "inv", "power"],
    }),
  }),
  road({
    n: 20,
    f: x`\frac{\cos 2x}{(\cos x+\sin x)^2}`,
    F: x`\log|\cos x+\sin x|`,
    topic: "Difference of two squares on top",
    look: { x: [-0.6, 2.15] },
    plan: swap(x`\log|\cos x+\sin x|`, {
      t: x`\cos x+\sin x`,
      dt: x`\cos x-\sin x`,
      g: x`\frac1t`,
      G: x`\log|t|`,
      why: x`On top is $\cos 2x = \cos^2x-\sin^2x$. One factor cancels.`,
      extra: [
        [
          "Cancel one factor",
          x`$$\frac{(\cos x-\sin x)(\cos x+\sin x)}{(\cos x+\sin x)^2} = \frac{\cos x-\sin x}{\cos x+\sin x}$$`,
        ],
      ],
      used: [[x`\cos 2x = \cos^2x-\sin^2x`, "Double angle."], "inv"],
    }),
  }),
  road({
    n: 21,
    f: x`\sin^{-1}(\cos x)`,
    F: x`\frac{\pi x}{2}-\frac{x^2}{2}`,
    topic: "A straight line in disguise",
    look: { x: [0.03, 3.1] },
    plan: sumOf(
      x`\frac{\pi x}{2}-\frac{x^2}{2}`,
      [
        [x`\frac{\pi}{2}`, x`\frac{\pi x}{2}`],
        ["-x", x`-\frac{x^2}{2}`],
      ],
      {
        name: NAME,
        first: [
          [
            "Write the cosine as a sine",
            x`$$\cos x = \sin\left(\frac{\pi}{2}-x\right)$$
$$\sin^{-1}(\cos x) = \frac{\pi}{2}-x$$`,
          ],
        ],
        used: [
          [
            x`\cos x = \sin\left(\frac{\pi}{2}-x\right)`,
            "Complementary angle. (Main values, 0 ≤ x ≤ π.)",
          ],
          "power",
        ],
      },
    ),
  }),
  road({
    n: 22,
    f: x`\frac{1}{\cos(x-a)\cos(x-b)}`,
    F: x`\frac{1}{\sin(a-b)}\log\left|\frac{\cos(x-a)}{\cos(x-b)}\right|`,
    topic: "Make a difference of two tangents",
    title: "f(x) for a = 1 and b = 0",
    look: { x: [-0.4, 1.38], rest: { a: 1, b: 0 } },
    plan: sumOf(
      x`\frac{1}{\sin(a-b)}\log\left|\frac{\cos(x-a)}{\cos(x-b)}\right|`,
      [
        [x`\frac{\tan(x-b)}{\sin(a-b)}`, x`-\frac{\log|\cos(x-b)|}{\sin(a-b)}`],
        [x`-\frac{\tan(x-a)}{\sin(a-b)}`, x`\frac{\log|\cos(x-a)|}{\sin(a-b)}`],
      ],
      {
        name: NAME,
        first: [
          [
            "Multiply and divide by sin(a − b)",
            x`Write $a-b = (x-b)-(x-a)$.
$$\sin(a-b) = \sin(x-b)\cos(x-a)-\cos(x-b)\sin(x-a)$$`,
          ],
          [
            "Divide by both cosines",
            x`$$\frac{\sin(a-b)}{\cos(x-a)\cos(x-b)} = \tan(x-b)-\tan(x-a)$$`,
          ],
        ],
        used: [
          [x`\sin(A-B) = \sin A\cos B-\cos A\sin B`, "Sine of a difference."],
          "tan",
        ],
        letters: [["a,\\ b", "two fixed angles"]],
      },
    ),
  }),
  road({
    n: 23,
    f: x`\frac{\sin^2x-\cos^2x}{\sin^2x\cos^2x}`,
    F: x`\tan x+\cot x`,
    topic: "Split the fraction",
    ask: x`$\displaystyle\int\frac{\sin^2x-\cos^2x}{\sin^2x\cos^2x}\,dx$ is equal to`,
    options: [
      x`(A) $\tan x+\cot x+C$`,
      x`(B) $\tan x+\text{cosec}\,x+C$`,
      x`(C) $-\tan x+\cot x+C$`,
      x`(D) $\tan x+\sec x+C$`,
    ],
    look: { x: [0.3, 1.27] },
    plan: sumOf(
      x`\tan x+\cot x`,
      [
        [x`\sec^2x`, x`\tan x`],
        [x`-\csc^2x`, x`\cot x`, "Minus times minus is plus."],
      ],
      {
        name: NAME,
        first: [
          [
            "Split the fraction",
            x`$$\frac{\sin^2x}{\sin^2x\cos^2x}-\frac{\cos^2x}{\sin^2x\cos^2x} = \frac{1}{\cos^2x}-\frac{1}{\sin^2x}$$`,
          ],
        ],
        used: ["sec2", "csc2"],
      },
    ),
    answer: x`(A) $\tan x+\cot x+C$`,
  }),
  road({
    n: 24,
    f: x`\frac{e^x(1+x)}{\cos^2(e^xx)}`,
    F: x`\tan(xe^x)`,
    topic: "The inside is a product",
    ask: x`$\displaystyle\int\frac{e^x(1+x)}{\cos^2(e^xx)}\,dx$ equals`,
    options: [
      x`(A) $-\cot(ex^x)+C$`,
      x`(B) $\tan(xe^x)+C$`,
      x`(C) $\tan(e^x)+C$`,
      x`(D) $\cot(e^x)+C$`,
    ],
    look: { x: [-3, 0.62] },
    plan: swap(x`\tan(xe^x)`, {
      t: "xe^x",
      dt: "e^x(1+x)",
      g: x`\sec^2t`,
      G: x`\tan t`,
      why: "The product rule gives the derivative of $xe^x$: $e^x+xe^x = e^x(1+x)$. This stands on top.",
      used: ["sec2"],
    }),
    answer: x`(B) $\tan(xe^x)+C$`,
  }),
];
