import type { Part, Question } from "../shared/exercises";
import { compass, park } from "./2d-frames/extra";
import { multiples, spinner } from "./2d-frames/plane";
import { len, show } from "./2d-frames/tools";
import { make, part, question, type Pair } from "./ways";

const x = String.raw;
const SCALAR: Pair = [
  x`\text{scalar} = \text{number}+\text{unit}`,
  "It has only a size. A direction makes no sense.",
];
const VECTOR: Pair = [
  x`\text{vector} = \text{number}+\text{unit}+\text{direction}`,
  "It has a size and a direction.",
];
interface Thing {
  label: string;
  ask: string;
  amount: string;
  what: string;
  heading?: number;
  way?: string;
  why: string;
  kid: number;
}
const thing = ({
  label,
  ask,
  amount,
  what,
  heading,
  way,
  why,
  kid,
}: Thing): Part => {
  const vector = heading !== undefined;
  const kind = vector ? "vector" : "scalar";
  return {
    label,
    ask,
    ...part(
      compass({
        title: ask.replace(/\$/g, "").replace(/\\text\{ ?(.*?)\}/g, " $1"),
        amount,
        heading,
        way,
        kind,
        kid,
      }),
      make(
        "Ask two questions",
        "How much? In which direction?",
        [SCALAR, VECTOR],
        [[x`\text{unit}`, "kilogram, metre, second, newton …"]],
        [
          ["How much?", `It is ${what}. There is a size.`],
          ["Which direction?", `${why} So it is a **${kind}**.`],
        ],
        [
          ["What is it?", `It is ${what}.`],
          ["How much?", "There is a number with a unit. So it has a size."],
          ["Which direction?", why],
          [
            "Decide",
            vector
              ? "Size **and** direction: it is a **vector**."
              : "Size, but no direction: it is a **scalar**.",
          ],
        ],
      ),
      vector ? "Vector" : "Scalar",
    ),
  };
};

const square = (
  label: string,
  ask: string,
  pair: [string, string],
  move: [number, number] | undefined,
  text: [string, string],
  rule: Pair,
  short: string,
  long: [string, string][],
  answer: string,
): Part => ({
  label,
  ask,
  ...part(
    park({ title: `${ask}: ${pair.join(" and ")}`, pair, move, text }),
    make(
      "Look at start, length and direction",
      "The four sides of the square are arrows. Compare them.",
      [rule],
      [[x`\vec a,\ \vec b,\ \vec c,\ \vec d`, "the four sides of the square"]],
      [
        ["Look at the picture", short],
        ["Result", answer],
      ],
      [...long, ["Result", answer]],
    ),
    answer,
  ),
});
const TRUE_VIEW = {
  x: [-4.6, 4.6] as [number, number],
  y: [-3.8, 3.8] as [number, number],
  numbers: 0,
};

export const questions101: Question[] = [
  question({
    n: 1,
    ask: "Represent graphically a displacement of $40$ km, $30^\\circ$ east of north.",
    topic: "First look north, then turn to the east",
    story: spinner({
      title: "40 km, 30° east of north",
      r: 4,
      moving: "40 km",
      slider: {
        label: "Turn from the east to the north",
        min: 0,
        max: 90,
        initial: 20,
        show: (v) => `${Math.round(90 - v)}° east of north`,
      },
      goal: {
        at: [60],
        text: "The arrow is 4 squares long, and it is turned 30° from the north to the east.",
      },
      view: { x: [-1.4, 5], y: [-0.8, 5], numbers: 0 },
      items: (v) => [
        {
          kind: "arrow",
          from: [0, 0],
          to: [0, 4.6],
          color: "#475569",
          thick: 3,
          tag: ["north", "left", 0.94, 22],
        },
        {
          kind: "arrow",
          from: [0, 0],
          to: [4.6, 0],
          color: "#475569",
          thick: 3,
          tag: ["east", "down", 0.94, 18],
        },
        {
          kind: "angle",
          at: [0, 0],
          from: v,
          to: 90,
          name: `${Math.round(90 - v)}°`,
          color: "#7C3AED",
          r: 60,
        },
      ],
      cards: (v, _tip, ok) => [
        { name: "1 square is", value: "10 km" },
        { name: "length of the arrow", value: "40 km", color: "#C0222E" },
        {
          name: "east of north",
          value: `${Math.round(90 - v)}°`,
          color: "#7C3AED",
          ok,
        },
      ],
      caption:
        "“East of north” means: look north first. Then turn to the east.",
      kid: 1,
    }),
    ways: make(
      "Draw to scale",
      "Choose a scale. Then draw the angle and the length.",
      [
        [
          x`1\text{ cm}\ \to\ 10\text{ km}`,
          "Scale: one centimetre in the picture is ten kilometres.",
        ],
      ],
      [[x`\overrightarrow{OP}`, "the displacement from O to P"]],
      [
        [
          "Scale and length",
          x`$$\frac{40}{10} = 4$$
With $1$ cm for $10$ km the arrow is $4$ cm long.`,
        ],
        ["Direction", "Start at the north line. Turn $30^\\circ$ to the east."],
        [
          "Draw",
          "The arrow $\\overrightarrow{OP}$ with $4$ cm is the displacement.",
        ],
      ],
      [
        [
          "Draw the compass",
          "Mark a point $O$. Draw a line up (north) and a line to the right (east).",
        ],
        [
          "Choose a scale",
          "$40$ km does not fit on paper. Take $1$ cm for $10$ km.",
        ],
        [
          "Length of the arrow",
          x`$$\frac{40}{10} = 4$$
So the arrow is $4$ cm long.`,
        ],
        [
          "Direction",
          "“$30^\\circ$ east of north”: put the protractor on the **north** line. Turn $30^\\circ$ to the east.",
        ],
        [
          "Draw the arrow",
          "Draw $4$ cm in this direction, and put the tip at the end. This is $\\overrightarrow{OP}$.",
        ],
      ],
    ),
    answer:
      "Arrow $\\overrightarrow{OP}$: $4$ cm long ($1$ cm for $10$ km), $30^\\circ$ from north to east",
  }),
  {
    n: 2,
    ask: "Classify the following measures as scalars and vectors.",
    topic: "Does a direction make sense?",
    parts: [
      thing({
        label: "(i)",
        ask: x`$10\text{ kg}$`,
        amount: "10 kg",
        what: "a mass",
        why: "A mass has no direction.",
        kid: 0,
      }),
      thing({
        label: "(ii)",
        ask: x`$2\text{ meters north-west}$`,
        amount: "2 m",
        what: "a displacement",
        heading: 135,
        way: "north-west",
        why: "North-west is a direction.",
        kid: 1,
      }),
      thing({
        label: "(iii)",
        ask: x`$40^\circ$`,
        amount: "40°",
        what: "an angle",
        why: "The size of an angle has no direction.",
        kid: 2,
      }),
      thing({
        label: "(iv)",
        ask: x`$40\text{ watt}$`,
        amount: "40 W",
        what: "a power, for example of a lamp",
        why: "A power has no direction.",
        kid: 3,
      }),
      thing({
        label: "(v)",
        ask: x`$10^{-19}\text{ coulomb}$`,
        amount: "10⁻¹⁹ C",
        what: "an electric charge",
        why: "A charge has no direction.",
        kid: 4,
      }),
      thing({
        label: "(vi)",
        ask: x`$20\text{ m/s}^2$`,
        amount: "20 m/s²",
        what: "an acceleration",
        heading: 0,
        way: "it needs one",
        why: "An acceleration always acts in some direction, for example forwards or down.",
        kid: 1,
      }),
    ],
  },
  {
    n: 3,
    ask: "Classify the following as scalar and vector quantities.",
    topic: "Number only, or number with direction?",
    parts: [
      thing({
        label: "(i)",
        ask: x`$\text{time period}$`,
        amount: "2 s",
        what: "a time, for example $2$ seconds",
        why: "Time has no direction in space.",
        kid: 1,
      }),
      thing({
        label: "(ii)",
        ask: x`$\text{distance}$`,
        amount: "5 km",
        what: "the length of a way, for example $5$ km",
        why: "The distance tells only how long the way is, not where it goes.",
        kid: 2,
      }),
      thing({
        label: "(iii)",
        ask: x`$\text{force}$`,
        amount: "10 N",
        what: "a push or a pull, for example $10$ newton",
        heading: 30,
        way: "it needs one",
        why: "You push or pull in some direction. This is important for the effect.",
        kid: 3,
      }),
      thing({
        label: "(iv)",
        ask: x`$\text{velocity}$`,
        amount: "30 km/h",
        what: "a speed together with its direction, for example $30$ km/h",
        heading: 90,
        way: "north",
        why: "Velocity tells how fast **and** where to.",
        kid: 4,
      }),
      thing({
        label: "(v)",
        ask: x`$\text{work done}$`,
        amount: "50 J",
        what: "an energy, for example $50$ joule",
        why: "Work is a dot product of force and displacement. This is only a number.",
        kid: 0,
      }),
    ],
  },
  {
    n: 4,
    ask: "Fig 10.6 shows a square. Its sides are the vectors $\\vec a$ (top, to the right), $\\vec b$ (right, down), $\\vec c$ (bottom, to the left) and $\\vec d$ (left, down). Identify the following vectors.",
    topic: "Four arrows around a square park",
    parts: [
      square(
        "(i)",
        "Coinitial",
        ["a", "d"],
        undefined,
        ["same start", "coinitial"],
        [x`\text{coinitial}`, "Both vectors start at the same point."],
        "$\\vec a$ and $\\vec d$ both start at the upper left corner.",
        [
          [
            "What does coinitial mean?",
            "Both arrows have the same starting point.",
          ],
          [
            "Check the four starts",
            "$\\vec a$ starts at the upper left corner. $\\vec b$ starts at the upper right corner. $\\vec c$ starts at the lower right corner. $\\vec d$ starts at the upper left corner.",
          ],
        ],
        "$\\vec a$ and $\\vec d$ are coinitial",
      ),
      square(
        "(ii)",
        "Equal",
        ["b", "d"],
        [4, 0],
        ["d covers b", "equal"],
        [x`\text{equal}`, "Same length and same direction."],
        "All sides are equally long. $\\vec b$ and $\\vec d$ both point down.",
        [
          [
            "What does equal mean?",
            "Two vectors are equal, if they have the same length and the same direction. The place is not important.",
          ],
          ["Compare the lengths", "All sides of a square are equally long."],
          [
            "Compare the directions",
            "$\\vec b$ and $\\vec d$ both point down. If you slide $\\vec d$ to the right, it covers $\\vec b$.",
          ],
        ],
        "$\\vec b$ and $\\vec d$ are equal",
      ),
      square(
        "(iii)",
        "Collinear but not equal",
        ["a", "c"],
        [0, 4],
        ["same line", "opposite ways"],
        [x`\text{collinear}`, "Both vectors are parallel to the same line."],
        "$\\vec a$ and $\\vec c$ are parallel. But $\\vec a$ points right, and $\\vec c$ points left.",
        [
          [
            "What does collinear mean?",
            "Both arrows are parallel to one line. They may point in the same or in opposite directions.",
          ],
          [
            "Find parallel sides",
            "Top and bottom are parallel: $\\vec a$ and $\\vec c$. Left and right are parallel: $\\vec b$ and $\\vec d$.",
          ],
          [
            "Which pair is not equal?",
            "$\\vec b$ and $\\vec d$ are equal. $\\vec a$ points right and $\\vec c$ points left, so they are not equal.",
          ],
        ],
        "$\\vec a$ and $\\vec c$ are collinear but not equal",
      ),
    ],
  },
  {
    n: 5,
    ask: "Answer the following as true or false.",
    topic: "Find an example that breaks the rule",
    parts: [
      {
        label: "(i)",
        ask: "$\\vec a$ and $-\\vec a$ are collinear.",
        ...part(
          multiples({
            title: "a and its multiples",
            v: [2, 1],
            min: -1.8,
            max: 1.8,
            first: -1,
            view: TRUE_VIEW,
            goal: [-1],
            cards: (k, _tip, ok) => [
              { name: "λ", value: show(k), color: "#C0222E", ok },
              { name: "on the same line?", value: "yes", ok: true },
            ],
            caption: (k) =>
              Math.abs(k + 1) < 0.05
                ? "For λ = −1 the arrow is −a. It lies on the same line, but points the other way."
                : "Every multiple λa lies on the same line as a.",
            tests: [["same line", (k) => 2 * (k * 1) - 1 * (k * 2), () => 0]],
          }),
          make(
            "Use the definition",
            "Collinear means: one vector is a multiple of the other.",
            ["collinear"],
            ["la"],
            [
              ["Write it as a multiple", x`$$-\vec a = (-1)\cdot\vec a$$`],
              [
                "Decide",
                "It is a multiple with $\\lambda = -1$. So the sentence is **true**.",
              ],
            ],
            [
              [
                "What does collinear mean?",
                "Both vectors are parallel to the same line. The direction may be opposite.",
              ],
              ["Write −a as a multiple", x`$$-\vec a = (-1)\cdot\vec a$$`],
              [
                "Decide",
                "So $\\lambda = -1$. Both arrows lie on one line. The sentence is **true**.",
              ],
            ],
          ),
          "True",
        ),
      },
      {
        label: "(ii)",
        ask: "Two collinear vectors are always equal in magnitude.",
        ...part(
          multiples({
            title: "Same line, different length",
            v: [2, 1],
            min: -1.8,
            max: 1.8,
            first: 1.6,
            view: TRUE_VIEW,
            cards: (k, tip) => [
              {
                name: "length of a",
                value: show(Math.sqrt(5)),
                color: "#1D4ED8",
              },
              {
                name: "length of λ · a",
                value: show(len(tip)),
                color: "#C0222E",
              },
              { name: "on the same line?", value: "yes", ok: true },
            ],
            caption: () =>
              "Both arrows are always on the same line. But the lengths can be different.",
            tests: [
              [
                "length",
                (k) => len([2 * k, k]),
                (k) => Math.abs(k) * Math.sqrt(5),
              ],
            ],
          }),
          make(
            "Find an example against it",
            "One example is enough to show that a sentence is false.",
            ["collinear", "size"],
            ["ijk"],
            [
              [
                "Take an example",
                x`$$\vec b = 2\vec a$$
Both are collinear.`,
              ],
              [
                "Compare the lengths",
                x`$$|\vec b| = 2|\vec a|$$
$\vec b$ is two times as long. The sentence is **false**.`,
              ],
            ],
            [
              [
                "What does the sentence say?",
                "If two vectors are collinear, they have the same length.",
              ],
              [
                "Take an example",
                x`$$\vec b = 2\vec a$$
$\vec b$ is a multiple of $\vec a$. So both are collinear.`,
              ],
              [
                "Compare the lengths",
                x`$$|\vec b| = 2|\vec a|$$
$\vec b$ is two times as long as $\vec a$.`,
              ],
              [
                "Decide",
                "The example breaks the rule. The sentence is **false**.",
              ],
            ],
          ),
          "False",
        ),
      },
      {
        label: "(iii)",
        ask: "Two vectors having same magnitude are collinear.",
        ...part(
          spinner({
            title: "Same length, different direction",
            r: 3,
            fixed: [0, "a"],
            moving: "b",
            slider: {
              label: "Turn vector b",
              min: 0,
              max: 180,
              initial: 90,
              show: (v) => `${Math.round(v)}°`,
            },
            view: { x: [-4.4, 4.4], y: [-1, 4], numbers: 0 },
            cards: (v) => [
              { name: "length of a", value: "3", color: "#1D4ED8" },
              { name: "length of b", value: "3", color: "#C0222E" },
              {
                name: "on the same line?",
                value: v < 1 || v > 179 ? "yes" : "no",
                color: "#475569",
              },
            ],
            caption:
              "All tips lie on a circle. So the lengths are equal. But the directions are different.",
            kid: 2,
          }),
          make(
            "Find an example against it",
            "One example is enough to show that a sentence is false.",
            ["size"],
            ["ijk"],
            [
              [
                "Take an example",
                x`$\hat i$ and $\hat j$ both have the length $1$.`,
              ],
              [
                "Compare the directions",
                "They make a right angle. So they are not collinear. The sentence is **false**.",
              ],
            ],
            [
              [
                "What does the sentence say?",
                "If two vectors have the same length, they are collinear.",
              ],
              [
                "Take an example",
                x`$\hat i$ and $\hat j$. Both have the length $1$.`,
              ],
              [
                "Compare the directions",
                x`$\hat i$ goes along the x-axis, $\hat j$ goes along the y-axis. There is a right angle between them.`,
              ],
              ["Decide", "They are not parallel. The sentence is **false**."],
            ],
          ),
          "False",
        ),
      },
      {
        label: "(iv)",
        ask: "Two collinear vectors having the same magnitude are equal.",
        ...part(
          spinner({
            title: "Same line, same length, other direction",
            r: 3,
            fixed: [0, "a"],
            moving: "b",
            slider: {
              label: "Turn vector b",
              min: 0,
              max: 180,
              initial: 150,
              show: (v) => `${Math.round(v)}°`,
            },
            goal: {
              at: [180],
              text: "Same line and same length, but b points the other way. So b is −a, not a.",
            },
            view: { x: [-4.4, 4.4], y: [-1, 4], numbers: 0 },
            cards: (v, _tip, ok) => [
              { name: "same length?", value: "yes", color: "#15803D" },
              {
                name: "on the same line?",
                value: v < 1 || v > 178 ? "yes" : "no",
                color: "#475569",
              },
              {
                name: "same direction?",
                value: v < 1 ? "yes" : "no",
                color: "#C0222E",
                ok: v < 1 && !ok,
              },
            ],
            caption: "Turn b until it lies on the same line as a.",
            kid: 3,
          }),
          make(
            "Find an example against it",
            "Think of the opposite vector.",
            ["collinear"],
            ["a"],
            [
              [
                "Take an example",
                x`$$\vec b = -\vec a$$
Same line and same length.`,
              ],
              [
                "Compare the directions",
                "They point in opposite directions. So they are not equal. The sentence is **false**.",
              ],
            ],
            [
              [
                "When are two vectors equal?",
                "They need the same length **and** the same direction.",
              ],
              ["Take an example", x`$$\vec b = -\vec a$$`],
              [
                "Collinear and equally long?",
                "Yes. Both lie on one line, and both have the length $|\\vec a|$.",
              ],
              [
                "Same direction?",
                "No. $-\\vec a$ points the other way. So the sentence is **false**.",
              ],
            ],
          ),
          "False",
        ),
      },
    ],
  },
];
