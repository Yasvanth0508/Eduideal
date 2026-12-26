import type { Pair } from "../../lib/relation";
import type { Picture, Sheet, SheetEntry, Show } from "../../lib/types";
import { on, upTo } from "./tools";

const x = String.raw;
type Graph = Omit<Extract<Picture, { kind: "graph" }>, "kind">;
const graph = (spec: Graph, show?: Show) => ({
  picture: { kind: "graph", ...spec } as Picture,
  show,
});
const map = (left: number, right: number, images: number[], show?: Show) => ({
  picture: {
    kind: "map",
    left: Array.from({ length: left }, (_, i) => String(i + 1)),
    right: Array.from({ length: right }, (_, i) => "pqrs"[i]),
    arrows: images.map((b, i): Pair => [i, b]),
  } as Picture,
  show,
});
const none = on([1, 2, 3], () => false);
const full = on([1, 2, 3], () => true);
const three = on([1, 2, 3], (a, b) => a === b || (a === 1 && b === 2));
const back = on([1, 2, 3], (a, b) => a + b === 3);
const chain = on([1, 2, 3], (a, b) => a < b);
const parity = on(upTo(5), (a, b) => (a - b) % 2 === 0);
const real = { domain: "R", codomain: "R" } as const;
const stairs = [-2, -1, 0, 1, 2].flatMap((k) => [
  { x: k, y: k },
  { x: k + 1, y: k, open: true },
]);

/** Every formula once. The sheets below only pick from this list. */
const E = {
  relation: {
    name: "Relation on A",
    tex: x`R \subset A \times A`,
    use: "a R b means: the pair (a, b) is in R.",
  },
  empty: {
    name: "Empty relation",
    tex: x`R = \emptyset`,
    use: "No element is related to any element.",
    picture: { picture: none.picture },
  },
  universal: {
    name: "Universal relation",
    tex: x`R = A \times A`,
    use: "Every element is related to every element.",
    picture: { picture: full.picture },
  },
  reflexive: {
    name: "Reflexive",
    tex: x`(a, a) \in R \ \text{ for every } a \in A`,
    use: "Every element has its loop.",
    picture: { picture: three.picture, show: { good: three.loops } },
  },
  symmetric: {
    name: "Symmetric",
    tex: x`(a, b) \in R \Rightarrow (b, a) \in R`,
    use: "Every arrow has its way back.",
    picture: { picture: back.picture, show: { good: back.pairs } },
  },
  transitive: {
    name: "Transitive",
    tex: x`(a, b), (b, c) \in R \Rightarrow (a, c) \in R`,
    use: "Every chain has its short cut. No chain: transitive.",
    picture: {
      picture: chain.picture,
      show: { mark: chain.at([1, 2], [2, 3]), good: chain.at([1, 3]) },
    },
  },
  equivalence: {
    name: "Equivalence relation",
    tex: x`\text{reflexive, symmetric and transitive}`,
    use: "It sorts the set into separate rooms, the classes.",
    picture: { picture: parity.picture, show: { rooms: true } },
  },
  klass: {
    name: "Equivalence class",
    tex: x`[a] = \{b \in A : (a, b) \in R\}`,
    use: "All elements related to a. Every element is in exactly one class.",
  },
  bridge: {
    name: "The bridge",
    tex: x`a - c = (a - b) + (b - c)`,
    use: "Proves transitive for “a − b is a multiple of n”, “is even”, “is an integer”.",
  },
  distance: {
    name: "Same distance both ways",
    tex: x`|a - b| = |b - a|`,
    use: "Proves symmetric whenever the rule has |a − b|.",
  },
  small: {
    name: "Numbers between 0 and 1",
    tex: x`0 < a < 1 \ \Rightarrow\ a^3 < a^2 < a`,
    use: "Breaks reflexive for a ≤ b² and a ≤ b³. Take ½.",
  },
  jumps: {
    name: "Class for a multiple of n",
    tex: x`[a] = \{\dots, a - n, a, a + n, a + 2n, \dots\}`,
    use: "Start at a and jump by n inside the set.",
  },
  sameThing: {
    name: "Same-something rule",
    tex: x`a\,R\,b \iff f(a) = f(b) \ \Rightarrow\ \text{equivalence}`,
    use: "Same pages, same sides, same distance, similar, parallel.",
  },
  oneOne: {
    name: "One-one (injective)",
    tex: x`f(x_1) = f(x_2) \Rightarrow x_1 = x_2`,
    use: "No two inputs share an image.",
    picture: map(3, 4, [0, 1, 3], {
      mark: [
        [0, 0],
        [1, 1],
        [2, 3],
      ],
    }),
  },
  manyOne: {
    name: "Many-one",
    tex: x`f(x_1) = f(x_2) \ \text{ with } \ x_1 \ne x_2`,
    use: "One example of two such numbers proves “not one-one”.",
    picture: map(3, 3, [0, 0, 2], { clash: [0] }),
  },
  onto: {
    name: "Onto (surjective)",
    tex: x`\text{for every } y \in B \ \exists\, x \in A : f(x) = y`,
    use: "Range = co-domain. Nobody in B is left alone.",
    picture: map(4, 3, [0, 0, 1, 2]),
  },
  bijective: {
    name: "Bijective",
    tex: x`\text{one-one and onto}`,
    use: "Exactly one arrow leaves and one arrow arrives.",
    picture: map(3, 3, [1, 0, 2]),
  },
  finite: {
    name: "Finite set to itself",
    tex: x`f : X \to X: \ \text{one-one} \iff \text{onto}`,
    use: "Only for a finite set X. Wrong for N, Z and R.",
  },
  line: {
    name: "Straight line",
    tex: x`f(x) = ax + b \Rightarrow x = \frac{y - b}{a}`,
    use: "Bijective on R when a ≠ 0.",
    picture: graph(
      { ...real, f: "2x-1", name: "2x − 1", x: [-3, 3], y: [-4, 4] },
      { level: 1 },
    ),
  },
  even: {
    name: "Even power",
    tex: x`f(-x) = f(x), \qquad x^2 \ge 0`,
    use: "On R neither one-one nor onto.",
    picture: graph(
      { ...real, f: "x^2", name: "x²", x: [-3, 3], y: [-2, 6] },
      { level: 4, same: [-2, 2] },
    ),
  },
  modulus: {
    name: "Modulus function",
    tex: x`|x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}`,
    use: "On R neither one-one nor onto.",
    picture: graph(
      { ...real, f: "|x|", name: "|x|", x: [-4, 4], y: [-2, 4] },
      { level: 2, same: [-2, 2] },
    ),
  },
  integer: {
    name: "Greatest integer function",
    tex: x`[x] = n \iff n \le x < n + 1`,
    use: "On R neither one-one nor onto. [−1.5] = −2.",
    picture: graph({
      ...real,
      f: "floor(x)",
      name: "[x]",
      x: [-2.6, 3.2],
      y: [-2.6, 2.8],
      dots: stairs,
    }),
  },
  signum: {
    name: "Signum function",
    tex: x`f(x) = \begin{cases} 1, & x > 0 \\ 0, & x = 0 \\ -1, & x < 0 \end{cases}`,
    use: "Range {−1, 0, 1}. On R neither one-one nor onto.",
    picture: graph({
      ...real,
      f: "sgn(x)",
      name: "signum",
      x: [-3, 3],
      y: [-2, 2],
      dots: [
        { x: 0, y: 1, open: true },
        { x: 0, y: -1, open: true },
        { x: 0, y: 0 },
      ],
    }),
  },
  reciprocal: {
    name: "Reciprocal function",
    tex: x`f(x) = \frac{1}{x},\quad \mathbf{R_*} \to \mathbf{R_*}`,
    use: "Bijective on the non-zero real numbers.",
    picture: graph({
      f: "1/x",
      domain: "R*",
      codomain: "R*",
      name: "1/x",
      x: [-4, 4],
      y: [-4, 4],
    }),
  },
  fraction: {
    name: "x above and below",
    tex: x`y = \frac{ax + b}{cx + d} \Rightarrow x = \frac{b - dy}{cy - a}`,
    use: "Leave out x = −d/c in the domain and y = a/c in the co-domain.",
  },
  pairsEqual: {
    name: "Equal pairs",
    tex: x`(a, b) = (c, d) \iff a = c,\ b = d`,
    use: "For functions on A × B.",
  },
  cube: {
    name: "Difference of cubes",
    tex: x`a^3 - b^3 = (a - b)(a^2 + ab + b^2)`,
    use: "Shows that x³ is one-one. The second bracket is 0 only for a = b = 0.",
  },
  signedFraction: {
    name: "Modulus in the denominator",
    tex: x`\frac{x}{1 + |x|} = \begin{cases} \frac{x}{1 + x}, & x \ge 0 \\ \frac{x}{1 - x}, & x < 0 \end{cases}`,
    use: "First show that both inputs have the same sign, then solve each case.",
    picture: graph({
      ...real,
      f: "x/(1+|x|)",
      name: "x/(1+|x|)",
      x: [-6, 6],
      y: [-1.5, 1.5],
      guides: [{ y: 1 }, { y: -1 }],
    }),
  },
  subset: {
    name: "Subset relation",
    tex: x`A \subset A, \qquad A \subset B \subset C \Rightarrow A \subset C`,
    use: "Reflexive and transitive, but not symmetric.",
  },
  intersection: {
    name: "Two equivalence relations",
    tex: x`R_1 \cap R_2 \ \text{ is an equivalence relation}`,
    use: "The union need not be one.",
  },
  equal: {
    name: "Equal functions",
    tex: x`f = g \iff f(a) = g(a) \ \text{ for every } a \in A`,
    use: "Same domain, same co-domain, same values.",
  },
  countAll: {
    name: "All relations",
    tex: x`2^{n^2}`,
    use: "On a set with n elements.",
  },
  countReflexive: {
    name: "Reflexive relations",
    tex: x`2^{n^2 - n}`,
    use: "The n loops are fixed.",
  },
  countSymmetric: {
    name: "Symmetric relations",
    tex: x`2^{\frac{n(n+1)}{2}}`,
    use: "(a, b) and (b, a) come together.",
  },
  countFunctions: {
    name: "Functions from A to B",
    tex: x`m^n`,
    use: "n elements in A, m elements in B.",
  },
  countOneOne: {
    name: "One-one functions from A to B",
    tex: x`\frac{m!}{(m - n)!}`,
    use: "Only when m ≥ n. Otherwise 0.",
  },
  countOnto: {
    name: "Onto functions from X to X",
    tex: x`n!`,
    use: "Also the number of bijections.",
  },
  countRooms: {
    name: "Equivalence relations",
    tex: x`1,\ 2,\ 5,\ 15`,
    use: "On a set with 1, 2, 3 and 4 elements.",
  },
  compose: {
    name: "Composition",
    tex: x`gof(x) = g(f(x))`,
    use: "First f, then g. Usually gof ≠ fog.",
    extra: true,
  },
  inverse: {
    name: "Inverse",
    tex: x`f^{-1}(y) = x \iff f(x) = y`,
    use: "Exists exactly when f is one-one and onto. Solve y = f(x) for x.",
    extra: true,
  },
} satisfies Record<string, SheetEntry>;

export const sheets: Sheet[] = [
  {
    id: "1.1",
    name: "Formula sheet for Exercise 1.1",
    groups: [
      {
        title: "The three questions",
        entries: [E.reflexive, E.symmetric, E.transitive, E.equivalence],
      },
      {
        title: "Words of the chapter",
        entries: [E.relation, E.empty, E.universal, E.klass],
      },
      {
        title: "Tools for the proofs",
        entries: [E.bridge, E.distance, E.small, E.sameThing, E.jumps],
      },
    ],
  },
  {
    id: "1.2",
    name: "Formula sheet for Exercise 1.2",
    groups: [
      {
        title: "Types of functions",
        entries: [E.oneOne, E.manyOne, E.onto, E.bijective],
      },
      {
        title: "Functions to know by heart",
        entries: [E.line, E.even, E.modulus, E.integer, E.signum, E.reciprocal],
      },
      {
        title: "Tools for the proofs",
        entries: [E.fraction, E.pairsEqual, E.finite],
      },
    ],
  },
  {
    id: "misc",
    name: "Formula sheet for the Miscellaneous Exercise",
    groups: [
      {
        title: "Harder proofs",
        entries: [E.signedFraction, E.cube, E.subset, E.intersection, E.equal],
      },
      {
        title: "Counting",
        entries: [
          E.countAll,
          E.countReflexive,
          E.countSymmetric,
          E.countFunctions,
          E.countOneOne,
          E.countOnto,
          E.countRooms,
        ],
      },
      { title: "Extra from the book", entries: [E.compose, E.inverse] },
    ],
  },
  {
    id: "chapter",
    name: "Formula sheet for the whole chapter",
    groups: [
      {
        title: "Relations",
        entries: [
          E.reflexive,
          E.symmetric,
          E.transitive,
          E.equivalence,
          E.empty,
          E.universal,
          E.klass,
          E.bridge,
          E.small,
          E.sameThing,
        ],
      },
      {
        title: "Functions",
        entries: [E.oneOne, E.manyOne, E.onto, E.bijective, E.finite],
      },
      {
        title: "Graphs to know",
        entries: [
          E.line,
          E.even,
          E.modulus,
          E.integer,
          E.signum,
          E.reciprocal,
          E.signedFraction,
        ],
      },
      {
        title: "Tools",
        entries: [E.fraction, E.cube, E.equal, E.intersection],
      },
      {
        title: "Counting",
        entries: [
          E.countAll,
          E.countReflexive,
          E.countSymmetric,
          E.countFunctions,
          E.countOneOne,
          E.countOnto,
        ],
      },
      { title: "Extra from the book", entries: [E.compose, E.inverse] },
    ],
  },
];
