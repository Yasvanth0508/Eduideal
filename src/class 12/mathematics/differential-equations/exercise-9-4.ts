import type { Question } from "../shared/exercises";
import { homogeneous, linear, own, trip, type Pair, type Trip } from "./ways";

const x = String.raw;
const show = (tex: string) =>
  `Show that the differential equation is homogeneous and solve it:\n$$${tex}$$`;
const particular = (tex: string, start: string) =>
  `Find the particular solution of the differential equation that satisfies the given condition:\n$$${tex}$$\n$$${start}$$`;
const LOG: Pair = [
  x`\int\frac{f'}{f}\,dv = \log|f|+C`,
  "The top is the derivative of the bottom.",
];
const ADD: Pair = [x`\log a+\log b = \log(ab)`, "Logarithm of a product."];
const OFF: Pair = [x`\log u = w\ \Rightarrow\ u = e^w`, "e removes log."];
const RATIO: [string, string][] = [["v = y/x", x`\frac yx`]];
const go = (spec: Omit<Trip, "ray">): Question =>
  trip({ ray: true, cards: RATIO, ...spec });

export const questions94: Question[] = [
  go({
    n: 1,
    ask: show("(x^2+xy)\\,dy = (x^2+y^2)\\,dx"),
    topic: "All slopes on one line are equal",
    flow: ["x^2+xy", "x^2+y^2"],
    start: [2, 0.5],
    view: [0, 5, -2, 4],
    equation: x`(x-y)^2 = Cxe^{-\frac yx}`,
    constant: x`\frac{(x-y)^2e^{\frac yx}}{x}`,
    others: [
      [2, -0.8],
      [2, 1.3],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{x^2+y^2}{x^2+xy}`,
        same: x`\frac{\lambda^2x^2+\lambda^2y^2}{\lambda^2x^2+\lambda^2xy} = \frac{x^2+y^2}{x^2+xy}`,
        v: x`v+x\frac{dv}{dx} = \frac{1+v^2}{1+v}`,
        free: x`x\frac{dv}{dx} = \frac{1+v^2}{1+v}-v = \frac{1-v}{1+v}`,
        sep: x`\frac{1+v}{1-v}\,dv = \frac{dx}{x}`,
        left: [
          x`\int\left(\frac{2}{1-v}-1\right)dv`,
          x`-2\log|1-v|-v`,
          x`Write the top as $1+v = 2-(1-v)$.`,
        ],
        sum: x`-2\log|1-v|-v = \log|x|-\log|C|`,
        tidy: [
          [
            "Put the logarithms together",
            x`We may write the constant as $-\log|C|$.
$$\log\left|\frac{x(1-v)^2}{C}\right| = -v$$
$$x(1-v)^2 = Ce^{-v}$$`,
          ],
          [
            "Write y/x for v",
            x`$$x\cdot\frac{(x-y)^2}{x^2} = Ce^{-\frac yx}$$`,
          ],
        ],
        result: x`(x-y)^2 = Cxe^{-\frac yx}`,
        used: ["inv", ADD, OFF],
      }),
    ],
  }),
  go({
    n: 2,
    ask: show(x`y' = \frac{x+y}{x}`),
    topic: "The easiest case",
    flow: ["x", "x+y"],
    start: [1, 0],
    view: [0.1, 5, -3, 5],
    equation: x`y = x\log|x|+Cx`,
    constant: x`\frac yx-\log|x|`,
    others: [
      [1, -1],
      [1, 1],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{x+y}{x} = 1+\frac yx`,
        same: x`\frac{\lambda x+\lambda y}{\lambda x} = \frac{x+y}{x}`,
        v: x`v+x\frac{dv}{dx} = 1+v`,
        free: x`x\frac{dv}{dx} = 1`,
        sep: x`dv = \frac{dx}{x}`,
        left: [x`\int dv`, "v"],
        sum: x`v = \log|x|+C`,
        tidy: [["Write y/x for v", x`$$\frac yx = \log|x|+C$$`]],
        result: x`y = x\log|x|+Cx`,
        used: ["inv"],
      }),
      linear({
        form: x`\frac{dy}{dx}-\frac1xy = 1`,
        how: x`Take $\frac yx$ to the left side.`,
        P: x`-\frac1x`,
        Q: "1",
        sumP: x`-\int\frac{dx}{x} = -\log x`,
        IF: x`e^{-\log x} = \frac1x`,
        eq: x`y\cdot\frac1x = \int 1\cdot\frac1x\,dx+C`,
        inner: [
          ["Integrate the right side", x`$$\int\frac{dx}{x} = \log|x|$$`],
        ],
        got: x`\frac yx = \log|x|+C`,
        result: x`y = x\log|x|+Cx`,
        used: ["inv"],
      }),
    ],
  }),
  go({
    n: 3,
    ask: show("(x-y)\\,dy-(x+y)\\,dx = 0"),
    topic: "Boats that sail in a spiral",
    flow: ["x-y", "x+y"],
    start: [2, 0],
    view: [0, 5, -3, 4],
    equation: x`\tan^{-1}\frac yx = \frac12\log(x^2+y^2)+C`,
    constant: x`\tan^{-1}\frac yx-\frac12\log(x^2+y^2)`,
    others: [
      [1, 0],
      [3.4, 0],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{x+y}{x-y}`,
        same: x`\frac{\lambda x+\lambda y}{\lambda x-\lambda y} = \frac{x+y}{x-y}`,
        v: x`v+x\frac{dv}{dx} = \frac{1+v}{1-v}`,
        free: x`x\frac{dv}{dx} = \frac{1+v}{1-v}-v = \frac{1+v^2}{1-v}`,
        sep: x`\frac{1-v}{1+v^2}\,dv = \frac{dx}{x}`,
        left: [
          x`\int\frac{dv}{1+v^2}-\int\frac{v\,dv}{1+v^2}`,
          x`\tan^{-1}v-\frac12\log(1+v^2)`,
          "Split the fraction into two easy parts.",
        ],
        sum: x`\tan^{-1}v-\frac12\log(1+v^2) = \log|x|+C`,
        tidy: [
          [
            "Write y/x for v",
            x`$$\tan^{-1}\frac yx = \frac12\log\frac{x^2+y^2}{x^2}+\log|x|+C$$
$\log|x|$ is the same as $\frac12\log x^2$. So $x^2$ cancels.`,
          ],
        ],
        result: x`\tan^{-1}\frac yx = \frac12\log(x^2+y^2)+C`,
        used: ["atan", LOG, ADD],
      }),
    ],
  }),
  go({
    n: 4,
    ask: show("(x^2-y^2)\\,dx+2xy\\,dy = 0"),
    topic: "All paths are circles",
    flow: ["2xy", "y^2-x^2"],
    start: [2, 2],
    view: [-0.8, 6, -2.8, 2.8],
    round: true,
    equation: "x^2+y^2 = Cx",
    constant: x`\frac{x^2+y^2}{x}`,
    others: [
      [1, 1],
      [2.7, 2.7],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{y^2-x^2}{2xy}`,
        same: x`\frac{\lambda^2y^2-\lambda^2x^2}{2\lambda x\cdot\lambda y} = \frac{y^2-x^2}{2xy}`,
        v: x`v+x\frac{dv}{dx} = \frac{v^2-1}{2v}`,
        free: x`x\frac{dv}{dx} = \frac{v^2-1}{2v}-v = -\frac{1+v^2}{2v}`,
        sep: x`\frac{2v}{1+v^2}\,dv = -\frac{dx}{x}`,
        left: [
          x`\int\frac{2v}{1+v^2}\,dv`,
          x`\log(1+v^2)`,
          "$2v$ is the derivative of $1+v^2$.",
        ],
        right: [x`-\int\frac{dx}{x}`, x`-\log|x|`],
        sum: x`\log(1+v^2) = -\log|x|+\log|C|`,
        tidy: [
          ["Put the logarithms together", "$$x(1+v^2) = C$$"],
          ["Write y/x for v", x`$$x\cdot\frac{x^2+y^2}{x^2} = C$$`],
        ],
        result: "x^2+y^2 = Cx",
        used: ["inv", LOG, ADD],
      }),
    ],
  }),
  go({
    n: 5,
    ask: show(x`x^2\frac{dy}{dx} = x^2-2y^2+xy`),
    topic: "A special integral with v",
    flow: ["x^2", "x^2-2y^2+xy"],
    start: [1, 0],
    view: [0.1, 5, -1.6, 3.4],
    equation: x`\frac{1}{2\sqrt2}\log\left|\frac{x+\sqrt2y}{x-\sqrt2y}\right| = \log|x|+C`,
    constant: x`\frac{1}{2\sqrt2}\log\left|\frac{x+\sqrt2y}{x-\sqrt2y}\right|-\log|x|`,
    others: [
      [2, 0],
      [3.2, 0],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{x^2-2y^2+xy}{x^2}`,
        same: x`\frac{\lambda^2x^2-2\lambda^2y^2+\lambda^2xy}{\lambda^2x^2} = \frac{x^2-2y^2+xy}{x^2}`,
        v: x`v+x\frac{dv}{dx} = 1-2v^2+v`,
        free: x`x\frac{dv}{dx} = 1-2v^2`,
        sep: x`\frac{dv}{1-2v^2} = \frac{dx}{x}`,
        left: [
          x`\int\frac{dv}{1-(\sqrt2v)^2}`,
          x`\frac{1}{2\sqrt2}\log\left|\frac{1+\sqrt2v}{1-\sqrt2v}\right|`,
          x`Put $t = \sqrt2v$. This brings the factor $\frac{1}{\sqrt2}$. Then use the formula with $a = 1$.`,
        ],
        sum: x`\frac{1}{2\sqrt2}\log\left|\frac{1+\sqrt2v}{1-\sqrt2v}\right| = \log|x|+C`,
        tidy: [
          [
            "Write y/x for v",
            x`Multiply top and bottom of the fraction with $x$:
$$\frac{1+\sqrt2\frac yx}{1-\sqrt2\frac yx} = \frac{x+\sqrt2y}{x-\sqrt2y}$$`,
          ],
        ],
        result: x`\frac{1}{2\sqrt2}\log\left|\frac{x+\sqrt2y}{x-\sqrt2y}\right| = \log|x|+C`,
        used: ["logB", "inv"],
      }),
    ],
  }),
  go({
    n: 6,
    ask: show(x`x\,dy-y\,dx = \sqrt{x^2+y^2}\,dx`),
    topic: "A root with x² + y²",
    flow: ["x", x`y+\sqrt{x^2+y^2}`],
    start: [2, 0.75],
    view: [0.1, 5, -2.5, 5],
    equation: x`y+\sqrt{x^2+y^2} = Cx^2`,
    constant: x`\frac{y+\sqrt{x^2+y^2}}{x^2}`,
    others: [
      [2, -0.6],
      [1.3, 1.5],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{y+\sqrt{x^2+y^2}}{x}`,
        same: x`\frac{\lambda y+\sqrt{\lambda^2x^2+\lambda^2y^2}}{\lambda x} = \frac{y+\sqrt{x^2+y^2}}{x}`,
        v: x`v+x\frac{dv}{dx} = v+\sqrt{1+v^2}`,
        free: x`x\frac{dv}{dx} = \sqrt{1+v^2}`,
        sep: x`\frac{dv}{\sqrt{1+v^2}} = \frac{dx}{x}`,
        left: [
          x`\int\frac{dv}{\sqrt{1+v^2}}`,
          x`\log\left|v+\sqrt{1+v^2}\right|`,
        ],
        sum: x`\log\left|v+\sqrt{1+v^2}\right| = \log|x|+\log|C|`,
        tidy: [
          ["Remove the logarithms", x`$$v+\sqrt{1+v^2} = Cx$$`],
          ["Write y/x for v", x`$$\frac{y+\sqrt{x^2+y^2}}{x} = Cx$$`],
        ],
        result: x`y+\sqrt{x^2+y^2} = Cx^2`,
        used: ["rootP", "inv", ADD],
      }),
    ],
  }),
  go({
    n: 7,
    ask: show(
      x`\left\{x\cos\frac yx+y\sin\frac yx\right\}y\,dx$$
$$= \left\{y\sin\frac yx-x\cos\frac yx\right\}x\,dy`,
    ),
    topic: "Long, but only y/x inside",
    flow: [
      x`-x(y\sin\frac yx-x\cos\frac yx)`,
      x`-y(x\cos\frac yx+y\sin\frac yx)`,
    ],
    start: [2, 1],
    view: [0.4, 5, 0, 4],
    equation: x`xy\cos\left(\frac yx\right) = C`,
    constant: x`xy\cos\left(\frac yx\right)`,
    others: [
      [2, 0.5],
      [3, 1.6],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{y\left(x\cos\frac yx+y\sin\frac yx\right)}{x\left(y\sin\frac yx-x\cos\frac yx\right)}`,
        same: x`\cos\frac{\lambda y}{\lambda x} = \cos\frac yx,\quad\frac{\lambda y\cdot\lambda x}{\lambda x\cdot\lambda x} = \frac yx`,
        v: x`v+x\frac{dv}{dx} = \frac{v(\cos v+v\sin v)}{v\sin v-\cos v}`,
        free: x`x\frac{dv}{dx} = \frac{2v\cos v}{v\sin v-\cos v}`,
        sep: x`\frac{v\sin v-\cos v}{v\cos v}\,dv = \frac{2\,dx}{x}`,
        left: [
          x`\int\left(\tan v-\frac1v\right)dv`,
          x`-\log|\cos v|-\log|v|`,
          "Split the fraction into two parts.",
        ],
        right: [x`\int\frac{2\,dx}{x}`, x`2\log|x|`],
        sum: x`-\log|v\cos v| = \log x^2-\log|C|`,
        tidy: [
          [
            "Put the logarithms together",
            x`We may write the constant as $-\log|C|$.
$$x^2v\cos v = C$$`,
          ],
          ["Write y/x for v", x`$$x^2\cdot\frac yx\cos\frac yx = C$$`],
        ],
        result: x`xy\cos\left(\frac yx\right) = C`,
        used: ["tan", "inv", ADD],
      }),
    ],
  }),
  go({
    n: 8,
    ask: show(x`x\frac{dy}{dx}-y+x\sin\left(\frac yx\right) = 0`),
    topic: "Cosecant with v",
    flow: ["x", x`y-x\sin\frac yx`],
    start: [1, 1.5],
    view: [0.1, 6, 0, 5],
    equation: x`x\left[1-\cos\left(\frac yx\right)\right] = C\sin\left(\frac yx\right)`,
    constant: x`\frac{x(1-\cos\frac yx)}{\sin\frac yx}`,
    others: [
      [1, 0.7],
      [1, 2.3],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac yx-\sin\left(\frac yx\right)`,
        same: x`\frac{\lambda y}{\lambda x}-\sin\frac{\lambda y}{\lambda x} = \frac yx-\sin\frac yx`,
        v: x`v+x\frac{dv}{dx} = v-\sin v`,
        free: x`x\frac{dv}{dx} = -\sin v`,
        sep: x`\text{cosec}\,v\,dv = -\frac{dx}{x}`,
        left: [x`\int\text{cosec}\,v\,dv`, x`\log|\text{cosec}\,v-\cot v|`],
        right: [x`-\int\frac{dx}{x}`, x`-\log|x|`],
        sum: x`\log|\text{cosec}\,v-\cot v| = -\log|x|+\log|C|`,
        tidy: [
          [
            "Remove the logarithms",
            x`$$x(\text{cosec}\,v-\cot v) = C$$
$$x\cdot\frac{1-\cos v}{\sin v} = C$$`,
          ],
        ],
        result: x`x\left[1-\cos\left(\frac yx\right)\right] = C\sin\left(\frac yx\right)`,
        used: [
          [
            x`\int\text{cosec}\,v\,dv = \log|\text{cosec}\,v-\cot v|+C`,
            "Integral of the cosecant.",
          ],
          "inv",
          ADD,
        ],
      }),
    ],
  }),
  go({
    n: 9,
    ask: show(x`y\,dx+x\log\left(\frac yx\right)dy-2x\,dy = 0`),
    topic: "A logarithm of v",
    flow: [x`x(2-\log\frac yx)`, "y"],
    start: [1, 1],
    view: [0.1, 4, 0.1, 6],
    equation: x`Cy = \log\left|\frac yx\right|-1`,
    constant: x`\frac{\log\left|\frac yx\right|-1}{y}`,
    others: [
      [2, 1],
      [0.5, 2],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{y}{2x-x\log\frac yx}`,
        same: x`\frac{\lambda y}{2\lambda x-\lambda x\log\frac{\lambda y}{\lambda x}} = \frac{y}{2x-x\log\frac yx}`,
        v: x`v+x\frac{dv}{dx} = \frac{v}{2-\log v}`,
        free: x`x\frac{dv}{dx} = \frac{v(\log v-1)}{2-\log v}`,
        sep: x`\frac{2-\log v}{v(\log v-1)}\,dv = \frac{dx}{x}`,
        left: [
          x`\int\left(\frac{1}{t-1}-1\right)dt`,
          x`\log|\log v-1|-\log|v|`,
          x`Put $t = \log v$, then $dt = \frac{dv}{v}$. On top write $2-t = 1-(t-1)$.`,
        ],
        sum: x`\log|\log v-1|-\log|v| = \log|x|+\log|C|`,
        tidy: [
          [
            "Remove the logarithms",
            x`$$\frac{\log v-1}{v} = Cx$$
$$\log v-1 = Cvx$$`,
          ],
          ["Write y/x for v", x`$vx$ is $y$.`],
        ],
        result: x`Cy = \log\left|\frac yx\right|-1`,
        used: ["swap", "inv", ADD],
      }),
    ],
  }),
  go({
    n: 10,
    ask: show(
      x`\left(1+e^{\frac xy}\right)dx+e^{\frac xy}\left(1-\frac xy\right)dy = 0`,
    ),
    topic: "Here x/y is the clever choice",
    flow: [x`-e^{\frac xy}(1-\frac xy)`, x`1+e^{\frac xy}`],
    start: [0, 2],
    view: [-3, 3.2, 0.2, 4],
    equation: x`x+ye^{\frac xy} = C`,
    constant: x`x+ye^{\frac xy}`,
    cards: [["v = x/y", x`\frac xy`]],
    others: [
      [0, 1],
      [0, 3],
    ],
    note: "Orange line: x/y is the same number everywhere on it. So all orange slopes are parallel.",
    ways: [
      homogeneous({
        turned: true,
        F: x`\frac{dx}{dy} = \frac{-e^{\frac xy}\left(1-\frac xy\right)}{1+e^{\frac xy}}`,
        same: x`\frac{\lambda x}{\lambda y} = \frac xy`,
        v: x`v+y\frac{dv}{dy} = \frac{-e^v(1-v)}{1+e^v}`,
        free: x`y\frac{dv}{dy} = -\frac{v+e^v}{1+e^v}`,
        sep: x`\frac{1+e^v}{v+e^v}\,dv = -\frac{dy}{y}`,
        left: [
          x`\int\frac{1+e^v}{v+e^v}\,dv`,
          x`\log|v+e^v|`,
          "The top is the derivative of the bottom.",
        ],
        right: [x`-\int\frac{dy}{y}`, x`-\log|y|`],
        sum: x`\log|v+e^v| = -\log|y|+\log|C|`,
        tidy: [
          ["Remove the logarithms", "$$y(v+e^v) = C$$"],
          ["Write x/y for v", x`$$y\left(\frac xy+e^{\frac xy}\right) = C$$`],
        ],
        result: x`x+ye^{\frac xy} = C`,
        used: [LOG, ADD],
      }),
    ],
  }),
  go({
    n: 11,
    ask: particular(
      "(x+y)\\,dy+(x-y)\\,dx = 0",
      x`y = 1\ \text{ when }\ x = 1`,
    ),
    topic: "A spiral through (1, 1)",
    flow: ["x+y", "y-x"],
    start: [1, 1],
    view: [0, 3.2, -2, 2.4],
    flag: "(1, 1)",
    equation: x`\log(x^2+y^2)+2\tan^{-1}\frac yx = \frac{\pi}{2}+\log 2`,
    others: [
      [0.6, 0.6],
      [1.6, 1.6],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{y-x}{y+x}`,
        same: x`\frac{\lambda y-\lambda x}{\lambda y+\lambda x} = \frac{y-x}{y+x}`,
        v: x`v+x\frac{dv}{dx} = \frac{v-1}{v+1}`,
        free: x`x\frac{dv}{dx} = \frac{v-1}{v+1}-v = -\frac{1+v^2}{1+v}`,
        sep: x`\frac{1+v}{1+v^2}\,dv = -\frac{dx}{x}`,
        left: [
          x`\int\frac{dv}{1+v^2}+\int\frac{v\,dv}{1+v^2}`,
          x`\tan^{-1}v+\frac12\log(1+v^2)`,
        ],
        right: [x`-\int\frac{dx}{x}`, x`-\log|x|`],
        sum: x`\tan^{-1}v+\frac12\log(1+v^2) = -\log|x|+C`,
        tidy: [
          [
            "Write y/x for v",
            x`$\log|x|$ is $\frac12\log x^2$. So $x^2$ cancels:
$$\tan^{-1}\frac yx+\frac12\log(x^2+y^2) = C$$`,
          ],
        ],
        start: {
          at: x`x = 1,\quad y = 1`,
          put: x`\tan^{-1}1+\frac12\log 2 = C`,
          C: x`C = \frac{\pi}{4}+\frac12\log 2`,
        },
        result: x`\log(x^2+y^2)+2\tan^{-1}\frac yx = \frac{\pi}{2}+\log 2`,
        used: ["atan", LOG, ADD],
      }),
    ],
  }),
  go({
    n: 12,
    ask: particular(
      "x^2\\,dy+(xy+y^2)\\,dx = 0",
      x`y = 1\ \text{ when }\ x = 1`,
    ),
    topic: "Partial fractions with v",
    flow: ["x^2", "-(xy+y^2)"],
    start: [1, 1],
    view: [0.6, 4, 0, 3.2],
    flag: "(1, 1)",
    equation: "y+2x = 3x^2y",
    others: [
      [1, 0.4],
      [1.4, 1.6],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = -\frac{xy+y^2}{x^2}`,
        same: x`\frac{\lambda^2xy+\lambda^2y^2}{\lambda^2x^2} = \frac{xy+y^2}{x^2}`,
        v: x`v+x\frac{dv}{dx} = -v-v^2`,
        free: x`x\frac{dv}{dx} = -v(v+2)`,
        sep: x`\frac{dv}{v(v+2)} = -\frac{dx}{x}`,
        left: [
          x`\frac12\int\left(\frac1v-\frac{1}{v+2}\right)dv`,
          x`\frac12\log\left|\frac{v}{v+2}\right|`,
          "Partial fractions.",
        ],
        right: [x`-\int\frac{dx}{x}`, x`-\log|x|`],
        sum: x`\frac12\log\left|\frac{v}{v+2}\right| = -\log|x|+C_1`,
        tidy: [
          [
            "Remove the logarithms",
            x`Multiply with $2$. $C$ is a new name for the constant.
$$\frac{x^2v}{v+2} = C$$`,
          ],
          ["Write y/x for v", x`$$\frac{x^2y}{y+2x} = C$$`],
        ],
        start: {
          at: x`x = 1,\quad y = 1`,
          put: x`\frac{1}{1+2} = C`,
          C: x`C = \frac13`,
        },
        result: "y+2x = 3x^2y",
        used: ["inv", ADD],
        letters: [["C_1", "the first constant"]],
      }),
    ],
  }),
  go({
    n: 13,
    ask: particular(
      x`\left[x\sin^2\left(\frac yx\right)-y\right]dx+x\,dy = 0`,
      x`y = \frac{\pi}{4}\ \text{ when }\ x = 1`,
    ),
    topic: "A cotangent of v",
    flow: ["x", x`y-x\sin^2\frac yx`],
    start: [1, 0.785398163],
    view: [0.2, 4, 0, 2.4],
    flag: "(1, π/4)",
    equation: x`\cot\left(\frac yx\right) = \log|ex|`,
    others: [
      [1, 0.4],
      [1, 1.3],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac yx-\sin^2\left(\frac yx\right)`,
        same: x`\frac{\lambda y}{\lambda x}-\sin^2\frac{\lambda y}{\lambda x} = \frac yx-\sin^2\frac yx`,
        v: x`v+x\frac{dv}{dx} = v-\sin^2v`,
        free: x`x\frac{dv}{dx} = -\sin^2v`,
        sep: x`-\text{cosec}^2v\,dv = \frac{dx}{x}`,
        left: [x`-\int\text{cosec}^2v\,dv`, x`\cot v`],
        sum: x`\cot v = \log|x|+C`,
        tidy: [["Write y/x for v", x`$$\cot\frac yx = \log|x|+C$$`]],
        start: {
          at: x`x = 1,\quad y = \frac{\pi}{4}`,
          put: x`\cot\frac{\pi}{4} = \log 1+C`,
          C: "C = 1",
        },
        result: x`\cot\left(\frac yx\right) = \log|x|+1 = \log|ex|`,
        used: [
          "csc2",
          "inv",
          [x`1 = \log e`, "So the 1 goes into the logarithm."],
        ],
      }),
    ],
  }),
  go({
    n: 14,
    ask: particular(
      x`\frac{dy}{dx}-\frac yx+\text{cosec}\left(\frac yx\right) = 0`,
      x`y = 0\ \text{ when }\ x = 1`,
    ),
    topic: "A cosine of v",
    flow: [x`x\sin\frac yx`, x`y\sin\frac yx-x`],
    start: [1, 0],
    view: [0.16, 1.5, -1, 1.2],
    flag: "(1, 0)",
    equation: x`\cos\left(\frac yx\right) = \log|ex|`,
    others: [
      [0.7, 0],
      [1.3, 0],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac yx-\text{cosec}\left(\frac yx\right)`,
        same: x`\frac{\lambda y}{\lambda x}-\text{cosec}\frac{\lambda y}{\lambda x} = \frac yx-\text{cosec}\frac yx`,
        v: x`v+x\frac{dv}{dx} = v-\text{cosec}\,v`,
        free: x`x\frac{dv}{dx} = -\text{cosec}\,v`,
        sep: x`-\sin v\,dv = \frac{dx}{x}`,
        left: [x`-\int\sin v\,dv`, x`\cos v`],
        sum: x`\cos v = \log|x|+C`,
        tidy: [["Write y/x for v", x`$$\cos\frac yx = \log|x|+C$$`]],
        start: {
          at: x`x = 1,\quad y = 0`,
          put: x`\cos 0 = \log 1+C`,
          C: "C = 1",
        },
        result: x`\cos\left(\frac yx\right) = \log|x|+1 = \log|ex|`,
        used: [
          "sin",
          "inv",
          [x`1 = \log e`, "So the 1 goes into the logarithm."],
        ],
      }),
    ],
  }),
  go({
    n: 15,
    ask: particular(
      x`2xy+y^2-2x^2\frac{dy}{dx} = 0`,
      x`y = 2\ \text{ when }\ x = 1`,
    ),
    topic: "A power of v",
    flow: ["2x^2", "2xy+y^2"],
    start: [1, 2],
    view: [0.05, 2.2, 0, 8],
    flag: "(1, 2)",
    equation: x`y = \frac{2x}{1-\log|x|}`,
    others: [
      [1, 1],
      [1, 3.6],
    ],
    ways: [
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{2xy+y^2}{2x^2}`,
        same: x`\frac{2\lambda^2xy+\lambda^2y^2}{2\lambda^2x^2} = \frac{2xy+y^2}{2x^2}`,
        v: x`v+x\frac{dv}{dx} = v+\frac{v^2}{2}`,
        free: x`x\frac{dv}{dx} = \frac{v^2}{2}`,
        sep: x`\frac{2\,dv}{v^2} = \frac{dx}{x}`,
        left: [x`\int\frac{2\,dv}{v^2}`, x`-\frac2v`],
        sum: x`-\frac2v = \log|x|+C`,
        tidy: [["Write y/x for v", x`$$-\frac{2x}{y} = \log|x|+C$$`]],
        start: {
          at: x`x = 1,\quad y = 2`,
          put: x`-\frac22 = \log 1+C`,
          C: "C = -1",
        },
        result: x`y = \frac{2x}{1-\log|x|}`,
        after: x`Here $x\ne 0$ and $x\ne e$.`,
        used: ["power", "inv"],
      }),
    ],
  }),
  go({
    n: 16,
    ask: x`A homogeneous differential equation of the form $\dfrac{dx}{dy} = h\left(\dfrac xy\right)$ can be solved by making the substitution`,
    options: ["(A) $y = vx$", "(B) $v = yx$", "(C) $x = vy$", "(D) $x = v$"],
    topic: "Which letter is on top?",
    title: "Example: dx/dy = x/y + 1",
    flow: ["x+y", "y"],
    start: [0, 1],
    view: [-2, 5, 0.1, 4],
    equation: x`\frac xy = \log|y|+C`,
    constant: x`\frac xy-\log|y|`,
    cards: [["v = x/y", x`\frac xy`]],
    others: [
      [-1, 1],
      [1.4, 1],
    ],
    note: "Example dx/dy = x/y + 1. On the orange line x/y is always the same number.",
    answer: "(C) $x = vy$",
    ways: [
      own(
        "Look at the fraction",
        x`The equation depends on $\frac xy$. So $v$ must be $\frac xy$.`,
        ["homogY"],
        [["h", "any function of x/y"]],
        [
          ["What is inside h?", x`$$\frac xy = v$$`],
          ["Make x free", "$$x = vy$$\nAnswer **(C)**."],
        ],
        [
          [
            "What is inside h?",
            x`Only the fraction $\frac xy$. We want one letter for it.`,
          ],
          ["Name it v", x`$$v = \frac xy$$`],
          ["Make x free", "$$x = vy$$"],
          [
            "Why is this good?",
            x`$$\frac{dx}{dy} = v+y\frac{dv}{dy}$$
$$v+y\frac{dv}{dy} = h(v)$$
Now we can separate $v$ and $y$. Answer **(C)**.`,
          ],
        ],
      ),
    ],
  }),
  go({
    n: 17,
    ask: "Which of the following is a homogeneous differential equation?",
    options: [
      "(A) $(4x+6y+5)\\,dy-(3y+2x+4)\\,dx = 0$",
      "(B) $(xy)\\,dx-(x^3+y^3)\\,dy = 0$",
      "(C) $(x^3+2y^2)\\,dx+2xy\\,dy = 0$",
      "(D) $y^2\\,dx+(x^2-xy-y^2)\\,dy = 0$",
    ],
    topic: "All parts need the same power",
    title: "Equation (D)",
    flow: ["x^2-xy-y^2", "-y^2"],
    start: [3, 1],
    view: [0.2, 5, 0, 4],
    equation: x`\frac{y^2(x-y)}{x+y} = C`,
    constant: x`\frac{y^2(x-y)}{x+y}`,
    others: [
      [3, 0.5],
      [3, 1.7],
    ],
    answer: "(D) $y^2\\,dx+(x^2-xy-y^2)\\,dy = 0$",
    ways: [
      own(
        "Count the powers",
        "In a homogeneous equation every part has the same total power.",
        [
          [
            x`F(\lambda x,\lambda y) = F(x,y)`,
            "The factor λ must cancel in the slope.",
          ],
        ],
        [[x`\lambda`, "any factor (say: lambda)"]],
        [
          [
            "Look at A, B and C",
            "(A) has numbers without a letter. (B) has the powers $2$ and $3$. (C) has the powers $3$ and $2$.",
          ],
          [
            "Look at D",
            "$y^2,\\ x^2,\\ xy,\\ y^2$: every part has the power $2$. Answer **(D)**.",
          ],
        ],
        [
          [
            "The rule",
            "$x^2$, $xy$ and $y^2$ have the total power $2$. If all parts have the same power, $\\lambda$ cancels.",
          ],
          [
            "(A)",
            "$4x$ has the power $1$, but $5$ has the power $0$. Not homogeneous.",
          ],
          [
            "(B)",
            "$xy$ has the power $2$, but $x^3$ has the power $3$. Not homogeneous.",
          ],
          [
            "(C)",
            "$x^3$ has the power $3$, but $2y^2$ has the power $2$. Not homogeneous.",
          ],
          [
            "(D)",
            x`Every part has the power $2$:
$$\frac{dy}{dx} = \frac{-\lambda^2y^2}{\lambda^2(x^2-xy-y^2)}$$
$\lambda^2$ cancels. Answer **(D)**.`,
          ],
        ],
      ),
    ],
  }),
];
