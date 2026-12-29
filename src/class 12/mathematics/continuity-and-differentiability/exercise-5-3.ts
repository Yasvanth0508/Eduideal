import type { Question } from "../shared/exercises";
import { hill } from "../shared/hill";
import type { Spot } from "../shared/people";
import { track, type TrackSpec } from "../shared/track";
import { free, implicitWay, spread, type Pair, type Rule } from "./ways";

const x = String.raw;
const D = x`\frac{dy}{dx}`;
const FIND = x`Find $\dfrac{dy}{dx}$:`;
const AB: Pair[] = [["a,\\ b", "fixed numbers"]];

type Info = Parameters<typeof implicitWay>[0];
const implicit = (
  n: number,
  topic: string,
  info: Info,
  spec: Omit<TrackSpec, "title" | "slope" | "end"> & {
    title?: string;
    slope?: string;
    end?: string;
  },
): Question => {
  const story = track({
    title: topic,
    slope: info.result,
    end: "At every place of the track the formula gives the slope of the red arrow.",
    ...spec,
  });
  return {
    n,
    ask: `${FIND}\n$$${info.equation}$$`,
    topic,
    story,
    ways: spread(story, [implicitWay(info)]),
    answer: `$${D} = ${info.result}$`,
  };
};

/** Inverse functions that become easy with a good substitution. */
const easy = (
  n: number,
  topic: string,
  {
    inside,
    inverse,
    domain,
    sub,
    step,
    simple,
    result,
    range,
    used,
    show,
    why,
  }: {
    inverse: string;
    inside: string;
    domain?: string;
    /** x = tan t … */
    sub: [string, string];
    step: string[];
    simple: string;
    result: string;
    range: [number, number];
    used: (Rule | Pair)[];
    show: [string, string];
    why: string;
  },
): Question => {
  const y = x`${inverse}\left(${inside}\right)`;
  const story = hill({
    title: topic,
    y: simple,
    dy: result,
    x: range,
    panel: {
      kind: "bars",
      rows: [
        [show[0], y],
        [show[1], simple],
      ],
      same: true,
    },
  });
  return {
    n,
    ask: `${FIND}\n$$y = ${y}${domain ? x`,\quad ${domain}` : ""}$$`,
    topic,
    story,
    ways: spread(story, [
      free(
        "A good substitution",
        `Put $${sub[0]}$. Then the long formula becomes very short.`,
        used,
        [
          ["t", `a new letter: $${sub[1]}$`],
          [D, "derivative of y: the slope of the graph"],
        ],
        [
          [
            `Substitute`,
            `Put $${sub[0]}$.\n${step.map((line) => `$$${line}$$`).join("\n")}`,
          ],
          ["Short form", `$$y = ${simple}$$`],
          ["Derivative", `$$${D} = ${result}$$`],
        ],
        ["Look for a known formula", why],
        ["Substitute", `Put $${sub[0]}$, so $${sub[1]}$.\n$$${step[0]}$$`],
        ...step
          .slice(1)
          .map((line, i): [string, string] => [
            i ? "Go on" : "Use the formula",
            `$$${line}$$`,
          ]),
        [
          "Go back to x",
          `$t$ is $${sub[1].split("= ")[1]}$.\n$$y = ${simple}$$`,
        ],
        ["Derivative", `Now the derivative is easy.\n$$${D} = ${result}$$`],
      ),
    ]),
    answer: `$${D} = ${result}$`,
  };
};
const TAN2S: Pair = [
  x`\sin 2t = \frac{2\tan t}{1+\tan^2t}`,
  "Double angle with tangent.",
];
const TAN2C: Pair = [
  x`\cos 2t = \frac{1-\tan^2t}{1+\tan^2t}`,
  "Double angle with tangent.",
];
const TAN3: Pair = [
  x`\tan 3t = \frac{3\tan t-\tan^3t}{1-3\tan^2t}`,
  "Triple angle with tangent.",
];
const QUARTER: Pair = [
  x`\sin^{-1}u+\cos^{-1}u = \frac{\pi}{2}`,
  "Both angles together are a right angle.",
];

export const questions53: Question[] = [
  implicit(
    1,
    "A track with small waves",
    {
      equation: x`2x+3y = \sin x`,
      terms: [
        ["2x", "2"],
        ["3y", x`3${D}`, "y brings the factor dy/dx."],
        [x`\sin x`, x`\cos x`],
      ],
      line: x`2+3${D} = \cos x`,
      collect: x`3${D} = \cos x-2`,
      result: x`\frac{\cos x-2}{3}`,
      used: ["sin"],
    },
    {
      path: (t): Spot => [t, (Math.sin(t) - 2 * t) / 3],
      t: [-4, 4],
      view: { x: [-5, 5], y: [-3.4, 3.4] },
      tall: { x: [-4.4, 4.4], y: [-4, 4] },
      equation: ["2x + 3y − sin x", x`2x+3y-\sin x`, 0],
    },
  ),
  implicit(
    2,
    "y stands on both sides",
    {
      equation: x`2x+3y = \sin y`,
      terms: [
        ["2x", "2"],
        ["3y", x`3${D}`, "y brings the factor dy/dx."],
        [x`\sin y`, x`\cos y\cdot${D}`, "Chain rule: first the sine, then y."],
      ],
      line: x`2+3${D} = \cos y\cdot${D}`,
      collect: x`(\cos y-3)${D} = 2`,
      result: x`\frac{2}{\cos y-3}`,
      used: ["sin"],
    },
    {
      path: (t): Spot => [(Math.sin(t) - 3 * t) / 2, t],
      t: [-3, 3],
      view: { x: [-5.4, 5.4], y: [-3.4, 3.4] },
      tall: { x: [-4.9, 4.9], y: [-4.4, 4.4] },
      equation: ["2x + 3y − sin y", x`2x+3y-\sin y`, 0],
    },
  ),
  implicit(
    3,
    "A track with two fixed numbers",
    {
      equation: x`ax+by^2 = \cos y`,
      terms: [
        ["ax", "a"],
        ["by^2", x`2by${D}`, "Power rule and the factor dy/dx."],
        [
          x`\cos y`,
          x`-\sin y\cdot${D}`,
          "Cosine gives a minus, y gives dy/dx.",
        ],
      ],
      line: x`a+2by${D} = -\sin y\cdot${D}`,
      collect: x`(2by+\sin y)${D} = -a`,
      result: x`\frac{-a}{2by+\sin y}`,
      used: ["cos", "power"],
      letters: AB,
    },
    {
      title: "ax + by² = cos y for a = 1 and b = 1",
      path: (t): Spot => [Math.cos(t) - t * t, t],
      t: [0.12, 2.4],
      rest: { a: 1, b: 1 },
      view: { x: [-6, 2.4], y: [-0.7, 3] },
      tall: { x: [-7, 1.6], y: [-3, 4.6] },
      equation: ["ax + by² − cos y", x`ax+by^2-\cos y`, 0],
    },
  ),
  implicit(
    4,
    "A product with y",
    {
      equation: x`xy+y^2 = \tan x+y`,
      terms: [
        ["xy", x`y+x${D}`, "Product rule."],
        ["y^2", x`2y${D}`],
        [x`\tan x+y`, x`\sec^2x+${D}`],
      ],
      line: x`y+x${D}+2y${D} = \sec^2x+${D}`,
      collect: x`(x+2y-1)${D} = \sec^2x-y`,
      result: x`\frac{\sec^2x-y}{x+2y-1}`,
      used: ["product", "tan"],
    },
    {
      path: (t): Spot => [
        t,
        (1 - t + Math.sqrt((1 - t) ** 2 + 4 * Math.tan(t))) / 2,
      ],
      t: [-0.14, 1.32],
      view: { x: [-1, 3], y: [-0.4, 2.2] },
      tall: { x: [-0.8, 2], y: [-0.5, 2.6] },
      equation: ["xy + y² − tan x − y", x`xy+y^2-\tan x-y`, 0],
    },
  ),
  implicit(
    5,
    "A closed track",
    {
      equation: "x^2+xy+y^2 = 100",
      terms: [
        ["x^2", "2x"],
        ["xy", x`y+x${D}`, "Product rule."],
        ["y^2", x`2y${D}`],
        ["100", "0", "A fixed number does not change."],
      ],
      line: x`2x+y+x${D}+2y${D} = 0`,
      collect: x`(x+2y)${D} = -(2x+y)`,
      result: x`-\frac{2x+y}{x+2y}`,
      used: ["product", "power"],
    },
    {
      path: (t): Spot => {
        const [u, w] = [
          Math.sqrt(200 / 3) * Math.cos(t),
          Math.sqrt(200) * Math.sin(t),
        ];
        return [(u + w) / Math.SQRT2, (u - w) / Math.SQRT2];
      },
      t: [0, 6.283],
      step: 5,
      view: { x: [-20, 20], y: [-16, 18.5] },
      tall: { x: [-13.5, 13.5], y: [-16, 17] },
      equation: ["x² + xy + y²", "x^2+xy+y^2", 100],
    },
  ),
  implicit(
    6,
    "Four parts with powers",
    {
      equation: "x^3+x^2y+xy^2+y^3 = 81",
      terms: [
        ["x^3", "3x^2"],
        ["x^2y", x`2xy+x^2${D}`, "Product rule."],
        ["xy^2", x`y^2+2xy${D}`, "Product rule."],
        ["y^3", x`3y^2${D}`],
      ],
      line: x`3x^2+2xy+x^2${D}+y^2+2xy${D}+3y^2${D} = 0`,
      collect: x`(x^2+2xy+3y^2)${D} = -(3x^2+2xy+y^2)`,
      result: x`-\frac{3x^2+2xy+y^2}{x^2+2xy+3y^2}`,
      used: ["product", "power"],
    },
    {
      path: (t): Spot => {
        const r = Math.cbrt(81 / (Math.cos(t) + Math.sin(t)));
        return [r * Math.cos(t), r * Math.sin(t)];
      },
      t: [-0.6, 2.17],
      view: { x: [-7, 10], y: [-4.4, 6] },
      tall: { x: [-5, 7.4], y: [-5.4, 7.4] },
      equation: ["x³ + x²y + xy² + y³", "x^3+x^2y+xy^2+y^3", 81],
    },
  ),
  implicit(
    7,
    "Sine square and a cosine of a product",
    {
      equation: x`\sin^2y+\cos xy = k`,
      terms: [
        [
          x`\sin^2y`,
          x`2\sin y\cos y${D} = \sin 2y${D}`,
          "Three layers: square, sine, y.",
        ],
        [
          x`\cos xy`,
          x`-\sin xy\left(y+x${D}\right)`,
          "Chain rule outside, product rule inside.",
        ],
        ["k", "0"],
      ],
      line: x`\sin 2y${D}-y\sin xy-x\sin xy${D} = 0`,
      collect: x`(\sin 2y-x\sin xy)${D} = y\sin xy`,
      result: x`\frac{y\sin xy}{\sin 2y-x\sin xy}`,
      used: ["chain", "product", "double"],
      letters: [["k", "a fixed number"]],
    },
    {
      title: "sin²y + cos xy = k for k = 0.8",
      path: (t): Spot => [Math.acos(0.8 - Math.sin(t) ** 2) / t, t],
      t: [0.42, 2.7],
      view: { x: [-0.6, 4.6], y: [-0.4, 3.1] },
      tall: { x: [-0.4, 2.8], y: [-0.4, 3.3] },
      equation: ["sin²y + cos xy", x`\sin^2y+\cos(xy)`, 0.8],
    },
  ),
  implicit(
    8,
    "Two squares that give 1",
    {
      equation: x`\sin^2x+\cos^2y = 1`,
      terms: [
        [
          x`\sin^2x`,
          x`2\sin x\cos x = \sin 2x`,
          "Square outside, sine inside.",
        ],
        [
          x`\cos^2y`,
          x`-2\cos y\sin y${D} = -\sin 2y${D}`,
          "Cosine gives a minus, y gives dy/dx.",
        ],
        ["1", "0"],
      ],
      line: x`\sin 2x-\sin 2y${D} = 0`,
      collect: x`\sin 2y${D} = \sin 2x`,
      result: x`\frac{\sin 2x}{\sin 2y}`,
      used: ["chain", "double"],
    },
    {
      path: (t): Spot => [t, t],
      t: [0.2, 1.4],
      view: { x: [-0.4, 2.4], y: [-0.2, 1.7] },
      tall: { x: [-0.2, 1.6], y: [-0.2, 1.8] },
      equation: ["sin²x + cos²y", x`\sin^2x+\cos^2y`, 1],
      end: "On this track y = x, and the slope is always 1.",
    },
  ),
  easy(9, "A long formula for 2 tan⁻¹ x", {
    inverse: x`\sin^{-1}`,
    inside: x`\frac{2x}{1+x^2}`,
    sub: [x`x = \tan t`, x`t = \tan^{-1}x`],
    step: [
      x`\frac{2x}{1+x^2} = \frac{2\tan t}{1+\tan^2t}`,
      x`\frac{2\tan t}{1+\tan^2t} = \sin 2t`,
      x`y = \sin^{-1}(\sin 2t) = 2t`,
    ],
    simple: x`2\tan^{-1}x`,
    result: x`\frac{2}{1+x^2}`,
    range: [-0.96, 0.96],
    used: [TAN2S, "atan"],
    show: ["given formula", "2 tan⁻¹ x"],
    why: x`$\frac{2x}{1+x^2}$ looks like $\frac{2\tan t}{1+\tan^2t}$. This is $\sin 2t$. (We use the main values, $-1<x<1$.)`,
  }),
  easy(10, "A long formula for 3 tan⁻¹ x", {
    inverse: x`\tan^{-1}`,
    inside: x`\frac{3x-x^3}{1-3x^2}`,
    domain: x`-\frac{1}{\sqrt3}<x<\frac{1}{\sqrt3}`,
    sub: [x`x = \tan t`, x`t = \tan^{-1}x`],
    step: [
      x`\frac{3x-x^3}{1-3x^2} = \frac{3\tan t-\tan^3t}{1-3\tan^2t}`,
      x`\frac{3\tan t-\tan^3t}{1-3\tan^2t} = \tan 3t`,
      x`y = \tan^{-1}(\tan 3t) = 3t`,
    ],
    simple: x`3\tan^{-1}x`,
    result: x`\frac{3}{1+x^2}`,
    range: [-0.55, 0.55],
    used: [TAN3, "atan"],
    show: ["given formula", "3 tan⁻¹ x"],
    why: x`$3x-x^3$ over $1-3x^2$ is the formula for $\tan 3t$ with $x = \tan t$.`,
  }),
  easy(11, "Again 2 tan⁻¹ x", {
    inverse: x`\cos^{-1}`,
    inside: x`\frac{1-x^2}{1+x^2}`,
    domain: "0<x<1",
    sub: [x`x = \tan t`, x`t = \tan^{-1}x`],
    step: [
      x`\frac{1-x^2}{1+x^2} = \frac{1-\tan^2t}{1+\tan^2t}`,
      x`\frac{1-\tan^2t}{1+\tan^2t} = \cos 2t`,
      x`y = \cos^{-1}(\cos 2t) = 2t`,
    ],
    simple: x`2\tan^{-1}x`,
    result: x`\frac{2}{1+x^2}`,
    range: [0.04, 0.96],
    used: [TAN2C, "atan"],
    show: ["given formula", "2 tan⁻¹ x"],
    why: x`$\frac{1-x^2}{1+x^2}$ looks like $\frac{1-\tan^2t}{1+\tan^2t}$. This is $\cos 2t$.`,
  }),
  easy(12, "A right angle minus 2 tan⁻¹ x", {
    inverse: x`\sin^{-1}`,
    inside: x`\frac{1-x^2}{1+x^2}`,
    domain: "0<x<1",
    sub: [x`x = \tan t`, x`t = \tan^{-1}x`],
    step: [
      x`\frac{1-x^2}{1+x^2} = \frac{1-\tan^2t}{1+\tan^2t}`,
      x`\frac{1-\tan^2t}{1+\tan^2t} = \cos 2t = \sin\left(\frac{\pi}{2}-2t\right)`,
      x`y = \frac{\pi}{2}-2t`,
    ],
    simple: x`\frac{\pi}{2}-2\tan^{-1}x`,
    result: x`-\frac{2}{1+x^2}`,
    range: [0.04, 0.96],
    used: [TAN2C, QUARTER, "atan"],
    show: ["given formula", "π/2 − 2 tan⁻¹ x"],
    why: x`Inside stands $\cos 2t$ with $x = \tan t$. But outside is an inverse **sine**. So write the cosine as a sine: $\cos 2t = \sin\left(\frac{\pi}{2}-2t\right)$.`,
  }),
  easy(13, "A right angle minus 2 tan⁻¹ x", {
    inverse: x`\cos^{-1}`,
    inside: x`\frac{2x}{1+x^2}`,
    domain: "-1<x<1",
    sub: [x`x = \tan t`, x`t = \tan^{-1}x`],
    step: [
      x`\frac{2x}{1+x^2} = \frac{2\tan t}{1+\tan^2t}`,
      x`\frac{2\tan t}{1+\tan^2t} = \sin 2t = \cos\left(\frac{\pi}{2}-2t\right)`,
      x`y = \frac{\pi}{2}-2t`,
    ],
    simple: x`\frac{\pi}{2}-2\tan^{-1}x`,
    result: x`-\frac{2}{1+x^2}`,
    range: [-0.96, 0.96],
    used: [TAN2S, QUARTER, "atan"],
    show: ["given formula", "π/2 − 2 tan⁻¹ x"],
    why: x`Inside stands $\sin 2t$ with $x = \tan t$. But outside is an inverse **cosine**. So write the sine as a cosine: $\sin 2t = \cos\left(\frac{\pi}{2}-2t\right)$.`,
  }),
  easy(14, "A long formula for 2 sin⁻¹ x", {
    inverse: x`\sin^{-1}`,
    inside: x`2x\sqrt{1-x^2}`,
    domain: x`-\frac{1}{\sqrt2}<x<\frac{1}{\sqrt2}`,
    sub: [x`x = \sin t`, x`t = \sin^{-1}x`],
    step: [
      x`2x\sqrt{1-x^2} = 2\sin t\sqrt{1-\sin^2t}`,
      x`2\sin t\sqrt{1-\sin^2t} = 2\sin t\cos t = \sin 2t`,
      x`y = \sin^{-1}(\sin 2t) = 2t`,
    ],
    simple: x`2\sin^{-1}x`,
    result: x`\frac{2}{\sqrt{1-x^2}}`,
    range: [-0.68, 0.68],
    used: ["one", "double", "asin"],
    show: ["given formula", "2 sin⁻¹ x"],
    why: x`$\sqrt{1-x^2}$ is a sign for $x = \sin t$, because $1-\sin^2t = \cos^2t$.`,
  }),
  easy(15, "A long formula for 2 cos⁻¹ x", {
    inverse: x`\sec^{-1}`,
    inside: x`\frac{1}{2x^2-1}`,
    domain: x`0<x<\frac{1}{\sqrt2}`,
    sub: [x`x = \cos t`, x`t = \cos^{-1}x`],
    step: [
      x`\frac{1}{2x^2-1} = \frac{1}{2\cos^2t-1}`,
      x`\frac{1}{2\cos^2t-1} = \frac{1}{\cos 2t} = \sec 2t`,
      x`y = \sec^{-1}(\sec 2t) = 2t`,
    ],
    simple: x`2\cos^{-1}x`,
    result: x`-\frac{2}{\sqrt{1-x^2}}`,
    range: [0.03, 0.68],
    used: [[x`\cos 2t = 2\cos^2t-1`, "Double angle with cosine."], "acos"],
    show: ["given formula", "2 cos⁻¹ x"],
    why: x`$2x^2-1$ looks like $2\cos^2t-1$. This is $\cos 2t$.`,
  }),
];
