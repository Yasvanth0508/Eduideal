import type { Question } from "../shared/exercises";
import {
  border,
  fractions,
  free,
  INT,
  road,
  steps,
  sumOf,
  swap,
  water,
  type Pair,
} from "./ways";

const x = String.raw;
const PI = Math.PI;
const LOG = "Number over (x plus something): logarithm.";
const prove = (integral: string, result: string) =>
  `Prove the following:\n$$${integral} = ${result}$$`;
const AB: Pair[] = [["a,\\ b", "fixed numbers"]];
const I: Pair = ["I", "short name for the integral that we look for"];

export const questionsMisc7: Question[] = [
  road({
    n: 1,
    f: x`\frac{1}{x-x^3}`,
    F: x`\frac12\log\left|\frac{x^2}{1-x^2}\right|`,
    topic: "Take out x first",
    look: { x: [0.15, 0.88] },
    plan: fractions(x`\frac12\log\left|\frac{x^2}{1-x^2}\right|`, {
      factors: "x-x^3 = x(1-x)(1+x)",
      form: x`\frac{1}{x(1-x)(1+x)} = \frac Ax+\frac{B}{1-x}+\frac{C}{1+x}`,
      equal: "1 = A(1-x)(1+x)+Bx(1+x)+Cx(1-x)",
      find: [
        x`x = 0:\quad A = 1`,
        x`x = 1:\quad 1 = 2B,\quad B = \frac12`,
        x`x = -1:\quad 1 = -2C,\quad C = -\frac12`,
      ],
      parts: [
        [x`\frac1x`, x`\log|x|`],
        [
          x`\frac{1}{2(1-x)}`,
          x`-\frac12\log|1-x|`,
          "The inside $1-x$ gives a minus.",
        ],
        [x`-\frac{1}{2(1+x)}`, x`-\frac12\log|1+x|`],
      ],
      close: [
        "Put the logarithms together",
        x`$$\log|x|-\frac12\log|1-x^2| = \frac12\log\left|\frac{x^2}{1-x^2}\right|$$`,
      ],
    }),
  }),
  road({
    n: 2,
    f: x`\frac{1}{\sqrt{x+a}+\sqrt{x+b}}`,
    F: x`\frac{2}{3(a-b)}\left[(x+a)^{\frac32}-(x+b)^{\frac32}\right]`,
    topic: "Remove the roots below",
    title: "f(x) for a = 3 and b = 1",
    look: { x: [-0.98, 6], rest: { a: 3, b: 1 } },
    plan: sumOf(
      x`\frac{2}{3(a-b)}\left[(x+a)^{\frac32}-(x+b)^{\frac32}\right]`,
      [
        [x`\frac{\sqrt{x+a}}{a-b}`, x`\frac{2(x+a)^{\frac32}}{3(a-b)}`],
        [x`-\frac{\sqrt{x+b}}{a-b}`, x`-\frac{2(x+b)^{\frac32}}{3(a-b)}`],
      ],
      {
        name: "Multiply with the difference of the roots",
        first: [
          [
            "Multiply top and bottom with the difference",
            x`$$\frac{\sqrt{x+a}-\sqrt{x+b}}{(x+a)-(x+b)} = \frac{\sqrt{x+a}-\sqrt{x+b}}{a-b}$$`,
          ],
        ],
        used: [["(p+q)(p-q) = p^2-q^2", "Difference of two squares."], "power"],
        letters: AB,
      },
    ),
  }),
  road({
    n: 3,
    f: x`\frac{1}{x\sqrt{ax-x^2}}`,
    F: x`-\frac2a\sqrt{\frac{a-x}{x}}`,
    topic: "Use the hint: x = a/t",
    title: "f(x) for a = 4",
    ask: x`Integrate the function:
$$\frac{1}{x\sqrt{ax-x^2}}$$
[Hint: put $x = \frac at$]`,
    look: { x: [0.5, 3.93], rest: { a: 4 } },
    plan: swap(x`-\frac2a\sqrt{\frac{a-x}{x}}`, {
      t: x`\frac ax`,
      dt: x`-\frac{a}{x^2}`,
      g: x`-\frac{1}{a\sqrt{t-1}}`,
      G: x`-\frac2a\sqrt{t-1}`,
      why: x`The hint says $x = \frac at$, so $t = \frac ax$. Then the root becomes simple.`,
      extra: [
        [
          "Write the parts with t",
          x`$$\sqrt{ax-x^2} = \sqrt{\frac{a^2}{t}-\frac{a^2}{t^2}} = \frac at\sqrt{t-1}$$
$$dx = -\frac{a}{t^2}\,dt$$`,
        ],
      ],
      used: ["power"],
      letters: [["a", "a fixed number"]],
    }),
  }),
  road({
    n: 4,
    f: x`\frac{1}{x^2(x^4+1)^{\frac34}}`,
    F: x`-\left(1+\frac{1}{x^4}\right)^{\frac14}`,
    topic: "Take out x⁴ below",
    look: { x: [0.55, 3] },
    plan: swap(x`-\left(1+\frac{1}{x^4}\right)^{\frac14}`, {
      t: x`1+\frac{1}{x^4}`,
      dt: x`-\frac{4}{x^5}`,
      g: x`-\frac14t^{-\frac34}`,
      G: x`-t^{\frac14}`,
      why: x`Take $x^4$ out of the bracket: $(x^4+1)^{\frac34} = x^3\left(1+\frac{1}{x^4}\right)^{\frac34}$. Then $\frac{1}{x^5}$ appears.`,
      extra: [
        [
          "Take out x⁴",
          x`$$\frac{1}{x^2\cdot x^3\left(1+\frac{1}{x^4}\right)^{\frac34}} = \frac{1}{x^5}\left(1+\frac{1}{x^4}\right)^{-\frac34}$$`,
        ],
      ],
      used: ["power"],
    }),
  }),
  road({
    n: 5,
    f: x`\frac{1}{x^{\frac12}+x^{\frac13}}`,
    F: x`2\sqrt x-3x^{\frac13}+6x^{\frac16}-6\log(1+x^{\frac16})`,
    topic: "Use the hint: x = t⁶",
    ask: x`Integrate the function:
$$\frac{1}{x^{\frac12}+x^{\frac13}}$$
[Hint: $\frac{1}{x^{\frac12}+x^{\frac13}} = \frac{1}{x^{\frac13}\left(1+x^{\frac16}\right)}$, put $x = t^6$]`,
    look: { x: [0.05, 6] },
    plan: swap(x`2\sqrt x-3x^{\frac13}+6x^{\frac16}-6\log(1+x^{\frac16})`, {
      t: x`x^{\frac16}`,
      dt: x`\frac{1}{6x^{\frac56}}`,
      g: x`\frac{6t^3}{t+1}`,
      G: x`2t^3-3t^2+6t-6\log|t+1|`,
      why: x`6 is the common number of 2 and 3. With $x = t^6$ all roots disappear: $x^{\frac12} = t^3$ and $x^{\frac13} = t^2$.`,
      extra: [
        [
          "Write everything with t",
          x`$$dx = 6t^5\,dt$$
$$\frac{6t^5}{t^3+t^2} = \frac{6t^3}{t+1}$$`,
        ],
        ["Divide", x`$$\frac{t^3}{t+1} = t^2-t+1-\frac{1}{t+1}$$`],
      ],
      used: ["power", "inv"],
    }),
  }),
  road({
    n: 6,
    f: x`\frac{5x}{(x+1)(x^2+9)}`,
    F: x`-\frac12\log|x+1|+\frac14\log(x^2+9)+\frac32\tan^{-1}\frac x3`,
    topic: "A square that has no factors",
    look: { x: [-0.75, 8] },
    plan: fractions(
      x`-\frac12\log|x+1|+\frac14\log(x^2+9)+\frac32\tan^{-1}\frac x3`,
      {
        form: x`\frac{5x}{(x+1)(x^2+9)} = \frac{A}{x+1}+\frac{Bx+C}{x^2+9}`,
        equal: "5x = A(x^2+9)+(Bx+C)(x+1)",
        find: [
          x`x = -1:\quad -5 = 10A,\quad A = -\frac12`,
          x`\text{compare } x^2:\quad 0 = A+B,\quad B = \frac12`,
          x`x = 0:\quad 0 = 9A+C,\quad C = \frac92`,
        ],
        parts: [
          [x`-\frac{1}{2(x+1)}`, x`-\frac12\log|x+1|`, LOG],
          [
            x`\frac{x}{2(x^2+9)}`,
            x`\frac14\log(x^2+9)`,
            "Half of derivative over function gives one more ½.",
          ],
          [
            x`\frac{9}{2(x^2+9)}`,
            x`\frac32\tan^{-1}\frac x3`,
            x`$\frac92\cdot\frac13 = \frac32$`,
          ],
        ],
        used: ["atanA"],
      },
    ),
  }),
  road({
    n: 7,
    f: x`\frac{\sin x}{\sin(x-a)}`,
    F: x`\sin a\log|\sin(x-a)|+x\cos a`,
    topic: "Write x as (x − a) + a",
    title: "f(x) = sin x/sin(x − a) for a = 0.5",
    look: { x: [0.75, 3.3], rest: { a: 0.5 } },
    plan: sumOf(
      x`\sin a\log|\sin(x-a)|+x\cos a`,
      [
        [x`\cos a`, x`x\cos a`, x`$\cos a$ is a fixed number.`],
        [
          x`\sin a\cot(x-a)`,
          x`\sin a\log|\sin(x-a)|`,
          x`Put $t = \sin(x-a)$. The top $\cos(x-a)$ is its derivative.`,
        ],
      ],
      {
        name: "Write x in a clever way",
        first: [
          [
            "Write x as (x − a) + a",
            x`$$\sin x = \sin\left[(x-a)+a\right]$$
$$= \sin(x-a)\cos a+\cos(x-a)\sin a$$`,
          ],
          ["Divide by sin(x − a)", x`$$f(x) = \cos a+\sin a\cot(x-a)$$`],
        ],
        used: [
          [x`\sin(A+B) = \sin A\cos B+\cos A\sin B`, "Sine of a sum."],
          "swap",
        ],
        letters: [["a", "a fixed angle"]],
      },
    ),
  }),
  road({
    n: 8,
    f: x`\frac{e^{5\log x}-e^{4\log x}}{e^{3\log x}-e^{2\log x}}`,
    F: x`\frac{x^3}{3}`,
    topic: "It is only x²",
    look: { x: [1.05, 3] },
    plan: sumOf(x`\frac{x^3}{3}`, [["x^2", x`\frac{x^3}{3}`]], {
      name: "Simplify first",
      first: [
        [
          "Remove e and log",
          x`$$e^{5\log x} = e^{\log x^5} = x^5$$
$$f(x) = \frac{x^5-x^4}{x^3-x^2}$$`,
        ],
        ["Take out and cancel", x`$$\frac{x^4(x-1)}{x^2(x-1)} = x^2$$`],
      ],
      used: [
        [x`e^{\log u} = u`, "Exponential function and logarithm cancel."],
        "power",
      ],
    }),
  }),
  road({
    n: 9,
    f: x`\frac{\cos x}{\sqrt{4-\sin^2x}}`,
    F: x`\sin^{-1}\left(\frac{\sin x}{2}\right)`,
    topic: "cos x is the derivative of sin x",
    look: { x: [-3, 4.6] },
    plan: swap(x`\sin^{-1}\left(\frac{\sin x}{2}\right)`, {
      t: x`\sin x`,
      dt: x`\cos x`,
      g: x`\frac{1}{\sqrt{4-t^2}}`,
      G: x`\sin^{-1}\frac t2`,
      why: x`On top stands $\cos x$, the derivative of $\sin x$.`,
      used: ["asinA"],
    }),
  }),
  road({
    n: 10,
    f: x`\frac{\sin^8x-\cos^8x}{1-2\sin^2x\cos^2x}`,
    F: x`-\frac12\sin 2x`,
    topic: "Difference of squares, two times",
    ask: x`Integrate the function:
$$\frac{\sin^8x-\cos^8x}{1-2\sin^2x\cos^2x}$$`,
    look: { x: [-1.6, 3.6] },
    plan: sumOf(
      x`-\frac12\sin 2x`,
      [
        [
          x`-\cos 2x`,
          x`-\frac12\sin 2x`,
          "The inside $2x$ means: divide by 2.",
        ],
      ],
      {
        name: "Simplify first",
        first: [
          [
            "Difference of squares",
            x`$$\sin^8x-\cos^8x = (\sin^4x+\cos^4x)(\sin^4x-\cos^4x)$$
$$\sin^4x-\cos^4x = \sin^2x-\cos^2x = -\cos 2x$$`,
          ],
          [
            "The other factor cancels",
            x`$$\sin^4x+\cos^4x = (\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x$$
$$= 1-2\sin^2x\cos^2x$$`,
          ],
        ],
        used: ["one", "cos", "inside"],
      },
    ),
  }),
  road({
    n: 11,
    f: x`\frac{1}{\cos(x+a)\cos(x+b)}`,
    F: x`\frac{1}{\sin(a-b)}\log\left|\frac{\cos(x+b)}{\cos(x+a)}\right|`,
    topic: "Make a difference of two tangents",
    title: "f(x) for a = 1 and b = 0",
    look: { x: [-1.38, 0.42], rest: { a: 1, b: 0 } },
    plan: sumOf(
      x`\frac{1}{\sin(a-b)}\log\left|\frac{\cos(x+b)}{\cos(x+a)}\right|`,
      [
        [x`\frac{\tan(x+a)}{\sin(a-b)}`, x`-\frac{\log|\cos(x+a)|}{\sin(a-b)}`],
        [x`-\frac{\tan(x+b)}{\sin(a-b)}`, x`\frac{\log|\cos(x+b)|}{\sin(a-b)}`],
      ],
      {
        name: "Multiply and divide by sin(a − b)",
        first: [
          [
            "Write a − b with x",
            x`$$a-b = (x+a)-(x+b)$$
$$\sin(a-b) = \sin(x+a)\cos(x+b)-\cos(x+a)\sin(x+b)$$`,
          ],
          [
            "Divide by both cosines",
            x`$$\frac{\sin(a-b)}{\cos(x+a)\cos(x+b)} = \tan(x+a)-\tan(x+b)$$`,
          ],
        ],
        used: [
          [x`\sin(A-B) = \sin A\cos B-\cos A\sin B`, "Sine of a difference."],
          "tan",
        ],
        letters: AB,
      },
    ),
  }),
  road({
    n: 12,
    f: x`\frac{x^3}{\sqrt{1-x^8}}`,
    F: x`\frac14\sin^{-1}(x^4)`,
    topic: "x⁸ is the square of x⁴",
    look: { x: [-0.96, 0.96] },
    plan: swap(x`\frac14\sin^{-1}(x^4)`, {
      t: "x^4",
      dt: "4x^3",
      g: x`\frac{1}{4\sqrt{1-t^2}}`,
      G: x`\frac14\sin^{-1}t`,
      why: "$x^8 = (x^4)^2$, and $x^3$ stands on top.",
      used: ["asin"],
    }),
  }),
  road({
    n: 13,
    f: x`\frac{e^x}{(1+e^x)(2+e^x)}`,
    F: x`\log\left(\frac{1+e^x}{2+e^x}\right)`,
    topic: "Put eˣ = t",
    look: { x: [-4, 5] },
    plan: swap(x`\log\left(\frac{1+e^x}{2+e^x}\right)`, {
      t: "e^x",
      dt: "e^x",
      g: x`\frac{1}{(1+t)(2+t)}`,
      G: x`\log\left|\frac{1+t}{2+t}\right|`,
      why: "On top stands $e^x$, its own derivative.",
      extra: [
        [
          "Partial fractions with t",
          x`$$\frac{1}{(1+t)(2+t)} = \frac{1}{1+t}-\frac{1}{2+t}$$`,
        ],
      ],
      used: ["inv"],
    }),
  }),
  road({
    n: 14,
    f: x`\frac{1}{(x^2+1)(x^2+4)}`,
    F: x`\frac13\tan^{-1}x-\frac16\tan^{-1}\frac x2`,
    topic: "Only x² occurs: call it y",
    look: { x: [-4, 4] },
    plan: fractions(x`\frac13\tan^{-1}x-\frac16\tan^{-1}\frac x2`, {
      before: [
        [
          "Write y for x²",
          x`$$x^2 = y$$
This is only for splitting the fraction.`,
        ],
      ],
      form: x`\frac{1}{(y+1)(y+4)} = \frac{A}{y+1}+\frac{B}{y+4}`,
      equal: "1 = A(y+4)+B(y+1)",
      find: [
        x`y = -1:\quad 1 = 3A,\quad A = \frac13`,
        x`y = -4:\quad 1 = -3B,\quad B = -\frac13`,
      ],
      parts: [
        [x`\frac{1}{3(x^2+1)}`, x`\frac13\tan^{-1}x`],
        [
          x`-\frac{1}{3(x^2+4)}`,
          x`-\frac16\tan^{-1}\frac x2`,
          x`$\frac13\cdot\frac12 = \frac16$`,
        ],
      ],
      used: ["atan", "atanA"],
    }),
  }),
  road({
    n: 15,
    f: x`e^{\log(\sin x)}\cos^3x`,
    F: x`-\frac14\cos^4x`,
    topic: "e and log cancel",
    ask: x`Integrate the function:
$$\cos^3x\,e^{\log\sin x}$$`,
    look: { x: [0.05, 3.09] },
    plan: swap(x`-\frac14\cos^4x`, {
      t: x`\cos x`,
      dt: x`-\sin x`,
      g: "-t^3",
      G: x`-\frac{t^4}{4}`,
      why: x`$e^{\log\sin x} = \sin x$. So the function is $\cos^3x\sin x$, and $\sin x$ belongs to $dt$.`,
      extra: [
        ["Remove e and log", x`$$\cos^3x\,e^{\log\sin x} = \cos^3x\sin x$$`],
      ],
      used: [
        [x`e^{\log u} = u`, "Exponential function and logarithm cancel."],
        "power",
      ],
    }),
  }),
  road({
    n: 16,
    f: x`e^{3\log x}(x^4+1)^{-1}`,
    F: x`\frac14\log(x^4+1)`,
    topic: "e and log cancel",
    look: { x: [0.05, 3] },
    plan: swap(x`\frac14\log(x^4+1)`, {
      t: "x^4+1",
      dt: "4x^3",
      g: x`\frac{1}{4t}`,
      G: x`\frac14\log|t|`,
      why: x`$e^{3\log x} = x^3$. The derivative of $x^4+1$ is $4x^3$.`,
      extra: [
        [
          "Remove e and log",
          x`$$e^{3\log x}(x^4+1)^{-1} = \frac{x^3}{x^4+1}$$`,
        ],
      ],
      used: [
        [x`e^{\log u} = u`, "Exponential function and logarithm cancel."],
        "inv",
      ],
    }),
  }),
  road({
    n: 17,
    f: "f'(ax+b)[f(ax+b)]^n",
    draw: x`\cos 2x\,\sin^2(2x)`,
    drawF: x`\frac{\sin^3(2x)}{6}`,
    title: "f = sin, a = 2, b = 0 and n = 2",
    F: x`\frac{[f(ax+b)]^{n+1}}{a(n+1)}`,
    topic: "A function and its derivative, with letters",
    look: { x: [-1, 3] },
    plan: free(
      "Substitution",
      "Put $t = f(ax+b)$. Its derivative is there.",
      ["swap", "power"],
      [
        ["t", "the new letter"],
        ["f", "any function with a derivative"],
        ["a,\\ b,\\ n", "fixed numbers"],
      ],
      [
        [
          "New letter",
          x`$$t = f(ax+b)$$
$$dt = a\,f'(ax+b)\,dx$$`,
        ],
        [
          "Write it with t",
          x`$$\frac1a\int t^n\,dt = \frac{t^{n+1}}{a(n+1)}+C$$`,
        ],
        ["Back to x", x`$$\frac{[f(ax+b)]^{n+1}}{a(n+1)}+C$$`],
      ],
      [
        [
          "What do we see?",
          "There is $f(ax+b)$ with a power, and also its derivative $f'(ax+b)$.",
        ],
        ["New letter", "$$t = f(ax+b)$$"],
        [
          "Derivative: two layers",
          x`Outside $f$, inside $ax+b$. The inside gives the factor $a$.
$$dt = a\,f'(ax+b)\,dx$$`,
        ],
        ["Write it with t", x`$$\frac1a\int t^n\,dt$$`],
        [
          "Integrate",
          x`Power rule, for $n\ne -1$:
$$\frac{t^{n+1}}{a(n+1)}+C$$`,
        ],
        [
          "Back to x",
          x`$$\frac{[f(ax+b)]^{n+1}}{a(n+1)}+C$$
The picture shows the example $f(u) = \sin u$, $a = 2$, $b = 0$, $n = 2$.`,
        ],
      ],
    ),
    answer: x`$\dfrac{[f(ax+b)]^{n+1}}{a(n+1)}+C$`,
  }),
  road({
    n: 18,
    f: x`\frac{1}{\sqrt{\sin^3x\sin(x+\alpha)}}`,
    F: x`-\frac{2}{\sin\alpha}\sqrt{\frac{\sin(x+\alpha)}{\sin x}}`,
    topic: "Take out sin⁴ x below the root",
    title: "f(x) for α = 1",
    look: { x: [0.35, 2], rest: { α: 1 } },
    plan: swap(x`-\frac{2}{\sin\alpha}\sqrt{\frac{\sin(x+\alpha)}{\sin x}}`, {
      t: x`\cos\alpha+\cot x\sin\alpha`,
      dt: x`-\sin\alpha\csc^2x`,
      g: x`-\frac{1}{\sin\alpha\sqrt t}`,
      G: x`-\frac{2}{\sin\alpha}\sqrt t`,
      why: x`Write $\sin(x+\alpha) = \sin x\cos\alpha+\cos x\sin\alpha$, and take $\sin x$ out. Then $\frac{1}{\sin^2x}$ appears. This is almost the derivative of $\cot x$.`,
      extra: [
        [
          "Take out sin⁴ x",
          x`$$\sin^3x\sin(x+\alpha) = \sin^4x(\cos\alpha+\cot x\sin\alpha)$$
$$f(x) = \frac{\csc^2x}{\sqrt{\cos\alpha+\cot x\sin\alpha}}$$`,
        ],
        [
          "Later we go back",
          x`$$\cos\alpha+\cot x\sin\alpha = \frac{\sin(x+\alpha)}{\sin x}$$`,
        ],
      ],
      used: [
        [x`\sin(A+B) = \sin A\cos B+\cos A\sin B`, "Sine of a sum."],
        "power",
      ],
      letters: [[x`\alpha`, "a fixed angle"]],
    }),
  }),
  road({
    n: 19,
    f: x`\sqrt{\frac{1-\sqrt x}{1+\sqrt x}}`,
    F: x`-2\sqrt{1-x}+\cos^{-1}\sqrt x+\sqrt{x-x^2}`,
    topic: "Put x = cos² θ",
    look: { x: [0.004, 0.99] },
    plan: free(
      "Substitution with cosine",
      x`Put $\sqrt x = \cos\theta$. Then half angles remove the root.`,
      [
        [
          x`\frac{1-\cos\theta}{1+\cos\theta} = \tan^2\frac\theta2`,
          "Half angle formula.",
        ],
        "half",
        "sin",
      ],
      [[x`\theta`, x`$\cos^{-1}\sqrt x$`]],
      [
        [
          "New letter",
          x`$$x = \cos^2\theta,\quad dx = -2\sin\theta\cos\theta\,d\theta$$`,
        ],
        [
          "Write it with θ",
          x`$$\tan\frac\theta2\cdot\sin\theta = 2\sin^2\frac\theta2 = 1-\cos\theta$$
$$-2\int(1-\cos\theta)\cos\theta\,d\theta$$`,
        ],
        ["Integrate", x`$$-2\sin\theta+\theta+\frac{\sin 2\theta}{2}+C$$`],
        ["Back to x", x`$$-2\sqrt{1-x}+\cos^{-1}\sqrt x+\sqrt{x-x^2}+C$$`],
      ],
      [
        [
          "Why cosine?",
          x`$\frac{1-\cos\theta}{1+\cos\theta}$ is a complete square: $\tan^2\frac\theta2$. So put $\sqrt x = \cos\theta$.`,
        ],
        [
          "New letter",
          x`$$x = \cos^2\theta$$
$$dx = -2\sin\theta\cos\theta\,d\theta$$`,
        ],
        [
          "The root",
          x`$$\sqrt{\frac{1-\cos\theta}{1+\cos\theta}} = \tan\frac\theta2$$`,
        ],
        [
          "Multiply",
          x`$$\tan\frac\theta2\cdot\sin\theta = \frac{\sin\frac\theta2}{\cos\frac\theta2}\cdot 2\sin\frac\theta2\cos\frac\theta2 = 2\sin^2\frac\theta2$$
$$= 1-\cos\theta$$`,
        ],
        [
          "Integral with θ",
          x`$$-2\int(1-\cos\theta)\cos\theta\,d\theta = \int(-2\cos\theta+1+\cos 2\theta)\,d\theta$$`,
        ],
        ["Integrate", x`$$-2\sin\theta+\theta+\frac{\sin 2\theta}{2}+C$$`],
        [
          "Back to x",
          x`$\sin\theta = \sqrt{1-x}$ and $\frac{\sin 2\theta}{2} = \sin\theta\cos\theta = \sqrt{x-x^2}$.
$$-2\sqrt{1-x}+\cos^{-1}\sqrt x+\sqrt{x-x^2}+C$$`,
        ],
      ],
    ),
  }),
  road({
    n: 20,
    f: x`\frac{2+\sin 2x}{1+\cos 2x}e^x`,
    F: x`e^x\tan x`,
    topic: "A function plus its derivative",
    look: { x: [-1.35, 1.15] },
    plan: free(
      "Double angles, then the rule for eˣ",
      x`The fraction is $\tan x$ plus its derivative.`,
      ["ex", [x`1+\cos 2x = 2\cos^2x`, "Double angle."]],
      [
        ["f(x)", x`here $\tan x$`],
        ["f'(x)", x`its derivative $\sec^2x$`],
      ],
      [
        [
          "Use double angles",
          x`$$\frac{2+2\sin x\cos x}{2\cos^2x} = \sec^2x+\tan x$$`,
        ],
        ["Use the rule", x`$$\int e^x(\tan x+\sec^2x)\,dx = e^x\tan x+C$$`],
      ],
      [
        ["Lower part", x`$$1+\cos 2x = 2\cos^2x$$`],
        ["Upper part", x`$$2+\sin 2x = 2+2\sin x\cos x$$`],
        [
          "Divide",
          x`$$\frac{2}{2\cos^2x}+\frac{2\sin x\cos x}{2\cos^2x} = \sec^2x+\tan x$$`,
        ],
        ["Function and derivative", x`$$f(x) = \tan x,\quad f'(x) = \sec^2x$$`],
        ["Use the rule", x`$$\int e^x(\tan x+\sec^2x)\,dx = e^x\tan x+C$$`],
      ],
      {
        kind: "bars",
        rows: [
          ["eˣ · tan x", x`e^x\tan x`],
          ["eˣ · sec² x", x`e^x\sec^2x`],
        ],
        total: ["f(x)", x`e^x\tan x+e^x\sec^2x`],
      },
    ),
  }),
  road({
    n: 21,
    f: x`\frac{x^2+x+1}{(x+1)^2(x+2)}`,
    F: x`-2\log|x+1|-\frac{1}{x+1}+3\log|x+2|`,
    topic: "A bracket with a square",
    look: { x: [-0.6, 5] },
    plan: fractions(x`-2\log|x+1|-\frac{1}{x+1}+3\log|x+2|`, {
      form: x`\frac{x^2+x+1}{(x+1)^2(x+2)} = \frac{A}{x+1}+\frac{B}{(x+1)^2}+\frac{C}{x+2}`,
      equal: "x^2+x+1 = A(x+1)(x+2)+B(x+2)+C(x+1)^2",
      find: [
        x`x = -1:\quad B = 1`,
        x`x = -2:\quad C = 3`,
        x`\text{compare } x^2:\quad 1 = A+C,\quad A = -2`,
      ],
      parts: [
        [x`-\frac{2}{x+1}`, x`-2\log|x+1|`, LOG],
        [
          x`\frac{1}{(x+1)^2}`,
          x`-\frac{1}{x+1}`,
          "Power rule for $(x+1)^{-2}$.",
        ],
        [x`\frac{3}{x+2}`, x`3\log|x+2|`],
      ],
      used: ["power"],
    }),
  }),
  road({
    n: 22,
    f: x`\tan^{-1}\sqrt{\frac{1-x}{1+x}}`,
    F: x`\frac12\left[x\cos^{-1}x-\sqrt{1-x^2}\right]`,
    topic: "Half of an inverse cosine",
    look: { x: [-0.96, 0.97] },
    plan: free(
      "Short form first, then by parts",
      x`Put $x = \cos\theta$. The function is only $\frac12\cos^{-1}x$.`,
      [
        [
          x`\frac{1-\cos\theta}{1+\cos\theta} = \tan^2\frac\theta2`,
          "Half angle formula.",
        ],
        "parts",
      ],
      [[x`\theta`, x`$\cos^{-1}x$`]],
      [
        [
          "Short form",
          x`$$\tan^{-1}\sqrt{\frac{1-\cos\theta}{1+\cos\theta}} = \frac\theta2 = \frac12\cos^{-1}x$$`,
        ],
        [
          "By parts with 1",
          x`$$\frac12\left[x\cos^{-1}x+\int\frac{x}{\sqrt{1-x^2}}\,dx\right]$$`,
        ],
        ["Result", x`$$\frac12\left[x\cos^{-1}x-\sqrt{1-x^2}\right]+C$$`],
      ],
      [
        [
          "Put x = cos θ",
          x`$$\sqrt{\frac{1-\cos\theta}{1+\cos\theta}} = \tan\frac\theta2$$`,
        ],
        [
          "Short form",
          x`$$\tan^{-1}\left(\tan\frac\theta2\right) = \frac\theta2 = \frac12\cos^{-1}x$$`,
        ],
        [
          "By parts with 1",
          x`First function $\cos^{-1}x$, second function 1. The derivative of $\cos^{-1}x$ is $-\frac{1}{\sqrt{1-x^2}}$.
$$\frac12\left[x\cos^{-1}x+\int\frac{x}{\sqrt{1-x^2}}\,dx\right]$$`,
        ],
        [
          "The integral that is left",
          x`Put $t = 1-x^2$:
$$\int\frac{x}{\sqrt{1-x^2}}\,dx = -\sqrt{1-x^2}$$`,
        ],
        ["Result", x`$$\frac12\left[x\cos^{-1}x-\sqrt{1-x^2}\right]+C$$`],
      ],
      {
        kind: "bars",
        rows: [
          ["given formula", x`\tan^{-1}\sqrt{\frac{1-x}{1+x}}`],
          ["½ cos⁻¹ x", x`\frac12\cos^{-1}x`],
        ],
        same: true,
      },
    ),
  }),
  road({
    n: 23,
    f: x`\frac{\sqrt{x^2+1}\left[\log(x^2+1)-2\log x\right]}{x^4}`,
    F: x`-\frac13\left(1+\frac{1}{x^2}\right)^{\frac32}\left[\log\left(1+\frac{1}{x^2}\right)-\frac23\right]`,
    topic: "Everything depends on 1 + 1/x²",
    look: { x: [0.6, 3] },
    plan: swap(
      x`-\frac13\left(1+\frac{1}{x^2}\right)^{\frac32}\left[\log\left(1+\frac{1}{x^2}\right)-\frac23\right]`,
      {
        t: x`1+\frac{1}{x^2}`,
        dt: x`-\frac{2}{x^3}`,
        g: x`-\frac12\sqrt t\log t`,
        G: x`-\frac13t^{\frac32}\left[\log t-\frac23\right]`,
        why: x`$\log(x^2+1)-2\log x = \log\frac{x^2+1}{x^2} = \log\left(1+\frac{1}{x^2}\right)$. And $\sqrt{x^2+1} = x\sqrt{1+\frac{1}{x^2}}$.`,
        extra: [
          [
            "Simplify",
            x`$$f(x) = \frac{1}{x^3}\sqrt{1+\frac{1}{x^2}}\,\log\left(1+\frac{1}{x^2}\right)$$`,
          ],
          [
            "By parts with t",
            x`First function $\log t$, second function $\sqrt t$.
$$\int\sqrt t\log t\,dt = \frac23t^{\frac32}\log t-\frac49t^{\frac32}$$`,
          ],
        ],
        used: ["parts", "power"],
      },
    ),
  }),
  water({
    n: 24,
    integral: x`\int_{\frac{\pi}{2}}^{\pi}e^x\left(\frac{1-\sin x}{1-\cos x}\right)dx`,
    topic: "A function plus its derivative",
    tank: {
      f: x`e^x\left(\frac{1-\sin x}{1-\cos x}\right)`,
      F: x`-e^x\cot\frac x2`,
      from: PI / 2,
      to: PI,
      ends: ["π/2", "π"],
      total: ["e^(π/2)", x`e^{\frac{\pi}{2}}`],
    },
    ways: [
      border(
        x`\int_{\frac{\pi}{2}}^{\pi}e^x\left(\frac{1-\sin x}{1-\cos x}\right)dx`,
        {
          F: x`-e^x\cot\frac x2`,
          a: x`\frac{\pi}{2}`,
          b: x`\pi`,
          top: x`-e^{\pi}\cot\frac{\pi}{2} = 0`,
          low: x`-e^{\frac{\pi}{2}}\cot\frac{\pi}{4} = -e^{\frac{\pi}{2}}`,
          result: x`0-\left(-e^{\frac{\pi}{2}}\right) = e^{\frac{\pi}{2}}`,
          find: [
            [
              "Use half angles",
              x`$$\frac{1-2\sin\frac x2\cos\frac x2}{2\sin^2\frac x2} = \frac12\text{cosec}^2\frac x2-\cot\frac x2$$`,
            ],
            [
              "Function and derivative",
              x`$$f = -\cot\frac x2,\quad f' = \frac12\text{cosec}^2\frac x2$$
$$F(x) = -e^x\cot\frac x2$$`,
            ],
          ],
          used: ["ex", [x`1-\cos x = 2\sin^2\frac x2`, "Half angle formula."]],
        },
      ),
    ],
    answer: x`$e^{\frac{\pi}{2}}$`,
  }),
  water({
    n: 25,
    integral: x`\int_0^{\frac{\pi}{4}}\frac{\sin x\cos x}{\cos^4x+\sin^4x}\,dx`,
    topic: "Divide by cos⁴ x",
    tank: {
      f: x`\frac{\sin x\cos x}{\cos^4x+\sin^4x}`,
      F: x`\frac12\tan^{-1}(\tan^2x)`,
      from: 0,
      to: PI / 4,
      ends: ["0", "π/4"],
      total: ["π/8", x`\frac{\pi}{8}`],
    },
    ways: [
      border(
        x`\int_0^{\frac{\pi}{4}}\frac{\sin x\cos x}{\cos^4x+\sin^4x}\,dx`,
        {
          F: x`\frac12\tan^{-1}(\tan^2x)`,
          a: "0",
          b: x`\frac{\pi}{4}`,
          top: x`\frac12\tan^{-1}1 = \frac{\pi}{8}`,
          low: "0",
          result: x`\frac{\pi}{8}-0 = \frac{\pi}{8}`,
          find: [
            ["Divide by cos⁴ x", x`$$\frac{\tan x\sec^2x}{1+\tan^4x}$$`],
            [
              "New letter",
              x`$$t = \tan^2x,\quad dt = 2\tan x\sec^2x\,dx$$
$$\frac12\int\frac{dt}{1+t^2} = \frac12\tan^{-1}t$$`,
            ],
            ["Find F", x`$$F(x) = \frac12\tan^{-1}(\tan^2x)$$`],
          ],
          used: ["swap", "atan"],
        },
      ),
    ],
    answer: x`$\dfrac{\pi}{8}$`,
  }),
  water({
    n: 26,
    integral: x`\int_0^{\frac{\pi}{2}}\frac{\cos^2x\,dx}{\cos^2x+4\sin^2x}`,
    topic: "Everything becomes a tangent",
    tank: {
      f: x`\frac{\cos^2x}{\cos^2x+4\sin^2x}`,
      from: 0,
      to: PI / 2,
      ends: ["0", "π/2"],
      total: ["π/6", x`\frac{\pi}{6}`],
    },
    ways: [
      steps(
        "Divide by cos² x, then partial fractions",
        x`Put $t = \tan x$. The new borders are 0 and infinity.`,
        [INT.swap, INT.atan, INT.atanA],
        [
          ["t", x`$\tan x$`],
          [x`\infty`, "t grows without end, when x goes to a right angle"],
        ],
        [
          [
            "New letter",
            x`$$t = \tan x,\quad dx = \frac{dt}{1+t^2}$$
$$\int_0^{\infty}\frac{dt}{(1+4t^2)(1+t^2)}$$`,
          ],
          [
            "Partial fractions",
            x`$$\frac{1}{(1+4t^2)(1+t^2)} = \frac13\left[\frac{4}{1+4t^2}-\frac{1}{1+t^2}\right]$$`,
          ],
          [
            "Integrate",
            x`$$\frac13\left[2\tan^{-1}2t-\tan^{-1}t\right]_0^{\infty} = \frac13\left(\pi-\frac{\pi}{2}\right) = \frac{\pi}{6}$$`,
          ],
        ],
        [
          [
            "Divide by cos² x",
            x`$$\frac{\cos^2x}{\cos^2x+4\sin^2x} = \frac{1}{1+4\tan^2x}$$`,
          ],
          [
            "New letter",
            x`$$t = \tan x,\quad dt = \sec^2x\,dx = (1+t^2)\,dx$$
So $dx = \frac{dt}{1+t^2}$.`,
          ],
          [
            "New borders",
            x`$x = 0$ gives $t = 0$. For $x\to\frac{\pi}{2}$ the tangent grows without end: $t\to\infty$.
$$\int_0^{\infty}\frac{dt}{(1+4t^2)(1+t^2)}$$`,
          ],
          [
            "Partial fractions",
            x`Write $y = t^2$ for a moment.
$$\frac{1}{(1+4y)(1+y)} = \frac13\left[\frac{4}{1+4y}-\frac{1}{1+y}\right]$$`,
          ],
          [
            "Integrate",
            x`$$\int\frac{4}{1+4t^2}\,dt = 2\tan^{-1}2t$$
$$\int\frac{1}{1+t^2}\,dt = \tan^{-1}t$$`,
          ],
          [
            "Put in the borders",
            x`For $t\to\infty$ the inverse tangent goes to $\frac{\pi}{2}$.
$$\frac13\left(2\cdot\frac{\pi}{2}-\frac{\pi}{2}\right) = \frac{\pi}{6}$$`,
          ],
        ],
      ),
    ],
    answer: x`$\dfrac{\pi}{6}$`,
  }),
  water({
    n: 27,
    integral: x`\int_{\frac{\pi}{6}}^{\frac{\pi}{3}}\frac{\sin x+\cos x}{\sqrt{\sin 2x}}\,dx`,
    topic: "sin 2x hides a square",
    tank: {
      f: x`\frac{\sin x+\cos x}{\sqrt{\sin 2x}}`,
      F: x`\sin^{-1}(\sin x-\cos x)`,
      from: PI / 6,
      to: PI / 3,
      ends: ["π/6", "π/3"],
      total: ["2 sin⁻¹ ((√3 − 1)/2)", x`2\sin^{-1}\frac{\sqrt3-1}{2}`],
    },
    ways: [
      border(
        x`\int_{\frac{\pi}{6}}^{\frac{\pi}{3}}\frac{\sin x+\cos x}{\sqrt{\sin 2x}}\,dx`,
        {
          F: x`\sin^{-1}(\sin x-\cos x)`,
          a: x`\frac{\pi}{6}`,
          b: x`\frac{\pi}{3}`,
          top: x`\sin^{-1}\frac{\sqrt3-1}{2}`,
          low: x`\sin^{-1}\frac{1-\sqrt3}{2} = -\sin^{-1}\frac{\sqrt3-1}{2}`,
          result: x`2\sin^{-1}\frac{\sqrt3-1}{2}`,
          find: [
            [
              "Which letter?",
              x`The top $\sin x+\cos x$ is the derivative of $\sin x-\cos x$. So put $t = \sin x-\cos x$.`,
            ],
            [
              "Write sin 2x with t",
              x`$$t^2 = 1-\sin 2x\ \Rightarrow\ \sin 2x = 1-t^2$$`,
            ],
            [
              "Find F",
              x`$$\int\frac{dt}{\sqrt{1-t^2}} = \sin^{-1}t$$
$$F(x) = \sin^{-1}(\sin x-\cos x)$$`,
            ],
          ],
          used: ["swap", "asin", "one"],
        },
      ),
    ],
    answer: x`$2\sin^{-1}\dfrac{\sqrt3-1}{2}$`,
  }),
  water({
    n: 28,
    integral: x`\int_0^1\frac{dx}{\sqrt{1+x}-\sqrt x}`,
    topic: "Remove the roots below",
    tank: {
      f: x`\frac{1}{\sqrt{1+x}-\sqrt x}`,
      F: x`\frac23(1+x)^{\frac32}+\frac23x^{\frac32}`,
      from: 0,
      to: 1,
      ends: ["0", "1"],
      total: ["4√2/3", x`\frac{4\sqrt2}{3}`],
    },
    ways: [
      border(x`\int_0^1\frac{dx}{\sqrt{1+x}-\sqrt x}`, {
        F: x`\frac23(1+x)^{\frac32}+\frac23x^{\frac32}`,
        a: "0",
        b: "1",
        top: x`\frac23\cdot 2\sqrt2+\frac23`,
        low: x`\frac23`,
        result: x`\frac{4\sqrt2}{3}`,
        find: [
          [
            "Multiply with the sum of the roots",
            x`$$\frac{\sqrt{1+x}+\sqrt x}{(1+x)-x} = \sqrt{1+x}+\sqrt x$$`,
          ],
          ["Find F", x`$$F(x) = \frac23(1+x)^{\frac32}+\frac23x^{\frac32}$$`],
        ],
        used: ["power", ["(p-q)(p+q) = p^2-q^2", "Difference of two squares."]],
      }),
    ],
    answer: x`$\dfrac{4\sqrt2}{3}$`,
  }),
  water({
    n: 29,
    integral: x`\int_0^{\frac{\pi}{4}}\frac{\sin x+\cos x}{9+16\sin 2x}\,dx`,
    topic: "The same trick as in question 27",
    tank: {
      f: x`\frac{\sin x+\cos x}{9+16\sin 2x}`,
      F: x`\frac{1}{40}\log\left|\frac{5+4(\sin x-\cos x)}{5-4(\sin x-\cos x)}\right|`,
      from: 0,
      to: PI / 4,
      ends: ["0", "π/4"],
      total: ["(1/40) log 9", x`\frac{1}{40}\log 9`],
    },
    ways: [
      border(x`\int_0^{\frac{\pi}{4}}\frac{\sin x+\cos x}{9+16\sin 2x}\,dx`, {
        F: x`\frac{1}{40}\log\left|\frac{5+4t}{5-4t}\right|`,
        a: "0",
        b: x`\frac{\pi}{4}`,
        top: x`\frac{1}{40}\log 1 = 0\quad(t = 0)`,
        low: x`\frac{1}{40}\log\frac19\quad(t = -1)`,
        result: x`0-\frac{1}{40}\log\frac19 = \frac{1}{40}\log 9`,
        find: [
          [
            "New letter",
            x`$$t = \sin x-\cos x,\quad dt = (\cos x+\sin x)\,dx$$
$$\sin 2x = 1-t^2$$`,
          ],
          ["Lower part with t", x`$$9+16(1-t^2) = 25-16t^2$$`],
          [
            "Integrate",
            x`$$\int\frac{dt}{5^2-(4t)^2} = \frac14\cdot\frac{1}{10}\log\left|\frac{5+4t}{5-4t}\right|$$`,
          ],
        ],
        used: ["swap", "logB", "one"],
        letters: [["t", x`$\sin x-\cos x$`]],
      }),
    ],
    answer: x`$\dfrac{1}{40}\log 9$`,
  }),
  water({
    n: 30,
    integral: x`\int_0^{\frac{\pi}{2}}\sin 2x\tan^{-1}(\sin x)\,dx`,
    topic: "Substitution, then by parts",
    tank: {
      f: x`\sin 2x\tan^{-1}(\sin x)`,
      F: x`(\sin^2x+1)\tan^{-1}(\sin x)-\sin x`,
      from: 0,
      to: PI / 2,
      ends: ["0", "π/2"],
      total: ["π/2 − 1", x`\frac{\pi}{2}-1`],
    },
    ways: [
      border(x`\int_0^{\frac{\pi}{2}}\sin 2x\tan^{-1}(\sin x)\,dx`, {
        F: x`(t^2+1)\tan^{-1}t-t`,
        a: "0",
        b: x`\frac{\pi}{2}`,
        top: x`2\cdot\frac{\pi}{4}-1 = \frac{\pi}{2}-1\quad(t = 1)`,
        low: x`0\quad(t = 0)`,
        result: x`\frac{\pi}{2}-1`,
        find: [
          [
            "New letter",
            x`$$t = \sin x,\quad\sin 2x\,dx = 2\sin x\cos x\,dx = 2t\,dt$$`,
          ],
          [
            "By parts",
            x`First function $\tan^{-1}t$, second function $2t$.
$$\int 2t\tan^{-1}t\,dt = t^2\tan^{-1}t-\int\frac{t^2}{1+t^2}\,dt$$`,
          ],
          [
            "The integral that is left",
            x`$$\int\left(1-\frac{1}{1+t^2}\right)dt = t-\tan^{-1}t$$
$$F = (t^2+1)\tan^{-1}t-t$$`,
          ],
        ],
        used: ["swap", "parts", "atan"],
        letters: [["t", x`$\sin x$`]],
      }),
    ],
    answer: x`$\dfrac{\pi}{2}-1$`,
  }),
  water({
    n: 31,
    integral: x`\int_1^4\left[|x-1|+|x-2|+|x-3|\right]dx`,
    topic: "Three corners",
    tank: {
      f: "|x-1|+|x-2|+|x-3|",
      from: 1,
      to: 4,
      ends: ["1", "4"],
      total: ["19/2", x`\frac{19}{2}`],
    },
    ways: [
      steps(
        "One absolute value after the other",
        "Each absolute value gives triangles.",
        [
          INT.sum,
          INT.split,
          [
            x`\text{area} = \frac12\times\text{base}\times\text{height}`,
            "Area of a triangle.",
          ],
        ],
        [["|x-2|", "distance of $x$ from 2"]],
        [
          [
            "First part",
            x`$$\int_1^4|x-1|\,dx = \frac12\times 3\times 3 = \frac92$$`,
          ],
          [
            "Second part",
            x`$$\int_1^4|x-2|\,dx = \frac12+\frac12\times 2\times 2 = \frac52$$`,
          ],
          [
            "Third part",
            x`$$\int_1^4|x-3|\,dx = \frac12\times 2\times 2+\frac12 = \frac52$$`,
          ],
          ["Add", x`$$\frac92+\frac52+\frac52 = \frac{19}{2}$$`],
        ],
        [
          [
            "Split the sum",
            "The integral of a sum is the sum of the integrals. So take each absolute value alone.",
          ],
          [
            "|x − 1| from 1 to 4",
            x`The corner is at 1. One triangle with base 3 and height 3.
$$\frac12\times 3\times 3 = \frac92$$`,
          ],
          [
            "|x − 2| from 1 to 4",
            x`The corner is at 2. Left triangle: base 1. Right triangle: base 2.
$$\frac12\times 1\times 1+\frac12\times 2\times 2 = \frac52$$`,
          ],
          [
            "|x − 3| from 1 to 4",
            x`The corner is at 3. Left triangle: base 2. Right triangle: base 1.
$$\frac12\times 2\times 2+\frac12\times 1\times 1 = \frac52$$`,
          ],
          ["Add", x`$$\frac92+\frac52+\frac52 = \frac{19}{2}$$`],
        ],
      ),
    ],
    answer: x`$\dfrac{19}{2}$`,
  }),
  water({
    n: 32,
    integral: x`\int_1^3\frac{dx}{x^2(x+1)}`,
    ask: prove(x`\int_1^3\frac{dx}{x^2(x+1)}`, x`\frac23+\log\frac23`),
    topic: "Partial fractions with x²",
    tank: {
      f: x`\frac{1}{x^2(x+1)}`,
      F: x`-\log|x|-\frac1x+\log|x+1|`,
      from: 1,
      to: 3,
      ends: ["1", "3"],
      total: ["2/3 + log(2/3)", x`\frac23+\log\frac23`],
    },
    ways: [
      border(x`\int_1^3\frac{dx}{x^2(x+1)}`, {
        F: x`\log\left|\frac{x+1}{x}\right|-\frac1x`,
        a: "1",
        b: "3",
        top: x`\log\frac43-\frac13`,
        low: x`\log 2-1`,
        result: x`\log\frac{4}{3\cdot 2}-\frac13+1 = \frac23+\log\frac23`,
        find: [
          [
            "Partial fractions",
            x`$$1 = Ax(x+1)+B(x+1)+Cx^2$$
$$B = 1,\quad C = 1,\quad A = -1$$
$$\frac{1}{x^2(x+1)} = -\frac1x+\frac{1}{x^2}+\frac{1}{x+1}$$`,
          ],
          ["Find F", x`$$F(x) = -\log|x|-\frac1x+\log|x+1|$$`],
        ],
        used: ["inv", "power"],
      }),
    ],
    answer: x`$\dfrac23+\log\dfrac23$`,
  }),
  water({
    n: 33,
    integral: x`\int_0^1xe^x\,dx`,
    ask: prove(x`\int_0^1xe^x\,dx`, "1"),
    topic: "By parts, and exactly 1",
    tank: {
      f: "xe^x",
      F: "xe^x-e^x",
      from: 0,
      to: 1,
      ends: ["0", "1"],
      total: ["1", "1"],
    },
    ways: [
      border(x`\int_0^1xe^x\,dx`, {
        F: "xe^x-e^x",
        a: "0",
        b: "1",
        top: "e-e = 0",
        low: "0-1 = -1",
        result: "0-(-1) = 1",
        find: [
          [
            "By parts",
            x`First function $x$, second function $e^x$.
$$\int xe^x\,dx = xe^x-\int e^x\,dx = xe^x-e^x$$`,
          ],
        ],
        used: ["parts", "exp"],
      }),
    ],
    answer: "$1$",
  }),
  water({
    n: 34,
    integral: x`\int_{-1}^1x^{17}\cos^4x\,dx`,
    ask: prove(x`\int_{-1}^1x^{17}\cos^4x\,dx`, "0"),
    topic: "An odd function",
    tank: {
      f: x`x^{17}\cos^4x`,
      from: -1,
      to: 1,
      ends: ["−1", "1"],
      total: ["0", "0"],
    },
    ways: [
      steps(
        "Odd function",
        "The left part and the right part cancel.",
        [INT.odd],
        [[x`\text{odd}`, "$f(-x) = -f(x)$"]],
        [
          ["Even or odd?", x`$$(-x)^{17}\cos^4(-x) = -x^{17}\cos^4x$$`],
          [
            "Result",
            "The function is odd and the borders are $-1$ and $1$. So the integral is $0$. (Proved)",
          ],
        ],
        [
          ["Look at the borders", "They are $-1$ and $1$: opposite numbers."],
          ["First factor", "$(-x)^{17} = -x^{17}$, because 17 is odd."],
          ["Second factor", x`$\cos(-x) = \cos x$, so $\cos^4(-x) = \cos^4x$.`],
          ["Together", "$f(-x) = -f(x)$. The function is odd."],
          ["Result", "Left and right cancel. The integral is $0$. (Proved)"],
        ],
      ),
    ],
    answer: "$0$, because the function is odd",
  }),
  water({
    n: 35,
    integral: x`\int_0^{\frac{\pi}{2}}\sin^3x\,dx`,
    ask: prove(x`\int_0^{\frac{\pi}{2}}\sin^3x\,dx`, x`\frac23`),
    topic: "Keep one sine for dt",
    tank: {
      f: x`\sin^3x`,
      F: x`-\cos x+\frac13\cos^3x`,
      from: 0,
      to: PI / 2,
      ends: ["0", "π/2"],
      total: ["2/3", x`\frac23`],
    },
    ways: [
      border(x`\int_0^{\frac{\pi}{2}}\sin^3x\,dx`, {
        F: x`-\cos x+\frac13\cos^3x`,
        a: "0",
        b: x`\frac{\pi}{2}`,
        top: "0",
        low: x`-1+\frac13 = -\frac23`,
        result: x`0-\left(-\frac23\right) = \frac23`,
        find: [
          ["Change two sines", x`$$\sin^3x = (1-\cos^2x)\sin x$$`],
          [
            "New letter",
            x`$$t = \cos x,\quad dt = -\sin x\,dx$$
$$-\int(1-t^2)\,dt = -t+\frac{t^3}{3}$$`,
          ],
          ["Find F", x`$$F(x) = -\cos x+\frac13\cos^3x$$`],
        ],
        used: ["one", "swap", "power"],
      }),
    ],
    answer: x`$\dfrac23$`,
  }),
  water({
    n: 36,
    integral: x`\int_0^{\frac{\pi}{4}}2\tan^3x\,dx`,
    ask: prove(x`\int_0^{\frac{\pi}{4}}2\tan^3x\,dx`, x`1-\log 2`),
    topic: "Change one tan²",
    tank: {
      f: x`2\tan^3x`,
      F: x`\tan^2x+2\log|\cos x|`,
      from: 0,
      to: PI / 4,
      ends: ["0", "π/4"],
      total: ["1 − log 2", x`1-\log 2`],
    },
    ways: [
      border(x`\int_0^{\frac{\pi}{4}}2\tan^3x\,dx`, {
        F: x`\tan^2x+2\log|\cos x|`,
        a: "0",
        b: x`\frac{\pi}{4}`,
        top: x`1+2\log\frac{1}{\sqrt2} = 1-\log 2`,
        low: "0",
        result: x`1-\log 2`,
        find: [
          [
            "Change tan²",
            x`$$2\tan^3x = 2\tan x(\sec^2x-1) = 2\tan x\sec^2x-2\tan x$$`,
          ],
          [
            "Find F",
            x`First part with $t = \tan x$: $\int 2t\,dt = t^2$.
$$F(x) = \tan^2x+2\log|\cos x|$$`,
          ],
        ],
        used: ["tan2", "swap", "tan"],
      }),
    ],
    answer: x`$1-\log 2$`,
  }),
  water({
    n: 37,
    integral: x`\int_0^1\sin^{-1}x\,dx`,
    ask: prove(x`\int_0^1\sin^{-1}x\,dx`, x`\frac{\pi}{2}-1`),
    topic: "By parts with 1",
    tank: {
      f: x`\sin^{-1}x`,
      F: x`x\sin^{-1}x+\sqrt{1-x^2}`,
      from: 0,
      to: 1,
      ends: ["0", "1"],
      total: ["π/2 − 1", x`\frac{\pi}{2}-1`],
    },
    ways: [
      border(x`\int_0^1\sin^{-1}x\,dx`, {
        F: x`x\sin^{-1}x+\sqrt{1-x^2}`,
        a: "0",
        b: "1",
        top: x`1\cdot\frac{\pi}{2}+0`,
        low: "0+1 = 1",
        result: x`\frac{\pi}{2}-1`,
        find: [
          [
            "By parts with 1",
            x`First function $\sin^{-1}x$, second function 1.
$$x\sin^{-1}x-\int\frac{x}{\sqrt{1-x^2}}\,dx$$`,
          ],
          [
            "The integral that is left",
            x`Put $t = 1-x^2$:
$$-\int\frac{x}{\sqrt{1-x^2}}\,dx = \sqrt{1-x^2}$$
$$F(x) = x\sin^{-1}x+\sqrt{1-x^2}$$`,
          ],
        ],
        used: ["parts", "swap"],
      }),
    ],
    answer: x`$\dfrac{\pi}{2}-1$`,
  }),
  road({
    n: 38,
    f: x`\frac{1}{e^x+e^{-x}}`,
    F: x`\tan^{-1}(e^x)`,
    topic: "Multiply with eˣ",
    ask: x`$\displaystyle\int\frac{dx}{e^x+e^{-x}}$ is equal to`,
    options: [
      x`(A) $\tan^{-1}(e^x)+C$`,
      x`(B) $\tan^{-1}(e^{-x})+C$`,
      x`(C) $\log(e^x-e^{-x})+C$`,
      x`(D) $\log(e^x+e^{-x})+C$`,
    ],
    look: { x: [-4, 4] },
    plan: swap(x`\tan^{-1}(e^x)`, {
      t: "e^x",
      dt: "e^x",
      g: x`\frac{1}{t^2+1}`,
      G: x`\tan^{-1}t`,
      why: "Multiply top and bottom with $e^x$. Then the derivative of $e^x$ stands on top.",
      extra: [
        [
          "Multiply with eˣ",
          x`$$\frac{e^x}{e^{2x}+1} = \frac{e^x}{(e^x)^2+1}$$`,
        ],
      ],
      used: ["atan"],
    }),
    answer: x`(A) $\tan^{-1}(e^x)+C$`,
  }),
  road({
    n: 39,
    f: x`\frac{\cos 2x}{(\sin x+\cos x)^2}`,
    F: x`\log|\sin x+\cos x|`,
    topic: "Difference of two squares on top",
    ask: x`$\displaystyle\int\frac{\cos 2x}{(\sin x+\cos x)^2}\,dx$ is equal to`,
    options: [
      x`(A) $\frac{-1}{\sin x+\cos x}+C$`,
      x`(B) $\log|\sin x+\cos x|+C$`,
      x`(C) $\log|\sin x-\cos x|+C$`,
      x`(D) $\frac{1}{(\sin x+\cos x)^2}$`,
    ],
    look: { x: [-0.6, 2.15] },
    plan: swap(x`\log|\sin x+\cos x|`, {
      t: x`\sin x+\cos x`,
      dt: x`\cos x-\sin x`,
      g: x`\frac1t`,
      G: x`\log|t|`,
      why: x`$\cos 2x = \cos^2x-\sin^2x$. One factor cancels.`,
      extra: [
        [
          "Cancel one factor",
          x`$$\frac{(\cos x-\sin x)(\cos x+\sin x)}{(\sin x+\cos x)^2} = \frac{\cos x-\sin x}{\sin x+\cos x}$$`,
        ],
      ],
      used: [[x`\cos 2x = \cos^2x-\sin^2x`, "Double angle."], "inv"],
    }),
    answer: x`(B) $\log|\sin x+\cos x|+C$`,
  }),
  water({
    n: 40,
    integral: x`\int_a^bxf(x)\,dx`,
    ask: x`If $f(a+b-x) = f(x)$, then $\displaystyle\int_a^bxf(x)\,dx$ is equal to`,
    options: [
      x`(A) $\frac{a+b}{2}\int_a^bf(b-x)\,dx$`,
      x`(B) $\frac{a+b}{2}\int_a^bf(b+x)\,dx$`,
      x`(C) $\frac{b-a}{2}\int_a^bf(x)\,dx$`,
      x`(D) $\frac{a+b}{2}\int_a^bf(x)\,dx$`,
    ],
    topic: "f looks the same from both sides",
    tank: {
      title: "Example: a = 1, b = 3, f(x) = (x − 1)(3 − x)",
      f: "x(x-1)(3-x)",
      from: 1,
      to: 3,
      ends: ["1", "3"],
      total: ["8/3", x`\frac83`],
      mirror: {
        f: "(4-x)(x-1)(3-x)",
        own: "x · f(x)",
        name: "(a + b − x) · f(x)",
        sum: "4(x-1)(3-x)",
      },
      note: "The upper line is (a + b) · f(x). The blue part is exactly half of it.",
    },
    ways: [
      steps(
        "Read it from the other side, then add",
        "Replace x by a + b − x. Then f stays the same.",
        [INT.mirror2],
        [I, ["a+b-x", "the same place, measured from the other side"]],
        [
          ["From the other side", x`$$I = \int_a^b(a+b-x)f(x)\,dx$$`],
          ["Add both", x`$$2I = (a+b)\int_a^bf(x)\,dx$$`],
          [
            "Divide by 2",
            x`$$I = \frac{a+b}{2}\int_a^bf(x)\,dx$$
Answer **(D)**.`,
          ],
        ],
        [
          ["Call the integral I", x`$$I = \int_a^bxf(x)\,dx$$`],
          ["Replace x by a + b − x", x`$$I = \int_a^b(a+b-x)f(a+b-x)\,dx$$`],
          [
            "Use the condition",
            x`$f(a+b-x) = f(x)$, so
$$I = \int_a^b(a+b-x)f(x)\,dx$$`,
          ],
          [
            "Add both lines",
            x`$x$ and $-x$ cancel.
$$2I = \int_a^b(a+b)f(x)\,dx = (a+b)\int_a^bf(x)\,dx$$`,
          ],
          [
            "Divide by 2",
            x`$$I = \frac{a+b}{2}\int_a^bf(x)\,dx$$
Answer **(D)**.`,
          ],
        ],
      ),
    ],
    answer: x`(D) $\frac{a+b}{2}\int_a^bf(x)\,dx$`,
  }),
];
