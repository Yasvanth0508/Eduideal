import type { Story } from "../../shared/frames";

/** Three stages with one slider. */
const stages = (
  id: string,
  title: string,
  label: string,
  names: [string, string, string],
  readouts: [string, string][],
): Story => ({
  title,
  control: {
    id,
    label,
    min: 0,
    max: 3,
    step: 0.02,
    initial: 3,
    display: (v) => names[Math.min(2, Math.floor(v + 1e-6))],
  },
  readouts: (v) =>
    readouts.map(([name, value], i) => [name, v >= i ? value : "…"]),
});
const count: [string, string, string] = ["all towers", "only given", "count"];

/** 36 results of two dice. The height of a tower is the sum. */
export const dice = {
  nine: stages(
    "nine",
    "Black die 5, sum above 9",
    "All towers → given → count",
    count,
    [
      ["All results", "36"],
      ["Given: black 5", "6 towers"],
      ["Above 9", "2 of 6 = 1/3"],
    ],
  ),
  eight: stages(
    "eight",
    "Red die below 4, sum 8",
    "All towers → given → count",
    count,
    [
      ["All results", "36"],
      ["Given: red below 4", "18 towers"],
      ["Sum 8", "2 of 18 = 1/9"],
    ],
  ),
};
/** Two bags with 8 balls each. */
export const bags = stages(
  "bags",
  "Two bags, one red ball",
  "Open the bags → only red → line up",
  ["open the bags", "only red", "line up"],
  [
    ["All balls", "16"],
    ["Red balls", "4 + 2 = 6"],
    ["From bag I", "4 of 6 = 2/3"],
  ],
);
/** Hostel and day scholars as areas. */
export const school = stages(
  "school",
  "A grade: hostel or day scholar?",
  "Two groups → A grade → side by side",
  ["two groups", "only A grade", "side by side"],
  [
    ["All students", "60 % + 40 %"],
    ["A grade", "18 % + 8 % = 26 %"],
    ["Hostel share", "18/26 = 9/13"],
  ],
);
