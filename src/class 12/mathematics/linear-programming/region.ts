/** Half planes, corner points and the objective function of one problem. */
export type Spot = [x: number, y: number];
export interface Rule {
  /** a x + b y ≤ c, or ≥ c. */
  a: number;
  b: number;
  c: number;
  sign: "≤" | "≥";
  /** Written on the line, for example "x + y = 4". */
  name: string;
}
export interface Problem {
  rules: Rule[];
  /** Z = p x + q y. */
  p: number;
  q: number;
  goal: "max" | "min" | "both";
  /** Part of the plane that is drawn: from 0 to these values. */
  wide: number;
  high: number;
}

const fits = ({ a, b, c, sign }: Rule, [x, y]: Spot) =>
  sign === "≤" ? a * x + b * y - c : c - a * x - b * y;

/** Region inside the drawn part. Rules cut it one after the other. */
export function cut(
  { rules, wide, high }: Pick<Problem, "rules" | "wide" | "high">,
  count = rules.length,
): Spot[] {
  let shape: Spot[] = [
    [0, 0],
    [wide, 0],
    [wide, high],
    [0, high],
  ];
  for (const rule of rules.slice(0, count)) {
    const next: Spot[] = [];
    shape.forEach((from, i) => {
      const to = shape[(i + 1) % shape.length];
      const [d, e] = [fits(rule, from), fits(rule, to)];
      if (d <= 1e-9) next.push(from);
      if ((d < -1e-9 && e > 1e-9) || (d > 1e-9 && e < -1e-9)) {
        const t = d / (d - e);
        next.push([
          from[0] + t * (to[0] - from[0]),
          from[1] + t * (to[1] - from[1]),
        ]);
      }
    });
    shape = next;
  }
  return shape;
}
/** True corner points. Corners made by the edge of the paper are left out. */
export function corners(problem: Problem): Spot[] {
  const { wide, high } = problem;
  const list = cut(problem).filter(
    ([x, y]) => x < wide - 1e-6 && y < high - 1e-6,
  );
  return list
    .filter(
      ([x, y], i) =>
        list.findIndex(([u, v]) => Math.hypot(u - x, v - y) < 1e-6) === i,
    )
    .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
}
export const valueOf = ({ p, q }: Problem, [x, y]: Spot) => p * x + q * y;
/** The region goes on without end. */
export const endless = (problem: Problem) =>
  cut(problem).some(
    ([x, y]) => x > problem.wide - 1e-6 || y > problem.high - 1e-6,
  );
/** Does the line Z = z meet the region? */
export function meets(problem: Problem, z: number) {
  const values = cut(problem).map((spot) => valueOf(problem, spot));
  if (!values.length) return false;
  return z >= Math.min(...values) - 1e-9 && z <= Math.max(...values) + 1e-9;
}
