import { detail, solve, type Line, type Way } from "../shared/exercises";
import type { Story } from "../shared/frames";
import { display } from "../shared/long-tex";

const x = String.raw;
export type Pair = [tex: string, say: string];

/** Derivatives that the solutions use. The keys are short names. */
export const RULE = {
  power: [
    x`\frac{d}{dx}x^n = n\,x^{n-1}`,
    "Bring the power to the front. Then make the power 1 smaller.",
  ],
  root: [
    x`\frac{d}{dx}\sqrt x = \frac{1}{2\sqrt x}`,
    "Derivative of a square root.",
  ],
  sin: [x`\frac{d}{dx}\sin x = \cos x`, "Sine becomes cosine."],
  cos: [x`\frac{d}{dx}\cos x = -\sin x`, "Cosine becomes minus sine."],
  tan: [x`\frac{d}{dx}\tan x = \sec^2x`, "Tangent becomes secant square."],
  cot: [
    x`\frac{d}{dx}\cot x = -\text{cosec}^2x`,
    "Cotangent becomes minus cosecant square.",
  ],
  sec: [
    x`\frac{d}{dx}\sec x = \sec x\tan x`,
    "Secant becomes secant times tangent.",
  ],
  asin: [
    x`\frac{d}{dx}\sin^{-1}x = \frac{1}{\sqrt{1-x^2}}`,
    "Derivative of the inverse sine.",
  ],
  acos: [
    x`\frac{d}{dx}\cos^{-1}x = -\frac{1}{\sqrt{1-x^2}}`,
    "The same as for inverse sine, but with a minus.",
  ],
  atan: [
    x`\frac{d}{dx}\tan^{-1}x = \frac{1}{1+x^2}`,
    "Derivative of the inverse tangent.",
  ],
  exp: [x`\frac{d}{dx}e^x = e^x`, "The exponential function does not change."],
  expa: [
    x`\frac{d}{dx}a^x = a^x\log a`,
    "For another base there is a factor log a.",
  ],
  log: [
    x`\frac{d}{dx}\log x = \frac1x`,
    "Derivative of the logarithm (base e).",
  ],
  chain: [
    x`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}`,
    "Chain rule: outside first, then multiply with the derivative of the inside.",
  ],
  product: [
    x`(uv)' = u'v+uv'`,
    "Product rule: change one factor after the other, then add.",
  ],
  quotient: [
    x`\left(\frac uv\right)' = \frac{u'v-uv'}{v^2}`,
    "Quotient rule: the minus sign belongs to the part with v′.",
  ],
  logs: [x`\log(u^v) = v\log u`, "The logarithm brings the power down."],
  logm: [x`\log(ab) = \log a+\log b`, "A product becomes a sum."],
  logq: [x`\log\frac ab = \log a-\log b`, "A quotient becomes a difference."],
  logd: [
    x`\frac{d}{dx}\log y = \frac1y\cdot\frac{dy}{dx}`,
    "Chain rule for log y, because y depends on x.",
  ],
  param: [
    x`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`,
    "Speed upwards divided by speed to the right.",
  ],
  implicit: [
    x`\frac{d}{dx}g(y) = g'(y)\cdot\frac{dy}{dx}`,
    "Every y brings a factor dy/dx, because y depends on x.",
  ],
  second: [
    x`\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)`,
    "Take the derivative two times.",
  ],
  one: [x`\sin^2x+\cos^2x = 1`, "Sine square plus cosine square is always 1."],
  double: [x`\sin 2x = 2\sin x\cos x`, "Double angle."],
  limit: [
    x`\lim_{x\to c^-}f(x) = \lim_{x\to c^+}f(x) = f(c)`,
    "f is continuous at c: the left limit, the right limit and the value are equal.",
  ],
} satisfies Record<string, Pair>;
export type Rule = keyof typeof RULE;
export const rules = (...names: Rule[]): Pair[] =>
  names.map((name) => RULE[name]);
export const DY: Pair = [
  x`\frac{dy}{dx}`,
  "derivative of y: the slope of the graph",
];
export const D2: Pair = [
  x`\frac{d^2y}{dx^2}`,
  "second derivative: how the slope changes",
];

/** Gives every step a place on the slider of its picture. */
export function spread(story: Story, ways: Way[]): Way[] {
  const { min, max } = story.control;
  const put = <T extends { at?: number }>(list: T[]): T[] =>
    list.map((step, i) => ({
      ...step,
      at:
        step.at ??
        Number(
          (
            min +
            (max - min) *
              (list.length > 1 ? 0.2 + (0.6 * i) / (list.length - 1) : 0.5)
          ).toFixed(3),
        ),
    }));
  return ways.map((way) => ({
    ...way,
    steps: put(way.steps),
    detail: way.detail && { ...way.detail, steps: put(way.detail.steps) },
  }));
}

/* ---------- Continuity ---------- */

export interface Check {
  /** Place as TeX. */
  c: string;
  /** Rule and its limit on both sides, and the value. */
  left: [rule: string, value: string];
  right: [rule: string, value: string];
  value: [rule: string, value: string];
  ok: boolean;
  at: number;
}
const same = (rule: string, value: string) =>
  rule === value ? value : `${rule} = ${value}`;
const verdict = ({ c, ok }: Check) =>
  ok
    ? `All three numbers are equal. So $f$ is **continuous** at $x = ${c}$.`
    : `The three numbers are not all equal. So $f$ is **not continuous** at $x = ${c}$.`;
export const checkShort = (one: Check): Line => [
  `Check x = ${plain(one.c)}`,
  x`$$\lim_{x\to ${one.c}^-}f(x) = ${same(...one.left)}$$
$$\lim_{x\to ${one.c}^+}f(x) = ${same(...one.right)}$$
$$f(${one.c}) = ${same(...one.value)}$$
${verdict(one)}`,
  one.at,
];
const plain = (tex: string) =>
  tex
    .replace(/\\frac\{?(\\pi|\w+)\}?\{?(\w+)\}?/g, "$1/$2")
    .replace(/\\pi/g, "π")
    .replace("-", "−");
export const checkLong = (one: Check): Line[] => [
  [
    `Come from the left to ${plain(one.c)}`,
    x`For $x<${one.c}$ use the rule of the left side.
$$\lim_{x\to ${one.c}^-}f(x) = ${same(...one.left)}$$`,
    one.at,
  ],
  [
    `Come from the right to ${plain(one.c)}`,
    x`For $x>${one.c}$ use the rule of the right side.
$$\lim_{x\to ${one.c}^+}f(x) = ${same(...one.right)}$$`,
    one.at,
  ],
  [
    `Value at ${plain(one.c)}, then compare`,
    `$$f(${one.c}) = ${same(...one.value)}$$\n${verdict(one)}`,
    one.at,
  ],
];
interface Continuity {
  checks: Check[];
  /** Why there is no problem at the other places. */
  rest: string;
  result: string;
  idea?: string;
  name?: string;
  formulas?: Pair[];
  letters?: Pair[];
  before?: Line;
}
export function continuityWay({
  checks,
  rest,
  result,
  idea,
  name = "Left, right, value",
  formulas = [],
  letters = [],
  before,
}: Continuity): Way {
  return solve(
    name,
    idea ??
      "A gap is only possible where the rule changes. Check these places.",
    [
      ...(before ? [before] : []),
      ...checks.map(checkShort),
      ["Result", `${rest} ${result}`, checks[checks.length - 1].at],
    ],
    detail(
      [RULE.limit, ...formulas],
      [
        [
          x`\lim_{x\to c^-}f(x)`,
          "left limit: the height that you reach when you come from the left",
        ],
        [
          x`\lim_{x\to c^+}f(x)`,
          "right limit: the height that you reach when you come from the right",
        ],
        ["f(c)", "value of the function at $c$"],
        ...letters,
      ],
      ...(before ? [before] : []),
      ["Where can a gap be?", rest, checks[0].at],
      ...checks.flatMap(checkLong),
      ["Result", result, checks[checks.length - 1].at],
    ),
  );
}

/* ---------- Derivatives ---------- */

const NAMES = ["u", "v", "w"];
const words: [RegExp, string, Rule][] = [
  [/^\\sin\^\{-1\}/, "the inverse sine", "asin"],
  [/^\\cos\^\{-1\}/, "the inverse cosine", "acos"],
  [/^\\tan\^\{-1\}/, "the inverse tangent", "atan"],
  [/^\\sin/, "the sine", "sin"],
  [/^\\cos/, "the cosine", "cos"],
  [/^\\tan/, "the tangent", "tan"],
  [/^\\cot/, "the cotangent", "cot"],
  [/^\\sec/, "the secant", "sec"],
  [/^e\^/, "the exponential function", "exp"],
  [/^\\log/, "the logarithm", "log"],
  [/\\sqrt/, "the square root", "root"],
  [/\^/, "the power", "power"],
];
const kindOf = (f: string) => words.find(([test]) => test.test(f));
export interface Chain {
  y: string;
  /** Where the function is defined, for example "x>1". */
  domain?: string;
  /** Layers from the inside to the outside. The letter u is the layer before. */
  layers: [f: string, rate: string][];
  /** Rate of every layer written with x, from the outside to the inside. */
  factors: string[];
  result: string;
  /** Lines between the product and the result. */
  tidy?: string;
  more?: Pair[];
  letters?: Pair[];
  note?: Line;
}
const letterIn = (tex: string, letter: string) =>
  tex.replace(/(?<![\\a-z])u(?![a-z])/g, letter);
/** Chain rule, layer after layer. */
export function chainWay({
  y,
  layers,
  factors,
  result,
  tidy,
  more = [],
  letters = [],
  note,
}: Chain): Way {
  const n = layers.length;
  // Inside: u = …, then v = … with u inside, and y on the outside.
  const name = (i: number) => (i === n - 1 ? "y" : NAMES[i]);
  const f = (i: number) =>
    i ? letterIn(layers[i][0], NAMES[i - 1]) : layers[0][0];
  const rate = (i: number) =>
    i ? letterIn(layers[i][1], NAMES[i - 1]) : layers[0][1];
  const below = (i: number) => (i ? NAMES[i - 1] : "x");
  const order = Array.from({ length: n }, (_, i) => n - 1 - i);
  const used = [
    ...new Set(
      layers.map(([g]) => kindOf(g)?.[2]).filter((r): r is Rule => Boolean(r)),
    ),
  ];
  const product = factors
    .map((g) =>
      /^-|[+-]/.test(g.replace(/\{[^{}]*\}|\([^()]*\)/g, "")) &&
      factors.length > 1
        ? `(${g})`
        : g,
    )
    .join(x`\cdot `);
  return solve(
    "Chain rule",
    "Peel the layers from the outside to the inside. Multiply all derivatives.",
    [
      [
        "See the layers",
        order.map((i) => `$$${name(i)} = ${f(i)}$$`).join("\n"),
      ],
      [
        "Derivative of each layer",
        order
          .map((i) => x`$$\frac{d${name(i)}}{d${below(i)}} = ${rate(i)}$$`)
          .join("\n"),
      ],
      [
        "Multiply",
        `$$\\frac{dy}{dx} = ${product}$$\n${tidy ? `$$= ${tidy}$$\n` : ""}$$= ${result}$$`,
      ],
    ],
    detail(
      [RULE.chain, ...rules(...used), ...more],
      [
        DY,
        ...NAMES.slice(0, n - 1).map((letter, i): Pair => [
          letter,
          `short name for the inside: $${f(i)}$`,
        ]),
        ...letters,
      ],
      [
        "Find the layers",
        x`Look at $y = ${y}$ like an onion. From the outside to the inside:
${order.map((i) => `$$${name(i)} = ${f(i)}$$`).join("\n")}`,
      ],
      ...order.map((i, k): Line => [
        k === 0 ? "Outer layer" : i === 0 ? "Inner layer" : "Next layer",
        [
          ...(kindOf(layers[i][0])
            ? [`This is ${kindOf(layers[i][0])![1]}.`]
            : []),
          x`$$\frac{d${name(i)}}{d${below(i)}} = ${rate(i)}$$`,
          ...(i ? ["The inside stays as it is:", `$$${factors[k]}$$`] : []),
        ].join("\n"),
      ]),
      ["Multiply all derivatives", `$$\\frac{dy}{dx} = ${product}$$`],
      [
        "Write it nicely",
        `${tidy ? `$$= ${tidy}$$\n` : ""}$$\\frac{dy}{dx} = ${result}$$`,
      ],
      ...(note ? [note] : []),
    ),
  );
}

interface Product {
  y: string;
  u: string;
  v: string;
  du: string;
  dv: string;
  put: string;
  result: string;
  used: Rule[];
  /** How the derivatives of u and v were found. */
  say?: [string, string];
  steps?: Line[];
  more?: Pair[];
  letters?: Pair[];
}
/** Product rule or quotient rule. */
export function twoWay(
  kind: "product" | "quotient",
  {
    y,
    u,
    v,
    du,
    dv,
    put,
    result,
    used,
    say = ["", ""],
    steps = [],
    more = [],
    letters = [],
  }: Product,
): Way {
  const times = kind === "product";
  const rule = times
    ? x`\frac{dy}{dx} = u'v+uv'`
    : x`\frac{dy}{dx} = \frac{u'v-uv'}{v^2}`;
  return solve(
    times ? "Product rule" : "Quotient rule",
    times
      ? "Two factors: change one after the other."
      : "Top is u, below is v.",
    [
      ["Name both parts", `$$u = ${u}$$\n$$v = ${v}$$`],
      ["Derivatives", `$$u' = ${du}$$\n$$v' = ${dv}$$`],
      ["Put them in", `$$${rule}$$\n$$= ${put}$$`],
      ["Result", display(x`\frac{dy}{dx}`, result)],
    ],
    detail(
      [RULE[kind], ...rules(...used), ...more],
      [
        DY,
        [
          "u,\\ v",
          times ? "the two factors" : "the part on top and the part below",
        ],
        ["u',\\ v'", "their derivatives"],
        ...letters,
      ],
      [
        "What do we see?",
        `$y = ${y}$ is a ${kind}.\n$$u = ${u}$$\n$$v = ${v}$$`,
      ],
      ["Derivative of u", `${say[0] ? `${say[0]}\n` : ""}$$u' = ${du}$$`],
      ["Derivative of v", `${say[1] ? `${say[1]}\n` : ""}$$v' = ${dv}$$`],
      [`Use the ${kind} rule`, `$$${rule}$$\n$$= ${put}$$`],
      ...steps,
      ["Result", display(x`\frac{dy}{dx}`, result)],
    ),
  );
}

interface Implicit {
  equation: string;
  /** Term, its derivative, and why. */
  terms: [term: string, derivative: string, why?: string][];
  /** The whole line after the derivative. */
  line: string;
  collect: string;
  result: string;
  used?: Rule[];
  letters?: Pair[];
  after?: Line;
}
/** Derivative of both sides, although y is not alone. */
export function implicitWay({
  equation,
  terms,
  line,
  collect,
  result,
  used = [],
  letters = [],
  after,
}: Implicit): Way {
  return solve(
    "Derivative of both sides",
    "Do not solve for y. Every time you change a y, write the factor dy/dx.",
    [
      ["Derivative of both sides", `$$${line}$$`],
      ["Put dy/dx on one side", `$$${collect}$$`],
      ["Divide", display(x`\frac{dy}{dx}`, result)],
    ],
    detail(
      [RULE.implicit, ...rules(...used)],
      [DY, ...letters],
      [
        "The idea",
        x`$y$ depends on $x$. So the derivative of $y$ is $\frac{dy}{dx}$, and the derivative of $y^2$ is $2y\frac{dy}{dx}$.
$$${equation}$$`,
      ],
      ...terms.map(([term, derivative, why]): Line => [
        "Take one part",
        `$$\\frac{d}{dx}\\left(${term}\\right) = ${derivative}$$${why ? `\n${why}` : ""}`,
      ]),
      ["Write the whole line", `$$${line}$$`],
      ["Put all parts with dy/dx on one side", `$$${collect}$$`],
      ["Divide", display(x`\frac{dy}{dx}`, result)],
      ...(after ? [after] : []),
    ),
  );
}

interface Param {
  letter?: string;
  x: string;
  y: string;
  dx: string;
  dy: string;
  /** How both derivatives are found. */
  how?: [string, string];
  ratio: string;
  result: string;
  used: Rule[];
  letters?: Pair[];
  steps?: Line[];
  more?: Pair[];
  /** What the picture means. */
  end?: string;
}
export function paramWay({
  letter = "t",
  x: px,
  y: py,
  dx,
  dy,
  how = ["", ""],
  ratio,
  result,
  used,
  letters = [],
  steps = [],
  more = [],
  end,
}: Param): Way {
  const [ax, ay] = [`\\frac{dx}{d${letter}}`, `\\frac{dy}{d${letter}}`];
  return solve(
    "Two speeds",
    `Find the derivative of x and of y for the parameter. Then divide.`,
    [
      ["Derivative of x", `$$${ax} = ${dx}$$`],
      ["Derivative of y", `$$${ay} = ${dy}$$`],
      [
        "Divide",
        `$$\\frac{dy}{dx} = ${ratio}${ratio === result ? "" : ` = ${result}`}$$`,
      ],
    ],
    detail(
      [
        [
          `\\frac{dy}{dx} = \\frac{dy/d${letter}}{dx/d${letter}}`,
          "Speed upwards divided by speed to the right.",
        ],
        ...rules(...used),
        ...more,
      ],
      [
        [letter, "the parameter: think of it as the time"],
        [ax, "how fast x changes (to the right)"],
        [ay, "how fast y changes (upwards)"],
        ...letters,
      ],
      [
        "The idea",
        `x and y both depend on $${letter}$.\n$$x = ${px}$$\n$$y = ${py}$$`,
      ],
      ["Derivative of x", `${how[0] ? `${how[0]}\n` : ""}$$${ax} = ${dx}$$`],
      ["Derivative of y", `${how[1] ? `${how[1]}\n` : ""}$$${ay} = ${dy}$$`],
      ["Divide: up by right", `$$\\frac{dy}{dx} = ${ratio}$$`],
      ...steps,
      ["Result", `$$\\frac{dy}{dx} = ${result}$$${end ? `\n${end}` : ""}`],
    ),
  );
}

/** One power like u^v: take the logarithm. */
export interface Power {
  /** Name of this part, or "y" if it is alone. */
  name: string;
  tex: string;
  log: string;
  /** Derivative of the logarithm. */
  d: string;
  result: string;
}
interface LogSum {
  y: string;
  powers: Power[];
  /** Another part with its derivative. */
  other?: [name: string, tex: string, derivative: string, how: string];
  result: string;
  used: Rule[];
  signs?: string;
  letters?: Pair[];
  more?: Pair[];
}
/** Logarithmic differentiation for powers with x in the exponent. */
export function logWay({
  y,
  powers,
  other,
  result,
  used,
  signs,
  letters = [],
  more = [],
}: LogSum): Way {
  const alone = powers.length === 1 && !other;
  const names = [...powers.map((p) => p.name), ...(other ? [other[0]] : [])];
  const one = (p: Power, long: boolean): Line => [
    alone ? "Take the logarithm" : `Part ${p.name}`,
    x`$$${p.name} = ${p.tex}$$
$$\log ${p.name} = ${p.log}$$
${display(x`\frac1${p.name}\cdot\frac{d${p.name}}{dx}`, p.d)}${long ? `\nMultiply with $${p.name}$:` : ""}
${display(x`\frac{d${p.name}}{dx}`, p.result)}`,
  ];
  return solve(
    "Take the logarithm",
    "x stands in the base **and** in the exponent. The logarithm brings the exponent down.",
    [
      ...powers.map((p) => one(p, false)),
      ...(other
        ? [
            [
              `Part ${other[0]}`,
              `$$${other[0]} = ${other[1]}$$\n$$\\frac{d${other[0]}}{dx} = ${other[2]}$$`,
            ] as Line,
          ]
        : []),
      ["Result", display(x`\frac{dy}{dx}`, result)],
    ],
    detail(
      [RULE.logs, RULE.logd, ...rules(...used), ...more],
      [
        DY,
        ...(alone
          ? []
          : [[names.join(",\\ "), "names for the parts of $y$"] as Pair]),
        ...letters,
      ],
      [
        "Why the logarithm?",
        `The power rule needs a fixed exponent. The rule for $a^x$ needs a fixed base. Here **both** change. So we take the logarithm first.${alone ? "" : `\nEach part gets its own name, because $\\log(u+v)$ is **not** $\\log u+\\log v$.\n$$y = ${signs ?? names.join("+")}$$`}`,
      ],
      ...powers.flatMap((p): Line[] => [
        [
          alone ? "Take the logarithm" : `Part ${p.name}: take the logarithm`,
          x`$$${p.name} = ${p.tex}$$
$$\log ${p.name} = ${p.log}$$`,
        ],
        [
          alone
            ? "Derivative of both sides"
            : `Part ${p.name}: derivative of both sides`,
          x`Left side with the chain rule, right side with the product rule.
${display(x`\frac1${p.name}\cdot\frac{d${p.name}}{dx}`, p.d)}`,
        ],
        [
          alone ? "Multiply with y" : `Part ${p.name}: multiply with ${p.name}`,
          x`${display(x`\frac{d${p.name}}{dx}`, p.result)}`,
        ],
      ]),
      ...(other
        ? [
            [
              `Part ${other[0]}`,
              `${other[3]}\n$$\\frac{d${other[0]}}{dx} = ${other[2]}$$`,
            ] as Line,
          ]
        : []),
      [
        alone ? "Result" : "Put the parts together",
        display(x`\frac{dy}{dx}`, result),
      ],
    ),
  );
}

interface Second {
  y: string;
  first: string;
  second: string;
  how: [string, string];
  used: Rule[];
  /** Steps after the second derivative. */
  after?: Line[];
  letters?: Pair[];
}
export function secondWay({
  y,
  first,
  second,
  how,
  used,
  after = [],
  letters = [],
}: Second): Way {
  return solve(
    "Derivative two times",
    "Take the derivative. Then take the derivative of the result.",
    [
      ["First derivative", `$$\\frac{dy}{dx} = ${first}$$`],
      ["Second derivative", `$$\\frac{d^2y}{dx^2} = ${second}$$`],
      ...after,
    ],
    detail(
      [RULE.second, ...rules(...used)],
      [DY, D2, ...letters],
      ["Given", `$$y = ${y}$$`],
      ["First derivative", `${how[0]}\n$$\\frac{dy}{dx} = ${first}$$`],
      ["Second derivative", `${how[1]}\n$$\\frac{d^2y}{dx^2} = ${second}$$`],
      ...after,
      ...(after.length
        ? []
        : [
            [
              "What does it tell?",
              "If the second derivative is positive, the road bends up like a bowl. If it is negative, it bends down like a hat.",
            ] as Line,
          ]),
    ),
  );
}
/** Free solution with formulas from the list. */
export const free = (
  name: string,
  idea: string,
  used: (Rule | Pair)[],
  letters: Pair[],
  short: Line[],
  ...long: Line[]
): Way =>
  solve(
    name,
    idea,
    short,
    detail(
      used.map((one) => (typeof one === "string" ? RULE[one] : one)),
      letters,
      ...long,
    ),
  );
