import type { Problem, Rule } from "./region";

const rule = (
  a: number,
  b: number,
  sign: Rule["sign"],
  c: number,
  name: string,
): Rule => ({ a, b, c, sign, name });

/** The ten problems of Exercise 12.1. */
export const problems = {
  q1: {
    rules: [rule(1, 1, "≤", 4, "x + y = 4")],
    p: 3,
    q: 4,
    goal: "max",
    wide: 5.6,
    high: 5.2,
  },
  q2: {
    rules: [
      rule(1, 2, "≤", 8, "x + 2y = 8"),
      rule(3, 2, "≤", 12, "3x + 2y = 12"),
    ],
    p: -3,
    q: 4,
    goal: "min",
    wide: 8.8,
    high: 6.8,
  },
  q3: {
    rules: [
      rule(3, 5, "≤", 15, "3x + 5y = 15"),
      rule(5, 2, "≤", 10, "5x + 2y = 10"),
    ],
    p: 5,
    q: 3,
    goal: "max",
    wide: 5.6,
    high: 5.4,
  },
  q4: {
    rules: [rule(1, 3, "≥", 3, "x + 3y = 3"), rule(1, 1, "≥", 2, "x + y = 2")],
    p: 3,
    q: 5,
    goal: "min",
    wide: 4,
    high: 3.2,
  },
  q5: {
    rules: [
      rule(1, 2, "≤", 10, "x + 2y = 10"),
      rule(3, 1, "≤", 15, "3x + y = 15"),
    ],
    p: 3,
    q: 2,
    goal: "max",
    wide: 10.8,
    high: 10.5,
  },
  q6: {
    rules: [rule(2, 1, "≥", 3, "2x + y = 3"), rule(1, 2, "≥", 6, "x + 2y = 6")],
    p: 1,
    q: 2,
    goal: "min",
    wide: 8,
    high: 5,
  },
  q7: {
    rules: [
      rule(1, 2, "≤", 120, "x + 2y = 120"),
      rule(1, 1, "≥", 60, "x + y = 60"),
      rule(1, -2, "≥", 0, "x = 2y"),
    ],
    p: 5,
    q: 10,
    goal: "both",
    wide: 135,
    high: 78,
  },
  q8: {
    rules: [
      rule(1, 2, "≥", 100, "x + 2y = 100"),
      rule(2, -1, "≤", 0, "y = 2x"),
      rule(2, 1, "≤", 200, "2x + y = 200"),
    ],
    p: 1,
    q: 2,
    goal: "both",
    wide: 118,
    high: 222,
  },
  q9: {
    rules: [
      rule(1, 0, "≥", 3, "x = 3"),
      rule(1, 1, "≥", 5, "x + y = 5"),
      rule(1, 2, "≥", 6, "x + 2y = 6"),
    ],
    p: -1,
    q: 2,
    goal: "max",
    wide: 8.5,
    high: 6.6,
  },
  q10: {
    rules: [rule(1, -1, "≤", -1, "y = x + 1"), rule(-1, 1, "≤", 0, "y = x")],
    p: 1,
    q: 1,
    goal: "max",
    wide: 5.2,
    high: 5.2,
  },
} satisfies Record<string, Problem>;
