import type { Question } from "../shared/exercises";
import { byParts, free, road, swap, type Plan, type Step } from "./ways";

const x = String.raw;
const EASY = (first: string, second: string) =>
  `The derivative of $${first}$ is simple, and we can integrate $${second}$. So $${first}$ is the first function.`;
const LOGFIRST = (name: string, second: string) =>
  `We do not know the integral of $${name}$, but its derivative is simple. So $${name}$ is the first function, and $${second}$ is the second one.`;
/** e^x [ f(x) + f′(x) ] */
const exponent = (
  F: string,
  f: string,
  df: string,
  prepare: Step[],
  rows: [string, string][],
): Plan =>
  free(
    "Find f and f′",
    x`If the bracket is a function plus its derivative, the answer is $e^xf(x)$.`,
    ["ex"],
    [
      ["f(x)", `here $${f}$`],
      ["f'(x)", `its derivative, here $${df}$`],
    ],
    [
      ...(prepare.length
        ? [["Prepare", prepare.map(([, text]) => text).join("\n")] as Step]
        : []),
      ["Function and derivative", `$$f(x) = ${f}$$\n$$f'(x) = ${df}$$`],
      ["Result", `$$\\int e^x\\left[f(x)+f'(x)\\right]dx = ${F}+C$$`],
    ],
    [
      [
        "What do we see?",
        x`There is $e^x$ times something. Look for a function together with its own derivative.`,
      ],
      ...prepare,
      ["Name the function", `$$f(x) = ${f}$$`],
      [
        "Take its derivative",
        `$$f'(x) = ${df}$$\nThis is the other part. So the rule fits.`,
      ],
      [
        "Why does the rule work?",
        x`The product rule gives
$$\left(e^xf\right)' = e^xf+e^xf'$$
So the road $e^xf$ has exactly this slope.`,
      ],
      ["Result", `$$${F}+C$$`],
    ],
    {
      kind: "bars",
      rows,
      total: [
        "f(x)",
        rows
          .map(([, tex]) => (tex.startsWith("-") ? tex : `+${tex}`))
          .join("")
          .replace(/^\+/, ""),
      ],
    },
  );

export const questions76: Question[] = [
  road({
    n: 1,
    f: x`x\sin x`,
    F: x`-x\cos x+\sin x`,
    topic: "x gets easier by the derivative",
    look: { x: [-1, 7] },
    plan: byParts(x`-x\cos x+\sin x`, {
      u: "x",
      du: "1",
      v: x`\sin x`,
      V: x`-\cos x`,
      why: EASY("x", x`\sin x`),
      left: x`-\int 1\cdot(-\cos x)\,dx = \int\cos x\,dx`,
      steps: [
        ["Solve the integral that is left", x`$$\int\cos x\,dx = \sin x$$`],
      ],
      used: ["sin", "cos"],
    }),
  }),
  road({
    n: 2,
    f: x`x\sin 3x`,
    F: x`-\frac x3\cos 3x+\frac19\sin 3x`,
    topic: "The inside gives a factor",
    look: { x: [-0.8, 3.4] },
    plan: byParts(x`-\frac x3\cos 3x+\frac19\sin 3x`, {
      u: "x",
      du: "1",
      v: x`\sin 3x`,
      V: x`-\frac13\cos 3x`,
      why: EASY("x", x`\sin 3x`),
      left: x`+\frac13\int\cos 3x\,dx`,
      steps: [
        [
          "Solve the integral that is left",
          x`$$\frac13\int\cos 3x\,dx = \frac19\sin 3x$$`,
        ],
      ],
      used: ["sin", "cos", "inside"],
    }),
  }),
  road({
    n: 3,
    f: "x^2e^x",
    F: "e^x(x^2-2x+2)",
    topic: "Two times by parts",
    look: { x: [-4, 1.6] },
    plan: byParts("e^x(x^2-2x+2)", {
      u: "x^2",
      du: "2x",
      v: "e^x",
      V: "e^x",
      why: EASY("x^2", "e^x"),
      left: x`-\int 2xe^x\,dx`,
      steps: [
        [
          "By parts once more",
          x`First function $x$, second function $e^x$:
$$\int xe^x\,dx = xe^x-\int e^x\,dx = xe^x-e^x$$`,
        ],
        ["Put it in", x`$$x^2e^x-2(xe^x-e^x) = e^x(x^2-2x+2)$$`],
      ],
      used: ["exp"],
    }),
  }),
  road({
    n: 4,
    f: x`x\log x`,
    F: x`\frac{x^2}{2}\log x-\frac{x^2}{4}`,
    topic: "The logarithm is always first",
    look: { x: [0.05, 2.6] },
    plan: byParts(x`\frac{x^2}{2}\log x-\frac{x^2}{4}`, {
      u: x`\log x`,
      du: x`\frac1x`,
      v: "x",
      V: x`\frac{x^2}{2}`,
      why: LOGFIRST(x`\log x`, "x"),
      left: x`-\int\frac1x\cdot\frac{x^2}{2}\,dx = -\frac12\int x\,dx`,
      steps: [
        [
          "Solve the integral that is left",
          x`$$-\frac12\int x\,dx = -\frac{x^2}{4}$$`,
        ],
      ],
      used: ["power"],
    }),
  }),
  road({
    n: 5,
    f: x`x\log 2x`,
    F: x`\frac{x^2}{2}\log 2x-\frac{x^2}{4}`,
    topic: "The logarithm is always first",
    look: { x: [0.03, 1.8] },
    plan: byParts(x`\frac{x^2}{2}\log 2x-\frac{x^2}{4}`, {
      u: x`\log 2x`,
      du: x`\frac1x`,
      v: "x",
      V: x`\frac{x^2}{2}`,
      why: `${LOGFIRST(x`\log 2x`, "x")} The derivative of $\\log 2x$ is $\\frac{2}{2x} = \\frac1x$.`,
      left: x`-\frac12\int x\,dx`,
      steps: [
        [
          "Solve the integral that is left",
          x`$$-\frac12\int x\,dx = -\frac{x^2}{4}$$`,
        ],
      ],
      used: ["power"],
    }),
  }),
  road({
    n: 6,
    f: x`x^2\log x`,
    F: x`\frac{x^3}{3}\log x-\frac{x^3}{9}`,
    topic: "The logarithm is always first",
    look: { x: [0.05, 2] },
    plan: byParts(x`\frac{x^3}{3}\log x-\frac{x^3}{9}`, {
      u: x`\log x`,
      du: x`\frac1x`,
      v: "x^2",
      V: x`\frac{x^3}{3}`,
      why: LOGFIRST(x`\log x`, "x^2"),
      left: x`-\int\frac1x\cdot\frac{x^3}{3}\,dx = -\frac13\int x^2\,dx`,
      steps: [
        [
          "Solve the integral that is left",
          x`$$-\frac13\int x^2\,dx = -\frac{x^3}{9}$$`,
        ],
      ],
      used: ["power"],
    }),
  }),
  road({
    n: 7,
    f: x`x\sin^{-1}x`,
    F: x`\frac14(2x^2-1)\sin^{-1}x+\frac{x\sqrt{1-x^2}}{4}`,
    topic: "The inverse function is first",
    look: { x: [-0.97, 0.97] },
    plan: byParts(x`\frac14(2x^2-1)\sin^{-1}x+\frac{x\sqrt{1-x^2}}{4}`, {
      u: x`\sin^{-1}x`,
      du: x`\frac{1}{\sqrt{1-x^2}}`,
      v: "x",
      V: x`\frac{x^2}{2}`,
      why: LOGFIRST(x`\sin^{-1}x`, "x"),
      left: x`-\frac12\int\frac{x^2}{\sqrt{1-x^2}}\,dx`,
      steps: [
        [
          "Change the top",
          x`$$-\frac12\int\frac{x^2}{\sqrt{1-x^2}}\,dx = \frac12\int\sqrt{1-x^2}\,dx-\frac12\int\frac{dx}{\sqrt{1-x^2}}$$`,
        ],
        [
          "Two formulas",
          x`$$\frac12\left[\frac x2\sqrt{1-x^2}+\frac12\sin^{-1}x\right]-\frac12\sin^{-1}x$$
$$= \frac{x\sqrt{1-x^2}}{4}-\frac14\sin^{-1}x$$`,
        ],
      ],
      used: ["R3", "asin"],
    }),
  }),
  road({
    n: 8,
    f: x`x\tan^{-1}x`,
    F: x`\frac{x^2}{2}\tan^{-1}x-\frac x2+\frac12\tan^{-1}x`,
    topic: "The inverse function is first",
    look: { x: [-2.4, 2.4] },
    plan: byParts(x`\frac{x^2}{2}\tan^{-1}x-\frac x2+\frac12\tan^{-1}x`, {
      u: x`\tan^{-1}x`,
      du: x`\frac{1}{1+x^2}`,
      v: "x",
      V: x`\frac{x^2}{2}`,
      why: LOGFIRST(x`\tan^{-1}x`, "x"),
      left: x`-\frac12\int\frac{x^2}{1+x^2}\,dx`,
      steps: [
        [
          "Add 1 and take it away",
          x`$$\frac{x^2}{1+x^2} = 1-\frac{1}{1+x^2}$$`,
        ],
        ["Integrate", x`$$-\frac12\left(x-\tan^{-1}x\right)$$`],
      ],
      used: ["atan"],
    }),
  }),
  road({
    n: 9,
    f: x`x\cos^{-1}x`,
    F: x`(2x^2-1)\frac{\cos^{-1}x}{4}-\frac x4\sqrt{1-x^2}`,
    topic: "The inverse function is first",
    look: { x: [-0.97, 0.97] },
    plan: byParts(x`(2x^2-1)\frac{\cos^{-1}x}{4}-\frac x4\sqrt{1-x^2}`, {
      u: x`\cos^{-1}x`,
      du: x`-\frac{1}{\sqrt{1-x^2}}`,
      v: "x",
      V: x`\frac{x^2}{2}`,
      why: LOGFIRST(x`\cos^{-1}x`, "x"),
      left: x`+\frac12\int\frac{x^2}{\sqrt{1-x^2}}\,dx`,
      steps: [
        [
          "Change the top",
          x`$$\frac12\int\frac{x^2}{\sqrt{1-x^2}}\,dx = \frac12\int\frac{dx}{\sqrt{1-x^2}}-\frac12\int\sqrt{1-x^2}\,dx$$`,
        ],
        [
          "Two formulas",
          x`Use $\int\frac{dx}{\sqrt{1-x^2}} = -\cos^{-1}x$ here.
$$-\frac12\cos^{-1}x-\frac x4\sqrt{1-x^2}+\frac14\cos^{-1}x$$
$$= -\frac14\cos^{-1}x-\frac x4\sqrt{1-x^2}$$`,
        ],
      ],
      used: ["R3", "asin"],
    }),
  }),
  road({
    n: 10,
    f: x`(\sin^{-1}x)^2`,
    F: x`x(\sin^{-1}x)^2+2\sqrt{1-x^2}\sin^{-1}x-2x`,
    topic: "The second function is 1",
    look: { x: [-0.97, 0.97] },
    plan: byParts(x`x(\sin^{-1}x)^2+2\sqrt{1-x^2}\sin^{-1}x-2x`, {
      u: x`(\sin^{-1}x)^2`,
      du: x`\frac{2\sin^{-1}x}{\sqrt{1-x^2}}`,
      v: "1",
      V: "x",
      why: x`There is only one function. Write it as $1\cdot(\sin^{-1}x)^2$. The second function is 1.`,
      left: x`-\int\sin^{-1}x\cdot\frac{2x}{\sqrt{1-x^2}}\,dx`,
      steps: [
        [
          "By parts once more",
          x`The integral of $\frac{-2x}{\sqrt{1-x^2}}$ is $2\sqrt{1-x^2}$.
$$2\sqrt{1-x^2}\sin^{-1}x-\int 2\sqrt{1-x^2}\cdot\frac{dx}{\sqrt{1-x^2}}$$`,
        ],
        ["The last integral", x`$$-\int 2\,dx = -2x$$`],
      ],
      used: ["power"],
    }),
  }),
  road({
    n: 11,
    f: x`\frac{x\cos^{-1}x}{\sqrt{1-x^2}}`,
    F: x`-\left[\sqrt{1-x^2}\cos^{-1}x+x\right]`,
    topic: "x over a root is easy to integrate",
    look: { x: [-0.9, 0.97] },
    plan: byParts(x`-\left[\sqrt{1-x^2}\cos^{-1}x+x\right]`, {
      u: x`\cos^{-1}x`,
      du: x`-\frac{1}{\sqrt{1-x^2}}`,
      v: x`\frac{x}{\sqrt{1-x^2}}`,
      V: x`-\sqrt{1-x^2}`,
      why: x`Take $\cos^{-1}x$ first. The rest $\frac{x}{\sqrt{1-x^2}}$ has the integral $-\sqrt{1-x^2}$ (put $t = 1-x^2$).`,
      left: x`-\int\frac{1}{\sqrt{1-x^2}}\cdot\sqrt{1-x^2}\,dx = -\int 1\,dx`,
      steps: [["Solve the integral that is left", x`$$-\int 1\,dx = -x$$`]],
      used: ["swap"],
    }),
  }),
  road({
    n: 12,
    f: x`x\sec^2x`,
    F: x`x\tan x+\log|\cos x|`,
    topic: "sec² x is easy to integrate",
    look: { x: [-1.2, 1.2] },
    plan: byParts(x`x\tan x+\log|\cos x|`, {
      u: "x",
      du: "1",
      v: x`\sec^2x`,
      V: x`\tan x`,
      why: EASY("x", x`\sec^2x`),
      left: x`-\int\tan x\,dx`,
      steps: [
        [
          "Solve the integral that is left",
          x`$$-\int\tan x\,dx = \log|\cos x|$$`,
        ],
      ],
      used: ["sec2", "tan"],
    }),
  }),
  road({
    n: 13,
    f: x`\tan^{-1}x`,
    F: x`x\tan^{-1}x-\frac12\log(1+x^2)`,
    topic: "The second function is 1",
    look: { x: [-4, 4] },
    plan: byParts(x`x\tan^{-1}x-\frac12\log(1+x^2)`, {
      u: x`\tan^{-1}x`,
      du: x`\frac{1}{1+x^2}`,
      v: "1",
      V: "x",
      why: x`There is only one function. Write it as $1\cdot\tan^{-1}x$. The second function is 1.`,
      left: x`-\int\frac{x}{1+x^2}\,dx`,
      steps: [
        [
          "Solve the integral that is left",
          x`Half of derivative over function:
$$-\int\frac{x}{1+x^2}\,dx = -\frac12\log(1+x^2)$$`,
        ],
      ],
      used: ["swap", "inv"],
    }),
  }),
  road({
    n: 14,
    f: x`x(\log x)^2`,
    F: x`\frac{x^2}{2}(\log x)^2-\frac{x^2}{2}\log x+\frac{x^2}{4}`,
    topic: "Two times by parts",
    look: { x: [0.03, 2.4] },
    plan: byParts(
      x`\frac{x^2}{2}(\log x)^2-\frac{x^2}{2}\log x+\frac{x^2}{4}`,
      {
        u: x`(\log x)^2`,
        du: x`\frac{2\log x}{x}`,
        v: "x",
        V: x`\frac{x^2}{2}`,
        why: LOGFIRST(x`(\log x)^2`, "x"),
        left: x`-\int\frac{2\log x}{x}\cdot\frac{x^2}{2}\,dx = -\int x\log x\,dx`,
        steps: [
          [
            "Use question 4",
            x`$$\int x\log x\,dx = \frac{x^2}{2}\log x-\frac{x^2}{4}$$
Take it with a minus.`,
          ],
        ],
        used: ["power"],
      },
    ),
  }),
  road({
    n: 15,
    f: x`(x^2+1)\log x`,
    F: x`\left(\frac{x^3}{3}+x\right)\log x-\frac{x^3}{9}-x`,
    topic: "The logarithm is always first",
    look: { x: [0.08, 2.2] },
    plan: byParts(x`\left(\frac{x^3}{3}+x\right)\log x-\frac{x^3}{9}-x`, {
      u: x`\log x`,
      du: x`\frac1x`,
      v: "x^2+1",
      V: x`\frac{x^3}{3}+x`,
      why: LOGFIRST(x`\log x`, "x^2+1"),
      left: x`-\int\left(\frac{x^2}{3}+1\right)dx`,
      steps: [
        [
          "Solve the integral that is left",
          x`$$-\int\left(\frac{x^2}{3}+1\right)dx = -\frac{x^3}{9}-x$$`,
        ],
      ],
      used: ["power"],
    }),
  }),
  road({
    n: 16,
    f: x`e^x(\sin x+\cos x)`,
    F: x`e^x\sin x`,
    topic: "A function plus its derivative",
    look: { x: [-4, 2.6] },
    plan: exponent(
      x`e^x\sin x`,
      x`\sin x`,
      x`\cos x`,
      [],
      [
        ["eˣ · f", x`e^x\sin x`],
        ["eˣ · f′", x`e^x\cos x`],
      ],
    ),
  }),
  road({
    n: 17,
    f: x`\frac{xe^x}{(1+x)^2}`,
    F: x`\frac{e^x}{1+x}`,
    topic: "Add 1 and take it away",
    look: { x: [-0.6, 3] },
    plan: exponent(
      x`\frac{e^x}{1+x}`,
      x`\frac{1}{1+x}`,
      x`-\frac{1}{(1+x)^2}`,
      [
        [
          "Add 1 and take it away",
          x`$$\frac{x}{(1+x)^2} = \frac{(1+x)-1}{(1+x)^2} = \frac{1}{1+x}-\frac{1}{(1+x)^2}$$`,
        ],
      ],
      [
        ["eˣ · f", x`\frac{e^x}{1+x}`],
        ["eˣ · f′", x`-\frac{e^x}{(1+x)^2}`],
      ],
    ),
  }),
  road({
    n: 18,
    f: x`e^x\left(\frac{1+\sin x}{1+\cos x}\right)`,
    F: x`e^x\tan\frac x2`,
    topic: "Half angles",
    look: { x: [-3, 2] },
    plan: exponent(
      x`e^x\tan\frac x2`,
      x`\tan\frac x2`,
      x`\frac12\sec^2\frac x2`,
      [
        [
          "Use half angles",
          x`$$\frac{1+2\sin\frac x2\cos\frac x2}{2\cos^2\frac x2} = \frac12\sec^2\frac x2+\tan\frac x2$$`,
        ],
      ],
      [
        ["eˣ · f", x`e^x\tan\frac x2`],
        ["eˣ · f′", x`\frac12e^x\sec^2\frac x2`],
      ],
    ),
  }),
  road({
    n: 19,
    f: x`e^x\left(\frac1x-\frac{1}{x^2}\right)`,
    F: x`\frac{e^x}{x}`,
    topic: "A function plus its derivative",
    look: { x: [0.4, 3.4] },
    plan: exponent(
      x`\frac{e^x}{x}`,
      x`\frac1x`,
      x`-\frac{1}{x^2}`,
      [],
      [
        ["eˣ · f", x`\frac{e^x}{x}`],
        ["eˣ · f′", x`-\frac{e^x}{x^2}`],
      ],
    ),
  }),
  road({
    n: 20,
    f: x`\frac{(x-3)e^x}{(x-1)^3}`,
    F: x`\frac{e^x}{(x-1)^2}`,
    topic: "Split x − 3",
    look: { x: [1.9, 6] },
    plan: exponent(
      x`\frac{e^x}{(x-1)^2}`,
      x`\frac{1}{(x-1)^2}`,
      x`-\frac{2}{(x-1)^3}`,
      [
        [
          "Split the top",
          x`$$\frac{x-3}{(x-1)^3} = \frac{(x-1)-2}{(x-1)^3} = \frac{1}{(x-1)^2}-\frac{2}{(x-1)^3}$$`,
        ],
      ],
      [
        ["eˣ · f", x`\frac{e^x}{(x-1)^2}`],
        ["eˣ · f′", x`-\frac{2e^x}{(x-1)^3}`],
      ],
    ),
  }),
  road({
    n: 21,
    f: x`e^{2x}\sin x`,
    F: x`\frac{e^{2x}}{5}(2\sin x-\cos x)`,
    topic: "The integral comes back",
    look: { x: [-2.6, 2.6] },
    plan: byParts(x`\frac{e^{2x}}{5}(2\sin x-\cos x)`, {
      u: x`\sin x`,
      du: x`\cos x`,
      v: "e^{2x}",
      V: x`\frac12e^{2x}`,
      why: x`Both functions are easy to integrate. We take $\sin x$ first. Call the whole integral $I$.`,
      left: x`-\frac12\int e^{2x}\cos x\,dx`,
      steps: [
        [
          "By parts once more",
          x`$$\int e^{2x}\cos x\,dx = \frac12e^{2x}\cos x+\frac12\int e^{2x}\sin x\,dx$$
The integral $I$ comes back.`,
        ],
        [
          "Solve for I",
          x`$$I = \frac12e^{2x}\sin x-\frac14e^{2x}\cos x-\frac14I$$
$$\frac54I = \frac{e^{2x}}{4}(2\sin x-\cos x)$$`,
        ],
      ],
      used: ["exp", "inside"],
    }),
  }),
  road({
    n: 22,
    f: x`\sin^{-1}\left(\frac{2x}{1+x^2}\right)`,
    F: x`2x\tan^{-1}x-\log(1+x^2)`,
    topic: "First a short form",
    look: { x: [-0.97, 0.97] },
    plan: free(
      "Short form first, then by parts",
      x`$\sin^{-1}\frac{2x}{1+x^2}$ is the same as $2\tan^{-1}x$.`,
      [
        [x`\sin^{-1}\frac{2x}{1+x^2} = 2\tan^{-1}x`, "Chapter 2, main values."],
        "parts",
      ],
      [],
      [
        [
          "Short form",
          x`$$\sin^{-1}\left(\frac{2x}{1+x^2}\right) = 2\tan^{-1}x$$`,
        ],
        [
          "By parts with 1",
          x`$$2\int 1\cdot\tan^{-1}x\,dx = 2x\tan^{-1}x-\int\frac{2x}{1+x^2}\,dx$$`,
        ],
        ["Result", x`$$\int f\,dx = 2x\tan^{-1}x-\log(1+x^2)+C$$`],
      ],
      [
        [
          "Put x = tan t",
          x`$$\frac{2\tan t}{1+\tan^2t} = \sin 2t$$
So the function is $2t = 2\tan^{-1}x$.`,
        ],
        [
          "Choose both functions",
          x`First function $\tan^{-1}x$, second function 1.`,
        ],
        [
          "Use the formula",
          x`$$2\left[x\tan^{-1}x-\int\frac{x}{1+x^2}\,dx\right]$$`,
        ],
        [
          "Solve the integral that is left",
          x`Derivative over function:
$$\int\frac{2x}{1+x^2}\,dx = \log(1+x^2)$$`,
        ],
        ["Result", x`$$\int f\,dx = 2x\tan^{-1}x-\log(1+x^2)+C$$`],
      ],
      {
        kind: "bars",
        rows: [
          ["given formula", x`\sin^{-1}\left(\frac{2x}{1+x^2}\right)`],
          ["2 tan⁻¹ x", x`2\tan^{-1}x`],
        ],
        same: true,
      },
    ),
  }),
  road({
    n: 23,
    f: "x^2e^{x^3}",
    F: x`\frac13e^{x^3}`,
    topic: "Not by parts: substitution is faster",
    ask: x`$\displaystyle\int x^2e^{x^3}\,dx$ equals`,
    options: [
      x`(A) $\frac13e^{x^3}+C$`,
      x`(B) $\frac13e^{x^2}+C$`,
      x`(C) $\frac12e^{x^3}+C$`,
      x`(D) $\frac12e^{x^2}+C$`,
    ],
    look: { x: [-1.6, 1.15] },
    plan: swap(x`\frac13e^{x^3}`, {
      t: "x^3",
      dt: "3x^2",
      g: x`\frac13e^t`,
      G: x`\frac13e^t`,
      why: "It looks like a product for “by parts”. But $x^2$ is the derivative of $x^3$ (without the 3). So substitution is much faster.",
      used: ["exp"],
    }),
    answer: x`(A) $\frac13e^{x^3}+C$`,
  }),
  road({
    n: 24,
    f: x`e^x\sec x(1+\tan x)`,
    F: x`e^x\sec x`,
    topic: "A function plus its derivative",
    ask: x`$\displaystyle\int e^x\sec x(1+\tan x)\,dx$ equals`,
    options: [
      x`(A) $e^x\cos x+C$`,
      x`(B) $e^x\sec x+C$`,
      x`(C) $e^x\sin x+C$`,
      x`(D) $e^x\tan x+C$`,
    ],
    look: { x: [-3 / 2 + 0.2, 1.1] },
    plan: exponent(
      x`e^x\sec x`,
      x`\sec x`,
      x`\sec x\tan x`,
      [["Multiply", x`$$e^x\sec x(1+\tan x) = e^x(\sec x+\sec x\tan x)$$`]],
      [
        ["eˣ · f", x`e^x\sec x`],
        ["eˣ · f′", x`e^x\sec x\tan x`],
      ],
    ),
    answer: x`(B) $e^x\sec x+C$`,
  }),
];
