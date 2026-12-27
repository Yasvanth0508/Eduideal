import type { Question } from "../shared/exercises";
import type { HouseSpec } from "./2d-frames/floors";
import { floors } from "./ways";

const x = String.raw;
const ORDER =
  "Find the order and the degree (if defined) of the differential equation:\n";
interface Item extends Omit<HouseSpec, "title"> {
  n: number;
  tex: string;
  topic: string;
  high: string;
  list: string;
  why: string;
}
const item = ({ n, tex, topic, ...spec }: Item): Question => ({
  n,
  ask: `${ORDER}$$${tex}$$`,
  topic,
  ...floors({ title: topic, kid: n % 5, ...spec }),
});
const FIRST = (term: string) =>
  `$${term}$ has the power $1$. So the degree is $1$.`;

export const questions91: Question[] = [
  item({
    n: 1,
    tex: x`\frac{d^4y}{dx^4}+\sin(y''') = 0`,
    topic: "A derivative inside a sine",
    equation: "y⁗ + sin (y‴) = 0",
    lamps: { 3: "sin (y‴)", 4: "y⁗" },
    order: 4,
    degree: null,
    locked: "sin (y‴)",
    high: x`\frac{d^4y}{dx^4}`,
    list: x`\frac{d^4y}{dx^4},\ y'''`,
    why: "$y'''$ is inside a **sine**. So the equation is not a polynomial in the derivatives, and the degree is not defined.",
  }),
  item({
    n: 2,
    tex: "y'+5y = 0",
    topic: "Only the first derivative",
    equation: "y′ + 5y = 0",
    lamps: { 0: "5y", 1: "y′" },
    order: 1,
    degree: 1,
    high: "y'",
    list: "y'",
    why: FIRST("y'"),
  }),
  item({
    n: 3,
    tex: x`\left(\frac{ds}{dt}\right)^4+3s\frac{d^2s}{dt^2} = 0`,
    topic: "A large power on a lower floor",
    equation: "(s′)⁴ + 3s · s″ = 0",
    names: ["s", "s′", "s″", "s‴"],
    lamps: { 0: "3s", 1: "(s′)⁴", 2: "s″" },
    order: 2,
    degree: 1,
    high: x`\frac{d^2s}{dt^2}`,
    list: x`\frac{ds}{dt},\ \frac{d^2s}{dt^2}`,
    why: x`Only the power of the **highest** derivative counts. $\frac{d^2s}{dt^2}$ has the power $1$. The power $4$ belongs to a lower derivative. So the degree is $1$.`,
  }),
  item({
    n: 4,
    tex: x`\left(\frac{d^2y}{dx^2}\right)^2+\cos\left(\frac{dy}{dx}\right) = 0`,
    topic: "A derivative inside a cosine",
    equation: "(y″)² + cos (y′) = 0",
    lamps: { 1: "cos (y′)", 2: "(y″)²" },
    order: 2,
    degree: null,
    locked: "cos (y′)",
    high: x`\frac{d^2y}{dx^2}`,
    list: x`\frac{dy}{dx},\ \frac{d^2y}{dx^2}`,
    why: x`$\frac{dy}{dx}$ is inside a **cosine**. So the equation is not a polynomial in the derivatives, and the degree is not defined.`,
  }),
  item({
    n: 5,
    tex: x`\frac{d^2y}{dx^2} = \cos 3x+\sin 3x`,
    topic: "Sine and cosine of x are allowed",
    equation: "y″ = cos 3x + sin 3x",
    lamps: { 2: "y″" },
    order: 2,
    degree: 1,
    high: x`\frac{d^2y}{dx^2}`,
    list: x`\frac{d^2y}{dx^2}`,
    why: x`Inside the sine and the cosine is only $x$, not a derivative. $\frac{d^2y}{dx^2}$ has the power $1$. So the degree is $1$.`,
  }),
  item({
    n: 6,
    tex: "(y''')^2+(y'')^3+(y')^4+y^5 = 0",
    topic: "Four powers: which one counts?",
    equation: "(y‴)² + (y″)³ + (y′)⁴ + y⁵ = 0",
    lamps: { 0: "y⁵", 1: "(y′)⁴", 2: "(y″)³", 3: "(y‴)²" },
    order: 3,
    degree: 2,
    high: "y'''",
    list: "y',\\ y'',\\ y'''",
    why: "Only the power of the **highest** derivative counts. $y'''$ has the power $2$. So the degree is $2$.",
  }),
  item({
    n: 7,
    tex: "y'''+2y''+y' = 0",
    topic: "Three derivatives",
    equation: "y‴ + 2y″ + y′ = 0",
    lamps: { 1: "y′", 2: "2y″", 3: "y‴" },
    order: 3,
    degree: 1,
    high: "y'''",
    list: "y',\\ y'',\\ y'''",
    why: FIRST("y'''"),
  }),
  item({
    n: 8,
    tex: "y'+y = e^x",
    topic: "The exponential function of x is allowed",
    equation: "y′ + y = eˣ",
    lamps: { 0: "y", 1: "y′" },
    order: 1,
    degree: 1,
    high: "y'",
    list: "y'",
    why: "In the exponent is only $x$, not a derivative. $y'$ has the power $1$. So the degree is $1$.",
  }),
  item({
    n: 9,
    tex: "y''+(y')^2+2y = 0",
    topic: "The square is on a lower floor",
    equation: "y″ + (y′)² + 2y = 0",
    lamps: { 0: "2y", 1: "(y′)²", 2: "y″" },
    order: 2,
    degree: 1,
    high: "y''",
    list: "y',\\ y''",
    why: "$y''$ has the power $1$. The square belongs to $y'$, and this does not count. So the degree is $1$.",
  }),
  item({
    n: 10,
    tex: x`y''+2y'+\sin y = 0`,
    topic: "y inside a sine is allowed",
    equation: "y″ + 2y′ + sin y = 0",
    lamps: { 0: "sin y", 1: "2y′", 2: "y″" },
    order: 2,
    degree: 1,
    high: "y''",
    list: "y',\\ y''",
    why: "Inside the sine is only $y$. This is **not** a derivative. $y''$ has the power $1$. So the degree is $1$.",
  }),
  {
    n: 11,
    ask: x`The degree of the differential equation
$$\left(\frac{d^2y}{dx^2}\right)^3+\left(\frac{dy}{dx}\right)^2+\sin\left(\frac{dy}{dx}\right)+1 = 0$$
is`,
    options: ["(A) 3", "(B) 2", "(C) 1", "(D) not defined"],
    topic: "Careful: a derivative is locked in",
    ...floors({
      title: "Careful: a derivative is locked in",
      equation: "(y″)³ + (y′)² + sin (y′) + 1 = 0",
      lamps: { 1: "(y′)² and sin (y′)", 2: "(y″)³" },
      order: 2,
      degree: null,
      locked: "(y′)² and sin (y′)",
      high: x`\frac{d^2y}{dx^2}`,
      list: x`\frac{dy}{dx},\ \frac{d^2y}{dx^2}`,
      why: x`$\frac{dy}{dx}$ is inside a **sine**. So the degree is not defined. Answer **(D)**.`,
      kid: 1,
    }),
    answer: "(D) not defined",
  },
  {
    n: 12,
    ask: x`The order of the differential equation
$$2x^2\frac{d^2y}{dx^2}-3\frac{dy}{dx}+y = 0$$
is`,
    options: ["(A) 2", "(B) 1", "(C) 0", "(D) not defined"],
    topic: "Only the order is asked",
    ...floors({
      title: "Only the order is asked",
      equation: "2x² y″ − 3y′ + y = 0",
      lamps: { 0: "y", 1: "−3y′", 2: "2x² y″" },
      order: 2,
      degree: 1,
      high: x`\frac{d^2y}{dx^2}`,
      list: x`\frac{dy}{dx},\ \frac{d^2y}{dx^2}`,
      why: x`The question asks only for the **order**: it is $2$. Answer **(A)**. The degree is $1$, because $\frac{d^2y}{dx^2}$ has the power $1$.`,
      kid: 2,
    }),
    answer: "(A) $2$",
  },
];
