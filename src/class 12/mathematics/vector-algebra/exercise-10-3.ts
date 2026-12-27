import type { Question } from "../shared/exercises";
import { TONE } from "../shared/board";
import { corner, rhombus, table, tug } from "./2d-frames/extra";
import { deg, multiples, rope, shadow, squares } from "./2d-frames/plane";
import { around } from "./2d-frames/space";
import {
  add,
  between,
  dot,
  len,
  place,
  show,
  times,
  type V3,
} from "./2d-frames/tools";
import { make, question } from "./ways";

const x = String.raw;
const fixed = (a: V3, b: V3) => (angle: number) => ({
  a: len(a),
  b: len(b),
  angle,
});
const A10: V3 = [2, 2, 3];
const B10: V3 = [-1, 2, 1];
const C10: V3 = [3, 1, 0];

export const questions103: Question[] = [
  question({
    n: 1,
    ask: x`Find the angle between two vectors $\vec a$ and $\vec b$ with magnitudes $\sqrt3$ and $2$, respectively having $\vec a\cdot\vec b = \sqrt6$.`,
    topic: "Which angle gives this shadow?",
    story: shadow({
      title: "Lengths √3 and 2, dot product √6",
      state: (v) => ({ a: Math.sqrt(3), b: 2, angle: v }),
      goal: { at: 45, text: "Now a · b = √6 ≈ 2.45. The angle is 45° = π/4." },
      note: "Turn a until a · b is √6 ≈ 2.45.",
      kid: 1,
      tests: [
        [
          "dot product",
          () => Math.sqrt(3) * 2 * Math.cos(Math.PI / 4),
          () => Math.sqrt(6),
        ],
      ],
    }),
    ways: make(
      "Formula for the angle",
      "Divide the dot product by both lengths. This is the cosine.",
      ["angle"],
      ["th", "a"],
      [
        [
          "Put in the numbers",
          x`$$\cos\theta = \frac{\sqrt6}{\sqrt3\cdot 2} = \frac{\sqrt2}{2} = \frac{1}{\sqrt2}$$`,
        ],
        ["Find the angle", x`$$\theta = \frac{\pi}{4}$$`],
      ],
      [
        [
          "What is given?",
          x`$$|\vec a| = \sqrt3,\quad|\vec b| = 2,\quad\vec a\cdot\vec b = \sqrt6$$`,
        ],
        [
          "Put the numbers in",
          x`$$\cos\theta = \frac{\sqrt6}{\sqrt3\cdot 2}$$`,
        ],
        [
          "Make it simple",
          x`$\sqrt6 = \sqrt3\cdot\sqrt2$, so $\sqrt3$ cancels:
$$\cos\theta = \frac{\sqrt2}{2} = \frac{1}{\sqrt2}$$`,
        ],
        [
          "Which angle has this cosine?",
          x`$$\cos\frac{\pi}{4} = \frac{1}{\sqrt2}$$
So $\theta = \frac{\pi}{4}$, this is $45^\circ$.`,
        ],
      ],
    ),
    answer: x`$\theta = \frac{\pi}{4}$`,
  }),
  question({
    n: 2,
    ask: x`Find the angle between the vectors $\hat i-2\hat j+3\hat k$ and $3\hat i-2\hat j+\hat k$.`,
    topic: "First multiply, then find the angle",
    story: shadow({
      title: "Both lengths are √14, dot product 10",
      state: fixed([1, -2, 3], [3, -2, 1]),
      goal: {
        at: between([1, -2, 3], [3, -2, 1]),
        text: "Now a · b = 10. This is the real angle between both vectors: about 44.4°.",
      },
      note: "Here both vectors lie in one flat picture. Turn a until a · b is 10.",
      kid: 2,
      tests: [["dot product", () => dot([1, -2, 3], [3, -2, 1]), () => 10]],
    }),
    ways: make(
      "Dot product and lengths",
      "Find the dot product with the parts. Divide by both lengths.",
      ["dotParts", "size", "angle"],
      ["th", "dot"],
      [
        ["Dot product", x`$$1\cdot 3+(-2)\cdot(-2)+3\cdot 1 = 10$$`],
        [
          "Lengths",
          x`$$\sqrt{1+4+9} = \sqrt{14}$$
$$\sqrt{9+4+1} = \sqrt{14}$$`,
        ],
        [
          "Angle",
          x`$$\cos\theta = \frac{10}{\sqrt{14}\cdot\sqrt{14}} = \frac{10}{14} = \frac57$$
$$\theta = \cos^{-1}\frac57$$`,
        ],
      ],
      [
        [
          "Dot product: multiply and add",
          x`$$1\cdot 3+(-2)\cdot(-2)+3\cdot 1$$
$$= 3+4+3 = 10$$`,
        ],
        [
          "Length of the first vector",
          x`$$\sqrt{1^2+(-2)^2+3^2} = \sqrt{14}$$`,
        ],
        [
          "Length of the second vector",
          x`$$\sqrt{3^2+(-2)^2+1^2} = \sqrt{14}$$`,
        ],
        [
          "Cosine of the angle",
          x`$$\cos\theta = \frac{10}{\sqrt{14}\cdot\sqrt{14}} = \frac{10}{14} = \frac57$$`,
        ],
        [
          "Angle",
          x`$$\theta = \cos^{-1}\frac57$$
This is about $44.4^\circ$.`,
        ],
      ],
    ),
    answer: x`$\cos^{-1}\left(\frac57\right)$`,
  }),
  question({
    n: 3,
    ask: x`Find the projection of the vector $\hat i-\hat j$ on the vector $\hat i+\hat j$.`,
    topic: "A shadow that disappears",
    story: shadow({
      title: "Shadow of i − j on i + j",
      state: fixed([1, -1, 0], [1, 1, 0]),
      goal: {
        at: 90,
        text: "The real angle is 90°. The sun stands right above the arrow, and the shadow is 0.",
      },
      note: "The projection is the shadow on b. The two vectors make an angle of 90°. Turn a to 90°.",
      kid: 3,
      tests: [["dot product", () => dot([1, -1], [1, 1]), () => 0]],
    }),
    ways: make(
      "Dot product divided by the length",
      "The projection is the shadow of the first vector on the second one.",
      ["shadow", "dotParts"],
      ["dot", [x`|\vec b|`, "length of the vector on which the shadow falls"]],
      [
        ["Dot product", x`$$1\cdot 1+(-1)\cdot 1 = 0$$`],
        ["Projection", x`$$\frac{0}{\sqrt2} = 0$$`],
      ],
      [
        [
          "Name the vectors",
          x`$$\vec a = \hat i-\hat j,\quad\vec b = \hat i+\hat j$$`,
        ],
        ["Dot product", x`$$1\cdot 1+(-1)\cdot 1 = 0$$`],
        ["Length of b", x`$$|\vec b| = \sqrt{1^2+1^2} = \sqrt2$$`],
        [
          "Projection",
          x`$$\frac{0}{\sqrt2} = 0$$
Both vectors make a right angle. So there is no shadow.`,
        ],
      ],
    ),
    answer: "$0$",
  }),
  question({
    n: 4,
    ask: x`Find the projection of the vector $\hat i+3\hat j+7\hat k$ on the vector $7\hat i-\hat j+8\hat k$.`,
    topic: "How long is the shadow?",
    story: shadow({
      title: "Shadow of i + 3j + 7k on 7i − j + 8k",
      state: fixed([1, 3, 7], [7, -1, 8]),
      goal: {
        at: between([1, 3, 7], [7, -1, 8]),
        text: "This is the real angle. The shadow is 60/√114 ≈ 5.62.",
      },
      note: "Turn a to the real angle between both vectors: about 43°. Then read the shadow.",
      kid: 4,
      tests: [
        ["dot product", () => dot([1, 3, 7], [7, -1, 8]), () => 60],
        [
          "projection",
          () =>
            len([1, 3, 7]) *
            Math.cos((between([1, 3, 7], [7, -1, 8]) * Math.PI) / 180),
          () => 60 / Math.sqrt(114),
        ],
      ],
    }),
    ways: make(
      "Dot product divided by the length",
      "The projection is the shadow of the first vector on the second one.",
      ["shadow", "dotParts", "size"],
      ["dot", [x`|\vec b|`, "length of the vector on which the shadow falls"]],
      [
        ["Dot product", x`$$1\cdot 7+3\cdot(-1)+7\cdot 8 = 60$$`],
        ["Length of b", x`$$\sqrt{7^2+(-1)^2+8^2} = \sqrt{114}$$`],
        ["Projection", x`$$\frac{60}{\sqrt{114}}$$`],
      ],
      [
        [
          "Name the vectors",
          x`$$\vec a = \hat i+3\hat j+7\hat k$$
$$\vec b = 7\hat i-\hat j+8\hat k$$`,
        ],
        [
          "Dot product",
          x`$$1\cdot 7+3\cdot(-1)+7\cdot 8$$
$$= 7-3+56 = 60$$`,
        ],
        [
          "Length of b",
          x`$$\sqrt{7^2+(-1)^2+8^2} = \sqrt{114}$$
Take the length of $\vec b$, because the shadow falls on $\vec b$.`,
        ],
        [
          "Projection",
          x`$$\frac{\vec a\cdot\vec b}{|\vec b|} = \frac{60}{\sqrt{114}}$$`,
        ],
      ],
    ),
    answer: x`$\frac{60}{\sqrt{114}}$`,
  }),
  question({
    n: 5,
    ask: x`Show that each of the given three vectors is a unit vector:
$$\frac17(2\hat i+3\hat j+6\hat k)$$
$$\frac17(3\hat i-6\hat j+2\hat k)$$
$$\frac17(6\hat i+2\hat j-3\hat k)$$
Also, show that they are mutually perpendicular to each other.`,
    topic: "Three arrows like the corner of a room",
    story: around({
      title: "Three unit vectors",
      arrows: [
        { v: [2, 3, 6], name: "a", color: TONE.a },
        { v: [3, -6, 2], name: "b", color: TONE.b },
        { v: [6, 2, -3], name: "c", color: TONE.c },
      ],
      marks: [
        [0, 1],
        [1, 2],
        [0, 2],
      ],
      cards: [
        { name: "all three lengths", value: "1", color: TONE.dark, ok: true },
        { name: "a · b", value: "0", ok: true },
        { name: "b · c", value: "0", ok: true },
        { name: "c · a", value: "0", ok: true },
      ],
      caption:
        "Walk around: between any two arrows there is a right angle, like in the corner of a room.",
      tests: [["length", () => len([2 / 7, 3 / 7, 6 / 7]), () => 1]],
    }),
    ways: make(
      "Lengths first, then dot products",
      "Each length must be 1, and each dot product must be 0.",
      ["size", "right"],
      ["dot"],
      [
        [
          "Lengths",
          x`$$\frac17\sqrt{4+9+36} = \frac17\sqrt{49} = 1$$
$$\frac17\sqrt{9+36+4} = 1$$
$$\frac17\sqrt{36+4+9} = 1$$`,
        ],
        [
          "Dot products",
          x`$$\frac{1}{49}(6-18+12) = 0$$
$$\frac{1}{49}(18-12-6) = 0$$
$$\frac{1}{49}(12+6-18) = 0$$`,
        ],
        [
          "Decide",
          "All lengths are $1$, and all three pairs make a right angle.",
        ],
      ],
      [
        [
          "Give them names",
          x`Call the three vectors $\vec a$, $\vec b$ and $\vec c$.`,
        ],
        [
          "Length of a",
          x`$$|\vec a| = \frac17\sqrt{4+9+36} = \frac17\sqrt{49} = 1$$`,
        ],
        [
          "Length of b",
          x`$$|\vec b| = \frac17\sqrt{9+36+4} = \frac17\sqrt{49} = 1$$`,
        ],
        [
          "Length of c",
          x`$$|\vec c| = \frac17\sqrt{36+4+9} = \frac17\sqrt{49} = 1$$`,
        ],
        [
          "Dot product of a and b",
          x`$$\frac{1}{49}(2\cdot 3+3\cdot(-6)+6\cdot 2) = 0$$`,
        ],
        [
          "Dot product of b and c",
          x`$$\frac{1}{49}(3\cdot 6+(-6)\cdot 2+2\cdot(-3)) = 0$$`,
        ],
        [
          "Dot product of c and a",
          x`$$\frac{1}{49}(6\cdot 2+2\cdot 3+(-3)\cdot 6) = 0$$`,
        ],
        [
          "Decide",
          "Each dot product is $0$. So any two of them make a right angle.",
        ],
      ],
    ),
    answer: "All three have the length $1$, and all dot products are $0$",
  }),
  question({
    n: 6,
    ask: x`Find $|\vec a|$ and $|\vec b|$, if $(\vec a+\vec b)\cdot(\vec a-\vec b) = 8$ and $|\vec a| = 8|\vec b|$.`,
    topic: "A big square without a small one",
    story: corner({
      title: "|a|² − |b|² = 8",
      big: (v) => 8 * v,
      small: (v) => v,
      slider: {
        label: "Change |b|. |a| is always 8 times as long",
        min: 0.1,
        max: 0.55,
        initial: 0.22,
        letter: "|b|",
      },
      goal: Math.sqrt(8 / 63),
      names: ["|a|", "|b|"],
      target: 8,
      tests: [
        [
          "answer for b",
          () => Math.sqrt(8 / 63),
          () => (2 * Math.sqrt(2)) / (3 * Math.sqrt(7)),
        ],
        [
          "answer for a",
          () => 8 * Math.sqrt(8 / 63),
          () => (16 * Math.sqrt(2)) / (3 * Math.sqrt(7)),
        ],
      ],
      kid: 2,
      caption:
        "The blue area is |a|² − |b|². Change |b| until the blue area is exactly 8.",
    }),
    ways: make(
      "Like (a + b)(a − b) = a² − b²",
      "Multiply the brackets. The mixed parts cancel.",
      ["self"],
      [[x`|\vec a|,\ |\vec b|`, "lengths of both vectors"]],
      [
        ["Multiply the brackets", x`$$|\vec a|^2-|\vec b|^2 = 8$$`],
        [
          "Put in the second fact",
          x`$$64|\vec b|^2-|\vec b|^2 = 8$$
$$63|\vec b|^2 = 8$$`,
        ],
        [
          "Take the roots",
          x`$$|\vec b| = \sqrt{\frac{8}{63}} = \frac{2\sqrt2}{3\sqrt7}$$
$$|\vec a| = 8|\vec b| = \frac{16\sqrt2}{3\sqrt7}$$`,
        ],
      ],
      [
        [
          "Multiply the brackets",
          x`$$\vec a\cdot\vec a-\vec a\cdot\vec b+\vec b\cdot\vec a-\vec b\cdot\vec b$$
The two parts in the middle cancel, because $\vec a\cdot\vec b = \vec b\cdot\vec a$.`,
        ],
        ["What is left", x`$$|\vec a|^2-|\vec b|^2 = 8$$`],
        [
          "Use the second fact",
          x`$|\vec a| = 8|\vec b|$, so $|\vec a|^2 = 64|\vec b|^2$.
$$64|\vec b|^2-|\vec b|^2 = 8$$`,
        ],
        [
          "Solve for b",
          x`$$63|\vec b|^2 = 8$$
$$|\vec b| = \sqrt{\frac{8}{63}} = \frac{2\sqrt2}{3\sqrt7}$$`,
        ],
        ["Find a", x`$$|\vec a| = 8|\vec b| = \frac{16\sqrt2}{3\sqrt7}$$`],
      ],
    ),
    answer: x`$|\vec a| = \frac{16\sqrt2}{3\sqrt7}$ and $|\vec b| = \frac{2\sqrt2}{3\sqrt7}$`,
  }),
  question({
    n: 7,
    ask: x`Evaluate the product $(3\vec a-5\vec b)\cdot(2\vec a+7\vec b)$.`,
    topic: "Four small products",
    story: table({
      title: "(3a − 5b) · (2a + 7b)",
      rows: ["3a", "−5b"],
      cols: ["2a", "7b"],
      cells: [
        [
          { text: "6 a·a", tone: "#60A5FA" },
          { text: "21 a·b", tone: "#C084FC" },
        ],
        [
          { text: "−10 b·a", tone: "#C084FC" },
          { text: "−35 b·b", tone: "#FB923C" },
        ],
      ],
      sums: [
        { name: "blue", value: "6|a|²", color: TONE.a },
        { name: "purple: 21 − 10", value: "11 a·b", color: TONE.c },
        { name: "orange", value: "−35|b|²", color: TONE.b },
      ],
      caption:
        "Multiply each row with each column. The two purple fields belong together, because a · b = b · a.",
    }),
    ways: make(
      "Multiply like two brackets",
      "Each part of the first bracket times each part of the second one.",
      [
        "self",
        [
          x`\vec a\cdot\vec b = \vec b\cdot\vec a`,
          "The order is not important in a dot product.",
        ],
      ],
      ["dot"],
      [
        [
          "Four products",
          x`$$6\,\vec a\cdot\vec a+21\,\vec a\cdot\vec b$$
$$-10\,\vec b\cdot\vec a-35\,\vec b\cdot\vec b$$`,
        ],
        ["Put together", x`$$6|\vec a|^2+11\,\vec a\cdot\vec b-35|\vec b|^2$$`],
      ],
      [
        [
          "First part times both",
          x`$$3\vec a\cdot 2\vec a = 6\,\vec a\cdot\vec a$$
$$3\vec a\cdot 7\vec b = 21\,\vec a\cdot\vec b$$`,
        ],
        [
          "Second part times both",
          x`$$-5\vec b\cdot 2\vec a = -10\,\vec b\cdot\vec a$$
$$-5\vec b\cdot 7\vec b = -35\,\vec b\cdot\vec b$$`,
        ],
        [
          "Same products",
          x`$\vec b\cdot\vec a = \vec a\cdot\vec b$. So $21-10 = 11$.`,
        ],
        [
          "Squares of the lengths",
          x`$\vec a\cdot\vec a = |\vec a|^2$ and $\vec b\cdot\vec b = |\vec b|^2$.
$$6|\vec a|^2+11\,\vec a\cdot\vec b-35|\vec b|^2$$`,
        ],
      ],
    ),
    answer: x`$6|\vec a|^2+11\,\vec a\cdot\vec b-35|\vec b|^2$`,
  }),
  question({
    n: 8,
    ask: x`Find the magnitude of two vectors $\vec a$ and $\vec b$, having the same magnitude and such that the angle between them is $60^\circ$ and their scalar product is $\frac12$.`,
    topic: "Both arrows grow together",
    story: shadow({
      title: "Same length, angle 60°, product ½",
      slider: {
        label: "Change both lengths",
        min: 0.2,
        max: 1.8,
        initial: 0.5,
        show: (v) => `length ${show(v)}`,
      },
      state: (v) => ({ a: v, b: v, angle: 60 }),
      goal: { at: 1, text: "Now a · b = ½. Both arrows have the length 1." },
      note: "Both arrows have the same length. Change it until a · b is 0.5.",
      cards: (v, _now, ok) => [
        { name: "both lengths", value: show(v), color: TONE.a, ok },
        { name: "angle", value: "60°", color: TONE.c },
        { name: "a · b", value: show((v * v) / 2), color: TONE.dark, ok },
      ],
      kid: 0,
      tests: [["product", () => 1 * 1 * Math.cos(Math.PI / 3), () => 0.5]],
    }),
    ways: make(
      "One letter for both lengths",
      "Both lengths are equal. So write the same letter for them.",
      ["dot"],
      [["m", "length of both vectors"], "th"],
      [
        ["Put in the formula", x`$$m\cdot m\cdot\cos 60^\circ = \frac12$$`],
        [
          "Solve",
          x`$$m^2\cdot\frac12 = \frac12$$
$$m^2 = 1,\quad m = 1$$`,
        ],
      ],
      [
        ["One letter", x`$$|\vec a| = |\vec b| = m$$`],
        ["Put in the formula", x`$$m\cdot m\cdot\cos 60^\circ = \frac12$$`],
        [
          "Cosine of 60°",
          x`$$\cos 60^\circ = \frac12$$
$$m^2\cdot\frac12 = \frac12$$`,
        ],
        [
          "Solve",
          x`$$m^2 = 1$$
A length is never negative. So $m = 1$.`,
        ],
      ],
    ),
    answer: x`$|\vec a| = |\vec b| = 1$`,
  }),
  question({
    n: 9,
    ask: x`Find $|\vec x|$, if for a unit vector $\vec a$, $(\vec x-\vec a)\cdot(\vec x+\vec a) = 12$.`,
    topic: "A square without a corner of size 1",
    story: corner({
      title: "|x|² − 1 = 12",
      big: (v) => v,
      small: () => 1,
      slider: {
        label: "Change |x|",
        min: 1.2,
        max: 5,
        initial: 2.4,
        letter: "|x|",
      },
      goal: Math.sqrt(13),
      names: ["|x|", "|a|"],
      target: 12,
      tests: [["square", () => Math.sqrt(13) ** 2, () => 13]],
      kid: 3,
      caption:
        "The blue area is |x|² − |a|², and |a| = 1. Change |x| until the blue area is 12.",
    }),
    ways: make(
      "Like (x − a)(x + a) = x² − a²",
      "Multiply the brackets. The mixed parts cancel.",
      ["self"],
      [[x`|\vec a| = 1`, "a is a unit vector"]],
      [
        ["Multiply the brackets", x`$$|\vec x|^2-|\vec a|^2 = 12$$`],
        [
          "Solve",
          x`$$|\vec x|^2 = 12+1 = 13$$
$$|\vec x| = \sqrt{13}$$`,
        ],
      ],
      [
        [
          "Multiply the brackets",
          x`$$\vec x\cdot\vec x+\vec x\cdot\vec a-\vec a\cdot\vec x-\vec a\cdot\vec a$$
The two parts in the middle cancel.`,
        ],
        ["What is left", x`$$|\vec x|^2-|\vec a|^2 = 12$$`],
        [
          "Unit vector",
          x`$|\vec a| = 1$, so
$$|\vec x|^2-1 = 12$$`,
        ],
        [
          "Solve",
          x`$$|\vec x|^2 = 13$$
$$|\vec x| = \sqrt{13}$$`,
        ],
      ],
    ),
    answer: x`$|\vec x| = \sqrt{13}$`,
  }),
  question({
    n: 10,
    ask: x`If $\vec a = 2\hat i+2\hat j+3\hat k$, $\vec b = -\hat i+2\hat j+\hat k$ and $\vec c = 3\hat i+\hat j$ are such that $\vec a+\lambda\vec b$ is perpendicular to $\vec c$, then find the value of $\lambda$.`,
    topic: "Change λ until the shadow is 0",
    story: shadow({
      title: "When is a + λb perpendicular to c?",
      slider: {
        label: "Change λ",
        min: 0,
        max: 12,
        initial: 3,
        show: (v) => `λ = ${show(v)}`,
      },
      state: (v) => {
        const s = add(A10, times(B10, v));
        return { a: 3.4, b: len(C10), angle: between(s, C10) };
      },
      names: ["a + λb", "c"],
      goal: {
        at: 8,
        text: "λ = 8: the shadow is 0, and the angle is 90°. Now both are perpendicular.",
      },
      free: true,
      note: "Change λ until the shadow of a + λb on c disappears. The picture shows only its direction.",
      cards: (v, now, ok) => [
        { name: "λ", value: show(v), color: TONE.sum, ok },
        { name: "angle", value: deg(now.angle), color: TONE.c, ok },
        { name: "dot product 8 − λ", value: show(8 - v), color: TONE.dark, ok },
      ],
      kid: 1,
      tests: [
        ["dot product", (v) => dot(add(A10, times(B10, v)), C10), (v) => 8 - v],
      ],
    }),
    ways: make(
      "Dot product must be 0",
      "Perpendicular means: the dot product is 0.",
      ["right", "dotParts"],
      ["la", "ijk"],
      [
        [
          "The new vector",
          x`$$\vec a+\lambda\vec b = (2-\lambda)\hat i+(2+2\lambda)\hat j+(3+\lambda)\hat k$$`,
        ],
        ["Dot product with c", x`$$3(2-\lambda)+1(2+2\lambda)+0 = 0$$`],
        ["Solve", x`$$8-\lambda = 0,\quad\lambda = 8$$`],
      ],
      [
        [
          "Add part by part",
          x`$$\vec a+\lambda\vec b = (2-\lambda)\hat i+(2+2\lambda)\hat j+(3+\lambda)\hat k$$`,
        ],
        [
          "Dot product with c",
          x`$\vec c = 3\hat i+\hat j$ has no part with $\hat k$.
$$3(2-\lambda)+1(2+2\lambda)+0(3+\lambda) = 0$$`,
        ],
        [
          "Open the brackets",
          x`$$6-3\lambda+2+2\lambda = 0$$
$$8-\lambda = 0$$`,
        ],
        ["Solve", x`$$\lambda = 8$$`],
        [
          "Test",
          x`$\lambda = 8$ gives $-6\hat i+18\hat j+11\hat k$.
$$3\cdot(-6)+1\cdot 18 = 0$$`,
        ],
      ],
    ),
    answer: x`$\lambda = 8$`,
  }),
  question({
    n: 11,
    ask: x`Show that $|\vec a|\vec b+|\vec b|\vec a$ is perpendicular to $|\vec a|\vec b-|\vec b|\vec a$, for any two nonzero vectors $\vec a$ and $\vec b$.`,
    topic: "The diagonals of a rhombus",
    story: rhombus("p = |a| b and q = |b| a"),
    ways: make(
      "Dot product must be 0",
      "Give the two parts short names. Then it is (p + q)(p − q).",
      ["right", "self"],
      [
        [x`\vec p = |\vec a|\vec b`, "first part"],
        [x`\vec q = |\vec b|\vec a`, "second part"],
      ],
      [
        [
          "Multiply the brackets",
          x`$$(\vec p+\vec q)\cdot(\vec p-\vec q) = |\vec p|^2-|\vec q|^2$$`,
        ],
        [
          "Put in",
          x`$$|\vec a|^2|\vec b|^2-|\vec b|^2|\vec a|^2 = 0$$
The dot product is $0$, so they are perpendicular.`,
        ],
      ],
      [
        [
          "Short names",
          x`$$\vec p = |\vec a|\vec b,\quad\vec q = |\vec b|\vec a$$
We must show that $\vec p+\vec q$ and $\vec p-\vec q$ are perpendicular.`,
        ],
        [
          "Multiply the brackets",
          x`The mixed parts cancel:
$$(\vec p+\vec q)\cdot(\vec p-\vec q) = |\vec p|^2-|\vec q|^2$$`,
        ],
        [
          "Length of p",
          x`$|\vec a|$ is only a number in front of $\vec b$:
$$|\vec p| = |\vec a||\vec b|$$`,
        ],
        [
          "Length of q",
          x`$$|\vec q| = |\vec b||\vec a|$$
Both lengths are the same.`,
        ],
        [
          "Result",
          x`$$|\vec p|^2-|\vec q|^2 = 0$$
The dot product is $0$. So there is a right angle.`,
        ],
        [
          "Look at the picture",
          "Two sides with the same length make a rhombus. Its diagonals always cross at a right angle.",
        ],
      ],
    ),
    answer: "The dot product is $0$, so they are perpendicular",
  }),
  question({
    n: 12,
    ask: x`If $\vec a\cdot\vec a = 0$ and $\vec a\cdot\vec b = 0$, then what can be concluded about the vector $\vec b$?`,
    topic: "An arrow without a length",
    story: shadow({
      title: "a has the length 0",
      slider: {
        label: "Change the length of b",
        min: 0.2,
        max: 4,
        initial: 2.4,
        show: (v) => `length ${show(v)}`,
      },
      state: (v) => ({ a: 0, b: v, angle: 90 }),
      cards: (v) => [
        { name: "length of a", value: "0", color: TONE.a },
        { name: "length of b", value: show(v), color: TONE.b },
        { name: "a · b", value: "0", ok: true },
      ],
      note: "a is only a point. It has no shadow. So a · b is 0 for every vector b.",
      kid: 2,
    }),
    ways: make(
      "First look at a",
      "A vector with length 0 is the zero vector.",
      ["self"],
      [[x`\vec 0`, "zero vector: length 0"]],
      [
        ["What is a?", x`$|\vec a|^2 = 0$, so $\vec a = \vec 0$.`],
        [
          "What is b?",
          x`$\vec 0\cdot\vec b = 0$ is true for every $\vec b$. So $\vec b$ can be **any** vector.`,
        ],
      ],
      [
        ["Use the first fact", x`$$\vec a\cdot\vec a = |\vec a|^2 = 0$$`],
        [
          "Length 0",
          x`So $|\vec a| = 0$, and $\vec a$ is the zero vector $\vec 0$.`,
        ],
        [
          "Use the second fact",
          x`$$\vec 0\cdot\vec b = 0$$
This is true for each vector $\vec b$.`,
        ],
        [
          "Decide",
          x`The second fact tells nothing about $\vec b$. So $\vec b$ can be **any** vector.`,
        ],
      ],
    ),
    answer: x`$\vec a = \vec 0$, so $\vec b$ can be any vector`,
  }),
  question({
    n: 13,
    ask: x`If $\vec a,\ \vec b,\ \vec c$ are unit vectors such that $\vec a+\vec b+\vec c = \vec 0$, find the value of $\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a$.`,
    topic: "Three children pull at one ring",
    story: tug("Three equal ropes"),
    ways: make(
      "Square the sum",
      "The sum is 0. So the sum times itself is 0, too.",
      [
        "self",
        [
          x`|\vec a+\vec b+\vec c|^2 = |\vec a|^2+|\vec b|^2+|\vec c|^2+2(\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a)`,
          "Square of a sum with three parts.",
        ],
      ],
      [["S", "short name for the sum of the three products"]],
      [
        ["Square the sum", x`$$|\vec a|^2+|\vec b|^2+|\vec c|^2+2S = 0$$`],
        [
          "Put in the lengths",
          x`$$1+1+1+2S = 0$$
$$S = -\frac32$$`,
        ],
      ],
      [
        [
          "Short name",
          x`$$S = \vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a$$`,
        ],
        [
          "Multiply the sum with itself",
          x`$$(\vec a+\vec b+\vec c)\cdot(\vec a+\vec b+\vec c) = 0$$`,
        ],
        [
          "Open the brackets",
          x`Three squares, and each mixed product two times:
$$|\vec a|^2+|\vec b|^2+|\vec c|^2+2S = 0$$`,
        ],
        [
          "Unit vectors",
          x`$$1+1+1+2S = 0$$
$$2S = -3$$`,
        ],
        ["Result", x`$$S = -\frac32$$`],
      ],
    ),
    answer: x`$-\frac32$`,
  }),
  question({
    n: 14,
    ask: x`If either vector $\vec a = \vec 0$ or $\vec b = \vec 0$, then $\vec a\cdot\vec b = 0$. But the converse need not be true. Justify your answer with an example.`,
    topic: "Product 0, but no vector is 0",
    story: shadow({
      title: "Two arrows that are not 0",
      state: (v) => ({ a: 2, b: 3, angle: v }),
      goal: {
        at: 90,
        text: "a · b = 0, but both arrows are still there. So the converse is not true.",
      },
      note: "Both arrows have a length. Turn a until a · b is 0.",
      kid: 3,
      tests: [["example", () => dot([1, 1, 1], [1, 1, -2]), () => 0]],
    }),
    ways: make(
      "Take two perpendicular vectors",
      "The dot product is also 0, if there is a right angle.",
      ["right", "dotParts"],
      ["ijk"],
      [
        [
          "Example",
          x`$$\vec a = \hat i+\hat j+\hat k$$
$$\vec b = \hat i+\hat j-2\hat k$$`,
        ],
        [
          "Dot product",
          x`$$1\cdot 1+1\cdot 1+1\cdot(-2) = 0$$
But $\vec a\ne\vec 0$ and $\vec b\ne\vec 0$.`,
        ],
      ],
      [
        [
          "What does the converse say?",
          x`“If $\vec a\cdot\vec b = 0$, then $\vec a = \vec 0$ or $\vec b = \vec 0$.” We look for an example against it.`,
        ],
        [
          "Idea",
          "The dot product is also $0$, if both vectors make a right angle.",
        ],
        [
          "Take an example",
          x`$$\vec a = \hat i+\hat j+\hat k$$
$$\vec b = \hat i+\hat j-2\hat k$$`,
        ],
        ["Dot product", x`$$1\cdot 1+1\cdot 1+1\cdot(-2) = 0$$`],
        [
          "Lengths",
          x`$$|\vec a| = \sqrt3,\quad|\vec b| = \sqrt6$$
Both are not $0$. So the converse is not true.`,
        ],
      ],
    ),
    answer: x`Example: $\vec a = \hat i+\hat j+\hat k$, $\vec b = \hat i+\hat j-2\hat k$: $\vec a\cdot\vec b = 0$, but both are not $\vec 0$`,
  }),
  question({
    n: 15,
    ask: x`If the vertices $A,\ B,\ C$ of a triangle $ABC$ are $(1, 2, 3)$, $(-1, 0, 0)$, $(0, 1, 2)$, respectively, then find $\angle ABC$. [$\angle ABC$ is the angle between the vectors $\overrightarrow{BA}$ and $\overrightarrow{BC}$].`,
    topic: "Stand at B and look to A and C",
    story: shadow({
      title: "Angle at B between BA and BC",
      state: fixed([2, 2, 3], [1, 1, 2]),
      names: ["BA", "BC"],
      goal: {
        at: between([2, 2, 3], [1, 1, 2]),
        text: "Now BA · BC = 10. This is the real angle at B: about 8°.",
      },
      slider: {
        label: "Turn BA",
        min: 0,
        max: 60,
        initial: 40,
        show: deg,
      },
      note: "Turn BA until the dot product is 10.",
      kid: 4,
      tests: [
        ["dot product", () => dot([2, 2, 3], [1, 1, 2]), () => 10],
        [
          "lengths",
          () => len([2, 2, 3]) * len([1, 1, 2]),
          () => Math.sqrt(102),
        ],
      ],
    }),
    ways: make(
      "Two vectors that start at B",
      "Both sides must start at the corner B.",
      ["join", "dotParts", "angle"],
      [
        "th",
        [
          x`\overrightarrow{BA},\ \overrightarrow{BC}`,
          "from B to A, and from B to C",
        ],
      ],
      [
        [
          "Vectors from B",
          x`$$\overrightarrow{BA} = 2\hat i+2\hat j+3\hat k$$
$$\overrightarrow{BC} = \hat i+\hat j+2\hat k$$`,
        ],
        [
          "Dot product and lengths",
          x`$$2\cdot 1+2\cdot 1+3\cdot 2 = 10$$
$$\sqrt{17}\cdot\sqrt6 = \sqrt{102}$$`,
        ],
        ["Angle", x`$$\cos\theta = \frac{10}{\sqrt{102}}$$`],
      ],
      [
        [
          "From B to A",
          x`$$\overrightarrow{BA} = (1+1)\hat i+(2-0)\hat j+(3-0)\hat k$$
$$= 2\hat i+2\hat j+3\hat k$$`,
        ],
        [
          "From B to C",
          x`$$\overrightarrow{BC} = (0+1)\hat i+(1-0)\hat j+(2-0)\hat k$$
$$= \hat i+\hat j+2\hat k$$`,
        ],
        ["Dot product", x`$$2\cdot 1+2\cdot 1+3\cdot 2 = 10$$`],
        [
          "Lengths",
          x`$$|\overrightarrow{BA}| = \sqrt{4+4+9} = \sqrt{17}$$
$$|\overrightarrow{BC}| = \sqrt{1+1+4} = \sqrt6$$`,
        ],
        [
          "Angle",
          x`$$\cos\theta = \frac{10}{\sqrt{17}\cdot\sqrt6} = \frac{10}{\sqrt{102}}$$
$$\theta = \cos^{-1}\frac{10}{\sqrt{102}}$$`,
        ],
      ],
    ),
    answer: x`$\angle ABC = \cos^{-1}\left(\frac{10}{\sqrt{102}}\right)$`,
  }),
  question({
    n: 16,
    ask: "Show that the points $A(1, 2, 7)$, $B(2, 6, 3)$ and $C(3, 10, -1)$ are collinear.",
    topic: "Is B exactly on the rope?",
    story: rope({
      title: "Rope from A to C",
      P: "(1, 2, 7)",
      Q: "(3, 10, −1)",
      names: ["A", "C", "B"],
      first: 0.2,
      goals: [{ at: 0.5, text: "1 : 1", place: "(2, 6, 3)" }],
      spot: (t) => place([1 + 2 * t, 2 + 8 * t, 7 - 8 * t]),
      ratio: (t) => (t > 0.985 ? "all : 0" : `${show(t / (1 - t))} : 1`),
      note: "Move the ring on the rope. Does it reach the place (2, 6, 3)?",
      kid: 0,
      tests: [
        ["AB + BC = AC", () => len([1, 4, -4]) * 2, () => len([2, 8, -8])],
      ],
    }),
    ways: [
      make(
        "Compare the vectors",
        "If AB and BC are multiples, all three points lie on one line.",
        ["join", "collinear"],
        [
          [
            x`\overrightarrow{AB},\ \overrightarrow{BC}`,
            "from A to B, and from B to C",
          ],
        ],
        [
          [
            "Two vectors",
            x`$$\overrightarrow{AB} = \hat i+4\hat j-4\hat k$$
$$\overrightarrow{BC} = \hat i+4\hat j-4\hat k$$`,
          ],
          [
            "Decide",
            "Both are equal, and both contain the point $B$. So $A$, $B$, $C$ lie on one line.",
          ],
        ],
        [
          [
            "From A to B",
            x`$$\overrightarrow{AB} = (2-1)\hat i+(6-2)\hat j+(3-7)\hat k$$
$$= \hat i+4\hat j-4\hat k$$`,
          ],
          [
            "From B to C",
            x`$$\overrightarrow{BC} = (3-2)\hat i+(10-6)\hat j+(-1-3)\hat k$$
$$= \hat i+4\hat j-4\hat k$$`,
          ],
          ["Compare", x`$$\overrightarrow{AB} = \overrightarrow{BC}$$`],
          [
            "Decide",
            "Both vectors have the same direction, and they share the point $B$. So all three points lie on one line. $B$ is in the middle.",
          ],
        ],
      ),
      make(
        "Compare the lengths",
        "On a straight line the two short ways give the long way.",
        ["join", "size"],
        ["a"],
        [
          [
            "Three lengths",
            x`$$|\overrightarrow{AB}| = \sqrt{1+16+16} = \sqrt{33}$$
$$|\overrightarrow{BC}| = \sqrt{1+16+16} = \sqrt{33}$$
$$|\overrightarrow{AC}| = \sqrt{4+64+64} = 2\sqrt{33}$$`,
          ],
          [
            "Compare",
            x`$$|\overrightarrow{AB}|+|\overrightarrow{BC}| = |\overrightarrow{AC}|$$
So the points are collinear.`,
          ],
        ],
        [
          [
            "Length of AB",
            x`$$|\overrightarrow{AB}| = \sqrt{1+16+16} = \sqrt{33}$$`,
          ],
          [
            "Length of BC",
            x`$$|\overrightarrow{BC}| = \sqrt{1+16+16} = \sqrt{33}$$`,
          ],
          [
            "Length of AC",
            x`$$\overrightarrow{AC} = 2\hat i+8\hat j-8\hat k$$
$$|\overrightarrow{AC}| = \sqrt{4+64+64} = \sqrt{132} = 2\sqrt{33}$$`,
          ],
          [
            "Compare",
            x`$$\sqrt{33}+\sqrt{33} = 2\sqrt{33}$$
There is no detour over $B$. So the points are collinear.`,
          ],
        ],
      ),
    ],
    answer: x`$\overrightarrow{AB} = \overrightarrow{BC} = \hat i+4\hat j-4\hat k$, so $A$, $B$, $C$ are collinear`,
  }),
  question({
    n: 17,
    ask: x`Show that the vectors $2\hat i-\hat j+\hat k$, $\hat i-3\hat j-5\hat k$ and $3\hat i-4\hat j-4\hat k$ form the vertices of a right angled triangle.`,
    topic: "Find the right angle at C",
    story: squares({
      title: "Squares over the three sides",
      corner: ["C", "B", "A"],
      sides: [6, 35],
      long: 41,
      kid: 0,
    }),
    ways: make(
      "Find a dot product that is 0",
      "The vectors are the corners. First find the sides.",
      ["join", "right"],
      [["A,\\ B,\\ C", "the three corners, in this order"], "dot"],
      [
        [
          "Sides",
          x`$$\overrightarrow{AB} = -\hat i-2\hat j-6\hat k$$
$$\overrightarrow{BC} = 2\hat i-\hat j+\hat k$$
$$\overrightarrow{CA} = -\hat i+3\hat j+5\hat k$$`,
        ],
        [
          "Dot product",
          x`$$2\cdot(-1)+(-1)\cdot 3+1\cdot 5 = 0$$
$BC$ and $CA$ make a right angle at $C$.`,
        ],
      ],
      [
        [
          "Name the corners",
          x`$A$: $2\hat i-\hat j+\hat k$, $B$: $\hat i-3\hat j-5\hat k$, $C$: $3\hat i-4\hat j-4\hat k$`,
        ],
        ["From A to B", x`$$\overrightarrow{AB} = -\hat i-2\hat j-6\hat k$$`],
        ["From B to C", x`$$\overrightarrow{BC} = 2\hat i-\hat j+\hat k$$`],
        ["From C to A", x`$$\overrightarrow{CA} = -\hat i+3\hat j+5\hat k$$`],
        [
          "Which pair is perpendicular?",
          x`The two short sides are $BC$ and $CA$.
$$\overrightarrow{BC}\cdot\overrightarrow{CA} = 2\cdot(-1)+(-1)\cdot 3+1\cdot 5 = 0$$`,
        ],
        [
          "Check with Pythagoras",
          x`$$6+35 = 41$$
So the triangle has a right angle at $C$.`,
        ],
      ],
    ),
    answer: x`$\overrightarrow{BC}\cdot\overrightarrow{CA} = 0$: right angle at $C$`,
  }),
  question({
    n: 18,
    ask: x`If $\vec a$ is a nonzero vector of magnitude '$a$' and $\lambda$ a nonzero scalar, then $\lambda\vec a$ is unit vector if`,
    options: [
      x`(A) $\lambda = 1$`,
      x`(B) $\lambda = -1$`,
      x`(C) $a = |\lambda|$`,
      x`(D) $a = \dfrac{1}{|\lambda|}$`,
    ],
    topic: "Shrink the arrow to the length 1",
    story: multiples({
      title: "Example: a has the length 2.5",
      v: [2, 1.5],
      min: -0.8,
      max: 1.2,
      first: 0.8,
      goal: [0.4, -0.4],
      view: { x: [-2.4, 3.2], y: [-1.7, 2.3], numbers: 1 },
      kid: 1,
      cards: (k, tip, ok) => [
        { name: "λ", value: show(k), color: TONE.sum, ok },
        { name: "length of a", value: "2.5", color: TONE.a },
        { name: "length of λa", value: show(len(tip)), color: TONE.sum, ok },
      ],
      caption: (k) =>
        Math.abs(Math.abs(k) - 0.4) < 0.025
          ? "Now λa has the length 1: |λ| = 0.4 = 1/2.5. So a = 1/|λ|."
          : "Change λ until the red arrow has the length 1.",
      tests: [["length", () => 0.4 * len([2, 1.5]), () => 1]],
    }),
    ways: make(
      "Length of a multiple",
      "The length of λa is |λ| times the length of a.",
      [
        [
          x`|\lambda\vec a| = |\lambda||\vec a|`,
          "The length is multiplied with |λ|. A length is never negative.",
        ],
      ],
      [["a", "length of the vector"], "la"],
      [
        ["Length must be 1", x`$$|\lambda|\cdot a = 1$$`],
        [
          "Solve for a",
          x`$$a = \frac{1}{|\lambda|}$$
Answer **(D)**.`,
        ],
      ],
      [
        ["Unit vector", "A unit vector has the length $1$."],
        [
          "Length of λa",
          x`$$|\lambda\vec a| = |\lambda||\vec a| = |\lambda|\cdot a$$`,
        ],
        ["It must be 1", x`$$|\lambda|\cdot a = 1$$`],
        [
          "Solve for a",
          x`$$a = \frac{1}{|\lambda|}$$
Answer **(D)**.`,
        ],
      ],
    ),
    answer: x`(D) $a = \frac{1}{|\lambda|}$`,
  }),
];
