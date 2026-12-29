import type { Question } from "../shared/exercises";
import { hill, type HillSpec } from "../shared/hill";
import { D2, DY, free, secondWay, spread, type Rule } from "./ways";

const x = String.raw;
const [Y1, Y2] = [x`\frac{dy}{dx}`, x`\frac{d^2y}{dx^2}`];
/** Second derivative with height, slope and bend as bars. */
const twice = (
  n: number,
  topic: string,
  info: Parameters<typeof secondWay>[0],
  range: [number, number],
  more: Partial<HillSpec> = {},
): Question => {
  const story = hill({
    title: topic,
    y: info.y,
    dy: info.first,
    ddy: info.second,
    x: range,
    panel: {
      kind: "bars",
      rows: [
        ["height y", info.y],
        ["slope y′", info.first],
        ["bend y″", info.second],
      ],
    },
    ...more,
  });
  return {
    n,
    ask: `Find the second order derivative of the function.\n$$${info.y}$$`,
    topic,
    story,
    ways: spread(story, [secondWay(info)]),
    answer: `$${Y2} = ${info.second}$`,
  };
};
interface Proof {
  n: number;
  ask: string;
  topic: string;
  spec: Omit<HillSpec, "title"> & { title?: string };
  way: Parameters<typeof free>;
  answer: string;
}
const proof = ({ n, ask, topic, spec, way, answer }: Proof): Question => {
  const story = hill({ title: topic, ...spec });
  return { n, ask, topic, story, ways: spread(story, [free(...way)]), answer };
};
const used = (...list: Rule[]) => list;

export const questions57: Question[] = [
  twice(
    1,
    "A bowl: the bend is always the same",
    {
      y: "x^2+3x+2",
      first: "2x+3",
      second: "2",
      how: [
        "Power rule, part by part.",
        "The derivative of $2x$ is 2, and 3 disappears.",
      ],
      used: used("power"),
    },
    [-4.4, 1.4],
  ),
  twice(
    2,
    "A very flat and then very steep road",
    {
      y: "x^{20}",
      first: "20x^{19}",
      second: "380x^{18}",
      how: [
        "Power rule: the power 20 comes to the front.",
        x`Power rule again: $20\times 19 = 380$.`,
      ],
      used: used("power"),
    },
    [-1.03, 1.03],
    { first: 0.9 },
  ),
  twice(
    3,
    "Waves that get higher",
    {
      y: x`x\cos x`,
      first: x`\cos x-x\sin x`,
      second: x`-x\cos x-2\sin x`,
      how: [
        x`Product rule with $u = x$ and $v = \cos x$.`,
        x`$\cos x$ gives $-\sin x$. The product $x\sin x$ gives $\sin x+x\cos x$.`,
      ],
      used: used("product", "sin", "cos"),
    },
    [-4.6, 6.4],
  ),
  twice(
    4,
    "A road that gets flatter",
    {
      y: x`\log x`,
      first: x`\frac1x`,
      second: x`-\frac{1}{x^2}`,
      how: ["", x`Write $\frac1x = x^{-1}$. The power rule gives $-x^{-2}$.`],
      used: used("log", "power"),
    },
    [0.25, 5],
  ),
  twice(
    5,
    "A power times a logarithm",
    {
      y: x`x^3\log x`,
      first: x`x^2(1+3\log x)`,
      second: x`x(5+6\log x)`,
      how: [
        x`Product rule: $3x^2\log x+x^3\cdot\frac1x = 3x^2\log x+x^2$.`,
        x`Product rule again: $6x\log x+3x^2\cdot\frac1x+2x = 6x\log x+5x$.`,
      ],
      used: used("product", "log", "power"),
    },
    [0.08, 1.35],
  ),
  twice(
    6,
    "Fast waves that grow",
    {
      y: x`e^x\sin 5x`,
      first: x`e^x(\sin 5x+5\cos 5x)`,
      second: x`2e^x(5\cos 5x-12\sin 5x)`,
      how: [
        "Product rule. The inside $5x$ gives the factor 5.",
        x`Product rule again:
$$e^x(\sin 5x+5\cos 5x+5\cos 5x-25\sin 5x)$$`,
      ],
      used: used("product", "exp", "chain", "sin", "cos"),
    },
    [-1.6, 1.4],
  ),
  twice(
    7,
    "Waves that grow very fast",
    {
      y: x`e^{6x}\cos 3x`,
      first: x`3e^{6x}(2\cos 3x-\sin 3x)`,
      second: x`9e^{6x}(3\cos 3x-4\sin 3x)`,
      how: [
        x`Product rule: $6e^{6x}\cos 3x-3e^{6x}\sin 3x$.`,
        x`Product rule again:
$$18e^{6x}(2\cos 3x-\sin 3x)+3e^{6x}(-6\sin 3x-3\cos 3x)$$`,
      ],
      used: used("product", "exp", "chain", "sin", "cos"),
    },
    [-0.9, 0.5],
  ),
  twice(
    8,
    "Steepest in the middle",
    {
      y: x`\tan^{-1}x`,
      first: x`\frac{1}{1+x^2}`,
      second: x`\frac{-2x}{(1+x^2)^2}`,
      how: ["", x`Write $(1+x^2)^{-1}$. Chain rule: $-(1+x^2)^{-2}\cdot 2x$.`],
      used: used("atan", "chain", "power"),
    },
    [-4, 4],
  ),
  twice(
    9,
    "A logarithm inside a logarithm",
    {
      y: x`\log(\log x)`,
      first: x`\frac{1}{x\log x}`,
      second: x`-\frac{1+\log x}{(x\log x)^2}`,
      how: [
        x`Chain rule: $\frac{1}{\log x}\cdot\frac1x$.`,
        x`Write $(x\log x)^{-1}$. Chain rule: $-(x\log x)^{-2}$ times the derivative of $x\log x$, which is $\log x+1$.`,
      ],
      used: used("chain", "log", "product"),
    },
    [1.25, 7],
  ),
  twice(
    10,
    "A logarithm inside a sine",
    {
      y: x`\sin(\log x)`,
      first: x`\frac{\cos(\log x)}{x}`,
      second: x`-\frac{\sin(\log x)+\cos(\log x)}{x^2}`,
      how: [
        x`Chain rule: $\cos(\log x)\cdot\frac1x$.`,
        x`Quotient rule:
$$\frac{-\sin(\log x)\cdot\frac1x\cdot x-\cos(\log x)\cdot 1}{x^2}$$`,
      ],
      used: used("chain", "sin", "log", "quotient"),
    },
    [0.35, 9],
  ),
  proof({
    n: 11,
    ask: x`If $y = 5\cos x-3\sin x$, prove that $\dfrac{d^2y}{dx^2}+y = 0$.`,
    topic: "Bend and height are opposite",
    spec: {
      y: x`5\cos x-3\sin x`,
      dy: x`-5\sin x-3\cos x`,
      ddy: x`-5\cos x+3\sin x`,
      x: [-3.4, 4.4],
      panel: {
        kind: "bars",
        rows: [
          ["y″", x`-5\cos x+3\sin x`],
          ["y", x`5\cos x-3\sin x`],
        ],
        total: ["y″ + y", "0"],
        goal: 0,
      },
    },
    way: [
      "Derivative two times",
      "Find y″ and compare it with y.",
      ["second", "sin", "cos"],
      [DY, D2],
      [
        ["First derivative", x`$$${Y1} = -5\sin x-3\cos x$$`],
        ["Second derivative", x`$$${Y2} = -5\cos x+3\sin x = -y$$`],
        [
          "Result",
          x`$$${Y2}+y = -y+y = 0$$
(Proved)`,
        ],
      ],
      ["Given", x`$$y = 5\cos x-3\sin x$$`],
      [
        "First derivative",
        x`$\cos x$ becomes $-\sin x$, and $\sin x$ becomes $\cos x$.
$$${Y1} = -5\sin x-3\cos x$$`,
      ],
      ["Second derivative", x`$$${Y2} = -5\cos x+3\sin x$$`],
      [
        "Compare with y",
        x`Take out a minus sign:
$$${Y2} = -(5\cos x-3\sin x) = -y$$`,
      ],
      [
        "Add y",
        x`$$${Y2}+y = 0$$
(Proved)`,
      ],
    ],
    answer: x`$\dfrac{d^2y}{dx^2} = -y$, so the sum is $0$.`,
  }),
  proof({
    n: 12,
    ask: x`If $y = \cos^{-1}x$, find $\dfrac{d^2y}{dx^2}$ in terms of $y$ alone.`,
    topic: "Write the bend with y only",
    spec: {
      y: x`\cos^{-1}x`,
      dy: x`-\frac{1}{\sqrt{1-x^2}}`,
      ddy: x`-\frac{x}{(1-x^2)\sqrt{1-x^2}}`,
      x: [-0.9, 0.9],
      panel: {
        kind: "bars",
        rows: [
          ["y″ with x", x`-\frac{x}{(1-x^2)\sqrt{1-x^2}}`],
          ["y″ with y", x`-\cot(\cos^{-1}x)\csc^2(\cos^{-1}x)`],
        ],
        same: "always equal",
      },
    },
    way: [
      "Use x = cos y",
      "Turn the equation around. Then every formula contains only y.",
      ["second", "cos", "implicit", "chain"],
      [DY, D2, [x`\text{cosec}\,y`, x`$\frac{1}{\sin y}$`]],
      [
        [
          "Turn around",
          x`$$x = \cos y$$
$$1 = -\sin y\cdot${Y1}\ \Rightarrow\ ${Y1} = -\text{cosec}\,y$$`,
        ],
        [
          "Second derivative",
          x`$$${Y2} = \text{cosec}\,y\cot y\cdot${Y1} = -\cot y\,\text{cosec}^2y$$`,
        ],
      ],
      [
        "Turn the equation around",
        x`$y = \cos^{-1}x$ means the same as
$$x = \cos y$$`,
      ],
      [
        "Derivative of both sides",
        x`$$1 = -\sin y\cdot${Y1}$$
$$${Y1} = -\frac{1}{\sin y} = -\text{cosec}\,y$$`,
      ],
      [
        "Second derivative",
        x`The derivative of $-\text{cosec}\,y$ is $\text{cosec}\,y\cot y$. The chain rule gives the factor $${Y1}$.
$$${Y2} = \text{cosec}\,y\cot y\cdot${Y1}$$`,
      ],
      [
        "Put in dy/dx",
        x`$$${Y2} = \text{cosec}\,y\cot y\cdot(-\text{cosec}\,y)$$
$$= -\cot y\,\text{cosec}^2y$$`,
      ],
    ],
    answer: x`$\dfrac{d^2y}{dx^2} = -\cot y\,\text{cosec}^2y$`,
  }),
  proof({
    n: 13,
    ask: x`If $y = 3\cos(\log x)+4\sin(\log x)$, show that $x^2y_2+xy_1+y = 0$.`,
    topic: "Three bars that always give 0",
    spec: {
      title: "3 cos(log x) + 4 sin(log x)",
      y: x`3\cos(\log x)+4\sin(\log x)`,
      dy: x`\frac{-3\sin(\log x)+4\cos(\log x)}{x}`,
      ddy: x`\frac{-7\cos(\log x)-\sin(\log x)}{x^2}`,
      x: [0.4, 9],
      panel: {
        kind: "bars",
        rows: [
          ["x² · y₂", x`-7\cos(\log x)-\sin(\log x)`],
          ["x · y₁", x`-3\sin(\log x)+4\cos(\log x)`],
          ["y", x`3\cos(\log x)+4\sin(\log x)`],
        ],
        total: ["sum", "0"],
        goal: 0,
      },
    },
    way: [
      "Multiply with x first",
      "Without fractions the second derivative is easy.",
      ["second", "chain", "product", "log"],
      [["y_1,\\ y_2", "short names for the first and the second derivative"]],
      [
        ["First derivative", x`$$xy_1 = -3\sin(\log x)+4\cos(\log x)$$`],
        [
          "Derivative again",
          x`$$xy_2+y_1 = \frac{-3\cos(\log x)-4\sin(\log x)}{x} = \frac{-y}{x}$$`,
        ],
        [
          "Multiply with x",
          x`$$x^2y_2+xy_1 = -y$$
$$x^2y_2+xy_1+y = 0$$
(Shown)`,
        ],
      ],
      [
        "First derivative",
        x`The inside $\log x$ gives the factor $\frac1x$.
$$y_1 = -3\sin(\log x)\cdot\frac1x+4\cos(\log x)\cdot\frac1x$$`,
      ],
      ["Multiply with x", x`$$xy_1 = -3\sin(\log x)+4\cos(\log x)$$`],
      [
        "Derivative of the left side",
        x`Product rule:
$$xy_2+y_1$$`,
      ],
      [
        "Derivative of the right side",
        x`$$-3\cos(\log x)\cdot\frac1x-4\sin(\log x)\cdot\frac1x = -\frac yx$$`,
      ],
      [
        "Multiply with x and bring y to the left",
        x`$$x^2y_2+xy_1 = -y$$
$$x^2y_2+xy_1+y = 0$$
(Shown)`,
      ],
    ],
    answer: "$x^2y_2+xy_1+y = 0$",
  }),
  proof({
    n: 14,
    ask: x`If $y = Ae^{mx}+Be^{nx}$, show that $\dfrac{d^2y}{dx^2}-(m+n)\dfrac{dy}{dx}+mny = 0$.`,
    topic: "Two exponential functions",
    spec: {
      title: "y = Aeᵐˣ + Beⁿˣ for A = 1, B = 2, m = 1.5, n = −1",
      y: "Ae^{mx}+Be^{nx}",
      dy: "Ame^{mx}+Bne^{nx}",
      ddy: "Am^2e^{mx}+Bn^2e^{nx}",
      x: [-1.8, 2.2],
      rest: { A: 1, B: 2, m: 1.5, n: -1 },
      panel: {
        kind: "bars",
        rows: [
          ["y″", "Am^2e^{mx}+Bn^2e^{nx}"],
          ["−(m + n) y′", "-(m+n)(Ame^{mx}+Bne^{nx})"],
          ["m n y", "mn(Ae^{mx}+Be^{nx})"],
        ],
        total: ["sum", "0"],
        goal: 0,
      },
    },
    way: [
      "Put both derivatives in",
      "Find y′ and y″. Then all parts cancel.",
      ["second", "exp", "chain"],
      [["A,\\ B,\\ m,\\ n", "fixed numbers"], DY, D2],
      [
        [
          "Derivatives",
          x`$$${Y1} = Ame^{mx}+Bne^{nx}$$
$$${Y2} = Am^2e^{mx}+Bn^2e^{nx}$$`,
        ],
        [
          "Put them in",
          x`$$Am^2e^{mx}+Bn^2e^{nx}$$
$$-(m+n)(Ame^{mx}+Bne^{nx})$$
$$+mn(Ae^{mx}+Be^{nx}) = 0$$
(Shown)`,
        ],
      ],
      [
        "First derivative",
        x`The inside $mx$ gives the factor $m$.
$$${Y1} = Ame^{mx}+Bne^{nx}$$`,
      ],
      ["Second derivative", x`$$${Y2} = Am^2e^{mx}+Bn^2e^{nx}$$`],
      [
        "Collect the parts with e^(mx)",
        x`$$Ae^{mx}\left[m^2-(m+n)m+mn\right]$$
$$= Ae^{mx}\left[m^2-m^2-mn+mn\right] = 0$$`,
      ],
      [
        "Collect the parts with e^(nx)",
        x`$$Be^{nx}\left[n^2-(m+n)n+mn\right]$$
$$= Be^{nx}\left[n^2-mn-n^2+mn\right] = 0$$`,
      ],
      ["Add", "Both groups are 0. So the whole left side is 0. (Shown)"],
    ],
    answer: "All parts cancel: the left side is $0$.",
  }),
  proof({
    n: 15,
    ask: x`If $y = 500e^{7x}+600e^{-7x}$, show that $\dfrac{d^2y}{dx^2} = 49y$.`,
    topic: "The bend is 49 times the height",
    spec: {
      title: "500e⁷ˣ + 600e⁻⁷ˣ",
      y: "500e^{7x}+600e^{-7x}",
      dy: "3500e^{7x}-4200e^{-7x}",
      ddy: "24500e^{7x}+29400e^{-7x}",
      x: [-0.22, 0.25],
      panel: {
        kind: "bars",
        rows: [
          ["y″", "24500e^{7x}+29400e^{-7x}"],
          ["49 · y", "49(500e^{7x}+600e^{-7x})"],
        ],
        same: "always equal",
      },
    },
    way: [
      "Derivative two times",
      "Each derivative brings a factor 7 or −7.",
      ["second", "exp", "chain"],
      [DY, D2],
      [
        ["First derivative", x`$$${Y1} = 3500e^{7x}-4200e^{-7x}$$`],
        [
          "Second derivative",
          x`$$${Y2} = 24500e^{7x}+29400e^{-7x}$$
$$= 49(500e^{7x}+600e^{-7x}) = 49y$$
(Shown)`,
        ],
      ],
      [
        "First derivative",
        x`The inside $7x$ gives 7, the inside $-7x$ gives $-7$.
$$7\times 500 = 3500,\quad -7\times 600 = -4200$$
$$${Y1} = 3500e^{7x}-4200e^{-7x}$$`,
      ],
      [
        "Second derivative",
        x`$$7\times 3500 = 24500,\quad -7\times(-4200) = 29400$$
$$${Y2} = 24500e^{7x}+29400e^{-7x}$$`,
      ],
      [
        "Take out 49",
        x`$$24500 = 49\times 500,\quad 29400 = 49\times 600$$
$$${Y2} = 49(500e^{7x}+600e^{-7x})$$`,
      ],
      ["Compare", "In the bracket stands $y$. So $y'' = 49y$. (Shown)"],
    ],
    answer: x`$\dfrac{d^2y}{dx^2} = 49y$`,
  }),
  proof({
    n: 16,
    ask: x`If $e^y(x+1) = 1$, show that $\dfrac{d^2y}{dx^2} = \left(\dfrac{dy}{dx}\right)^2$.`,
    topic: "The bend is the square of the slope",
    spec: {
      title: "eʸ(x + 1) = 1, so y = −log(x + 1)",
      y: x`-\log(x+1)`,
      dy: x`-\frac{1}{x+1}`,
      ddy: x`\frac{1}{(x+1)^2}`,
      x: [-0.75, 3],
      panel: {
        kind: "bars",
        rows: [
          ["y″", x`\frac{1}{(x+1)^2}`],
          ["(y′)²", x`\left(-\frac{1}{x+1}\right)^2`],
        ],
        same: "always equal",
      },
    },
    way: [
      "Solve for y first",
      "The logarithm makes y free.",
      [
        "second",
        "log",
        "chain",
        [x`\log e^y = y`, "Logarithm and exponential function cancel."],
      ],
      [DY, D2],
      [
        [
          "Solve for y",
          x`$$e^y = \frac{1}{x+1}\ \Rightarrow\ y = -\log(x+1)$$`,
        ],
        [
          "Derivatives",
          x`$$${Y1} = -\frac{1}{x+1}$$
$$${Y2} = \frac{1}{(x+1)^2}$$`,
        ],
        [
          "Compare",
          x`$$\left(-\frac{1}{x+1}\right)^2 = \frac{1}{(x+1)^2}$$
(Shown)`,
        ],
      ],
      [
        "Solve for y",
        x`$$e^y = \frac{1}{x+1}$$
Take the logarithm:
$$y = \log 1-\log(x+1) = -\log(x+1)$$`,
      ],
      ["First derivative", x`$$${Y1} = -\frac{1}{x+1}$$`],
      [
        "Second derivative",
        x`Write $-(x+1)^{-1}$. The power rule gives
$$${Y2} = (x+1)^{-2} = \frac{1}{(x+1)^2}$$`,
      ],
      [
        "Square of the slope",
        x`Minus times minus is plus.
$$\left(-\frac{1}{x+1}\right)^2 = \frac{1}{(x+1)^2}$$`,
      ],
      ["Compare", "Both are equal. (Shown)"],
    ],
    answer: x`Both sides are $\dfrac{1}{(x+1)^2}$.`,
  }),
  proof({
    n: 17,
    ask: x`If $y = (\tan^{-1}x)^2$, show that $(x^2+1)^2y_2+2x(x^2+1)y_1 = 2$.`,
    topic: "Two bars that always give 2",
    spec: {
      title: "(tan⁻¹ x)²",
      y: x`(\tan^{-1}x)^2`,
      dy: x`\frac{2\tan^{-1}x}{1+x^2}`,
      ddy: x`\frac{2-4x\tan^{-1}x}{(1+x^2)^2}`,
      x: [-3, 3],
      panel: {
        kind: "bars",
        rows: [
          ["(x² + 1)² · y₂", x`2-4x\tan^{-1}x`],
          ["2x(x² + 1) · y₁", x`4x\tan^{-1}x`],
        ],
        total: ["sum", "2"],
        goal: 2,
      },
    },
    way: [
      "Multiply with x² + 1 first",
      "Without fractions the second derivative is easy.",
      ["second", "atan", "chain", "product"],
      [["y_1,\\ y_2", "short names for the first and the second derivative"]],
      [
        ["First derivative", x`$$(x^2+1)y_1 = 2\tan^{-1}x$$`],
        ["Derivative again", x`$$(x^2+1)y_2+2xy_1 = \frac{2}{x^2+1}$$`],
        [
          "Multiply with x² + 1",
          x`$$(x^2+1)^2y_2+2x(x^2+1)y_1 = 2$$
(Shown)`,
        ],
      ],
      [
        "First derivative",
        x`Outside is the square, inside is $\tan^{-1}x$.
$$y_1 = 2\tan^{-1}x\cdot\frac{1}{x^2+1}$$`,
      ],
      ["Remove the fraction", x`$$(x^2+1)y_1 = 2\tan^{-1}x$$`],
      [
        "Derivative of the left side",
        x`Product rule:
$$(x^2+1)y_2+2xy_1$$`,
      ],
      ["Derivative of the right side", x`$$\frac{2}{x^2+1}$$`],
      [
        "Multiply with x² + 1",
        x`$$(x^2+1)^2y_2+2x(x^2+1)y_1 = 2$$
(Shown)`,
      ],
    ],
    answer: "The left side is always $2$.",
  }),
];
