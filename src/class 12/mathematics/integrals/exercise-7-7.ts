import { display } from "../shared/long-tex";
import type { Question } from "../shared/exercises";
import { INT, road, free, type Plan } from "./ways";

const x = String.raw;
interface Root {
  /** Complete square, or null if it is not needed. */
  square: string | null;
  how: string;
  t: string;
  a: string;
  dx?: string;
  rule: "R1" | "R2" | "R3";
  put: string;
  tidy?: string;
}
/** Square root of a quadratic: complete the square, then one of three formulas. */
const root = (
  F: string,
  inside: string,
  { square, how, t, a, dx = "dx = dt", rule, put, tidy }: Root,
): Plan =>
  free(
    square
      ? "Complete the square, then the formula"
      : "Use the formula for roots",
    "There are three formulas for roots. Look at the signs of t² and a².",
    [
      rule,
      ...(square
        ? [
            [
              x`x^2+px = \left(x+\frac p2\right)^2-\frac{p^2}{4}`,
              "Complete the square.",
            ] as [string, string],
          ]
        : []),
    ],
    [
      ["t", `short name for $${t}$`],
      ["a", `fixed number, here $a^2 = ${a}$`],
    ],
    [
      [
        square ? "Complete the square" : "See the squares",
        `$$${square ?? how}$$`,
      ],
      [
        "Use the formula",
        `With $t = ${t}$ and $a^2 = ${a}$:\n${display("", put)}`,
      ],
      ["Result", `$$\\int\\sqrt{${inside}}\\,dx$$\n${display("", `= ${F}+C`)}`],
    ],
    [
      [
        "Which formula?",
        x`A root with $x^2$ inside needs one of three formulas. First we want the form $t^2+a^2$, $t^2-a^2$ or $a^2-t^2$.`,
      ],
      [
        square ? "Complete the square" : "See the squares",
        square ? `${how}\n$$${square}$$` : `$$${how}$$`,
      ],
      ["New letter", `$$t = ${t},\\quad ${dx}$$\n$$a^2 = ${a}$$`],
      [
        "The formula",
        INT[rule][0]
          .split(" = ")
          .map(
            (part, i) =>
              `$$${i ? "= " : ""}${part.replace(/(?<![a-z\\])x(?![a-z])/g, "t")}$$`,
          )
          .join("\n"),
      ],
      ["Put the numbers in", display("", put)],
      ...(tidy ? [["Tidy up", tidy] as [string, string]] : []),
      ["Result", `$$\\int\\sqrt{${inside}}\\,dx$$\n${display("", `= ${F}+C`)}`],
      [
        "Test",
        "The slope of the road is always the given root. Move the child in the picture and compare.",
      ],
    ],
  );

export const questions77: Question[] = [
  road({
    n: 1,
    f: x`\sqrt{4-x^2}`,
    F: x`\frac12x\sqrt{4-x^2}+2\sin^{-1}\frac x2`,
    topic: "Half a circle",
    look: { x: [-1.98, 1.98] },
    plan: root(x`\frac12x\sqrt{4-x^2}+2\sin^{-1}\frac x2`, "4-x^2", {
      square: null,
      how: "4-x^2 = 2^2-x^2",
      t: "x",
      a: "4",
      rule: "R3",
      put: x`\frac x2\sqrt{4-x^2}+\frac42\sin^{-1}\frac x2`,
    }),
  }),
  road({
    n: 2,
    f: x`\sqrt{1-4x^2}`,
    F: x`\frac14\sin^{-1}2x+\frac12x\sqrt{1-4x^2}`,
    topic: "4x² is the square of 2x",
    look: { x: [-0.49, 0.49] },
    plan: root(x`\frac14\sin^{-1}2x+\frac12x\sqrt{1-4x^2}`, "1-4x^2", {
      square: null,
      how: "1-4x^2 = 1^2-(2x)^2",
      t: "2x",
      a: "1",
      dx: x`dx = \frac{dt}{2}`,
      rule: "R3",
      put: x`\frac12\left[\frac{2x}{2}\sqrt{1-4x^2}+\frac12\sin^{-1}2x\right]`,
      tidy: x`The factor $\frac12$ comes from $dx = \frac{dt}{2}$.`,
    }),
  }),
  road({
    n: 3,
    f: x`\sqrt{x^2+4x+6}`,
    F: x`\frac{x+2}{2}\sqrt{x^2+4x+6}+\log\left|x+2+\sqrt{x^2+4x+6}\right|`,
    topic: "Complete the square",
    look: { x: [-5, 1] },
    plan: root(
      x`\frac{x+2}{2}\sqrt{x^2+4x+6}+\log\left|x+2+\sqrt{x^2+4x+6}\right|`,
      "x^2+4x+6",
      {
        square: "x^2+4x+6 = (x+2)^2+2",
        how: "Half of 4 is 2. And $(x+2)^2 = x^2+4x+4$, so 2 is left.",
        t: "x+2",
        a: "2",
        rule: "R2",
        put: x`\frac{x+2}{2}\sqrt{x^2+4x+6}+\frac22\log\left|x+2+\sqrt{x^2+4x+6}\right|`,
      },
    ),
  }),
  road({
    n: 4,
    f: x`\sqrt{x^2+4x+1}`,
    F: x`\frac{x+2}{2}\sqrt{x^2+4x+1}-\frac32\log\left|x+2+\sqrt{x^2+4x+1}\right|`,
    topic: "Complete the square",
    look: { x: [-0.2, 4] },
    plan: root(
      x`\frac{x+2}{2}\sqrt{x^2+4x+1}-\frac32\log\left|x+2+\sqrt{x^2+4x+1}\right|`,
      "x^2+4x+1",
      {
        square: "x^2+4x+1 = (x+2)^2-3",
        how: "Half of 4 is 2. And $(x+2)^2 = x^2+4x+4$, so $-3$ is left.",
        t: "x+2",
        a: "3",
        rule: "R1",
        put: x`\frac{x+2}{2}\sqrt{x^2+4x+1}-\frac32\log\left|x+2+\sqrt{x^2+4x+1}\right|`,
      },
    ),
  }),
  road({
    n: 5,
    f: x`\sqrt{1-4x-x^2}`,
    F: x`\frac52\sin^{-1}\left(\frac{x+2}{\sqrt5}\right)+\frac{x+2}{2}\sqrt{1-4x-x^2}`,
    topic: "A square with a minus",
    look: { x: [-4.2, 0.2] },
    plan: root(
      x`\frac52\sin^{-1}\left(\frac{x+2}{\sqrt5}\right)+\frac{x+2}{2}\sqrt{1-4x-x^2}`,
      "1-4x-x^2",
      {
        square: "1-4x-x^2 = 5-(x+2)^2",
        how: "Take the minus out: $1-(x^2+4x) = 1-\\left[(x+2)^2-4\\right]$.",
        t: "x+2",
        a: "5",
        rule: "R3",
        put: x`\frac{x+2}{2}\sqrt{1-4x-x^2}+\frac52\sin^{-1}\frac{x+2}{\sqrt5}`,
      },
    ),
  }),
  road({
    n: 6,
    f: x`\sqrt{x^2+4x-5}`,
    F: x`\frac{x+2}{2}\sqrt{x^2+4x-5}-\frac92\log\left|x+2+\sqrt{x^2+4x-5}\right|`,
    topic: "Complete the square",
    look: { x: [1.02, 5] },
    plan: root(
      x`\frac{x+2}{2}\sqrt{x^2+4x-5}-\frac92\log\left|x+2+\sqrt{x^2+4x-5}\right|`,
      "x^2+4x-5",
      {
        square: "x^2+4x-5 = (x+2)^2-9",
        how: "$(x+2)^2 = x^2+4x+4$, so $-9$ is left.",
        t: "x+2",
        a: "9",
        rule: "R1",
        put: x`\frac{x+2}{2}\sqrt{x^2+4x-5}-\frac92\log\left|x+2+\sqrt{x^2+4x-5}\right|`,
      },
    ),
  }),
  road({
    n: 7,
    f: x`\sqrt{1+3x-x^2}`,
    F: x`\frac{2x-3}{4}\sqrt{1+3x-x^2}+\frac{13}{8}\sin^{-1}\left(\frac{2x-3}{\sqrt{13}}\right)`,
    topic: "A square with a minus",
    look: { x: [-0.28, 3.28] },
    plan: root(
      x`\frac{2x-3}{4}\sqrt{1+3x-x^2}+\frac{13}{8}\sin^{-1}\left(\frac{2x-3}{\sqrt{13}}\right)`,
      "1+3x-x^2",
      {
        square: x`1+3x-x^2 = \frac{13}{4}-\left(x-\frac32\right)^2`,
        how: x`Take the minus out: $1-(x^2-3x) = 1+\frac94-\left(x-\frac32\right)^2$.`,
        t: x`x-\frac32`,
        a: x`\frac{13}{4}`,
        rule: "R3",
        put: x`\frac{x-\frac32}{2}\sqrt{1+3x-x^2}+\frac{13}{8}\sin^{-1}\frac{x-\frac32}{\frac{\sqrt{13}}{2}}`,
        tidy: x`Multiply small fractions with 2: $\frac{x-\frac32}{2} = \frac{2x-3}{4}$.`,
      },
    ),
  }),
  road({
    n: 8,
    f: x`\sqrt{x^2+3x}`,
    F: x`\frac{2x+3}{4}\sqrt{x^2+3x}-\frac98\log\left|x+\frac32+\sqrt{x^2+3x}\right|`,
    topic: "Half of 3",
    look: { x: [0.02, 4] },
    plan: root(
      x`\frac{2x+3}{4}\sqrt{x^2+3x}-\frac98\log\left|x+\frac32+\sqrt{x^2+3x}\right|`,
      "x^2+3x",
      {
        square: x`x^2+3x = \left(x+\frac32\right)^2-\frac94`,
        how: x`Half of 3 is $\frac32$, and $\left(\frac32\right)^2 = \frac94$.`,
        t: x`x+\frac32`,
        a: x`\frac94`,
        rule: "R1",
        put: x`\frac{x+\frac32}{2}\sqrt{x^2+3x}-\frac98\log\left|x+\frac32+\sqrt{x^2+3x}\right|`,
        tidy: x`$\frac{x+\frac32}{2} = \frac{2x+3}{4}$`,
      },
    ),
  }),
  road({
    n: 9,
    f: x`\sqrt{1+\frac{x^2}{9}}`,
    F: x`\frac x6\sqrt{x^2+9}+\frac32\log\left|x+\sqrt{x^2+9}\right|`,
    topic: "Take out one third",
    look: { x: [-6, 6] },
    plan: root(
      x`\frac x6\sqrt{x^2+9}+\frac32\log\left|x+\sqrt{x^2+9}\right|`,
      x`1+\frac{x^2}{9}`,
      {
        square: null,
        how: x`\sqrt{1+\frac{x^2}{9}} = \frac13\sqrt{x^2+3^2}`,
        t: "x",
        a: "9",
        rule: "R2",
        put: x`\frac13\left[\frac x2\sqrt{x^2+9}+\frac92\log\left|x+\sqrt{x^2+9}\right|\right]`,
        tidy: x`$\frac13\cdot\frac x2 = \frac x6$ and $\frac13\cdot\frac92 = \frac32$.`,
      },
    ),
  }),
  road({
    n: 10,
    f: x`\sqrt{1+x^2}`,
    F: x`\frac x2\sqrt{1+x^2}+\frac12\log\left|x+\sqrt{1+x^2}\right|`,
    topic: "The formula with a = 1",
    ask: x`$\displaystyle\int\sqrt{1+x^2}\,dx$ is equal to`,
    options: [
      x`(A) $\frac x2\sqrt{1+x^2}+\frac12\log\left|x+\sqrt{1+x^2}\right|+C$`,
      x`(B) $\frac23(1+x^2)^{\frac32}+C$`,
      x`(C) $\frac23x(1+x^2)^{\frac32}+C$`,
      x`(D) $\frac{x^2}{2}\sqrt{1+x^2}+\frac12x^2\log\left|x+\sqrt{1+x^2}\right|+C$`,
    ],
    look: { x: [-3, 3] },
    plan: root(
      x`\frac x2\sqrt{1+x^2}+\frac12\log\left|x+\sqrt{1+x^2}\right|`,
      "1+x^2",
      {
        square: null,
        how: "1+x^2 = x^2+1^2",
        t: "x",
        a: "1",
        rule: "R2",
        put: x`\frac x2\sqrt{1+x^2}+\frac12\log\left|x+\sqrt{1+x^2}\right|`,
        tidy: x`Careful: (B) would need a factor $x$ in front of the root. Answer **(A)**.`,
      },
    ),
    answer: "(A)",
  }),
  road({
    n: 11,
    f: x`\sqrt{x^2-8x+7}`,
    F: x`\frac12(x-4)\sqrt{x^2-8x+7}-\frac92\log\left|x-4+\sqrt{x^2-8x+7}\right|`,
    topic: "Look at the sign and the number",
    ask: x`$\displaystyle\int\sqrt{x^2-8x+7}\,dx$ is equal to`,
    options: [
      x`(A) $\frac12(x-4)\sqrt{x^2-8x+7}$ $+9\log\left|x-4+\sqrt{x^2-8x+7}\right|+C$`,
      x`(B) $\frac12(x+4)\sqrt{x^2-8x+7}$ $+9\log\left|x+4+\sqrt{x^2-8x+7}\right|+C$`,
      x`(C) $\frac12(x-4)\sqrt{x^2-8x+7}$ $-3\sqrt2\log\left|x-4+\sqrt{x^2-8x+7}\right|+C$`,
      x`(D) $\frac12(x-4)\sqrt{x^2-8x+7}$ $-\frac92\log\left|x-4+\sqrt{x^2-8x+7}\right|+C$`,
    ],
    look: { x: [7.02, 12] },
    plan: root(
      x`\frac12(x-4)\sqrt{x^2-8x+7}-\frac92\log\left|x-4+\sqrt{x^2-8x+7}\right|`,
      "x^2-8x+7",
      {
        square: "x^2-8x+7 = (x-4)^2-9",
        how: "Half of 8 is 4. And $(x-4)^2 = x^2-8x+16$, so $-9$ is left.",
        t: "x-4",
        a: "9",
        rule: "R1",
        put: x`\frac{x-4}{2}\sqrt{x^2-8x+7}-\frac92\log\left|x-4+\sqrt{x^2-8x+7}\right|`,
        tidy: x`The number in front of the logarithm is $\frac{a^2}{2} = \frac92$, with a minus. Answer **(D)**.`,
      },
    ),
    answer: "(D)",
  }),
];
