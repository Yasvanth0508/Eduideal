import { garden } from "./bars";
import { crowd } from "./crowd";
import { outcomes } from "./outcomes";
import { picks } from "./picks";
import { coins, COINS3 } from "./spaces";
import { tree } from "./tree";

/* Frames for the learning hub. */
export const balloons = crowd({
  title: "12 children: P(E | F)",
  a: 6,
  b: 5,
  both: 3,
  total: 12,
  names: ["E", "F"],
  given: "b",
  ask: "a",
  words: ["children with F", "of them with E"],
  result: "3/5",
  note: "12 children: 6 have a red shirt (E), 5 have a balloon (F), 3 have both.",
  end: "Only the 5 children with a balloon count. 3 of them have a red shirt: P(E | F) = 3/5.",
});
export const either = crowd({
  title: "20 children: E or F",
  a: 9,
  b: 8,
  both: 4,
  total: 20,
  names: ["E", "F"],
  given: "all",
  ask: "union",
  words: ["everybody", "with E or F"],
  result: "13/20",
  note: "20 children: 9 have a red shirt (E), 8 have a balloon (F), 4 have both.",
  end: "9 + 8 would count the 4 children with both two times. So 9 + 8 − 4 = 13.",
  tests: [["or", () => 9 + 8 - 4, () => 13]],
});
export const twoBalls = picks({
  title: "Two red balls, without replacement",
  kind: "ball",
  good: 6,
  total: 10,
  draws: 2,
  words: ["red", "black"],
  fractions: ["6/10", "5/9"],
  result: ["1/3", 1 / 3],
  note: "The first ball does not go back. So there are only 9 balls, and 5 of them are red.",
  end: "Multiply both fractions: 6/10 · 5/9 = 30/90 = 1/3.",
  kid: 2,
});
export const square = garden({
  title: "Independent: a garden with straight lines",
  b: 0.5,
  goal: 0.6,
  note: "Here the events are A and B. If they are independent, two straight lines divide the square. Every field is width times height.",
});
export const shop = tree({
  title: "How likely is a red ball?",
  branches: [
    {
      name: "bag I",
      icon: { kind: "bag", red: 3, black: 2 },
      p: ["1/2", 1 / 2],
      leaves: [
        { name: "red ball", p: ["3/5", 3 / 5], hit: true, product: "3/10" },
        { name: "black ball", p: ["2/5", 2 / 5], hit: false, product: "2/10" },
      ],
    },
    {
      name: "bag II",
      icon: { kind: "bag", red: 1, black: 4 },
      p: ["1/2", 1 / 2],
      leaves: [
        { name: "red ball", p: ["1/5", 1 / 5], hit: true, product: "1/10" },
        { name: "black ball", p: ["4/5", 4 / 5], hit: false, product: "4/10" },
      ],
    },
  ],
  hit: "red ball",
  sum: ["4/10", 4 / 10],
  result: ["4/10", 4 / 10],
  note: "First choose a bag, each with 1/2. Then draw a ball.",
  end: "3/10 + 1/10 = 4/10. These are all ways to a red ball.",
});
export const back = tree({
  title: "The ball is red. Which bag was it?",
  branches: [
    {
      name: "bag I",
      icon: { kind: "bag", red: 3, black: 2 },
      p: ["1/2", 1 / 2],
      leaves: [
        { name: "red ball", p: ["3/5", 3 / 5], hit: true, product: "3/10" },
        { name: "black ball", p: ["2/5", 2 / 5], hit: false, product: "2/10" },
      ],
    },
    {
      name: "bag II",
      icon: { kind: "bag", red: 1, black: 4 },
      p: ["1/2", 1 / 2],
      leaves: [
        { name: "red ball", p: ["1/5", 1 / 5], hit: true, product: "1/10" },
        { name: "black ball", p: ["4/5", 4 / 5], hit: false, product: "4/10" },
      ],
    },
  ],
  hit: "red ball",
  asked: 0,
  sum: ["4/10", 4 / 10],
  result: ["3/4", 3 / 4],
  note: "First choose a bag, each with 1/2. Then draw a ball.",
  end: "The bar shows all ways to a red ball. Bag I has 3/4 of it.",
});
export const never = outcomes({
  title: "Three coins: at least one head",
  faces: coins(COINS3),
  cols: 2,
  levels: [
    { name: "all results", caption: "Three coins have 2 · 2 · 2 = 8 results." },
    {
      name: "never a head",
      keep: (i) => i === 7,
      caption: "“Never a head” is only one result: TTT.",
    },
    {
      name: "at least one head",
      keep: (i) => i !== 7,
      mark: (i) => i !== 7,
      caption: "All other results have at least one head: 1 − 1/8 = 7/8.",
    },
  ],
  cards: [
    { name: "all results", value: "8", from: 0, color: "#334155" },
    { name: "never a head", value: "1/8", from: 1, color: "#C0222E" },
    { name: "at least one head", value: "7/8", from: 2, ok: true },
  ],
  tests: [["opposite", () => 1 - 0.5 ** 3, () => 7 / 8]],
});
