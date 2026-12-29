import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
/** Names as they are written in the formulas. */
const GIVEN = tex`P(E\mid F)`;
const BOTH = tex`P(E\cap F)`;
const EITHER = tex`P(E\cup F)`;
const NONE = tex`P(E'\cap F')`;
const BACK = tex`P(E_1\mid A)`;
const ALL = "P(A)";
const ONCE = tex`P(\text{at least once})`;

relation(
  "conditional-probability",
  "1.1",
  "Conditional probability",
  "The common part divided by the event that is given. The common part can never be larger than the given event.",
  [
    [
      [GIVEN, "P(E | F)", 0.66667],
      tex`\frac{P(E\cap F)}{P(F)}`,
      (v) => (v[BOTH] <= v.f ? v[BOTH] / v.f : NaN),
    ],
    [
      [BOTH, "P(E ∩ F)", 0.2, [0, 1, 0.01]],
      tex`P(F)\cdot P(E\mid F)`,
      (v) => v.f * v[GIVEN],
    ],
    [
      ["f", "P(F)", 0.3, [0.01, 1, 0.01]],
      tex`\frac{P(E\cap F)}{P(E\mid F)}`,
      (v) => v[BOTH] / v[GIVEN],
    ],
  ],
  { graph: "P(E | F) vs common part" },
);
relation(
  "independent-events",
  "1.4",
  "Independent events: and, or, neither",
  "For independent events multiply. “Neither” is not E and not F.",
  [
    [[BOTH, "E and F", 0.18], tex`P(E)\cdot P(F)`, (v) => v.a * v.b],
    [
      [EITHER, "E or F", 0.72],
      tex`P(E)+P(F)-P(E)\cdot P(F)`,
      (v) => v.a + v.b - v.a * v.b,
    ],
    [
      [NONE, "Neither E nor F", 0.28],
      tex`(1-P(E))(1-P(F))`,
      (v) => (1 - v.a) * (1 - v.b),
    ],
    [["a", "P(E)", 0.3, [0, 1, 0.01]]],
    [["b", "P(F)", 0.6, [0, 1, 0.01]]],
  ],
  { graph: "E and F vs P(E)" },
);
relation(
  "bayes-with-two-ways",
  "2.2",
  "Bayes with two ways",
  "Multiply along each way. Add. Then divide the first way by the sum.",
  [
    [
      [BACK, "P(E₁ | A)", 0.69231],
      tex`\frac{P(E_1)P(A\mid E_1)}{P(A)}`,
      (v) => (v.p * v.a) / (v.p * v.a + (1 - v.p) * v.b),
    ],
    [
      [ALL, "P(A), all ways", 0.26],
      tex`P(E_1)P(A\mid E_1)+(1-P(E_1))P(A\mid E_2)`,
      (v) => v.p * v.a + (1 - v.p) * v.b,
    ],
    [["p", "P(E₁)", 0.6, [0, 1, 0.01]]],
    [["a", "P(A | E₁)", 0.3, [0, 1, 0.01]]],
    [["b", "P(A | E₂)", 0.2, [0, 1, 0.01]]],
  ],
  { graph: "Share of way 1 vs P(E₁)" },
);
relation(
  "at-least-once",
  "2.3",
  "At least once in n tries",
  "The opposite is “never”: every single try fails.",
  [
    [
      [ONCE, "At least once", 0.875],
      tex`1-(1-p)^n`,
      (v) => 1 - (1 - v.p) ** v.n,
    ],
    [
      ["p", "One try works: p", 0.5, [0, 1, 0.01]],
      tex`1-\sqrt[n]{1-P(\text{at least once})}`,
      (v) => 1 - (1 - v[ONCE]) ** (1 / v.n),
    ],
    [["n", "Number of tries n", 3, [1, 20, 1]]],
  ],
  { graph: "At least once vs tries" },
);

export { experiments, modes };
export const probabilityFormulas = widgets();
