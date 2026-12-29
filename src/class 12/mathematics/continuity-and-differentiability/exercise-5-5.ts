import { inline } from "../shared/long-tex";
import { withModels, type Question, type Way } from "../shared/exercises";
import { hill, type HillSpec } from "../shared/hill";
import type { Spot } from "../shared/people";
import { track, type TrackSpec } from "../shared/track";
import { growthModel } from "./3d-models/stories";
import { slabs18 } from "./2d-frames/slabs";
import { solveFor } from "./solve";
import { DY, free, logWay, spread, twoWay, type Pair, type Rule } from "./ways";

const x = String.raw;
const D = x`\frac{dy}{dx}`;
const FIND = "Differentiate with respect to $x$:";
type Part = [show: string, tex: string];
/** Hill whose slope is made of coloured parts. */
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
/** A product or quotient of many factors with the logarithm. */
const manyWay = ({
  y,
  log,
  d,
  result,
  used = [],
  steps = [],
}: {
  y: string;
  log: string[];
  d: string[];
  result: string[];
  used?: (Rule | Pair)[];
  steps?: [string, string][];
}): Way =>
  free(
    "Take the logarithm",
    "The logarithm changes many factors into a simple sum.",
    ["logm", "logd", "log", ...used],
    [DY, [x`\log`, "logarithm with the base e"]],
    [
      [
        "Take the logarithm",
        `${log.map((line, i) => `$$${i ? "" : x`\log y = `}${line}$$`).join("\n")}`,
      ],
      [
        "Derivative of both sides",
        `${d.map((line, i) => `$$${i ? "" : x`\frac1y${D} = `}${line}$$`).join("\n")}`,
      ],
      [
        "Multiply with y",
        result.map((line, i) => `$$${i ? "" : `${D} = `}${line}$$`).join("\n"),
      ],
    ],
    [
      "Why the logarithm?",
      `$$y = ${y}$$\nThe product rule would give very long lines. With the logarithm every factor stands alone.`,
    ],
    [
      "Take the logarithm on both sides",
      log.map((line, i) => `$$${i ? "" : x`\log y = `}${line}$$`).join("\n"),
    ],
    ...steps,
    [
      "Derivative of both sides",
      x`On the left side use the chain rule: $\frac1y${D}$.
${d.map((line, i) => `$$${i ? "" : x`\frac1y${D} = `}${line}$$`).join("\n")}`,
    ],
    [
      "Multiply with y",
      `${result.map((line, i) => `$$${i ? "" : `${D} = `}${line}$$`).join("\n")}`,
    ],
  );

const Y2 = x`\sqrt{\frac{(x-1)(x-2)}{(x-3)(x-4)(x-5)}}`;
const Y16 = "(1+x)(1+x^2)(1+x^4)(1+x^8)";
const U17 = "(x^2-5x+8)";
const V17 = "(x^3+7x+9)";
const R17 = "5x^4-20x^3+45x^2-52x+11";
const rows17: Part[] = [
  ["u′ · v", `(2x-5)${V17}`],
  ["u · v′", `${U17}(3x^2+7)`],
];
const hill17 = (title: string) =>
  hill({
    title,
    y: `${U17}${V17}`,
    dy: R17,
    x: [-1.4, 2.4],
    panel: { kind: "bars", rows: rows17, total: ["slope", R17] },
  });
const implicit = (
  n: number,
  topic: string,
  equation: string,
  spec: Omit<TrackSpec, "title" | "slope" | "end"> & Partial<TrackSpec>,
  slope: string,
  way: Way,
  answer = slope,
): Question => {
  const story = track({
    title: topic,
    slope,
    end: "At every place of the track the formula gives the slope of the red arrow.",
    ...spec,
  });
  return {
    n,
    ask: x`Find $\dfrac{dy}{dx}$:
$$${equation}$$`,
    topic,
    story,
    ways: spread(story, [way]),
    answer: `$${D} = ${answer}$`,
  };
};
const letters: Pair[] = [DY, [x`\log`, "logarithm with the base e"]];
const s17i = hill17("Product rule: two growing sides");
const s17ii = hill17("The same hill, written as one polynomial");
const s17iii = hill17("The same hill, with the logarithm");

export const questions55: Question[] = withModels(
  [
    question(
      1,
      x`\cos x\cdot\cos 2x\cdot\cos 3x`,
      "Three waves multiplied",
      parts(
        "cos x · cos 2x · cos 3x",
        x`\cos x\cos 2x\cos 3x`,
        [
          ["from cos x", x`-\sin x\cos 2x\cos 3x`],
          ["from cos 2x", x`-2\cos x\sin 2x\cos 3x`],
          ["from cos 3x", x`-3\cos x\cos 2x\sin 3x`],
        ],
        [-1.6, 1.6],
      ),
      [
        manyWay({
          y: x`\cos x\cos 2x\cos 3x`,
          log: [x`\log\cos x+\log\cos 2x+\log\cos 3x`],
          d: [
            x`\frac{-\sin x}{\cos x}-\frac{2\sin 2x}{\cos 2x}-\frac{3\sin 3x}{\cos 3x}`,
            x`= -(\tan x+2\tan 2x+3\tan 3x)`,
          ],
          result: [
            x`-\cos x\cos 2x\cos 3x`,
            x`\cdot(\tan x+2\tan 2x+3\tan 3x)`,
          ],
          used: ["cos", "chain"],
        }),
      ],
      x`-\cos x\cos 2x\cos 3x\,[\tan x+2\tan 2x+3\tan 3x]`,
    ),
    question(
      2,
      Y2,
      "Five factors under a root",
      parts(
        "Five factors under a root",
        Y2,
        [
          ["from x − 1", x`\frac{1}{2(x-1)}${Y2}`],
          ["from x − 2", x`\frac{1}{2(x-2)}${Y2}`],
          ["from x − 3", x`-\frac{1}{2(x-3)}${Y2}`],
          ["from x − 4", x`-\frac{1}{2(x-4)}${Y2}`],
          ["from x − 5", x`-\frac{1}{2(x-5)}${Y2}`],
        ],
        [5.2, 9],
      ),
      [
        manyWay({
          y: Y2,
          log: [
            x`\frac12\left[\log(x-1)+\log(x-2)\right.`,
            x`\left.-\log(x-3)-\log(x-4)-\log(x-5)\right]`,
          ],
          d: [
            x`\frac12\left[\frac{1}{x-1}+\frac{1}{x-2}\right.`,
            x`\left.-\frac{1}{x-3}-\frac{1}{x-4}-\frac{1}{x-5}\right]`,
          ],
          result: [
            x`\frac12${Y2}`,
            x`\cdot\left[\frac{1}{x-1}+\frac{1}{x-2}-\frac{1}{x-3}\right.`,
            x`\left.-\frac{1}{x-4}-\frac{1}{x-5}\right]`,
          ],
          used: ["logq", "logs"],
          steps: [
            [
              "Read the signs",
              x`The root gives the factor $\frac12$. Factors on top get a plus, factors below get a minus.`,
            ],
          ],
        }),
      ],
      x`\frac12${Y2}\left[\frac{1}{x-1}+\frac{1}{x-2}-\frac{1}{x-3}-\frac{1}{x-4}-\frac{1}{x-5}\right]`,
    ),
    question(
      3,
      x`(\log x)^{\cos x}`,
      "x stands below and above",
      parts(
        "(log x) to the power cos x",
        x`(\log x)^{\cos x}`,
        [
          ["from the base", x`(\log x)^{\cos x}\frac{\cos x}{x\log x}`],
          ["from the exponent", x`-(\log x)^{\cos x}\sin x\log(\log x)`],
        ],
        [1.6, 9],
      ),
      [
        logWay({
          y: "y",
          powers: [
            {
              name: "y",
              tex: x`(\log x)^{\cos x}`,
              log: x`\cos x\cdot\log(\log x)`,
              d: x`-\sin x\log(\log x)+\frac{\cos x}{x\log x}`,
              result: x`(\log x)^{\cos x}\left[\frac{\cos x}{x\log x}-\sin x\log(\log x)\right]`,
            },
          ],
          result: x`(\log x)^{\cos x}\left[\frac{\cos x}{x\log x}-\sin x\log(\log x)\right]`,
          used: ["product", "cos", "log"],
        }),
      ],
      x`(\log x)^{\cos x}\left[\frac{\cos x}{x\log x}-\sin x\log(\log x)\right]`,
    ),
    question(
      4,
      x`x^x-2^{\sin x}`,
      "Two powers, two ways",
      parts(
        "xˣ − 2^(sin x)",
        x`x^x-2^{\sin x}`,
        [
          ["from xˣ", x`x^x(1+\log x)`],
          ["from 2^(sin x)", x`-2^{\sin x}\cos x\log 2`],
        ],
        [0.12, 2.3],
      ),
      [
        logWay({
          y: "u-v",
          signs: "u-v",
          powers: [
            {
              name: "u",
              tex: "x^x",
              log: x`x\log x`,
              d: x`\log x+x\cdot\frac1x = 1+\log x`,
              result: x`x^x(1+\log x)`,
            },
            {
              name: "v",
              tex: x`2^{\sin x}`,
              log: x`\sin x\cdot\log 2`,
              d: x`\cos x\cdot\log 2`,
              result: x`2^{\sin x}\cos x\log 2`,
            },
          ],
          result: x`x^x(1+\log x)-2^{\sin x}\cos x\log 2`,
          used: ["product", "log", "sin"],
        }),
      ],
      x`x^x(1+\log x)-2^{\sin x}\cos x\log 2`,
    ),
    question(
      5,
      "(x+3)^2\\cdot(x+4)^3\\cdot(x+5)^4",
      "Three powers multiplied",
      parts(
        "(x + 3)² (x + 4)³ (x + 5)⁴",
        "(x+3)^2(x+4)^3(x+5)^4",
        [
          ["from (x + 3)²", "2(x+3)(x+4)^3(x+5)^4"],
          ["from (x + 4)³", "3(x+3)^2(x+4)^2(x+5)^4"],
          ["from (x + 5)⁴", "4(x+3)^2(x+4)^3(x+5)^3"],
        ],
        [-4.4, -2.84],
      ),
      [
        manyWay({
          y: "(x+3)^2(x+4)^3(x+5)^4",
          log: [x`2\log(x+3)+3\log(x+4)+4\log(x+5)`],
          d: [x`\frac{2}{x+3}+\frac{3}{x+4}+\frac{4}{x+5}`],
          result: [
            x`(x+3)^2(x+4)^3(x+5)^4\left[\frac{2}{x+3}+\frac{3}{x+4}+\frac{4}{x+5}\right]`,
            "= (x+3)(x+4)^2(x+5)^3(9x^2+70x+133)",
          ],
          used: ["logs"],
          steps: [
            [
              "Why does the short form come out?",
              x`Take one factor of each kind into the bracket:
$$2(x+4)(x+5)+3(x+3)(x+5)+4(x+3)(x+4)$$
$$= 2x^2+18x+40+3x^2+24x+45$$
$$+4x^2+28x+48$$
$$= 9x^2+70x+133$$`,
            ],
          ],
        }),
      ],
      "(x+3)(x+4)^2(x+5)^3(9x^2+70x+133)",
    ),
    question(
      6,
      x`\left(x+\frac1x\right)^x+x^{\left(1+\frac1x\right)}`,
      "Two parts, two logarithms",
      parts(
        "Both parts of the slope",
        x`\left(x+\frac1x\right)^x+x^{1+\frac1x}`,
        [
          [
            "from (x + 1/x)ˣ",
            x`\left(x+\frac1x\right)^x\left[\frac{x^2-1}{x^2+1}+\log\left(x+\frac1x\right)\right]`,
          ],
          [
            "from x^(1 + 1/x)",
            x`x^{1+\frac1x}\left(\frac{x+1-\log x}{x^2}\right)`,
          ],
        ],
        [0.3, 2.6],
      ),
      [
        logWay({
          y: "u+v",
          powers: [
            {
              name: "u",
              tex: x`\left(x+\frac1x\right)^x`,
              log: x`x\log\left(x+\frac1x\right)`,
              d: x`\log\left(x+\frac1x\right)+x\cdot\frac{1-\frac{1}{x^2}}{x+\frac1x}`,
              result: x`\left(x+\frac1x\right)^x\left[\frac{x^2-1}{x^2+1}+\log\left(x+\frac1x\right)\right]`,
            },
            {
              name: "v",
              tex: x`x^{1+\frac1x}`,
              log: x`\left(1+\frac1x\right)\log x`,
              d: x`-\frac{1}{x^2}\log x+\left(1+\frac1x\right)\frac1x`,
              result: x`x^{1+\frac1x}\left(\frac{x+1-\log x}{x^2}\right)`,
            },
          ],
          result: x`\left(x+\frac1x\right)^x\left[\frac{x^2-1}{x^2+1}+\log\left(x+\frac1x\right)\right]+x^{1+\frac1x}\left(\frac{x+1-\log x}{x^2}\right)`,
          used: ["product", "log"],
          more: [
            [
              x`\frac{d}{dx}\frac1x = -\frac{1}{x^2}`,
              "Derivative of 1 divided by x.",
            ],
          ],
        }),
      ],
      x`\left(x+\frac1x\right)^x\left[\frac{x^2-1}{x^2+1}+\log\left(x+\frac1x\right)\right]+x^{1+\frac1x}\left(\frac{x+1-\log x}{x^2}\right)`,
    ),
    question(
      7,
      x`(\log x)^x+x^{\log x}`,
      "Two parts, two logarithms",
      parts(
        "(log x)ˣ + x^(log x)",
        x`(\log x)^x+x^{\log x}`,
        [
          ["from (log x)ˣ", x`(\log x)^{x-1}\left[1+\log x\log(\log x)\right]`],
          ["from x^(log x)", x`2x^{\log x-1}\log x`],
        ],
        [1.3, 3.6],
      ),
      [
        logWay({
          y: "u+v",
          powers: [
            {
              name: "u",
              tex: x`(\log x)^x`,
              log: x`x\log(\log x)`,
              d: x`\log(\log x)+x\cdot\frac{1}{\log x}\cdot\frac1x`,
              result: x`(\log x)^{x-1}\left[1+\log x\cdot\log(\log x)\right]`,
            },
            {
              name: "v",
              tex: x`x^{\log x}`,
              log: x`\log x\cdot\log x = (\log x)^2`,
              d: x`2\log x\cdot\frac1x`,
              result: x`2x^{\log x-1}\cdot\log x`,
            },
          ],
          result: x`(\log x)^{x-1}\left[1+\log x\log(\log x)\right]+2x^{\log x-1}\log x`,
          used: ["product", "chain", "log"],
        }),
      ],
      x`(\log x)^{x-1}\left[1+\log x\log(\log x)\right]+2x^{\log x-1}\log x`,
    ),
    question(
      8,
      x`(\sin x)^x+\sin^{-1}\sqrt x`,
      "A power and an inverse sine",
      parts(
        "(sin x)ˣ + sin⁻¹ √x",
        x`(\sin x)^x+\sin^{-1}\sqrt x`,
        [
          ["from (sin x)ˣ", x`(\sin x)^x\left(x\cot x+\log(\sin x)\right)`],
          ["from sin⁻¹ √x", x`\frac{1}{2\sqrt{x-x^2}}`],
        ],
        [0.05, 0.95],
      ),
      [
        logWay({
          y: "u+v",
          powers: [
            {
              name: "u",
              tex: x`(\sin x)^x`,
              log: x`x\log(\sin x)`,
              d: x`\log(\sin x)+x\cdot\frac{\cos x}{\sin x}`,
              result: x`(\sin x)^x\left(x\cot x+\log(\sin x)\right)`,
            },
          ],
          other: [
            "v",
            x`\sin^{-1}\sqrt x`,
            x`\frac{1}{\sqrt{1-x}}\cdot\frac{1}{2\sqrt x} = \frac{1}{2\sqrt{x-x^2}}`,
            x`Here no logarithm is needed. Chain rule: outside the inverse sine, inside $\sqrt x$. The square of $\sqrt x$ is $x$.`,
          ],
          result: x`(\sin x)^x\left(x\cot x+\log(\sin x)\right)+\frac{1}{2\sqrt{x-x^2}}`,
          used: ["product", "chain", "sin", "asin", "root"],
        }),
      ],
      x`(\sin x)^x\left(x\cot x+\log(\sin x)\right)+\frac{1}{2\sqrt{x-x^2}}`,
    ),
    question(
      9,
      x`x^{\sin x}+(\sin x)^{\cos x}`,
      "Two parts, two logarithms",
      parts(
        "x^(sin x) + (sin x)^(cos x)",
        x`x^{\sin x}+(\sin x)^{\cos x}`,
        [
          [
            "from x^(sin x)",
            x`x^{\sin x}\left[\frac{\sin x}{x}+\cos x\log x\right]`,
          ],
          [
            "from (sin x)^(cos x)",
            x`(\sin x)^{\cos x}\left[\cos x\cot x-\sin x\log(\sin x)\right]`,
          ],
        ],
        [0.15, 2.5],
      ),
      [
        logWay({
          y: "u+v",
          powers: [
            {
              name: "u",
              tex: x`x^{\sin x}`,
              log: x`\sin x\cdot\log x`,
              d: x`\cos x\log x+\frac{\sin x}{x}`,
              result: x`x^{\sin x}\left[\frac{\sin x}{x}+\cos x\log x\right]`,
            },
            {
              name: "v",
              tex: x`(\sin x)^{\cos x}`,
              log: x`\cos x\cdot\log(\sin x)`,
              d: x`-\sin x\log(\sin x)+\cos x\cdot\frac{\cos x}{\sin x}`,
              result: x`(\sin x)^{\cos x}\left[\cos x\cot x-\sin x\log(\sin x)\right]`,
            },
          ],
          result: x`x^{\sin x}\left[\frac{\sin x}{x}+\cos x\log x\right]+(\sin x)^{\cos x}\left[\cos x\cot x-\sin x\log(\sin x)\right]`,
          used: ["product", "sin", "cos", "log"],
        }),
      ],
      x`x^{\sin x}\left[\frac{\sin x}{x}+\cos x\log x\right]+(\sin x)^{\cos x}\left[\cos x\cot x-\sin x\log(\sin x)\right]`,
    ),
    question(
      10,
      x`x^{x\cos x}+\frac{x^2+1}{x^2-1}`,
      "A power and a quotient",
      parts(
        "x^(x cos x) + (x² + 1)/(x² − 1)",
        x`x^{x\cos x}+\frac{x^2+1}{x^2-1}`,
        [
          [
            "from the power",
            x`x^{x\cos x}\left[\cos x(1+\log x)-x\sin x\log x\right]`,
          ],
          ["from the quotient", x`-\frac{4x}{(x^2-1)^2}`],
        ],
        [1.35, 7.2],
      ),
      [
        logWay({
          y: "u+v",
          powers: [
            {
              name: "u",
              tex: x`x^{x\cos x}`,
              log: x`x\cos x\cdot\log x`,
              d: x`\cos x\log x-x\sin x\log x+\cos x`,
              result: x`x^{x\cos x}\left[\cos x(1+\log x)-x\sin x\log x\right]`,
            },
          ],
          other: [
            "v",
            x`\frac{x^2+1}{x^2-1}`,
            x`\frac{2x(x^2-1)-(x^2+1)2x}{(x^2-1)^2} = \frac{-4x}{(x^2-1)^2}`,
            "Here no logarithm is needed. Use the quotient rule.",
          ],
          result: x`x^{x\cos x}\left[\cos x(1+\log x)-x\sin x\log x\right]-\frac{4x}{(x^2-1)^2}`,
          used: ["product", "quotient", "log"],
        }),
      ],
      x`x^{x\cos x}\left[\cos x(1+\log x)-x\sin x\log x\right]-\frac{4x}{(x^2-1)^2}`,
    ),
    question(
      11,
      x`(x\cos x)^x+(x\sin x)^{\frac1x}`,
      "Two parts, two logarithms",
      parts(
        "(x cos x)ˣ + (x sin x)^(1/x)",
        x`(x\cos x)^x+(x\sin x)^{\frac1x}`,
        [
          [
            "from (x cos x)ˣ",
            x`(x\cos x)^x\left[1-x\tan x+\log(x\cos x)\right]`,
          ],
          [
            "from (x sin x)^(1/x)",
            x`(x\sin x)^{\frac1x}\left[\frac{x\cot x+1-\log(x\sin x)}{x^2}\right]`,
          ],
        ],
        [0.16, 1.36],
      ),
      [
        logWay({
          y: "u+v",
          powers: [
            {
              name: "u",
              tex: x`(x\cos x)^x`,
              log: x`x\left[\log x+\log(\cos x)\right]`,
              d: x`\log(x\cos x)+x\left[\frac1x-\tan x\right]`,
              result: x`(x\cos x)^x\left[1-x\tan x+\log(x\cos x)\right]`,
            },
            {
              name: "v",
              tex: x`(x\sin x)^{\frac1x}`,
              log: x`\frac1x\left[\log x+\log(\sin x)\right]`,
              d: x`-\frac{1}{x^2}\log(x\sin x)+\frac1x\left[\frac1x+\cot x\right]`,
              result: x`(x\sin x)^{\frac1x}\left[\frac{x\cot x+1-\log(x\sin x)}{x^2}\right]`,
            },
          ],
          result: x`(x\cos x)^x\left[1-x\tan x+\log(x\cos x)\right]+(x\sin x)^{\frac1x}\left[\frac{x\cot x+1-\log(x\sin x)}{x^2}\right]`,
          used: ["product", "logm", "log"],
        }),
      ],
      x`(x\cos x)^x\left[1-x\tan x+\log(x\cos x)\right]+(x\sin x)^{\frac1x}\left[\frac{x\cot x+1-\log(x\sin x)}{x^2}\right]`,
    ),
    implicit(
      12,
      "x and y change their roles",
      "x^y+y^x = 1",
      {
        title: "xʸ + yˣ = constant (here 1.5)",
        note: "For positive numbers xʸ + yˣ is always larger than 1. So the picture uses 1.5. The slope formula is the same for every fixed number.",
        path: (t): Spot => [
          t,
          solveFor((y) => t ** y + y ** t - 1.5, 0.05, 1.35),
        ],
        t: [0.55, 1.3],
        step: 0.5,
        view: { x: [0.1, 1.75], y: [0.1, 1.1] },
        tall: { x: [0.2, 1.5], y: [0, 1.5] },
        equation: ["xʸ + yˣ", "x^y+y^x", 1.5],
      },
      x`-\frac{yx^{y-1}+y^x\log y}{x^y\log x+xy^{x-1}}`,
      free(
        "Two parts with logarithms",
        "Name the parts u and v. Then u′ + v′ = 0.",
        ["logs", "logd", "product", "log"],
        [DY, [x`u,\ v`, x`$u = x^y$ and $v = y^x$`]],
        [
          [
            "Part u",
            x`$$\log u = y\log x$$
$$\frac{du}{dx} = x^y\left(\frac yx+\log x\cdot${D}\right)$$`,
          ],
          [
            "Part v",
            x`$$\log v = x\log y$$
$$\frac{dv}{dx} = y^x\left(\log y+\frac xy\cdot${D}\right)$$`,
          ],
          [
            "Add and solve",
            x`The sum of both is 0, because 1 is fixed.
$$${D} = -\frac{yx^{y-1}+y^x\log y}{x^y\log x+xy^{x-1}}$$`,
          ],
        ],
        [
          "Name the parts",
          x`$$u = x^y,\quad v = y^x,\quad u+v = 1$$
The derivative of 1 is 0. So
$$\frac{du}{dx}+\frac{dv}{dx} = 0$$`,
        ],
        [
          "Part u: logarithm",
          x`$$\log u = y\log x$$
$$\frac1u\cdot\frac{du}{dx} = ${D}\log x+\frac yx$$`,
        ],
        [
          "Part u: multiply with u",
          x`$$\frac{du}{dx} = x^y\log x\cdot${D}+yx^{y-1}$$`,
        ],
        [
          "Part v: logarithm",
          x`$$\log v = x\log y$$
$$\frac1v\cdot\frac{dv}{dx} = \log y+\frac xy\cdot${D}$$`,
        ],
        [
          "Part v: multiply with v",
          x`$$\frac{dv}{dx} = y^x\log y+xy^{x-1}\cdot${D}$$`,
        ],
        [
          "Add: the sum is 0",
          x`$$\left(x^y\log x+xy^{x-1}\right)${D}$$
$$= -\left(yx^{y-1}+y^x\log y\right)$$`,
        ],
        [
          "Divide",
          x`$$${D} = -\frac{yx^{y-1}+y^x\log y}{x^y\log x+xy^{x-1}}$$`,
        ],
      ),
    ),
    implicit(
      13,
      "Logarithm on both sides",
      "y^x = x^y",
      {
        title: "yˣ = xʸ, for example 2⁴ = 4²",
        path: (s): Spot => [s ** (1 / (s - 1)), s ** (s / (s - 1))],
        t: [1.15, 3.4],
        first: 2,
        view: { x: [-0.8, 9], y: [-0.4, 6] },
        tall: { x: [-0.5, 5], y: [-0.4, 6] },
        equation: ["x log y − y log x", x`x\log y-y\log x`, 0],
      },
      x`\frac yx\left(\frac{y-x\log y}{x-y\log x}\right)`,
      free(
        "Logarithm on both sides",
        "The logarithm brings both exponents down.",
        ["logs", "logd", "product", "log"],
        letters,
        [
          ["Take the logarithm", x`$$x\log y = y\log x$$`],
          [
            "Derivative of both sides",
            x`$$\log y+\frac xy${D} = ${D}\log x+\frac yx$$`,
          ],
          [
            "Solve",
            x`$$\left(\frac xy-\log x\right)${D} = \frac yx-\log y$$
$$${D} = \frac yx\left(\frac{y-x\log y}{x-y\log x}\right)$$`,
          ],
        ],
        [
          "Take the logarithm",
          x`$$\log(y^x) = \log(x^y)$$
$$x\log y = y\log x$$`,
        ],
        ["Left side: product rule", x`$$\log y+x\cdot\frac1y${D}$$`],
        ["Right side: product rule", x`$$${D}\log x+y\cdot\frac1x$$`],
        [
          "Put dy/dx on one side",
          x`$$\left(\frac xy-\log x\right)${D} = \frac yx-\log y$$`,
        ],
        [
          "Remove the small fractions",
          x`$$\frac{x-y\log x}{y}\cdot${D} = \frac{y-x\log y}{x}$$`,
        ],
        [
          "Divide",
          x`$$${D} = \frac yx\left(\frac{y-x\log y}{x-y\log x}\right)$$
Test it at $(2, 4)$ in the picture.`,
        ],
      ),
    ),
    implicit(
      14,
      "Cosines with exponents",
      x`(\cos x)^y = (\cos y)^x`,
      {
        path: (t): Spot => [t, t],
        t: [0.15, 1.35],
        view: { x: [-0.4, 2.4], y: [-0.2, 1.7] },
        tall: { x: [-0.2, 1.6], y: [-0.2, 1.8] },
        equation: [
          "y log cos x − x log cos y",
          x`y\log(\cos x)-x\log(\cos y)`,
          0,
        ],
        end: "Between 0 and π/2 only y = x fits to the equation. There the slope is 1.",
      },
      x`\frac{y\tan x+\log(\cos y)}{x\tan y+\log(\cos x)}`,
      free(
        "Logarithm on both sides",
        "The logarithm brings both exponents down.",
        ["logs", "logd", "product", "cos"],
        letters,
        [
          ["Take the logarithm", x`$$y\log(\cos x) = x\log(\cos y)$$`],
          [
            "Derivative of both sides",
            x`$$${D}\log(\cos x)-y\tan x = \log(\cos y)-x\tan y${D}$$`,
          ],
          [
            "Solve",
            x`$$${D} = \frac{y\tan x+\log(\cos y)}{x\tan y+\log(\cos x)}$$`,
          ],
        ],
        ["Take the logarithm", x`$$y\log(\cos x) = x\log(\cos y)$$`],
        [
          "Derivative of log(cos x)",
          x`Chain rule:
$$\frac{d}{dx}\log(\cos x) = \frac{-\sin x}{\cos x} = -\tan x$$
For $\log(\cos y)$ there is also the factor $${D}$.`,
        ],
        ["Left side: product rule", x`$$${D}\log(\cos x)-y\tan x$$`],
        ["Right side: product rule", x`$$\log(\cos y)-x\tan y\cdot${D}$$`],
        [
          "Put dy/dx on one side",
          x`$$\left[\log(\cos x)+x\tan y\right]${D} = \log(\cos y)+y\tan x$$`,
        ],
        [
          "Divide",
          x`$$${D} = \frac{y\tan x+\log(\cos y)}{x\tan y+\log(\cos x)}$$`,
        ],
      ),
    ),
    implicit(
      15,
      "The exponential function disappears",
      "xy = e^{x-y}",
      {
        path: (t): Spot => [
          t,
          solveFor((y) => Math.log(y) + y - t + Math.log(t), 1e-6, 30),
        ],
        t: [0.35, 6],
        first: 2,
        view: { x: [-0.8, 7.4], y: [-0.5, 4.4] },
        tall: { x: [-0.4, 6.4], y: [-1.6, 6] },
        equation: ["log x + log y − x + y", x`\log x+\log y-x+y`, 0],
      },
      x`\frac{y(x-1)}{x(y+1)}`,
      free(
        "Logarithm on both sides",
        "The logarithm removes the exponential function.",
        [
          "logm",
          "logd",
          "log",
          [x`\log e^u = u`, "Logarithm and exponential function cancel."],
        ],
        letters,
        [
          ["Take the logarithm", x`$$\log x+\log y = x-y$$`],
          ["Derivative of both sides", x`$$\frac1x+\frac1y${D} = 1-${D}$$`],
          [
            "Solve",
            x`$$\left(\frac1y+1\right)${D} = 1-\frac1x$$
$$${D} = \frac{y(x-1)}{x(y+1)}$$`,
          ],
        ],
        [
          "Take the logarithm",
          x`$$\log(xy) = \log e^{x-y}$$
$$\log x+\log y = x-y$$`,
        ],
        ["Left side", x`$$\frac1x+\frac1y\cdot${D}$$`],
        ["Right side", x`$$1-${D}$$`],
        [
          "Put dy/dx on one side",
          x`$$\left(\frac1y+1\right)${D} = 1-\frac1x$$`,
        ],
        ["Write as fractions", x`$$\frac{1+y}{y}\cdot${D} = \frac{x-1}{x}$$`],
        ["Divide", x`$$${D} = \frac{y(x-1)}{x(y+1)}$$`],
      ),
    ),
    (() => {
      const story = parts(
        "(1 + x)(1 + x²)(1 + x⁴)(1 + x⁸)",
        Y16,
        [
          ["from 1 + x", "(1+x^2)(1+x^4)(1+x^8)"],
          ["from 1 + x²", "2x(1+x)(1+x^4)(1+x^8)"],
          ["from 1 + x⁴", "4x^3(1+x)(1+x^2)(1+x^8)"],
          ["from 1 + x⁸", "8x^7(1+x)(1+x^2)(1+x^4)"],
        ],
        [-0.8, 1.02],
        { first: 0.6 },
      );
      return question(
        16,
        Y16,
        "Four factors, and the slope at 1",
        story,
        [
          manyWay({
            y: Y16,
            log: [x`\log(1+x)+\log(1+x^2)`, x`+\log(1+x^4)+\log(1+x^8)`],
            d: [
              x`\frac{1}{1+x}+\frac{2x}{1+x^2}+\frac{4x^3}{1+x^4}+\frac{8x^7}{1+x^8}`,
            ],
            result: [
              "(1+x)(1+x^2)(1+x^4)(1+x^8)",
              x`\cdot\left[\frac{1}{1+x}+\frac{2x}{1+x^2}+\frac{4x^3}{1+x^4}+\frac{8x^7}{1+x^8}\right]`,
            ],
            used: ["chain"],
          }),
        ].map((way) => {
          const at1: [string, string] = [
            "Put x = 1",
            x`Every bracket is 2 at $x = 1$.
$$f'(1) = 2\times 2\times 2\times 2\times\left(\frac12+\frac22+\frac42+\frac82\right)$$
$$= 16\times\frac{15}{2} = 120$$`,
          ];
          const step = { title: at1[0], text: at1[1], at: 1 };
          return {
            ...way,
            steps: [...way.steps, step],
            detail: { ...way.detail!, steps: [...way.detail!.steps, step] },
          };
        }),
        x`f'(1) = 120`,
        x`Find the derivative of the function given by $f(x) = ${Y16}$ and hence find $f'(1)$.`,
      );
    })(),
    {
      n: 17,
      ask: x`Differentiate $(x^2-5x+8)(x^3+7x+9)$ in three ways mentioned below: (i) by using product rule, (ii) by expanding the product to obtain a single polynomial, (iii) by logarithmic differentiation. Do they all give the same answer?`,
      topic: "Three ways, one answer",
      parts: [
        {
          label: "(i)",
          ask: "By using the product rule",
          story: s17i,
          ways: spread(s17i, [
            twoWay("product", {
              y: `${U17}${V17}`,
              u: "x^2-5x+8",
              v: "x^3+7x+9",
              du: "2x-5",
              dv: "3x^2+7",
              put: `(2x-5)${V17}+${U17}(3x^2+7)`,
              result: R17,
              used: ["power"],
              steps: [
                [
                  "Open the first product",
                  x`$$(2x-5)(x^3+7x+9)$$
$$= 2x^4-5x^3+14x^2-17x-45$$`,
                ],
                [
                  "Open the second product",
                  x`$$(x^2-5x+8)(3x^2+7)$$
$$= 3x^4-15x^3+31x^2-35x+56$$`,
                ],
              ],
            }),
          ]),
          answer: `$${R17}$`,
        },
        {
          label: "(ii)",
          ask: "By expanding the product to obtain a single polynomial",
          story: s17ii,
          ways: spread(s17ii, [
            free(
              "Expand first",
              "Multiply everything out. Then only the power rule is needed.",
              ["power"],
              [DY],
              [
                ["Expand", "$$y = x^5-5x^4+15x^3-26x^2+11x+72$$"],
                ["Derivative", `$$${D} = ${R17}$$`],
              ],
              ["Multiply with x²", "$$x^2(x^3+7x+9) = x^5+7x^3+9x^2$$"],
              ["Multiply with −5x", "$$-5x(x^3+7x+9) = -5x^4-35x^2-45x$$"],
              ["Multiply with 8", "$$8(x^3+7x+9) = 8x^3+56x+72$$"],
              ["Add", "$$y = x^5-5x^4+15x^3-26x^2+11x+72$$"],
              [
                "Derivative, part by part",
                `$$${D} = ${R17}$$\nThis is the same answer as in part (i).`,
              ],
            ),
          ]),
          answer: `$${R17}$`,
        },
        {
          label: "(iii)",
          ask: "By logarithmic differentiation",
          story: s17iii,
          ways: spread(s17iii, [
            manyWay({
              y: `${U17}${V17}`,
              log: [x`\log(x^2-5x+8)+\log(x^3+7x+9)`],
              d: [x`\frac{2x-5}{x^2-5x+8}+\frac{3x^2+7}{x^3+7x+9}`],
              result: [`(2x-5)${V17}+${U17}(3x^2+7)`, `= ${R17}`],
              used: ["chain"],
              steps: [
                [
                  "What do we expect?",
                  "The hill is the same. So all three ways must give the same slope.",
                ],
              ],
            }),
          ]),
          answer: `$${R17}$. Yes, all three ways give the same answer.`,
        },
      ],
    },
    {
      n: 18,
      ask: x`If $u$, $v$ and $w$ are functions of $x$, then show that
$$\frac{d}{dx}(u\cdot v\cdot w) = \frac{du}{dx}v\cdot w+u\cdot\frac{dv}{dx}\cdot w+u\cdot v\frac{dw}{dx}$$
in two ways: first by repeated application of product rule, second by logarithmic differentiation.`,
      topic: "A box that grows on three sides",
      story: slabs18,
      ways: spread(slabs18, [
        free(
          "Product rule two times",
          "See v · w as one factor.",
          ["product"],
          [
            ["u,\\ v,\\ w", "three functions: the edges of the box"],
            ["u',\\ v',\\ w'", "their derivatives: how fast the edges grow"],
          ],
          [
            ["Two factors", x`$$\left[u\cdot(vw)\right]' = u'(vw)+u(vw)'$$`],
            [
              "Product rule again",
              x`$$(vw)' = v'w+vw'$$
$$\left[uvw\right]' = u'vw+uv'w+uvw'$$
(Shown)`,
            ],
          ],
          [
            "See two factors",
            "The product rule is for **two** factors. So put $v$ and $w$ into one bracket.\n$$y = u\\cdot(vw)$$",
          ],
          ["First time", "$$y' = u'\\cdot(vw)+u\\cdot(vw)'$$"],
          ["Second time", "$$(vw)' = v'w+vw'$$"],
          ["Put it in", "$$y' = u'vw+u(v'w+vw')$$\n$$= u'vw+uv'w+uvw'$$"],
          [
            "Look at the box",
            "Each part is one coloured slab: one edge grows, and the other two edges stay. (Shown)",
          ],
        ),
        free(
          "With the logarithm",
          "The logarithm changes the product into a sum.",
          ["logm", "logd"],
          [["u,\\ v,\\ w", "three functions: the edges of the box"], DY],
          [
            ["Take the logarithm", x`$$\log y = \log u+\log v+\log w$$`],
            [
              "Derivative",
              x`$$\frac{y'}{y} = \frac{u'}{u}+\frac{v'}{v}+\frac{w'}{w}$$
Multiply with $y = uvw$:
$$y' = u'vw+uv'w+uvw'$$
(Shown)`,
            ],
          ],
          [
            "Take the logarithm",
            x`$$y = uvw$$
$$\log y = \log u+\log v+\log w$$`,
          ],
          [
            "Derivative of both sides",
            x`$$\frac{y'}{y} = \frac{u'}{u}+\frac{v'}{v}+\frac{w'}{w}$$`,
          ],
          [
            "Multiply with y",
            x`$$y' = uvw\left(\frac{u'}{u}+\frac{v'}{v}+\frac{w'}{w}\right)$$`,
          ],
          [
            "Cancel",
            x`In the first part $u$ cancels, in the second one $v$, in the third one $w$.
$$y' = u'vw+uv'w+uvw'$$
(Shown)`,
          ],
        ),
      ]),
      answer: "$(uvw)' = u'vw+uv'w+uvw'$",
    },
  ],
  { "18": growthModel },
);
