import type { Question } from "../shared/exercises";
import { hill } from "../shared/hill";
import { stairs10 } from "./2d-frames/roads";
import { chainQuestion } from "./make";
import { free, rules, RULE, spread, twoWay, type Pair } from "./ways";

const x = String.raw;
const AB: Pair[] = [["a,\\ b", "fixed numbers"]];
const quotient5 = hill({
  title: "sin(ax + b)/cos(cx + d) for a = 2, b = 1, c = 1, d = 0",
  y: x`\frac{\sin(ax+b)}{\cos(cx+d)}`,
  dy: x`a\cos(ax+b)\sec(cx+d)+c\sin(ax+b)\tan(cx+d)\sec(cx+d)`,
  x: [-1.1, 1.1],
  rest: { a: 2, b: 1, c: 1, d: 0 },
  panel: {
    kind: "bars",
    rows: [
      ["from the top", x`a\cos(ax+b)\sec(cx+d)`],
      ["from below", x`c\sin(ax+b)\tan(cx+d)\sec(cx+d)`],
    ],
    total: ["slope", x`a\cos(ax+b)\sec(cx+d)+c\sin(ax+b)\tan(cx+d)\sec(cx+d)`],
  },
});
const product6 = hill({
  title: "cos x³ · sin²(x⁵)",
  y: x`\cos(x^3)\sin^2(x^5)`,
  dy: x`10x^4\sin(x^5)\cos(x^5)\cos(x^3)-3x^2\sin(x^3)\sin^2(x^5)`,
  x: [0.4, 1.35],
  panel: {
    kind: "bars",
    rows: [
      ["from sin²(x⁵)", x`10x^4\sin(x^5)\cos(x^5)\cos(x^3)`],
      ["from cos x³", x`-3x^2\sin(x^3)\sin^2(x^5)`],
    ],
    total: [
      "slope",
      x`10x^4\sin(x^5)\cos(x^5)\cos(x^3)-3x^2\sin(x^3)\sin^2(x^5)`,
    ],
  },
});
const corner9 = hill({
  title: "f(x) = |x − 1|: a road with a corner",
  y: "|x-1|",
  dy: x`\frac{x-1}{|x-1|}`,
  x: [-2, 4],
  first: -0.5,
  corners: [{ x: 1, left: -1, right: 1 }],
  loose: true,
  end: "On the right side the slope is always 1.",
});

export const questions52: Question[] = [
  chainQuestion(
    1,
    "Two gears: a square and a sine",
    ["x² + 5", "sin u"],
    {
      y: x`\sin(x^2+5)`,
      layers: [
        ["x^2+5", "2x"],
        [x`\sin u`, x`\cos u`],
      ],
      factors: [x`\cos(x^2+5)`, "2x"],
      result: x`2x\cos(x^2+5)`,
      more: rules("power"),
    },
    { x: [-2.2, 2.2] },
  ),
  chainQuestion(
    2,
    "A sine inside a cosine",
    ["sin x", "cos u"],
    {
      y: x`\cos(\sin x)`,
      layers: [
        [x`\sin x`, x`\cos x`],
        [x`\cos u`, x`-\sin u`],
      ],
      factors: [x`-\sin(\sin x)`, x`\cos x`],
      result: x`-\cos x\sin(\sin x)`,
    },
    { x: [-3.2, 3.2] },
  ),
  chainQuestion(
    3,
    "A straight line inside a sine",
    ["ax + b", "sin u"],
    {
      y: x`\sin(ax+b)`,
      layers: [
        ["ax+b", "a"],
        [x`\sin u`, x`\cos u`],
      ],
      factors: [x`\cos(ax+b)`, "a"],
      result: x`a\cos(ax+b)`,
      letters: AB,
    },
    {
      x: [-2.4, 2.4],
      rest: { a: 2, b: 1 },
      title: "sin(ax + b) for a = 2 and b = 1",
    },
  ),
  chainQuestion(
    4,
    "Three gears",
    ["√x", "tan u", "sec u"],
    {
      y: x`\sec(\tan\sqrt x)`,
      layers: [
        [x`\sqrt x`, x`\frac{1}{2\sqrt x}`],
        [x`\tan u`, x`\sec^2u`],
        [x`\sec u`, x`\sec u\tan u`],
      ],
      factors: [
        x`\sec(\tan\sqrt x)\tan(\tan\sqrt x)`,
        x`\sec^2\sqrt x`,
        x`\frac{1}{2\sqrt x}`,
      ],
      result: x`\frac{\sec(\tan\sqrt x)\tan(\tan\sqrt x)\sec^2\sqrt x}{2\sqrt x}`,
    },
    { x: [0.08, 0.86], title: "sec(tan √x)" },
  ),
  {
    n: 5,
    ask: x`Differentiate with respect to $x$:
$$\frac{\sin(ax+b)}{\cos(cx+d)}$$`,
    topic: "A quotient of two waves",
    story: quotient5,
    ways: spread(quotient5, [
      twoWay("quotient", {
        y: x`\frac{\sin(ax+b)}{\cos(cx+d)}`,
        u: x`\sin(ax+b)`,
        v: x`\cos(cx+d)`,
        du: x`a\cos(ax+b)`,
        dv: x`-c\sin(cx+d)`,
        put: x`\frac{a\cos(ax+b)\cos(cx+d)+c\sin(ax+b)\sin(cx+d)}{\cos^2(cx+d)}`,
        result: x`a\cos(ax+b)\sec(cx+d)+c\sin(ax+b)\tan(cx+d)\sec(cx+d)`,
        used: ["chain", "sin", "cos"],
        say: [
          "Chain rule: the inside $ax+b$ gives the factor $a$.",
          "Chain rule: the inside $cx+d$ gives the factor $c$. Cosine gives a minus.",
        ],
        steps: [
          [
            "Split the fraction",
            x`Use $\frac{1}{\cos} = \sec$ and $\frac{\sin}{\cos} = \tan$.
$$\frac{a\cos(ax+b)}{\cos(cx+d)} = a\cos(ax+b)\sec(cx+d)$$
$$\frac{c\sin(ax+b)\sin(cx+d)}{\cos^2(cx+d)}$$
$$= c\sin(ax+b)\tan(cx+d)\sec(cx+d)$$`,
          ],
        ],
        letters: [["a,\\ b,\\ c,\\ d", "fixed numbers"]],
      }),
    ]),
    answer: x`$a\cos(ax+b)\sec(cx+d)$ $+c\sin(ax+b)\tan(cx+d)\sec(cx+d)$`,
  },
  {
    n: 6,
    ask: x`Differentiate with respect to $x$:
$$\cos x^3\cdot\sin^2(x^5)$$`,
    topic: "A product of two waves",
    story: product6,
    ways: spread(product6, [
      twoWay("product", {
        y: x`\cos x^3\cdot\sin^2(x^5)`,
        u: x`\cos x^3`,
        v: x`\sin^2(x^5)`,
        du: x`-3x^2\sin x^3`,
        dv: x`2\sin x^5\cdot\cos x^5\cdot 5x^4 = 10x^4\sin x^5\cos x^5`,
        put: x`-3x^2\sin x^3\sin^2x^5+\cos x^3\cdot 10x^4\sin x^5\cos x^5`,
        result: x`10x^4\sin x^5\cos x^5\cos x^3-3x^2\sin x^3\sin^2x^5`,
        used: ["chain", "sin", "cos", "power"],
        say: [
          "Chain rule: outside cosine, inside $x^3$.",
          "Three layers: the square, the sine and $x^5$.",
        ],
      }),
    ]),
    answer: x`$10x^4\sin x^5\cos x^5\cos x^3$ $-3x^2\sin x^3\sin^2x^5$`,
  },
  chainQuestion(
    7,
    "A root around a cotangent",
    ["x²", "cot u", "2√u"],
    {
      y: x`2\sqrt{\cot(x^2)}`,
      layers: [
        ["x^2", "2x"],
        [x`\cot u`, x`-\csc^2u`],
        [x`2\sqrt u`, x`\frac{1}{\sqrt u}`],
      ],
      factors: [x`\frac{1}{\sqrt{\cot(x^2)}}`, x`-\csc^2(x^2)`, "2x"],
      tidy: x`\frac{-2x}{\sin^2(x^2)\sqrt{\cot(x^2)}}`,
      result: x`\frac{-2\sqrt2\,x}{\sin(x^2)\sqrt{\sin(2x^2)}}`,
      more: [
        ...rules("power", "double"),
        [
          x`\csc x = \text{cosec}\,x = \frac{1}{\sin x}`,
          "Two names for the same function.",
        ],
      ],
      note: [
        "How do we get the short form?",
        x`Write $\cot = \frac{\cos}{\sin}$. Then
$$\sin^2(x^2)\sqrt{\frac{\cos(x^2)}{\sin(x^2)}} = \sin(x^2)\sqrt{\sin(x^2)\cos(x^2)}$$
and $\sin(x^2)\cos(x^2) = \frac12\sin(2x^2)$. This gives the factor $\sqrt2$.`,
      ],
    },
    { x: [0.35, 1.2], title: "2√(cot x²)" },
  ),
  chainQuestion(
    8,
    "A root inside a cosine",
    ["√x", "cos u"],
    {
      y: x`\cos(\sqrt x)`,
      layers: [
        [x`\sqrt x`, x`\frac{1}{2\sqrt x}`],
        [x`\cos u`, x`-\sin u`],
      ],
      factors: [x`-\sin\sqrt x`, x`\frac{1}{2\sqrt x}`],
      result: x`\frac{-\sin\sqrt x}{2\sqrt x}`,
    },
    { x: [0.1, 24] },
  ),
  {
    n: 9,
    ask: x`Prove that the function $f$ given by $f(x) = |x-1|,\ x\in\mathbf R$ is not differentiable at $x = 1$.`,
    topic: "A board cannot lie on a corner",
    story: corner9,
    ways: [
      free(
        "Slope from both sides",
        "Find the slope on the left and on the right of 1. They must be equal.",
        [
          [
            x`f'(c) = \lim_{h\to 0}\frac{f(c+h)-f(c)}{h}`,
            "Derivative at c: slope of a very short line.",
          ],
          [
            x`|h| = -h\ \text{ for } h<0`,
            "The absolute value takes away the minus sign.",
          ],
        ],
        [
          [
            "h",
            "a very small step to the right ($h>0$) or to the left ($h<0$)",
          ],
        ],
        [
          [
            "Left side",
            x`$$\lim_{h\to 0^-}\frac{f(1+h)-f(1)}{h} = \lim_{h\to 0^-}\frac{-h}{h} = -1$$`,
            0.4,
          ],
          [
            "Right side",
            x`$$\lim_{h\to 0^+}\frac{f(1+h)-f(1)}{h} = \lim_{h\to 0^+}\frac{h}{h} = 1$$`,
            1.6,
          ],
          [
            "Result",
            x`$-1\ne 1$. So $f$ is not differentiable at $x = 1$. (Proved)`,
            1,
          ],
        ],
        [
          "What is differentiable?",
          "At a differentiable place the road has exactly **one** slope. The board can lie flat on it.",
          -0.5,
        ],
        [
          "Values near 1",
          x`$$f(1) = |1-1| = 0$$
$$f(1+h) = |1+h-1| = |h|$$`,
          0.4,
        ],
        [
          "From the left: h < 0",
          x`$|h| = -h$.
$$\lim_{h\to 0^-}\frac{|h|-0}{h} = \lim_{h\to 0^-}\frac{-h}{h} = -1$$`,
          0.7,
        ],
        [
          "From the right: h > 0",
          x`$|h| = h$.
$$\lim_{h\to 0^+}\frac{|h|-0}{h} = \lim_{h\to 0^+}\frac{h}{h} = 1$$`,
          1.4,
        ],
        [
          "Compare",
          x`Left slope $-1$, right slope $1$. They are different, so there is no derivative at $x = 1$. (Proved) But $f$ is continuous there: the road has a corner, not a gap.`,
          1,
        ],
      ),
    ],
    answer: "Left slope $-1$, right slope $1$: not differentiable at $x = 1$",
  },
  {
    n: 10,
    ask: x`Prove that the greatest integer function defined by $f(x) = [x],\ 0<x<3$ is not differentiable at $x = 1$ and $x = 2$.`,
    topic: "Stairs have no slope at the steps",
    story: stairs10,
    ways: [
      free(
        "Not continuous, so not differentiable",
        "A road with a jump cannot have a slope at the jump.",
        [
          [
            x`\text{differentiable}\ \Rightarrow\ \text{continuous}`,
            "So: not continuous means not differentiable.",
          ],
          RULE.limit,
        ],
        [["[x]", "greatest integer that is not larger than $x$: round down"]],
        [
          [
            "Place 1",
            x`$$\lim_{x\to 1^-}[x] = 0,\quad \lim_{x\to 1^+}[x] = 1$$
Not continuous at 1.`,
            1.1,
          ],
          [
            "Place 2",
            x`$$\lim_{x\to 2^-}[x] = 1,\quad \lim_{x\to 2^+}[x] = 2$$
Not continuous at 2.`,
            2.1,
          ],
          [
            "Result",
            "A function that is not continuous is not differentiable. (Proved)",
            2.6,
          ],
        ],
        [
          "Values of the function",
          "From 0 to 1 the value is 0, from 1 to 2 it is 1, and from 2 to 3 it is 2. The road looks like stairs.",
          0.5,
        ],
        [
          "Look at x = 1",
          x`From the left the height is 0. From the right it is 1.
$$\lim_{x\to 1^-}[x] = 0,\quad \lim_{x\to 1^+}[x] = 1$$`,
          1.1,
        ],
        [
          "Look at x = 2",
          x`$$\lim_{x\to 2^-}[x] = 1,\quad \lim_{x\to 2^+}[x] = 2$$`,
          2.1,
        ],
        [
          "Use the rule",
          "Every differentiable function is continuous. Here $f$ is not continuous at 1 and 2. So it cannot be differentiable there. (Proved)",
          2.6,
        ],
      ),
      free(
        "Slope from the left",
        "Calculate the slope of a very short line that comes from the left.",
        [[x`f'(c) = \lim_{h\to 0}\frac{f(c+h)-f(c)}{h}`, "Derivative at c."]],
        [["h", "a very small step"]],
        [
          [
            "Place 1, from the left",
            x`For $h<0$ is $f(1+h) = 0$ and $f(1) = 1$.
$$\frac{f(1+h)-f(1)}{h} = \frac{-1}{h}$$
For $h\to 0^-$ this becomes larger and larger. There is no limit.`,
            0.95,
          ],
          [
            "Place 2, from the left",
            x`$$\frac{f(2+h)-f(2)}{h} = \frac{1-2}{h} = \frac{-1}{h}$$
Again there is no limit. (Proved)`,
            1.95,
          ],
        ],
        [
          "Place 1",
          x`Take $h<0$, for example $h = -0.01$. Then $1+h = 0.99$ and $[0.99] = 0$.`,
          0.95,
        ],
        [
          "Slope",
          x`$$\frac{0-1}{-0.01} = 100$$
With a smaller $h$ the number grows more and more. So there is no left slope.`,
          0.97,
        ],
        [
          "Place 2",
          x`$[1.99] = 1$ and $[2] = 2$.
$$\frac{1-2}{-0.01} = 100$$
The same problem. So $f$ is not differentiable at 1 and at 2. (Proved)`,
          1.95,
        ],
      ),
    ],
    answer:
      "Not differentiable at $x = 1$ and $x = 2$, because $f$ jumps there",
  },
];
