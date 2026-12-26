import { fn } from "../../lib/expr";
import { dice } from "../../lib/random";
import {
  everyRelation,
  factorial,
  judge,
  ontoCount,
  pairsWhere,
} from "../../lib/relation";
import type { Step, Truth, Variation } from "../../lib/types";
import { explain, inWords, items } from "./tools";
import {
  askFunction,
  fraction,
  graph,
  plus,
  times,
  type Case,
} from "./variations-1-2";

const x = String.raw;
const R = x`\mathbf{R}`;

const MODULUS: Case[] = [
  {
    tex: x`\frac{x}{1 + |x|}`,
    f: "x/(1+|x|)",
    from: R,
    to: R,
    domain: "R",
    x: [-7, 7],
    y: [-2.2, 2.2],
    truth: { one: true, onto: false },
    one: "f(x) has the sign of x. In each of the two cases, equal images give equal inputs.",
    onto: x`The images stay between $-1$ and 1. So 2 is not an image. The co-domain is now all of $\mathbf{R}$.`,
    lonely: 2,
    guides: [{ y: 1 }, { y: -1 }],
  },
  {
    tex: "x|x|",
    f: "x*|x|",
    from: R,
    to: R,
    domain: "R",
    x: [-3, 3],
    y: [-7, 7],
    truth: { one: true, onto: true },
    one: x`For $x \ge 0$ it is $x^2$, for $x < 0$ it is $-x^2$. The curve climbs all the time.`,
    onto: x`$y \ge 0$ is reached by $\sqrt{y}$, $y < 0$ is reached by $-\sqrt{-y}$.`,
  },
  {
    tex: "x + |x|",
    f: "x+|x|",
    from: R,
    to: R,
    domain: "R",
    x: [-4, 4],
    y: [-3, 8],
    truth: { one: false, onto: false },
    one: x`For all $x < 0$ we get $x - x = 0$. So $f(-1) = f(-2) = 0$.`,
    onto: x`$f(x)$ is 0 or $2x > 0$. It is never negative.`,
    same: [-2, -1],
    lonely: -1,
  },
  {
    tex: "|x| - x",
    f: "|x|-x",
    from: R,
    to: R,
    domain: "R",
    x: [-4, 4],
    y: [-3, 8],
    truth: { one: false, onto: false },
    one: x`For all $x \ge 0$ we get $x - x = 0$. So $f(1) = f(2) = 0$.`,
    onto: x`$f(x)$ is 0 or $-2x > 0$. It is never negative.`,
    same: [1, 2],
    lonely: -1,
  },
  {
    tex: "x^3 + x",
    f: "x^3+x",
    from: R,
    to: R,
    domain: "R",
    x: [-2.4, 2.4],
    y: [-9, 9],
    truth: { one: true, onto: true },
    one: x`$x_1^3 - x_2^3 + x_1 - x_2 = (x_1 - x_2)(x_1^2 + x_1x_2 + x_2^2 + 1)$. The second bracket is at least 1, so $x_1 = x_2$.`,
    onto: "The curve has no jump and runs from far below to far above. So every height is reached.",
  },
];

/** The four subsets of {1, 2} as bits. */
const SETS = [0, 1, 2, 3];
const NAMES = ["∅", "{1}", "{2}", "{1,2}"];
export const SUBSETS: {
  tex: string;
  test: (a: number, b: number) => boolean;
  why: { r: string; s: string; t: string };
}[] = [
  {
    tex: x`A \subset B`,
    test: (a, b) => (a & b) === a,
    why: {
      r: "Every set is a subset of itself.",
      s: x`$\emptyset \subset X$, but $X \not\subset \emptyset$.`,
      t: x`$A \subset B$ and $B \subset C$ give $A \subset C$.`,
    },
  },
  {
    tex: x`A \cap B = \emptyset`,
    test: (a, b) => (a & b) === 0,
    why: {
      r: x`$A \cap A = A$, and this is empty only for $A = \emptyset$.`,
      s: x`$A \cap B = B \cap A$.`,
      t: x`$\{1\}$ and $\{2\}$ share nothing, $\{2\}$ and $\{1\}$ share nothing. But $\{1\}$ and $\{1\}$ share 1.`,
    },
  },
  {
    tex: x`A \cap B \ne \emptyset`,
    test: (a, b) => (a & b) !== 0,
    why: {
      r: x`It fails for $A = \emptyset$: $\emptyset \cap \emptyset = \emptyset$.`,
      s: x`$A \cap B = B \cap A$.`,
      t: x`$\{1\}$ meets $\{1,2\}$, and $\{1,2\}$ meets $\{2\}$. But $\{1\}$ and $\{2\}$ share nothing.`,
    },
  },
  {
    tex: x`n(A) = n(B)`,
    test: (a, b) => (a & 1) + (a >> 1) === (b & 1) + (b >> 1),
    why: {
      r: "A set has as many elements as itself.",
      s: "“Same number” does not change when we swap.",
      t: "Equal numbers in a row stay equal.",
    },
  },
  {
    tex: x`A \cup B = X`,
    test: (a, b) => (a | b) === 3,
    why: {
      r: x`$A \cup A = A$, and this is X only for $A = X$.`,
      s: x`$A \cup B = B \cup A$.`,
      t: x`$\{1\} \cup \{2\} = X$ and $\{2\} \cup \{1\} = X$, but $\{1\} \cup \{1\} \ne X$.`,
    },
  },
];

/** Counting questions: the question, its formula and typical wrong turns. */
const COUNTS: {
  low: number;
  high: number;
  ask: (n: number, m: number) => string;
  value: (n: number, m: number) => number;
  wrong: (n: number, m: number) => number[];
  steps: (n: number, m: number) => Step[];
}[] = [
  {
    low: 2,
    high: 3,
    ask: (n) => `A set A has ${n} elements. How many relations are there on A?`,
    value: (n) => 2 ** (n * n),
    wrong: (n) => [2 ** n, n * n, 2 ** (n * n - n), 2 ** (2 * n)],
    steps: (n) => [
      {
        title: "Count the pairs",
        say: `$A \\times A$ has $${n} \\times ${n} = ${n * n}$ pairs.`,
      },
      {
        title: "In or out",
        say: "Each pair is either in R or not: 2 choices for each pair.",
        math: [`2^{${n * n}} = ${2 ** (n * n)}`],
      },
    ],
  },
  {
    low: 2,
    high: 3,
    ask: (n) =>
      `A set A has ${n} elements. How many **reflexive** relations are there on A?`,
    value: (n) => 2 ** (n * n - n),
    wrong: (n) => [2 ** (n * n), 2 ** n, 2 ** ((n * (n + 1)) / 2), n * n - n],
    steps: (n) => [
      {
        title: "The loops are fixed",
        say: `The ${n} loops must be in R. There is no choice.`,
      },
      {
        title: "The rest is free",
        say: `$${n * n} - ${n} = ${n * n - n}$ pairs are free, with 2 choices each.`,
        math: [`2^{${n}^2 - ${n}} = 2^{${n * n - n}} = ${2 ** (n * n - n)}`],
      },
    ],
  },
  {
    low: 2,
    high: 4,
    ask: (n) =>
      `A set A has ${n} elements. How many **symmetric** relations are there on A?`,
    value: (n) => 2 ** ((n * (n + 1)) / 2),
    wrong: (n) => [
      2 ** (n * n),
      2 ** (n * n - n),
      2 ** ((n * (n - 1)) / 2),
      (n * (n + 1)) / 2,
    ],
    steps: (n) => [
      {
        title: "Pairs come together",
        say: x`$(a, b)$ and $(b, a)$ are both in or both out. So they count as one choice.`,
      },
      {
        title: "Count the choices",
        say: `${n} loops and $${(n * (n - 1)) / 2}$ double arrows.`,
        math: [
          `2^{\\frac{${n} \\times ${n + 1}}{2}} = 2^{${(n * (n + 1)) / 2}} = ${2 ** ((n * (n + 1)) / 2)}`,
        ],
      },
    ],
  },
  {
    low: 2,
    high: 4,
    ask: (n, m) =>
      `A has ${n} elements and B has ${m} elements. How many functions from A to B are there?`,
    value: (n, m) => m ** n,
    wrong: (n, m) => [n ** m, n * m, 2 ** (n * m), factorial(m)],
    steps: (n, m) => [
      {
        title: "Each input chooses",
        say: `Each of the ${n} elements of A has ${m} possible images. Images may be used again.`,
      },
      {
        title: "Multiply",
        say: "The choices do not disturb each other.",
        math: [`${m}^{${n}} = ${m ** n}`],
      },
    ],
  },
  {
    low: 2,
    high: 4,
    ask: (n, m) =>
      `A has ${n} elements and B has ${m} elements. How many **one-one** functions from A to B are there?`,
    value: (n, m) => (n > m ? 0 : factorial(m) / factorial(m - n)),
    wrong: (n, m) => [m ** n, n ** m, n * m, factorial(n)],
    steps: (n, m) =>
      n > m
        ? [
            {
              title: "Too many inputs",
              say: `${n} elements need ${n} different images, but B has only ${m}.`,
            },
            {
              title: "So there is none",
              say: "At least two inputs must share an image.",
              math: ["0"],
            },
          ]
        : [
            {
              title: "No image twice",
              say: `The first element has ${m} choices, the next one has one choice less, and so on.`,
            },
            {
              title: "Multiply",
              say: `Take ${n} factors.`,
              math: [
                `${Array.from({ length: n }, (_, i) => m - i).join(" \\times ")} = ${factorial(m) / factorial(m - n)}`,
              ],
            },
          ],
  },
  {
    low: 3,
    high: 5,
    ask: (n) =>
      `How many **onto** functions are there from $\\{1, 2, \\dots, ${n}\\}$ to itself?`,
    value: (n) => factorial(n),
    wrong: (n) => [n ** n, n * n, 2 ** n, factorial(n - 1)],
    steps: (n) => [
      {
        title: "Onto means one-one here",
        say: "The set is finite and goes to itself. So no image can be used twice.",
      },
      {
        title: "Arrange the images",
        say: `These are the arrangements of ${n} things.`,
        math: [`${n}! = ${factorial(n)}`],
      },
    ],
  },
  {
    low: 3,
    high: 5,
    ask: (n) =>
      `How many **onto** functions are there from a set with ${n} elements to a set with 2 elements?`,
    value: (n) => ontoCount(n, 2),
    wrong: (n) => [2 ** n, 2 ** n - 1, n * 2, n * n - 2],
    steps: (n) => [
      {
        title: "Count all functions",
        say: "Each element has 2 choices.",
        math: [`2^{${n}} = ${2 ** n}`],
      },
      {
        title: "Take away the bad ones",
        say: "Only 2 functions are not onto: all go to the first element, or all go to the second.",
        math: [`2^{${n}} - 2 = ${2 ** n - 2}`],
      },
    ],
  },
];
/** Equivalence relations on {1, 2, 3} that contain a given pair. */
const roomsWith = (a: number, b: number) =>
  [...everyRelation(3)].filter((pairs) => {
    const { r, s, t } = judge(3, pairs);
    return r && s && t && pairs.some(([p, q]) => p === a && q === b);
  });

const CHAINS: [f: string, fTex: string, g: string, gTex: string][] = [
  ["x+3", "x + 3", "2x", "2x"],
  ["x^2", "x^2", "x+1", "x + 1"],
  ["2x-1", "2x - 1", "x^2", "x^2"],
  ["|x|", "|x|", "x-4", "x - 4"],
  ["3x", "3x", "x^2+1", "x^2 + 1"],
  ["x-2", "x - 2", "5x", "5x"],
];

export const variationsMisc: Variation[] = [
  {
    id: "modulus",
    home: "misc",
    name: "Modulus inside, and cubes",
    about: x`$|x|$ or $x^3$ appears in the rule. The proof needs one extra idea.`,
    spot: [x`$\frac{x}{1 + |x|}$`, "x|x|", "“show that x³ is injective”"],
    tools: [
      x`|x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}`,
      x`a^3 - b^3 = (a - b)(a^2 + ab + b^2)`,
      x`a^2 + ab + b^2 = \left(a + \tfrac{b}{2}\right)^2 + \tfrac{3}{4}b^2`,
    ],
    plan: [
      x`Split the function: $x \ge 0$ and $x < 0$.`,
      "One-one: first show that both inputs have the same sign. Then solve each case.",
      "Onto: solve for x in each case and check its sign.",
      x`For a cube, factorise $a^3 - b^3$.`,
    ],
    trap: x`After the split, do not forget that $1 + |x|$ becomes $1 - x$ for negative x.`,
    board: true,
    make: (seed) => {
      const d = dice(seed + 157);
      if (d.chance(0.5)) return askFunction(d.pick(MODULUS));
      const m = d.int(1, 6);
      const k = d.pick([1, 1, 2, 3]);
      const minus = d.chance(0.5);
      const right = minus ? -m : m;
      const y = fraction(k * right, 1 + m);
      const top = times(k);
      return {
        ask: `Let $f(x) = \\frac{${top}}{1 + |x|}$. Which x has the image $${y}$?`,
        picture: graph({
          f: `(${k})x/(1+|x|)`,
          name: "f",
          domain: "R",
          codomain: "R",
          x: [-8, 8],
          y: [-k * 1.3, k * 1.3],
          guides: [{ y: k }, { y: -k }],
        }),
        input: { is: "number", right },
        steps: [
          {
            title: "Look at the sign",
            say: minus
              ? x`The image is negative, so x is negative and $|x| = -x$.`
              : x`The image is positive, so x is positive and $|x| = x$.`,
            show: {
              level: (k * right) / (1 + m),
              note: "only one side is possible",
            },
          },
          {
            title: "Solve this case",
            say: "Cross multiply and collect x.",
            math: [
              `\\frac{${top}}{1 ${minus ? "-" : "+"} x} = ${y}`,
              `${times(k * (1 + m))} = ${k * right}(1 ${minus ? "-" : "+"} x) \\ \\Rightarrow\\ x = ${right}`,
            ],
            show: { trace: right, note: "this x" },
          },
        ],
        answer: `$x = ${right}$`,
      };
    },
  },
  {
    id: "subset",
    home: "misc",
    name: "Relations between sets",
    about: "The elements are themselves sets. The rule uses ⊂, ∩ or ∪.",
    spot: ["P(X)", "A ⊂ B", "A ∩ B = ∅", "R₁ ∩ R₂"],
    tools: [
      x`A \subset B,\ B \subset C \ \Rightarrow\ A \subset C`,
      x`A \cap B = B \cap A,\qquad A \cup B = B \cup A`,
      x`n(P(X)) = 2^{n(X)}`,
    ],
    plan: [
      x`Take $X = \{1, 2\}$. Then $P(X)$ has only 4 elements: $\emptyset, \{1\}, \{2\}, X$.`,
      "Test loops, way back and short cut on these four.",
      "Try the two extreme sets first: ∅ and X.",
      "What holds here must still be proved in general.",
    ],
    trap: x`$\emptyset$ is also an element of $P(X)$. It often breaks “reflexive”.`,
    make: (seed) => {
      const d = dice(seed + 163);
      const kind = d.pick(SUBSETS);
      const pairs = pairsWhere(4, (a, b) => kind.test(SETS[a], SETS[b]));
      const truth: Truth = { ...judge(4, pairs) };
      const drawn = explain(NAMES, pairs);
      return {
        ask: `X is a set with at least two elements. For subsets A, B of X let $A\\,R\\,B$ if and only if $${kind.tex}$. Which properties does R have?`,
        picture: {
          kind: "relation",
          items: items(NAMES),
          pairs,
          caption: "example with X = {1, 2}",
        },
        input: { is: "flags", truth },
        steps: (["r", "s", "t"] as const).map((p, i) => ({
          ...drawn[i],
          say: kind.why[p],
        })),
        answer: inWords(truth),
      };
    },
  },
  {
    id: "count",
    home: "misc",
    name: "How many?",
    about: "Count relations or functions with some property.",
    spot: [
      "“the number of relations containing (1, 2)”",
      "“number of all onto functions”",
      "MCQ with 1, 2, 3, 4",
    ],
    tools: [
      x`\text{relations on A: } 2^{n^2}`,
      x`\text{reflexive: } 2^{n^2 - n} \qquad \text{symmetric: } 2^{\frac{n(n+1)}{2}}`,
      x`\text{functions A to B: } m^n \qquad \text{one-one: } \tfrac{m!}{(m - n)!}`,
      x`\text{onto, X to itself: } n!`,
    ],
    plan: [
      "Put in what must be there.",
      "Mark the pairs that are still free.",
      "Go through the free choices and throw out what is not allowed.",
      "For equivalence relations count the ways to share out rooms.",
    ],
    trap: "Adding one pair can force others. Always test all three properties again.",
    board: true,
    make: (seed) => {
      const d = dice(seed + 173);
      if (d.chance(0.25)) {
        const [a, b] = d.pick([
          [0, 1],
          [1, 2],
          [0, 2],
        ]);
        const list = roomsWith(a, b);
        const third = [0, 1, 2].find((i) => i !== a && i !== b)! + 1;
        const labels = ["1", "2", "3"];
        return {
          ask: `How many equivalence relations on $\\{1, 2, 3\\}$ contain $(${a + 1}, ${b + 1})$?`,
          picture: { kind: "relation", items: items(labels), pairs: [[a, b]] },
          input: { is: "number", right: list.length },
          steps: [
            {
              title: "Share a room",
              say: `${a + 1} and ${b + 1} must be in one room. Where does ${third} live?`,
              show: {
                pairs: list[0],
                rooms: true,
                note: `${third} lives alone`,
              },
            },
            {
              title: "Two choices",
              say: `${third} lives alone, or it joins the others.`,
              show: {
                pairs: list[list.length - 1],
                rooms: true,
                note: "all in one room",
              },
            },
          ],
          answer: `$${list.length}$`,
        };
      }
      for (;;) {
        const kind = d.pick(COUNTS);
        const n = d.int(kind.low, kind.high);
        const m = d.int(2, 4);
        const right = kind.value(n, m);
        const wrong = [...new Set(kind.wrong(n, m))]
          .filter((v) => v !== right)
          .slice(0, 3);
        if (wrong.length < 3) continue;
        const options = [right, ...wrong].sort((p, q) => p - q);
        return {
          ask: kind.ask(n, m),
          input: {
            is: "choice",
            options: options.map((v) => `$${v}$`),
            right: options.indexOf(right),
          },
          steps: kind.steps(n, m),
          answer: `$${right}$`,
        };
      }
    },
  },
  {
    id: "equal",
    home: "misc",
    name: "Are two functions equal?",
    about: "Two different formulas on a small set. Compare the values.",
    spot: ["“Are f and g equal?”", "A has only a few elements"],
    tools: [x`f = g \iff f(a) = g(a) \text{ for every } a \in A`],
    plan: [
      "Check that domain and co-domain are the same.",
      "Work out f(a) and g(a) for every a in the domain.",
      "All equal? Then f = g. One different? Then not equal.",
    ],
    trap: "Never compare the formulas. The same two formulas can be equal on one set and different on another.",
    make: (seed) => {
      const d = dice(seed + 181);
      const kind = d.int(0, 2);
      const h = d.int(-1, 2);
      const inner = h === 0 ? "x" : `(x${plus(-h)})`;
      const p = d.int(-2, -1);
      const q = d.int(1, 3);
      const [f, g, fTex, gTex] =
        kind === 0
          ? [`(x-(${h}))^2`, `|x-(${h})|`, `${inner}^2`, `|x${plus(-h)}|`]
          : kind === 1
            ? ["x^3", "x", "x^3", "x"]
            : [
                `(x-(${p}))(x-(${q}))+x`,
                "x",
                `(x${plus(-p)})(x${plus(-q)}) + x`,
                "x",
              ];
      const middle = kind === 0 ? h : 0;
      const [F, G] = [fn(f), fn(g)];
      const values =
        kind === 2
          ? [p, 0, q, q + 1]
          : [-2, -1, 0, 1, 2].map((v) => v + middle);
      const right = values.filter((v) => Math.abs(F(v) - G(v)) < 1e-9);
      const all = values.flatMap((v) => [F(v), G(v)]);
      // Two short lines fit on a phone, one long line does not.
      const inRows = (name: string, h: (v: number) => number) =>
        [values.slice(0, 3), values.slice(3)].map((row) =>
          row.map((v) => `${name}(${v}) = ${h(v)}`).join(",\\quad "),
        );
      return {
        ask: `On $A = \\{${values.join(", ")}\\}$ let $f(x) = ${fTex}$ and $g(x) = ${gTex}$. Pick all elements where f and g agree.`,
        picture: graph({
          f,
          g,
          name: "f and g",
          domain: "list",
          list: values,
          codomain: "R",
          x: [Math.min(...values) - 1, Math.max(...values) + 1],
          y: [Math.min(-1, ...all) - 1, Math.max(...all) + 1],
        }),
        input: { is: "picks", items: values.map(String), right },
        steps: [
          {
            title: "Values of f",
            say: "These are the blue dots.",
            math: inRows("f", F),
          },
          {
            title: "Values of g",
            say: "These are the yellow rings.",
            math: inRows("g", G),
            show: { note: "a ring on a dot means: they agree" },
          },
          {
            title: "Compare",
            say:
              right.length === values.length
                ? "All values agree. So f and g are equal on A."
                : `They agree on $\\{${right.join(", ")}\\}$. On this smaller set f and g would be equal. On A they are not.`,
          },
        ],
        answer: `$\\{${right.join(", ")}\\}$`,
      };
    },
  },
  {
    id: "compose",
    home: "misc",
    name: "One function after the other",
    about: "gof, fog and the inverse.",
    spot: ["Find gof and fog", "“show that f is invertible”"],
    tools: [
      x`gof(x) = g(f(x))`,
      x`f \text{ invertible} \iff f \text{ one-one and onto}`,
      x`f^{-1}of = I_X,\qquad fof^{-1} = I_Y`,
    ],
    plan: [
      "Read from right to left: the function next to x works first.",
      "Put the whole inner function in the place of x.",
      "Inverse: solve y = f(x) for x.",
    ],
    trap: "gof and fog are usually different.",
    extra: true,
    make: (seed) => {
      const d = dice(seed + 191);
      const [f, fTex, g, gTex] = d.pick(CHAINS);
      const at = d.int(-3, 4);
      const first = d.chance(0.5);
      const [inner, outer] = first ? [fn(f), fn(g)] : [fn(g), fn(f)];
      const middle = inner(at);
      const right = outer(middle);
      const [a, b] = first ? ["f", "g"] : ["g", "f"];
      const wrong = first ? fn(f)(fn(g)(at)) : fn(g)(fn(f)(at));
      return {
        ask: `Let $f(x) = ${fTex}$ and $g(x) = ${gTex}$. Find $${b}o${a}(${at})$.`,
        picture: {
          kind: "chain",
          sets: [[String(at)], [String(middle)], [String(right)]],
          f: [[0, 0]],
          g: [[0, 0]],
          names: ["x", `${a}(x)`, `${b}(${a}(x))`],
          by: [a, b],
        },
        input: { is: "number", right },
        steps: [
          {
            title: `First ${a}`,
            say: `${a} stands next to x, so it works first.`,
            math: [`${a}(${at}) = ${middle}`],
            show: { stage: 0, trace: 0, known: 2 },
          },
          {
            title: `Then ${b}`,
            say: `Put the result into ${b}.${wrong === right ? "" : ` The other order would give $${wrong}$.`}`,
            math: [`${b}(${middle}) = ${right}`],
            show: { stage: 2, trace: 0 },
          },
        ],
        answer: `$${b}o${a}(${at}) = ${right}$`,
      };
    },
  },
];
