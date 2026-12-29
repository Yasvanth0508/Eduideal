import type { Detail, Line } from "../../shared/exercises";
import { cross, dot, less, type Vec } from "../../shared/space";
import { b, ijk, n, root, rootTex } from "../tex";

/* The steps are written from the numbers of the question. So every product, sum
   and root in the text is calculated, not typed. */

const x = String.raw;
const NAMES = ["first", "second", "third"] as const;

/** 3 × (−2) in TeX. The first number of a line needs no bracket. */
export const times = (p: number, q: number) => x`${b(p)}\times ${b(q)}`;
/** 6 + 10 − 16 in TeX. */
export const plus = (parts: number[]) =>
  parts.map((part, i) => (i && part >= 0 ? `+${n(part)}` : n(part))).join("");
/** (2, 5, −4) in TeX. */
export const row = (v: Vec) => `(${v.map(n).join(",\\ ")})`;
export const rows = (...lines: string[]) =>
  lines.map((line) => `$$${line}$$`).join("\n");

const pairs = (p: Vec, q: Vec) => p.map((part, i) => part * q[i]);
const squares = (v: Vec) => v.map((part) => part * part);

/** Square, add, take the root. */
export function lengthText(name: string, v: Vec) {
  const sum = dot(v, v);
  const [out, inside] = root(sum);
  const last =
    inside === 1
      ? x`= \sqrt{${sum}} = ${out}`
      : out === 1
        ? x`= \sqrt{${sum}}`
        : x`= \sqrt{${sum}} = \sqrt{${out * out}\times ${inside}} = ${rootTex(sum)}`;
  return `${rows(
    x`${name} = \sqrt{${v.map((part) => `${b(part)}^2`).join("+")}}`,
    x`= \sqrt{${squares(v).map(n).join("+")}}`,
    last,
  )}${
    inside === 1
      ? `\nThe root is easy, because $${out}\\times ${out} = ${sum}$.`
      : out > 1
        ? `\n$${out * out}$ is a square number ($${out}\\times ${out}$), so $${out}$ can go in front of the root.`
        : `\nThere is no square number inside $${sum}$, so the root stays.`
  }`;
}

/** Subtract the start from the end, one number after the other. */
export function subtractText(name: string, from: Vec, to: Vec) {
  const lines = to.map(
    (end, i) =>
      x`${"xyz"[i]}:\ \ ${n(end)}-${b(from[i])} = ${n(end - from[i])}`,
  );
  return `${rows(...lines)}
So the direction ratios of $${name}$ are $${less(to, from).map(n).join(",\\ ")}$.`;
}

/** Multiply in pairs, then add. */
export function dotLines(
  p: Vec,
  q: Vec,
  [first, second]: [number, number],
  left = x`\vec b_1\cdot\vec b_2`,
): Line[] {
  const parts = pairs(p, q);
  return [
    [
      "Multiply in pairs",
      `Take the first number of both lists, then the second, then the third.
${rows(...parts.map((part, i) => `${times(p[i], q[i])} = ${n(part)}`))}`,
      first,
    ],
    [
      "Add the three results",
      rows(`${left} = ${plus(parts)}`, `= ${n(dot(p, q))}`),
      second,
    ],
  ];
}

/** Cross product: one letter in each step. */
export function crossLines(p: Vec, q: Vec, at: [number, number]): Line[] {
  const c = cross(p, q);
  const table = x`\begin{vmatrix}\hat i & \hat j & \hat k\\ ${p.map(n).join(" & ")}\\ ${q.map(n).join(" & ")}\end{vmatrix}`;
  const part = (i: number, j: number) => {
    const [plusPart, minusPart] = [p[i] * q[j], p[j] * q[i]];
    return {
      products: x`${times(p[i], q[j])}-${times(p[j], q[i])}`,
      numbers: `${n(plusPart)}-${b(minusPart)}`,
      value: plusPart - minusPart,
    };
  };
  const [i, j, k] = [part(1, 2), part(0, 2), part(0, 1)];
  const step = (t: number) => at[0] + (at[1] - at[0]) * t;
  return [
    [
      "Make a small table",
      x`We now need $\vec b_1\times\vec b_2$. Write $\hat i,\ \hat j,\ \hat k$ in the first row, $\vec b_1$ in the second row and $\vec b_2$ in the third row.
$$\vec b_1\times\vec b_2 = ${table}$$`,
      step(0),
    ],
    [
      "Number in front of i",
      x`Cover the row and the column of $\hat i$. Four numbers are left. Multiply them crosswise: down to the right, minus down to the left.
${rows(i.products, `= ${i.numbers}`, `= ${n(i.value)}`)}`,
      step(0.3),
    ],
    [
      "Number in front of j",
      x`Cover the row and the column of $\hat j$. Do the same. The middle letter always gets **one more minus sign**.
${rows(x`-\left[${j.products}\right]`, x`= -\left[${j.numbers}\right]`, `= ${n(-j.value)}`)}`,
      step(0.6),
    ],
    [
      "Number in front of k",
      x`Cover the row and the column of $\hat k$ and multiply crosswise again.
${rows(k.products, `= ${k.numbers}`, `= ${n(k.value)}`)}
Now put the three numbers together.
$$\vec b_1\times\vec b_2 = ${c.map((part_, m) => `${m && part_ >= 0 ? "+" : ""}${n(part_)}${["\\hat i", "\\hat j", "\\hat k"][m]}`).join("")}$$`,
      step(1),
    ],
  ];
}

export const DIRECTION: Detail["letters"] = [
  [x`\vec b_1`, "direction of the first line: where it goes"],
  [x`\vec b_2`, "direction of the second line"],
];

/** Angle of two lines. `read` tells how the directions are found. */
export function angleDetail(
  p: Vec,
  q: Vec,
  read: string,
  end: { text: string; round: string },
): Detail {
  const [lp, lq] = [dot(p, p), dot(q, q)];
  return {
    formulas: [
      [
        x`\cos\theta = \left|\frac{\vec b_1\cdot\vec b_2}{|\vec b_1|\,|\vec b_2|}\right|`,
        "Dot product of the directions, divided by the two lengths.",
      ],
      [
        x`\vec b_1\cdot\vec b_2 = a_1a_2+b_1b_2+c_1c_2`,
        "Multiply in pairs, then add.",
      ],
      [
        x`|\vec b| = \sqrt{a^2+b^2+c^2}`,
        "Square the numbers, add them, take the root.",
      ],
    ],
    letters: [
      [x`\theta`, "the angle between the two lines (say: theta)"],
      ...DIRECTION,
      [x`|\vec b_1|,\ |\vec b_2|`, "lengths of the two directions"],
      [
        x`a_1, b_1, c_1`,
        "the three numbers of the first direction. The second line has $a_2, b_2, c_2$",
      ],
    ],
    steps: (
      [
        [
          "What do we need?",
          "Think of two straight sticks. To find the angle between them, only one thing matters: **where each stick points**. The place of the stick does not matter. So we look only for the two directions.",
          0,
        ],
        ["Read the two directions", read, 0.1],
        ...dotLines(p, q, [0.25, 0.4]),
        ["Length of the first direction", lengthText(x`|\vec b_1|`, p), 0.55],
        ["Length of the second direction", lengthText(x`|\vec b_2|`, q), 0.7],
        [
          "Put the numbers into the formula",
          `Top: the dot product $${n(dot(p, q))}$. Bottom: the two lengths $${rootTex(lp)}$ and $${rootTex(lq)}$.
${end.text}`,
          0.85,
        ],
        [
          "From the cosine to the angle",
          `We know the cosine and we want the angle. The sign $\\cos^{-1}$ asks: “Which angle has this cosine?”
${end.round}`,
          1,
        ],
      ] as Line[]
    ).map(([title, text, at]) => ({ title, text, at })),
  };
}

/** Two lists of direction ratios whose sum of products is zero. */
export function rightAngleLines(p: Vec, q: Vec, at: [number, number]): Line[] {
  const [multiply, add] = dotLines(p, q, at, "a_1a_2+b_1b_2+c_1c_2");
  return [
    multiply,
    [
      add[0],
      `${add[1]}
The sum is zero. So the lines are at right angles ($90^\\circ$) to each other.`,
      add[2],
    ],
  ];
}

export const RIGHT_ANGLE: Detail["formulas"][number] = [
  "a_1a_2+b_1b_2+c_1c_2 = 0",
  "Multiply in pairs and add. If the result is 0, the lines are perpendicular.",
];
export const RATIOS: Detail["letters"] = [
  ["a_1, b_1, c_1", "direction ratios of the first line"],
  ["a_2, b_2, c_2", "direction ratios of the second line"],
];

/** Shortest distance of two skew lines. */
export function gapDetail({
  a1,
  b1,
  a2,
  b2,
  read,
  end,
}: {
  a1: Vec;
  b1: Vec;
  a2: Vec;
  b2: Vec;
  /** How to read the points and the directions from the question. */
  read: Line[];
  /** From the fraction to the answer. */
  end: string;
}): Detail {
  const c = cross(b1, b2);
  const w = less(a2, a1);
  const top = dot(c, w);
  const lines: Line[] = [
    [
      "What do we need?",
      "Think of two straight roads in the air. One goes over the other and they never meet. We want the length of the **shortest bridge** between them. For the formula we need four things: a point and a direction of each line.",
      0,
    ],
    ...read,
    [
      "From the first point to the second point",
      x`Subtract the first point from the second point, one number after the other.
${rows(...w.map((part, i) => x`\hat ${"ijk"[i]}:\ \ ${n(a2[i])}-${b(a1[i])} = ${n(part)}`))}
$$\vec a_2-\vec a_1 = ${ijk(w)}$$`,
      0.15,
    ],
    ...crossLines(b1, b2, [0.25, 0.5]),
    [
      "Length of the cross product",
      `Square the three numbers, add them and take the root.
${lengthText(x`|\vec b_1\times\vec b_2|`, c)}`,
      0.6,
    ],
    [
      "Dot product for the top of the formula",
      x`Multiply the numbers of $\vec b_1\times\vec b_2$ and $\vec a_2-\vec a_1$ in pairs.
${rows(...c.map((part, i) => `${times(part, w[i])} = ${n(part * w[i])}`))}
Add the three results.
${rows(`${plus(c.map((part, i) => part * w[i]))} = ${n(top)}`)}`,
      0.75,
    ],
    [
      "Put both numbers into the formula",
      x`Top: $${n(top)}$. Bottom: $${rootTex(dot(c, c))}$. The two upright lines $|\ |$ mean: take the number without its minus sign, because a distance is never negative.
$$d = \left|\frac{${n(top)}}{${rootTex(dot(c, c))}}\right| = \frac{${Math.abs(top)}}{${rootTex(dot(c, c))}}$$`,
      0.9,
    ],
    ["Make the answer simple", end, 1],
  ];
  return {
    formulas: [
      [
        x`d = \left|\frac{(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)}{|\vec b_1\times\vec b_2|}\right|`,
        "Shortest distance of two lines that do not meet.",
      ],
      [
        x`|\vec v| = \sqrt{a^2+b^2+c^2}`,
        "Length: square the numbers, add them, take the root.",
      ],
    ],
    letters: [
      ["d", "the shortest distance. This is what we want"],
      [x`\vec a_1`, "a point of the first line"],
      ...DIRECTION.slice(0, 1),
      [x`\vec a_2`, "a point of the second line"],
      ...DIRECTION.slice(1),
      [
        x`\vec b_1\times\vec b_2`,
        "cross product: a new direction at right angles to both lines",
      ],
    ],
    steps: lines.map(([title, text, at]) => ({ title, text, at })),
  };
}
export const readVector = (
  which: 0 | 1,
  a: Vec,
  dir: Vec,
  letter: string,
  at: number,
  extra = "",
): Line => [
  `Read the ${NAMES[which]} line`,
  x`The part **without** $${letter}$ is the point. The part **after** $${letter}$ is the direction.
$$\vec a_${which + 1} = ${ijk(a)}$$
$$\vec b_${which + 1} = ${ijk(dir)}$$${extra ? `\n${extra}` : ""}`,
  at,
];
