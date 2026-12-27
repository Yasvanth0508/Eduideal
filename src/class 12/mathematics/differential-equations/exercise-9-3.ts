import { withModels, type Question } from "../shared/exercises";
import { balloonModel, levelModel } from "./3d-models/stories";
import { grow } from "./2d-frames/grow";
import { separate, trip, withStory, type Pair } from "./ways";

const x = String.raw;
const general = (tex: string) =>
  `Find the general solution of the differential equation:\n$$${tex}$$`;
const particular = (tex: string, start: string) =>
  `Find the particular solution of the differential equation that satisfies the given condition:\n$$${tex}$$\n$$${start}$$`;
const LOG: Pair = [
  x`\int\frac{f'}{f}\,dx = \log|f|+C`,
  "The top is the derivative of the bottom.",
];
const ADD: Pair = [
  x`\log a+\log b = \log(ab)`,
  "A sum of logarithms is the logarithm of a product.",
];

export const questions93: Question[] = withModels(
  [
    trip({
      n: 1,
      ask: general(x`\frac{dy}{dx} = \frac{1-\cos x}{1+\cos x}`),
      topic: "Half angles",
      flow: ["1", x`\frac{1-\cos x}{1+\cos x}`],
      start: [0, 0],
      view: [-2.6, 2.6, -3, 3],
      equation: x`y = 2\tan\frac x2-x+C`,
      constant: x`y-2\tan\frac x2+x`,
      others: [
        [0, 1.4],
        [0, -1.4],
      ],
      ways: [
        separate({
          before: [
            [
              "Use half angles",
              x`$$\frac{1-\cos x}{1+\cos x} = \frac{2\sin^2\frac x2}{2\cos^2\frac x2} = \tan^2\frac x2$$
$$\tan^2\frac x2 = \sec^2\frac x2-1$$`,
            ],
          ],
          how: "There is no y on the right side. Only multiply with $dx$.",
          sep: x`dy = \left(\sec^2\frac x2-1\right)dx`,
          left: [x`\int dy`, "y"],
          right: [
            x`\int\left(\sec^2\frac x2-1\right)dx`,
            x`2\tan\frac x2-x`,
            x`Inside is $\frac x2$. So divide by $\frac12$: this gives the factor $2$.`,
          ],
          sum: x`y = 2\tan\frac x2-x+C`,
          result: x`y = 2\tan\frac x2-x+C`,
          used: [
            [
              x`1-\cos x = 2\sin^2\frac x2,\quad 1+\cos x = 2\cos^2\frac x2`,
              "Half angle formulas.",
            ],
            "sec2",
          ],
        }),
      ],
    }),
    trip({
      n: 2,
      ask: general(x`\frac{dy}{dx} = \sqrt{4-y^2}\quad(-2<y<2)`),
      topic: "The slope depends only on y",
      flow: ["1", x`\sqrt{4-y^2}`],
      start: [0, 0],
      view: [-2, 2, -2, 2],
      equation: x`y = 2\sin(x+C)`,
      constant: x`\sin^{-1}\frac y2-x`,
      others: [
        [-1, 0],
        [1, 0],
      ],
      ways: [
        separate({
          how: "Divide by the root, and multiply with $dx$.",
          sep: x`\frac{dy}{\sqrt{4-y^2}} = dx`,
          left: [
            x`\int\frac{dy}{\sqrt{2^2-y^2}}`,
            x`\sin^{-1}\frac y2`,
            "This is a special integral with $a = 2$.",
          ],
          right: [x`\int dx`, "x"],
          sum: x`\sin^{-1}\frac y2 = x+C`,
          tidy: [["Make y free", x`$$\frac y2 = \sin(x+C)$$`]],
          result: x`y = 2\sin(x+C)`,
          used: ["asinA"],
        }),
      ],
    }),
    trip({
      n: 3,
      ask: general(x`\frac{dy}{dx}+y = 1\quad(y\ne 1)`),
      topic: "All paths come close to y = 1",
      flow: ["1", "1-y"],
      start: [0, -0.5],
      view: [-1.5, 4, -2, 4],
      equation: "y = 1+Ae^{-x}",
      letter: "A",
      rest: { A: -1.5 },
      others: [
        [0, 2.5],
        [0, 0.5],
        [0, 1.6],
      ],
      cards: [["1 − y", "1-y"]],
      note: "All boats come closer and closer to the line y = 1. The slope there is 0.",
      ways: [
        separate({
          how: "First take $y$ to the other side: $\\frac{dy}{dx} = 1-y$. Then divide by $1-y$.",
          sep: x`\frac{dy}{1-y} = dx`,
          left: [
            x`\int\frac{dy}{1-y}`,
            x`-\log|1-y|`,
            "The inside $1-y$ gives a minus.",
          ],
          right: [x`\int dx`, "x"],
          sum: x`-\log|1-y| = x+C`,
          tidy: [
            [
              "Remove the logarithm",
              x`$$\log|1-y| = -x-C$$
$$1-y = \pm e^{-C}\cdot e^{-x}$$`,
            ],
            [
              "A new name for the constant",
              x`$\pm e^{-C}$ is only a fixed number. Call $\mp e^{-C}$ simply $A$.
$$y-1 = Ae^{-x}$$`,
            ],
          ],
          result: "y = 1+Ae^{-x}",
          used: [
            "inv",
            [x`\log u = w\ \Rightarrow\ u = e^w`, "e removes log."],
          ],
          letters: [["A", "a new name for the constant"]],
        }),
      ],
    }),
    trip({
      n: 4,
      ask: general(x`\sec^2x\tan y\,dx+\sec^2y\tan x\,dy = 0`),
      topic: "Divide by both tangents",
      flow: [x`\sec^2y\tan x`, x`-\sec^2x\tan y`],
      start: [0.785398, 0.785398],
      view: [0, 1.57, 0, 1.57],
      equation: x`\tan x\tan y = C`,
      constant: x`\tan x\tan y`,
      others: [
        [0.45, 0.45],
        [1.1, 1.1],
      ],
      ways: [
        separate({
          how: x`Divide everything by $\tan x\tan y$. Then each part has only one letter.`,
          sep: x`\frac{\sec^2y}{\tan y}\,dy = -\frac{\sec^2x}{\tan x}\,dx`,
          left: [
            x`\int\frac{\sec^2y}{\tan y}\,dy`,
            x`\log|\tan y|`,
            x`$\sec^2y$ is the derivative of $\tan y$.`,
          ],
          right: [x`-\int\frac{\sec^2x}{\tan x}\,dx`, x`-\log|\tan x|`],
          sum: x`\log|\tan y| = -\log|\tan x|+\log|C|`,
          tidy: [
            [
              "Put the logarithms together",
              x`We may write the constant as $\log|C|$. This is easier here.
$$\log|\tan x\tan y| = \log|C|$$`,
            ],
          ],
          result: x`\tan x\tan y = C`,
          used: [LOG, ADD],
        }),
      ],
    }),
    trip({
      n: 5,
      ask: general("(e^x+e^{-x})\\,dy-(e^x-e^{-x})\\,dx = 0"),
      topic: "The top is the derivative of the bottom",
      flow: ["e^x+e^{-x}", "e^x-e^{-x}"],
      start: [0, 0.6931471806],
      view: [-3, 3, -1, 4],
      equation: x`y = \log(e^x+e^{-x})+C`,
      constant: x`y-\log(e^x+e^{-x})`,
      others: [
        [0, 1.8],
        [0, -0.4],
      ],
      ways: [
        separate({
          how: "Take the part with $dx$ to the other side. Then divide by $e^x+e^{-x}$.",
          sep: x`dy = \frac{e^x-e^{-x}}{e^x+e^{-x}}\,dx`,
          left: [x`\int dy`, "y"],
          right: [
            x`\int\frac{e^x-e^{-x}}{e^x+e^{-x}}\,dx`,
            x`\log(e^x+e^{-x})`,
            "The derivative of $e^x+e^{-x}$ is $e^x-e^{-x}$. This is exactly the top.",
          ],
          sum: x`y = \log(e^x+e^{-x})+C`,
          result: x`y = \log(e^x+e^{-x})+C`,
          used: [LOG],
        }),
      ],
    }),
    trip({
      n: 6,
      ask: general(x`\frac{dy}{dx} = (1+x^2)(1+y^2)`),
      topic: "A product of two brackets",
      flow: ["1", "(1+x^2)(1+y^2)"],
      start: [0, 0],
      view: [-1.5, 1.5, -3, 3],
      equation: x`\tan^{-1}y = x+\frac{x^3}{3}+C`,
      constant: x`\tan^{-1}y-x-\frac{x^3}{3}`,
      others: [
        [-0.6, 0],
        [0.6, 0],
      ],
      ways: [
        separate({
          how: "Divide by $1+y^2$, and multiply with $dx$.",
          sep: x`\frac{dy}{1+y^2} = (1+x^2)\,dx`,
          left: [x`\int\frac{dy}{1+y^2}`, x`\tan^{-1}y`],
          right: [x`\int(1+x^2)\,dx`, x`x+\frac{x^3}{3}`],
          sum: x`\tan^{-1}y = x+\frac{x^3}{3}+C`,
          result: x`\tan^{-1}y = x+\frac{x^3}{3}+C`,
          used: ["atan", "power"],
        }),
      ],
    }),
    trip({
      n: 7,
      ask: general(x`y\log y\,dx-x\,dy = 0`),
      topic: "A logarithm of a logarithm",
      flow: ["x", x`y\log y`],
      start: [1, 2],
      view: [0.05, 3, 0, 5],
      equation: "y = e^{Cx}",
      constant: x`\frac{\log y}{x}`,
      others: [
        [1, 1.4],
        [1, 0.6],
        [1, 3.4],
      ],
      ways: [
        separate({
          how: x`Take $x\,dy$ to the other side. Then divide by $x$ and by $y\log y$.`,
          sep: x`\frac{dy}{y\log y} = \frac{dx}{x}`,
          left: [
            x`\int\frac{dy}{y\log y}`,
            x`\log|\log y|`,
            x`Put $t = \log y$. Then $dt = \frac{dy}{y}$, and $\int\frac{dt}{t} = \log|t|$.`,
          ],
          right: [x`\int\frac{dx}{x}`, x`\log|x|`],
          sum: x`\log|\log y| = \log|x|+\log|C|`,
          tidy: [
            [
              "Remove the logarithms",
              x`$$\log|\log y| = \log|Cx|$$
$$\log y = Cx$$`,
            ],
          ],
          result: "y = e^{Cx}",
          used: ["swap", "inv", ADD],
        }),
      ],
    }),
    trip({
      n: 8,
      ask: general(x`x^5\frac{dy}{dx} = -y^5`),
      topic: "Powers with a minus",
      flow: ["x^5", "-y^5"],
      start: [1, 1],
      view: [0.2, 3, 0.2, 3],
      equation: "x^{-4}+y^{-4} = C",
      constant: "x^{-4}+y^{-4}",
      others: [
        [0.7, 0.7],
        [1.5, 1.5],
      ],
      ways: [
        separate({
          how: "Divide by $x^5$ and by $y^5$.",
          sep: x`\frac{dy}{y^5} = -\frac{dx}{x^5}`,
          left: [
            x`\int y^{-5}\,dy`,
            x`\frac{y^{-4}}{-4}`,
            "Power rule: $-5+1 = -4$.",
          ],
          right: [x`-\int x^{-5}\,dx`, x`\frac{x^{-4}}{4}`],
          sum: x`-\frac{y^{-4}}{4} = \frac{x^{-4}}{4}+C_1`,
          tidy: [
            [
              "Multiply with −4",
              x`$$y^{-4} = -x^{-4}-4C_1$$
$-4C_1$ is only a fixed number. Call it $C$.`,
            ],
          ],
          result: "x^{-4}+y^{-4} = C",
          used: ["power"],
          letters: [["C_1", "the first constant"]],
        }),
      ],
    }),
    trip({
      n: 9,
      ask: general(x`\frac{dy}{dx} = \sin^{-1}x`),
      topic: "Integrate an inverse sine",
      flow: ["1", x`\sin^{-1}x`],
      start: [0, 1],
      view: [-1, 1, 0, 2.6],
      equation: x`y = x\sin^{-1}x+\sqrt{1-x^2}+C`,
      constant: x`y-x\sin^{-1}x-\sqrt{1-x^2}`,
      others: [
        [0, 0.4],
        [0, 1.6],
      ],
      ways: [
        separate({
          how: "There is no y on the right side. Only multiply with $dx$.",
          sep: x`dy = \sin^{-1}x\,dx`,
          left: [x`\int dy`, "y"],
          right: [
            x`\int\sin^{-1}x\cdot 1\,dx`,
            x`x\sin^{-1}x+\sqrt{1-x^2}`,
            x`By parts with $u = \sin^{-1}x$ and $v = 1$:
$$x\sin^{-1}x-\int\frac{x}{\sqrt{1-x^2}}\,dx$$
The last integral is $-\sqrt{1-x^2}$.`,
          ],
          sum: x`y = x\sin^{-1}x+\sqrt{1-x^2}+C`,
          result: x`y = x\sin^{-1}x+\sqrt{1-x^2}+C`,
          used: ["parts"],
        }),
      ],
    }),
    trip({
      n: 10,
      ask: general(x`e^x\tan y\,dx+(1-e^x)\sec^2y\,dy = 0`),
      topic: "Two logarithms again",
      flow: [x`(e^x-1)\sec^2y`, x`e^x\tan y`],
      start: [1, 0.8],
      view: [0.05, 2.5, 0, 1.57],
      equation: x`\tan y = C(1-e^x)`,
      constant: x`\frac{\tan y}{1-e^x}`,
      others: [
        [1, 0.4],
        [1, 1.2],
      ],
      ways: [
        separate({
          how: x`Take the first part to the other side. Then divide by $\tan y$ and by $1-e^x$.`,
          sep: x`\frac{\sec^2y}{\tan y}\,dy = \frac{-e^x}{1-e^x}\,dx`,
          left: [x`\int\frac{\sec^2y}{\tan y}\,dy`, x`\log|\tan y|`],
          right: [
            x`\int\frac{-e^x}{1-e^x}\,dx`,
            x`\log|1-e^x|`,
            "The derivative of $1-e^x$ is $-e^x$. This is exactly the top.",
          ],
          sum: x`\log|\tan y| = \log|1-e^x|+\log|C|`,
          tidy: [
            [
              "Put the logarithms together",
              x`$$\log|\tan y| = \log|C(1-e^x)|$$`,
            ],
          ],
          result: x`\tan y = C(1-e^x)`,
          used: [LOG, ADD],
        }),
      ],
    }),
    trip({
      n: 11,
      ask: particular(
        x`(x^3+x^2+x+1)\frac{dy}{dx} = 2x^2+x`,
        x`y = 1\ \text{ when }\ x = 0`,
      ),
      topic: "Partial fractions, then a start",
      flow: ["x^3+x^2+x+1", "2x^2+x"],
      start: [0, 1],
      view: [-0.9, 3, 0, 3],
      flag: "(0, 1)",
      equation: x`y = \frac12\log|x+1|+\frac34\log(x^2+1)-\frac12\tan^{-1}x+1`,
      others: [
        [0, 0.4],
        [0, 1.7],
      ],
      answer: x`$y = \frac12\log|x+1|+\frac34\log(x^2+1)$ $-\frac12\tan^{-1}x+1$`,
      ways: [
        separate({
          before: [
            ["Factorise", x`$$x^3+x^2+x+1 = (x+1)(x^2+1)$$`],
            [
              "Partial fractions",
              x`$$\frac{2x^2+x}{(x+1)(x^2+1)} = \frac{A}{x+1}+\frac{Bx+C}{x^2+1}$$
$$A = \frac12,\quad B = \frac32,\quad C = -\frac12$$`,
            ],
          ],
          how: "Divide by the bracket, and multiply with $dx$.",
          sep: x`dy = \left[\frac{1}{2(x+1)}+\frac{3x-1}{2(x^2+1)}\right]dx`,
          left: [x`\int dy`, "y"],
          right: [
            x`\int\left[\frac{1}{2(x+1)}+\frac{3x-1}{2(x^2+1)}\right]dx`,
            x`\dots`,
            x`Three parts:
$$\int\frac{dx}{2(x+1)} = \frac12\log|x+1|$$
$$\int\frac{3x}{2(x^2+1)}\,dx = \frac34\log(x^2+1)$$
$$-\int\frac{dx}{2(x^2+1)} = -\frac12\tan^{-1}x$$`,
          ],
          sum: x`y = \frac12\log|x+1|+\frac34\log(x^2+1)-\frac12\tan^{-1}x+C`,
          start: {
            at: x`x = 0,\quad y = 1`,
            put: x`1 = \frac12\log 1+\frac34\log 1-\frac12\cdot 0+C`,
            C: "C = 1",
          },
          result: x`y = \frac12\log|x+1|+\frac34\log(x^2+1)-\frac12\tan^{-1}x+1`,
          used: [
            "inv",
            "atan",
            [x`\log 1 = 0`, "Because e to the power 0 is 1."],
          ],
        }),
      ],
    }),
    trip({
      n: 12,
      ask: particular(
        x`x(x^2-1)\frac{dy}{dx} = 1`,
        x`y = 0\ \text{ when }\ x = 2`,
      ),
      topic: "Three brackets, then a start",
      flow: ["x(x^2-1)", "1"],
      start: [2, 0],
      view: [1.02, 5, -1.5, 0.6],
      flag: "(2, 0)",
      equation: x`y = \frac12\log\frac{x^2-1}{x^2}-\frac12\log\frac34`,
      others: [
        [2, -0.5],
        [2, 0.3],
      ],
      ways: [
        separate({
          before: [
            [
              "Partial fractions",
              x`$$\frac{1}{x(x-1)(x+1)} = -\frac1x+\frac{1}{2(x-1)}+\frac{1}{2(x+1)}$$`,
            ],
          ],
          how: "Divide by $x(x^2-1)$, and multiply with $dx$.",
          sep: x`dy = \left[-\frac1x+\frac{1}{2(x-1)}+\frac{1}{2(x+1)}\right]dx`,
          left: [x`\int dy`, "y"],
          right: [
            x`\int(\dots)\,dx`,
            x`-\log|x|+\frac12\log|x^2-1|`,
            x`Each part gives a logarithm:
$$-\log|x|+\frac12\log|x-1|+\frac12\log|x+1|$$`,
          ],
          sum: x`y = \frac12\log\left|\frac{x^2-1}{x^2}\right|+C`,
          start: {
            at: x`x = 2,\quad y = 0`,
            put: x`0 = \frac12\log\frac34+C`,
            C: x`C = -\frac12\log\frac34`,
          },
          result: x`y = \frac12\log\left|\frac{x^2-1}{x^2}\right|-\frac12\log\frac34`,
          used: ["inv", [x`\log|x| = \frac12\log x^2`, "A power comes down."]],
        }),
      ],
    }),
    trip({
      n: 13,
      ask: particular(
        x`\cos\left(\frac{dy}{dx}\right) = a\quad(a\in\mathbf{R})`,
        x`y = 1\ \text{ when }\ x = 0`,
      ),
      topic: "The slope is a fixed number",
      title: "Example with a = 0.5",
      flow: ["1", x`\cos^{-1}a`],
      start: [0, 1],
      view: [-2, 2, -1.5, 3.5],
      flag: "(0, 1)",
      rest: { a: 0.5 },
      equation: x`\cos\left(\frac{y-1}{x}\right) = a`,
      others: [
        [0, 0],
        [0, 2],
      ],
      note: "All white marks are parallel, because the slope is the same number everywhere. So the path is a straight line.",
      ways: [
        separate({
          idea: "The slope is a fixed number. So the path is a straight line.",
          before: [
            [
              "Make the slope free",
              x`$$\frac{dy}{dx} = \cos^{-1}a$$
This is only a fixed number.`,
            ],
          ],
          how: "Multiply with $dx$.",
          sep: x`dy = \cos^{-1}a\,dx`,
          left: [x`\int dy`, "y"],
          right: [x`\int\cos^{-1}a\,dx`, x`x\cos^{-1}a`],
          sum: x`y = x\cos^{-1}a+C`,
          start: {
            at: x`x = 0,\quad y = 1`,
            put: "1 = 0+C",
            C: "C = 1",
          },
          result: x`\cos\left(\frac{y-1}{x}\right) = a`,
          after: x`This is the same as $y = x\cos^{-1}a+1$.`,
          letters: [["a", x`a fixed number between -1 and 1`]],
        }),
      ],
    }),
    trip({
      n: 14,
      ask: particular(
        x`\frac{dy}{dx} = y\tan x`,
        x`y = 1\ \text{ when }\ x = 0`,
      ),
      topic: "A curve between two walls",
      flow: ["1", x`y\tan x`],
      start: [0, 1],
      view: [-1.4, 1.4, 0, 4],
      flag: "(0, 1)",
      equation: x`y = \sec x`,
      others: [
        [0, 0.5],
        [0, 1.8],
      ],
      ways: [
        separate({
          how: "Divide by $y$, and multiply with $dx$.",
          sep: x`\frac{dy}{y} = \tan x\,dx`,
          left: [x`\int\frac{dy}{y}`, x`\log|y|`],
          right: [x`\int\tan x\,dx`, x`\log|\sec x|`],
          sum: x`\log|y| = \log|\sec x|+C`,
          start: {
            at: x`x = 0,\quad y = 1`,
            put: x`\log 1 = \log 1+C`,
            C: "C = 0",
          },
          result: x`y = \sec x`,
          used: ["inv", "tan"],
        }),
      ],
    }),
    trip({
      n: 15,
      ask: x`Find the equation of a curve passing through the point $(0, 0)$ and whose differential equation is $y' = e^x\sin x$.`,
      topic: "A curve through the origin",
      flow: ["1", x`e^x\sin x`],
      start: [0, 0],
      view: [-3, 2, -1, 4],
      flag: "(0, 0)",
      equation: x`2y-1 = e^x(\sin x-\cos x)`,
      others: [
        [0, 1.2],
        [0, 2.4],
      ],
      ways: [
        separate({
          how: "There is no y on the right side. Only multiply with $dx$.",
          sep: x`dy = e^x\sin x\,dx`,
          left: [x`\int dy`, "y"],
          right: [
            x`I = \int e^x\sin x\,dx`,
            x`\frac{e^x}{2}(\sin x-\cos x)`,
            x`Two times by parts. Then the integral comes back:
$$I = e^x\sin x-e^x\cos x-I$$
$$2I = e^x(\sin x-\cos x)$$`,
          ],
          sum: x`y = \frac{e^x}{2}(\sin x-\cos x)+C`,
          start: {
            at: x`x = 0,\quad y = 0`,
            put: x`0 = \frac12(0-1)+C`,
            C: x`C = \frac12`,
          },
          result: x`2y-1 = e^x(\sin x-\cos x)`,
          used: ["parts"],
        }),
      ],
    }),
    trip({
      n: 16,
      ask: x`For the differential equation $xy\dfrac{dy}{dx} = (x+2)(y+2)$, find the solution curve passing through the point $(1, -1)$.`,
      topic: "Divide first, then integrate",
      flow: ["-xy", "-(x+2)(y+2)"],
      start: [1, -1],
      view: [0.1, 3, -2.4, 0],
      flag: "(1, −1)",
      equation: x`y-x+2 = \log\left[x^2(y+2)^2\right]`,
      others: [
        [1, -1.6],
        [1, -0.5],
      ],
      ways: [
        separate({
          how: "Divide by $x$ and by $y+2$.",
          sep: x`\frac{y}{y+2}\,dy = \frac{x+2}{x}\,dx`,
          left: [
            x`\int\left(1-\frac{2}{y+2}\right)dy`,
            x`y-2\log|y+2|`,
            x`The top is as large as the bottom. Write $y = (y+2)-2$.`,
          ],
          right: [x`\int\left(1+\frac2x\right)dx`, x`x+2\log|x|`],
          sum: x`y-2\log|y+2| = x+2\log|x|+C`,
          start: {
            at: x`x = 1,\quad y = -1`,
            put: x`-1-2\log 1 = 1+2\log 1+C`,
            C: "C = -2",
          },
          result: x`y-x+2 = \log\left[x^2(y+2)^2\right]`,
          used: [
            "inv",
            [x`2\log a+2\log b = \log(a^2b^2)`, "Logarithm rules."],
          ],
        }),
      ],
    }),
    trip({
      n: 17,
      ask: x`Find the equation of a curve passing through the point $(0, -2)$ given that at any point $(x, y)$ on the curve, the product of the slope of its tangent and $y$ coordinate of the point is equal to the $x$ coordinate of the point.`,
      topic: "Slope times y is x",
      flow: ["-y", "-x"],
      start: [0, -2],
      view: [-4, 4, -5, 0],
      flag: "(0, −2)",
      equation: "y^2-x^2 = 4",
      cards: [
        ["slope · y", "my"],
        ["x", "x"],
      ],
      same: [0, 1],
      others: [
        [0, -1],
        [0, -3.2],
      ],
      ways: [
        separate({
          before: [
            [
              "Write the sentence as an equation",
              x`Slope of the tangent times $y$ is equal to $x$:
$$y\frac{dy}{dx} = x$$`,
            ],
          ],
          how: "Only multiply with $dx$.",
          sep: x`y\,dy = x\,dx`,
          left: [x`\int y\,dy`, x`\frac{y^2}{2}`],
          right: [x`\int x\,dx`, x`\frac{x^2}{2}`],
          sum: x`\frac{y^2}{2} = \frac{x^2}{2}+C`,
          start: {
            at: x`x = 0,\quad y = -2`,
            put: x`\frac42 = 0+C`,
            C: "C = 2",
          },
          result: "y^2-x^2 = 4",
          used: ["power"],
        }),
      ],
    }),
    trip({
      n: 18,
      ask: x`At any point $(x, y)$ of a curve, the slope of the tangent is twice the slope of the line segment joining the point of contact to the point $(-4, -3)$. Find the equation of the curve given that it passes through $(-2, 1)$.`,
      topic: "Twice as steep as the orange line",
      flow: ["x+4", "2(y+3)"],
      start: [-2, 1],
      view: [-5, 1.2, -4, 9],
      flag: "(−2, 1)",
      pole: [-4, -3],
      equation: "(x+4)^2 = y+3",
      cards: [["slope of the line", x`\frac{y+3}{x+4}`]],
      others: [
        [-2, 4],
        [-2, -1],
      ],
      note: "The orange line joins the boat with (−4, −3). The slope of the boat is always twice the slope of this line.",
      ways: [
        separate({
          before: [
            [
              "Slope of the line segment",
              x`From $(-4, -3)$ to $(x, y)$:
$$\frac{y-(-3)}{x-(-4)} = \frac{y+3}{x+4}$$`,
            ],
            [
              "The tangent is twice as steep",
              x`$$\frac{dy}{dx} = \frac{2(y+3)}{x+4}$$`,
            ],
          ],
          how: "Divide by $y+3$, and multiply with $dx$.",
          sep: x`\frac{dy}{y+3} = \frac{2\,dx}{x+4}`,
          left: [x`\int\frac{dy}{y+3}`, x`\log|y+3|`],
          right: [x`\int\frac{2\,dx}{x+4}`, x`2\log|x+4|`],
          sum: x`\log|y+3| = 2\log|x+4|+\log|C|`,
          tidy: [["Remove the logarithms", "$$y+3 = C(x+4)^2$$"]],
          start: {
            at: x`x = -2,\quad y = 1`,
            put: x`1+3 = C\cdot 2^2`,
            C: "C = 1",
          },
          result: "(x+4)^2 = y+3",
          used: [
            "inv",
            [
              x`\text{slope} = \frac{y_2-y_1}{x_2-x_1}`,
              "Slope of a line through two points.",
            ],
          ],
        }),
      ],
    }),
    {
      n: 19,
      ask: "The volume of a spherical balloon being inflated changes at a constant rate. If initially its radius is $3$ units and after $3$ seconds it is $6$ units, find the radius of the balloon after $t$ seconds.",
      topic: "The volume grows equally fast",
      ...withStory(
        grow({
          title: "The balloon",
          kind: "balloon",
          f: x`(63t+27)^{\frac13}`,
          letter: "t",
          from: 0,
          to: 6,
          first: 1.6,
          across: "time t (seconds)",
          up: "radius r",
          unit: " s",
          label: "Blow air into the balloon",
          goal: { at: 3, value: 6, name: "radius after 3 s" },
          facts: [
            [
              "volume grows by 84π each second",
              (t) => ((4 / 3) * Math.PI * (63 * t + 27)) / Math.PI,
              (t) => 36 + 84 * t,
            ],
          ],
          note: "The same air comes every second. A large balloon needs more air, so its radius grows more slowly.",
          kid: 1,
        }),
        [
          separate({
            before: [
              [
                "Write the sentence as an equation",
                x`$V$ is the volume. It changes at a constant rate $k$:
$$\frac{dV}{dt} = k$$
$$V = \frac43\pi r^3$$`,
              ],
            ],
            how: "Multiply with $dt$.",
            sep: x`dV = k\,dt`,
            left: [x`\int dV`, x`V = \frac43\pi r^3`],
            right: [x`\int k\,dt`, "kt"],
            names: ["V", "t"],
            sum: x`\frac43\pi r^3 = kt+C`,
            tidy: [
              [
                "Start: r = 3 when t = 0",
                x`$$C = \frac43\pi\cdot 27 = 36\pi$$`,
              ],
              [
                "Second fact: r = 6 when t = 3",
                x`$$\frac43\pi\cdot 216 = 3k+36\pi$$
$$288\pi = 3k+36\pi$$
$$k = 84\pi$$`,
              ],
              [
                "Put both numbers in",
                x`$$\frac43\pi r^3 = 84\pi t+36\pi$$
$$r^3 = 63t+27$$`,
              ],
            ],
            result: x`r = (63t+27)^{\frac13}`,
            used: [[x`V = \frac43\pi r^3`, "Volume of a ball."]],
            letters: [
              ["V,\\ r", "volume and radius of the balloon"],
              ["t", "time in seconds"],
              ["k", "constant rate"],
            ],
          }),
        ],
        x`$r = (63t+27)^{\frac13}$ units`,
      ),
    },
    {
      n: 20,
      ask: x`In a bank, principal increases continuously at the rate of $r\%$ per year. Find the value of $r$ if Rs $100$ double itself in $10$ years ($\log_e2 = 0.6931$).`,
      topic: "Which rate doubles the money?",
      ...withStory(
        grow({
          title: "₹100 for 10 years",
          kind: "money",
          f: x`100e^{\frac{r}{10}}`,
          letter: "r",
          from: 1,
          to: 9,
          first: 3,
          base: 100,
          across: "rate r (% per year)",
          up: "money after 10 years",
          unit: " %",
          label: "Change the rate r",
          goal: { at: 6.931471806, value: 200, name: "double" },
          show: (value) => `₹${Math.round(value)}`,
          note: "Change the rate until ₹100 become ₹200 in 10 years.",
          kid: 1,
        }),
        [
          separate({
            before: [
              [
                "Write the sentence as an equation",
                x`$P$ is the money (principal). It grows by $r\%$ of $P$ each year:
$$\frac{dP}{dt} = \frac{r}{100}P$$`,
              ],
            ],
            how: "Divide by $P$, and multiply with $dt$.",
            sep: x`\frac{dP}{P} = \frac{r}{100}\,dt`,
            left: [x`\int\frac{dP}{P}`, x`\log P`],
            right: [x`\int\frac{r}{100}\,dt`, x`\frac{rt}{100}`],
            names: ["P", "t"],
            sum: x`\log P = \frac{rt}{100}+C`,
            start: {
              at: x`t = 0,\quad P = 100`,
              put: x`\log 100 = 0+C`,
              C: x`\log\frac{P}{100} = \frac{rt}{100}`,
            },
            result: x`\log 2 = \frac{10r}{100}`,
            after: x`This is $P = 200$ after $t = 10$ years. So
$$r = 10\log 2 = 10\times 0.6931 = 6.931$$`,
            used: [
              "inv",
              [x`\log a-\log b = \log\frac ab`, "Difference of logarithms."],
            ],
            letters: [
              ["P", "money in rupees"],
              ["t", "time in years"],
              ["r", "rate in percent"],
            ],
          }),
        ],
        x`$r = 6.93\%$ per year`,
      ),
    },
    {
      n: 21,
      ask: x`In a bank, principal increases continuously at the rate of $5\%$ per year. An amount of Rs $1000$ is deposited with this bank. How much will it be worth after $10$ years ($e^{0.5} = 1.648$)?`,
      topic: "₹1000 for ten years",
      ...withStory(
        grow({
          title: "₹1000 at 5 % per year",
          kind: "money",
          f: x`1000e^{\frac{t}{20}}`,
          letter: "t",
          from: 0,
          to: 10,
          first: 4,
          across: "time t (years)",
          up: "money P",
          unit: " years",
          label: "Let the years pass",
          goal: { at: 10, value: 1000 * Math.exp(0.5), name: "after 10 years" },
          show: (value) => `₹${Math.round(value)}`,
          note: "The bank adds 5 % per year all the time. More money brings more new money.",
          kid: 2,
        }),
        [
          separate({
            before: [
              [
                "Write the sentence as an equation",
                x`$P$ is the money. It grows by $5\%$ of $P$ each year:
$$\frac{dP}{dt} = \frac{5}{100}P = \frac{P}{20}$$`,
              ],
            ],
            how: "Divide by $P$, and multiply with $dt$.",
            sep: x`\frac{dP}{P} = \frac{dt}{20}`,
            left: [x`\int\frac{dP}{P}`, x`\log P`],
            right: [x`\int\frac{dt}{20}`, x`\frac{t}{20}`],
            names: ["P", "t"],
            sum: x`\log P = \frac{t}{20}+C`,
            start: {
              at: x`t = 0,\quad P = 1000`,
              put: x`\log 1000 = 0+C`,
              C: x`P = 1000\,e^{\frac{t}{20}}`,
            },
            result: x`P = 1000\,e^{\frac{10}{20}} = 1000\,e^{0.5}`,
            after: x`$$P = 1000\times 1.648 = 1648$$`,
            used: [
              "inv",
              [x`\log u = w\ \Rightarrow\ u = e^w`, "e removes log."],
            ],
            letters: [
              ["P", "money in rupees"],
              ["t", "time in years"],
            ],
          }),
        ],
        "Rs $1648$",
      ),
    },
    {
      n: 22,
      ask: x`In a culture, the bacteria count is $1{,}00{,}000$. The number is increased by $10\%$ in $2$ hours. In how many hours will the count reach $2{,}00{,}000$, if the rate of growth of bacteria is proportional to the number present?`,
      topic: "Bacteria in a dish",
      ...withStory(
        grow({
          title: "Bacteria in a dish",
          kind: "dish",
          f: x`100000\cdot 1.1^{\frac t2}`,
          letter: "t",
          from: 0,
          to: 18,
          first: 2,
          across: "time t (hours)",
          up: "number of bacteria",
          unit: " h",
          label: "Let the hours pass",
          goal: {
            at: (2 * Math.log(2)) / Math.log(1.1),
            value: 200000,
            name: "goal",
          },
          show: (value) =>
            (Math.round(value / 100) * 100).toLocaleString("en-IN"),
          note: "After 2 hours there are 10 % more. The more bacteria there are, the faster they grow.",
        }),
        [
          separate({
            before: [
              [
                "Write the sentence as an equation",
                x`$N$ is the number of bacteria. The rate is proportional to $N$:
$$\frac{dN}{dt} = kN$$`,
              ],
            ],
            how: "Divide by $N$, and multiply with $dt$.",
            sep: x`\frac{dN}{N} = k\,dt`,
            left: [x`\int\frac{dN}{N}`, x`\log N`],
            right: [x`\int k\,dt`, "kt"],
            names: ["N", "t"],
            sum: x`\log N = kt+C`,
            tidy: [
              [
                "Start: N = 1,00,000 when t = 0",
                x`$$C = \log 100000$$
$$\log\frac{N}{100000} = kt$$`,
              ],
              [
                "After 2 hours there are 10 % more",
                x`$$\log\frac{110000}{100000} = 2k$$
$$k = \frac12\log\frac{11}{10}$$`,
              ],
              [
                "When is N = 2,00,000?",
                x`$$\log 2 = kt = \frac t2\log\frac{11}{10}$$`,
              ],
            ],
            result: x`t = \frac{2\log 2}{\log\frac{11}{10}}`,
            after: "This is about $14.5$ hours.",
            used: [
              "inv",
              [x`\log a-\log b = \log\frac ab`, "Difference of logarithms."],
            ],
            letters: [
              ["N", "number of bacteria"],
              ["t", "time in hours"],
              ["k", "growth number"],
            ],
          }),
        ],
        x`$t = \dfrac{2\log 2}{\log\frac{11}{10}}\approx 14.5$ hours`,
      ),
    },
    trip({
      n: 23,
      ask: x`The general solution of the differential equation $\dfrac{dy}{dx} = e^{x+y}$ is`,
      options: [
        "(A) $e^x+e^{-y} = C$",
        "(B) $e^x+e^y = C$",
        "(C) $e^{-x}+e^y = C$",
        "(D) $e^{-x}+e^{-y} = C$",
      ],
      topic: "Split the power",
      flow: ["1", "e^{x+y}"],
      start: [-1, 0],
      view: [-3, 1.5, -3, 2],
      equation: "e^x+e^{-y} = C",
      constant: "e^x+e^{-y}",
      others: [
        [-1, -1],
        [-1, 1],
      ],
      answer: "(A) $e^x+e^{-y} = C$",
      ways: [
        separate({
          before: [["Split the power", x`$$e^{x+y} = e^x\cdot e^y$$`]],
          how: "Divide by $e^y$, and multiply with $dx$.",
          sep: x`e^{-y}\,dy = e^x\,dx`,
          left: [
            x`\int e^{-y}\,dy`,
            "-e^{-y}",
            "The inside $-y$ gives a minus.",
          ],
          right: [x`\int e^x\,dx`, "e^x"],
          sum: "-e^{-y} = e^x+C_1",
          tidy: [
            [
              "A new name for the constant",
              "$$e^x+e^{-y} = -C_1$$\n$-C_1$ is only a fixed number. Call it $C$.",
            ],
          ],
          result: "e^x+e^{-y} = C",
          after: "Answer **(A)**.",
          used: ["exp", ["e^{a+b} = e^a\\cdot e^b", "Power rule."]],
          letters: [["C_1", "the first constant"]],
        }),
      ],
    }),
  ],
  { "17": levelModel, "19": balloonModel },
);
