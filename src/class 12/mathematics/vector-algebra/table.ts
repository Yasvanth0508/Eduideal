const x = String.raw;
export type Pair = [tex: string, say: string];

/** Formulas of this chapter. */
export const VEC = {
  size: [
    x`|\vec a| = \sqrt{a_1^2+a_2^2+a_3^2}`,
    "Length of a vector: Pythagoras with three numbers.",
  ],
  unit: [
    x`\hat a = \frac{\vec a}{|\vec a|}`,
    "Divide a vector by its length. Then the length is 1.",
  ],
  sum: [
    x`\vec a+\vec b = (a_1+b_1)\hat i+(a_2+b_2)\hat j+(a_3+b_3)\hat k`,
    "Add the parts one by one.",
  ],
  join: [x`\overrightarrow{PQ} = \vec q-\vec p`, "End minus start."],
  triangle: [
    x`\overrightarrow{AB}+\overrightarrow{BC} = \overrightarrow{AC}`,
    "First to B, then to C: together this is the way from A to C.",
  ],
  cosines: [
    x`l = \frac{a_1}{|\vec a|},\quad m = \frac{a_2}{|\vec a|},\quad n = \frac{a_3}{|\vec a|}`,
    "Direction cosines: each part divided by the length.",
  ],
  one: ["l^2+m^2+n^2 = 1", "The squares of the direction cosines give 1."],
  collinear: [
    x`\vec b = \lambda\vec a`,
    "Collinear vectors: one is a multiple of the other.",
  ],
  inside: [
    x`\vec r = \frac{m\vec q+n\vec p}{m+n}`,
    "R divides PQ inside in the ratio m : n.",
  ],
  outside: [
    x`\vec r = \frac{m\vec q-n\vec p}{m-n}`,
    "R divides PQ outside in the ratio m : n.",
  ],
  middle: [
    x`\vec r = \frac{\vec p+\vec q}{2}`,
    "Middle point: half of the sum.",
  ],
  dot: [
    x`\vec a\cdot\vec b = |\vec a||\vec b|\cos\theta`,
    "Dot product with the angle.",
  ],
  dotParts: [
    x`\vec a\cdot\vec b = a_1b_1+a_2b_2+a_3b_3`,
    "Dot product with the parts: multiply and add.",
  ],
  angle: [
    x`\cos\theta = \frac{\vec a\cdot\vec b}{|\vec a||\vec b|}`,
    "Angle between two vectors.",
  ],
  right: [
    x`\vec a\cdot\vec b = 0\ \Leftrightarrow\ \vec a\perp\vec b`,
    "Dot product 0 means a right angle.",
  ],
  shadow: [
    x`\text{projection of }\vec a\text{ on }\vec b = \frac{\vec a\cdot\vec b}{|\vec b|}`,
    "The projection is the length of the shadow.",
  ],
  self: [
    x`\vec a\cdot\vec a = |\vec a|^2`,
    "A vector times itself gives the square of its length.",
  ],
  cross: [
    x`\vec a\times\vec b = \begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}`,
    "Cross product as a determinant.",
  ],
  crossSize: [
    x`|\vec a\times\vec b| = |\vec a||\vec b|\sin\theta`,
    "Length of the cross product: area of the parallelogram.",
  ],
  half: [
    x`\text{triangle} = \frac12|\vec a\times\vec b|`,
    "A triangle is half of the parallelogram.",
  ],
  flip: [
    x`\vec b\times\vec a = -\vec a\times\vec b`,
    "If you exchange both vectors, the sign changes.",
  ],
  zero: [x`\vec a\times\vec a = \vec 0`, "A vector and itself make no area."],
} satisfies Record<string, Pair>;
