import { unicodeTex } from "./plain-text";

/* Matrices with exact fractions. The entries are short texts such as "−2/3",
   "x + y" or "cos α". Numbers are calculated, other texts are only shown. */

export type Entry = string | number;
export type Matrix = Entry[][];
type Fraction = [top: number, below: number];

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const NUMBER = /^[-−]?\d+(?:\.\d+)?(?:\/\d+)?$/;
export const isNumber = (entry: Entry) => NUMBER.test(String(entry));

const make = (top: number, below = 1): Fraction => {
  const by = gcd(top, below) || 1;
  return below < 0 ? [-top / by, -below / by] : [top / by, below / by];
};
export function read(entry: Entry): Fraction {
  const [top, below = "1"] = String(entry).replace("−", "-").split("/");
  const digits = (top.split(".")[1] ?? "").length;
  const ten = 10 ** digits;
  return make(Math.round(Number(top) * ten), Number(below) * ten);
}
export const valueOf = (entry: Entry) => {
  const [a, b] = read(entry);
  return a / b;
};
const write = ([a, b]: Fraction) => (b === 1 ? String(a) : `${a}/${b}`);
export const plus = (a: Entry, b: Entry) => {
  const [[p, q], [r, s]] = [read(a), read(b)];
  return write(make(p * s + r * q, q * s));
};
export const times = (a: Entry, b: Entry) => {
  const [[p, q], [r, s]] = [read(a), read(b)];
  return write(make(p * r, q * s));
};
export const minus = (a: Entry) => times(a, -1);
export const over = (a: Entry, b: Entry) => {
  const [p, q] = read(b);
  return times(a, write(make(q, p)));
};

/** For pictures: a real minus sign, and groups in large numbers. */
export const show = (entry: Entry) => {
  if (!isNumber(entry)) return String(entry);
  const [top, below] = String(entry).replace("−", "-").split("/");
  const text = Number(top).toLocaleString("en-IN", {
    maximumFractionDigits: 4,
  });
  return (below ? `${text}/${below}` : text).replace("-", "−");
};
/** For formulas. */
export const tex = (entry: Entry) => {
  if (!isNumber(entry)) return unicodeTex(String(entry));
  const [top, below] = String(entry).replace("−", "-").split("/");
  if (!below) return top;
  return `${top.startsWith("-") ? "-" : ""}\\frac{${top.replace("-", "")}}{${below}}`;
};
const negative = (entry: Entry) => /^[-−]/.test(String(entry));
/** Negative numbers in a product stand in brackets. */
export const factor = (entry: Entry) =>
  negative(entry) ? `(${show(entry)})` : show(entry);
export const factorTex = (entry: Entry) =>
  negative(entry) ? `(${tex(entry)})` : tex(entry);

export const matrixTex = (m: Matrix) =>
  `\\begin{bmatrix}${m.map((row) => row.map(tex).join(" & ")).join(m.flat().some((e) => String(e).includes("/")) ? " \\\\[5pt] " : " \\\\ ")}\\end{bmatrix}`;
export const flip = (m: Matrix): Matrix =>
  m[0].map((_, j) => m.map((row) => row[j]));
export const unit = (n: number): Matrix =>
  Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
  );
export const zero = (m: number, n = m): Matrix =>
  Array.from({ length: m }, () => Array<Entry>(n).fill(0));
/** k₁M₁ + k₂M₂ + … */
export const blend = (...terms: [k: Entry, m: Matrix][]): Matrix =>
  terms[0][1].map((row, i) =>
    row.map((_, j) =>
      terms.reduce<Entry>((sum, [k, m]) => plus(sum, times(k, m[i][j])), 0),
    ),
  );
export const product = (a: Matrix, b: Matrix): Matrix =>
  a.map((row) =>
    b[0].map((_, j) =>
      row.reduce<Entry>((sum, e, k) => plus(sum, times(e, b[k][j])), 0),
    ),
  );
/** "2×1 + 4×(−2)" for one place of a product. */
export const productWork = (a: Matrix, b: Matrix, i: number, j: number) =>
  a[i].map((e, k) => `${factor(e)}×${factor(b[k][j])}`).join(" + ");
export const productWorkTex = (a: Matrix, b: Matrix, i: number, j: number) =>
  a[i].map((e, k) => `${factorTex(e)}\\times ${factorTex(b[k][j])}`).join("+");
/** "3×2 − 5×1" for one place of a sum with factors. */
export const blendWork = (
  terms: [k: Entry, m: Matrix][],
  i: number,
  j: number,
  texts: "show" | "tex" = "show",
) => {
  const [write_, brackets, by] =
    texts === "tex" ? [tex, factorTex, "\\times "] : [show, factor, "×"];
  return terms
    .map(([k, m], t) => {
      const low = negative(k);
      const size = low ? minus(k) : k;
      const one = String(size) === "1";
      const sign = t ? (low ? " − " : " + ") : low ? "−" : "";
      const number = one
        ? t || low
          ? brackets(m[i][j])
          : write_(m[i][j])
        : `${write_(size)}${by}${brackets(m[i][j])}`;
      return (texts === "tex" ? sign.replace("−", "-") : sign) + number;
    })
    .join("");
};

/** Part of a matrix without row i and column j. */
export const without = (m: Matrix, i: number, j: number): Matrix =>
  m.filter((_, r) => r !== i).map((row) => row.filter((_, c) => c !== j));
export const determinant = (m: Matrix): Entry =>
  m.length === 1
    ? m[0][0]
    : m[0].reduce<Entry>(
        (sum, e, j) =>
          plus(
            sum,
            times(times(e, j % 2 ? -1 : 1), determinant(without(m, 0, j))),
          ),
        0,
      );
export const cofactor = (m: Matrix, i: number, j: number) =>
  times((i + j) % 2 ? -1 : 1, determinant(without(m, i, j)));
export const adjoint = (m: Matrix): Matrix =>
  flip(m.map((row, i) => row.map((_, j) => cofactor(m, i, j))));
export const inverse = (m: Matrix): Matrix =>
  blend([over(1, determinant(m)), adjoint(m)]);
