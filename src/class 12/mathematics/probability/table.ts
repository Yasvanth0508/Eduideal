const x = String.raw;
export type Pair = [tex: string, say: string];

/** Formulas of this chapter. */
export const PROB = {
  given: [
    x`P(E\mid F) = \frac{P(E\cap F)}{P(F)}`,
    "Probability of E, if we know that F has happened.",
  ],
  count: [
    x`P(E\mid F) = \frac{n(E\cap F)}{n(F)}`,
    "If all results are equally likely: only count inside of F.",
  ],
  both: [
    x`P(E\cap F) = P(E)\cdot P(F\mid E)`,
    "Multiplication rule: first E, then F.",
  ],
  either: [
    x`P(E\cup F) = P(E)+P(F)-P(E\cap F)`,
    "E or F. The common part is counted only once.",
  ],
  free: [
    x`P(E\cap F) = P(E)\cdot P(F)`,
    "Only for independent events. This is also the test for them.",
  ],
  not: [x`P(E') = 1-P(E)`, "Opposite event: 1 minus the probability."],
  noneOf: [
    x`P(E'\cap F') = 1-P(E\cup F)`,
    "Neither E nor F: the rest outside of both.",
  ],
  total: [
    x`P(A) = P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)`,
    "Total probability: add all ways that end with A.",
  ],
  bayes: [
    x`P(E_1\mid A) = \frac{P(E_1)P(A\mid E_1)}{P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)}`,
    "Bayes: one way divided by all ways that end with A.",
  ],
} satisfies Record<string, Pair>;
