import type { Question } from "../shared/exercises";
import type { Story } from "../shared/frames";
import { hill } from "../shared/hill";
import { check } from "./check";
import { constants } from "./2d-frames/floors";
import { sail } from "./2d-frames/sail";
import { own, withStory, type Step } from "./ways";

const x = String.raw;
const ask = (y: string, equation: string) => `Verify that the function
$$${y}$$
is a solution of the differential equation
$$${equation}$$`;
interface Item {
  n: number;
  y: string;
  equation: string;
  topic: string;
  story: Story;
  derive: Step[];
  left: string;
  right: string;
  used?: Parameters<typeof check>[0]["used"];
  letters?: Parameters<typeof check>[0]["letters"];
  extra?: Step[];
}
const item = ({ n, y, equation, topic, story, ...rest }: Item): Question => ({
  n,
  ask: ask(y, equation),
  topic,
  ...withStory(
    story,
    [check({ equation, ...rest })],
    "Yes, the function is a solution.",
  ),
});
const BOAT =
  "The boat always follows the slopes of the differential equation. Its path is exactly the given curve.";

export const questions92: Question[] = [
  item({
    n: 1,
    y: "y = e^x+1",
    equation: "y''-y' = 0",
    topic: "Both derivatives are the same",
    story: hill({
      title: "y = eˣ + 1",
      y: "e^x+1",
      dy: "e^x",
      x: [-2, 1.5],
      panel: {
        kind: "bars",
        rows: [
          ["y″", "e^x"],
          ["−y′", "-e^x"],
        ],
        total: ["y″ − y′", "e^x-e^x"],
        goal: 0,
      },
    }),
    derive: [
      ["First derivative", "$$y' = e^x$$"],
      ["Second derivative", "$$y'' = e^x$$"],
    ],
    left: "y''-y' = e^x-e^x = 0",
    right: "0",
  }),
  item({
    n: 2,
    y: "y = x^2+2x+C",
    equation: "y'-2x-2 = 0",
    topic: "C disappears in the derivative",
    story: hill({
      title: "y = x² + 2x + 1 (C = 1)",
      y: "x^2+2x+1",
      dy: "2x+2",
      x: [-3, 1.4],
      panel: {
        kind: "bars",
        rows: [
          ["y′", "2x+2"],
          ["−2x − 2", "-2x-2"],
        ],
        total: ["y′ − 2x − 2", "2x+2-2x-2"],
        goal: 0,
      },
    }),
    derive: [["First derivative", "$$y' = 2x+2$$\nThe number $C$ disappears."]],
    left: "y'-2x-2 = (2x+2)-2x-2 = 0",
    right: "0",
    letters: [["C", "any fixed number"]],
  }),
  item({
    n: 3,
    y: x`y = \cos x+C`,
    equation: x`y'+\sin x = 0`,
    topic: "A wave that may be lifted",
    story: hill({
      title: "y = cos x + 1 (C = 1)",
      y: x`\cos x+1`,
      dy: x`-\sin x`,
      x: [-1, 6.4],
      panel: {
        kind: "bars",
        rows: [
          ["y′", x`-\sin x`],
          ["sin x", x`\sin x`],
        ],
        total: ["y′ + sin x", x`-\sin x+\sin x`],
        goal: 0,
      },
    }),
    derive: [["First derivative", x`$$y' = -\sin x$$`]],
    left: x`y'+\sin x = -\sin x+\sin x = 0`,
    right: "0",
    letters: [["C", "any fixed number"]],
  }),
  item({
    n: 4,
    y: x`y = \sqrt{1+x^2}`,
    equation: x`y' = \frac{xy}{1+x^2}`,
    topic: "A root and its derivative",
    story: hill({
      title: "y = √(1 + x²)",
      y: x`\sqrt{1+x^2}`,
      dy: x`\frac{x}{\sqrt{1+x^2}}`,
      x: [-3, 3],
      panel: {
        kind: "bars",
        rows: [
          ["y′", x`\frac{x}{\sqrt{1+x^2}}`],
          ["xy/(1 + x²)", x`\frac{x\sqrt{1+x^2}}{1+x^2}`],
        ],
        same: "both sides are equal",
      },
    }),
    derive: [
      [
        "First derivative (chain rule)",
        x`$$y' = \frac{2x}{2\sqrt{1+x^2}} = \frac{x}{\sqrt{1+x^2}}$$`,
      ],
    ],
    left: x`y' = \frac{x}{\sqrt{1+x^2}}`,
    right: x`\frac{xy}{1+x^2} = \frac{x\sqrt{1+x^2}}{1+x^2} = \frac{x}{\sqrt{1+x^2}}`,
    used: [
      [
        x`\frac{d}{dx}\sqrt u = \frac{u'}{2\sqrt u}`,
        "Derivative of the inside over two times the root.",
      ],
    ],
  }),
  item({
    n: 5,
    y: "y = Ax",
    equation: x`xy' = y\quad(x\ne 0)`,
    topic: "A straight line through the origin",
    story: hill({
      title: "y = 2x (A = 2)",
      y: "2x",
      dy: "2",
      x: [0.2, 4],
      panel: {
        kind: "bars",
        rows: [
          ["x · y′", x`x\cdot 2`],
          ["y", "2x"],
        ],
        same: "both sides are equal",
      },
    }),
    derive: [["First derivative", "$$y' = A$$"]],
    left: x`xy' = x\cdot A`,
    right: "y = Ax",
    letters: [["A", "a fixed number: the slope of the line"]],
  }),
  item({
    n: 6,
    y: x`y = x\sin x`,
    equation: x`xy' = y+x\sqrt{x^2-y^2}`,
    topic: "A product and a root",
    story: hill({
      title: "y = x sin x",
      y: x`x\sin x`,
      dy: x`\sin x+x\cos x`,
      x: [0.05, 1.5],
      panel: {
        kind: "bars",
        rows: [
          ["x · y′", x`x\sin x+x^2\cos x`],
          ["y + x√(x² − y²)", x`x\sin x+x\sqrt{x^2-x^2\sin^2x}`],
        ],
        same: "both sides are equal",
      },
    }),
    derive: [["First derivative (product rule)", x`$$y' = \sin x+x\cos x$$`]],
    left: x`xy' = x\sin x+x^2\cos x`,
    right: x`y+x\sqrt{x^2-x^2\sin^2x} = x\sin x+x\cdot x\cos x`,
    used: [
      ["(uv)' = u'v+uv'", "Product rule."],
      [x`1-\sin^2x = \cos^2x`, "Sine square plus cosine square is 1."],
    ],
    extra: [
      [
        "The root step by step",
        x`$$x^2-x^2\sin^2x = x^2(1-\sin^2x)$$
$$\sqrt{x^2\cos^2x} = x\cos x$$
This is right for all places where $x\cos x\ge 0$, as in the picture.`,
      ],
    ],
  }),
  item({
    n: 7,
    y: x`xy = \log y+C`,
    equation: x`y' = \frac{y^2}{1-xy}\quad(xy\ne 1)`,
    topic: "y is not alone",
    story: sail({
      title: "xy = log y + C",
      flow: ["1-xy", "y^2"],
      start: [0, 1],
      view: [-3, 1.2, 0, 3],
      equation: x`xy = \log y+C`,
      constant: x`xy-\log y`,
      others: [
        [0, 0.4],
        [0, 1.8],
      ],
      note: BOAT,
    }),
    derive: [
      ["Derivative of both sides", x`$$y+xy' = \frac{y'}{y}$$`],
      ["Multiply with y", x`$$y^2+xyy' = y'$$`],
    ],
    left: x`y'(1-xy) = y^2`,
    right: x`y' = \frac{y^2}{1-xy}`,
    used: [
      ["(xy)' = y+xy'", "Product rule. Each y brings the factor y′."],
      [x`(\log y)' = \frac{y'}{y}`, "Chain rule."],
    ],
    letters: [["C", "any fixed number"]],
  }),
  item({
    n: 8,
    y: x`y-\cos y = x`,
    equation: x`(y\sin y+\cos y+x)y' = y`,
    topic: "Replace x by the function of y",
    story: sail({
      title: "y − cos y = x",
      flow: [x`y\sin y+\cos y+x`, "y"],
      start: [0.4596976941, 1],
      view: [-1, 4, 0, 3.4],
      equation: x`y-\cos y = x`,
      others: [
        [0, 2.2],
        [2, 1],
      ],
      cards: [
        ["y − cos y", x`y-\cos y`],
        ["x", "x"],
      ],
      same: [0, 1],
      note: BOAT,
    }),
    derive: [
      [
        "Derivative of both sides",
        x`$$y'+\sin y\cdot y' = 1$$
$$y' = \frac{1}{1+\sin y}$$`,
      ],
      ["Put in x = y − cos y", x`$$y\sin y+\cos y+x = y\sin y+y$$`],
    ],
    left: x`(y\sin y+y)y' = y(1+\sin y)\cdot\frac{1}{1+\sin y} = y`,
    right: "y",
    used: [[x`(\cos y)' = -\sin y\cdot y'`, "Chain rule."]],
  }),
  item({
    n: 9,
    y: x`x+y = \tan^{-1}y`,
    equation: "y^2y'+y^2+1 = 0",
    topic: "An inverse tangent",
    story: sail({
      title: "x + y = tan⁻¹ y",
      flow: ["y^2", "-(y^2+1)"],
      start: [-0.2146018366, 1],
      view: [-3, 3, -3, 3],
      equation: x`x+y = \tan^{-1}y`,
      others: [
        [-2, 1],
        [1.6, 1],
      ],
      cards: [
        ["x + y", "x+y"],
        ["tan⁻¹ y", x`\tan^{-1}y`],
      ],
      same: [0, 1],
      note: BOAT,
    }),
    derive: [
      ["Derivative of both sides", x`$$1+y' = \frac{y'}{1+y^2}$$`],
      ["Multiply with 1 + y²", "$$(1+y^2)+(1+y^2)y' = y'$$"],
    ],
    left: "1+y^2+y^2y' = 0",
    right: "0",
    used: [[x`(\tan^{-1}y)' = \frac{y'}{1+y^2}`, "Chain rule."]],
    extra: [
      [
        "What was subtracted?",
        "$y'$ stands on both sides. Take it away. Then only $y^2y'$ is left from $(1+y^2)y'$.",
      ],
    ],
  }),
  item({
    n: 10,
    y: x`y = \sqrt{a^2-x^2},\quad x\in(-a,a)`,
    equation: x`x+y\frac{dy}{dx} = 0\quad(y\ne 0)`,
    topic: "Half a circle",
    story: sail({
      title: "Half a circle with a = 3",
      flow: ["y", "-x"],
      start: [0, 3],
      view: [-4, 4, 0, 4],
      equation: x`y = \sqrt{a^2-x^2}`,
      rest: { a: 3 },
      others: [
        [0, 2],
        [0, 3.7],
      ],
      cards: [
        ["y · dy/dx", "ym"],
        ["−x", "-x"],
      ],
      same: [0, 1],
      note: BOAT,
    }),
    derive: [
      [
        "First derivative (chain rule)",
        x`$$\frac{dy}{dx} = \frac{-2x}{2\sqrt{a^2-x^2}} = -\frac xy$$`,
      ],
    ],
    left: x`x+y\cdot\left(-\frac xy\right) = x-x = 0`,
    right: "0",
    letters: [["a", "radius of the circle"]],
  }),
  {
    n: 11,
    ask: "The number of arbitrary constants in the general solution of a differential equation of fourth order are:",
    options: ["(A) 0", "(B) 2", "(C) 3", "(D) 4"],
    topic: "Four floors down",
    ...withStory(
      constants({ title: "General solution, order 4", order: 4, kid: 3 }),
      [
        own(
          "Count the integrations",
          "Every integration brings one constant.",
          [
            [
              x`\text{order } n\ \Rightarrow\ n\text{ constants}`,
              "This is true for the general solution.",
            ],
          ],
          [["C_1,\\ C_2,\\ \\dots", "constants from the integrations"]],
          [
            ["From the fourth derivative to y", "We must integrate $4$ times."],
            [
              "Count",
              "Each time one constant comes. So there are $4$: answer **(D)**.",
            ],
          ],
          [
            [
              "Start on the top floor",
              "An equation of order $4$ has the fourth derivative.",
            ],
            [
              "One floor down",
              "To get from the fourth to the third derivative, integrate once. A constant $C_1$ comes.",
            ],
            [
              "Go on",
              "Down to $y$ we integrate $4$ times. In the picture: $4$ floors.",
            ],
            [
              "Count",
              "So the general solution has $4$ constants. Answer **(D)**.",
            ],
          ],
        ),
      ],
      "(D) $4$",
    ),
  },
  {
    n: 12,
    ask: "The number of arbitrary constants in the particular solution of a differential equation of third order are:",
    options: ["(A) 3", "(B) 2", "(C) 1", "(D) 0"],
    topic: "All constants get a number",
    ...withStory(
      constants({
        title: "Particular solution, order 3",
        order: 3,
        fix: true,
        kid: 4,
      }),
      [
        own(
          "General or particular?",
          "A particular solution is one single curve.",
          [
            [
              x`\text{particular solution}: 0\text{ constants}`,
              "All constants have a number.",
            ],
          ],
          [["C_1,\\ C_2,\\ C_3", "constants of the general solution"]],
          [
            ["General solution", "Order $3$: there are $3$ free constants."],
            [
              "Particular solution",
              "Conditions give every constant a number. $0$ free constants are left: answer **(D)**.",
            ],
          ],
          [
            [
              "General solution",
              "An equation of order $3$ has a general solution with $3$ constants.",
            ],
            [
              "What is a particular solution?",
              "It is one single curve, for example the one through a given point.",
            ],
            [
              "Use the conditions",
              "Each condition gives one constant a number.",
            ],
            ["Count", "At the end no constant is free: $0$. Answer **(D)**."],
          ],
        ),
      ],
      "(D) $0$",
    ),
  },
];
