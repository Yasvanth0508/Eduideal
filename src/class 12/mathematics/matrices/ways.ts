import { detail, solve, type Line, type Way } from "../shared/exercises";
import {
  blend,
  blendWork,
  matrixTex,
  product,
  productWorkTex,
  tex,
  type Entry,
  type Matrix,
} from "../shared/matrix";

const x = String.raw;
export type Pair = [string, string];
export const mat = matrixTex;
export const size = (m: Matrix) => x`${m.length}\times ${m[0].length}`;

const RULE: Pair = [
  x`c_{ij} = a_{i1}b_{1j}+a_{i2}b_{2j}+\dots`,
  "Place in row i and column j: row i of the first matrix times column j of the second one.",
];
export const PLACES: Pair = [x`c_{ij}`, "the entry in row $i$ and column $j$"];
/** Calculations of one row of a product, each on its own line. */
export const productRow = (a: Matrix, b: Matrix, i: number) => {
  const out = product(a, b);
  return b[0]
    .map((_, j) => `$$${productWorkTex(a, b, i, j)} = ${tex(out[i][j])}$$`)
    .join("\n");
};
const inWords = (a: Matrix, b: Matrix, i: number, j: number) =>
  a[i]
    .map((e, k) => `$${tex(e)}$ times $${tex(b[k][j])}$`)
    .join(", ")
    .replace(/, ([^,]*)$/, " and $1");

/** Steps for one product. `from` is the place on the slider. */
export function productLines(
  a: Matrix,
  b: Matrix,
  [A, B, AB]: [string, string, string],
  from = 0,
): { short: Line[]; long: Line[] } {
  const out = product(a, b);
  const wide = b[0].length;
  const end = from + a.length * wide;
  const orders = x`$${A}$ has the order $${size(a)}$ and $${B}$ has the order $${size(b)}$. The inner numbers are equal: ${b.length} and ${b.length}. So $${AB}$ exists, and its order is $${size(out)}$.`;
  return {
    short: [
      ["Check the orders", orders, from],
      [
        "Row times column",
        a.map((_, i) => productRow(a, b, i)).join("\n"),
        end - 0.1,
      ],
      ["Write the matrix", `$$${AB} = ${mat(out)}$$`, end],
    ],
    long: [
      ["Can we multiply?", orders, from],
      ...a.map((_, i): Line => [
        `Row ${i + 1} of ${A.replace("'", "′")
          .replace(/\\text\{(.*?)\}/g, "$1")
          .replace(/\^2/g, "²")
          .replace(/\^3/g, "³")}`,
        i
          ? productRow(a, b, i)
          : `Take row 1 and column 1. Multiply the numbers one after the other, and add: ${inWords(a, b, 0, 0)}.\nThen do the same with the next column.\n${productRow(a, b, 0)}`,
        from + (i + 1) * wide,
      ]),
      ["Put the numbers together", `$$${AB} = ${mat(out)}$$`, end],
    ],
  };
}
const IDEA =
  "Take a **row** of the first matrix and a **column** of the second one. Multiply first with first, second with second, and so on. Then add. In the picture both light beams meet at the place of the result.";
/** Product of two matrices as a complete solution. */
export function productWay(
  a: Matrix,
  b: Matrix,
  names: [string, string, string],
  { from = 0, close = "", name = "Row times column" } = {},
): Way {
  const { short, long } = productLines(a, b, names, from);
  if (close)
    long.push(["Look at the result", close, from + a.length * b[0].length]);
  return solve(
    name,
    "Each entry is a row of the first matrix times a column of the second one.",
    short,
    detail(
      [RULE],
      [PLACES, [names.slice(0, 2).join(", "), "the two given matrices"]],
      ["The idea", IDEA, from],
      ...long,
    ),
  );
}

export const blendRow = (terms: [Entry, Matrix][], i: number) => {
  const out = blend(...terms);
  return out[0]
    .map((_, j) => `$$${blendWork(terms, i, j, "tex")} = ${tex(out[i][j])}$$`)
    .join("\n");
};
/** Steps for a sum like 3A − 5B. */
export function sumLines(
  terms: [Entry, Matrix][],
  name: string,
  from = 0,
): { short: Line[]; long: Line[] } {
  const out = blend(...terms);
  const wide = out[0].length;
  const end = from + out.length * wide;
  const same = x`All matrices have the order $${size(out)}$. So we may take the numbers from the **same place**.`;
  return {
    short: [
      [
        "Place by place",
        out.map((_, i) => blendRow(terms, i)).join("\n"),
        end - 0.1,
      ],
      ["Write the matrix", `$$${name} = ${mat(out)}$$`, end],
    ],
    long: [
      ["Same order?", same, from],
      ...out.map((_, i): Line => [
        `Row ${i + 1}`,
        blendRow(terms, i),
        from + (i + 1) * wide,
      ]),
      ["Put the numbers together", `$$${name} = ${mat(out)}$$`, end],
    ],
  };
}
export function sumWay(
  terms: [Entry, Matrix][],
  name: string,
  { from = 0, close = "", letters = [] as Pair[] } = {},
): Way {
  const { short, long } = sumLines(terms, name, from);
  if (close) long.push(["Look at the result", close, from + 1]);
  const scaled = terms.some(([k]) => !["1", "-1"].includes(String(k)));
  return solve(
    "Same places",
    scaled
      ? "Multiply every entry by the number in front. Then take the entries from the same places together."
      : "Take the entries from the same places together.",
    short,
    detail(
      [
        [
          x`(A\pm B)_{ij} = a_{ij}\pm b_{ij}`,
          "Add or subtract the numbers that stand at the same place.",
        ],
        ...(scaled
          ? [
              [
                x`(kA)_{ij} = k\,a_{ij}`,
                "A number in front multiplies every entry.",
              ] as Pair,
            ]
          : []),
      ],
      letters.length
        ? letters
        : [[x`a_{ij},\ b_{ij}`, "the entries in row $i$ and column $j$"]],
      [
        "The idea",
        "Put both matrices on top of each other. Numbers that lie on the same place belong together.",
        from,
      ],
      ...long,
    ),
  );
}

/** Equal matrices: one small equation after the other. */
export function equalWay(
  small: [title: string, short: string, long: string, at: number][],
  letters: Pair[],
  check: string,
  first = "Two matrices are equal only if **all** entries at the same places are equal. So one matrix equation gives many small equations.",
): Way {
  return solve(
    "Compare the places",
    "Equal matrices have equal entries at the same places.",
    small.map(([title, text, , at]): Line => [title, text, at]),
    detail(
      [[x`A = B\ \Leftrightarrow\ a_{ij} = b_{ij}`, "Equal at every place."]],
      letters,
      ["The idea", first, 0],
      ...small.map(([title, , text, at]): Line => [title, text, at]),
      ["Check", check, small[small.length - 1][3]],
    ),
  );
}
