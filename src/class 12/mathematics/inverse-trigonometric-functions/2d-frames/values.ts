import { search } from "./fair";

const { sqrt, SQRT1_2, SQRT2 } = Math;
const R3 = sqrt(3);

/* Exercise 2.1 */
export const sinMinusHalf = search({
  title: "Which cabin is at the height −1/2?",
  fn: "sin",
  target: -0.5,
  answer: -30,
  range: [-180, 180],
  start: 60,
});
export const cosRoot = search({
  title: "Which cabin is √3/2 to the right?",
  fn: "cos",
  target: R3 / 2,
  answer: 30,
  range: [-90, 270],
  start: 120,
});
export const cosecTwo = search({
  title: "Which beam to the ceiling has the length 2?",
  fn: "cosec",
  target: 2,
  answer: 30,
  range: [-90, 180],
  start: 75,
});
export const tanMinusRoot = search({
  title: "Which beam meets the wall at the height −√3?",
  fn: "tan",
  target: -R3,
  answer: -60,
  range: [-85, 130],
  start: 45,
});
export const cosMinusHalf = search({
  title: "Which cabin is 1/2 to the left?",
  fn: "cos",
  target: -0.5,
  answer: 120,
  range: [-90, 270],
  start: 30,
});
export const tanMinusOne = search({
  title: "Which beam meets the wall at the height −1?",
  fn: "tan",
  target: -1,
  answer: -45,
  range: [-85, 140],
  start: 30,
});
export const secRoot = search({
  title: "Which beam to the wall has the length 2/√3?",
  fn: "sec",
  target: 2 / R3,
  answer: 30,
  range: [-60, 180],
  start: 60,
});
export const cotRoot = search({
  title: "Which beam meets the ceiling at √3?",
  fn: "cot",
  target: R3,
  answer: 30,
  range: [-30, 215],
  start: 100,
});
export const cosMinusRoot = search({
  title: "Which cabin is 1/√2 to the left?",
  fn: "cos",
  target: -SQRT1_2,
  answer: 135,
  range: [-90, 270],
  start: 45,
});
export const cosecMinus = search({
  title: "Which line to the ceiling has the length √2 and goes backwards?",
  fn: "cosec",
  target: -SQRT2,
  answer: -45,
  range: [-140, 90],
  start: 45,
});
export const sinRange = search({
  title: "Where can sin⁻¹ x lie?",
  fn: "sin",
  range: [-180, 180],
  start: -90,
});

/* Same value, but the angle is not allowed. */
export const sin120 = search({
  title: "sin⁻¹(sin 2π/3)",
  fn: "sin",
  target: R3 / 2,
  answer: 60,
  given: { deg: 120, name: "2π/3" },
  range: [0, 180],
  start: 100,
});
export const tan135 = search({
  title: "tan⁻¹(tan 3π/4)",
  fn: "tan",
  target: -1,
  answer: -45,
  given: { deg: 135, name: "3π/4" },
  range: [-85, 180],
  start: 100,
});
export const cos210 = search({
  title: "cos⁻¹(cos 7π/6)",
  fn: "cos",
  target: -R3 / 2,
  answer: 150,
  given: { deg: 210, name: "7π/6" },
  range: [0, 270],
  start: 60,
});
export const cos390 = search({
  title: "cos⁻¹(cos 13π/6)",
  fn: "cos",
  target: R3 / 2,
  answer: 30,
  range: [0, 390],
  start: 390,
  say: (v) =>
    v > 385
      ? "13π/6 = 390°: one full turn and 30° more. The cabin stands at √3/2."
      : v > 180
        ? "These angles are outside the green part."
        : Math.abs(v - 30) < 0.5
          ? "30° = π/6 is the same place as 390°, and it is in the green part. This is the answer."
          : "In the green part, but the side way is not √3/2.",
});
export const tan210 = search({
  title: "tan⁻¹(tan 7π/6)",
  fn: "tan",
  target: 1 / R3,
  answer: 30,
  given: { deg: 210, name: "7π/6" },
  range: [-85, 230],
  start: 120,
});
/* Pictures for the lesson. */
export const cosRange = search({
  title: "Where can cos⁻¹ x lie?",
  fn: "cos",
  range: [-90, 270],
  start: 180,
});
export const tanRange = search({
  title: "Where can tan⁻¹ x lie?",
  fn: "tan",
  range: [-85, 85],
  start: 45,
});
