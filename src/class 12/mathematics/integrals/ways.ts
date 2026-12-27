import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
} from "../shared/exercises";
import { findRoad, type RoadSpec } from "../shared/find-road";
import type { Story } from "../shared/frames";
import type { Panel } from "../shared/hill";
import { cut, display, inline, widthOf } from "../shared/long-tex";
import { say } from "../shared/say";
import { tank, type TankSpec } from "../shared/tank";
import { INT, type Pair } from "./table";

const x = String.raw;
export { INT };
export type { Pair };
export type Step = [title: string, text: string];

export type Rule = keyof typeof INT;
type Use = Rule | Pair;
const pairs = (list: Use[]): Pair[] =>
  list.map((one) => (typeof one === "string" ? INT[one] : one));
const LETTERS: Pair[] = [
  [x`\int\dots\,dx`, "find a function whose derivative stands inside"],
  ["C", "any fixed number: a road may lie higher or lower"],
];
const T: Pair = ["t", "a new letter that makes the integral easy"];
const TEST: Step = [
  "Test",
  "Take the derivative of the result. You must get the given function back. Look at the picture: the slope of the road is always f.",
];

/** One way together with the panel that belongs to it. */
export interface Plan {
  way: Way;
  panel?: Panel;
}
const plusC = (F: string) => display(x`\int f\,dx`, `${F}+C`);
export type Part = [term: string, integral: string, why?: string];
/** Rows of the picture. A name that is too long becomes "part 2". */
const rowsOf = (parts: Part[]): [string, string][] =>
  parts.map(([term], i) => {
    const name = say(term);
    return [name.length > 20 ? `part ${i + 1}` : name, term];
  });
const differ = (parts: Part[]) =>
  parts
    .map(([term]) => (term.startsWith("-") ? term : `+${term}`))
    .join("")
    .replace(/^\+/, "");

/** "∫ term dx = integral". A long line is cut in front of "=". */
const row = (term: string, integral: string) => {
  const left = `\\int${wrap(term)}dx`;
  return cut(`${term}-${integral}`, 27).length > 1 && widthOf(integral) > 12
    ? `$$${left}$$\n$$= ${integral}$$`
    : `$$${left} = ${integral}$$`;
};
/** Sum of parts that are in the table. `first` are steps that change f. */
export function sumOf(
  F: string,
  parts: Part[],
  {
    first = [],
    used = [],
    letters = [],
    idea,
    name = "Part by part",
  }: {
    first?: Step[];
    used?: Use[];
    letters?: Pair[];
    idea?: string;
    name?: string;
  } = {},
): Plan {
  const many = parts.length > 1;
  const each = parts
    .map(([term, integral]) => `${row(term, integral)}`)
    .join("\n");
  return {
    way: solve(
      name,
      idea ??
        (many
          ? "Every part is in the table. Integrate one after the other."
          : "One formula from the table is enough."),
      [
        ...(first.length
          ? [
              [
                "Write it in an easy way",
                first.map(([, text]) => text).join("\n"),
              ] as Line,
            ]
          : []),
        [many ? "Integrate each part" : "Use the table", each],
        ["Result", plusC(F)],
      ],
      detail(
        pairs([...(many ? (["sum"] as Use[]) : []), ...used]),
        [...LETTERS, ...letters],
        ...first,
        ...parts.map(([term, integral, why], i): Line => [
          many ? `Part ${i + 1}` : "Use the table",
          `${why ? `${why}\n` : ""}${row(term, integral)}`,
        ]),
        ["Add, and write + C", plusC(F)],
        TEST,
      ),
    ),
    panel: many
      ? {
          kind: "bars",
          rows: rowsOf(parts),
          total: ["f(x)", differ(parts)],
        }
      : undefined,
  };
}
const wrap = (term: string) =>
  /^-|[^{(\s][+-]/.test(
    term
      .replace(/\\left|\\right/g, "")
      .replace(/\{[^{}]*\}/g, "")
      .replace(/\([^()]*\)/g, ""),
  )
    ? `\\left(${term}\\right)`
    : `${/^[a-zA-Z]/.test(term) ? " " : ""}${term}\\,`;

export interface Swap {
  /** New letter and its derivative. */
  t: string;
  dt: string;
  /** Integral with t, and its result. */
  g: string;
  G: string;
  why: string;
  /** Steps between the derivative and the new integral. */
  extra?: Step[];
  used?: Use[];
  letters?: Pair[];
  name?: string;
}
const toU = (tex: string) => tex.replace(/(?<![\\a-zA-Z])t(?![a-zA-Z])/g, "u");
/** Substitution. */
export function swap(
  F: string,
  {
    t,
    dt,
    g,
    G,
    why,
    extra = [],
    used = [],
    letters = [],
    name = "Substitution",
  }: Swap,
): Plan {
  const last = say(G);
  return {
    way: solve(
      name,
      `Put $t = ${t}$. Then the integral becomes easy.`,
      [
        [
          "New letter",
          x`$$t = ${t}$$
$$dt = ${bracket(dt)}\,dx$$`,
        ],
        ...(extra.length
          ? [["Prepare", extra.map(([, text]) => text).join("\n")] as Line]
          : []),
        [
          "Write it with t, integrate",
          `${display(x`\int f\,dx`, `\\int${wrap(g)}dt`)}\n${display("", `= ${G}+C`)}`,
        ],
        ["Back to x", plusC(F)],
      ],
      detail(
        pairs(["swap", ...used]),
        [...LETTERS, T, ...letters],
        ["What do we see?", why],
        ["Choose the new letter", `$$t = ${t}$$`],
        [
          "Take the derivative",
          x`$$\frac{dt}{dx} = ${dt}$$
So $dt = ${bracket(dt)}\,dx$.`,
        ],
        ...extra,
        [
          "Write everything with t",
          `No x may be left.\n${display(x`\int f\,dx`, `\\int${wrap(g)}dt`)}`,
        ],
        ["Integrate with t", display(`\\int${wrap(g)}dt`, `${G}+C`)],
        ["Go back to x", `Put $t = ${t}$.\n${plusC(F)}`],
        TEST,
      ),
    ),
    panel: {
      kind: "chain",
      boxes: [
        [say(t).length > 16 ? "new letter t" : `t = ${say(t)}`, t, dt],
        [last.length > 17 ? "result with t" : last, toU(G), toU(g)],
      ],
    },
  };
}
const bracket = (tex: string) =>
  /[+]|(?<!^)-/.test(tex.replace(/\{[^{}]*\}/g, "").replace(/\([^()]*\)/g, ""))
    ? `(${tex})`
    : tex;

export interface Fractions {
  /** Denominator with its factors, if the question does not show them. */
  factors?: string;
  /** Long division first, if the top is too large. */
  divide?: string;
  /** Form with A, B, C. */
  form: string;
  /** Equation without denominators. */
  equal: string;
  /** How each constant is found. */
  find: string[];
  parts: Part[];
  used?: Use[];
  letters?: Pair[];
  /** Another form of the result. */
  close?: Step;
  before?: Step[];
}
/** Partial fractions. */
export function fractions(
  F: string,
  {
    factors,
    divide,
    form,
    equal,
    find,
    parts,
    used = [],
    letters = [],
    close,
    before = [],
  }: Fractions,
): Plan {
  const names = [...new Set(form.match(/[ABCD]/g) ?? [])].join(",\\ ");
  const each = parts
    .map(([term, integral]) => `${row(term, integral)}`)
    .join("\n");
  return {
    way: solve(
      "Partial fractions",
      "Split the large fraction into small ones. Each small one is in the table.",
      [
        ...(before.length || factors || divide
          ? [
              [
                "Prepare",
                [
                  ...before.map(([, text]) => text),
                  ...(factors ? [`$$${factors}$$`] : []),
                  ...(divide ? [`$$${divide}$$`] : []),
                ].join("\n"),
              ] as Line,
            ]
          : []),
        ["Split", `$$${form}$$`],
        ["Find the numbers", find.map((line) => `$$${line}$$`).join("\n")],
        ["Integrate each part", each],
        ["Result", plusC(F)],
      ],
      detail(
        pairs(["inv", "sum", ...used]),
        [...LETTERS, [names, "numbers that we look for"], ...letters],
        ...before,
        ...(factors
          ? [["Factorise the lower part", `$$${factors}$$`] as Line]
          : []),
        ...(divide
          ? [
              [
                "The top is too large: divide first",
                `The power on top is not smaller than the power below. So take out a whole part.\n$$${divide}$$`,
              ] as Line,
            ]
          : []),
        [
          "Split the fraction",
          `Each factor below gets its own small fraction.\n$$${form}$$`,
        ],
        [
          "Remove the lower parts",
          `Multiply with the whole lower part.\n${cut(equal, 34)
            .map((line) => `$$${line}$$`)
            .join("\n")}`,
        ],
        [
          "Find the numbers",
          `Put in numbers for x that make a bracket 0, or compare the powers of x.\n${find.map((line) => `$$${line}$$`).join("\n")}`,
        ],
        ...parts.map(([term, integral, why], i): Line => [
          `Integrate part ${i + 1}`,
          `${why ? `${why}\n` : ""}${row(term, integral)}`,
        ]),
        ["Add", plusC(F)],
        ...(close ? [close] : []),
        TEST,
      ),
    ),
    panel: {
      kind: "bars",
      rows: rowsOf(parts),
      total: ["f(x)", differ(parts)],
    },
  };
}

export interface ByParts {
  /** First function and its derivative. */
  u: string;
  du: string;
  /** Second function and its integral. */
  v: string;
  V: string;
  why: string;
  /** Integral that is left, and how it is solved. */
  left: string;
  steps: Step[];
  used?: Use[];
}
/** Integration by parts. */
export function byParts(
  F: string,
  { u, du, v, V, why, left, steps, used = [] }: ByParts,
): Plan {
  return {
    way: solve(
      "Integration by parts",
      "A product: one function gets easier by the derivative, the other one is integrated.",
      [
        [
          "Choose both functions",
          `$$u = ${u}\\ \\to\\ u' = ${du}$$\n$$v = ${v}\\ \\to\\ \\int v\\,dx = ${V}$$`,
        ],
        [
          "Use the formula",
          display(
            x`\int f\,dx`,
            `${product(u, V)}-\\int${product(du, V, true)}\\,dx`,
          ),
        ],
        [
          "Solve the integral that is left",
          steps.map(([, text]) => text).join("\n"),
        ],
        ["Result", plusC(F)],
      ],
      detail(
        pairs(["parts", ...used]),
        [
          ...LETTERS,
          ["u", "first function: its derivative is simple"],
          ["v", "second function: we can integrate it"],
        ],
        ["Which function is first?", why],
        ["Derivative of the first function", `$$u = ${u}$$\n$$u' = ${du}$$`],
        [
          "Integral of the second function",
          `$$v = ${v}$$\n$$\\int v\\,dx = ${V}$$`,
        ],
        [
          "Use the formula",
          `First function times integral of the second one:\n$$${product(u, V)}$$\nThen minus this integral:\n$$${left}$$`,
        ],
        ...steps,
        ["Put it together", plusC(F)],
        TEST,
      ),
    ),
    panel: {
      kind: "bars",
      rows: [
        ["(u · V)′", `${factor(du)}${factor(V)}+${factor(u)}${factor(v)}`],
        ["− u′ · V", `-${factor(du)}${factor(V)}`],
      ],
      total: ["f(x)", `${factor(u)}${factor(v)}`],
    },
  };
}
const factor = (tex: string) => `\\left(${tex}\\right)`;
const product = (a: string, b: string, short = false) => {
  if (a === "1") return b.startsWith("-") ? factor(b) : b;
  const one = (tex: string, second: boolean) =>
    /^-/.test(tex) ||
    /(?<!^)[+-]/.test(
      tex.replace(/\{[^{}]*\}/g, "").replace(/\([^()]*\)/g, ""),
    ) ||
    (second && /^\\d?frac/.test(tex) && short)
      ? factor(tex)
      : tex;
  return `${one(a, false)}\\cdot ${one(b, true)}`;
};

/** Free way with its own steps. */
export const free = (
  name: string,
  idea: string,
  used: Use[],
  letters: Pair[],
  short: Step[],
  long: Step[],
  panel?: Panel,
): Plan => ({
  way: solve(
    name,
    idea,
    short,
    detail(pairs(used), [...LETTERS, ...letters], ...long),
  ),
  panel,
});

/** Gives every step a place on the slider. */
export function spread(story: Story, ways: Way[]): Way[] {
  const { min, max } = story.control;
  const put = <S extends { at?: number }>(list: S[]): S[] =>
    list.map((step, i) => ({
      ...step,
      at:
        step.at ??
        Number(
          (
            min +
            (max - min) *
              (list.length > 1 ? 0.15 + (0.7 * i) / (list.length - 1) : 0.5)
          ).toFixed(3),
        ),
    }));
  return ways.map((way) => ({
    ...way,
    steps: put(way.steps),
    detail: way.detail && { ...way.detail, steps: put(way.detail.steps) },
  }));
}

type Look = Pick<RoadSpec, "x"> &
  Partial<Pick<RoadSpec, "first" | "heights" | "slopes" | "rest">>;
/** The book writes cosec, not csc. */
const cosec = <V>(value: V): V => {
  if (typeof value === "string")
    return value
      .replace(/\\csc\s*(?=[a-zA-Z(\\])/g, "\\text{cosec}\\,")
      .replace(/\\csc/g, "\\text{cosec}") as V;
  if (Array.isArray(value)) return value.map(cosec) as V;
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, one]) => [key, cosec(one)]),
    ) as V;
  return value;
};
interface Item {
  n: number;
  /** The given function. */
  f: string;
  F: string;
  topic: string;
  look: Look;
  plan: Plan | Plan[];
  ask?: string;
  options?: string[];
  answer?: string;
  /** Shorter formula for the picture. */
  draw?: string;
  drawF?: string;
  title?: string;
}
/** Question with an indefinite integral. The picture uses the same formulas. */
export function road({
  n,
  f,
  F,
  topic,
  look,
  plan,
  ask,
  options,
  answer,
  draw,
  drawF,
  title,
}: Item): Question {
  const plans = Array.isArray(plan) ? plan : [plan];
  const story = findRoad({
    title: title ?? `f(x) = ${say(f)}`,
    f: draw ?? f,
    F: drawF ?? F,
    panel: plans[0].panel,
    ...look,
  });
  return {
    n,
    ask: cosec(ask ?? `Integrate the function:\n$$${f}$$`),
    options,
    topic,
    story,
    ways: cosec(
      spread(
        story,
        plans.map(({ way }) => way),
      ),
    ),
    answer: cosec(answer ?? inline(`${F}+C`)),
  };
}

export interface Border {
  F: string;
  a: string;
  b: string;
  /** Values at both borders: "calculation = value". */
  top: string;
  low: string;
  result: string;
  /** How F was found. */
  find: Step[];
  used?: Use[];
  letters?: Pair[];
  name?: string;
  idea?: string;
}
/** Definite integral: integral first, then the borders. */
export function border(
  integral: string,
  {
    F,
    a,
    b,
    top,
    low,
    result,
    find,
    used = [],
    letters = [],
    name = "Integrate, then put in the borders",
    idea = "Find F. Then take F(upper border) minus F(lower border).",
  }: Border,
): Way {
  return solve(
    name,
    idea,
    [
      ["Find F", find.map(([, text]) => text).join("\n")],
      [
        "Put in the borders",
        `$$F\\left(${b}\\right) = ${top}$$\n$$F\\left(${a}\\right) = ${low}$$`,
      ],
      ["Subtract", display(integral, result)],
    ],
    detail(
      pairs(["border", ...used]),
      [
        [x`\int_a^b`, "from the lower border a to the upper border b"],
        ["F", "a function whose derivative is f. Here we need no + C"],
        ...letters,
      ],
      [
        "The idea",
        "The integral is the water in the tank at the end. Find $F$ first. Then the borders.",
      ],
      ...find,
      ["Upper border", `$$F\\left(${b}\\right) = ${top}$$`],
      ["Lower border", `$$F\\left(${a}\\right) = ${low}$$`],
      ["Upper minus lower", display(integral, result)],
    ),
  );
}
export interface Water {
  n: number;
  integral: string;
  topic: string;
  tank: Omit<TankSpec, "title"> & { title?: string };
  ways: Way[];
  answer: string;
  ask?: string;
  options?: string[];
}
/** Question with a definite integral. */
export function water({
  n,
  integral,
  topic,
  tank: spec,
  ways,
  answer,
  ask,
  options,
}: Water): Question {
  const story = tank({
    title: `f(${spec.letter ?? "x"}) = ${say(spec.f)}`,
    kid: n % 5,
    ...spec,
  });
  return {
    n,
    ask: cosec(ask ?? `Evaluate the definite integral:\n$$${integral}$$`),
    options,
    topic,
    story,
    ways: cosec(spread(story, ways)),
    answer: cosec(answer),
  };
}
export const steps = (
  name: string,
  idea: string,
  used: Use[],
  letters: Pair[],
  short: Step[],
  long: Step[],
): Way => solve(name, idea, short, detail(pairs(used), letters, ...long));
