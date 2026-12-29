import type { Question } from "../shared/exercises";
import { linear, own, trip, type Pair, type Trip } from "./ways";

const x = String.raw;
const general = (tex: string) =>
  `Find the general solution of the differential equation:\n$$${tex}$$`;
const particular = (tex: string, start: string) =>
  `Find the particular solution of the differential equation that satisfies the given condition:\n$$${tex}$$\n$$${start}$$`;
const PARTS: Pair = [
  x`\int uv\,dx = u\int v\,dx-\int\left(u'\int v\,dx\right)dx`,
  "Integration by parts.",
];
const EXP: Pair = [x`e^{\log u} = u`, "e and log cancel."];
const NOTE =
  "At every place slope + P · y gives exactly Q. The boat follows these slopes.";
/** dy/dx + Py = Q: the cards show both parts and Q. */
const lake = ({
  P,
  Q,
  ...spec
}: Omit<Trip, "flow" | "cards" | "same" | "note"> & {
  P: string;
  Q: string;
  flow: [string, string];
}): Question =>
  trip({
    cards: [
      ["slope + P · y", `m+\\left(${P}\\right)y`],
      ["Q", Q],
    ],
    same: [0, 1],
    note: NOTE,
    ...spec,
  });
/** dx/dy + P₁x = Q₁. */
const turned = ({
  P,
  Q,
  ...spec
}: Omit<Trip, "flow" | "cards" | "same" | "note"> & {
  P: string;
  Q: string;
  flow: [string, string];
}): Question =>
  trip({
    cards: [
      ["dx/dy + P₁ · x", `\\frac1m+\\left(${P}\\right)x`],
      ["Q₁", Q],
    ],
    same: [0, 1],
    note: "Here x is the unknown function. At every place dx/dy + P₁ · x gives exactly Q₁.",
    ...spec,
  });

export const questions95: Question[] = [
  lake({
    n: 1,
    ask: general(x`\frac{dy}{dx}+2y = \sin x`),
    topic: "All paths come together",
    P: "2",
    Q: x`\sin x`,
    flow: ["1", x`\sin x-2y`],
    start: [0, 1],
    view: [-0.6, 6, -1.4, 1.6],
    equation: x`y = \frac15(2\sin x-\cos x)+Ce^{-2x}`,
    constant: x`(y-\frac15(2\sin x-\cos x))e^{2x}`,
    others: [
      [0, 0.3],
      [0, -1],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+2y = \sin x`,
        how: "It already has the standard form.",
        P: "2",
        Q: x`\sin x`,
        sumP: x`\int 2\,dx = 2x`,
        IF: "e^{2x}",
        eq: x`y\,e^{2x} = \int e^{2x}\sin x\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`Call it $I$. Two times by parts, then $I$ comes back:
$$I = \frac{e^{2x}}{2}\sin x-\frac{e^{2x}}{4}\cos x-\frac14I$$
$$\frac54I = \frac{e^{2x}}{4}(2\sin x-\cos x)$$
$$I = \frac{e^{2x}}{5}(2\sin x-\cos x)$$`,
          ],
        ],
        got: x`y\,e^{2x} = \frac{e^{2x}}{5}(2\sin x-\cos x)+C`,
        result: x`y = \frac15(2\sin x-\cos x)+Ce^{-2x}`,
        used: [PARTS],
        letters: [["I", "short name for the integral"]],
      }),
    ],
  }),
  lake({
    n: 2,
    ask: general(x`\frac{dy}{dx}+3y = e^{-2x}`),
    topic: "Two exponential functions",
    P: "3",
    Q: "e^{-2x}",
    flow: ["1", "e^{-2x}-3y"],
    start: [0, 0],
    view: [-0.6, 3, -1, 1.6],
    equation: "y = e^{-2x}+Ce^{-3x}",
    constant: "(y-e^{-2x})e^{3x}",
    others: [
      [0, 0.8],
      [0, -0.7],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+3y = e^{-2x}`,
        how: "It already has the standard form.",
        P: "3",
        Q: "e^{-2x}",
        sumP: x`\int 3\,dx = 3x`,
        IF: "e^{3x}",
        eq: x`y\,e^{3x} = \int e^{-2x}\cdot e^{3x}\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`$$\int e^{-2x+3x}\,dx = \int e^x\,dx = e^x$$`,
          ],
        ],
        got: "y\\,e^{3x} = e^x+C",
        result: "y = e^{-2x}+Ce^{-3x}",
        used: ["exp"],
      }),
    ],
  }),
  lake({
    n: 3,
    ask: general(x`\frac{dy}{dx}+\frac yx = x^2`),
    topic: "The factor is only x",
    P: x`\frac1x`,
    Q: "x^2",
    flow: ["x", "x^3-y"],
    start: [1, 1],
    view: [0.2, 2.6, -1, 4],
    equation: x`xy = \frac{x^4}{4}+C`,
    constant: x`xy-\frac{x^4}{4}`,
    others: [
      [1, 2],
      [1, 0],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\frac1x\cdot y = x^2`,
        how: "It already has the standard form.",
        P: x`\frac1x`,
        Q: "x^2",
        sumP: x`\int\frac{dx}{x} = \log x`,
        IF: x`e^{\log x} = x`,
        eq: x`y\cdot x = \int x^2\cdot x\,dx+C`,
        inner: [
          ["Integrate the right side", x`$$\int x^3\,dx = \frac{x^4}{4}$$`],
        ],
        got: x`xy = \frac{x^4}{4}+C`,
        result: x`xy = \frac{x^4}{4}+C`,
        used: [EXP, "power"],
      }),
      own(
        "See the product rule",
        "Multiply with x. Then the left side is the derivative of xy.",
        [["(xy)' = y+xy'", "Product rule."], "power"],
        [["C", "any fixed number"]],
        [
          ["Multiply with x", x`$$x\frac{dy}{dx}+y = x^3$$`],
          ["The left side is (xy)′", x`$$\frac{d}{dx}(xy) = x^3$$`],
          ["Integrate", x`$$xy = \frac{x^4}{4}+C$$`],
        ],
        [
          ["Multiply with x", x`$$x\frac{dy}{dx}+y = x^3$$`],
          [
            "Look at the left side",
            x`The product rule says $(xy)' = 1\cdot y+x\cdot\frac{dy}{dx}$. This is exactly the left side.`,
          ],
          ["Write it as one derivative", x`$$\frac{d}{dx}(xy) = x^3$$`],
          ["Integrate both sides", x`$$xy = \int x^3\,dx = \frac{x^4}{4}+C$$`],
        ],
      ),
    ],
  }),
  lake({
    n: 4,
    ask: general(
      x`\frac{dy}{dx}+(\sec x)y = \tan x\quad\left(0\le x<\frac{\pi}{2}\right)`,
    ),
    topic: "Secant and tangent",
    P: x`\sec x`,
    Q: x`\tan x`,
    flow: ["1", x`\tan x-y\sec x`],
    start: [0, 1],
    view: [0, 1.5, -1, 2.4],
    equation: x`y(\sec x+\tan x) = \sec x+\tan x-x+C`,
    constant: x`y(\sec x+\tan x)-\sec x-\tan x+x`,
    others: [
      [0, 2],
      [0, 0],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\sec x\cdot y = \tan x`,
        how: "It already has the standard form.",
        P: x`\sec x`,
        Q: x`\tan x`,
        sumP: x`\int\sec x\,dx = \log(\sec x+\tan x)`,
        IF: x`e^{\log(\sec x+\tan x)} = \sec x+\tan x`,
        eq: x`y(\sec x+\tan x) = \int\tan x(\sec x+\tan x)\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`$$\int\sec x\tan x\,dx = \sec x$$
$$\int\tan^2x\,dx = \int(\sec^2x-1)\,dx = \tan x-x$$`,
          ],
        ],
        got: x`y(\sec x+\tan x) = \sec x+\tan x-x+C`,
        result: x`y(\sec x+\tan x) = \sec x+\tan x-x+C`,
        used: [EXP, "sectan", "tan2"],
      }),
    ],
  }),
  lake({
    n: 5,
    ask: general(
      x`\cos^2x\frac{dy}{dx}+y = \tan x\quad\left(0\le x<\frac{\pi}{2}\right)`,
    ),
    topic: "First divide by cos² x",
    P: x`\sec^2x`,
    Q: x`\tan x\sec^2x`,
    flow: [x`\cos^2x`, x`\tan x-y`],
    start: [0, 1],
    view: [0, 1.4, -1.4, 3],
    equation: x`y = \tan x-1+Ce^{-\tan x}`,
    constant: x`(y-\tan x+1)e^{\tan x}`,
    others: [
      [0, 2.2],
      [0, 0],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\sec^2x\cdot y = \tan x\sec^2x`,
        how: x`Divide everything by $\cos^2x$.`,
        P: x`\sec^2x`,
        Q: x`\tan x\sec^2x`,
        sumP: x`\int\sec^2x\,dx = \tan x`,
        IF: x`e^{\tan x}`,
        eq: x`y\,e^{\tan x} = \int\tan x\sec^2x\,e^{\tan x}\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`Put $t = \tan x$, $dt = \sec^2x\,dx$. Then by parts:
$$\int te^t\,dt = te^t-e^t = e^t(t-1)$$`,
          ],
        ],
        got: x`y\,e^{\tan x} = e^{\tan x}(\tan x-1)+C`,
        result: x`y = \tan x-1+Ce^{-\tan x}`,
        used: ["sec2", "swap", PARTS],
      }),
    ],
  }),
  lake({
    n: 6,
    ask: general(x`x\frac{dy}{dx}+2y = x^2\log x`),
    topic: "First divide by x",
    P: x`\frac2x`,
    Q: x`x\log x`,
    flow: ["x", x`x^2\log x-2y`],
    start: [1, 0.5],
    view: [0.3, 4, -1.4, 3],
    equation: x`y = \frac{x^2}{16}(4\log|x|-1)+Cx^{-2}`,
    constant: x`(y-\frac{x^2}{16}(4\log|x|-1))x^2`,
    others: [
      [1, 1.4],
      [1, -0.6],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\frac2x\cdot y = x\log x`,
        how: "Divide everything by $x$.",
        P: x`\frac2x`,
        Q: x`x\log x`,
        sumP: x`\int\frac2x\,dx = 2\log x = \log x^2`,
        IF: x`e^{\log x^2} = x^2`,
        eq: x`y\cdot x^2 = \int x^3\log x\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`By parts. The logarithm is the first function:
$$\frac{x^4}{4}\log x-\int\frac{x^4}{4}\cdot\frac1x\,dx$$
$$= \frac{x^4}{4}\log x-\frac{x^4}{16}$$`,
          ],
        ],
        got: x`x^2y = \frac{x^4}{16}(4\log|x|-1)+C`,
        result: x`y = \frac{x^2}{16}(4\log|x|-1)+Cx^{-2}`,
        used: [EXP, PARTS],
      }),
    ],
  }),
  lake({
    n: 7,
    ask: general(x`x\log x\frac{dy}{dx}+y = \frac2x\log x`),
    topic: "The factor is log x",
    P: x`\frac{1}{x\log x}`,
    Q: x`\frac{2}{x^2}`,
    flow: [x`x\log x`, x`\frac2x\log x-y`],
    start: [2, 1],
    view: [1.1, 6, -1, 3],
    equation: x`y\log x = -\frac2x(1+\log|x|)+C`,
    constant: x`y\log x+\frac2x(1+\log x)`,
    others: [
      [2, 0],
      [2, 2],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\frac{1}{x\log x}\cdot y = \frac{2}{x^2}`,
        how: x`Divide everything by $x\log x$.`,
        P: x`\frac{1}{x\log x}`,
        Q: x`\frac{2}{x^2}`,
        sumP: x`\int\frac{dx}{x\log x} = \log(\log x)`,
        IF: x`e^{\log(\log x)} = \log x`,
        eq: x`y\log x = \int\frac{2}{x^2}\log x\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`By parts. The logarithm is the first function:
$$2\left[-\frac1x\log x+\int\frac{dx}{x^2}\right]$$
$$= -\frac2x\log x-\frac2x$$`,
          ],
        ],
        got: x`y\log x = -\frac2x(1+\log|x|)+C`,
        result: x`y\log x = -\frac2x(1+\log|x|)+C`,
        used: [EXP, PARTS],
      }),
    ],
  }),
  lake({
    n: 8,
    ask: general(x`(1+x^2)\,dy+2xy\,dx = \cot x\,dx\quad(x\ne 0)`),
    topic: "The factor is 1 + x²",
    P: x`\frac{2x}{1+x^2}`,
    Q: x`\frac{\cot x}{1+x^2}`,
    flow: ["1+x^2", x`\cot x-2xy`],
    start: [1, 0.5],
    view: [0.1, 3, -1, 2],
    equation: x`y = \frac{\log|\sin x|+C}{1+x^2}`,
    constant: x`y(1+x^2)-\log|\sin x|`,
    others: [
      [1, 1.2],
      [1, -0.2],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\frac{2x}{1+x^2}\cdot y = \frac{\cot x}{1+x^2}`,
        how: x`Divide by $(1+x^2)\,dx$.`,
        P: x`\frac{2x}{1+x^2}`,
        Q: x`\frac{\cot x}{1+x^2}`,
        sumP: x`\int\frac{2x}{1+x^2}\,dx = \log(1+x^2)`,
        IF: x`e^{\log(1+x^2)} = 1+x^2`,
        eq: x`y(1+x^2) = \int\cot x\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`$$\int\frac{\cos x}{\sin x}\,dx = \log|\sin x|$$`,
          ],
        ],
        got: x`y(1+x^2) = \log|\sin x|+C`,
        result: x`y = (1+x^2)^{-1}\log|\sin x|+C(1+x^2)^{-1}`,
        used: [EXP],
      }),
    ],
  }),
  lake({
    n: 9,
    ask: general(x`x\frac{dy}{dx}+y-x+xy\cot x = 0\quad(x\ne 0)`),
    topic: "The factor is x sin x",
    P: x`\frac1x+\cot x`,
    Q: "1",
    flow: ["x", x`x-y-xy\cot x`],
    start: [1.5, 0.6],
    view: [0.1, 3, -1, 3],
    equation: x`y = \frac1x-\cot x+\frac{C}{x\sin x}`,
    constant: x`(y-\frac1x+\cot x)x\sin x`,
    others: [
      [1.5, 1.4],
      [1.5, 0],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\left(\frac1x+\cot x\right)y = 1`,
        how: "Divide by $x$, and put both parts with $y$ together.",
        P: x`\frac1x+\cot x`,
        Q: "1",
        sumP: x`\int\left(\frac1x+\cot x\right)dx = \log x+\log\sin x`,
        IF: x`e^{\log(x\sin x)} = x\sin x`,
        eq: x`y\cdot x\sin x = \int x\sin x\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`By parts. $x$ is the first function:
$$\int x\sin x\,dx = -x\cos x+\sin x$$`,
          ],
        ],
        got: x`xy\sin x = \sin x-x\cos x+C`,
        tidy: [["Divide by x sin x", x`Each part is divided by $x\sin x$.`]],
        result: x`y = \frac1x-\cot x+\frac{C}{x\sin x}`,
        used: [EXP, PARTS],
      }),
    ],
  }),
  turned({
    n: 10,
    ask: general(x`(x+y)\frac{dy}{dx} = 1`),
    topic: "Turn it around: x is the unknown",
    P: "-1",
    Q: "y",
    flow: ["x+y", "1"],
    start: [1, 0],
    view: [-4, 5, -2, 3],
    equation: "x+y+1 = Ce^y",
    constant: "(x+y+1)e^{-y}",
    others: [
      [-0.5, 0],
      [-2, 0],
    ],
    ways: [
      linear({
        turned: true,
        form: x`\frac{dx}{dy}-x = y`,
        how: x`$\frac{dx}{dy}$ is $1$ over $\frac{dy}{dx}$. So $\frac{dx}{dy} = x+y$. Now $x$ is the unknown function.`,
        P: "-1",
        Q: "y",
        sumP: x`\int(-1)\,dy = -y`,
        IF: "e^{-y}",
        eq: x`x\,e^{-y} = \int y\,e^{-y}\,dy+C`,
        inner: [
          [
            "Integrate the right side",
            x`By parts. $y$ is the first function:
$$-ye^{-y}+\int e^{-y}\,dy = -ye^{-y}-e^{-y}$$`,
          ],
        ],
        got: "x\\,e^{-y} = -ye^{-y}-e^{-y}+C",
        tidy: [["Multiply with e to the y", "$$x = -y-1+Ce^y$$"]],
        result: "x+y+1 = Ce^y",
        used: [PARTS],
      }),
    ],
  }),
  turned({
    n: 11,
    ask: general(x`y\,dx+(x-y^2)\,dy = 0`),
    topic: "The factor is y",
    P: x`\frac1y`,
    Q: "y",
    flow: ["y^2-x", "y"],
    start: [1, 1],
    view: [-1, 5, 0.1, 4],
    equation: x`x = \frac{y^2}{3}+\frac Cy`,
    constant: x`xy-\frac{y^3}{3}`,
    others: [
      [2.4, 1],
      [0, 1],
    ],
    ways: [
      linear({
        turned: true,
        form: x`\frac{dx}{dy}+\frac1y\cdot x = y`,
        how: x`Divide by $y\,dy$. Now $x$ is the unknown function.`,
        P: x`\frac1y`,
        Q: "y",
        sumP: x`\int\frac{dy}{y} = \log y`,
        IF: x`e^{\log y} = y`,
        eq: x`x\cdot y = \int y\cdot y\,dy+C`,
        inner: [
          ["Integrate the right side", x`$$\int y^2\,dy = \frac{y^3}{3}$$`],
        ],
        got: x`xy = \frac{y^3}{3}+C`,
        result: x`x = \frac{y^2}{3}+\frac Cy`,
        used: [EXP, "power"],
      }),
      own(
        "See the product rule",
        "y dx + x dy is the change of the product xy.",
        [["d(xy) = y\\,dx+x\\,dy", "Product rule."], "power"],
        [["C", "any fixed number"]],
        [
          ["Sort the parts", x`$$y\,dx+x\,dy = y^2\,dy$$`],
          ["The left side is d(xy)", x`$$d(xy) = y^2\,dy$$`],
          ["Integrate", x`$$xy = \frac{y^3}{3}+C$$`],
        ],
        [
          ["Open the bracket", x`$$y\,dx+x\,dy-y^2\,dy = 0$$`],
          ["Sort the parts", x`$$y\,dx+x\,dy = y^2\,dy$$`],
          [
            "Look at the left side",
            x`This is the change of the product $xy$: first $x$ changes, then $y$.
$$d(xy) = y^2\,dy$$`,
          ],
          ["Integrate both sides", x`$$xy = \frac{y^3}{3}+C$$`],
          ["Divide by y", x`$$x = \frac{y^2}{3}+\frac Cy$$`],
        ],
      ),
    ],
  }),
  turned({
    n: 12,
    ask: general(x`(x+3y^2)\frac{dy}{dx} = y\quad(y>0)`),
    topic: "The factor is 1/y",
    P: x`-\frac1y`,
    Q: "3y",
    flow: ["x+3y^2", "y"],
    start: [1, 1],
    view: [-3, 8, 0.05, 2.4],
    equation: "x = 3y^2+Cy",
    constant: x`\frac xy-3y`,
    others: [
      [3, 1],
      [-1, 1],
    ],
    ways: [
      linear({
        turned: true,
        form: x`\frac{dx}{dy}-\frac1y\cdot x = 3y`,
        how: x`Turn the fraction: $\frac{dx}{dy} = \frac{x+3y^2}{y}$. Now $x$ is the unknown function.`,
        P: x`-\frac1y`,
        Q: "3y",
        sumP: x`-\int\frac{dy}{y} = -\log y = \log\frac1y`,
        IF: x`e^{\log\frac1y} = \frac1y`,
        eq: x`x\cdot\frac1y = \int 3y\cdot\frac1y\,dy+C`,
        inner: [["Integrate the right side", x`$$\int 3\,dy = 3y$$`]],
        got: x`\frac xy = 3y+C`,
        result: "x = 3y^2+Cy",
        used: [EXP],
      }),
    ],
  }),
  lake({
    n: 13,
    ask: particular(
      x`\frac{dy}{dx}+2y\tan x = \sin x`,
      x`y = 0\ \text{ when }\ x = \frac{\pi}{3}`,
    ),
    topic: "The factor is sec² x",
    P: x`2\tan x`,
    Q: x`\sin x`,
    flow: ["1", x`\sin x-2y\tan x`],
    start: [Math.PI / 3, 0],
    view: [-1.4, 1.5, -1.6, 1],
    flag: "(π/3, 0)",
    equation: x`y = \cos x-2\cos^2x`,
    others: [
      [Math.PI / 3, 0.3],
      [Math.PI / 3, -0.25],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+2\tan x\cdot y = \sin x`,
        how: "It already has the standard form.",
        P: x`2\tan x`,
        Q: x`\sin x`,
        sumP: x`\int 2\tan x\,dx = 2\log\sec x = \log\sec^2x`,
        IF: x`e^{\log\sec^2x} = \sec^2x`,
        eq: x`y\sec^2x = \int\sin x\sec^2x\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`$$\sin x\sec^2x = \sec x\tan x$$
$$\int\sec x\tan x\,dx = \sec x$$`,
          ],
        ],
        got: x`y\sec^2x = \sec x+C`,
        tidy: [["Multiply with cos² x", x`$$y = \cos x+C\cos^2x$$`]],
        start: {
          at: x`x = \frac{\pi}{3},\quad y = 0`,
          put: x`0 = \frac12+\frac C4`,
          C: "C = -2",
        },
        result: x`y = \cos x-2\cos^2x`,
        used: ["tan", EXP, "sectan"],
      }),
    ],
  }),
  lake({
    n: 14,
    ask: particular(
      x`(1+x^2)\frac{dy}{dx}+2xy = \frac{1}{1+x^2}`,
      x`y = 0\ \text{ when }\ x = 1`,
    ),
    topic: "The factor is 1 + x² again",
    P: x`\frac{2x}{1+x^2}`,
    Q: x`\frac{1}{(1+x^2)^2}`,
    flow: ["(1+x^2)^2", "1-2xy(1+x^2)"],
    start: [1, 0],
    view: [-2, 4, -1, 0.8],
    flag: "(1, 0)",
    equation: x`y(1+x^2) = \tan^{-1}x-\frac{\pi}{4}`,
    others: [
      [1, 0.4],
      [1, -0.35],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\frac{2x}{1+x^2}\cdot y = \frac{1}{(1+x^2)^2}`,
        how: "Divide everything by $1+x^2$.",
        P: x`\frac{2x}{1+x^2}`,
        Q: x`\frac{1}{(1+x^2)^2}`,
        sumP: x`\int\frac{2x}{1+x^2}\,dx = \log(1+x^2)`,
        IF: x`e^{\log(1+x^2)} = 1+x^2`,
        eq: x`y(1+x^2) = \int\frac{dx}{1+x^2}+C`,
        inner: [
          [
            "Integrate the right side",
            x`$$\int\frac{dx}{1+x^2} = \tan^{-1}x$$`,
          ],
        ],
        got: x`y(1+x^2) = \tan^{-1}x+C`,
        start: {
          at: x`x = 1,\quad y = 0`,
          put: x`0 = \frac{\pi}{4}+C`,
          C: x`C = -\frac{\pi}{4}`,
        },
        result: x`y(1+x^2) = \tan^{-1}x-\frac{\pi}{4}`,
        used: [EXP, "atan"],
      }),
    ],
  }),
  lake({
    n: 15,
    ask: particular(
      x`\frac{dy}{dx}-3y\cot x = \sin 2x`,
      x`y = 2\ \text{ when }\ x = \frac{\pi}{2}`,
    ),
    topic: "The factor is cosec³ x",
    P: x`-3\cot x`,
    Q: x`\sin 2x`,
    flow: ["1", x`\sin 2x+3y\cot x`],
    start: [Math.PI / 2, 2],
    view: [0.05, 3.1, -1, 3.4],
    flag: "(π/2, 2)",
    equation: x`y = 4\sin^3x-2\sin^2x`,
    others: [
      [Math.PI / 2, 1],
      [Math.PI / 2, 2.8],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}-3\cot x\cdot y = \sin 2x`,
        how: "It already has the standard form.",
        P: x`-3\cot x`,
        Q: x`\sin 2x`,
        sumP: x`-3\int\cot x\,dx = -3\log\sin x`,
        IF: x`e^{-3\log\sin x} = \text{cosec}^3x`,
        eq: x`y\,\text{cosec}^3x = \int\frac{2\sin x\cos x}{\sin^3x}\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`$\sin 2x = 2\sin x\cos x$, and one sine cancels. Put $t = \sin x$:
$$\int\frac{2\,dt}{t^2} = -\frac2t = -\frac{2}{\sin x}$$`,
          ],
        ],
        got: x`y\,\text{cosec}^3x = -2\,\text{cosec}\,x+C`,
        tidy: [["Multiply with sin³ x", x`$$y = -2\sin^2x+C\sin^3x$$`]],
        start: {
          at: x`x = \frac{\pi}{2},\quad y = 2`,
          put: "2 = -2+C",
          C: "C = 4",
        },
        result: x`y = 4\sin^3x-2\sin^2x`,
        used: [EXP, "swap", "power"],
      }),
    ],
  }),
  trip({
    n: 16,
    ask: "Find the equation of a curve passing through the origin given that the slope of the tangent to the curve at any point $(x, y)$ is equal to the sum of the coordinates of the point.",
    topic: "Slope is x + y",
    flow: ["1", "x+y"],
    start: [0, 0],
    view: [-3, 2.4, -1, 4],
    flag: "(0, 0)",
    equation: "x+y+1 = e^x",
    cards: [["x + y", "x+y"]],
    note: "At every place the slope is exactly x + y. The boat starts at the origin.",
    others: [
      [0, 1],
      [0, -0.6],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}-y = x`,
        how: x`Slope is equal to the sum of the coordinates: $\frac{dy}{dx} = x+y$. Take $y$ to the left side.`,
        P: "-1",
        Q: "x",
        sumP: x`\int(-1)\,dx = -x`,
        IF: "e^{-x}",
        eq: x`y\,e^{-x} = \int x\,e^{-x}\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`By parts. $x$ is the first function:
$$-xe^{-x}+\int e^{-x}\,dx = -xe^{-x}-e^{-x}$$`,
          ],
        ],
        got: "y\\,e^{-x} = -xe^{-x}-e^{-x}+C",
        tidy: [["Multiply with e to the x", "$$y = -x-1+Ce^x$$"]],
        start: {
          at: x`x = 0,\quad y = 0`,
          put: "0 = 0-1+C",
          C: "C = 1",
        },
        result: "x+y+1 = e^x",
        used: [PARTS],
      }),
      own(
        "Put t = x + y",
        "Only the sum x + y is in the equation. So give it one letter.",
        ["separate"],
        [["t", "short name for x + y"]],
        [
          [
            "New letter",
            x`$$t = x+y$$
$$\frac{dt}{dx} = 1+\frac{dy}{dx} = 1+t$$`,
          ],
          [
            "Separate and integrate",
            x`$$\frac{dt}{1+t} = dx$$
$$1+t = Ce^x$$`,
          ],
          [
            "Use the origin",
            x`$t = 0$ when $x = 0$, so $C = 1$.
$$x+y+1 = e^x$$`,
          ],
        ],
        [
          ["New letter", "$$t = x+y$$"],
          [
            "Its derivative",
            x`$$\frac{dt}{dx} = 1+\frac{dy}{dx}$$
And $\frac{dy}{dx} = t$. So $\frac{dt}{dx} = 1+t$.`,
          ],
          [
            "Separate and integrate",
            x`$$\frac{dt}{1+t} = dx$$
$$\log|1+t| = x+C_1$$
$$1+t = Ce^x$$`,
          ],
          ["Use the origin", "$x = 0$ and $y = 0$ give $t = 0$. So $1 = C$."],
          ["Write x + y for t", "$$x+y+1 = e^x$$"],
        ],
      ),
    ],
  }),
  trip({
    n: 17,
    ask: "Find the equation of a curve passing through the point $(0, 2)$ given that the sum of the coordinates of any point on the curve exceeds the magnitude of the slope of the tangent to the curve at that point by $5$.",
    topic: "Slope is x + y − 5",
    flow: ["1", "x+y-5"],
    start: [0, 2],
    view: [-4, 2, -4, 8],
    flag: "(0, 2)",
    equation: "y = 4-x-2e^x",
    cards: [
      ["slope + 5", "m+5"],
      ["x + y", "x+y"],
    ],
    same: [0, 1],
    note: "At every place x + y is 5 larger than the slope.",
    others: [
      [0, 3.4],
      [0, 4.4],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}-y = x-5`,
        how: x`$x+y$ is $5$ larger than the slope: $x+y = \frac{dy}{dx}+5$. Take $y$ to the left side.
**Note:** Like the book we use the slope itself, with its sign. At $(0, 2)$ it is $-3$.`,
        P: "-1",
        Q: "x-5",
        sumP: x`\int(-1)\,dx = -x`,
        IF: "e^{-x}",
        eq: x`y\,e^{-x} = \int(x-5)e^{-x}\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`By parts. $x-5$ is the first function:
$$-(x-5)e^{-x}+\int e^{-x}\,dx = -(x-5)e^{-x}-e^{-x}$$`,
          ],
        ],
        got: "y\\,e^{-x} = (4-x)e^{-x}+C",
        tidy: [["Multiply with e to the x", "$$y = 4-x+Ce^x$$"]],
        start: {
          at: x`x = 0,\quad y = 2`,
          put: "2 = 4-0+C",
          C: "C = -2",
        },
        result: "y = 4-x-2e^x",
        used: [PARTS],
      }),
    ],
  }),
  lake({
    n: 18,
    ask: x`The integrating factor of the differential equation $x\dfrac{dy}{dx}-y = 2x^2$ is`,
    options: ["(A) $e^{-x}$", "(B) $e^{-y}$", x`(C) $\dfrac1x$`, "(D) $x$"],
    topic: "Only the factor is asked",
    P: x`-\frac1x`,
    Q: "2x",
    flow: ["x", "2x^2+y"],
    start: [1, 1],
    view: [0.1, 3, -3, 6],
    equation: "y = 2x^2+Cx",
    constant: x`\frac yx-2x`,
    others: [
      [1, 2.2],
      [1, -0.6],
    ],
    answer: x`(C) $\dfrac1x$`,
    ways: [
      own(
        "Standard form, then the factor",
        "First divide by x. Then integrate P.",
        ["factor", EXP],
        [[x`\text{IF}`, "integrating factor"]],
        [
          ["Divide by x", x`$$\frac{dy}{dx}-\frac1xy = 2x$$`],
          [
            "Factor",
            x`$$\text{IF} = e^{-\int\frac{dx}{x}} = e^{-\log x} = \frac1x$$
Answer **(C)**.`,
          ],
        ],
        [
          [
            "Standard form",
            x`In front of $\frac{dy}{dx}$ must stand $1$. So divide by $x$:
$$\frac{dy}{dx}-\frac1xy = 2x$$`,
          ],
          ["Read P", x`$$P = -\frac1x$$`],
          ["Integrate P", x`$$-\int\frac{dx}{x} = -\log x = \log\frac1x$$`],
          [
            "Integrating factor",
            x`$$\text{IF} = e^{\log\frac1x} = \frac1x$$
Answer **(C)**.`,
          ],
        ],
      ),
    ],
  }),
  turned({
    n: 19,
    ask: x`The integrating factor of the differential equation $(1-y^2)\dfrac{dx}{dy}+yx = ay\quad(-1<y<1)$ is`,
    options: [
      x`(A) $\dfrac{1}{y^2-1}$`,
      x`(B) $\dfrac{1}{\sqrt{y^2-1}}$`,
      x`(C) $\dfrac{1}{1-y^2}$`,
      x`(D) $\dfrac{1}{\sqrt{1-y^2}}$`,
    ],
    topic: "The unknown function is x",
    title: "Example with a = 1",
    P: x`\frac{y}{1-y^2}`,
    Q: x`\frac{ay}{1-y^2}`,
    rest: { a: 1 },
    flow: ["y(a-x)", "1-y^2"],
    start: [2, 0],
    view: [-1, 3, -0.98, 0.98],
    equation: x`x = a+C\sqrt{1-y^2}`,
    constant: x`\frac{x-a}{\sqrt{1-y^2}}`,
    others: [
      [2.7, 0],
      [-0.4, 0],
    ],
    answer: x`(D) $\dfrac{1}{\sqrt{1-y^2}}$`,
    ways: [
      own(
        "Standard form, then the factor",
        "First divide by 1 − y². Then integrate the function in front of x.",
        ["factorY", EXP],
        [
          [x`\text{IF}`, "integrating factor"],
          ["a", "a fixed number"],
        ],
        [
          [
            "Divide by 1 − y²",
            x`$$\frac{dx}{dy}+\frac{y}{1-y^2}x = \frac{ay}{1-y^2}$$`,
          ],
          [
            "Integrate P₁",
            x`$$\int\frac{y\,dy}{1-y^2} = -\frac12\log(1-y^2)$$`,
          ],
          [
            "Factor",
            x`$$\text{IF} = (1-y^2)^{-\frac12} = \frac{1}{\sqrt{1-y^2}}$$
Answer **(D)**.`,
          ],
        ],
        [
          [
            "Which function is unknown?",
            x`There is $\frac{dx}{dy}$. So $x$ is the unknown function.`,
          ],
          [
            "Standard form",
            x`$$\frac{dx}{dy}+\frac{y}{1-y^2}x = \frac{ay}{1-y^2}$$`,
          ],
          [
            "Integrate P₁",
            x`Put $t = 1-y^2$, $dt = -2y\,dy$:
$$\int\frac{y\,dy}{1-y^2} = -\frac12\log(1-y^2)$$`,
          ],
          [
            "Integrating factor",
            x`$$\text{IF} = e^{-\frac12\log(1-y^2)} = (1-y^2)^{-\frac12}$$`,
          ],
          [
            "Write it with a root",
            x`$$\text{IF} = \frac{1}{\sqrt{1-y^2}}$$
Answer **(D)**.`,
          ],
        ],
      ),
    ],
  }),
];
