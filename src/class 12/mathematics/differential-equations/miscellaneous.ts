import type { Part, Question } from "../shared/exercises";
import { hill } from "../shared/hill";
import { check } from "./check";
import { sail } from "./2d-frames/sail";
import {
  floors,
  homogeneous,
  linear,
  own,
  separate,
  trip,
  withStory,
  type Pair,
} from "./ways";

const x = String.raw;
const LOG: Pair = [
  x`\int\frac{f'}{f}\,dx = \log|f|+C`,
  "The top is the derivative of the bottom.",
];
const EXP: Pair = [x`e^{\log u} = u`, "e and log cancel."];
const YES = "Yes, the function is a solution.";
const verify = (y: string, equation: string) => `$$${y}$$\n$$${equation}$$`;

const parts2: Part[] = [
  {
    label: "(i)",
    ask: verify(
      "xy = ae^x+be^{-x}+x^2",
      x`x\frac{d^2y}{dx^2}+2\frac{dy}{dx}-xy+x^2-2 = 0`,
    ),
    ...withStory(
      hill({
        title: "a = 1 and b = 1",
        y: x`\frac{e^x+e^{-x}+x^2}{x}`,
        dy: x`\frac{e^x-e^{-x}+2x}{x}-\frac{e^x+e^{-x}+x^2}{x^2}`,
        x: [0.6, 3],
        panel: {
          kind: "bars",
          rows: [
            ["xy″ + 2y′", "e^x+e^{-x}+2"],
            ["xy − x² + 2", "e^x+e^{-x}+x^2-x^2+2"],
          ],
          same: "both sides are equal",
        },
      }),
      [
        check({
          equation: x`x\frac{d^2y}{dx^2}+2\frac{dy}{dx} = xy-x^2+2`,
          derive: [
            [
              "First derivative of both sides",
              x`$$y+x\frac{dy}{dx} = ae^x-be^{-x}+2x$$`,
            ],
            [
              "Second derivative of both sides",
              x`$$2\frac{dy}{dx}+x\frac{d^2y}{dx^2} = ae^x+be^{-x}+2$$`,
            ],
          ],
          left: x`x\frac{d^2y}{dx^2}+2\frac{dy}{dx} = ae^x+be^{-x}+2`,
          right: "xy-x^2+2 = ae^x+be^{-x}+2",
          used: [["(xy)' = y+xy'", "Product rule."]],
          letters: [["a,\\ b", "any fixed numbers"]],
        }),
      ],
      YES,
    ),
  },
  {
    label: "(ii)",
    ask: verify(
      x`y = e^x(a\cos x+b\sin x)`,
      x`\frac{d^2y}{dx^2}-2\frac{dy}{dx}+2y = 0`,
    ),
    ...withStory(
      hill({
        title: "a = 1 and b = 1",
        y: x`e^x(\cos x+\sin x)`,
        dy: x`2e^x\cos x`,
        x: [-2, 2.3],
        panel: {
          kind: "bars",
          rows: [
            ["y″", x`2e^x(\cos x-\sin x)`],
            ["−2y′", x`-4e^x\cos x`],
            ["2y", x`2e^x(\cos x+\sin x)`],
          ],
          total: ["sum", x`2e^x(\cos x-\sin x)-4e^x\cos x+2e^x(\cos x+\sin x)`],
          goal: 0,
        },
      }),
      [
        check({
          equation: x`\frac{d^2y}{dx^2}-2\frac{dy}{dx}+2y = 0`,
          derive: [
            [
              "First derivative (product rule)",
              x`$$y' = y+e^x(-a\sin x+b\cos x)$$
So the last part is $y'-y$.`,
            ],
            [
              "Second derivative",
              x`$$y'' = y'+(y'-y)-y$$
$$y'' = 2y'-2y$$`,
            ],
          ],
          left: "y''-2y'+2y = (2y'-2y)-2y'+2y = 0",
          right: "0",
          used: [["(uv)' = u'v+uv'", "Product rule."]],
          letters: [["a,\\ b", "any fixed numbers"]],
          extra: [
            [
              "Where does −y come from?",
              x`The derivative of $-a\sin x+b\cos x$ is $-(a\cos x+b\sin x)$. Times $e^x$ this is $-y$.`,
            ],
          ],
        }),
      ],
      YES,
    ),
  },
  {
    label: "(iii)",
    ask: verify(x`y = x\sin 3x`, x`\frac{d^2y}{dx^2}+9y-6\cos 3x = 0`),
    ...withStory(
      hill({
        title: "y = x sin 3x",
        y: x`x\sin 3x`,
        dy: x`\sin 3x+3x\cos 3x`,
        x: [0, 4],
        panel: {
          kind: "bars",
          rows: [
            ["y″", x`6\cos 3x-9x\sin 3x`],
            ["9y", x`9x\sin 3x`],
            ["−6 cos 3x", x`-6\cos 3x`],
          ],
          total: ["sum", x`6\cos 3x-9x\sin 3x+9x\sin 3x-6\cos 3x`],
          goal: 0,
        },
      }),
      [
        check({
          equation: x`\frac{d^2y}{dx^2}+9y-6\cos 3x = 0`,
          derive: [
            ["First derivative", x`$$y' = \sin 3x+3x\cos 3x$$`],
            [
              "Second derivative",
              x`$$y'' = 3\cos 3x+3\cos 3x-9x\sin 3x$$
$$y'' = 6\cos 3x-9x\sin 3x$$`,
            ],
          ],
          left: x`(6\cos 3x-9x\sin 3x)+9x\sin 3x-6\cos 3x = 0`,
          right: "0",
          used: [
            ["(uv)' = u'v+uv'", "Product rule."],
            [x`(\sin 3x)' = 3\cos 3x`, "Chain rule: the inside gives 3."],
          ],
        }),
      ],
      YES,
    ),
  },
  {
    label: "(iv)",
    ask: verify(x`x^2 = 2y^2\log y`, x`(x^2+y^2)\frac{dy}{dx}-xy = 0`),
    ...withStory(
      sail({
        title: "x² = 2y² log y",
        flow: ["x^2+y^2", "xy"],
        start: [2.3548200450309493, 2],
        view: [-4, 4, 0.2, 4],
        equation: x`x^2 = 2y^2\log y`,
        others: [
          [0, 0.6],
          [0, 1.6],
        ],
        cards: [
          ["x²", "x^2"],
          ["2y² log y", x`2y^2\log y`],
        ],
        same: [0, 1],
        note: "The boat always follows the slopes of the differential equation. Its path is exactly the given curve.",
      }),
      [
        check({
          equation: x`(x^2+y^2)\frac{dy}{dx} = xy`,
          derive: [
            [
              "Derivative of both sides",
              x`$$2x = \left(4y\log y+2y\right)\frac{dy}{dx}$$
$$x = (2y\log y+y)\frac{dy}{dx}$$`,
            ],
            ["Multiply with y", x`$$xy = (2y^2\log y+y^2)\frac{dy}{dx}$$`],
          ],
          left: x`(x^2+y^2)\frac{dy}{dx} = (2y^2\log y+y^2)\frac{dy}{dx}`,
          right: x`xy = (2y^2\log y+y^2)\frac{dy}{dx}`,
          used: [
            [x`(\log y)' = \frac{y'}{y}`, "Chain rule."],
            ["(uv)' = u'v+uv'", "Product rule."],
          ],
          extra: [
            [
              "Why is this the same?",
              x`$2y^2\log y$ is exactly $x^2$, because of the given function.`,
            ],
          ],
        }),
      ],
      YES,
    ),
  },
];

export const questionsMisc9: Question[] = [
  {
    n: 1,
    ask: "For each of the differential equations, find its order and degree (if defined).",
    topic: "Go up in the house",
    parts: [
      {
        label: "(i)",
        ask: x`$$\frac{d^2y}{dx^2}+5x\left(\frac{dy}{dx}\right)^2-6y = \log x$$`,
        ...floors({
          title: "The square is on a lower floor",
          equation: "y″ + 5x (y′)² − 6y = log x",
          lamps: { 0: "−6y", 1: "5x (y′)²", 2: "y″" },
          order: 2,
          degree: 1,
          high: x`\frac{d^2y}{dx^2}`,
          list: x`\frac{dy}{dx},\ \frac{d^2y}{dx^2}`,
          why: x`$\frac{d^2y}{dx^2}$ has the power $1$. The square belongs to a lower derivative. So the degree is $1$.`,
          kid: 1,
        }),
      },
      {
        label: "(ii)",
        ask: x`$$\left(\frac{dy}{dx}\right)^3-4\left(\frac{dy}{dx}\right)^2+7y = \sin x$$`,
        ...floors({
          title: "Two powers of the same derivative",
          equation: "(y′)³ − 4(y′)² + 7y = sin x",
          lamps: { 0: "7y", 1: "(y′)³ and −4(y′)²" },
          order: 1,
          degree: 3,
          high: x`\frac{dy}{dx}`,
          list: x`\frac{dy}{dx}`,
          why: x`$\frac{dy}{dx}$ has the powers $3$ and $2$. The larger one counts. So the degree is $3$.`,
          kid: 2,
        }),
      },
      {
        label: "(iii)",
        ask: x`$$\frac{d^4y}{dx^4}-\sin\left(\frac{d^3y}{dx^3}\right) = 0$$`,
        ...floors({
          title: "A derivative inside a sine",
          equation: "y⁗ − sin (y‴) = 0",
          lamps: { 3: "sin (y‴)", 4: "y⁗" },
          order: 4,
          degree: null,
          locked: "sin (y‴)",
          high: x`\frac{d^4y}{dx^4}`,
          list: x`\frac{d^3y}{dx^3},\ \frac{d^4y}{dx^4}`,
          why: x`$\frac{d^3y}{dx^3}$ is inside a **sine**. So the degree is not defined.`,
          kid: 3,
        }),
      },
    ],
  },
  {
    n: 2,
    ask: "Verify that the given function (implicit or explicit) is a solution of the corresponding differential equation.",
    topic: "Put it into the equation",
    parts: parts2,
  },
  trip({
    n: 3,
    ask: "Prove that $x^2-y^2 = c(x^2+y^2)^2$ is the general solution of the differential equation\n$$(x^3-3xy^2)\\,dx = (y^3-3x^2y)\\,dy$$\nwhere $c$ is a parameter.",
    topic: "Remove c, and the equation comes out",
    flow: ["y^3-3x^2y", "x^3-3xy^2"],
    start: [1.6, 0.6],
    view: [0, 3, -1.6, 1.6],
    ray: true,
    letter: "c",
    equation: "x^2-y^2 = C(x^2+y^2)^2",
    constant: x`\frac{x^2-y^2}{(x^2+y^2)^2}`,
    others: [
      [1, 0.3],
      [2.4, 0.5],
    ],
    answer: "Proved",
    ways: [
      own(
        "Derivative, then remove c",
        "Take the derivative of both sides. Then put in the value of c.",
        [
          ["(u^2)' = 2u\\cdot u'", "Chain rule."],
          [
            x`c = \frac{x^2-y^2}{(x^2+y^2)^2}`,
            "The given function, solved for c.",
          ],
        ],
        [["c", "any fixed number (parameter)"]],
        [
          [
            "Derivative of both sides, divided by 2",
            x`$$x-yy' = 2c(x^2+y^2)(x+yy')$$`,
          ],
          ["Put in c", x`$$(x-yy')(x^2+y^2) = 2(x^2-y^2)(x+yy')$$`],
          [
            "Sort the parts with y′",
            x`$$x(3y^2-x^2) = yy'(3x^2-y^2)$$
$$(x^3-3xy^2)\,dx = (y^3-3x^2y)\,dy$$`,
          ],
        ],
        [
          ["Derivative of both sides", x`$$2x-2yy' = 2c(x^2+y^2)(2x+2yy')$$`],
          ["Divide by 2", x`$$x-yy' = 2c(x^2+y^2)(x+yy')$$`],
          ["Find c from the function", x`$$c = \frac{x^2-y^2}{(x^2+y^2)^2}$$`],
          [
            "Put it in, and remove the fraction",
            x`$$(x-yy')(x^2+y^2) = 2(x^2-y^2)(x+yy')$$`,
          ],
          [
            "Parts without y′ to the left side",
            x`$$x(x^2+y^2)-2x(x^2-y^2)$$
$$= x(3y^2-x^2)$$`,
          ],
          [
            "Parts with y′ to the right side",
            x`$$yy'\left[2(x^2-y^2)+(x^2+y^2)\right]$$
$$= yy'(3x^2-y^2)$$`,
          ],
          [
            "Multiply both sides with −1",
            x`$$x^3-3xy^2 = (y^3-3x^2y)\frac{dy}{dx}$$
This is the given equation. There is one free constant $c$, and the order is $1$. So it is the general solution.`,
          ],
        ],
      ),
      homogeneous({
        F: x`\frac{dy}{dx} = \frac{x^3-3xy^2}{y^3-3x^2y}`,
        same: x`\frac{\lambda^3(x^3-3xy^2)}{\lambda^3(y^3-3x^2y)} = \frac{x^3-3xy^2}{y^3-3x^2y}`,
        v: x`v+x\frac{dv}{dx} = \frac{1-3v^2}{v^3-3v}`,
        free: x`x\frac{dv}{dx} = \frac{1-v^4}{v^3-3v}`,
        sep: x`\frac{v^3-3v}{1-v^4}\,dv = \frac{dx}{x}`,
        left: [
          x`\int\frac{v^3-3v}{1-v^4}\,dv`,
          x`\frac12\log|1-v^2|-\log(1+v^2)`,
          x`Partial fractions, because $1-v^4 = (1-v^2)(1+v^2)$:
$$\frac{v^3-3v}{1-v^4} = -\frac{v}{1-v^2}-\frac{2v}{1+v^2}$$`,
        ],
        sum: x`\frac12\log|1-v^2|-\log(1+v^2) = \log|x|+C_1`,
        tidy: [
          [
            "Remove the logarithms",
            x`Multiply with $2$. $c$ is a new name for the constant.
$$\frac{1-v^2}{(1+v^2)^2} = cx^2$$`,
          ],
          ["Write y/x for v", x`$$\frac{x^2(x^2-y^2)}{(x^2+y^2)^2} = cx^2$$`],
        ],
        result: "x^2-y^2 = c(x^2+y^2)^2",
        used: [LOG, "inv"],
        letters: [["C_1,\\ c", "names for the constant"]],
      }),
    ],
  }),
  trip({
    n: 4,
    ask: x`Find the general solution of the differential equation:
$$\frac{dy}{dx}+\sqrt{\frac{1-y^2}{1-x^2}} = 0$$`,
    topic: "Two inverse sines",
    flow: [x`\sqrt{1-x^2}`, x`-\sqrt{1-y^2}`],
    start: [0, 0.5],
    view: [-1, 1, -1, 1],
    equation: x`\sin^{-1}y+\sin^{-1}x = C`,
    constant: x`\sin^{-1}y+\sin^{-1}x`,
    others: [
      [0, 0],
      [0, -0.6],
    ],
    ways: [
      separate({
        before: [
          [
            "Split the root",
            x`$$\frac{dy}{dx} = -\frac{\sqrt{1-y^2}}{\sqrt{1-x^2}}$$`,
          ],
        ],
        how: x`Divide by $\sqrt{1-y^2}$, and multiply with $dx$.`,
        sep: x`\frac{dy}{\sqrt{1-y^2}} = -\frac{dx}{\sqrt{1-x^2}}`,
        left: [x`\int\frac{dy}{\sqrt{1-y^2}}`, x`\sin^{-1}y`],
        right: [x`-\int\frac{dx}{\sqrt{1-x^2}}`, x`-\sin^{-1}x`],
        sum: x`\sin^{-1}y = -\sin^{-1}x+C`,
        result: x`\sin^{-1}y+\sin^{-1}x = C`,
        used: ["asin"],
      }),
    ],
  }),
  trip({
    n: 5,
    ask: x`Show that the general solution of the differential equation
$$\frac{dy}{dx}+\frac{y^2+y+1}{x^2+x+1} = 0$$
is given by $x+y+1 = A(1-x-y-2xy)$, where $A$ is a parameter.`,
    topic: "Two inverse tangents",
    flow: ["x^2+x+1", "-(y^2+y+1)"],
    start: [0, 0],
    view: [-2, 3, -2, 3],
    letter: "A",
    equation: "x+y+1 = C(1-x-y-2xy)",
    constant: x`\frac{x+y+1}{1-x-y-2xy}`,
    others: [
      [0, 1.2],
      [0, -0.4],
    ],
    answer: "Proved",
    ways: [
      separate({
        how: "Divide by $y^2+y+1$, and multiply with $dx$.",
        sep: x`\frac{dy}{y^2+y+1} = -\frac{dx}{x^2+x+1}`,
        left: [
          x`\int\frac{dy}{\left(y+\frac12\right)^2+\frac34}`,
          x`\frac{2}{\sqrt3}\tan^{-1}\frac{2y+1}{\sqrt3}`,
          x`Complete the square. Then use the formula with $a = \frac{\sqrt3}{2}$.`,
        ],
        right: [
          x`-\int\frac{dx}{\left(x+\frac12\right)^2+\frac34}`,
          x`-\frac{2}{\sqrt3}\tan^{-1}\frac{2x+1}{\sqrt3}`,
        ],
        sum: x`\tan^{-1}\frac{2y+1}{\sqrt3}+\tan^{-1}\frac{2x+1}{\sqrt3} = C_1`,
        tidy: [
          [
            "Add both inverse tangents",
            x`Top: $\frac{2y+1}{\sqrt3}+\frac{2x+1}{\sqrt3} = \frac{2(x+y+1)}{\sqrt3}$.
Below: $1-\frac{(2y+1)(2x+1)}{3} = \frac{2(1-x-y-2xy)}{3}$.
$$\frac{\sqrt3(x+y+1)}{1-x-y-2xy} = \tan C_1$$`,
          ],
          ["A new name for the constant", x`$$A = \frac{\tan C_1}{\sqrt3}$$`],
        ],
        result: "x+y+1 = A(1-x-y-2xy)",
        used: [
          "atanA",
          [
            x`\tan^{-1}a+\tan^{-1}b = \tan^{-1}\frac{a+b}{1-ab}`,
            "Sum of two inverse tangents.",
          ],
        ],
        letters: [["C_1,\\ A", "names for the constant"]],
      }),
    ],
  }),
  trip({
    n: 6,
    ask: x`Find the equation of the curve passing through the point $\left(0, \dfrac{\pi}{4}\right)$ whose differential equation is
$$\sin x\cos y\,dx+\cos x\sin y\,dy = 0$$`,
    topic: "Divide by both cosines",
    flow: [x`\cos x\sin y`, x`-\sin x\cos y`],
    start: [0, Math.PI / 4],
    view: [-1.4, 1.4, 0, 1.5],
    flag: "(0, π/4)",
    equation: x`\cos y = \frac{\sec x}{\sqrt2}`,
    others: [
      [0, 0.5],
      [0, 1.1],
    ],
    ways: [
      separate({
        how: x`Divide everything by $\cos x\cos y$.`,
        sep: x`\tan y\,dy = -\tan x\,dx`,
        left: [x`\int\tan y\,dy`, x`\log|\sec y|`],
        right: [x`-\int\tan x\,dx`, x`-\log|\sec x|`],
        sum: x`\log|\sec y| = -\log|\sec x|+\log|C|`,
        tidy: [["Put the logarithms together", x`$$\sec x\sec y = C$$`]],
        start: {
          at: x`x = 0,\quad y = \frac{\pi}{4}`,
          put: x`\sec 0\cdot\sec\frac{\pi}{4} = C`,
          C: x`C = \sqrt2`,
        },
        result: x`\cos y = \frac{\sec x}{\sqrt2}`,
        used: ["tan"],
      }),
    ],
  }),
  trip({
    n: 7,
    ask: x`Find the particular solution of the differential equation
$$(1+e^{2x})\,dy+(1+y^2)e^x\,dx = 0$$
given that $y = 1$ when $x = 0$.`,
    topic: "Put t = eˣ on the right side",
    flow: ["1+e^{2x}", "-(1+y^2)e^x"],
    start: [0, 1],
    view: [-2.5, 2.5, -0.5, 6],
    flag: "(0, 1)",
    equation: x`\tan^{-1}y+\tan^{-1}(e^x) = \frac{\pi}{2}`,
    others: [
      [0, 0.4],
      [0, 2.2],
    ],
    ways: [
      separate({
        how: "Divide by both brackets.",
        sep: x`\frac{dy}{1+y^2} = -\frac{e^x}{1+e^{2x}}\,dx`,
        left: [x`\int\frac{dy}{1+y^2}`, x`\tan^{-1}y`],
        right: [
          x`-\int\frac{e^x}{1+e^{2x}}\,dx`,
          x`-\tan^{-1}(e^x)`,
          x`Put $t = e^x$, $dt = e^x\,dx$. Then it is $-\int\frac{dt}{1+t^2}$.`,
        ],
        sum: x`\tan^{-1}y = -\tan^{-1}(e^x)+C`,
        start: {
          at: x`x = 0,\quad y = 1`,
          put: x`\frac{\pi}{4} = -\frac{\pi}{4}+C`,
          C: x`C = \frac{\pi}{2}`,
        },
        result: x`\tan^{-1}y+\tan^{-1}(e^x) = \frac{\pi}{2}`,
        used: ["atan", "swap"],
      }),
    ],
  }),
  trip({
    n: 8,
    ask: x`Solve the differential equation
$$ye^{\frac xy}\,dx = \left(xe^{\frac xy}+y^2\right)dy\quad(y\ne 0)$$`,
    topic: "A quotient is hidden inside",
    flow: [x`xe^{\frac xy}+y^2`, x`ye^{\frac xy}`],
    start: [0.5, 1],
    view: [-2, 5, 0.15, 3.4],
    equation: x`e^{\frac xy} = y+C`,
    constant: x`e^{\frac xy}-y`,
    cards: [["v = x/y", x`\frac xy`]],
    others: [
      [0, 2],
      [2, 1],
    ],
    ways: [
      own(
        "Put x = vy",
        x`In the exponent stands $\frac xy$. So give it a name.`,
        ["homogY", "exp"],
        [
          ["v", "short name for x divided by y"],
          ["C", "any fixed number"],
        ],
        [
          [
            "Make dx/dy free",
            x`$$\frac{dx}{dy} = \frac xy+\frac{y}{e^{\frac xy}}$$`,
          ],
          [
            "Put x = vy",
            x`$$v+y\frac{dv}{dy} = v+\frac{y}{e^v}$$
$$e^v\,dv = dy$$`,
          ],
          [
            "Integrate",
            x`$$e^v = y+C$$
$$e^{\frac xy} = y+C$$`,
          ],
        ],
        [
          [
            "Make dx/dy free",
            x`Divide by $ye^{\frac xy}\,dy$:
$$\frac{dx}{dy} = \frac xy+\frac{y}{e^{\frac xy}}$$`,
          ],
          [
            "Put x = vy",
            x`$$\frac{dx}{dy} = v+y\frac{dv}{dy}$$
$$v+y\frac{dv}{dy} = v+\frac{y}{e^v}$$`,
          ],
          ["v cancels", x`$$y\frac{dv}{dy} = \frac{y}{e^v}$$`],
          ["Separate", x`$$e^v\,dv = dy$$`],
          ["Integrate both sides", "$$e^v = y+C$$"],
          ["Write x/y for v", x`$$e^{\frac xy} = y+C$$`],
        ],
      ),
    ],
  }),
  trip({
    n: 9,
    ask: "Find a particular solution of the differential equation\n$$(x-y)(dx+dy) = dx-dy$$\ngiven that $y = -1$ when $x = 0$. (Hint: put $x-y = t$)",
    topic: "Use the hint: x − y = t",
    flow: ["1+x-y", "1-x+y"],
    start: [0, -1],
    view: [-3, 3, -4, 2],
    flag: "(0, −1)",
    equation: x`\log|x-y| = x+y+1`,
    others: [
      [0, -2.2],
      [0, 0.5],
    ],
    ways: [
      separate({
        name: "Put x − y = t",
        idea: "Only the difference x − y is in the brackets. So give it one letter.",
        before: [
          [
            "Make the slope free",
            x`$$\frac{dy}{dx} = \frac{1-(x-y)}{1+(x-y)}$$`,
          ],
          [
            "New letter t = x − y",
            x`$$\frac{dt}{dx} = 1-\frac{dy}{dx} = 1-\frac{1-t}{1+t}$$
$$\frac{dt}{dx} = \frac{2t}{1+t}$$`,
          ],
        ],
        how: "Now only $t$ and $x$ are left.",
        names: ["t", "x"],
        sep: x`\left(1+\frac1t\right)dt = 2\,dx`,
        left: [x`\int\left(1+\frac1t\right)dt`, x`t+\log|t|`],
        right: [x`\int 2\,dx`, "2x"],
        sum: x`t+\log|t| = 2x+C`,
        tidy: [
          [
            "Write x − y for t",
            x`$$x-y+\log|x-y| = 2x+C$$
$$\log|x-y| = x+y+C$$`,
          ],
        ],
        start: {
          at: x`x = 0,\quad y = -1`,
          put: x`\log 1 = 0-1+C`,
          C: "C = 1",
        },
        result: x`\log|x-y| = x+y+1`,
        used: ["inv"],
        letters: [["t", "short name for x − y"]],
      }),
    ],
  }),
  trip({
    n: 10,
    ask: x`Solve the differential equation
$$\left[\frac{e^{-2\sqrt x}}{\sqrt x}-\frac{y}{\sqrt x}\right]\frac{dx}{dy} = 1\quad(x\ne 0)$$`,
    topic: "Turn the fraction around",
    flow: [x`\sqrt x`, x`e^{-2\sqrt x}-y`],
    start: [1, 0.3],
    view: [0.02, 4, -0.6, 1.4],
    equation: x`ye^{2\sqrt x} = 2\sqrt x+C`,
    constant: x`ye^{2\sqrt x}-2\sqrt x`,
    others: [
      [1, 0.1],
      [1, 0.6],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\frac{y}{\sqrt x} = \frac{e^{-2\sqrt x}}{\sqrt x}`,
        how: x`The bracket is equal to $\frac{dy}{dx}$. Take the part with $y$ to the left side.`,
        P: x`\frac{1}{\sqrt x}`,
        Q: x`\frac{e^{-2\sqrt x}}{\sqrt x}`,
        sumP: x`\int\frac{dx}{\sqrt x} = 2\sqrt x`,
        IF: x`e^{2\sqrt x}`,
        eq: x`y\,e^{2\sqrt x} = \int\frac{e^{-2\sqrt x}}{\sqrt x}e^{2\sqrt x}\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`Both exponential functions cancel:
$$\int\frac{dx}{\sqrt x} = 2\sqrt x$$`,
          ],
        ],
        got: x`y\,e^{2\sqrt x} = 2\sqrt x+C`,
        result: x`y\,e^{2\sqrt x} = 2\sqrt x+C`,
        used: ["power"],
      }),
    ],
  }),
  trip({
    n: 11,
    ask: x`Find a particular solution of the differential equation
$$\frac{dy}{dx}+y\cot x = 4x\,\text{cosec}\,x\quad(x\ne 0)$$
given that $y = 0$ when $x = \dfrac{\pi}{2}$.`,
    topic: "The factor is sin x",
    flow: [x`\sin x`, x`4x-y\cos x`],
    start: [Math.PI / 2, 0],
    view: [0.2, 2.8, -8, 12],
    flag: "(π/2, 0)",
    equation: x`y\sin x = 2x^2-\frac{\pi^2}{2}`,
    cards: [
      ["slope + y cot x", x`m+y\cot x`],
      ["4x cosec x", x`\frac{4x}{\sin x}`],
    ],
    same: [0, 1],
    others: [
      [Math.PI / 2, 3],
      [Math.PI / 2, -3],
    ],
    ways: [
      linear({
        form: x`\frac{dy}{dx}+\cot x\cdot y = 4x\,\text{cosec}\,x`,
        how: "It already has the standard form.",
        P: x`\cot x`,
        Q: x`4x\,\text{cosec}\,x`,
        sumP: x`\int\cot x\,dx = \log\sin x`,
        IF: x`e^{\log\sin x} = \sin x`,
        eq: x`y\sin x = \int 4x\,\text{cosec}\,x\cdot\sin x\,dx+C`,
        inner: [
          [
            "Integrate the right side",
            x`$\text{cosec}\,x\cdot\sin x = 1$:
$$\int 4x\,dx = 2x^2$$`,
          ],
        ],
        got: x`y\sin x = 2x^2+C`,
        start: {
          at: x`x = \frac{\pi}{2},\quad y = 0`,
          put: x`0 = 2\cdot\frac{\pi^2}{4}+C`,
          C: x`C = -\frac{\pi^2}{2}`,
        },
        result: x`y\sin x = 2x^2-\frac{\pi^2}{2}`,
        used: [EXP, "power"],
      }),
    ],
  }),
  trip({
    n: 12,
    ask: x`Find a particular solution of the differential equation
$$(x+1)\frac{dy}{dx} = 2e^{-y}-1$$
given that $y = 0$ when $x = 0$.`,
    topic: "Multiply with e to the y",
    flow: ["x+1", "2e^{-y}-1"],
    start: [0, 0],
    view: [-0.8, 5, -1.5, 1.4],
    flag: "(0, 0)",
    equation: x`y = \log\left|\frac{2x+1}{x+1}\right|`,
    others: [
      [0, 1],
      [0, -0.8],
    ],
    ways: [
      separate({
        how: "Divide by $x+1$ and by $2e^{-y}-1$. Then multiply top and bottom of the left side with $e^y$.",
        sep: x`\frac{e^y}{2-e^y}\,dy = \frac{dx}{x+1}`,
        left: [
          x`\int\frac{e^y}{2-e^y}\,dy`,
          x`-\log|2-e^y|`,
          "The derivative of $2-e^y$ is $-e^y$. This gives the minus.",
        ],
        right: [x`\int\frac{dx}{x+1}`, x`\log|x+1|`],
        sum: x`-\log|2-e^y| = \log|x+1|+\log|C|`,
        tidy: [["Remove the logarithms", x`$$\frac{1}{2-e^y} = C(x+1)$$`]],
        start: {
          at: x`x = 0,\quad y = 0`,
          put: x`\frac{1}{2-1} = C\cdot 1`,
          C: "C = 1",
        },
        result: x`y = \log\left|\frac{2x+1}{x+1}\right|`,
        after: x`Because $e^y = 2-\frac{1}{x+1} = \frac{2x+1}{x+1}$, and $x\ne -1$.`,
        used: [LOG],
      }),
    ],
  }),
  trip({
    n: 13,
    ask: x`The general solution of the differential equation $\dfrac{y\,dx-x\,dy}{y} = 0$ is`,
    options: [
      "(A) $xy = C$",
      "(B) $x = Cy^2$",
      "(C) $y = Cx$",
      "(D) $y = Cx^2$",
    ],
    topic: "Straight lines through the origin",
    flow: ["x", "y"],
    start: [2, 1],
    view: [0.05, 4, -2, 3],
    equation: "y = Cx",
    constant: x`\frac yx`,
    others: [
      [2, 2],
      [2, -1],
      [2, 0.2],
    ],
    note: "All white marks point away from the origin. So every path is a straight line.",
    answer: "(C) $y = Cx$",
    ways: [
      separate({
        how: x`A fraction is $0$ if its top is $0$: $y\,dx = x\,dy$. Divide by $x$ and by $y$.`,
        sep: x`\frac{dy}{y} = \frac{dx}{x}`,
        left: [x`\int\frac{dy}{y}`, x`\log|y|`],
        right: [x`\int\frac{dx}{x}`, x`\log|x|`],
        sum: x`\log|y| = \log|x|+\log|C|`,
        result: "y = Cx",
        after: "Answer **(C)**.",
        used: ["inv"],
      }),
    ],
  }),
  trip({
    n: 14,
    ask: x`The general solution of a differential equation of the type $\dfrac{dx}{dy}+P_1x = Q_1$ is`,
    options: [
      x`(A) $\displaystyle ye^{\int P_1\,dy} = \int\left(Q_1e^{\int P_1\,dy}\right)dy+C$`,
      x`(B) $\displaystyle ye^{\int P_1\,dx} = \int\left(Q_1e^{\int P_1\,dx}\right)dx+C$`,
      x`(C) $\displaystyle xe^{\int P_1\,dy} = \int\left(Q_1e^{\int P_1\,dy}\right)dy+C$`,
      x`(D) $\displaystyle xe^{\int P_1\,dx} = \int\left(Q_1e^{\int P_1\,dx}\right)dx+C$`,
    ],
    topic: "x is the unknown function",
    title: "Example with P₁ = 1 and Q₁ = y",
    flow: ["y-x", "1"],
    start: [0, 0],
    view: [-2, 4, -2, 3],
    equation: "xe^y = (y-1)e^y+C",
    constant: "(x-y+1)e^y",
    cards: [
      ["dx/dy + x", x`\frac1m+x`],
      ["y", "y"],
    ],
    same: [0, 1],
    others: [
      [2, 0],
      [-1.6, 0],
    ],
    note: "Example: dx/dy + x = y. Here x depends on y. The factor is e to the y.",
    answer: "(C)",
    ways: [
      own(
        "Exchange x and y",
        "The known formula belongs to dy/dx + Py = Q. Exchange both letters.",
        ["linear", "linearY"],
        [["P_1,\\ Q_1", "functions of y only, or numbers"]],
        [
          [
            "Known formula",
            x`$$ye^{\int P\,dx} = \int\left(Qe^{\int P\,dx}\right)dx+C$$`,
          ],
          [
            "Exchange x and y",
            x`$$xe^{\int P_1\,dy} = \int\left(Q_1e^{\int P_1\,dy}\right)dy+C$$
Answer **(C)**.`,
          ],
        ],
        [
          [
            "Which function is unknown?",
            x`There is $\frac{dx}{dy}$. So $x$ is the unknown function, and $y$ is the free letter.`,
          ],
          [
            "Integrating factor",
            x`$P_1$ depends on $y$. So integrate for $y$:
$$\text{IF} = e^{\int P_1\,dy}$$`,
          ],
          [
            "Multiply the equation",
            x`The left side is the derivative of $x\cdot\text{IF}$ for $y$.`,
          ],
          [
            "Integrate for y",
            x`$$xe^{\int P_1\,dy} = \int\left(Q_1e^{\int P_1\,dy}\right)dy+C$$
Answer **(C)**.`,
          ],
        ],
      ),
    ],
  }),
  trip({
    n: 15,
    ask: "The general solution of the differential equation $e^x\\,dy+(ye^x+2x)\\,dx = 0$ is",
    options: [
      "(A) $xe^y+x^2 = C$",
      "(B) $xe^y+y^2 = C$",
      "(C) $ye^x+x^2 = C$",
      "(D) $ye^y+x^2 = C$",
    ],
    topic: "The product rule is hidden",
    flow: ["e^x", "-(ye^x+2x)"],
    start: [0, 1],
    view: [-2, 4, -2, 3],
    equation: "ye^x+x^2 = C",
    constant: "ye^x+x^2",
    others: [
      [0, 2],
      [0, -0.4],
    ],
    answer: "(C) $ye^x+x^2 = C$",
    ways: [
      own(
        "See the product rule",
        "eˣ dy + y eˣ dx is the change of the product y · eˣ.",
        [["d(ye^x) = e^x\\,dy+ye^x\\,dx", "Product rule."], "power"],
        [["C", "any fixed number"]],
        [
          ["Sort the parts", x`$$e^x\,dy+ye^x\,dx = -2x\,dx$$`],
          ["The left side is d(yeˣ)", x`$$d(ye^x) = -2x\,dx$$`],
          ["Integrate", "$$ye^x = -x^2+C$$\nAnswer **(C)**."],
        ],
        [
          ["Open the bracket", x`$$e^x\,dy+ye^x\,dx+2x\,dx = 0$$`],
          ["Sort the parts", x`$$e^x\,dy+ye^x\,dx = -2x\,dx$$`],
          [
            "Look at the left side",
            x`It is the product rule for $y\cdot e^x$:
$$d(ye^x) = -2x\,dx$$`,
          ],
          ["Integrate both sides", "$$ye^x = -x^2+C$$"],
          ["Result", "$$ye^x+x^2 = C$$\nAnswer **(C)**."],
        ],
      ),
      linear({
        form: x`\frac{dy}{dx}+y = -2xe^{-x}`,
        how: x`Divide by $e^x\,dx$.`,
        P: "1",
        Q: "-2xe^{-x}",
        sumP: x`\int 1\,dx = x`,
        IF: "e^x",
        eq: x`y\,e^x = \int(-2xe^{-x})\,e^x\,dx+C`,
        inner: [["Integrate the right side", x`$$\int(-2x)\,dx = -x^2$$`]],
        got: "ye^x = -x^2+C",
        result: "ye^x+x^2 = C",
        after: "Answer **(C)**.",
        used: ["power"],
      }),
    ],
  }),
];
