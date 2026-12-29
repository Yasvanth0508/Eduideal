import { sheet } from "../shared/exercises";

const x = String.raw;

/** Exercise 12.1. */
export const sheet121 = sheet({
  "The problem": [
    [
      "Objective function",
      x`Z = ax+by`,
      "Make Z as large or as small as possible.",
      "objective-value",
    ],
    ["Constraints", x`a_1x+b_1y \le c_1\ \ (\text{or } \ge)`, "The rules."],
    [
      "Non-negative",
      x`x \ge 0,\quad y \ge 0`,
      "Only the first quadrant counts.",
    ],
  ],
  "Draw one line": [
    [
      "Meets the x-axis",
      x`y = 0\ \Rightarrow\ x = \frac{c}{a}`,
      "First point of the line ax + by = c.",
      "line-meets-axis",
    ],
    [
      "Meets the y-axis",
      x`x = 0\ \Rightarrow\ y = \frac{c}{b}`,
      "Second point of the line.",
    ],
    [
      "Which side?",
      x`\text{put } (0,0)\ \text{into the rule}`,
      "True: take the side of the origin. False: take the other side.",
    ],
  ],
  "Corner points": [
    [
      "Two lines meet",
      x`x = \frac{c_1b_2-c_2b_1}{a_1b_2-a_2b_1}`,
      "Then find y from one of the lines.",
      "lines-meet",
    ],
    [
      "Feasible region",
      x`\text{all rules are true}`,
      "The common part of all half planes.",
    ],
  ],
  "Corner Point Method": [
    [
      "Closed region",
      x`\max Z = M,\quad \min Z = m`,
      "M and m are the largest and the smallest value at the corners.",
    ],
    [
      "Open region, maximum",
      x`ax+by > M:\ \text{no common point}`,
      "Only then M is the maximum. Otherwise there is no maximum.",
    ],
    [
      "Open region, minimum",
      x`ax+by < m:\ \text{no common point}`,
      "Only then m is the minimum. Otherwise there is no minimum.",
    ],
    [
      "Two equal corners",
      x`Z(A) = Z(B)`,
      "Every point of the edge AB gives the same best value.",
    ],
  ],
});
