import { withModels, type Question } from "../shared/exercises";
import { poleModel } from "./3d-models/stories";
import { TONE } from "../shared/board";
import { both, glass, shear, table } from "./2d-frames/extra";
import { land } from "./2d-frames/plane";
import { around, stretch } from "./2d-frames/space";
import { between, cross, len, show, type V3 } from "./2d-frames/tools";
import { make, question } from "./ways";

const x = String.raw;
const fixed = (a: V3, b: V3) => (angle: number) => ({
  a: len(a),
  b: len(b),
  angle,
});
/** Tests the area of the picture with the cross product. */
const area = (a: V3, b: V3, value: number) =>
  [
    ["length of the cross product", () => len(cross(a, b)), () => value],
    [
      "area with the angle",
      () => len(a) * len(b) * Math.sin((between(a, b) * Math.PI) / 180),
      () => value,
    ],
  ] as [string, () => number, () => number][];
const determinant = (a: string, b: string) =>
  x`$$\vec a\times\vec b = \begin{vmatrix}\hat i&\hat j&\hat k\\${a}\\${b}\end{vmatrix}$$`;

export const questions104: Question[] = withModels(
  [
    question({
      n: 1,
      ask: x`Find $|\vec a\times\vec b|$, if $\vec a = \hat i-7\hat j+7\hat k$ and $\vec b = 3\hat i-2\hat j+2\hat k$.`,
      topic: "How large is the field?",
      story: land({
        title: "Field between a and b",
        state: fixed([1, -7, 7], [3, -2, 2]),
        goal: {
          at: between([1, -7, 7], [3, -2, 2]),
          text: "This is the real angle between a and b. The area is 19√2 ≈ 26.87.",
        },
        note: "|a × b| is the area of this field. Turn a to the real angle: about 41°.",
        kid: 2,
        tests: area([1, -7, 7], [3, -2, 2], 19 * Math.sqrt(2)),
      }),
      ways: make(
        "Determinant, then the length",
        "First find the vector a × b. Then its length.",
        ["cross", "size"],
        ["cross", "ijk"],
        [
          [
            "Cross product",
            x`$$\hat i(-14+14)-\hat j(2-21)+\hat k(-2+21)$$
$$\vec a\times\vec b = 19\hat j+19\hat k$$`,
          ],
          ["Length", x`$$\sqrt{0^2+19^2+19^2} = 19\sqrt2$$`],
        ],
        [
          ["Write the determinant", determinant("1&-7&7", "3&-2&2")],
          [
            "Part with i",
            x`Cover the first column:
$$(-7)\cdot 2-7\cdot(-2) = 0$$`,
          ],
          [
            "Part with j (with a minus)",
            x`Cover the second column:
$$-(1\cdot 2-7\cdot 3) = 19$$`,
          ],
          [
            "Part with k",
            x`Cover the third column:
$$1\cdot(-2)-(-7)\cdot 3 = 19$$`,
          ],
          ["Write the vector", x`$$\vec a\times\vec b = 19\hat j+19\hat k$$`],
          ["Length", x`$$\sqrt{0^2+19^2+19^2} = \sqrt{722} = 19\sqrt2$$`],
        ],
      ),
      answer: x`$|\vec a\times\vec b| = 19\sqrt2$`,
    }),
    question({
      n: 2,
      ask: x`Find a unit vector perpendicular to each of the vectors $\vec a+\vec b$ and $\vec a-\vec b$, where $\vec a = 3\hat i+2\hat j+2\hat k$ and $\vec b = \hat i+2\hat j-2\hat k$.`,
      topic: "A pole on a tilted table",
      story: around({
        title: "The pole is perpendicular to both arrows",
        arrows: [
          { v: [4, 4, 0], name: "a + b", color: TONE.a },
          { v: [2, 0, 4], name: "a − b", color: TONE.b },
          { v: [2.6, -2.6, -1.3], name: "pole", color: TONE.sum },
        ],
        marks: [
          [0, 2],
          [1, 2],
        ],
        area: true,
        cards: [
          { name: "pole · (a + b)", value: "0", ok: true },
          { name: "pole · (a − b)", value: "0", ok: true },
          { name: "unit vector", value: "⅓(2, −2, −1)", color: TONE.sum },
        ],
        caption:
          "The cross product stands like a pole on the plane of both arrows. Walk around it.",
        kid: 3,
        tests: [
          [
            "length of the cross product",
            () => len(cross([4, 4, 0], [2, 0, 4])),
            () => 24,
          ],
          [
            "first part",
            () => cross([4, 4, 0], [2, 0, 4])[0] / 24,
            () => 2 / 3,
          ],
          [
            "last part",
            () => cross([4, 4, 0], [2, 0, 4])[2] / 24,
            () => -1 / 3,
          ],
        ],
      }),
      ways: make(
        "Cross product, then length 1",
        "The cross product is perpendicular to both vectors. Then divide by its length.",
        ["sum", "cross", "unit"],
        ["cross", "ijk"],
        [
          [
            "Sum and difference",
            x`$$\vec a+\vec b = 4\hat i+4\hat j$$
$$\vec a-\vec b = 2\hat i+4\hat k$$`,
          ],
          [
            "Cross product and length",
            x`$$\vec n = 16\hat i-16\hat j-8\hat k$$
$$|\vec n| = \sqrt{256+256+64} = 24$$`,
          ],
          [
            "Divide by the length",
            x`$$\pm\left(\frac23\hat i-\frac23\hat j-\frac13\hat k\right)$$`,
          ],
        ],
        [
          ["Sum", x`$$\vec a+\vec b = 4\hat i+4\hat j+0\hat k$$`],
          ["Difference", x`$$\vec a-\vec b = 2\hat i+0\hat j+4\hat k$$`],
          [
            "Cross product",
            x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\4&4&0\\2&0&4\end{vmatrix}$$
$$= \hat i(16-0)-\hat j(16-0)+\hat k(0-8)$$`,
          ],
          ["Length", x`$$\sqrt{16^2+(-16)^2+(-8)^2} = \sqrt{576} = 24$$`],
          ["Divide by 24", x`$$\frac23\hat i-\frac23\hat j-\frac13\hat k$$`],
          [
            "The other side",
            "The opposite vector is perpendicular, too. So there are two answers: write $\\pm$.",
          ],
        ],
      ),
      answer: x`$\pm\left(\frac23\hat i-\frac23\hat j-\frac13\hat k\right)$`,
    }),
    question({
      n: 3,
      ask: x`If a unit vector $\vec a$ makes angles $\frac{\pi}{3}$ with $\hat i$, $\frac{\pi}{4}$ with $\hat j$ and an acute angle $\theta$ with $\hat k$, then find $\theta$ and hence, the components of $\vec a$.`,
      topic: "Three squares fill a glass",
      story: glass("cos² 60° + cos² 45° + cos² θ = 1"),
      ways: make(
        "The squares of the cosines give 1",
        "Two angles are known. The third one must fill the rest.",
        [
          "one",
          [
            x`\vec a = l\hat i+m\hat j+n\hat k`,
            "For a unit vector the parts are the direction cosines.",
          ],
        ],
        ["lmn", ["\\theta", "acute angle with the z-axis (say: theta)"]],
        [
          [
            "Put in",
            x`$$\frac14+\frac12+\cos^2\theta = 1$$
$$\cos^2\theta = \frac14$$`,
          ],
          [
            "Acute angle",
            x`$$\cos\theta = \frac12,\quad\theta = \frac{\pi}{3}$$`,
          ],
          ["Components", x`$$\frac12,\quad\frac{1}{\sqrt2},\quad\frac12$$`],
        ],
        [
          [
            "Two cosines are known",
            x`$$\cos\frac{\pi}{3} = \frac12$$
$$\cos\frac{\pi}{4} = \frac{1}{\sqrt2}$$`,
          ],
          [
            "Squares must give 1",
            x`$$\left(\frac12\right)^2+\left(\frac{1}{\sqrt2}\right)^2+\cos^2\theta = 1$$`,
          ],
          ["Solve", x`$$\cos^2\theta = 1-\frac14-\frac12 = \frac14$$`],
          [
            "Acute angle",
            x`Acute means smaller than $90^\circ$. So the cosine is positive:
$$\cos\theta = \frac12,\quad\theta = \frac{\pi}{3}$$`,
          ],
          [
            "Components of a",
            x`The length is $1$. So the components are the three cosines:
$$\vec a = \frac12\hat i+\frac{1}{\sqrt2}\hat j+\frac12\hat k$$`,
          ],
        ],
      ),
      answer: x`$\theta = \frac{\pi}{3}$; components $\frac12,\ \frac{1}{\sqrt2},\ \frac12$`,
    }),
    question({
      n: 4,
      ask: x`Show that
$$(\vec a-\vec b)\times(\vec a+\vec b) = 2(\vec a\times\vec b)$$`,
      topic: "Two of four products are 0",
      story: table({
        title: "(a − b) × (a + b)",
        rows: ["a", "−b"],
        cols: ["a", "b"],
        cells: [
          [
            { text: "a × a = 0", tone: "#CBD5E1" },
            { text: "a × b", tone: "#4ADE80" },
          ],
          [
            { text: "−b × a = a × b", tone: "#4ADE80" },
            { text: "−b × b = 0", tone: "#CBD5E1" },
          ],
        ],
        sums: [
          { name: "grey fields", value: "0", color: "#64748B" },
          { name: "green fields", value: "2 (a × b)", ok: true },
        ],
        caption:
          "A vector times itself gives 0. And −b × a is the same as a × b, because the order changes the sign.",
      }),
      ways: make(
        "Multiply, and keep the order",
        "Multiply each part with each part. In a cross product the order is important.",
        ["zero", "flip"],
        ["cross"],
        [
          [
            "Four products",
            x`$$\vec a\times\vec a+\vec a\times\vec b-\vec b\times\vec a-\vec b\times\vec b$$`,
          ],
          [
            "Make it simple",
            x`$$\vec 0+\vec a\times\vec b+\vec a\times\vec b-\vec 0 = 2(\vec a\times\vec b)$$`,
          ],
        ],
        [
          [
            "Four products",
            x`$$\vec a\times\vec a+\vec a\times\vec b-\vec b\times\vec a-\vec b\times\vec b$$`,
          ],
          [
            "A vector with itself",
            x`$$\vec a\times\vec a = \vec 0,\quad\vec b\times\vec b = \vec 0$$`,
          ],
          [
            "Exchange b and a",
            x`$$-\vec b\times\vec a = +\vec a\times\vec b$$`,
          ],
          [
            "Add",
            x`$$\vec a\times\vec b+\vec a\times\vec b = 2(\vec a\times\vec b)$$
This is what we had to show.`,
          ],
        ],
      ),
      answer: "Proved",
    }),
    question({
      n: 5,
      ask: x`Find $\lambda$ and $\mu$ if $(2\hat i+6\hat j+27\hat k)\times(\hat i+\lambda\hat j+\mu\hat k) = \vec 0$.`,
      topic: "Both vectors must be parallel",
      story: stretch({
        title: "Shrink 2i + 6j + 27k",
        v: [2, 6, 27],
        goal: len([1, 3, 13.5]),
        most: 1.05,
        name: "2i + 6j + 27k",
        factor: { least: 0.05, goals: [0.5], letter: "factor", shown: ["½"] },
        note: "Parallel vectors are multiples. Shrink the vector until its x-part is 1. Then read λ and μ.",
        done: "The x-part is 1 now. So λ = 3 and μ = 13.5.",
        kid: 4,
      }),
      ways: [
        make(
          "Parallel vectors have proportional parts",
          "Cross product 0 means: both vectors lie on one line.",
          [
            "collinear",
            [
              x`\vec a\times\vec b = \vec 0\ \Leftrightarrow\ \vec a\parallel\vec b`,
              "Two vectors that are not 0 have the cross product 0 only if they are parallel.",
            ],
          ],
          ["la", [x`\mu`, "second number that we look for (say: mu)"]],
          [
            [
              "Compare the parts",
              x`$$\frac21 = \frac6\lambda = \frac{27}{\mu}$$`,
            ],
            [
              "Solve",
              x`$$\lambda = \frac62 = 3$$
$$\mu = \frac{27}{2}$$`,
            ],
          ],
          [
            [
              "What does cross product 0 mean?",
              "No vector is $\\vec 0$. So both are parallel. One is a multiple of the other.",
            ],
            [
              "Compare the parts",
              x`$$\frac21 = \frac6\lambda = \frac{27}{\mu}$$
The first fraction is $2$. So all three are $2$.`,
            ],
            ["Find λ", x`$$\frac6\lambda = 2,\quad\lambda = 3$$`],
            ["Find μ", x`$$\frac{27}{\mu} = 2,\quad\mu = \frac{27}{2}$$`],
          ],
        ),
        make(
          "Calculate the determinant",
          "Each part of the cross product must be 0.",
          ["cross"],
          ["la", [x`\mu`, "second number that we look for (say: mu)"]],
          [
            [
              "Cross product",
              x`$$\hat i(6\mu-27\lambda)-\hat j(2\mu-27)+\hat k(2\lambda-6) = \vec 0$$`,
            ],
            [
              "Each part is 0",
              x`$$2\lambda-6 = 0,\quad\lambda = 3$$
$$2\mu-27 = 0,\quad\mu = \frac{27}{2}$$`,
            ],
          ],
          [
            [
              "Write the determinant",
              x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\2&6&27\\1&\lambda&\mu\end{vmatrix} = \vec 0$$`,
            ],
            [
              "Open it",
              x`$$\hat i(6\mu-27\lambda)-\hat j(2\mu-27)+\hat k(2\lambda-6)$$`,
            ],
            ["Part with k is 0", x`$$2\lambda-6 = 0,\quad\lambda = 3$$`],
            ["Part with j is 0", x`$$2\mu-27 = 0,\quad\mu = \frac{27}{2}$$`],
            ["Test the part with i", x`$$6\cdot\frac{27}{2}-27\cdot 3 = 0$$`],
          ],
        ),
      ],
      answer: x`$\lambda = 3,\ \mu = \frac{27}{2}$`,
    }),
    question({
      n: 6,
      ask: x`Given that $\vec a\cdot\vec b = 0$ and $\vec a\times\vec b = \vec 0$. What can you conclude about the vectors $\vec a$ and $\vec b$?`,
      topic: "Both can never be 0 together",
      story: both({
        title: "Two unit arrows: dot product and cross product",
        cards: (d, c) => [
          {
            name: "a · b (flat part)",
            value: show(d),
            color: "#B45309",
            ok: Math.abs(d) < 0.02,
          },
          {
            name: "|a × b| (high part)",
            value: show(c),
            color: "#15803D",
            ok: Math.abs(c) < 0.02,
          },
          { name: "both 0 together?", value: "never", color: TONE.sum },
        ],
        caption: () =>
          "At 90° the dot product is 0. At 0° the cross product is 0. If both arrows have a length, never both are 0.",
        kid: 1,
      }),
      ways: make(
        "Look at the angle",
        "Perpendicular and parallel together is not possible.",
        ["dot", "crossSize"],
        ["th", [x`\vec 0`, "zero vector: length 0"]],
        [
          [
            "If no vector is 0",
            x`$\vec a\cdot\vec b = 0$ means a right angle. $\vec a\times\vec b = \vec 0$ means parallel. Both together is not possible.`,
          ],
          [
            "Conclusion",
            x`At least one of them is the zero vector: $\vec a = \vec 0$ or $\vec b = \vec 0$.`,
          ],
        ],
        [
          [
            "First fact",
            x`$|\vec a||\vec b|\cos\theta = 0$. So $\vec a = \vec 0$, or $\vec b = \vec 0$, or $\theta = 90^\circ$.`,
          ],
          [
            "Second fact",
            x`$|\vec a||\vec b|\sin\theta = 0$. So $\vec a = \vec 0$, or $\vec b = \vec 0$, or $\theta = 0^\circ$ or $180^\circ$.`,
          ],
          [
            "Both together",
            "The angle can not be $90^\\circ$ and $0^\\circ$ at the same time.",
          ],
          [
            "Conclusion",
            x`So the angle is not the reason. At least one vector is zero: $\vec a = \vec 0$ or $\vec b = \vec 0$.`,
          ],
        ],
      ),
      answer: x`$\vec a = \vec 0$ or $\vec b = \vec 0$`,
    }),
    question({
      n: 7,
      ask: x`Let the vectors $\vec a,\ \vec b,\ \vec c$ be given as
$$a_1\hat i+a_2\hat j+a_3\hat k$$
$$b_1\hat i+b_2\hat j+b_3\hat k$$
$$c_1\hat i+c_2\hat j+c_3\hat k$$
Then show that $\vec a\times(\vec b+\vec c) = \vec a\times\vec b+\vec a\times\vec c$.`,
      topic: "Two fields become one field",
      story: shear("Two fields on the same base a"),
      ways: make(
        "Split the determinant",
        "The last row is a sum. So the determinant is a sum, too.",
        ["cross", "sum"],
        ["cross"],
        [
          [
            "Write the determinant",
            x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1+c_1&b_2+c_2&b_3+c_3\end{vmatrix}$$`,
          ],
          [
            "Split the last row",
            x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}+\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\c_1&c_2&c_3\end{vmatrix}$$
This is $\vec a\times\vec b+\vec a\times\vec c$.`,
          ],
        ],
        [
          [
            "Add b and c first",
            x`$$\vec b+\vec c = (b_1+c_1)\hat i+(b_2+c_2)\hat j+(b_3+c_3)\hat k$$`,
          ],
          [
            "Write the determinant",
            x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1+c_1&b_2+c_2&b_3+c_3\end{vmatrix}$$`,
          ],
          [
            "Look at the part with i",
            x`$$a_2(b_3+c_3)-a_3(b_2+c_2)$$
$$= (a_2b_3-a_3b_2)+(a_2c_3-a_3c_2)$$
The first bracket belongs to $\vec a\times\vec b$, the second one to $\vec a\times\vec c$.`,
          ],
          ["The same for j and k", "Both other parts split in the same way."],
          [
            "Result",
            x`$$\vec a\times(\vec b+\vec c) = \vec a\times\vec b+\vec a\times\vec c$$`,
          ],
        ],
      ),
      answer: "Proved",
    }),
    question({
      n: 8,
      ask: x`If either $\vec a = \vec 0$ or $\vec b = \vec 0$, then $\vec a\times\vec b = \vec 0$. Is the converse true? Justify your answer with an example.`,
      topic: "A field without height",
      story: land({
        title: "Two arrows that are not 0",
        slider: {
          label: "Turn vector a",
          min: 0,
          max: 120,
          initial: 35,
          show: (v) => `${show(v)}°`,
        },
        state: (v) => ({ a: 3, b: 4, angle: v }),
        goal: {
          at: 0,
          text: "Both arrows lie on one line. The area is 0, but both arrows are still there.",
        },
        note: "Turn a down to b. Both arrows keep their length, but the area disappears.",
        kid: 4,
        tests: [["example", () => len(cross([1, 1, 1], [2, 2, 2])), () => 0]],
      }),
      ways: make(
        "Take two parallel vectors",
        "The cross product is also 0, if both vectors are parallel.",
        ["cross"],
        ["cross", "ijk"],
        [
          [
            "Example",
            x`$$\vec a = \hat i+\hat j+\hat k$$
$$\vec b = 2\hat i+2\hat j+2\hat k$$`,
          ],
          [
            "Cross product",
            x`$$\hat i(2-2)-\hat j(2-2)+\hat k(2-2) = \vec 0$$
But no vector is $\vec 0$. So the converse is **not true**.`,
          ],
        ],
        [
          [
            "What does the converse say?",
            x`“If $\vec a\times\vec b = \vec 0$, then $\vec a = \vec 0$ or $\vec b = \vec 0$.” We look for an example against it.`,
          ],
          [
            "Idea",
            "Parallel vectors make no area. So their cross product is $\\vec 0$.",
          ],
          [
            "Take an example",
            x`$$\vec a = \hat i+\hat j+\hat k$$
$$\vec b = 2\hat i+2\hat j+2\hat k$$`,
          ],
          [
            "Cross product",
            x`$$\hat i(2-2)-\hat j(2-2)+\hat k(2-2) = \vec 0$$`,
          ],
          [
            "Decide",
            x`Both vectors are not $\vec 0$. So the converse is **not true**.`,
          ],
        ],
      ),
      answer: x`No. Example: $\vec a = \hat i+\hat j+\hat k$ and $\vec b = 2\hat i+2\hat j+2\hat k$`,
    }),
    question({
      n: 9,
      ask: "Find the area of the triangle with vertices $A(1, 1, 2)$, $B(2, 3, 5)$ and $C(1, 5, 5)$.",
      topic: "Half of a parallelogram",
      story: land({
        title: "Triangle ABC",
        half: true,
        state: fixed([0, 4, 3], [1, 2, 3]),
        names: ["AC", "AB"],
        goal: {
          at: between([1, 2, 3], [0, 4, 3]),
          text: "This is the real angle at A. The area is ½√61 ≈ 3.91.",
        },
        slider: {
          label: "Turn AC",
          min: 0,
          max: 90,
          initial: 60,
          show: (v) => `${show(v)}°`,
        },
        note: "The triangle is half of the parallelogram. Turn AC to the real angle: about 25°.",
        kid: 0,
        tests: area([1, 2, 3], [0, 4, 3], Math.sqrt(61)),
      }),
      ways: make(
        "Half of the cross product",
        "Take two sides from A. The triangle is half of their parallelogram.",
        ["join", "cross", "half"],
        [
          [
            x`\overrightarrow{AB},\ \overrightarrow{AC}`,
            "two sides that start at A",
          ],
        ],
        [
          [
            "Two sides",
            x`$$\overrightarrow{AB} = \hat i+2\hat j+3\hat k$$
$$\overrightarrow{AC} = 4\hat j+3\hat k$$`,
          ],
          [
            "Cross product",
            x`$$\hat i(6-12)-\hat j(3-0)+\hat k(4-0)$$
$$= -6\hat i-3\hat j+4\hat k$$`,
          ],
          ["Area", x`$$\frac12\sqrt{36+9+16} = \frac12\sqrt{61}$$`],
        ],
        [
          [
            "Side AB",
            x`$$\overrightarrow{AB} = (2-1)\hat i+(3-1)\hat j+(5-2)\hat k$$
$$= \hat i+2\hat j+3\hat k$$`,
          ],
          [
            "Side AC",
            x`$$\overrightarrow{AC} = (1-1)\hat i+(5-1)\hat j+(5-2)\hat k$$
$$= 4\hat j+3\hat k$$`,
          ],
          [
            "Cross product",
            x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\1&2&3\\0&4&3\end{vmatrix}$$
$$= \hat i(6-12)-\hat j(3-0)+\hat k(4-0)$$`,
          ],
          [
            "Length",
            x`$$\sqrt{(-6)^2+(-3)^2+4^2} = \sqrt{61}$$
This is the area of the parallelogram.`,
          ],
          ["Take the half", x`$$\frac12\sqrt{61}$$`],
        ],
      ),
      answer: x`$\frac{\sqrt{61}}{2}$ square units`,
    }),
    question({
      n: 10,
      ask: x`Find the area of the parallelogram whose adjacent sides are determined by the vectors $\vec a = \hat i-\hat j+3\hat k$ and $\vec b = 2\hat i-7\hat j+\hat k$.`,
      topic: "A field with four sides",
      story: land({
        title: "Parallelogram with the sides a and b",
        state: fixed([1, -1, 3], [2, -7, 1]),
        goal: {
          at: between([1, -1, 3], [2, -7, 1]),
          text: "This is the real angle between a and b. The area is 15√2 ≈ 21.21.",
        },
        note: "The area is base times height. Turn a to the real angle: about 60.5°.",
        kid: 1,
        tests: area([1, -1, 3], [2, -7, 1], 15 * Math.sqrt(2)),
      }),
      ways: make(
        "Length of the cross product",
        "The length of a × b is the area.",
        ["cross", "crossSize"],
        ["cross", "ijk"],
        [
          [
            "Cross product",
            x`$$\hat i(-1+21)-\hat j(1-6)+\hat k(-7+2)$$
$$= 20\hat i+5\hat j-5\hat k$$`,
          ],
          ["Area", x`$$\sqrt{400+25+25} = \sqrt{450} = 15\sqrt2$$`],
        ],
        [
          ["Write the determinant", determinant("1&-1&3", "2&-7&1")],
          ["Part with i", x`$$(-1)\cdot 1-3\cdot(-7) = 20$$`],
          ["Part with j (with a minus)", x`$$-(1\cdot 1-3\cdot 2) = 5$$`],
          ["Part with k", x`$$1\cdot(-7)-(-1)\cdot 2 = -5$$`],
          [
            "Length: this is the area",
            x`$$\sqrt{20^2+5^2+(-5)^2} = \sqrt{450} = 15\sqrt2$$`,
          ],
        ],
      ),
      answer: x`$15\sqrt2$ square units`,
    }),
    question({
      n: 11,
      ask: x`Let the vectors $\vec a$ and $\vec b$ be such that $|\vec a| = 3$ and $|\vec b| = \dfrac{\sqrt2}{3}$, then $\vec a\times\vec b$ is a unit vector, if the angle between $\vec a$ and $\vec b$ is`,
      options: [
        x`(A) $\frac{\pi}{6}$`,
        x`(B) $\frac{\pi}{4}$`,
        x`(C) $\frac{\pi}{3}$`,
        x`(D) $\frac{\pi}{2}$`,
      ],
      topic: "When is the area exactly 1?",
      story: land({
        title: "Sides 3 and √2/3",
        slider: {
          label: "Turn vector b",
          min: 0,
          max: 90,
          initial: 70,
          show: (v) => `${show(v)}°`,
        },
        state: (v) => ({ a: Math.sqrt(2) / 3, b: 3, angle: v }),
        names: ["b", "a"],
        goal: { at: 45, text: "At 45° = π/4 the area is exactly 1." },
        note: "A unit vector has the length 1. Turn b until the area is 1.",
        kid: 2,
        tests: [
          [
            "area",
            () => 3 * (Math.sqrt(2) / 3) * Math.sin(Math.PI / 4),
            () => 1,
          ],
        ],
      }),
      ways: make(
        "Length of the cross product is 1",
        "Put the numbers into the formula with the sine.",
        ["crossSize"],
        ["th"],
        [
          ["Put in", x`$$3\cdot\frac{\sqrt2}{3}\cdot\sin\theta = 1$$`],
          [
            "Solve",
            x`$$\sin\theta = \frac{1}{\sqrt2},\quad\theta = \frac{\pi}{4}$$
Answer **(B)**.`,
          ],
        ],
        [
          ["Unit vector", x`The length of $\vec a\times\vec b$ must be $1$.`],
          [
            "Put the numbers in",
            x`$$3\cdot\frac{\sqrt2}{3}\cdot\sin\theta = 1$$`,
          ],
          [
            "Make it simple",
            x`The factor $3$ cancels:
$$\sqrt2\cdot\sin\theta = 1$$`,
          ],
          [
            "Solve",
            x`$$\sin\theta = \frac{1}{\sqrt2}$$
$$\theta = \frac{\pi}{4}$$
Answer **(B)**.`,
          ],
        ],
      ),
      answer: x`(B) $\frac{\pi}{4}$`,
    }),
    question({
      n: 12,
      ask: x`Area of a rectangle having vertices $A,\ B,\ C$ and $D$ with position vectors
$$-\hat i+\frac12\hat j+4\hat k$$
$$\hat i+\frac12\hat j+4\hat k$$
$$\hat i-\frac12\hat j+4\hat k$$
$$-\hat i-\frac12\hat j+4\hat k$$
respectively is`,
      options: [x`(A) $\frac12$`, "(B) $1$", "(C) $2$", "(D) $4$"],
      topic: "Two sides are enough",
      story: land({
        title: "Rectangle ABCD",
        state: (v) => ({ a: 1, b: 2, angle: v }),
        names: ["AD", "AB"],
        goal: { at: 90, text: "A rectangle has 90°. Its area is 2 · 1 = 2." },
        note: "Turn AD to 90°. Then it is a rectangle.",
        kid: 3,
        tests: [["area", () => len(cross([2, 0, 0], [0, -1, 0])), () => 2]],
      }),
      ways: make(
        "Side times side",
        "Find two sides that meet at A. Multiply their lengths.",
        ["join", "size"],
        [
          [
            x`\overrightarrow{AB},\ \overrightarrow{AD}`,
            "two sides that start at A",
          ],
        ],
        [
          [
            "Two sides",
            x`$$\overrightarrow{AB} = 2\hat i,\quad\overrightarrow{AD} = -\hat j$$`,
          ],
          [
            "Area",
            x`$$|\overrightarrow{AB}|\cdot|\overrightarrow{AD}| = 2\cdot 1 = 2$$
Answer **(C)**.`,
          ],
        ],
        [
          [
            "Side AB: B minus A",
            x`$$(1+1)\hat i+\left(\frac12-\frac12\right)\hat j+(4-4)\hat k = 2\hat i$$`,
          ],
          [
            "Side AD: D minus A",
            x`For $\hat i$: $-1+1 = 0$. For $\hat k$: $4-4 = 0$.
For $\hat j$:
$$-\frac12-\frac12 = -1$$
So:
$$\overrightarrow{AD} = -\hat j$$`,
          ],
          [
            "Lengths",
            x`$$|\overrightarrow{AB}| = 2,\quad|\overrightarrow{AD}| = 1$$`,
          ],
          [
            "Area",
            x`$$2\cdot 1 = 2$$
Answer **(C)**.`,
          ],
        ],
      ),
      answer: "(C) $2$",
    }),
  ],
  { "2": poleModel },
);
