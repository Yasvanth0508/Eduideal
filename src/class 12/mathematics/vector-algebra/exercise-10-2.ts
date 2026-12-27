import { withModels, type Question } from "../shared/exercises";
import { boxModel } from "./3d-models/stories";
import { TONE } from "../shared/board";
import { multiples, rope, spinner, squares, trail } from "./2d-frames/plane";
import { chain, flight, stretch } from "./2d-frames/space";
import { len, place, show, type V3 } from "./2d-frames/tools";
import { make, part, question, type Step } from "./ways";

const x = String.raw;
const mixAt = (p: V3, q: V3, t: number) => p.map((n, i) => n + (q[i] - n) * t);
/** Length of one vector. */
const magnitude = (
  label: string,
  name: string,
  tex: string,
  v: V3,
  squares_: string,
  sum: string,
  root: [string, string],
  parts: string,
  kid: number,
) => ({
  label,
  ask: `$$\\vec ${name} = ${tex}$$`,
  ...part(
    flight({
      title: `Length of vector ${name}`,
      v,
      name,
      length: root[1],
      kid,
    }),
    make(
      "Pythagoras with three numbers",
      "Square the three parts, add them, and take the root.",
      ["size"],
      ["ijk", [`|\\vec ${name}|`, `length (magnitude) of the vector ${name}`]],
      [
        ["Square and add", `$$${squares_} = ${sum}$$`],
        ["Take the root", `$$|\\vec ${name}| = ${root[0]}$$`],
      ],
      [
        ["Read the three parts", parts],
        ["Square them and add", `$$${squares_} = ${sum}$$`],
        [
          "Take the root",
          `$$|\\vec ${name}| = \\sqrt{${sum}}${root[0] === `\\sqrt{${sum}}` ? "" : ` = ${root[0]}`}$$`,
        ],
        [
          "Look at the picture",
          "The drone makes three steps. The straight way from start to end is the length.",
        ],
      ],
    ),
    `$|\\vec ${name}| = ${root[0]}$`,
  ),
});

/** Unit vector: length first, then divide. */
const unitSteps = (
  before: Step[],
  v: string,
  size: string,
  result: string,
): { short: Step[]; long: Step[] } => ({
  short: [
    ...(before.length
      ? [["The vector", before.map(([, text]) => text).join("\n")] as Step]
      : []),
    ["Length", `$$${size}$$`],
    ["Divide by the length", `$$${result}$$`],
  ],
  long: [
    ...before,
    [
      "Length of the vector",
      `Take $${v}$. Square, add, and take the root.\n$$${size}$$`,
    ],
    [
      "Divide every part by the length",
      `The direction stays the same. The new length is $1$.\n$$${result}$$`,
    ],
    [
      "Look at the picture",
      "The arrow gets shorter or longer on the same dashed line, until its length is $1$.",
    ],
  ],
});

export const questions102: Question[] = withModels(
  [
    {
      n: 1,
      ask: "Compute the magnitude of the following vectors.",
      topic: "How long is the straight way?",
      parts: [
        magnitude(
          "(a)",
          "a",
          x`\hat i+\hat j+\hat k`,
          [1, 1, 1],
          "1^2+1^2+1^2",
          "3",
          [x`\sqrt{3}`, "√3"],
          "The parts are $1$, $1$ and $1$.",
          0,
        ),
        magnitude(
          "(b)",
          "b",
          x`2\hat i-7\hat j-3\hat k`,
          [2, -7, -3],
          "2^2+(-7)^2+(-3)^2",
          "62",
          [x`\sqrt{62}`, "√62"],
          "The parts are $2$, $-7$ and $-3$. The minus disappears, when we square.",
          1,
        ),
        magnitude(
          "(c)",
          "c",
          x`\frac{1}{\sqrt3}\hat i+\frac{1}{\sqrt3}\hat j-\frac{1}{\sqrt3}\hat k`,
          [1 / Math.sqrt(3), 1 / Math.sqrt(3), -1 / Math.sqrt(3)],
          x`\left(\frac{1}{\sqrt3}\right)^2+\left(\frac{1}{\sqrt3}\right)^2+\left(-\frac{1}{\sqrt3}\right)^2`,
          "1",
          ["1", "1"],
          x`The parts are $\frac{1}{\sqrt3}$, $\frac{1}{\sqrt3}$ and $-\frac{1}{\sqrt3}$. Each square is $\frac13$.`,
          2,
        ),
      ],
    },
    question({
      n: 2,
      ask: "Write two different vectors having same magnitude.",
      topic: "All tips on one circle",
      story: spinner({
        title: "All arrows have the length 5",
        r: 5,
        fixed: [(Math.atan2(4, 3) * 180) / Math.PI, "3i + 4j"],
        moving: "b",
        slider: {
          label: "Turn the red arrow",
          min: 0,
          max: 180,
          initial: 110,
          show: (v) => `${Math.round(v)}°`,
        },
        goal: {
          at: [0, 36.87, 90, 143.13, 180],
          text: "Here the red arrow has whole numbers, too. It is different from the blue one, but it has the same length 5.",
        },
        view: { x: [-6, 6], y: [-1, 6.2] },
        cards: (_v, tip, ok) => [
          { name: "x-part of b", value: show(tip[0]), color: TONE.i, ok },
          { name: "y-part of b", value: show(tip[1]), color: TONE.j, ok },
          { name: "length", value: "5", color: TONE.dark },
        ],
        caption:
          "The arrow turns, but its length stays 5. So there are endless many right answers.",
        kid: 2,
        tests: [["length", () => len([4, 3]), () => len([3, 4])]],
      }),
      ways: make(
        "Exchange two parts",
        "The length does not change, if you exchange the parts or change a sign.",
        ["size"],
        ["ijk"],
        [
          [
            "Take two vectors",
            x`$$\vec a = 3\hat i+4\hat j$$
$$\vec b = 4\hat i+3\hat j$$`,
          ],
          [
            "Compare the lengths",
            x`$$|\vec a| = \sqrt{3^2+4^2} = 5$$
$$|\vec b| = \sqrt{4^2+3^2} = 5$$`,
          ],
        ],
        [
          [
            "Idea",
            "In the length formula the order of the three squares is not important. So exchange two parts.",
          ],
          [
            "Take two vectors",
            x`$$\vec a = 3\hat i+4\hat j$$
$$\vec b = 4\hat i+3\hat j$$
They are different, because the parts are different.`,
          ],
          ["Length of a", x`$$|\vec a| = \sqrt{3^2+4^2} = 5$$`],
          ["Length of b", x`$$|\vec b| = \sqrt{4^2+3^2} = 5$$`],
          [
            "Result",
            "Different vectors, same length. There are endless many other examples.",
          ],
        ],
      ),
      answer: x`For example $3\hat i+4\hat j$ and $4\hat i+3\hat j$ (many answers are possible)`,
    }),
    question({
      n: 3,
      ask: "Write two different vectors having same direction.",
      topic: "Longer, but not turned",
      story: multiples({
        title: "Multiples of i + 2j",
        v: [1, 2],
        name: "i + 2j",
        min: 0.2,
        max: 2.4,
        first: 1.6,
        goal: [2],
        view: { x: [-1.4, 5], y: [-0.8, 5] },
        kid: 3,
        cards: (k, tip, ok) => [
          { name: "λ", value: show(k), color: TONE.sum, ok },
          { name: "red arrow", value: place(tip), color: TONE.sum, ok },
          { name: "same direction?", value: "yes", ok: true },
        ],
        caption: (k) =>
          Math.abs(k - 2) < 0.04
            ? "λ = 2 gives 2i + 4j: twice as long, and the same direction."
            : "If you multiply with a positive number, the arrow gets longer or shorter, but it does not turn.",
        tests: [["direction", (k) => (2 * k) / k, () => 2]],
      }),
      ways: make(
        "Multiply with a positive number",
        "A multiple of a vector has the same direction.",
        ["collinear"],
        ["ijk", "la"],
        [
          ["Take a vector", x`$$\vec a = \hat i+2\hat j$$`],
          [
            "Multiply with 2",
            x`$$\vec b = 2\vec a = 2\hat i+4\hat j$$
Same direction, but another length.`,
          ],
        ],
        [
          [
            "Idea",
            "If we multiply a vector with a **positive** number, its direction stays the same.",
          ],
          ["Take a vector", x`$$\vec a = \hat i+2\hat j$$`],
          ["Multiply with 2", x`$$\vec b = 2\vec a = 2\hat i+4\hat j$$`],
          [
            "Check",
            "Both arrows lie on the same line and point the same way. The lengths are different, so the vectors are different.",
          ],
        ],
      ),
      answer: x`For example $\hat i+2\hat j$ and $2\hat i+4\hat j$ (many answers are possible)`,
    }),
    question({
      n: 4,
      ask: x`Find the values of $x$ and $y$ so that the vectors $2\hat i+3\hat j$ and $x\hat i+y\hat j$ are equal.`,
      topic: "Both arrows must cover each other",
      story: multiples({
        title: "When do both arrows cover each other?",
        v: [2, 3],
        name: "2i + 3j",
        min: 0.2,
        max: 1.7,
        first: 0.6,
        goal: [1],
        view: { x: [-1.2, 5], y: [-0.8, 5.2] },
        kid: 4,
        cards: (_k, tip, ok) => [
          { name: "x", value: show(tip[0]), color: TONE.i, ok },
          { name: "y", value: show(tip[1]), color: TONE.j, ok },
        ],
        caption: (k) =>
          Math.abs(k - 1) < 0.02
            ? "Now both arrows are equal: x = 2 and y = 3."
            : "The red arrow is xi + yj. Move the slider until it is as long as the blue one.",
      }),
      ways: make(
        "Compare the parts",
        "Two vectors are equal only if every part is equal.",
        [[x`a_1 = b_1,\quad a_2 = b_2`, "Equal vectors have equal parts."]],
        ["ijk", ["x,\\ y", "the two missing numbers"]],
        [
          [x`Parts with i`, "$$x = 2$$"],
          [x`Parts with j`, "$$y = 3$$"],
        ],
        [
          [
            "When are vectors equal?",
            "Same length **and** same direction. Then all their parts are the same.",
          ],
          [
            "Compare the parts with i",
            "On one side stands $2$, on the other side $x$.\n$$x = 2$$",
          ],
          [
            "Compare the parts with j",
            "On one side stands $3$, on the other side $y$.\n$$y = 3$$",
          ],
        ],
      ),
      answer: "$x = 2,\\ y = 3$",
    }),
    question({
      n: 5,
      ask: "Find the scalar and vector components of the vector with initial point $(2, 1)$ and terminal point $(-5, 7)$.",
      topic: "Walk left, then up",
      story: trail({
        title: "From (2, 1) to (−5, 7)",
        start: [2, 1],
        legs: [
          { v: [-7, 0], name: "−7", color: TONE.i },
          { v: [0, 6], name: "+6", color: TONE.j },
        ],
        total: "vector",
        view: { x: [-7, 3.4], y: [-0.6, 8.2] },
        points: [
          { at: [2, 1], name: "(2, 1)", side: "down" },
          { at: [-5, 7], name: "(−5, 7)", side: "up" },
        ],
        cards: (t) => [
          {
            name: "x-part",
            value: t >= 0.98 ? "−7" : "…",
            color: TONE.i,
            ok: t > 2.9,
          },
          {
            name: "y-part",
            value: t >= 1.98 ? "6" : "…",
            color: TONE.j,
            ok: t > 2.9,
          },
        ],
        caption: (t) =>
          t < 1
            ? "First walk along the x-axis: from 2 to −5. This is −7."
            : t < 2
              ? "Then walk up: from 1 to 7. This is +6."
              : "Both steps together are the vector from start to end.",
        kid: 1,
        tests: [
          ["x", () => -5 - 2, () => -7],
          ["y", () => 7 - 1, () => 6],
        ],
      }),
      ways: make(
        "End minus start",
        "Subtract the start from the end, for x and for y.",
        ["join"],
        ["ijk"],
        [
          ["x-part", "$$-5-2 = -7$$"],
          ["y-part", "$$7-1 = 6$$"],
          [
            "Result",
            x`Scalar components: $-7$ and $6$. Vector components: $-7\hat i$ and $6\hat j$.`,
          ],
        ],
        [
          [
            "Name both points",
            "The initial point is the start: $(2, 1)$. The terminal point is the end: $(-5, 7)$.",
          ],
          [
            "x-part: end minus start",
            "$$-5-2 = -7$$\nMinus means: to the left.",
          ],
          ["y-part: end minus start", "$$7-1 = 6$$\nPlus means: up."],
          ["Scalar components", "These are only the numbers: $-7$ and $6$."],
          [
            "Vector components",
            x`These are the numbers with their directions: $-7\hat i$ and $6\hat j$.`,
          ],
        ],
      ),
      answer: x`Scalar components: $-7$ and $6$; vector components: $-7\hat i$ and $6\hat j$`,
    }),
    question({
      n: 6,
      ask: x`Find the sum of the vectors
$$\vec a = \hat i-2\hat j+\hat k$$
$$\vec b = -2\hat i+4\hat j+5\hat k$$
$$\vec c = \hat i-6\hat j-7\hat k$$`,
      topic: "Three flights, one after the other",
      story: chain({
        title: "a + b + c",
        legs: [
          { v: [1, -2, 1], name: "a", color: TONE.a },
          { v: [-2, 4, 5], name: "b", color: TONE.b },
          { v: [1, -6, -7], name: "c", color: TONE.c },
        ],
        total: "a + b + c",
        kid: 0,
      }),
      ways: make(
        "Add the parts",
        "Add all i, all j and all k.",
        ["sum"],
        ["ijk"],
        [
          [
            "Add part by part",
            x`$$1-2+1 = 0$$
$$-2+4-6 = -4$$
$$1+5-7 = -1$$`,
          ],
          ["Result", x`$$\vec a+\vec b+\vec c = -4\hat j-\hat k$$`],
        ],
        [
          [x`Parts with i`, "$$1-2+1 = 0$$"],
          [x`Parts with j`, "$$-2+4-6 = -4$$"],
          [x`Parts with k`, "$$1+5-7 = -1$$"],
          [
            "Write the vector",
            x`The part with $\hat i$ is $0$, so we do not write it.
$$\vec a+\vec b+\vec c = -4\hat j-\hat k$$`,
          ],
        ],
      ),
      answer: x`$-4\hat j-\hat k$`,
    }),
    question({
      n: 7,
      ask: x`Find the unit vector in the direction of the vector $\vec a = \hat i+\hat j+2\hat k$.`,
      topic: "Make the arrow exactly 1 long",
      story: stretch({
        title: "Shorten a = i + j + 2k to the length 1",
        v: [1, 1, 2],
        goal: 1,
        most: 2.7,
        name: "a",
        shown: ["1/√6", "1/√6", "2/√6"],
        kid: 1,
        note: "Make the red arrow shorter until its length is 1. It stays on the dashed line.",
      }),
      ways: make(
        "Divide by the length",
        "A vector divided by its length has the length 1.",
        ["size", "unit"],
        ["ijk", ["\\hat a", "unit vector: same direction, length 1"]],
        unitSteps(
          [],
          x`\vec a = \hat i+\hat j+2\hat k`,
          x`|\vec a| = \sqrt{1^2+1^2+2^2} = \sqrt6`,
          x`\hat a = \frac{1}{\sqrt6}\hat i+\frac{1}{\sqrt6}\hat j+\frac{2}{\sqrt6}\hat k`,
        ).short,
        unitSteps(
          [],
          x`\vec a = \hat i+\hat j+2\hat k`,
          x`|\vec a| = \sqrt{1^2+1^2+2^2} = \sqrt6`,
          x`\hat a = \frac{1}{\sqrt6}\hat i+\frac{1}{\sqrt6}\hat j+\frac{2}{\sqrt6}\hat k`,
        ).long,
      ),
      answer: x`$\frac{1}{\sqrt6}\hat i+\frac{1}{\sqrt6}\hat j+\frac{2}{\sqrt6}\hat k$`,
    }),
    question({
      n: 8,
      ask: x`Find the unit vector in the direction of vector $\overrightarrow{PQ}$, where $P$ and $Q$ are the points $(1, 2, 3)$ and $(4, 5, 6)$, respectively.`,
      topic: "First from P to Q, then length 1",
      story: stretch({
        title: "Shorten PQ = 3i + 3j + 3k to the length 1",
        v: [3, 3, 3],
        goal: 1,
        most: 5.6,
        name: "PQ",
        shown: ["1/√3", "1/√3", "1/√3"],
        kid: 2,
        note: "Make the red arrow shorter until its length is 1. It stays on the dashed line.",
      }),
      ways: make(
        "End minus start, then divide by the length",
        "First find the vector from P to Q. Then make its length 1.",
        ["join", "size", "unit"],
        ["ijk", [x`\overrightarrow{PQ}`, "vector from P to Q"]],
        unitSteps(
          [
            [
              "End minus start",
              x`$$\overrightarrow{PQ} = (4-1)\hat i+(5-2)\hat j+(6-3)\hat k$$
$$\overrightarrow{PQ} = 3\hat i+3\hat j+3\hat k$$`,
            ],
          ],
          x`3\hat i+3\hat j+3\hat k`,
          x`|\overrightarrow{PQ}| = \sqrt{3^2+3^2+3^2} = 3\sqrt3`,
          x`\frac{3\hat i+3\hat j+3\hat k}{3\sqrt3} = \frac{1}{\sqrt3}\hat i+\frac{1}{\sqrt3}\hat j+\frac{1}{\sqrt3}\hat k`,
        ).short,
        unitSteps(
          [
            [
              "End minus start",
              x`$$\overrightarrow{PQ} = (4-1)\hat i+(5-2)\hat j+(6-3)\hat k$$
$$\overrightarrow{PQ} = 3\hat i+3\hat j+3\hat k$$`,
            ],
          ],
          x`3\hat i+3\hat j+3\hat k`,
          x`|\overrightarrow{PQ}| = \sqrt{3^2+3^2+3^2} = 3\sqrt3`,
          x`\frac{3\hat i+3\hat j+3\hat k}{3\sqrt3} = \frac{1}{\sqrt3}\hat i+\frac{1}{\sqrt3}\hat j+\frac{1}{\sqrt3}\hat k`,
        ).long,
      ),
      answer: x`$\frac{1}{\sqrt3}\hat i+\frac{1}{\sqrt3}\hat j+\frac{1}{\sqrt3}\hat k$`,
    }),
    question({
      n: 9,
      ask: x`For given vectors $\vec a = 2\hat i-\hat j+2\hat k$ and $\vec b = -\hat i+\hat j-\hat k$, find the unit vector in the direction of the vector $\vec a+\vec b$.`,
      topic: "First add, then length 1",
      story: chain({
        title: "a + b, then make it 1 long",
        legs: [
          { v: [2, -1, 2], name: "a", color: TONE.a },
          { v: [-1, 1, -1], name: "b", color: TONE.b },
        ],
        total: "a + b",
        kid: 3,
        note: "The sum is i + k. Its length is √2. Divide by √2, and the length is 1.",
      }),
      ways: make(
        "Add, then divide by the length",
        "The sum gives the direction. Then make the length 1.",
        ["sum", "size", "unit"],
        ["ijk"],
        unitSteps(
          [
            [
              "Add both vectors",
              x`$$\vec a+\vec b = (2-1)\hat i+(-1+1)\hat j+(2-1)\hat k$$
$$\vec a+\vec b = \hat i+\hat k$$`,
            ],
          ],
          x`\hat i+\hat k`,
          x`|\vec a+\vec b| = \sqrt{1^2+0^2+1^2} = \sqrt2`,
          x`\frac{\hat i+\hat k}{\sqrt2} = \frac{1}{\sqrt2}\hat i+\frac{1}{\sqrt2}\hat k`,
        ).short,
        [
          ...unitSteps(
            [
              [
                "Add both vectors",
                x`$$\vec a+\vec b = (2-1)\hat i+(-1+1)\hat j+(2-1)\hat k$$
$$\vec a+\vec b = \hat i+\hat k$$`,
              ],
            ],
            x`\hat i+\hat k`,
            x`|\vec a+\vec b| = \sqrt{1^2+0^2+1^2} = \sqrt2`,
            x`\frac{\hat i+\hat k}{\sqrt2} = \frac{1}{\sqrt2}\hat i+\frac{1}{\sqrt2}\hat k`,
          ).long.slice(0, 3),
          [
            "Check the length",
            x`$$\left(\frac{1}{\sqrt2}\right)^2+\left(\frac{1}{\sqrt2}\right)^2 = 1$$`,
          ],
        ],
      ),
      answer: x`$\frac{1}{\sqrt2}\hat i+\frac{1}{\sqrt2}\hat k$`,
    }),
    question({
      n: 10,
      ask: x`Find a vector in the direction of vector $5\hat i-\hat j+2\hat k$ which has magnitude $8$ units.`,
      topic: "Make the arrow exactly 8 long",
      story: stretch({
        title: "Make 5i − j + 2k exactly 8 long",
        v: [5, -1, 2],
        goal: 8,
        most: 10,
        name: "5i − j + 2k",
        shown: ["40/√30", "−8/√30", "16/√30"],
        kid: 4,
        note: "Make the red arrow longer until its length is 8. It stays on the dashed line.",
      }),
      ways: make(
        "First length 1, then times 8",
        "Make a unit vector. Then multiply it with 8.",
        ["size", "unit"],
        ["ijk", "a"],
        [
          ["Length", x`$$\sqrt{5^2+(-1)^2+2^2} = \sqrt{30}$$`],
          [
            "Unit vector",
            x`$$\hat a = \frac{1}{\sqrt{30}}(5\hat i-\hat j+2\hat k)$$`,
          ],
          [
            "Times 8",
            x`$$8\hat a = \frac{40}{\sqrt{30}}\hat i-\frac{8}{\sqrt{30}}\hat j+\frac{16}{\sqrt{30}}\hat k$$`,
          ],
        ],
        [
          [
            "Length of the given vector",
            x`$$\sqrt{5^2+(-1)^2+2^2} = \sqrt{30}$$`,
          ],
          [
            "Make the length 1",
            x`Divide by $\sqrt{30}$:
$$\hat a = \frac{1}{\sqrt{30}}(5\hat i-\hat j+2\hat k)$$`,
          ],
          [
            "Make the length 8",
            "Multiply with $8$. The direction stays the same.",
          ],
          [
            "Multiply each part",
            x`$$8\hat a = \frac{40}{\sqrt{30}}\hat i-\frac{8}{\sqrt{30}}\hat j+\frac{16}{\sqrt{30}}\hat k$$`,
          ],
        ],
      ),
      answer: x`$\frac{40}{\sqrt{30}}\hat i-\frac{8}{\sqrt{30}}\hat j+\frac{16}{\sqrt{30}}\hat k$`,
    }),
    question({
      n: 11,
      ask: x`Show that the vectors $2\hat i-3\hat j+4\hat k$ and $-4\hat i+6\hat j-8\hat k$ are collinear.`,
      topic: "One is a multiple of the other",
      story: stretch({
        title: "Multiples of 2i − 3j + 4k",
        v: [2, -3, 4],
        goal: 2 * Math.sqrt(29),
        most: 1.4,
        name: "a",
        factor: { least: -2.4, goals: [-2], letter: "λ", shown: ["−2"] },
        kid: 0,
        note: "All multiples of a lie on the dashed line. For which λ is it −4i + 6j − 8k?",
      }),
      ways: make(
        "Find the factor",
        "Look for one number that changes all three parts.",
        ["collinear"],
        ["ijk", "la"],
        [
          [
            "Divide the parts",
            x`$$\frac{-4}{2} = -2,\quad\frac{6}{-3} = -2,\quad\frac{-8}{4} = -2$$`,
          ],
          [
            "Decide",
            x`The factor is always $-2$. So $\vec b = -2\vec a$, and both are collinear.`,
          ],
        ],
        [
          [
            "What must we show?",
            x`Call the vectors $\vec a$ and $\vec b$. They are collinear, if $\vec b = \lambda\vec a$ with one number $\lambda$.`,
          ],
          ["Divide the parts with i", x`$$\frac{-4}{2} = -2$$`],
          ["Divide the parts with j", x`$$\frac{6}{-3} = -2$$`],
          ["Divide the parts with k", x`$$\frac{-8}{4} = -2$$`],
          [
            "Decide",
            x`The factor is the same three times:
$$\vec b = -2\vec a$$
So both vectors are collinear. Because of the minus they point in opposite directions.`,
          ],
        ],
      ),
      answer: x`Collinear, because $-4\hat i+6\hat j-8\hat k = -2(2\hat i-3\hat j+4\hat k)$`,
    }),
    question({
      n: 12,
      ask: x`Find the direction cosines of the vector $\hat i+2\hat j+3\hat k$.`,
      topic: "Angles with the three axes",
      story: flight({
        title: "Direction cosines of i + 2j + 3k",
        v: [1, 2, 3],
        name: "a",
        length: "√14",
        cosines: ["1/√14", "2/√14", "3/√14"],
        kid: 1,
        note: "Each step divided by the length √14 is the cosine of the angle with this axis.",
      }),
      ways: make(
        "Divide each part by the length",
        "The direction cosines are the parts of the unit vector.",
        ["size", "cosines", "one"],
        ["ijk", "lmn"],
        [
          ["Length", x`$$\sqrt{1^2+2^2+3^2} = \sqrt{14}$$`],
          [
            "Divide",
            x`$$l = \frac{1}{\sqrt{14}},\quad m = \frac{2}{\sqrt{14}},\quad n = \frac{3}{\sqrt{14}}$$`,
          ],
        ],
        [
          ["Length of the vector", x`$$\sqrt{1^2+2^2+3^2} = \sqrt{14}$$`],
          ["Angle with the x-axis", x`$$l = \frac{1}{\sqrt{14}}$$`],
          ["Angle with the y-axis", x`$$m = \frac{2}{\sqrt{14}}$$`],
          ["Angle with the z-axis", x`$$n = \frac{3}{\sqrt{14}}$$`],
          ["Check", x`$$\frac{1}{14}+\frac{4}{14}+\frac{9}{14} = 1$$`],
        ],
      ),
      answer: x`$\frac{1}{\sqrt{14}},\ \frac{2}{\sqrt{14}},\ \frac{3}{\sqrt{14}}$`,
    }),
    question({
      n: 13,
      ask: "Find the direction cosines of the vector joining the points $A(1, 2, -3)$ and $B(-1, -2, 1)$, directed from $A$ to $B$.",
      topic: "From A to B, then the angles",
      story: flight({
        title: "Vector AB = −2i − 4j + 4k",
        v: [-2, -4, 4],
        name: "AB",
        length: "6",
        cosines: ["−1/3", "−2/3", "2/3"],
        kid: 2,
        note: "Each step divided by the length 6 is the cosine of the angle with this axis.",
      }),
      ways: make(
        "End minus start, then divide by the length",
        "First find the vector from A to B. Then its direction cosines.",
        ["join", "size", "cosines"],
        ["ijk", "lmn"],
        [
          [
            "Vector",
            x`$$\overrightarrow{AB} = (-1-1)\hat i+(-2-2)\hat j+(1+3)\hat k$$
$$\overrightarrow{AB} = -2\hat i-4\hat j+4\hat k$$`,
          ],
          ["Length", x`$$\sqrt{(-2)^2+(-4)^2+4^2} = 6$$`],
          ["Divide", x`$$l = -\frac13,\quad m = -\frac23,\quad n = \frac23$$`],
        ],
        [
          ["Direction", "“From $A$ to $B$” means: $B$ minus $A$."],
          [
            "Vector from A to B",
            x`$$\overrightarrow{AB} = (-1-1)\hat i+(-2-2)\hat j+(1+3)\hat k$$
$$\overrightarrow{AB} = -2\hat i-4\hat j+4\hat k$$`,
          ],
          ["Length", x`$$\sqrt{(-2)^2+(-4)^2+4^2} = \sqrt{36} = 6$$`],
          [
            "Divide each part by 6",
            x`$$l = \frac{-2}{6} = -\frac13$$
$$m = \frac{-4}{6} = -\frac23$$
$$n = \frac46 = \frac23$$`,
          ],
          ["Check", x`$$\frac19+\frac49+\frac49 = 1$$`],
        ],
      ),
      answer: x`$-\frac13,\ -\frac23,\ \frac23$`,
    }),
    question({
      n: 14,
      ask: x`Show that the vector $\hat i+\hat j+\hat k$ is equally inclined to the axes $OX$, $OY$ and $OZ$.`,
      topic: "The diagonal of a cube",
      story: flight({
        title: "Diagonal of a cube",
        v: [1, 1, 1],
        name: "a",
        length: "√3",
        cosines: ["1/√3", "1/√3", "1/√3"],
        kid: 3,
        note: "The arrow is the diagonal of a cube. All three cosines are equal, so all three angles are equal.",
      }),
      ways: make(
        "Compare the three cosines",
        "Equal cosines mean equal angles.",
        ["size", "cosines"],
        [
          "ijk",
          [
            x`\alpha,\ \beta,\ \gamma`,
            "angles with the x-axis, y-axis and z-axis",
          ],
        ],
        [
          ["Length", x`$$\sqrt{1^2+1^2+1^2} = \sqrt3$$`],
          [
            "Cosines",
            x`$$\cos\alpha = \cos\beta = \cos\gamma = \frac{1}{\sqrt3}$$
So $\alpha = \beta = \gamma$.`,
          ],
        ],
        [
          [
            "What must we show?",
            "“Equally inclined” means: the angles with all three axes are equal.",
          ],
          ["Length", x`$$\sqrt{1^2+1^2+1^2} = \sqrt3$$`],
          [
            "The three cosines",
            x`Each part is $1$. So each cosine is $1$ divided by the length:
$$\cos\alpha = \cos\beta = \cos\gamma = \frac{1}{\sqrt3}$$`,
          ],
          [
            "Decide",
            x`Between $0^\circ$ and $180^\circ$ equal cosines belong to equal angles. So $\alpha = \beta = \gamma$.`,
          ],
        ],
      ),
      answer: x`All three angles have the cosine $\frac{1}{\sqrt3}$, so they are equal`,
    }),
    {
      n: 15,
      ask: x`Find the position vector of a point $R$ which divides the line joining two points $P$ and $Q$ whose position vectors are $\hat i+2\hat j-\hat k$ and $-\hat i+\hat j+\hat k$ respectively, in the ratio $2 : 1$`,
      topic: "A ring on a rope",
      parts: [
        {
          label: "(i)",
          ask: "internally",
          ...part(
            rope({
              title: "R between P and Q",
              P: "(1, 2, −1)",
              Q: "(−1, 1, 1)",
              first: 0.25,
              goals: [{ at: 2 / 3, text: "2 : 1", place: "(−1/3, 4/3, 1/3)" }],
              spot: (t) => place(mixAt([1, 2, -1], [-1, 1, 1], t)),
              ratio: (t) =>
                t > 0.985 ? "all : 0" : `${show(t / (1 - t))} : 1`,
              note: "Move the ring until the blue part is two times as long as the orange part.",
              kid: 0,
              tests: [
                [
                  "x",
                  () => mixAt([1, 2, -1], [-1, 1, 1], 2 / 3)[0],
                  () => -1 / 3,
                ],
                [
                  "y",
                  () => mixAt([1, 2, -1], [-1, 1, 1], 2 / 3)[1],
                  () => 4 / 3,
                ],
                [
                  "z",
                  () => mixAt([1, 2, -1], [-1, 1, 1], 2 / 3)[2],
                  () => 1 / 3,
                ],
              ],
            }),
            make(
              "Section formula (inside)",
              "R lies between P and Q. It is nearer to Q.",
              ["inside"],
              [
                [x`\vec p,\ \vec q,\ \vec r`, "position vectors of P, Q and R"],
                ["m : n", "ratio PR : RQ. Here 2 : 1"],
              ],
              [
                [
                  "Use the formula",
                  x`$$\vec r = \frac{2\vec q+1\vec p}{2+1}$$`,
                ],
                [
                  "Put in",
                  x`$$\frac{(-2+1)\hat i+(2+2)\hat j+(2-1)\hat k}{3}$$`,
                ],
                [
                  "Result",
                  x`$$\vec r = -\frac13\hat i+\frac43\hat j+\frac13\hat k$$`,
                ],
              ],
              [
                [
                  "What is m, what is n?",
                  "The ratio $PR : RQ$ is $2 : 1$. So $m = 2$ and $n = 1$.",
                ],
                [
                  "Use the formula",
                  x`The number $m$ stands at the **other** end, at $\vec q$.
$$\vec r = \frac{2\vec q+1\vec p}{2+1}$$`,
                ],
                ["Two times q", x`$$2\vec q = -2\hat i+2\hat j+2\hat k$$`],
                ["Add p", x`$$2\vec q+\vec p = -\hat i+4\hat j+\hat k$$`],
                [
                  "Divide by 3",
                  x`$$\vec r = -\frac13\hat i+\frac43\hat j+\frac13\hat k$$`,
                ],
              ],
            ),
            x`$-\frac13\hat i+\frac43\hat j+\frac13\hat k$`,
          ),
        },
        {
          label: "(ii)",
          ask: "externally",
          ...part(
            rope({
              title: "R outside of PQ",
              P: "(1, 2, −1)",
              Q: "(−1, 1, 1)",
              min: 1.2,
              max: 2.4,
              first: 1.4,
              goals: [{ at: 2, text: "2 : 1", place: "(−3, 0, 3)" }],
              spot: (t) => place(mixAt([1, 2, -1], [-1, 1, 1], t)),
              ratio: (t) => `${show(t / (t - 1))} : 1`,
              note: "Now R lies behind Q. Move the ring until the blue part is two times as long as the orange part.",
              kid: 2,
              tests: [
                ["x", () => mixAt([1, 2, -1], [-1, 1, 1], 2)[0], () => -3],
                ["y", () => mixAt([1, 2, -1], [-1, 1, 1], 2)[1], () => 0],
                ["z", () => mixAt([1, 2, -1], [-1, 1, 1], 2)[2], () => 3],
              ],
            }),
            make(
              "Section formula (outside)",
              "R lies on the longer line, behind Q.",
              ["outside"],
              [
                [x`\vec p,\ \vec q,\ \vec r`, "position vectors of P, Q and R"],
                ["m : n", "ratio PR : RQ. Here 2 : 1"],
              ],
              [
                [
                  "Use the formula",
                  x`$$\vec r = \frac{2\vec q-1\vec p}{2-1}$$`,
                ],
                ["Put in", x`$$(-2-1)\hat i+(2-2)\hat j+(2+1)\hat k$$`],
                ["Result", x`$$\vec r = -3\hat i+3\hat k$$`],
              ],
              [
                [
                  "What is different?",
                  "Outside means: $R$ is not between $P$ and $Q$. In the formula both plus signs become minus signs.",
                ],
                [
                  "Use the formula",
                  x`$$\vec r = \frac{2\vec q-1\vec p}{2-1}$$`,
                ],
                ["Two times q", x`$$2\vec q = -2\hat i+2\hat j+2\hat k$$`],
                [
                  "Subtract p",
                  x`$$2\vec q-\vec p = -3\hat i+0\hat j+3\hat k$$`,
                ],
                ["Divide by 1", x`$$\vec r = -3\hat i+3\hat k$$`],
              ],
            ),
            x`$-3\hat i+3\hat k$`,
          ),
        },
      ],
    },
    question({
      n: 16,
      ask: "Find the position vector of the mid point of the vector joining the points $P(2, 3, 4)$ and $Q(4, 1, -2)$.",
      topic: "The ring in the middle",
      story: rope({
        title: "Middle of PQ",
        P: "(2, 3, 4)",
        Q: "(4, 1, −2)",
        first: 0.2,
        goals: [{ at: 0.5, text: "1 : 1", place: "(3, 2, 1)" }],
        spot: (t) => place(mixAt([2, 3, 4], [4, 1, -2], t)),
        ratio: (t) => (t > 0.985 ? "all : 0" : `${show(t / (1 - t))} : 1`),
        note: "Move the ring until both parts are equally long.",
        kid: 1,
        tests: [
          ["middle", () => mixAt([2, 3, 4], [4, 1, -2], 0.5)[2], () => 1],
        ],
      }),
      ways: make(
        "Half of the sum",
        "Add both places and divide by 2.",
        ["middle"],
        [
          [
            x`\vec p,\ \vec q,\ \vec r`,
            "position vectors of P, Q and the middle",
          ],
        ],
        [
          ["Add", x`$$\vec p+\vec q = 6\hat i+4\hat j+2\hat k$$`],
          ["Divide by 2", x`$$\vec r = 3\hat i+2\hat j+\hat k$$`],
        ],
        [
          [
            "Position vectors",
            x`$$\vec p = 2\hat i+3\hat j+4\hat k$$
$$\vec q = 4\hat i+\hat j-2\hat k$$`,
          ],
          [
            "Add them",
            x`$$(2+4)\hat i+(3+1)\hat j+(4-2)\hat k$$
$$= 6\hat i+4\hat j+2\hat k$$`,
          ],
          ["Divide by 2", x`$$\vec r = 3\hat i+2\hat j+\hat k$$`],
        ],
      ),
      answer: x`$3\hat i+2\hat j+\hat k$`,
    }),
    question({
      n: 17,
      ask: x`Show that the points $A$, $B$ and $C$ with position vectors
$$\vec a = 3\hat i-4\hat j-4\hat k$$
$$\vec b = 2\hat i-\hat j+\hat k$$
$$\vec c = \hat i-3\hat j-5\hat k$$
form the vertices of a right angled triangle.`,
      topic: "Pythagoras finds the right angle",
      story: squares({
        title: "Squares over the three sides",
        corner: ["A", "B", "C"],
        sides: [35, 6],
        long: 41,
        kid: 4,
      }),
      ways: [
        make(
          "Pythagoras",
          "Find the three sides. Two squares together must give the third one.",
          ["join", "size"],
          [
            [
              x`\overrightarrow{AB},\ \overrightarrow{BC},\ \overrightarrow{CA}`,
              "the three sides",
            ],
          ],
          [
            [
              "Sides",
              x`$$\overrightarrow{AB} = -\hat i+3\hat j+5\hat k$$
$$\overrightarrow{BC} = -\hat i-2\hat j-6\hat k$$
$$\overrightarrow{CA} = 2\hat i-\hat j+\hat k$$`,
            ],
            [
              "Squares of the lengths",
              x`$$1+9+25 = 35$$
$$1+4+36 = 41$$
$$4+1+1 = 6$$`,
            ],
            [
              "Compare",
              x`$$35+6 = 41$$
So there is a right angle at $A$.`,
            ],
          ],
          [
            [
              "Side AB: end minus start",
              x`$$\overrightarrow{AB} = \vec b-\vec a = -\hat i+3\hat j+5\hat k$$`,
            ],
            [
              "Side BC",
              x`$$\overrightarrow{BC} = \vec c-\vec b = -\hat i-2\hat j-6\hat k$$`,
            ],
            [
              "Side CA",
              x`$$\overrightarrow{CA} = \vec a-\vec c = 2\hat i-\hat j+\hat k$$`,
            ],
            [
              "Squares of the three lengths",
              x`$$|\overrightarrow{AB}|^2 = 1+9+25 = 35$$
$$|\overrightarrow{BC}|^2 = 1+4+36 = 41$$
$$|\overrightarrow{CA}|^2 = 4+1+1 = 6$$`,
            ],
            [
              "Compare",
              x`$$35+6 = 41$$
This is Pythagoras. $BC$ is the longest side. So the right angle is opposite to it, at $A$.`,
            ],
          ],
        ),
        make(
          "Dot product",
          "If the dot product of two sides is 0, there is a right angle.",
          ["join", "dotParts", "right"],
          ["dot"],
          [
            [
              "Two sides at A",
              x`$$\overrightarrow{AB} = -\hat i+3\hat j+5\hat k$$
$$\overrightarrow{CA} = 2\hat i-\hat j+\hat k$$`,
            ],
            [
              "Dot product",
              x`$$(-1)\cdot 2+3\cdot(-1)+5\cdot 1 = 0$$
So there is a right angle at $A$.`,
            ],
          ],
          [
            ["Which corner?", "Test the sides that meet at $A$."],
            [
              "The two sides",
              x`$$\overrightarrow{AB} = -\hat i+3\hat j+5\hat k$$
$$\overrightarrow{CA} = 2\hat i-\hat j+\hat k$$`,
            ],
            ["Dot product", x`$$(-1)\cdot 2+3\cdot(-1)+5\cdot 1 = 0$$`],
            [
              "Decide",
              "The dot product is $0$. So the sides make a right angle at $A$.",
            ],
          ],
        ),
      ],
      answer: x`$|\overrightarrow{AB}|^2+|\overrightarrow{CA}|^2 = 35+6 = 41 = |\overrightarrow{BC}|^2$: right angle at $A$`,
    }),
    question({
      n: 18,
      ask: "In triangle $ABC$ (Fig 10.18), which of the following is not true:",
      options: [
        x`(A) $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CA} = \vec 0$`,
        x`(B) $\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{AC} = \vec 0$`,
        x`(C) $\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{CA} = \vec 0$`,
        x`(D) $\overrightarrow{AB}-\overrightarrow{CB}+\overrightarrow{CA} = \vec 0$`,
      ],
      topic: "Once around the triangle",
      story: trail({
        title: "Walk A → B → C → A",
        legs: [
          { v: [5, 0], name: "AB", color: TONE.a },
          { v: [2.4, 3.2], name: "BC", color: TONE.b },
          { v: [-7.4, -3.2], name: "CA", color: TONE.c },
        ],
        home: true,
        view: { x: [-1.4, 9], y: [-1.4, 4.8], numbers: 0 },
        points: [
          { at: [0, 0], name: "A", side: "left" },
          { at: [5, 0], name: "B", side: "right" },
          { at: [7.4, 3.2], name: "C", side: "up" },
        ],
        cards: (t, at) => [
          {
            name: "way so far",
            value: t < 1 ? "AB" : t < 2 ? "AB + BC" : "AB + BC + CA",
            color: TONE.dark,
          },
          {
            name: "distance from A",
            value: show(len(at)),
            color: TONE.sum,
            ok: t > 2.97,
          },
        ],
        caption: (t) =>
          t > 2.97
            ? "You are back at A. So AB + BC + CA = 0."
            : t > 1.97
              ? "AB + BC is the same as AC. Now go home along CA."
              : "Walk along the sides, one after the other.",
        kid: 2,
        tests: [["back at the start", () => 5 + 2.4 - 7.4, () => 0]],
      }),
      ways: make(
        "Walk along the triangle",
        "A sum of vectors is a walk. Where does it end?",
        ["triangle"],
        [
          [
            x`\overrightarrow{CA} = -\overrightarrow{AC}`,
            "the way back is the opposite vector",
          ],
        ],
        [
          [
            "Use the triangle law",
            x`$$\overrightarrow{AB}+\overrightarrow{BC} = \overrightarrow{AC}$$
So (A), (B) and (D) are true.`,
          ],
          [
            "Look at (C)",
            x`$$\overrightarrow{AC}-\overrightarrow{CA} = 2\overrightarrow{AC}$$
This is not $\vec 0$. Answer **(C)**.`,
          ],
        ],
        [
          [
            "Triangle law",
            x`$$\overrightarrow{AB}+\overrightarrow{BC} = \overrightarrow{AC}$$`,
          ],
          [
            "(A)",
            x`$\overrightarrow{AC}+\overrightarrow{CA} = \vec 0$: there and back. True.`,
          ],
          ["(B)", x`$\overrightarrow{AC}-\overrightarrow{AC} = \vec 0$. True.`],
          [
            "(C)",
            x`$\overrightarrow{AC}-\overrightarrow{CA} = 2\overrightarrow{AC}$. This is not $\vec 0$. **Not true.**`,
          ],
          [
            "(D)",
            x`$-\overrightarrow{CB}$ is $\overrightarrow{BC}$. So (D) is the same as (A). True.`,
          ],
          [
            "Result",
            x`Answer **(C)**. **Note:** Some prints of the book show the same line in (B) and (C) by mistake. In (C) the last vector must be $\overrightarrow{CA}$.`,
          ],
        ],
      ),
      answer: x`(C) $\overrightarrow{AB}+\overrightarrow{BC}-\overrightarrow{CA} = \vec 0$ is not true`,
    }),
    question({
      n: 19,
      ask: x`If $\vec a$ and $\vec b$ are two collinear vectors, then which of the following are incorrect:`,
      options: [
        x`(A) $\vec b = \lambda\vec a$, for some scalar $\lambda$`,
        x`(B) $\vec a = \pm\vec b$`,
        x`(C) the respective components of $\vec a$ and $\vec b$ are not proportional`,
        x`(D) both the vectors $\vec a$ and $\vec b$ have same direction, but different magnitudes.`,
      ],
      topic: "What does collinear really mean?",
      story: multiples({
        title: "b = λa is always on the line of a",
        v: [2, 1],
        min: -1.9,
        max: 1.9,
        first: -1.5,
        view: { x: [-4.6, 4.6], y: [-3.4, 3.4] },
        kid: 0,
        cards: (k, tip) => [
          { name: "λ", value: show(k), color: TONE.sum },
          { name: "vector b", value: place(tip), color: TONE.sum },
          {
            name: "same direction as a?",
            value: Math.abs(k) < 0.02 ? "—" : k > 0 ? "yes" : "no, opposite",
            color: TONE.a,
          },
        ],
        caption: () =>
          "b = λa is always on the same line. But it may be longer or shorter, and it may point the other way.",
        tests: [["proportional", (k) => 2 * k * 1, (k) => 1 * k * 2]],
      }),
      ways: make(
        "Test each sentence",
        "Collinear means only: one vector is a multiple of the other.",
        ["collinear"],
        ["la"],
        [
          ["(A)", "This is the definition. Correct."],
          [
            "(B), (C), (D)",
            x`$\vec b = 3\vec a$ breaks (B). Multiples have proportional parts, so (C) is wrong. $\vec b = -\vec a$ breaks (D). Incorrect: **(B), (C), (D)**.`,
          ],
        ],
        [
          [
            "(A)",
            x`$\vec b = \lambda\vec a$ is the definition of collinear. **Correct.**`,
          ],
          [
            "(B)",
            x`$\vec b = 3\vec a$ is collinear, but it is not $\pm\vec a$. **Incorrect.**`,
          ],
          [
            "(C)",
            x`If $\vec b = \lambda\vec a$, each part of $\vec b$ is $\lambda$ times the part of $\vec a$. So the parts **are** proportional. **Incorrect.**`,
          ],
          [
            "(D)",
            x`$\vec b = -\vec a$ is collinear, but it has the opposite direction and the same length. **Incorrect.**`,
          ],
          ["Result", "Incorrect are **(B)**, **(C)** and **(D)**."],
        ],
      ),
      answer: "(B), (C) and (D) are incorrect",
    }),
  ],
  { "12": boxModel },
);
