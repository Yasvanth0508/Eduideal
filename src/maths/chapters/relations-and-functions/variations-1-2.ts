import { fn } from "../../lib/expr";
import { dice, type Dice } from "../../lib/random";
import type { Picture, Step, Twist, Variation } from "../../lib/types";
import { inWords } from "./tools";

const x = String.raw;
type Graph = Omit<Extract<Picture, { kind: "graph" }>, "kind">;
const graph = (spec: Graph): Picture => ({ kind: "graph", ...spec });
/** Number with its sign, ready to be added: " + 3" or " − 3". */
const plus = (k: number) => (k === 0 ? "" : k < 0 ? ` - ${-k}` : ` + ${k}`);
/** Factor in front of x: 1 and −1 are not written. */
const times = (k: number, what = "x") =>
  k === 1 ? what : k === -1 ? `-${what}` : `${k}${what}`;
const fraction = (top: number, bottom: number) => {
  const gcd = (p: number, q: number): number =>
    q ? gcd(q, p % q) : Math.abs(p);
  const g = gcd(top, bottom) || 1;
  const sign = bottom < 0 ? -1 : 1;
  const [p, q] = [(sign * top) / g, (sign * bottom) / g];
  return q === 1
    ? `${p}`
    : p < 0
      ? `-\\frac{${-p}}{${q}}`
      : `\\frac{${p}}{${q}}`;
};

interface Case {
  /** Rule in LaTeX, then as text for the graph. */
  tex: string;
  f: string;
  from: string;
  to: string;
  domain: Graph["domain"];
  x: [number, number];
  y: [number, number];
  floor?: number;
  truth: { one: boolean; onto: boolean };
  one: string;
  onto: string;
  /** Two inputs with one image, and a height that nobody reaches. */
  same?: [number, number];
  lonely?: number;
  dots?: Graph["dots"];
  guides?: Graph["guides"];
}
/** A function whose two properties are asked. */
function ask(item: Case): Twist {
  // A height that the graph really has.
  const spot =
    item.domain === "N" || item.domain === "Z"
      ? 2
      : Math.round(item.x[0] + 0.72 * (item.x[1] - item.x[0]));
  const seen = fn(item.f)(spot);
  const steps: Step[] = [
    {
      title: `One-one? ${item.truth.one ? "Yes" : "No"}`,
      say: item.one,
      show: item.same
        ? {
            level: fn(item.f)(item.same[0]),
            same: item.same,
            note: "two inputs, one image",
          }
        : {
            level: seen,
            note: "never more than one meeting point",
          },
      settles: ["one"],
    },
    {
      title: `Onto? ${item.truth.onto ? "Yes" : "No"}`,
      say: item.onto,
      show:
        item.lonely === undefined
          ? { note: "every element of the co-domain is reached" }
          : { level: item.lonely, note: "nobody has this image" },
      settles: ["onto"],
    },
  ];
  return {
    ask: `Let $f : ${item.from} \\to ${item.to}$ be given by $f(x) = ${item.tex}$. Is f one-one? Is it onto?`,
    picture: graph({
      f: item.f,
      name: "f",
      domain: item.domain,
      codomain: item.to,
      x: item.x,
      y: item.y,
      floor: item.floor,
      dots: item.dots,
      guides: item.guides,
    }),
    input: { is: "flags", truth: item.truth },
    steps,
    answer: inWords(item.truth),
  };
}

const [N, Z, R] = [x`\mathbf{N}`, x`\mathbf{Z}`, x`\mathbf{R}`];
const HALF = x`[0, \infty)`;
/** The same few rules on different sets. */
export const DOMAINS: Case[] = [
  {
    tex: "x^2",
    f: "x^2",
    from: N,
    to: N,
    domain: "N",
    x: [-0.6, 5],
    y: [-1, 17],
    truth: { one: true, onto: false },
    one: x`$x_1^2 = x_2^2$ gives $x_1 = \pm x_2$. In $\mathbf{N}$ there are no negative numbers, so $x_1 = x_2$.`,
    onto: "2 is not a perfect square.",
    lonely: 2,
  },
  {
    tex: "x^2",
    f: "x^2",
    from: Z,
    to: Z,
    domain: "Z",
    x: [-4.5, 4.5],
    y: [-4, 17],
    truth: { one: false, onto: false },
    one: x`$f(-2) = f(2) = 4$.`,
    onto: "Negative numbers are never squares.",
    same: [-2, 2],
    lonely: -3,
  },
  {
    tex: "x^2",
    f: "x^2",
    from: R,
    to: HALF,
    domain: "R",
    x: [-3.4, 3.4],
    y: [-2, 9],
    floor: 0,
    truth: { one: false, onto: true },
    one: x`$f(-2) = f(2) = 4$.`,
    onto: x`Every $y \ge 0$ is reached by $\sqrt{y}$. The negative numbers are not in the co-domain.`,
    same: [-2, 2],
  },
  {
    tex: "x^2",
    f: "x^2",
    from: HALF,
    to: HALF,
    domain: "R",
    x: [0, 3.4],
    y: [-2, 9],
    floor: 0,
    truth: { one: true, onto: true },
    one: x`Only $x \ge 0$ is allowed. So $x_1^2 = x_2^2$ gives $x_1 = x_2$.`,
    onto: x`Every $y \ge 0$ is reached by $\sqrt{y}$.`,
  },
  {
    tex: "x^2",
    f: "x^2",
    from: HALF,
    to: R,
    domain: "R",
    x: [0, 3.4],
    y: [-4, 9],
    truth: { one: true, onto: false },
    one: x`Only $x \ge 0$ is allowed. So $x_1^2 = x_2^2$ gives $x_1 = x_2$.`,
    onto: x`$-2$ is in the co-domain $\mathbf{R}$, but a square is never negative.`,
    lonely: -2,
  },
  {
    tex: "x^3",
    f: "x^3",
    from: Z,
    to: Z,
    domain: "Z",
    x: [-3.4, 3.4],
    y: [-30, 30],
    truth: { one: true, onto: false },
    one: "Each number has only one cube root.",
    onto: "2 is not a cube. Between 1 and 8 there is a gap.",
    lonely: 2,
  },
  {
    tex: "x^3",
    f: "x^3",
    from: R,
    to: R,
    domain: "R",
    x: [-2.4, 2.4],
    y: [-8, 8],
    truth: { one: true, onto: true },
    one: "Each real number has only one real cube root.",
    onto: x`Every y is reached by $\sqrt[3]{y}$.`,
  },
  {
    tex: "2x",
    f: "2x",
    from: Z,
    to: Z,
    domain: "Z",
    x: [-4.5, 4.5],
    y: [-9, 9],
    truth: { one: true, onto: false },
    one: x`$2x_1 = 2x_2$ gives $x_1 = x_2$.`,
    onto: "All images are even. So 1 is not an image.",
    lonely: 1,
  },
  {
    tex: "x + 1",
    f: "x+1",
    from: N,
    to: N,
    domain: "N",
    x: [-0.6, 7],
    y: [-0.8, 8],
    truth: { one: true, onto: false },
    one: x`$x_1 + 1 = x_2 + 1$ gives $x_1 = x_2$.`,
    onto: x`The smallest image is $1 + 1 = 2$. So 1 is left alone.`,
    lonely: 1,
  },
  {
    tex: "x + 1",
    f: "x+1",
    from: Z,
    to: Z,
    domain: "Z",
    x: [-5.5, 5.5],
    y: [-5, 7],
    truth: { one: true, onto: true },
    one: x`$x_1 + 1 = x_2 + 1$ gives $x_1 = x_2$.`,
    onto: x`Every integer y is the image of $y - 1$, which is an integer.`,
  },
  {
    tex: x`\frac{1}{x}`,
    f: "1/x",
    from: N,
    to: x`\mathbf{R_*}`,
    domain: "N",
    x: [-0.6, 7],
    y: [-0.4, 2.4],
    truth: { one: true, onto: false },
    one: x`$\frac{1}{x_1} = \frac{1}{x_2}$ gives $x_1 = x_2$.`,
    onto: x`$\frac{1}{x} = 2$ needs $x = \frac{1}{2}$, which is not in $\mathbf{N}$.`,
    lonely: 2,
  },
  {
    tex: "|x|",
    f: "|x|",
    from: N,
    to: N,
    domain: "N",
    x: [-0.6, 6],
    y: [-0.8, 6.5],
    truth: { one: true, onto: true },
    one: x`In $\mathbf{N}$ we have $|x| = x$. So f changes nothing.`,
    onto: "Every y is the image of itself.",
  },
  {
    tex: "x^2 + x + 1",
    f: "x^2+x+1",
    from: N,
    to: N,
    domain: "N",
    x: [-0.6, 5],
    y: [-2, 32],
    truth: { one: true, onto: false },
    one: x`$x_1^2 + x_1 = x_2^2 + x_2$ gives $(x_1 - x_2)(x_1 + x_2 + 1) = 0$. The second bracket is positive, so $x_1 = x_2$.`,
    onto: x`The smallest image is $f(1) = 3$. So 1 is left alone.`,
    lonely: 1,
  },
];

const stairs = [-3, -2, -1, 0, 1, 2, 3];
/** Functions with jumps and flat pieces. */
export const JUMPS: Case[] = [
  {
    tex: "[x]",
    f: "floor(x)",
    from: R,
    to: R,
    domain: "R",
    x: [-3.4, 3.9],
    y: [-3.4, 3.4],
    truth: { one: false, onto: false },
    one: x`$[1.2] = [1.9] = 1$.`,
    onto: "All images are whole numbers. So 0.5 is not an image.",
    same: [1.2, 1.9],
    lonely: 0.5,
    dots: stairs.flatMap((k) => [
      { x: k, y: k },
      { x: k + 1, y: k, open: true },
    ]),
  },
  {
    tex: "[x]",
    f: "floor(x)",
    from: R,
    to: Z,
    domain: "R",
    x: [-3.4, 3.9],
    y: [-3.4, 3.4],
    truth: { one: false, onto: true },
    one: x`$[1.2] = [1.9] = 1$.`,
    onto: x`The co-domain is now $\mathbf{Z}$. Every integer y is reached: $[y] = y$.`,
    same: [1.2, 1.9],
    dots: stairs.flatMap((k) => [
      { x: k, y: k },
      { x: k + 1, y: k, open: true },
    ]),
  },
  {
    tex: "x - [x]",
    f: "x-floor(x)",
    from: R,
    to: R,
    domain: "R",
    x: [-3, 3.6],
    y: [-1.4, 2.2],
    truth: { one: false, onto: false },
    one: x`$f(0.5) = 0.5$ and $f(1.5) = 0.5$. Only the decimal part is left.`,
    onto: x`The range is $[0, 1)$. So 2 is not an image.`,
    same: [0.5, 1.5],
    lonely: 2,
    dots: [-3, -2, -1, 0, 1, 2, 3].flatMap((k) => [
      { x: k, y: 0 },
      { x: k, y: 1, open: true },
    ]),
  },
  {
    tex: x`\begin{cases} 1, & x > 0 \\ 0, & x = 0 \\ -1, & x < 0 \end{cases}`,
    f: "sgn(x)",
    from: R,
    to: x`\{-1, 0, 1\}`,
    domain: "R",
    x: [-4, 4],
    y: [-2.4, 2.4],
    truth: { one: false, onto: true },
    one: x`$f(1) = f(2) = 1$.`,
    onto: x`The co-domain has only three elements, and all three are images: $-1$, 0 and 1.`,
    same: [1, 2],
    dots: [
      { x: 0, y: 1, open: true },
      { x: 0, y: -1, open: true },
      { x: 0, y: 0 },
    ],
  },
  {
    tex: x`\begin{cases} x + 1, & x \ge 0 \\ x, & x < 0 \end{cases}`,
    f: "x+(sgn(x+0.0000001)+1)/2",
    from: R,
    to: R,
    domain: "R",
    x: [-4, 4],
    y: [-4, 5],
    truth: { one: true, onto: false },
    one: "Both pieces climb, and the right piece starts above the left one. No height comes twice.",
    onto: x`There is a gap: heights from 0 up to 1 are not reached. $\frac{1}{2}$ is not an image.`,
    lonely: 0.5,
    dots: [
      { x: 0, y: 1 },
      { x: 0, y: 0, open: true },
    ],
  },
];

/** x → x² and its relatives. */
function evenCase(d: Dice): Case {
  const c = d.int(-3, 3);
  const power = d.pick([2, 2, 4]);
  if (d.chance(0.35))
    return {
      tex: `|x|${plus(c)}`,
      f: `|x|+(${c})`,
      from: R,
      to: R,
      domain: "R",
      x: [-4.5, 4.5],
      y: [c - 3, c + 4.5],
      truth: { one: false, onto: false },
      one: `$f(-2) = f(2) = ${2 + c}$.`,
      onto: `$|x| \\ge 0$, so $f(x) \\ge ${c}$. The number ${String(c - 1).replace("-", "−")} is never reached.`,
      same: [-2, 2],
      lonely: c - 1,
    };
  return {
    tex: `x^${power}${plus(c)}`,
    f: `x^${power}+(${c})`,
    from: R,
    to: R,
    domain: "R",
    x: [-3, 3],
    y: [c - 3, c + 8],
    truth: { one: false, onto: false },
    one: `$f(-1) = f(1) = ${1 + c}$.`,
    onto: `$x^${power} \\ge 0$, so $f(x) \\ge ${c}$. The number ${String(c - 1).replace("-", "−")} is never reached.`,
    same: [-1, 1],
    lonely: c - 1,
  };
}

const line = (a: number, b: number) => ({
  tex: `${times(a)}${plus(b)}`,
  f: `(${a})x+(${b})`,
});

/** Rules for odd and even numbers. */
export const HALVES: {
  tex: string;
  from: string;
  /** First element of the domain that is drawn, and of the co-domain. */
  start: number;
  low: number;
  high: number;
  f: (n: number) => number;
  truth: { one: boolean; onto: boolean };
  one: string;
  onto: string;
}[] = [
  {
    tex: x`\begin{cases} \frac{n+1}{2}, & n \text{ odd} \\ \frac{n}{2}, & n \text{ even} \end{cases}`,
    from: N,
    start: 1,
    low: 1,
    high: 3,
    f: (n) => (n % 2 ? (n + 1) / 2 : n / 2),
    truth: { one: false, onto: true },
    one: x`$f(1) = 1$ and $f(2) = 1$.`,
    onto: x`Every n is reached by the even number $2n$: $f(2n) = n$.`,
  },
  {
    tex: x`\begin{cases} n + 1, & n \text{ odd} \\ n - 1, & n \text{ even} \end{cases}`,
    from: N,
    start: 1,
    low: 1,
    high: 6,
    f: (n) => (n % 2 ? n + 1 : n - 1),
    truth: { one: true, onto: true },
    one: "Neighbours change places. No two arrows meet.",
    onto: "Every number is reached by its neighbour.",
  },
  {
    tex: x`\begin{cases} n - 1, & n \text{ odd} \\ n + 1, & n \text{ even} \end{cases}`,
    from: x`\mathbf{W}`,
    start: 0,
    low: 0,
    high: 5,
    f: (n) => (n % 2 ? n - 1 : n + 1),
    truth: { one: true, onto: true },
    one: x`$\mathbf{W} = \{0, 1, 2, \dots\}$. The pairs 0 and 1, 2 and 3, 4 and 5 change places.`,
    onto: "Every number is reached by its partner.",
  },
  {
    tex: x`\begin{cases} 1, & n = 1, 2 \\ n - 1, & n > 2 \end{cases}`,
    from: N,
    start: 1,
    low: 1,
    high: 5,
    f: (n) => (n < 3 ? 1 : n - 1),
    truth: { one: false, onto: true },
    one: x`$f(1) = f(2) = 1$.`,
    onto: x`1 is reached by 1. Every other y is reached by $y + 1$.`,
  },
  {
    tex: x`\begin{cases} 2n, & n \text{ odd} \\ n - 1, & n \text{ even} \end{cases}`,
    from: N,
    start: 1,
    low: 1,
    high: 6,
    f: (n) => (n % 2 ? 2 * n : n - 1),
    truth: { one: true, onto: false },
    one: x`Odd n give $2n$, which is even. Even n give $n - 1$, which is odd. The two groups never meet, and inside a group equal images mean equal inputs.`,
    onto: x`4 is left alone: $2n = 4$ needs $n = 2$, but 2 is even. And $n - 1$ is never even.`,
  },
  {
    tex: x`\begin{cases} \frac{n}{2}, & n \text{ even} \\ 0, & n \text{ odd} \end{cases}`,
    from: x`\mathbf{W}`,
    start: 0,
    low: 0,
    high: 2,
    f: (n) => (n % 2 ? 0 : n / 2),
    truth: { one: false, onto: true },
    one: x`$f(1) = f(3) = 0$.`,
    onto: x`Every n is reached by $2n$.`,
  },
];

export const variations12: Variation[] = [
  {
    id: "domain",
    home: "1.2",
    name: "Same rule, new sets",
    about: "The rule is easy. The domain and the co-domain decide everything.",
    spot: [
      x`$f : \mathbf{N} \to \mathbf{N}$, then $f : \mathbf{Z} \to \mathbf{Z}$`,
      x`“if the domain is replaced by $\mathbf{N}$”`,
      "injectivity and surjectivity",
    ],
    tools: [
      x`\text{one-one: } f(x_1) = f(x_2) \Rightarrow x_1 = x_2`,
      x`\text{onto: range} = \text{co-domain}`,
    ],
    plan: [
      "Underline the domain and the co-domain first.",
      x`One-one: solve $f(x_1) = f(x_2)$. Throw away solutions that are not in the domain.`,
      x`Onto: solve $f(x) = y$ for x. Is this x in the domain?`,
      x`For $\mathbf{N}$ and $\mathbf{Z}$ look for a gap, for example 1, 2 or 3.`,
    ],
    trap: x`“$x^2$ is not one-one” is wrong on $\mathbf{N}$. Never answer without the domain.`,
    board: true,
    make: (seed) => ask(dice(seed + 71).pick(DOMAINS)),
  },
  {
    id: "steps",
    home: "1.2",
    name: "Stairs and jumps",
    about: "Greatest integer, signum and other functions with flat pieces.",
    spot: ["[x]", "signum", "x − [x]"],
    tools: [x`[x] = n \iff n \le x < n + 1`, x`0 \le x - [x] < 1`],
    plan: [
      "Draw the stairs.",
      "A flat piece means: not one-one. Name two numbers on one stair.",
      "Onto: which heights exist? Usually only whole numbers.",
      x`Look at the co-domain: $\mathbf{R}$ or $\mathbf{Z}$?`,
    ],
    trap: x`$[-2.3] = -3$. Always go to the left on the number line.`,
    make: (seed) => {
      const d = dice(seed + 83);
      if (d.chance(0.55)) return ask(d.pick(JUMPS));
      const whole = d.int(-5, 4);
      const value = whole + d.int(1, 9) / 10;
      return {
        ask: `Find $[${value}]$, the greatest integer less than or equal to $${value}$.`,
        picture: graph({
          f: "floor(x)",
          name: "[x]",
          domain: "R",
          codomain: "R",
          x: [whole - 2.4, whole + 3.4],
          y: [whole - 2.4, whole + 2.4],
          dots: [whole - 1, whole, whole + 1].flatMap((k) => [
            { x: k, y: k },
            { x: k + 1, y: k, open: true },
          ]),
        }),
        input: { is: "number", right: whole },
        steps: [
          {
            title: "Put it between two integers",
            say: `$${whole} \\le ${value} < ${whole + 1}$`,
            show: { trace: value },
          },
          {
            title: "Take the lower one",
            say: `The greatest integer that is not larger than $${value}$ is $${whole}$.`,
            show: { trace: value, note: "go down to the stair" },
          },
        ],
        answer: `$[${value}] = ${whole}$`,
      };
    },
  },
  {
    id: "even",
    home: "1.2",
    name: "Functions that forget the sign",
    about: x`$x^2$, $x^4$, $|x|$ and their shifted forms on $\mathbf{R}$.`,
    spot: [
      "x² , x⁴ , |x|",
      "1 + x²",
      x`$f : \mathbf{R} \to \mathbf{R}$ with an even power`,
    ],
    tools: [
      x`f(-x) = f(x) \ \Rightarrow\ \text{not one-one}`,
      x`x^2 \ge 0,\quad |x| \ge 0`,
    ],
    plan: [
      x`Take $x = 1$ and $x = -1$. Same image? Not one-one.`,
      "Find the lowest value of f.",
      "Name a number below it: it has no pre-image. Not onto.",
    ],
    trap: x`$x^2 = y$ has $x = \pm\sqrt{y}$. Do not lose the minus sign.`,
    board: true,
    make: (seed) => {
      const d = dice(seed + 97);
      if (d.chance(0.5)) return ask(evenCase(d));
      const h = d.int(-3, 3);
      const away = d.int(1, 3);
      const c = d.int(-2, 2);
      const first = h + away;
      const inner = h === 0 ? "x" : `(x${plus(-h)})`;
      return {
        ask: `Let $f(x) = ${inner}^2${plus(c)}$ on $\\mathbf{R}$. The number ${String(first).replace("-", "−")} has a partner with the same image. Which one?`,
        picture: graph({
          f: `(x-(${h}))^2+(${c})`,
          name: "f",
          domain: "R",
          codomain: "R",
          x: [h - 4.4, h + 4.4],
          y: [c - 2, c + 11],
        }),
        input: { is: "number", right: h - away },
        steps: [
          {
            title: "Find the middle",
            say: `The graph is symmetric about $x = ${h}$, because the bracket is zero there.`,
            show: {
              level: c,
              note: `the lowest point is at x = ${String(h).replace("-", "−")}`,
            },
          },
          {
            title: "Go as far to the other side",
            say: `$${first}$ is ${away} to the right of $${h}$. So the partner is ${away} to the left.`,
            math: [`${h}${plus(-away)} = ${h - away}`],
            show: {
              level: away * away + c,
              same: [h - away, first],
              note: "same height",
            },
          },
          {
            title: "Check",
            say: "Both brackets give the same square.",
            math: [`f(${first}) = ${away * away + c} = f(${h - away})`],
            show: { level: away * away + c, same: [h - away, first] },
          },
        ],
        answer: `$x = ${h - away}$`,
      };
    },
  },
  {
    id: "arrows",
    home: "1.2",
    name: "Finite sets and arrows",
    about: "The function is a list of pairs or an arrow diagram.",
    spot: [
      x`$f = \{(1, 4), (2, 5), (3, 6)\}$`,
      "A and B are small sets",
      "roll numbers",
    ],
    tools: [
      x`\text{one-one: all second numbers different}`,
      x`\text{onto: every element of B appears}`,
      x`f : X \to X,\ X \text{ finite: one-one} \iff \text{onto}`,
    ],
    plan: [
      "Read only the second numbers.",
      "A number twice? Not one-one.",
      "A number of B missing? Not onto.",
    ],
    trap: "Do not mix them up: “not one-one” is about a double image, “not onto” is about a missing image.",
    make: (seed) => {
      const d = dice(seed + 101);
      const left = d.int(3, 5);
      const right = d.int(2, 5);
      const start = d.int(1, 6);
      const A = Array.from({ length: left }, (_, i) => String(i + 1));
      const B = Array.from({ length: right }, (_, i) => String(start + i));
      const special = d.chance(0.5) && right >= left;
      const free = d.shuffle(B.map((_, i) => i));
      const images = A.map((_, i) => (special ? free[i] : d.int(0, right - 1)));
      const truth = {
        one: new Set(images).size === left,
        onto: new Set(images).size === right,
      };
      const twice = images.filter((b, i) => images.indexOf(b) !== i);
      const lonely = B.map((_, i) => i).filter((b) => !images.includes(b));
      const users = A.filter((_, i) => images[i] === twice[0]);
      return {
        ask: `Let $A = \\{${A.join(", ")}\\}$, $B = \\{${B.join(", ")}\\}$ and $f = \\{${images.map((b, i) => `(${A[i]}, ${B[b]})`).join(", ")}\\}$. Is f one-one? Is it onto?`,
        picture: {
          kind: "map",
          left: A,
          right: B,
          arrows: images.map((b, i): [number, number] => [i, b]),
        },
        input: { is: "flags", truth },
        steps: [
          {
            title: `One-one? ${truth.one ? "Yes" : "No"}`,
            say: truth.one
              ? "All second numbers are different."
              : `${B[twice[0]]} comes ${users.length === 2 ? "twice" : `${users.length} times`}: it is the image of ${users.join(" and ")}.`,
            show: truth.one
              ? { note: "no two arrows meet" }
              : { clash: [...new Set(twice)], note: "arrows meet" },
            settles: ["one"],
          },
          {
            title: `Onto? ${truth.onto ? "Yes" : "No"}`,
            say: truth.onto
              ? "Every element of B is an image."
              : `${lonely.map((b) => B[b]).join(" and ")} in B ${lonely.length > 1 ? "have" : "has"} no arrow.`,
            show: truth.onto
              ? { note: "nobody is left alone" }
              : { lonely, note: "left alone" },
            settles: ["onto"],
          },
        ],
        answer: inWords(truth),
      };
    },
  },
  {
    id: "linear",
    home: "1.2",
    name: "Straight lines",
    about: x`$f(x) = ax + b$ with $a \ne 0$. On $\mathbf{R}$ always bijective.`,
    spot: ["f(x) = 3 − 4x", "f(x) = 3x", "“show that f is bijective”"],
    tools: [x`f(x) = ax + b \ \Rightarrow\ f^{-1}(y) = \frac{y - b}{a}`],
    plan: [
      x`One-one: $ax_1 + b = ax_2 + b$. Take away b, divide by a.`,
      x`Onto: put $y = ax + b$ and solve: $x = \frac{y - b}{a}$.`,
      "Put this x back into f and show that y comes out.",
    ],
    trap: x`On $\mathbf{Z}$ or $\mathbf{N}$ the x with the fraction may not exist. Then f is not onto.`,
    board: true,
    make: (seed) => {
      const d = dice(seed + 113);
      const a = d.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const b = d.int(-7, 7);
      const f = line(a, b);
      if (d.chance(0.5)) {
        const at = d.int(-4, 4);
        const y = a * at + b;
        return {
          ask: `Let $f : \\mathbf{R} \\to \\mathbf{R}$, $f(x) = ${f.tex}$. Which x has the image $${y}$?`,
          picture: graph({
            f: f.f,
            name: "f",
            domain: "R",
            codomain: "R",
            x: [-5.5, 5.5],
            y: [Math.min(y, b) - 5, Math.max(y, b) + 5],
          }),
          input: { is: "number", right: at },
          steps: [
            {
              title: "Put y = f(x)",
              say: `We need $${f.tex} = ${y}$.`,
              show: { level: y, note: "go along this height" },
            },
            {
              title: "Solve for x",
              say:
                b === 0
                  ? `Divide by $${a}$.`
                  : `Bring ${String(Math.abs(b))} to the other side, then divide by $${a}$.`,
              math: [
                ...(b === 0 ? [] : [`${times(a)} = ${y - b}`]),
                `x = ${at}`,
              ],
              show: { trace: at, note: "and down to x" },
            },
          ],
          answer: `$x = ${at}$`,
        };
      }
      const right = b === 0 ? `\\frac{y}{${a}}` : `\\frac{y${plus(-b)}}{${a}}`;
      const minus = -b;
      const wrong = [
        `\\frac{y${plus(b)}}{${a}}`,
        `${times(a, "y")}${plus(minus)}`,
        b === 0 ? `\\frac{${a}}{y}` : `\\frac{y}{${a}}${plus(minus)}`,
      ].filter((text, i, all) => text !== right && all.indexOf(text) === i);
      const options = d.shuffle([right, ...wrong].slice(0, 4));
      return {
        ask: `To prove that $f(x) = ${f.tex}$ is onto, we need the pre-image of any $y \\in \\mathbf{R}$. Which x is it?`,
        picture: graph({
          f: f.f,
          name: "f",
          domain: "R",
          codomain: "R",
          x: [-4.5, 4.5],
          y: [b - 7, b + 7],
        }),
        input: {
          is: "choice",
          options: options.map((text) => `$x = ${text}$`),
          right: options.indexOf(right),
        },
        steps: [
          {
            title: "Solve y = f(x) for x",
            say:
              b === 0
                ? `Divide by $${a}$.`
                : `First ${b < 0 ? `add $${-b}$` : `take away $${b}$`}, then divide by $${a}$.`,
            math: [
              `y = ${f.tex} \\ \\Rightarrow\\ ${b === 0 ? "" : `y${plus(-b)} = ${times(a)} \\ \\Rightarrow\\ `}x = ${right}`,
            ],
            show: { level: b + 3, note: "each height gives one x" },
          },
          {
            title: "Check",
            say: "Put it back into f. y must come out.",
            math: [
              `f\\left(${right}\\right) = ${a} \\cdot ${right}${plus(b)} = y`,
            ],
            show: { level: b - 3 },
          },
        ],
        answer: `$x = ${right}$`,
      };
    },
  },
  {
    id: "swap",
    home: "1.2",
    name: "Functions on ordered pairs",
    about: x`The input is a pair $(a, b)$ from $A \times B$.`,
    spot: [x`$f : A \times B \to B \times A$`, "f(a, b) = (b, a)"],
    tools: [
      x`(a_1, b_1) = (a_2, b_2) \iff a_1 = a_2 \text{ and } b_1 = b_2`,
      x`n(A \times B) = n(A) \cdot n(B)`,
    ],
    plan: [
      "Start with two pairs as inputs, not with two numbers.",
      "Compare the results part by part.",
      "Onto: write any element of the co-domain and build the pair it comes from.",
    ],
    trap: "Both parts must be compared. One equal part is not enough.",
    make: (seed) => {
      const d = dice(seed + 127);
      const [p, q] = d.pick([
        [2, 2],
        [3, 2],
        [2, 3],
      ]);
      const A = Array.from({ length: p }, (_, i) => i + 1);
      const B = Array.from({ length: q }, (_, i) => "pqr"[i]);
      const pairs = A.flatMap((a) => B.map((b): [number, string] => [a, b]));
      const kind = d.pick(["swap", "first", "second", "double"] as const);
      const image = ([a, b]: [number, string]) =>
        kind === "swap"
          ? `(${b},${a})`
          : kind === "first"
            ? `${a}`
            : kind === "second"
              ? b
              : `(${a},${a})`;
      const right =
        kind === "swap"
          ? pairs.map(image)
          : kind === "first"
            ? A.map(String)
            : kind === "second"
              ? B
              : A.flatMap((a) => A.map((b) => `(${a},${b})`));
      const tex = { swap: "(b, a)", first: "a", second: "b", double: "(a, a)" }[
        kind
      ];
      const to = {
        swap: x`B \times A`,
        first: "A",
        second: "B",
        double: x`A \times A`,
      }[kind];
      const arrows = pairs.map((pair, i): [number, number] => [
        i,
        right.indexOf(image(pair)),
      ]);
      const hit = arrows.map(([, b]) => b);
      const truth = {
        one: new Set(hit).size === pairs.length,
        onto: new Set(hit).size === right.length,
      };
      const [u, v] =
        kind === "second" ? [pairs[0], pairs[q]] : [pairs[0], pairs[1]];
      return {
        ask: `Let $A = \\{${A.join(", ")}\\}$, $B = \\{${B.join(", ")}\\}$ and $f : A \\times B \\to ${to}$ with $f(a, b) = ${tex}$. Is f one-one? Is it onto?`,
        picture: {
          kind: "map",
          left: pairs.map(([a, b]) => `(${a},${b})`),
          right,
          arrows,
          names: [
            "A × B",
            { swap: "B × A", first: "A", second: "B", double: "A × A" }[kind],
          ],
        },
        input: { is: "flags", truth },
        steps: [
          {
            title: `One-one? ${truth.one ? "Yes" : "No"}`,
            say: truth.one
              ? x`$(b_1, a_1) = (b_2, a_2)$ gives $a_1 = a_2$ and $b_1 = b_2$. So the pairs are equal.`
              : `$(${u.join(", ")})$ and $(${v.join(", ")})$ have the same image. One part is forgotten.`,
            show: truth.one
              ? { note: "no two arrows meet" }
              : {
                  clash: [arrows[pairs.indexOf(u)][1]],
                  note: "two pairs, one image",
                },
            settles: ["one"],
          },
          {
            title: `Onto? ${truth.onto ? "Yes" : "No"}`,
            say: truth.onto
              ? "Every element of the co-domain comes from some pair."
              : `$(1, 2)$ is in $A \\times A$, but the images have two equal parts.`,
            show: truth.onto
              ? { note: "nobody is left alone" }
              : {
                  lonely: right
                    .map((_, i) => i)
                    .filter((i) => !hit.includes(i)),
                  note: "left alone",
                },
            settles: ["onto"],
          },
        ],
        answer: inWords(truth),
      };
    },
  },
  {
    id: "piecewise",
    home: "1.2",
    name: "Odd and even cases",
    about: "The rule changes with the type of the number.",
    spot: ["“if n is odd, if n is even”", "two lines after one bracket"],
    tools: [x`\text{odd: } 2r - 1 \text{ or } 2r + 1, \qquad \text{even: } 2r`],
    plan: [
      "Make a table for the first six numbers.",
      "An image comes twice? Not one-one. Done.",
      "All different? Prove it in three cases: both odd, both even, one of each.",
      "Onto: find who is sent to n. Try 2n, n + 1 or n − 1.",
    ],
    trap: "For one-one do not forget the mixed case: one number odd, the other even.",
    board: true,
    make: (seed) => {
      const d = dice(seed + 131);
      const rule = d.pick(HALVES);
      const inputs = Array.from({ length: 6 }, (_, i) => rule.start + i);
      const images = inputs.map(rule.f);
      const shown = Array.from(
        { length: rule.high - rule.low + 1 },
        (_, i) => rule.low + i,
      );
      const arrows = inputs.flatMap((_, i): [number, number][] =>
        shown.includes(images[i]) ? [[i, shown.indexOf(images[i])]] : [],
      );
      const hit = arrows.map(([, b]) => b);
      return {
        ask: `Let $f : ${rule.from} \\to ${rule.from}$ be given by $f(n) = ${rule.tex}$. Is f one-one? Is it onto?`,
        picture: {
          kind: "map",
          left: inputs.map(String),
          right: shown.map(String),
          arrows,
          names: [
            rule.from.includes("W") ? "W" : "N",
            rule.from.includes("W") ? "W" : "N",
          ],
        },
        input: { is: "flags", truth: rule.truth },
        steps: [
          {
            title: "Make a table",
            say: "Put in the first numbers.",
            math: [
              inputs
                .slice(0, 3)
                .map((n, i) => `f(${n}) = ${images[i]}`)
                .join(",\\quad "),
              inputs
                .slice(3)
                .map((n, i) => `f(${n}) = ${images[i + 3]}`)
                .join(",\\quad "),
            ],
            show: { note: "the first six numbers" },
          },
          {
            title: `One-one? ${rule.truth.one ? "Yes" : "No"}`,
            say: rule.one,
            show: rule.truth.one
              ? { note: "no two arrows meet" }
              : {
                  clash: [
                    ...new Set(hit.filter((b, i) => hit.indexOf(b) !== i)),
                  ],
                  note: "arrows meet",
                },
            settles: ["one"],
          },
          {
            title: `Onto? ${rule.truth.onto ? "Yes" : "No"}`,
            say: rule.onto,
            show: rule.truth.onto
              ? { note: "nobody is left alone" }
              : { lonely: [shown.indexOf(4)], note: "4 has no arrow" },
            settles: ["onto"],
          },
        ],
        answer: inWords(rule.truth),
      };
    },
  },
  {
    id: "fraction",
    home: "1.2",
    name: "x above and below",
    about: x`$f(x) = \frac{ax + b}{cx + d}$ with one number left out of each set.`,
    spot: [
      x`$\mathbf{R} - \{3\} \to \mathbf{R} - \{1\}$`,
      x`$f(x) = \frac{x - 2}{x - 3}$`,
    ],
    tools: [
      x`\text{left out of the domain: } x = -\frac{d}{c}`,
      x`\text{left out of the co-domain: } y = \frac{a}{c}`,
      x`y = \frac{ax + b}{cx + d} \ \Rightarrow\ x = \frac{b - dy}{cy - a}`,
    ],
    plan: [
      "One-one: cross multiply. The products of the two x cancel.",
      "Onto: multiply out, collect all x on one side, take x out as a factor.",
      "Show that this x is allowed.",
    ],
    trap: x`Without the line “$x \ne 3$, so $x \in A$” the proof of onto is not complete.`,
    board: true,
    make: (seed) => {
      const d = dice(seed + 149);
      for (;;) {
        const c = d.pick([1, 1, 2]);
        const a = c * d.int(-3, 4);
        const b = d.int(-6, 6);
        const p = d.int(-4, 4);
        const low = -c * p;
        if (a === 0 || p === 0 || a * low - b * c === 0) continue;
        const q = a / c;
        const top = `${times(a)}${plus(b)}`;
        const bottom = `${times(c)}${plus(low)}`;
        const tex = `\\frac{${top}}{${bottom}}`;
        const picture = graph({
          f: `((${a})x+(${b}))/((${c})x+(${low}))`,
          name: "f",
          domain: "R",
          codomain: "R",
          x: [p - 7, p + 7],
          y: [q - 7, q + 7],
          guides: [{ x: p }, { y: q }],
        });
        const lower: Step = {
          title: "Where is the denominator zero?",
          say: `$${bottom} = 0$ gives $x = ${p}$. There we would divide by zero.`,
          show: { note: "the upright red line" },
        };
        const upper: Step = {
          title: "Solve y = f(x) for x",
          say: "Multiply out and collect all x on one side.",
          math: [
            `y(${bottom}) = ${top}`,
            `x(${times(c, "y")}${plus(-a)}) = ${b}${plus(-low).replace(/(\d+)$/, (n) => (n === "1" ? "y" : `${n}y`))}`,
            `x = \\frac{${b === 0 ? "" : b}${plus(-low).replace(/(\d+)$/, (n) => (n === "1" ? "y" : `${n}y`))}}{${times(c, "y")}${plus(-a)}}`,
          ],
          show: { level: q + 3, note: "one x for this height" },
        };
        const last: Step = {
          title: "Where does this x not exist?",
          say: `The denominator $${times(c, "y")}${plus(-a)}$ is zero for $y = ${q}$. So ${String(q).replace("-", "−")} is not an image.`,
          show: { level: q, note: "the graph never reaches this height" },
        };
        const domain = d.chance(0.4);
        return {
          ask: domain
            ? `$f(x) = ${tex}$. Which number must be left out of the **domain**?`
            : `$f : \\mathbf{R} - \\{${p}\\} \\to \\mathbf{R} - \\{k\\}$ with $f(x) = ${tex}$ is onto. Find k.`,
          picture,
          input: { is: "number", right: domain ? p : q },
          steps: domain ? [lower] : [lower, upper, last],
          answer: domain ? `$x = ${p}$` : `$k = ${q}$`,
        };
      }
    },
  },
];
export { fraction, graph, plus, times, type Case, ask as askFunction };
