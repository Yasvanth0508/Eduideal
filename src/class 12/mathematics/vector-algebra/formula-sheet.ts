import { sheet } from "../shared/exercises";
import { VEC } from "./table";

const x = String.raw;
const e = (
  name: string,
  key: keyof typeof VEC,
  use = VEC[key][1],
  studio?: string,
) => [name, VEC[key][0], use, studio] as const;
const wheel = [
  "Wheel i, j, k",
  x`\hat i\times\hat j = \hat k,\quad\hat j\times\hat k = \hat i,\quad\hat k\times\hat i = \hat j`,
  "Against this order comes a minus.",
] as const;

/** Exercise 10.1. */
export const sheet101 = sheet({
  "Scalar or vector?": [
    [
      "Scalar",
      x`\text{number}+\text{unit}`,
      "Mass, time, distance, power, charge, work.",
    ],
    [
      "Vector",
      x`\text{number}+\text{unit}+\text{direction}`,
      "Displacement, velocity, force, acceleration.",
    ],
  ],
  "Kinds of vectors": [
    ["Coinitial", x`\text{same start}`, "Question 4 (i)."],
    ["Equal", x`\text{same length}+\text{same direction}`, "Question 4 (ii)."],
    e("Collinear", "collinear", "Questions 4 (iii) and 5."),
  ],
});
/** Exercise 10.2. */
export const sheet102 = sheet({
  "Length and unit vector": [
    e("Length", "size", "Almost all questions.", "length-of-a-vector"),
    e("Unit vector", "unit", "Questions 7, 8, 9 and 10."),
    [
      "Given length m",
      x`m\cdot\hat a = \frac{m}{|\vec a|}\vec a`,
      "Question 10: first length 1, then times m.",
    ],
  ],
  "Add and subtract": [
    e("Sum", "sum", "Questions 6 and 9."),
    e("From P to Q", "join", "Questions 5, 8, 13 and 17."),
    e("Triangle law", "triangle", "Question 18."),
    e("Collinear", "collinear", "Questions 11 and 19."),
  ],
  "Direction cosines": [
    e("Three cosines", "cosines", "Questions 12, 13 and 14."),
    e("Check", "one"),
  ],
  "Section formula": [
    e("Inside", "inside", "Question 15 (i). m stands at the other end."),
    e("Outside", "outside", "Question 15 (ii): minus signs."),
    e("Middle", "middle", "Question 16."),
  ],
});
/** Exercise 10.3. */
export const sheet103 = sheet({
  "Dot product": [
    e("With the angle", "dot", "Questions 1, 8 and 12.", "dot-product"),
    e("With the parts", "dotParts", "Questions 2 to 5, 10 and 15."),
    e("Angle", "angle", "Questions 1, 2 and 15."),
    e("Right angle", "right", "Questions 5, 10, 11, 14 and 17."),
  ],
  Projection: [e("Shadow of a on b", "shadow", "Questions 3 and 4.")],
  "Work with brackets": [
    e("Vector times itself", "self", "Questions 6, 7, 9, 11 and 13."),
    [
      "Sum times difference",
      x`(\vec a+\vec b)\cdot(\vec a-\vec b) = |\vec a|^2-|\vec b|^2`,
      "Questions 6, 9 and 11.",
    ],
    [
      "Square of a sum",
      x`|\vec a+\vec b|^2 = |\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2`,
      "Question 13 uses it with three vectors.",
    ],
  ],
});
/** Exercise 10.4. */
export const sheet104 = sheet({
  "Cross product": [
    e("Determinant", "cross", "Questions 1, 2, 5, 9 and 10."),
    e("Length", "crossSize", "Questions 6 and 11.", "cross-product"),
  ],
  Areas: [
    [
      "Parallelogram",
      x`A = |\vec a\times\vec b|`,
      "Question 10: a and b are neighbouring sides.",
    ],
    e("Triangle", "half", "Question 9."),
  ],
  Rules: [
    e("Exchange", "flip", "Question 4."),
    e("With itself", "zero", "Question 4."),
    [
      "Parallel",
      x`\vec a\times\vec b = \vec 0\ \Leftrightarrow\ \vec a\parallel\vec b`,
      "Questions 5 and 8.",
    ],
    [
      "Perpendicular unit vector",
      x`\hat n = \pm\frac{\vec a\times\vec b}{|\vec a\times\vec b|}`,
      "Question 2: two answers.",
    ],
  ],
  "Unit vector with angles": [e("Three cosines", "one", "Question 3.")],
});
/** Miscellaneous exercise. */
export const sheetMisc10 = sheet({
  "Length and direction": [
    e("Length", "size", undefined, "length-of-a-vector"),
    e("Unit vector", "unit", "Questions 5, 6, 7 and 10."),
    [
      "Unit vector in the plane",
      x`\hat r = \cos\theta\,\hat i+\sin\theta\,\hat j`,
      "Question 1.",
    ],
    e("Three cosines", "one", "Question 11."),
  ],
  "Points on a line": [
    e("Collinear", "collinear", "Question 8."),
    e("Outside", "outside", "Question 9."),
  ],
  "Dot product": [
    e("With the angle", "dot", "Questions 16, 17 and 19.", "dot-product"),
    e("Right angle", "right", "Questions 12, 14 and 15."),
    [
      "Square of a sum",
      x`|\vec a+\vec b|^2 = |\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2`,
      "Questions 15 and 17.",
    ],
  ],
  "Cross product": [
    e("Determinant", "cross", "Questions 10 and 12."),
    e("Length", "crossSize", "Questions 10 and 19.", "cross-product"),
    wheel,
  ],
});
