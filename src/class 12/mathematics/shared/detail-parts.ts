import { detail, type Detail, type Line } from "./exercises";

/* Parts that many detailed solutions share. */

const x = String.raw;
type Formula = Detail["formulas"][number];
type Letter = Detail["letters"][number];

export const POWER: Formula = [
  x`\frac{d}{dx}\left(x^n\right) = n\,x^{n-1}`,
  "Bring the power down in front. Then make the power one smaller.",
];
export const CHAIN: Formula = [
  x`\frac{dA}{dt} = \frac{dA}{dr}\cdot\frac{dr}{dt}`,
  "Chain rule: A depends on r, and r depends on the time. Multiply the two rates.",
];
export const PRODUCT: Formula = [
  x`(uv)' = u'v+uv'`,
  "Product rule: first changed times second, plus first times second changed.",
];
export const QUOTIENT: Formula = [
  x`\left(\frac{u}{v}\right)' = \frac{v\,u'-u\,v'}{v^2}`,
  "Quotient rule: bottom times top changed, minus top times bottom changed, all over bottom squared.",
];
export const T: Letter = ["t", "the time"];
export const FX: Letter = ["f(x)", "the height of the curve at $x$"];
export const SLOPE: Letter = [
  "f'(x)",
  "the slope of the curve at $x$ (say: f dash x)",
];
export const BEND: Letter = [
  "f''(x)",
  "the derivative of the slope. It tells how the curve bends",
];

const UP: Formula = [
  "f'(x) > 0",
  "The slope is positive: the curve goes up. The function increases.",
];
const DOWN: Formula = [
  "f'(x) < 0",
  "The slope is negative: the curve goes down. The function decreases.",
];
const FLAT: Formula = [
  "f'(x) = 0",
  "At the top of a hill and at the bottom of a valley the curve is flat.",
];

/** Where does a function increase or decrease? */
export const signDetail = (extra: Formula[], ...lines: Line[]): Detail =>
  detail([UP, DOWN, ...extra], [FX, SLOPE], ...lines);

/** One easy number from each interval, put into the derivative. */
export function tryNumbers(
  d: (n: number) => number,
  put: (n: string) => string,
  tests: [interval: string, number: number][],
  name = "f'",
): Line[] {
  const short = (n: number) => String(Number(n.toFixed(4)));
  return tests.map(([interval, n]) => {
    const value = d(n);
    const shown = n < 0 ? `(${short(n)})` : short(n);
    return [
      `Test the part ${interval}`,
      `Take an easy number from this part: $x = ${short(n)}$. Put it into the derivative.
$$${name}(${short(n)})$$
$$= ${put(shown)}$$
$$= ${short(value)}$$
The result is ${value > 0 ? "positive (+). So the curve goes **up** here: increasing" : "negative (−). So the curve goes **down** here: decreasing"}.`,
      n,
    ];
  });
}

/** Hill or valley, found with the second derivative. */
export const secondDetail = (
  at: number,
  extra: Formula[],
  letters: Letter[],
  ...lines: Line[]
): Detail =>
  detail(
    [
      FLAT,
      [
        "f''(x) < 0",
        "The curve bends down like a hill: this place is a maximum.",
      ],
      [
        "f''(x) > 0",
        "The curve bends up like a bowl: this place is a minimum.",
      ],
      ...extra,
    ],
    letters.length ? letters : [FX, SLOPE, BEND],
    [
      "The idea",
      "Think of a walk over a hill. Exactly on the top you walk neither up nor down: the ground is **flat**. At the bottom of a valley it is flat too. So we first look for flat places. Then we test: hill or valley?",
      at,
    ],
    ...lines,
  );
/** Hill or valley, found with the sign on both sides. */
export const firstDetail = (
  at: number,
  extra: Formula[],
  letters: Letter[],
  ...lines: Line[]
): Detail =>
  detail(
    [
      FLAT,
      ["+\\ \\text{ to }\\ -", "First up, then down: the place is a maximum."],
      ["-\\ \\text{ to }\\ +", "First down, then up: the place is a minimum."],
      ...extra,
    ],
    letters.length ? letters : [FX, SLOPE],
    [
      "The idea",
      "If you first walk up and then down, there was a top between. If you first walk down and then up, there was a bottom between. So find the flat place. Then look at the slope a little before it and a little after it.",
      at,
    ],
    ...lines,
  );
/** Largest and smallest value on a closed interval. */
export const closedDetail = (
  at: number,
  extra: Formula[],
  ...lines: Line[]
): Detail =>
  detail(
    [
      FLAT,
      [
        x`\text{flat places and both ends}`,
        "Calculate the value at each of them. The largest is the maximum, the smallest is the minimum.",
      ],
      ...extra,
    ],
    [
      FX,
      SLOPE,
      ["[a, b]", "all numbers from $a$ to $b$. The ends belong to it"],
    ],
    [
      "The idea",
      "You walk on a path with a beginning and an end. Where is the highest place? It is either on top of a hill, or at one of the two ends. So we need only a short list: **flat places and end points**.",
      at,
    ],
    ...lines,
  );
/** Largest or smallest value, read from the expression. */
export const rangeDetail = (
  formulas: Formula[],
  letters: Letter[],
  ...lines: Line[]
): Detail => detail(formulas, letters, ...lines);
export const SQUARE: Formula = [
  "(\\text{anything})^2 \\ge 0",
  "A number times itself is never negative.",
];
/** One quantity becomes as large or as small as possible. */
export const bestDetail = (
  formulas: Formula[],
  letters: Letter[],
  ...lines: Line[]
): Detail =>
  detail(
    [
      ...formulas,
      [
        x`\text{derivative} = 0`,
        "At the largest and at the smallest value the graph is flat.",
      ],
    ],
    letters,
    ...lines,
  );
