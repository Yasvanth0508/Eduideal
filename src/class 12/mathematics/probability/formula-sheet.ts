import { sheet } from "../shared/exercises";
import { PROB } from "./table";

const x = String.raw;
const e = (
  name: string,
  key: keyof typeof PROB,
  use = PROB[key][1],
  studio?: string,
) => [name, PROB[key][0], use, studio] as const;

/** Exercise 13.1. */
export const sheet131 = sheet({
  "Probability of E, if F has happened": [
    e(
      "With probabilities",
      "given",
      "Questions 1 to 5, 13, 16 and 17.",
      "conditional-probability",
    ),
    e("By counting", "count", "Questions 6 to 12 and 14."),
  ],
  "And, or": [
    e("Common part", "both", "Questions 3 and 4."),
    e("E or F", "either", "Questions 3, 4 and 5."),
    [
      "Not E, given F",
      x`P(E'\mid F) = 1-P(E\mid F)`,
      "The rule for “not” also works if F is given.",
    ],
  ],
});
/** Exercise 13.2. */
export const sheet132 = sheet({
  "Independent events": [
    e(
      "Test for independent",
      "free",
      "Questions 1, 4 to 11, 15 and 18.",
      "independent-events",
    ),
    [
      "Mutually exclusive",
      x`P(E\cap F) = 0`,
      "Question 7: both cannot happen together.",
    ],
  ],
  "One after the other": [
    e("Multiplication rule", "both", "Questions 2, 3 and 13."),
    [
      "Three steps",
      x`P(E\cap F\cap G) = P(E)\cdot P(F\mid E)\cdot P(G\mid E\cap F)`,
      "Question 3: three oranges, one after the other.",
    ],
  ],
  "Or, not, neither": [
    e("E or F", "either", "Questions 7, 8, 11 and 14."),
    e("Opposite event", "not", "Questions 10, 12 and 14.", "at-least-once"),
    e("Neither E nor F", "noneOf", "Questions 9, 11 and 16."),
    e("Conditional", "given", "Questions 8 and 16."),
  ],
});
/** Exercise 13.3. */
export const sheet133 = sheet({
  "All ways to A": [e("Total probability", "total", "Question 1.")],
  "Which way was it?": [
    e("Bayes’ theorem", "bayes", "Questions 2 to 13.", "bayes-with-two-ways"),
    [
      "In words",
      x`\frac{\text{asked way}}{\text{all ways that end with }A}`,
      "Works for two, three or four ways.",
    ],
  ],
  "One event inside of the other": [
    ["A inside of B", x`A\subset B\ \Rightarrow\ A\cap B = A`, "Question 14."],
  ],
});
/** Miscellaneous Exercise. */
export const sheetMisc13 = sheet({
  "Given events": [
    e("Conditional", "given", "Questions 1, 9, 11, 12 and 13."),
    e("By counting", "count", "Questions 2, 5 and 8."),
    e("E or F", "either", "Question 13."),
  ],
  "Which way was it?": [
    e("Total probability", "total", "Questions 3, 6, 7 and 10."),
    e(
      "Bayes’ theorem",
      "bayes",
      "Questions 3, 6, 7 and 10.",
      "bayes-with-two-ways",
    ),
  ],
  "Many tries": [
    [
      "Exactly r of n",
      x`\,{}^{n}C_r\,p^r(1-p)^{n-r}`,
      "Question 4: r right-handed people of 10.",
    ],
    e("Opposite event", "not", "Question 4.", "at-least-once"),
  ],
});
