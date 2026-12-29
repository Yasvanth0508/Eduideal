import type { Question } from "../shared/exercises";
import {
  road,
  sumOf,
  swap,
  type Pair,
  type Step,
  type Swap,
  type Rule,
} from "./ways";

const x = String.raw;
const SQUARE: Pair = [
  x`x^2+px = \left(x+\frac p2\right)^2-\frac{p^2}{4}`,
  "Complete the square: take half of the number p.",
];
const TOP: Pair = [
  x`\text{top} = A\cdot(\text{inside})'+B`,
  "Write the top with the derivative of the inside, plus a rest.",
];
/** Complete the square, then a formula from the table. */
const special = (
  F: string,
  square: string | null,
  info: Omit<Swap, "extra" | "name" | "used"> & { extra?: Step[]; rule: Rule },
) =>
  swap(F, {
    ...info,
    name: square
      ? "Complete the square"
      : "Substitution, then a special formula",
    extra: [
      ...(square ? [["Complete the square", `$$${square}$$`] as Step] : []),
      ...(info.extra ?? []),
    ],
    used: [info.rule, ...(square ? [SQUARE] : [])],
  });
/** Top = A · (inside)′ + B, so there are two integrals. */
const twoParts = (
  F: string,
  top: string,
  parts: Parameters<typeof sumOf>[1],
  used: Rule[],
  more: Step[] = [],
) =>
  sumOf(F, parts, {
    name: "Split the top",
    idea: "One part of the top is the derivative of the inside. The rest is a fixed number.",
    first: [["Split the top", top], ...more],
    used: [TOP, "swap", ...used],
  });

export const questions74: Question[] = [
  road({
    n: 1,
    f: x`\frac{3x^2}{x^6+1}`,
    F: x`\tan^{-1}x^3`,
    topic: "x⁶ is the square of x³",
    look: { x: [-2, 2] },
    plan: special(x`\tan^{-1}x^3`, null, {
      t: "x^3",
      dt: "3x^2",
      g: x`\frac{1}{t^2+1}`,
      G: x`\tan^{-1}t`,
      why: "$x^6 = (x^3)^2$, and $3x^2$ is the derivative of $x^3$.",
      rule: "atan",
    }),
  }),
  road({
    n: 2,
    f: x`\frac{1}{\sqrt{1+4x^2}}`,
    F: x`\frac12\log\left|2x+\sqrt{1+4x^2}\right|`,
    topic: "4x² is the square of 2x",
    look: { x: [-2.4, 2.4] },
    plan: special(x`\frac12\log\left|2x+\sqrt{1+4x^2}\right|`, null, {
      t: "2x",
      dt: "2",
      g: x`\frac{1}{2\sqrt{t^2+1}}`,
      G: x`\frac12\log\left|t+\sqrt{t^2+1}\right|`,
      why: "$4x^2 = (2x)^2$. So put $t = 2x$.",
      rule: "rootP",
    }),
  }),
  road({
    n: 3,
    f: x`\frac{1}{\sqrt{(2-x)^2+1}}`,
    F: x`\log\left|\frac{1}{2-x+\sqrt{x^2-4x+5}}\right|`,
    topic: "The inside is 2 − x",
    look: { x: [-1.4, 5.4] },
    plan: special(x`\log\left|\frac{1}{2-x+\sqrt{x^2-4x+5}}\right|`, null, {
      t: "2-x",
      dt: "-1",
      g: x`-\frac{1}{\sqrt{t^2+1}}`,
      G: x`-\log\left|t+\sqrt{t^2+1}\right|`,
      why: "Put $t = 2-x$. The derivative is $-1$, so a minus comes in front.",
      extra: [
        [
          "Two small helps",
          x`$(2-x)^2+1 = x^2-4x+5$. And $-\log u = \log\frac1u$.`,
        ],
      ],
      rule: "rootP",
    }),
  }),
  road({
    n: 4,
    f: x`\frac{1}{\sqrt{9-25x^2}}`,
    F: x`\frac15\sin^{-1}\frac{5x}{3}`,
    topic: "25x² is the square of 5x",
    look: { x: [-0.57, 0.57] },
    plan: special(x`\frac15\sin^{-1}\frac{5x}{3}`, null, {
      t: "5x",
      dt: "5",
      g: x`\frac{1}{5\sqrt{9-t^2}}`,
      G: x`\frac15\sin^{-1}\frac t3`,
      why: "$25x^2 = (5x)^2$ and $9 = 3^2$. This is a root with $a^2-t^2$.",
      rule: "asinA",
    }),
  }),
  road({
    n: 5,
    f: x`\frac{3x}{1+2x^4}`,
    F: x`\frac{3}{2\sqrt2}\tan^{-1}(\sqrt2x^2)`,
    topic: "2x⁴ is a square, too",
    look: { x: [-2.4, 2.4] },
    plan: special(x`\frac{3}{2\sqrt2}\tan^{-1}(\sqrt2x^2)`, null, {
      t: x`\sqrt2x^2`,
      dt: x`2\sqrt2x`,
      g: x`\frac{3}{2\sqrt2(1+t^2)}`,
      G: x`\frac{3}{2\sqrt2}\tan^{-1}t`,
      why: x`$2x^4 = (\sqrt2x^2)^2$. The derivative of $\sqrt2x^2$ is $2\sqrt2x$, and $x$ stands on top.`,
      rule: "atan",
    }),
  }),
  road({
    n: 6,
    f: x`\frac{x^2}{1-x^6}`,
    F: x`\frac16\log\left|\frac{1+x^3}{1-x^3}\right|`,
    topic: "1 minus a square",
    look: { x: [-0.9, 0.9] },
    plan: special(x`\frac16\log\left|\frac{1+x^3}{1-x^3}\right|`, null, {
      t: "x^3",
      dt: "3x^2",
      g: x`\frac{1}{3(1-t^2)}`,
      G: x`\frac16\log\left|\frac{1+t}{1-t}\right|`,
      why: "$x^6 = (x^3)^2$, and $x^2$ stands on top.",
      rule: "logB",
    }),
  }),
  road({
    n: 7,
    f: x`\frac{x-1}{\sqrt{x^2-1}}`,
    F: x`\sqrt{x^2-1}-\log\left|x+\sqrt{x^2-1}\right|`,
    topic: "Split the top",
    look: { x: [1.02, 5] },
    plan: twoParts(
      x`\sqrt{x^2-1}-\log\left|x+\sqrt{x^2-1}\right|`,
      x`$$\frac{x-1}{\sqrt{x^2-1}} = \frac{x}{\sqrt{x^2-1}}-\frac{1}{\sqrt{x^2-1}}$$`,
      [
        [
          x`\frac{x}{\sqrt{x^2-1}}`,
          x`\sqrt{x^2-1}`,
          x`Put $t = x^2-1$, $dt = 2x\,dx$. Then $\frac12\int\frac{dt}{\sqrt t} = \sqrt t$.`,
        ],
        [x`-\frac{1}{\sqrt{x^2-1}}`, x`-\log\left|x+\sqrt{x^2-1}\right|`],
      ],
      ["rootM"],
    ),
  }),
  road({
    n: 8,
    f: x`\frac{x^2}{\sqrt{x^6+a^6}}`,
    F: x`\frac13\log\left|x^3+\sqrt{x^6+a^6}\right|`,
    topic: "x⁶ and a⁶ are squares",
    title: "f(x) = x²/√(x⁶ + a⁶) for a = 1",
    look: { x: [-2, 2], rest: { a: 1 } },
    plan: special(x`\frac13\log\left|x^3+\sqrt{x^6+a^6}\right|`, null, {
      t: "x^3",
      dt: "3x^2",
      g: x`\frac{1}{3\sqrt{t^2+a^6}}`,
      G: x`\frac13\log\left|t+\sqrt{t^2+a^6}\right|`,
      why: "$x^6 = (x^3)^2$ and $a^6 = (a^3)^2$.",
      letters: [["a", "a fixed number"]],
      rule: "rootP",
    }),
  }),
  road({
    n: 9,
    f: x`\frac{\sec^2x}{\sqrt{\tan^2x+4}}`,
    F: x`\log\left|\tan x+\sqrt{\tan^2x+4}\right|`,
    topic: "sec² x is the derivative of tan x",
    look: { x: [-1.3, 1.3] },
    plan: special(x`\log\left|\tan x+\sqrt{\tan^2x+4}\right|`, null, {
      t: x`\tan x`,
      dt: x`\sec^2x`,
      g: x`\frac{1}{\sqrt{t^2+4}}`,
      G: x`\log\left|t+\sqrt{t^2+4}\right|`,
      why: x`The derivative of $\tan x$ is $\sec^2x$. It stands on top.`,
      rule: "rootP",
    }),
  }),
  road({
    n: 10,
    f: x`\frac{1}{\sqrt{x^2+2x+2}}`,
    F: x`\log\left|x+1+\sqrt{x^2+2x+2}\right|`,
    topic: "Complete the square",
    look: { x: [-5, 3] },
    plan: special(
      x`\log\left|x+1+\sqrt{x^2+2x+2}\right|`,
      "x^2+2x+2 = (x+1)^2+1",
      {
        t: "x+1",
        dt: "1",
        g: x`\frac{1}{\sqrt{t^2+1}}`,
        G: x`\log\left|t+\sqrt{t^2+1}\right|`,
        why: "There is $x^2$ and also $2x$. Make one complete square.",
        rule: "rootP",
      },
    ),
  }),
  road({
    n: 11,
    f: x`\frac{1}{9x^2+6x+5}`,
    F: x`\frac16\tan^{-1}\left(\frac{3x+1}{2}\right)`,
    topic: "Complete the square",
    look: { x: [-3, 2.4] },
    plan: special(
      x`\frac16\tan^{-1}\left(\frac{3x+1}{2}\right)`,
      "9x^2+6x+5 = (3x+1)^2+2^2",
      {
        t: "3x+1",
        dt: "3",
        g: x`\frac{1}{3(t^2+4)}`,
        G: x`\frac16\tan^{-1}\frac t2`,
        why: "$9x^2+6x$ is the beginning of $(3x+1)^2 = 9x^2+6x+1$. So 4 is left.",
        rule: "atanA",
      },
    ),
  }),
  road({
    n: 12,
    f: x`\frac{1}{\sqrt{7-6x-x^2}}`,
    F: x`\sin^{-1}\left(\frac{x+3}{4}\right)`,
    topic: "A square with a minus",
    look: { x: [-6.8, 0.8] },
    plan: special(
      x`\sin^{-1}\left(\frac{x+3}{4}\right)`,
      "7-6x-x^2 = 16-(x+3)^2",
      {
        t: "x+3",
        dt: "1",
        g: x`\frac{1}{\sqrt{4^2-t^2}}`,
        G: x`\sin^{-1}\frac t4`,
        why: "$x^2$ has a minus. Take the minus out: $7-(x^2+6x) = 7-\\left[(x+3)^2-9\\right]$.",
        rule: "asinA",
      },
    ),
  }),
  road({
    n: 13,
    f: x`\frac{1}{\sqrt{(x-1)(x-2)}}`,
    F: x`\log\left|x-\frac32+\sqrt{x^2-3x+2}\right|`,
    topic: "Multiply, then complete the square",
    look: { x: [2.05, 6] },
    plan: special(
      x`\log\left|x-\frac32+\sqrt{x^2-3x+2}\right|`,
      x`(x-1)(x-2) = x^2-3x+2 = \left(x-\frac32\right)^2-\frac14`,
      {
        t: x`x-\frac32`,
        dt: "1",
        g: x`\frac{1}{\sqrt{t^2-\frac14}}`,
        G: x`\log\left|t+\sqrt{t^2-\frac14}\right|`,
        why: x`Multiply the brackets. Half of 3 is $\frac32$, and $\frac94-2 = \frac14$.`,
        rule: "rootM",
      },
    ),
  }),
  road({
    n: 14,
    f: x`\frac{1}{\sqrt{8+3x-x^2}}`,
    F: x`\sin^{-1}\left(\frac{2x-3}{\sqrt{41}}\right)`,
    topic: "A square with a minus",
    look: { x: [-1.6, 4.6] },
    plan: special(
      x`\sin^{-1}\left(\frac{2x-3}{\sqrt{41}}\right)`,
      x`8+3x-x^2 = \frac{41}{4}-\left(x-\frac32\right)^2`,
      {
        t: x`x-\frac32`,
        dt: "1",
        g: x`\frac{1}{\sqrt{\frac{41}{4}-t^2}}`,
        G: x`\sin^{-1}\frac{2t}{\sqrt{41}}`,
        why: x`$x^2$ has a minus. Take it out: $8-(x^2-3x) = 8+\frac94-\left(x-\frac32\right)^2$.`,
        rule: "asinA",
      },
    ),
  }),
  road({
    n: 15,
    f: x`\frac{1}{\sqrt{(x-a)(x-b)}}`,
    F: x`\log\left|x-\frac{a+b}{2}+\sqrt{(x-a)(x-b)}\right|`,
    topic: "The same with letters",
    title: "f(x) for a = 1 and b = 3",
    look: { x: [3.05, 8], rest: { a: 1, b: 3 } },
    plan: special(
      x`\log\left|x-\frac{a+b}{2}+\sqrt{(x-a)(x-b)}\right|`,
      x`(x-a)(x-b) = \left(x-\frac{a+b}{2}\right)^2-\left(\frac{a-b}{2}\right)^2`,
      {
        t: x`x-\frac{a+b}{2}`,
        dt: "1",
        g: x`\frac{1}{\sqrt{t^2-\left(\frac{a-b}{2}\right)^2}}`,
        G: x`\log\left|t+\sqrt{t^2-\left(\frac{a-b}{2}\right)^2}\right|`,
        why: "Multiply: $x^2-(a+b)x+ab$. Half of $a+b$ goes into the square.",
        letters: [["a,\\ b", "fixed numbers"]],
        rule: "rootM",
      },
    ),
  }),
  road({
    n: 16,
    f: x`\frac{4x+1}{\sqrt{2x^2+x-3}}`,
    F: x`2\sqrt{2x^2+x-3}`,
    topic: "The top is the derivative of the inside",
    look: { x: [1.03, 5] },
    plan: swap(x`2\sqrt{2x^2+x-3}`, {
      t: "2x^2+x-3",
      dt: "4x+1",
      g: x`\frac{1}{\sqrt t}`,
      G: x`2\sqrt t`,
      why: "The derivative of $2x^2+x-3$ is $4x+1$. This is exactly the top.",
      used: ["power"],
    }),
  }),
  road({
    n: 17,
    f: x`\frac{x+2}{\sqrt{x^2-1}}`,
    F: x`\sqrt{x^2-1}+2\log\left|x+\sqrt{x^2-1}\right|`,
    topic: "Split the top",
    look: { x: [1.03, 5] },
    plan: twoParts(
      x`\sqrt{x^2-1}+2\log\left|x+\sqrt{x^2-1}\right|`,
      x`$$\frac{x+2}{\sqrt{x^2-1}} = \frac{x}{\sqrt{x^2-1}}+\frac{2}{\sqrt{x^2-1}}$$`,
      [
        [
          x`\frac{x}{\sqrt{x^2-1}}`,
          x`\sqrt{x^2-1}`,
          x`Put $t = x^2-1$. Then $\frac12\int\frac{dt}{\sqrt t} = \sqrt t$.`,
        ],
        [x`\frac{2}{\sqrt{x^2-1}}`, x`2\log\left|x+\sqrt{x^2-1}\right|`],
      ],
      ["rootM"],
    ),
  }),
  road({
    n: 18,
    f: x`\frac{5x-2}{1+2x+3x^2}`,
    F: x`\frac56\log|3x^2+2x+1|-\frac{11}{3\sqrt2}\tan^{-1}\left(\frac{3x+1}{\sqrt2}\right)`,
    topic: "Split the top with A and B",
    look: { x: [-3, 3] },
    plan: twoParts(
      x`\frac56\log|3x^2+2x+1|-\frac{11}{3\sqrt2}\tan^{-1}\left(\frac{3x+1}{\sqrt2}\right)`,
      x`The derivative of the bottom is $6x+2$.
$$5x-2 = A(6x+2)+B$$
$$6A = 5,\quad A = \frac56$$
$$B = -2-2\times\frac56 = -\frac{11}{3}$$`,
      [
        [
          x`\frac{5(6x+2)}{6(3x^2+2x+1)}`,
          x`\frac56\log|3x^2+2x+1|`,
          x`Derivative over function: logarithm.`,
        ],
        [
          x`-\frac{11}{3(3x^2+2x+1)}`,
          x`-\frac{11}{3\sqrt2}\tan^{-1}\left(\frac{3x+1}{\sqrt2}\right)`,
          x`Complete the square: $3x^2+2x+1 = 3\left[\left(x+\frac13\right)^2+\frac29\right]$. Then use the formula with $a = \frac{\sqrt2}{3}$.`,
        ],
      ],
      ["atanA"],
    ),
  }),
  road({
    n: 19,
    f: x`\frac{6x+7}{\sqrt{(x-5)(x-4)}}`,
    F: x`6\sqrt{x^2-9x+20}+34\log\left|x-\frac92+\sqrt{x^2-9x+20}\right|`,
    topic: "Split the top with A and B",
    look: { x: [5.03, 9] },
    plan: twoParts(
      x`6\sqrt{x^2-9x+20}+34\log\left|x-\frac92+\sqrt{x^2-9x+20}\right|`,
      x`Multiply: $(x-5)(x-4) = x^2-9x+20$. Its derivative is $2x-9$.
$$6x+7 = 3(2x-9)+34$$`,
      [
        [
          x`\frac{3(2x-9)}{\sqrt{x^2-9x+20}}`,
          x`6\sqrt{x^2-9x+20}`,
          x`Put $t = x^2-9x+20$. Then $3\int\frac{dt}{\sqrt t} = 6\sqrt t$.`,
        ],
        [
          x`\frac{34}{\sqrt{x^2-9x+20}}`,
          x`34\log\left|x-\frac92+\sqrt{x^2-9x+20}\right|`,
          x`Complete the square: $\left(x-\frac92\right)^2-\frac14$.`,
        ],
      ],
      ["rootM"],
    ),
  }),
  road({
    n: 20,
    f: x`\frac{x+2}{\sqrt{4x-x^2}}`,
    F: x`-\sqrt{4x-x^2}+4\sin^{-1}\left(\frac{x-2}{2}\right)`,
    topic: "Split the top with A and B",
    look: { x: [0.06, 3.94] },
    plan: twoParts(
      x`-\sqrt{4x-x^2}+4\sin^{-1}\left(\frac{x-2}{2}\right)`,
      x`The derivative of $4x-x^2$ is $4-2x$.
$$x+2 = -\frac12(4-2x)+4$$`,
      [
        [
          x`-\frac{4-2x}{2\sqrt{4x-x^2}}`,
          x`-\sqrt{4x-x^2}`,
          x`Put $t = 4x-x^2$. Then $-\frac12\int\frac{dt}{\sqrt t} = -\sqrt t$.`,
        ],
        [
          x`\frac{4}{\sqrt{4x-x^2}}`,
          x`4\sin^{-1}\left(\frac{x-2}{2}\right)`,
          "Complete the square: $4x-x^2 = 4-(x-2)^2$.",
        ],
      ],
      ["asinA"],
    ),
  }),
  road({
    n: 21,
    f: x`\frac{x+2}{\sqrt{x^2+2x+3}}`,
    F: x`\sqrt{x^2+2x+3}+\log\left|x+1+\sqrt{x^2+2x+3}\right|`,
    topic: "Split the top with A and B",
    look: { x: [-5, 3] },
    plan: twoParts(
      x`\sqrt{x^2+2x+3}+\log\left|x+1+\sqrt{x^2+2x+3}\right|`,
      x`The derivative of the inside is $2x+2$.
$$x+2 = \frac12(2x+2)+1$$`,
      [
        [
          x`\frac{x+1}{\sqrt{x^2+2x+3}}`,
          x`\sqrt{x^2+2x+3}`,
          x`Put $t = x^2+2x+3$. Then $\frac12\int\frac{dt}{\sqrt t} = \sqrt t$.`,
        ],
        [
          x`\frac{1}{\sqrt{x^2+2x+3}}`,
          x`\log\left|x+1+\sqrt{x^2+2x+3}\right|`,
          "Complete the square: $(x+1)^2+2$.",
        ],
      ],
      ["rootP"],
    ),
  }),
  road({
    n: 22,
    f: x`\frac{x+3}{x^2-2x-5}`,
    F: x`\frac12\log|x^2-2x-5|+\frac{2}{\sqrt6}\log\left|\frac{x-1-\sqrt6}{x-1+\sqrt6}\right|`,
    topic: "Split the top with A and B",
    look: { x: [3.7, 9] },
    plan: twoParts(
      x`\frac12\log|x^2-2x-5|+\frac{2}{\sqrt6}\log\left|\frac{x-1-\sqrt6}{x-1+\sqrt6}\right|`,
      x`The derivative of the bottom is $2x-2$.
$$x+3 = \frac12(2x-2)+4$$`,
      [
        [
          x`\frac{x-1}{x^2-2x-5}`,
          x`\frac12\log|x^2-2x-5|`,
          "Derivative over function: logarithm.",
        ],
        [
          x`\frac{4}{x^2-2x-5}`,
          x`\frac{2}{\sqrt6}\log\left|\frac{x-1-\sqrt6}{x-1+\sqrt6}\right|`,
          x`Complete the square: $(x-1)^2-6$. Use the formula with $a = \sqrt6$: $4\cdot\frac{1}{2\sqrt6} = \frac{2}{\sqrt6}$.`,
        ],
      ],
      ["logA"],
    ),
  }),
  road({
    n: 23,
    f: x`\frac{5x+3}{\sqrt{x^2+4x+10}}`,
    F: x`5\sqrt{x^2+4x+10}-7\log\left|x+2+\sqrt{x^2+4x+10}\right|`,
    topic: "Split the top with A and B",
    look: { x: [-6, 4] },
    plan: twoParts(
      x`5\sqrt{x^2+4x+10}-7\log\left|x+2+\sqrt{x^2+4x+10}\right|`,
      x`The derivative of the inside is $2x+4$.
$$5x+3 = \frac52(2x+4)-7$$`,
      [
        [
          x`\frac{5(x+2)}{\sqrt{x^2+4x+10}}`,
          x`5\sqrt{x^2+4x+10}`,
          x`Put $t = x^2+4x+10$. Then $\frac52\int\frac{dt}{\sqrt t} = 5\sqrt t$.`,
        ],
        [
          x`-\frac{7}{\sqrt{x^2+4x+10}}`,
          x`-7\log\left|x+2+\sqrt{x^2+4x+10}\right|`,
          "Complete the square: $(x+2)^2+6$.",
        ],
      ],
      ["rootP"],
    ),
  }),
  road({
    n: 24,
    f: x`\frac{1}{x^2+2x+2}`,
    F: x`\tan^{-1}(x+1)`,
    topic: "Complete the square",
    ask: x`$\displaystyle\int\frac{dx}{x^2+2x+2}$ equals`,
    options: [
      x`(A) $x\tan^{-1}(x+1)+C$`,
      x`(B) $\tan^{-1}(x+1)+C$`,
      x`(C) $(x+1)\tan^{-1}x+C$`,
      x`(D) $\tan^{-1}x+C$`,
    ],
    look: { x: [-5, 3] },
    plan: special(x`\tan^{-1}(x+1)`, "x^2+2x+2 = (x+1)^2+1", {
      t: "x+1",
      dt: "1",
      g: x`\frac{1}{t^2+1}`,
      G: x`\tan^{-1}t`,
      why: "$x^2+2x$ is the beginning of $(x+1)^2 = x^2+2x+1$. So 1 is left.",
      rule: "atan",
    }),
    answer: x`(B) $\tan^{-1}(x+1)+C$`,
  }),
  road({
    n: 25,
    f: x`\frac{1}{\sqrt{9x-4x^2}}`,
    F: x`\frac12\sin^{-1}\left(\frac{8x-9}{9}\right)`,
    topic: "A square with a minus",
    ask: x`$\displaystyle\int\frac{dx}{\sqrt{9x-4x^2}}$ equals`,
    options: [
      x`(A) $\frac19\sin^{-1}\left(\frac{9x-8}{8}\right)+C$`,
      x`(B) $\frac12\sin^{-1}\left(\frac{8x-9}{9}\right)+C$`,
      x`(C) $\frac13\sin^{-1}\left(\frac{9x-8}{8}\right)+C$`,
      x`(D) $\frac12\sin^{-1}\left(\frac{9x-8}{9}\right)+C$`,
    ],
    look: { x: [0.04, 2.2] },
    plan: special(
      x`\frac12\sin^{-1}\left(\frac{8x-9}{9}\right)`,
      x`9x-4x^2 = \left(\frac94\right)^2-\left(2x-\frac94\right)^2`,
      {
        t: x`2x-\frac94`,
        dt: "2",
        g: x`\frac{1}{2\sqrt{\left(\frac94\right)^2-t^2}}`,
        G: x`\frac12\sin^{-1}\frac{4t}{9}`,
        why: x`$4x^2-9x$ is the beginning of $\left(2x-\frac94\right)^2$.`,
        extra: [
          [
            "Tidy up the inside",
            x`$$\frac49\left(2x-\frac94\right) = \frac{8x-9}{9}$$`,
          ],
        ],
        rule: "asinA",
      },
    ),
    answer: x`(B) $\frac12\sin^{-1}\left(\frac{8x-9}{9}\right)+C$`,
  }),
];
