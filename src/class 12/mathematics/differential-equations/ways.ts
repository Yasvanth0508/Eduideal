import { INT, type Pair } from "../integrals/table";
import {
  detail,
  solve,
  type Line,
  type Part,
  type Question,
  type Way,
} from "../shared/exercises";
import type { Story } from "../shared/frames";
import { spread } from "../shared/spread";
import { house, type HouseSpec } from "./2d-frames/floors";
import { sail, type SailSpec } from "./2d-frames/sail";

export { INT };
export type { Pair };
const x = String.raw;
export type Step = [title: string, text: string];
export const lines = (...tex: string[]) =>
  tex.map((one) => `$$${one}$$`).join("\n");

/** Formulas of this chapter. */
export const DE = {
  order: [
    x`\text{order} = \text{highest derivative}`,
    "Look for the derivative with the most dashes.",
  ],
  degree: [
    x`\text{degree} = \text{power of this derivative}`,
    "Only if no derivative is inside sin, cos, e or log.",
  ],
  separate: [
    x`\frac{dy}{dx} = g(x)h(y)\ \Rightarrow\ \int\frac{dy}{h(y)} = \int g(x)\,dx`,
    "All y to one side, all x to the other side. Then integrate.",
  ],
  homog: [
    x`y = vx\ \Rightarrow\ \frac{dy}{dx} = v+x\frac{dv}{dx}`,
    "Product rule: v also depends on x.",
  ],
  homogY: [
    x`x = vy\ \Rightarrow\ \frac{dx}{dy} = v+y\frac{dv}{dy}`,
    "The same with x and y exchanged.",
  ],
  factor: [
    x`\frac{dy}{dx}+Py = Q\ \Rightarrow\ \text{IF} = e^{\int P\,dx}`,
    "IF is the integrating factor.",
  ],
  linear: [
    x`y\cdot\text{IF} = \int(Q\cdot\text{IF})\,dx+C`,
    "After multiplying with IF, the left side is one derivative.",
  ],
  factorY: [
    x`\frac{dx}{dy}+P_1x = Q_1\ \Rightarrow\ \text{IF} = e^{\int P_1\,dy}`,
    "The same with x and y exchanged.",
  ],
  linearY: [
    x`x\cdot\text{IF} = \int(Q_1\cdot\text{IF})\,dy+C`,
    "Here x is the unknown function.",
  ],
} satisfies Record<string, Pair>;
type Use = keyof typeof DE | keyof typeof INT | Pair;
const pairs = (list: Use[]): Pair[] =>
  list.map((one) =>
    typeof one !== "string"
      ? one
      : one in DE
        ? DE[one as keyof typeof DE]
        : INT[one as keyof typeof INT],
  );
const SLOPE: Pair = [
  x`\frac{dy}{dx}`,
  "slope of the path at the place (x, y). Also written y′",
];
const C: Pair = ["C", "any fixed number: it chooses one path"];
const LOOK = (what: string): Line => ["Look at the picture", what];

/** Order and degree. */
export function floors(
  spec: HouseSpec & {
    /** Highest derivative and all derivatives in TeX. */
    high: string;
    list: string;
    why: string;
  },
): { story: Story; ways: Way[]; answer: string } {
  const { order, degree, high, list, why } = spec;
  const story = house(spec);
  const answer =
    degree === null
      ? `Order $${order}$; degree not defined`
      : `Order $${order}$; degree $${degree}$`;
  return {
    story,
    answer,
    ways: spread(story, [
      solve(
        "Find the highest derivative",
        "Order: the highest derivative. Degree: its power.",
        [
          ["Order", `The highest derivative is $${high}$. Order $${order}$.`],
          ["Degree", why],
        ],
        detail(
          pairs(["order", "degree"]),
          [
            ["y',\\ y'',\\ y'''", "first, second and third derivative of y"],
            ["y^{(4)}", "fourth derivative"],
          ],
          [
            "Collect all derivatives",
            `The equation has these derivatives: $${list}$. In the picture each one has a light on its own floor.`,
          ],
          [
            "Find the highest one",
            `The highest floor with a light is $${high}$. So the **order** is $${order}$.`,
          ],
          [
            "Is a derivative locked in?",
            degree === null
              ? why
              : "No derivative is inside sin, cos, e or log. So there is a degree.",
          ],
          ["Degree", degree === null ? "The degree is **not defined**." : why],
        ),
      ),
    ]),
  };
}

export type Integral = [integral: string, result: string, why?: string];
export interface Start {
  /** "y = 1 when x = 0" in TeX. */
  at: string;
  put: string;
  C: string;
}
interface Common {
  idea?: string;
  tidy?: Step[];
  start?: Start;
  result: string;
  used?: Use[];
  letters?: Pair[];
  /** Added to the result, for example the option. */
  after?: string;
}
const side = (name: string, [task, result, why]: Integral): Line => [
  `Integrate the side with ${name}`,
  `${why ? `${why}\n` : ""}${lines(`${task} = ${result}`)}`,
];
const find = ({ at, put, C: value }: Start) => lines(at, put, value);
const last = ({ result, after }: Common) =>
  `${lines(result)}${after ? `\n${after}` : ""}`;
const fixed = (start?: Start): Line[] =>
  start
    ? [
        [
          "Use the given place",
          `The path must go through this place. So we can find $C$.\n${find(start)}`,
        ],
      ]
    : [];

/** Separate the variables. */
export function separate({
  idea = "All y to one side, all x to the other side. Then integrate.",
  before = [],
  how,
  sep,
  left,
  right,
  sum,
  tidy = [],
  start,
  used = [],
  letters = [],
  names = ["y", "x"],
  name = "Separate the variables",
  ...rest
}: Common & {
  before?: Step[];
  how: string;
  sep: string;
  left: Integral;
  right: Integral;
  sum: string;
  names?: [string, string];
  name?: string;
}): Way {
  return solve(
    name,
    idea,
    [
      ["Separate", [...before.map(([, t]) => t), lines(sep)].join("\n")],
      ["Integrate both sides", lines(sum)],
      ...(tidy.length
        ? [["Make it simple", tidy.map(([, t]) => t).join("\n")] as Line]
        : []),
      ...(start ? [["Find C", find(start)] as Line] : []),
      ["Result", last(rest)],
    ],
    detail(
      pairs(["separate", ...used]),
      [SLOPE, C, ...letters],
      ...before,
      [
        `${names[0]} to one side, ${names[1]} to the other`,
        `${how}\n${lines(sep)}`,
      ],
      side(names[0], left),
      side(names[1], right),
      [
        "Write both sides together",
        `One constant $C$ is enough for both sides.\n${lines(sum)}`,
      ],
      ...tidy,
      ...fixed(start),
      ["Result", last(rest)],
      LOOK(
        start
          ? "The boat starts at the given place. All white marks fit to its path."
          : "The number $C$ stays the same on the whole path. Another $C$ gives another path (dotted lines).",
      ),
    ),
  );
}

/** Homogeneous equation: y = vx. */
export function homogeneous({
  F,
  same,
  v,
  free,
  sep,
  left,
  right,
  sum,
  tidy = [],
  start,
  used = [],
  letters = [],
  turned,
  ...rest
}: Common & {
  /** Slope as a fraction. */
  F: string;
  /** Test with λ. */
  same: string;
  /** Equation with v, and the same with x · dv/dx alone. */
  v: string;
  free: string;
  sep: string;
  left: Integral;
  right?: Integral;
  sum: string;
  /** x = vy instead of y = vx. */
  turned?: boolean;
}): Way {
  const [a, b] = turned ? ["x", "y"] : ["y", "x"];
  const put = `${a} = v${b}`;
  return solve(
    `Homogeneous: put ${put}`,
    `The slope depends only on $\\frac ${a}${b}$. So put $${put}$.`,
    [
      ["Make the slope free", lines(F)],
      [`Put ${put}`, lines(v, free)],
      ["Separate and integrate", lines(sep, sum)],
      ...(tidy.length || start
        ? [
            [
              start ? "Go back and find C" : `Go back to ${a}`,
              [...tidy.map(([, t]) => t), ...(start ? [find(start)] : [])].join(
                "\n",
              ),
            ] as Line,
          ]
        : []),
      ["Result", last(rest)],
    ],
    detail(
      pairs([turned ? "homogY" : "homog", ...used]),
      [
        SLOPE,
        ["v", `short name for ${a} divided by ${b}`],
        [x`\lambda`, "any factor (say: lambda)"],
        C,
        ...letters,
      ],
      ["Make the slope free", lines(F)],
      [
        "Is it homogeneous?",
        `Write $\\lambda x$ for $x$ and $\\lambda y$ for $y$. The factor $\\lambda$ cancels:\n${lines(same)}\nSo the slope depends only on $\\frac ${a}${b}$. In the picture all orange marks on one line are parallel.`,
      ],
      [
        `Put ${put}`,
        `The derivative of the product $v\\cdot ${b}$ has two parts.\n${lines(v)}`,
      ],
      ["Take v to the other side", lines(free)],
      [`v to one side, ${b} to the other`, lines(sep)],
      side("v", left),
      side(b, right ?? [`\\int\\frac{d${b}}{${b}}`, `\\log|${b}|`]),
      ["Write both sides together", lines(sum)],
      ...tidy,
      ...fixed(start),
      ["Result", last(rest)],
    ),
  );
}

/** Linear equation: integrating factor. */
export function linear({
  form,
  how,
  P,
  Q,
  sumP,
  IF,
  eq,
  inner,
  got,
  tidy = [],
  start,
  used = [],
  letters = [],
  turned,
  ...rest
}: Common & {
  /** dy/dx + Py = Q. */
  form: string;
  how?: string;
  P: string;
  Q: string;
  sumP: string;
  IF: string;
  eq: string;
  /** How the integral on the right side is solved. */
  inner: Step[];
  /** The equation after integrating. */
  got: string;
  /** x is the unknown function. */
  turned?: boolean;
}): Way {
  const [p, q] = turned ? ["P_1", "Q_1"] : ["P", "Q"];
  const y = turned ? "x" : "y";
  return solve(
    "Integrating factor",
    "Multiply with a clever factor. Then the left side becomes one derivative.",
    [
      ["Standard form", `${lines(form)}\n$${p} = ${P}$ and $${q} = ${Q}$`],
      ["Integrating factor", lines(`\\text{IF} = ${IF}`)],
      ["Multiply and integrate", lines(eq, got)],
      ...(start ? [["Find C", find(start)] as Line] : []),
      ["Result", last(rest)],
    ],
    detail(
      pairs([
        turned ? "factorY" : "factor",
        turned ? "linearY" : "linear",
        ...used,
      ]),
      [
        SLOPE,
        [`${p},\\ ${q}`, `functions of ${turned ? "y" : "x"} only, or numbers`],
        [x`\text{IF}`, "integrating factor"],
        C,
        ...letters,
      ],
      ["Standard form", `${how ? `${how}\n` : ""}${lines(form)}`],
      ["Name both functions", lines(`${p} = ${P}`, `${q} = ${Q}`)],
      ["Integrate the first one", lines(sumP)],
      ["Integrating factor", lines(`\\text{IF} = ${IF}`)],
      [
        "Multiply the equation with IF",
        `The left side is now the derivative of $${y}\\cdot\\text{IF}$. So we integrate both sides:\n${lines(eq)}`,
      ],
      ...inner,
      ["Put it together", lines(got)],
      ...tidy,
      ...fixed(start),
      ["Result", last(rest)],
    ),
  );
}
/** Another way with its own steps. */
export const own = (
  name: string,
  idea: string,
  used: Use[],
  letters: Pair[],
  short: Step[],
  long: Step[],
): Way =>
  solve(name, idea, short, detail(pairs(used), [SLOPE, ...letters], ...long));

export interface Trip extends Omit<SailSpec, "title"> {
  n: number;
  ask: string;
  topic: string;
  title?: string;
  ways: Way[];
  answer?: string;
  options?: string[];
}
/** Question with a boat on the lake of slopes. */
export function trip({
  n,
  ask,
  topic,
  title,
  ways,
  answer,
  options,
  ...spec
}: Trip): Question {
  const story = sail({ title: title ?? topic, ...spec });
  return {
    n,
    ask,
    topic,
    options,
    story,
    ways: spread(story, ways),
    answer: answer ?? `$${spec.equation}$`,
  };
}
export const withStory = (
  story: Story,
  ways: Way[],
  answer: string,
): Pick<Part, "story" | "ways" | "answer"> => ({
  story,
  ways: spread(story, ways),
  answer,
});
