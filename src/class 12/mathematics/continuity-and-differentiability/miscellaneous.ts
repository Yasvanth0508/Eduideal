import { inline } from "../shared/long-tex";
import type { Question, Way } from "../shared/exercises";
import { hill, type HillSpec } from "../shared/hill";
import type { Spot } from "../shared/people";
import { track } from "../shared/track";
import { determinant21 } from "./2d-frames/boards";
import { chainQuestion } from "./make";
import {
  D2,
  DY,
  free,
  logWay,
  paramWay,
  spread,
  twoWay,
  type Power,
  type Rule,
} from "./ways";

const x = String.raw;
const D = x`\frac{dy}{dx}`;
const FIND = "Differentiate with respect to $x$:";
type Part = [show: string, tex: string];
const parts = (
  title: string,
  y: string,
  rows: Part[],
  range: [number, number],
  more: Partial<HillSpec> = {},
) => {
  const whole = rows
    .map(([, tex]) => (tex.startsWith("-") ? tex : `+${tex}`))
    .join("")
    .replace(/^\+/, "");
  return hill({
    title,
    y,
    dy: whole,
    x: range,
    panel: { kind: "bars", rows, total: ["slope", whole] },
    ...more,
  });
};
const question = (
  n: number,
  y: string,
  topic: string,
  story: ReturnType<typeof hill>,
  ways: Way[],
  result: string,
  ask = `${FIND}\n$$${y}$$`,
): Question => ({
  n,
  ask,
  topic,
  story,
  ways: spread(story, ways),
  answer: inline(result),
});
/** One power where x is in the base and in the exponent. */
const powerQuestion = (
  n: number,
  topic: string,
  title: string,
  y: string,
  power: Omit<Power, "name" | "tex">,
  rows: Part[],
  range: [number, number],
  used: Rule[],
  domain = "",
  more: Partial<HillSpec> = {},
): Question =>
  question(
    n,
    y,
    topic,
    parts(title, y, rows, range, more),
    [
      logWay({
        y,
        powers: [{ name: "y", tex: y, ...power }],
        result: power.result,
        used,
      }),
    ],
    power.result,
    `${FIND}\n$$${y}${domain}$$`,
  );

const half6 = x`\cot^{-1}\left(\frac{\sqrt{1+\sin x}+\sqrt{1-\sin x}}{\sqrt{1+\sin x}-\sqrt{1-\sin x}}\right)`;
const s6 = hill({
  title: "A very long formula for a straight road",
  y: x`\frac x2`,
  dy: x`\frac12`,
  x: [0.05, 1.5],
  range: [-0.3, 1.6],
  panel: {
    kind: "bars",
    rows: [
      ["given formula", half6],
      ["x/2", x`\frac x2`],
    ],
    same: true,
  },
});
const s13 = hill({
  title: "A long formula for a flat road",
  y: x`\frac{\pi}{2}`,
  dy: "0",
  x: [0.03, 0.97],
  range: [0, 3],
  panel: {
    kind: "bars",
    rows: [
      ["sin⁻¹ x", x`\sin^{-1}x`],
      ["sin⁻¹ √(1 − x²)", x`\sin^{-1}\sqrt{1-x^2}`],
    ],
    total: ["y = π/2", x`\frac{\pi}{2}`],
    goal: Math.PI / 2,
  },
});
const s12 = track({
  title: "x = 10(t − sin t), y = 12(1 − cos t)",
  path: [x`10(t-\sin t)`, x`12(1-\cos t)`],
  speeds: [x`10(1-\cos t)`, x`12\sin t`],
  slope: x`\frac65\cot\frac t2`,
  t: [0.08, 1.57],
  view: { x: [-7, 13], y: [-1, 13.5] },
  tall: { x: [-3, 9], y: [-1.6, 14.4] },
  step: 2,
  end: "The path begins very steep and gets flatter.",
});
const s14 = track({
  title: "x√(1 + y) + y√(1 + x) = 0",
  path: (t): Spot => [t, -t / (1 + t)],
  slope: x`-\frac{1}{(1+x)^2}`,
  t: [-0.62, 0.98],
  first: 0.3,
  step: 0.5,
  view: { x: [-2.2, 2.2], y: [-1.1, 2.1] },
  tall: { x: [-1.1, 1.3], y: [-0.9, 1.9] },
  equation: ["x√(1 + y) + y√(1 + x)", x`x\sqrt{1+y}+y\sqrt{1+x}`, 0],
  end: "The slope is −1/(1 + x)² at every place.",
});
const s15 = track({
  title: "A circle: middle (a, b) = (1, 1), radius c = 2",
  kind: "circle",
  path: (t): Spot => [1 + 2 * Math.cos(t), 1 + 2 * Math.sin(t)],
  slope: x`-\frac{x-a}{y-b}`,
  rest: { a: 1, b: 1 },
  t: [0.2, 2.94],
  view: { x: [-3.6, 5.6], y: [-1.4, 4.4] },
  tall: { x: [-1.9, 3.9], y: [-2, 4.2] },
  equation: ["(x − 1)² + (y − 1)²", "(x-a)^2+(y-b)^2", 4],
  note: "The purple radius has always the length c. The long formula of the question gives exactly this number, with a minus sign.",
  end: "On the upper half the formula gives −c = −2 at every place.",
});
const s16 = track({
  title: "cos y = x cos(a + y) for a = 1",
  path: (t): Spot => [Math.cos(t) / Math.cos(1 + t), t],
  slope: x`\frac{\cos^2(a+y)}{\sin a}`,
  rest: { a: 1 },
  t: [-2.1, 0.32],
  view: { x: [-2.6, 5], y: [-2.6, 1.5] },
  tall: { x: [-1.8, 4], y: [-3.2, 2] },
  equation: ["cos y − x cos(1 + y)", x`\cos y-x\cos(a+y)`, 0],
  end: "The slope is never negative: the path always goes up.",
});
const s17 = track({
  title: "A thread comes off a spool (a = 1)",
  kind: "spool",
  path: [x`a(\cos t+t\sin t)`, x`a(\sin t-t\cos t)`],
  speeds: [x`at\cos t`, x`at\sin t`],
  slope: x`\tan t`,
  rest: { a: 1 },
  t: [0.1, 1.5],
  view: { x: [-2.4, 4.4], y: [-1.4, 2.7] },
  tall: { x: [-1.5, 2.6], y: [-1.6, 2.9] },
  note: "The slope is tan t. It grows, so the path bends up: the second derivative is positive.",
  end: "Near t = π/2 the path becomes very steep.",
});
const s20 = hill({
  title: "f(x) = |x| + |x − 1|: exactly two corners",
  y: "|x|+|x-1|",
  dy: x`\frac{x}{|x|}+\frac{x-1}{|x-1|}`,
  x: [-1.6, 2.6],
  first: -1,
  corners: [
    { x: 0, left: -2, right: 0 },
    { x: 1, left: 0, right: 2 },
  ],
  loose: true,
  end: "No gap, but two corners: at 0 and at 1.",
});
const pow3 = "(5x)^{3\\cos 2x}";

export const questionsMisc5: Question[] = [
  chainQuestion(
    1,
    "A polynomial inside a power",
    ["3x² − 9x + 5", "u⁹"],
    {
      y: "(3x^2-9x+5)^9",
      layers: [
        ["3x^2-9x+5", "6x-9"],
        ["u^9", "9u^8"],
      ],
      factors: ["9(3x^2-9x+5)^8", "(6x-9)"],
      result: "27(3x^2-9x+5)^8(2x-3)",
    },
    { x: [0.6, 2.4], first: 0.8, title: "(3x² − 9x + 5)⁹" },
  ),
  question(
    2,
    x`\sin^3x+\cos^6x`,
    "Two powers, two chains",
    parts(
      "sin³x + cos⁶x",
      x`\sin^3x+\cos^6x`,
      [
        ["from sin³x", x`3\sin^2x\cos x`],
        ["from cos⁶x", x`-6\cos^5x\sin x`],
      ],
      [-1.8, 4],
    ),
    [
      free(
        "Part by part",
        "Use the chain rule for each part.",
        ["chain", "power", "sin", "cos"],
        [DY],
        [
          ["First part", x`$$\frac{d}{dx}\sin^3x = 3\sin^2x\cos x$$`],
          ["Second part", x`$$\frac{d}{dx}\cos^6x = -6\cos^5x\sin x$$`],
          ["Add and factorise", x`$$${D} = 3\sin x\cos x(\sin x-2\cos^4x)$$`],
        ],
        [
          "First part",
          x`Outside is the third power, inside is $\sin x$.
$$3\sin^2x\cdot\cos x$$`,
        ],
        [
          "Second part",
          x`Outside is the sixth power, inside is $\cos x$.
$$6\cos^5x\cdot(-\sin x)$$`,
        ],
        ["Add", x`$$${D} = 3\sin^2x\cos x-6\cos^5x\sin x$$`],
        [
          "Take out the common factor",
          x`Both parts have $3\sin x\cos x$.
$$${D} = 3\sin x\cos x(\sin x-2\cos^4x)$$`,
        ],
      ),
    ],
    x`3\sin x\cos x(\sin x-2\cos^4x)`,
  ),
  powerQuestion(
    3,
    "x stands below and above",
    "(5x) to the power 3 cos 2x",
    pow3,
    {
      log: x`3\cos 2x\cdot\log 5x`,
      d: x`-6\sin 2x\log 5x+\frac{3\cos 2x}{x}`,
      result: x`${pow3}\left[\frac{3\cos 2x}{x}-6\sin 2x\log 5x\right]`,
    },
    [
      ["from the base", x`${pow3}\frac{3\cos 2x}{x}`],
      ["from the exponent", x`-${pow3}\cdot 6\sin 2x\log 5x`],
    ],
    [0.3, 2.3],
    ["product", "chain", "cos", "log"],
  ),
  chainQuestion(
    4,
    "A power inside an inverse sine",
    ["x√x", "sin⁻¹ u"],
    {
      y: x`\sin^{-1}(x\sqrt x)`,
      domain: x`0\le x\le 1`,
      layers: [
        [x`x\sqrt x`, x`\frac32\sqrt x`],
        [x`\sin^{-1}u`, x`\frac{1}{\sqrt{1-u^2}}`],
      ],
      factors: [x`\frac{1}{\sqrt{1-x^3}}`, x`\frac32\sqrt x`],
      result: x`\frac32\sqrt{\frac{x}{1-x^3}}`,
      more: [
        [
          x`x\sqrt x = x^{\frac32}`,
          "Write the root as a power. Then use the power rule.",
        ],
      ],
    },
    { x: [0.02, 0.95], title: "sin⁻¹(x√x)" },
  ),
  question(
    5,
    x`\frac{\cos^{-1}\frac x2}{\sqrt{2x+7}}`,
    "A quotient with a root below",
    parts(
      "cos⁻¹(x/2) / √(2x + 7)",
      x`\frac{\cos^{-1}\frac x2}{\sqrt{2x+7}}`,
      [
        ["from the top", x`-\frac{1}{\sqrt{4-x^2}\sqrt{2x+7}}`],
        ["from below", x`-\frac{\cos^{-1}\frac x2}{(2x+7)^{\frac32}}`],
      ],
      [-1.8, 1.8],
    ),
    [
      twoWay("quotient", {
        y: x`\frac{\cos^{-1}\frac x2}{\sqrt{2x+7}}`,
        u: x`\cos^{-1}\frac x2`,
        v: x`\sqrt{2x+7}`,
        du: x`-\frac{1}{\sqrt{1-\frac{x^2}{4}}}\cdot\frac12 = -\frac{1}{\sqrt{4-x^2}}`,
        dv: x`\frac{2}{2\sqrt{2x+7}} = \frac{1}{\sqrt{2x+7}}`,
        put: x`\frac{-\frac{\sqrt{2x+7}}{\sqrt{4-x^2}}-\frac{\cos^{-1}\frac x2}{\sqrt{2x+7}}}{2x+7}`,
        result: x`-\left[\frac{1}{\sqrt{4-x^2}\sqrt{2x+7}}+\frac{\cos^{-1}\frac x2}{(2x+7)^{\frac32}}\right]`,
        used: ["acos", "root", "chain"],
        say: [
          x`The inside $\frac x2$ gives the factor $\frac12$. Then $\sqrt{1-\frac{x^2}{4}} = \frac12\sqrt{4-x^2}$.`,
          "The inside $2x+7$ gives the factor 2.",
        ],
      }),
    ],
    x`-\left[\frac{1}{\sqrt{4-x^2}\sqrt{2x+7}}+\frac{\cos^{-1}\frac x2}{(2x+7)^{\frac32}}\right]`,
    x`${FIND}
$$\frac{\cos^{-1}\frac x2}{\sqrt{2x+7}},\quad -2<x<2$$`,
  ),
  {
    n: 6,
    ask: x`${FIND}
$$\cot^{-1}\left[\frac{\sqrt{1+\sin x}+\sqrt{1-\sin x}}{\sqrt{1+\sin x}-\sqrt{1-\sin x}}\right]$$
for $0<x<\frac{\pi}{2}$.`,
    topic: "A long formula for x/2",
    story: s6,
    ways: spread(s6, [
      free(
        "Write 1 ± sin x as squares",
        "Then both roots disappear.",
        [
          [
            x`1\pm\sin x = \left(\cos\frac x2\pm\sin\frac x2\right)^2`,
            "Because cos² + sin² = 1 and 2 sin cos = sin of the double angle.",
          ],
          "one",
          "double",
        ],
        [DY],
        [
          [
            "Remove the roots",
            x`$$\sqrt{1+\sin x} = \cos\frac x2+\sin\frac x2$$
$$\sqrt{1-\sin x} = \cos\frac x2-\sin\frac x2$$`,
          ],
          [
            "Short form",
            x`$$y = \cot^{-1}\left(\frac{2\cos\frac x2}{2\sin\frac x2}\right) = \cot^{-1}\left(\cot\frac x2\right) = \frac x2$$`,
          ],
          ["Derivative", x`$$${D} = \frac12$$`],
        ],
        [
          "Find the squares",
          x`$$1 = \cos^2\frac x2+\sin^2\frac x2$$
$$\sin x = 2\sin\frac x2\cos\frac x2$$
$$1+\sin x = \left(\cos\frac x2+\sin\frac x2\right)^2$$`,
        ],
        [
          "Remove the roots",
          x`For $0<x<\frac{\pi}{2}$ is $\cos\frac x2>\sin\frac x2$. So
$$\sqrt{1-\sin x} = \cos\frac x2-\sin\frac x2$$`,
        ],
        [
          "Upper part",
          x`$$\left(\cos\frac x2+\sin\frac x2\right)+\left(\cos\frac x2-\sin\frac x2\right) = 2\cos\frac x2$$`,
        ],
        [
          "Lower part",
          x`$$\left(\cos\frac x2+\sin\frac x2\right)-\left(\cos\frac x2-\sin\frac x2\right) = 2\sin\frac x2$$`,
        ],
        [
          "Short form",
          x`$$y = \cot^{-1}\left(\cot\frac x2\right) = \frac x2$$`,
        ],
        ["Derivative", x`$$${D} = \frac12$$`],
      ),
    ]),
    answer: x`$\dfrac12$`,
  },
  powerQuestion(
    7,
    "A logarithm to the power of a logarithm",
    "(log x) to the power log x",
    x`(\log x)^{\log x}`,
    {
      log: x`\log x\cdot\log(\log x)`,
      d: x`\frac1x\log(\log x)+\log x\cdot\frac{1}{\log x}\cdot\frac1x`,
      result: x`(\log x)^{\log x}\left[\frac1x+\frac{\log(\log x)}{x}\right]`,
    },
    [
      ["from the base", x`(\log x)^{\log x}\cdot\frac1x`],
      ["from the exponent", x`(\log x)^{\log x}\cdot\frac{\log(\log x)}{x}`],
    ],
    [1.15, 7],
    ["product", "chain", "log"],
    x`,\quad x>1`,
  ),
  chainQuestion(
    8,
    "A wave inside a wave",
    ["a cos x + b sin x", "cos u"],
    {
      y: x`\cos(a\cos x+b\sin x)`,
      layers: [
        [x`a\cos x+b\sin x`, x`-a\sin x+b\cos x`],
        [x`\cos u`, x`-\sin u`],
      ],
      factors: [x`-\sin(a\cos x+b\sin x)`, x`(-a\sin x+b\cos x)`],
      result: x`(a\sin x-b\cos x)\sin(a\cos x+b\sin x)`,
      letters: [["a,\\ b", "fixed numbers"]],
    },
    {
      x: [-3, 3.4],
      rest: { a: 2, b: 1 },
      title: "cos(a cos x + b sin x) for a = 2, b = 1",
    },
  ),
  powerQuestion(
    9,
    "The same formula below and above",
    "(sin x − cos x) to the power (sin x − cos x)",
    x`(\sin x-\cos x)^{\sin x-\cos x}`,
    {
      log: x`(\sin x-\cos x)\cdot\log(\sin x-\cos x)`,
      d: x`(\cos x+\sin x)\log(\sin x-\cos x)+(\cos x+\sin x)`,
      result: x`(\sin x-\cos x)^{\sin x-\cos x}(\cos x+\sin x)\left[1+\log(\sin x-\cos x)\right]`,
    },
    [
      ["from the base", x`(\sin x-\cos x)^{\sin x-\cos x}(\cos x+\sin x)`],
      [
        "from the exponent",
        x`(\sin x-\cos x)^{\sin x-\cos x}(\cos x+\sin x)\log(\sin x-\cos x)`,
      ],
    ],
    [0.83, 2.34],
    ["product", "chain", "sin", "cos"],
    x`,\quad \frac{\pi}{4}<x<\frac{3\pi}{4}`,
  ),
  (() => {
    const y = "x^x+x^a+a^x+a^a";
    const story = parts(
      "xˣ + xᵃ + aˣ + aᵃ for a = 2",
      y,
      [
        ["from xˣ", x`x^x(1+\log x)`],
        ["from xᵃ", "ax^{a-1}"],
        ["from aˣ", x`a^x\log a`],
        ["from aᵃ", "0"],
      ],
      [0.12, 2.2],
      { rest: { a: 2 } },
    );
    return question(
      10,
      y,
      "Four kinds of powers",
      story,
      [
        free(
          "Four parts, four rules",
          "Look where x stands: below, above, in both places, or nowhere.",
          [
            "logs",
            "power",
            "expa",
            [x`\frac{d}{dx}a^a = 0`, "a to the power a is a fixed number."],
          ],
          [["a", "a fixed positive number"], DY],
          [
            ["x below and above", x`$$\frac{d}{dx}x^x = x^x(1+\log x)$$`],
            [
              "The other three",
              x`$$\frac{d}{dx}x^a = ax^{a-1}$$
$$\frac{d}{dx}a^x = a^x\log a$$
$$\frac{d}{dx}a^a = 0$$`,
            ],
            ["Add", x`$$${D} = x^x(1+\log x)+ax^{a-1}+a^x\log a$$`],
          ],
          [
            "xˣ: x is below and above",
            x`Take the logarithm: $\log u = x\log x$. The derivative is $\log x+1$. So
$$\frac{d}{dx}x^x = x^x(1+\log x)$$`,
          ],
          [
            "xᵃ: x is only below",
            x`This is the power rule.
$$\frac{d}{dx}x^a = ax^{a-1}$$`,
          ],
          [
            "aˣ: x is only above",
            x`This is the exponential rule.
$$\frac{d}{dx}a^x = a^x\log a$$`,
          ],
          [
            "aᵃ: no x at all",
            x`A fixed number does not change.
$$\frac{d}{dx}a^a = 0$$`,
          ],
          ["Add", x`$$${D} = x^x(1+\log x)+ax^{a-1}+a^x\log a$$`],
        ),
      ],
      x`x^x(1+\log x)+ax^{a-1}+a^x\log a`,
      x`${FIND}
$$${y}$$
for some fixed $a>0$ and $x>0$.`,
    );
  })(),
  (() => {
    const y = "x^{x^2-3}+(x-3)^{x^2}";
    const [a, b] = [
      x`x^{x^2-3}\left[\frac{x^2-3}{x}+2x\log x\right]`,
      x`(x-3)^{x^2}\left[\frac{x^2}{x-3}+2x\log(x-3)\right]`,
    ];
    return question(
      11,
      y,
      "Two parts, two logarithms",
      parts(
        "x^(x² − 3) + (x − 3)^(x²)",
        y,
        [
          ["from the first part", a],
          ["from the second part", b],
        ],
        [3.02, 3.3],
      ),
      [
        logWay({
          y: "u+v",
          powers: [
            {
              name: "u",
              tex: "x^{x^2-3}",
              log: x`(x^2-3)\log x`,
              d: x`2x\log x+\frac{x^2-3}{x}`,
              result: a,
            },
            {
              name: "v",
              tex: "(x-3)^{x^2}",
              log: x`x^2\log(x-3)`,
              d: x`2x\log(x-3)+\frac{x^2}{x-3}`,
              result: b,
            },
          ],
          result: `${a}+${b}`,
          used: ["product", "power", "log"],
        }),
      ],
      `${a}+${b}`,
      `${FIND}\n$$${y}$$\nfor $x>3$.`,
    );
  })(),
  {
    n: 12,
    ask: x`Find $\dfrac{dy}{dx}$, if $y = 12(1-\cos t)$, $x = 10(t-\sin t)$, $-\frac{\pi}{2}<t<\frac{\pi}{2}$.`,
    topic: "A steep start",
    story: s12,
    ways: spread(s12, [
      paramWay({
        x: x`10(t-\sin t)`,
        y: x`12(1-\cos t)`,
        dx: x`10(1-\cos t)`,
        dy: x`12\sin t`,
        ratio: x`\frac{12\sin t}{10(1-\cos t)}`,
        result: x`\frac65\cot\frac t2`,
        used: ["sin", "cos"],
        more: [
          [x`1-\cos t = 2\sin^2\frac t2`, "Half angle formula."],
          [x`\sin t = 2\sin\frac t2\cos\frac t2`, "Half angle formula."],
        ],
        steps: [
          [
            "Use half angles",
            x`$$\frac{12\cdot 2\sin\frac t2\cos\frac t2}{10\cdot 2\sin^2\frac t2} = \frac{12}{10}\cdot\frac{\cos\frac t2}{\sin\frac t2}$$`,
          ],
        ],
      }),
    ]),
    answer: x`$\dfrac{dy}{dx} = \dfrac65\cot\dfrac t2$`,
  },
  {
    n: 13,
    ask: x`Find $\dfrac{dy}{dx}$, if $y = \sin^{-1}x+\sin^{-1}\sqrt{1-x^2}$, $0<x<1$.`,
    topic: "A flat road",
    story: s13,
    ways: spread(s13, [
      free(
        "Two angles of one triangle",
        x`$\sin^{-1}\sqrt{1-x^2}$ is the same as $\cos^{-1}x$.`,
        [
          [x`\sin^{-1}\sqrt{1-x^2} = \cos^{-1}x`, "Valid for 0 < x < 1."],
          [
            x`\sin^{-1}x+\cos^{-1}x = \frac{\pi}{2}`,
            "Both angles together are a right angle.",
          ],
        ],
        [DY],
        [
          ["Short form", x`$$y = \sin^{-1}x+\cos^{-1}x = \frac{\pi}{2}$$`],
          ["Derivative", x`$$${D} = 0$$`],
        ],
        [
          "Look at the second part",
          x`Let $x = \cos t$. Then $\sqrt{1-x^2} = \sin t$, and $\sin^{-1}(\sin t) = t = \cos^{-1}x$.`,
        ],
        ["Short form", x`$$y = \sin^{-1}x+\cos^{-1}x = \frac{\pi}{2}$$`],
        [
          "Derivative",
          x`$\frac{\pi}{2}$ is a fixed number. The road is flat.
$$${D} = 0$$`,
        ],
      ),
      free(
        "Chain rule",
        "Take the derivative of both parts. They cancel.",
        ["asin", "chain", "root"],
        [DY],
        [
          [
            "Both parts",
            x`$$\frac{1}{\sqrt{1-x^2}}\quad\text{and}\quad\frac{1}{x}\cdot\frac{-x}{\sqrt{1-x^2}}$$`,
          ],
          [
            "Add",
            x`$$${D} = \frac{1}{\sqrt{1-x^2}}-\frac{1}{\sqrt{1-x^2}} = 0$$`,
          ],
        ],
        ["First part", x`$$\frac{d}{dx}\sin^{-1}x = \frac{1}{\sqrt{1-x^2}}$$`],
        [
          "Second part, outside",
          x`With $u = \sqrt{1-x^2}$ is $1-u^2 = x^2$. So the outer derivative is $\frac{1}{\sqrt{x^2}} = \frac1x$, because $x>0$.`,
        ],
        [
          "Second part, inside",
          x`$$\frac{d}{dx}\sqrt{1-x^2} = \frac{-x}{\sqrt{1-x^2}}$$
Together: $\frac1x\cdot\frac{-x}{\sqrt{1-x^2}} = -\frac{1}{\sqrt{1-x^2}}$.`,
        ],
        [
          "Add",
          x`$$${D} = \frac{1}{\sqrt{1-x^2}}-\frac{1}{\sqrt{1-x^2}} = 0$$`,
        ],
      ),
    ]),
    answer: x`$\dfrac{dy}{dx} = 0$`,
  },
  {
    n: 14,
    ask: x`If $x\sqrt{1+y}+y\sqrt{1+x} = 0$, for $-1<x<1$, prove that $\dfrac{dy}{dx} = -\dfrac{1}{(1+x)^2}$.`,
    topic: "First make y free",
    story: s14,
    ways: spread(s14, [
      free(
        "Solve for y first",
        "Square both sides. Then a factor x − y comes out.",
        [["a^2-b^2 = (a-b)(a+b)", "Difference of two squares."], "quotient"],
        [DY],
        [
          [
            "Square",
            x`$$x\sqrt{1+y} = -y\sqrt{1+x}$$
$$x^2(1+y) = y^2(1+x)$$`,
          ],
          [
            "Factorise",
            x`$$(x-y)(x+y+xy) = 0$$
$x\ne y$, so $x+y+xy = 0$ and $y = -\frac{x}{1+x}$.`,
          ],
          [
            "Derivative",
            x`$$${D} = -\frac{(1+x)-x}{(1+x)^2} = -\frac{1}{(1+x)^2}$$
(Proved)`,
          ],
        ],
        ["Bring one root to the other side", x`$$x\sqrt{1+y} = -y\sqrt{1+x}$$`],
        [
          "Square both sides",
          x`$$x^2(1+y) = y^2(1+x)$$
$$x^2-y^2+x^2y-xy^2 = 0$$`,
        ],
        [
          "Factorise",
          x`$$(x-y)(x+y)+xy(x-y) = 0$$
$$(x-y)(x+y+xy) = 0$$`,
        ],
        [
          "Which factor is 0?",
          x`If $x = y$, the given equation would be $2x\sqrt{1+x} = 0$. This is only possible for $x = 0$. So the second factor is 0:
$$x+y+xy = 0$$`,
        ],
        [
          "Solve for y",
          x`$$y(1+x) = -x$$
$$y = -\frac{x}{1+x}$$`,
        ],
        [
          "Quotient rule",
          x`$$${D} = -\frac{1\cdot(1+x)-x\cdot 1}{(1+x)^2} = -\frac{1}{(1+x)^2}$$
(Proved)`,
        ],
      ),
    ]),
    answer: x`$\dfrac{dy}{dx} = -\dfrac{1}{(1+x)^2}$`,
  },
  {
    n: 15,
    ask: x`If $(x-a)^2+(y-b)^2 = c^2$, for some $c>0$, prove that
$$\frac{\left[1+\left(\frac{dy}{dx}\right)^2\right]^{\frac32}}{\frac{d^2y}{dx^2}}$$
is a constant independent of $a$ and $b$.`,
    topic: "A circle bends everywhere in the same way",
    story: s15,
    ways: spread(s15, [
      free(
        "First and second derivative of the circle",
        "Find both derivatives, put them in, and use the equation of the circle.",
        ["implicit", "quotient", "second"],
        [["(a, b)", "middle of the circle"], ["c", "radius"], DY, D2],
        [
          [
            "First derivative",
            x`$$2(x-a)+2(y-b)${D} = 0$$
$$${D} = -\frac{x-a}{y-b}$$`,
          ],
          [
            "Second derivative",
            x`$$\frac{d^2y}{dx^2} = -\frac{(y-b)^2+(x-a)^2}{(y-b)^3} = -\frac{c^2}{(y-b)^3}$$`,
          ],
          [
            "Put both in",
            x`$$1+\left(${D}\right)^2 = \frac{c^2}{(y-b)^2}$$
$$\frac{\frac{c^3}{(y-b)^3}}{-\frac{c^2}{(y-b)^3}} = -c$$
(Proved)`,
          ],
        ],
        [
          "First derivative",
          x`$$2(x-a)+2(y-b)${D} = 0$$
$$${D} = -\frac{x-a}{y-b}$$`,
        ],
        [
          "Second derivative: quotient rule",
          x`$$\frac{d^2y}{dx^2} = -\frac{(y-b)-(x-a)${D}}{(y-b)^2}$$`,
        ],
        [
          "Put in the first derivative",
          x`$$= -\frac{(y-b)+\frac{(x-a)^2}{y-b}}{(y-b)^2}$$
$$= -\frac{(y-b)^2+(x-a)^2}{(y-b)^3} = -\frac{c^2}{(y-b)^3}$$`,
        ],
        [
          "Upper part of the question",
          x`$$1+\frac{(x-a)^2}{(y-b)^2} = \frac{c^2}{(y-b)^2}$$
To the power $\frac32$:
$$\frac{c^3}{(y-b)^3}$$`,
        ],
        [
          "Divide",
          x`$$\frac{c^3}{(y-b)^3}\cdot\left(-\frac{(y-b)^3}{c^2}\right) = -c$$`,
        ],
        [
          "Result",
          "The result is $-c$. There is no $a$ and no $b$ in it. (Proved) We took the upper half of the circle, $y>b$. On the lower half the number is $c$.",
        ],
      ),
    ]),
    answer: "The value is $-c$, a constant without $a$ and $b$.",
  },
  {
    n: 16,
    ask: x`If $\cos y = x\cos(a+y)$, with $\cos a\ne\pm 1$, prove that $\dfrac{dy}{dx} = \dfrac{\cos^2(a+y)}{\sin a}$.`,
    topic: "Turn x and y around",
    story: s16,
    ways: spread(s16, [
      free(
        "Write x with y",
        "Find dx/dy. Then turn the fraction around.",
        [
          "quotient",
          "cos",
          [x`\sin(A-B) = \sin A\cos B-\cos A\sin B`, "Sine of a difference."],
          [x`\frac{dy}{dx} = \frac{1}{dx/dy}`, "Turn the fraction around."],
        ],
        [["a", "a fixed angle"], DY],
        [
          ["Write x with y", x`$$x = \frac{\cos y}{\cos(a+y)}$$`],
          [
            "Quotient rule",
            x`$$\frac{dx}{dy} = \frac{-\sin y\cos(a+y)+\cos y\sin(a+y)}{\cos^2(a+y)} = \frac{\sin a}{\cos^2(a+y)}$$`,
          ],
          [
            "Turn around",
            x`$$${D} = \frac{\cos^2(a+y)}{\sin a}$$
(Proved)`,
          ],
        ],
        ["Write x with y", x`$$x = \frac{\cos y}{\cos(a+y)}$$`],
        [
          "Quotient rule for the letter y",
          x`$$\frac{dx}{dy} = \frac{-\sin y\cos(a+y)+\cos y\sin(a+y)}{\cos^2(a+y)}$$`,
        ],
        [
          "Look at the upper part",
          x`$$\sin(a+y)\cos y-\cos(a+y)\sin y$$
This is $\sin(A-B)$ with $A = a+y$ and $B = y$.
$$= \sin(a+y-y) = \sin a$$`,
        ],
        ["Simplify", x`$$\frac{dx}{dy} = \frac{\sin a}{\cos^2(a+y)}$$`],
        [
          "Turn around",
          x`$\cos a\ne\pm 1$ means $\sin a\ne 0$. So we may divide.
$$${D} = \frac{\cos^2(a+y)}{\sin a}$$
(Proved)`,
        ],
      ),
    ]),
    answer: x`$\dfrac{dy}{dx} = \dfrac{\cos^2(a+y)}{\sin a}$`,
  },
  {
    n: 17,
    ask: x`If $x = a(\cos t+t\sin t)$ and $y = a(\sin t-t\cos t)$, find $\dfrac{d^2y}{dx^2}$.`,
    topic: "The thread again: how does the path bend?",
    story: s17,
    ways: spread(s17, [
      free(
        "Slope first, then once more",
        "The slope is given with t. So use the chain rule and dt/dx.",
        [
          "param",
          "product",
          "tan",
          [
            x`\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right)\cdot\frac{dt}{dx}`,
            "The slope contains t, not x. So multiply with dt/dx.",
          ],
        ],
        [["a", "a fixed number"], ["t", "the parameter"], DY, D2],
        [
          [
            "Two speeds",
            x`$$\frac{dx}{dt} = at\cos t,\quad \frac{dy}{dt} = at\sin t$$
$$${D} = \tan t$$`,
          ],
          [
            "Once more",
            x`$$\frac{d^2y}{dx^2} = \sec^2t\cdot\frac{dt}{dx} = \sec^2t\cdot\frac{1}{at\cos t}$$`,
          ],
          ["Result", x`$$\frac{d^2y}{dx^2} = \frac{\sec^3t}{at}$$`],
        ],
        [
          "Derivative of x",
          x`$$\frac{dx}{dt} = a(-\sin t+\sin t+t\cos t) = at\cos t$$`,
        ],
        [
          "Derivative of y",
          x`$$\frac{dy}{dt} = a(\cos t-\cos t+t\sin t) = at\sin t$$`,
        ],
        ["Slope", x`$$${D} = \frac{at\sin t}{at\cos t} = \tan t$$`],
        [
          "Derivative of the slope",
          x`We need the derivative for $x$, but the slope contains $t$. So use the chain rule.
$$\frac{d}{dt}\tan t = \sec^2t$$
$$\frac{dt}{dx} = \frac{1}{at\cos t}$$`,
        ],
        ["Multiply", x`$$\frac{d^2y}{dx^2} = \sec^2t\cdot\frac{1}{at\cos t}$$`],
        [
          "Result",
          x`$\frac{1}{\cos t} = \sec t$, so
$$\frac{d^2y}{dx^2} = \frac{\sec^3t}{at},\quad 0<t<\frac{\pi}{2}$$`,
        ],
      ),
    ]),
    answer: x`$\dfrac{d^2y}{dx^2} = \dfrac{\sec^3t}{at},\ 0<t<\dfrac{\pi}{2}$`,
  },
  (() => {
    const story = hill({
      title: "f(x) = |x|³: a very smooth bowl",
      y: "|x|^3",
      dy: "3x|x|",
      ddy: "6|x|",
      x: [-1.6, 1.6],
      panel: {
        kind: "bars",
        rows: [
          ["height f", "|x|^3"],
          ["slope f′", "3x|x|"],
          ["bend f″", "6|x|"],
        ],
      },
    });
    return {
      n: 18,
      ask: "If $f(x) = |x|^3$, show that $f''(x)$ exists for all real $x$ and find it.",
      topic: "A bowl without a corner",
      story,
      ways: spread(story, [
        free(
          "Two rules, and look at 0",
          "Write the function without bars. Then check the place 0.",
          [
            "power",
            "second",
            [
              x`|x| = \begin{cases}x, & x\ge 0\\ -x, & x<0\end{cases}`,
              "Absolute value with two rules.",
            ],
          ],
          [
            ["f',\\ f''", "first and second derivative"],
            ["h", "a very small step"],
          ],
          [
            [
              "Two rules",
              x`$$x>0:\quad f = x^3,\ f' = 3x^2,\ f'' = 6x$$
$$x<0:\quad f = -x^3,\ f' = -3x^2,\ f'' = -6x$$`,
            ],
            [
              "The place 0",
              x`$$f'(0) = \lim_{h\to 0}\frac{|h|^3}{h} = 0,\quad f''(0) = \lim_{h\to 0}\frac{3h|h|}{h} = 0$$`,
            ],
            ["Result", "$$f''(x) = 6|x|$$\nfor all real $x$. (Shown)"],
          ],
          [
            "Right side: x > 0",
            "$|x| = x$, so $f(x) = x^3$.\n$$f'(x) = 3x^2$$\n$$f''(x) = 6x$$",
          ],
          [
            "Left side: x < 0",
            "$|x| = -x$, so $f(x) = -x^3$.\n$$f'(x) = -3x^2$$\n$$f''(x) = -6x$$",
          ],
          [
            "First derivative at 0",
            x`$$\frac{f(h)-f(0)}{h} = \frac{|h|^3}{h}$$
The size of this number is $h^2$. It goes to 0. So $f'(0) = 0$.`,
          ],
          [
            "Second derivative at 0",
            x`Both rules together: $f'(x) = 3x|x|$.
$$\frac{f'(h)-f'(0)}{h} = \frac{3h|h|}{h} = 3|h|$$
It goes to 0. So $f''(0) = 0$.`,
          ],
          [
            "Put all together",
            "For $x\\ge 0$ is $6x = 6|x|$, for $x<0$ is $-6x = 6|x|$.\n$$f''(x) = 6|x|$$\nfor all real $x$. (Shown)",
          ],
        ),
      ]),
      answer: "$f''(x) = 6|x|$ for all real $x$",
    };
  })(),
  (() => {
    const story = hill({
      title: "y = sin(A + B) for B = 0.8",
      y: x`\sin(A+B)`,
      dy: x`\cos(A+B)`,
      letter: "A",
      rest: { B: 0.8 },
      x: [-2.6, 3.6],
      label: "Change the angle A",
      panel: {
        kind: "bars",
        rows: [
          ["cos A cos B", x`\cos A\cos B`],
          ["− sin A sin B", x`-\sin A\sin B`],
        ],
        total: ["cos(A + B)", x`\cos(A+B)`],
      },
    });
    return {
      n: 19,
      ask: x`Using the fact that $\sin(A+B) = \sin A\cos B+\cos A\sin B$ and the differentiation, obtain the sum formula for cosines.`,
      topic: "A new formula from an old one",
      story,
      ways: spread(story, [
        free(
          "Derivative of both sides",
          "Both sides are the same hill. So they have the same slope.",
          [
            "sin",
            "cos",
            "chain",
            [
              x`\sin(A+B) = \sin A\cos B+\cos A\sin B`,
              "Given sum formula for the sine.",
            ],
          ],
          [
            ["A", "the angle that changes"],
            ["B", "a fixed angle"],
          ],
          [
            ["Left side", x`$$\frac{d}{dA}\sin(A+B) = \cos(A+B)$$`],
            [
              "Right side",
              x`$$\frac{d}{dA}(\sin A\cos B+\cos A\sin B) = \cos A\cos B-\sin A\sin B$$`,
            ],
            ["Compare", x`$$\cos(A+B) = \cos A\cos B-\sin A\sin B$$`],
          ],
          [
            "The idea",
            "The equation is true for every angle $A$. So both sides are the same function of $A$. Then their derivatives are also equal. Keep $B$ fixed.",
          ],
          [
            "Left side",
            x`The inside $A+B$ has the derivative 1.
$$\frac{d}{dA}\sin(A+B) = \cos(A+B)$$`,
          ],
          [
            "Right side, first part",
            x`$\cos B$ is a fixed number.
$$\frac{d}{dA}(\sin A\cos B) = \cos A\cos B$$`,
          ],
          [
            "Right side, second part",
            x`$$\frac{d}{dA}(\cos A\sin B) = -\sin A\sin B$$`,
          ],
          [
            "Compare",
            x`$$\cos(A+B) = \cos A\cos B-\sin A\sin B$$
This is the sum formula for cosines.`,
          ],
        ),
      ]),
      answer: x`$\cos(A+B) = \cos A\cos B-\sin A\sin B$`,
    };
  })(),
  {
    n: 20,
    ask: "Does there exist a function which is continuous everywhere but not differentiable at exactly two points? Justify your answer.",
    topic: "A road with exactly two corners",
    story: s20,
    ways: spread(s20, [
      free(
        "Give an example",
        "One absolute value gives one corner. So take two of them.",
        [
          [x`f(x) = |x|+|x-1|`, "Corners at 0 and at 1."],
          [
            x`\text{corner}\ \Rightarrow\ \text{not differentiable}`,
            "Left slope and right slope are different.",
          ],
        ],
        [
          ["|x|", "corner at $x = 0$"],
          ["|x-1|", "corner at $x = 1$"],
        ],
        [
          [
            "Example",
            x`$$f(x) = |x|+|x-1|$$
A sum of continuous functions is continuous.`,
          ],
          ["Slopes", x`$$x<0:\ -2,\quad 0<x<1:\ 0,\quad x>1:\ 2$$`],
          [
            "Result",
            "Yes. $f$ is continuous everywhere, but not differentiable at exactly two points: $x = 0$ and $x = 1$.",
          ],
        ],
        [
          "The idea",
          "We need a road without a gap, but with two corners. $|x|$ has one corner. So add a second absolute value.",
        ],
        ["Example", "$$f(x) = |x|+|x-1|$$"],
        [
          "Is it continuous?",
          "$|x|$ and $|x-1|$ are continuous. Their sum is also continuous.",
        ],
        [
          "Write three rules",
          x`$$f(x) = \begin{cases}1-2x, & x<0\\ 1, & 0\le x\le 1\\ 2x-1, & x>1\end{cases}$$`,
        ],
        [
          "Look at the slopes",
          x`The slopes are $-2$, $0$ and $2$. At $x = 0$ the slope jumps from $-2$ to $0$. At $x = 1$ it jumps from $0$ to $2$. These are two corners.`,
        ],
        [
          "Result",
          "At all other places the road is straight, so $f$ is differentiable there. The answer is **yes**.",
        ],
      ),
    ]),
    answer:
      "Yes, for example $f(x) = |x|+|x-1|$: corners at $x = 0$ and $x = 1$",
  },
  {
    n: 21,
    ask: x`If $y = \begin{vmatrix}f(x) & g(x) & h(x)\\ l & m & n\\ a & b & c\end{vmatrix}$, prove that
$$\frac{dy}{dx} = \begin{vmatrix}f'(x) & g'(x) & h'(x)\\ l & m & n\\ a & b & c\end{vmatrix}$$`,
    topic: "Only the first row depends on x",
    story: determinant21,
    ways: [
      free(
        "Expand along row 1",
        "Then every part is a function times a fixed number.",
        [
          [x`(k\cdot f)' = k\cdot f'`, "A fixed number stays."],
          [
            x`\begin{vmatrix}p & q\\ r & s\end{vmatrix} = ps-qr`,
            "Small determinant.",
          ],
        ],
        [
          ["l, m, n, a, b, c", "fixed numbers"],
          ["f,\\ g,\\ h", "functions of $x$"],
        ],
        [
          ["Expand", x`$$y = f(x)(mc-nb)-g(x)(lc-na)+h(x)(lb-ma)$$`, 4],
          [
            "Derivative",
            x`$$${D} = f'(x)(mc-nb)-g'(x)(lc-na)+h'(x)(lb-ma)$$`,
            7,
          ],
          [
            "Read backwards",
            "This is the expansion of the determinant with $f'$, $g'$, $h'$ in the first row. (Proved)",
            8,
          ],
        ],
        [
          "What is fixed?",
          "The second and the third row have only fixed numbers. Only the first row changes with $x$.",
          0,
        ],
        [
          "Expand along row 1",
          x`$$y = f(x)(mc-nb)$$
$$-g(x)(lc-na)$$
$$+h(x)(lb-ma)$$`,
          4,
        ],
        [
          "Derivative of each part",
          x`The brackets are fixed numbers. They stay.
$$${D} = f'(x)(mc-nb)$$
$$-g'(x)(lc-na)$$
$$+h'(x)(lb-ma)$$`,
          7,
        ],
        [
          "Read it backwards",
          x`This is exactly the expansion along row 1 of
$$\begin{vmatrix}f'(x) & g'(x) & h'(x)\\ l & m & n\\ a & b & c\end{vmatrix}$$
(Proved)`,
          8,
        ],
      ),
    ],
    answer:
      "Only the first row changes: $f$, $g$, $h$ become $f'$, $g'$, $h'$.",
  },
  (() => {
    const e = x`e^{a\cos^{-1}x}`;
    const story = hill({
      title: "e^(a cos⁻¹ x) for a = 1",
      y: e,
      dy: x`-\frac{a${e}}{\sqrt{1-x^2}}`,
      ddy: x`\frac{a^2${e}}{1-x^2}-\frac{ax${e}}{(1-x^2)\sqrt{1-x^2}}`,
      x: [-0.93, 0.9],
      rest: { a: 1 },
      panel: {
        kind: "bars",
        rows: [
          ["(1 − x²) y″", x`a^2${e}-\frac{ax${e}}{\sqrt{1-x^2}}`],
          ["− x y′", x`\frac{ax${e}}{\sqrt{1-x^2}}`],
          ["− a² y", x`-a^2${e}`],
        ],
        total: ["sum", "0"],
        goal: 0,
      },
    });
    return {
      n: 22,
      ask: x`If $y = e^{a\cos^{-1}x}$, $-1\le x\le 1$, show that $(1-x^2)\dfrac{d^2y}{dx^2}-x\dfrac{dy}{dx}-a^2y = 0$.`,
      topic: "Three bars that always give 0",
      story,
      ways: spread(story, [
        free(
          "Remove the root first",
          "Square the first derivative. Then take the derivative again.",
          ["exp", "acos", "chain", "product"],
          [
            ["a", "a fixed number"],
            [
              "y_1,\\ y_2",
              "short names for the first and the second derivative",
            ],
          ],
          [
            [
              "First derivative",
              x`$$y_1 = -\frac{ay}{\sqrt{1-x^2}}$$
$$(1-x^2)y_1^2 = a^2y^2$$`,
            ],
            [
              "Derivative again",
              x`$$(1-x^2)\cdot 2y_1y_2-2xy_1^2 = 2a^2yy_1$$`,
            ],
            [
              "Divide by 2y₁",
              x`$$(1-x^2)y_2-xy_1-a^2y = 0$$
(Shown)`,
            ],
          ],
          [
            "First derivative",
            x`Chain rule: the exponential function stays, then the derivative of the exponent.
$$y_1 = e^{a\cos^{-1}x}\cdot\frac{-a}{\sqrt{1-x^2}} = -\frac{ay}{\sqrt{1-x^2}}$$`,
          ],
          [
            "Square it",
            x`The root disappears.
$$(1-x^2)y_1^2 = a^2y^2$$`,
          ],
          [
            "Derivative of the left side",
            x`Product rule and chain rule:
$$-2xy_1^2+(1-x^2)\cdot 2y_1y_2$$`,
          ],
          ["Derivative of the right side", x`$$a^2\cdot 2yy_1$$`],
          [
            "Divide by 2y₁",
            x`$y_1$ is not 0, because $y$ is an exponential function.
$$-xy_1+(1-x^2)y_2 = a^2y$$`,
          ],
          [
            "Put it in order",
            x`$$(1-x^2)y_2-xy_1-a^2y = 0$$
(Shown)`,
          ],
        ),
      ]),
      answer: "The left side is $0$ for every $x$.",
    };
  })(),
];
