import type { Question } from "../shared/exercises";
import { TONE } from "../shared/board";
import { both, elbow, wheel } from "./2d-frames/extra";
import { deg, land, rope, shadow, spinner, trail } from "./2d-frames/plane";
import { around, chain, flight, stretch } from "./2d-frames/space";
import {
  between,
  cross,
  dot,
  len,
  place,
  show,
  times,
  type V3,
} from "./2d-frames/tools";
import { make, question } from "./ways";

const x = String.raw;
const D: V3 = [160 / 3, -5 / 3, -70 / 3];
const S13 = (k: number): V3 => [2 + k, 6, -2];

export const questionsMisc10: Question[] = [
  question({
    n: 1,
    ask: "Write down a unit vector in XY-plane, making an angle of $30^\\circ$ with the positive direction of x-axis.",
    topic: "A point on the circle with radius 1",
    story: spinner({
      title: "Unit vectors in the plane",
      r: 1,
      moving: "r",
      slider: {
        label: "Turn the arrow",
        min: 0,
        max: 90,
        initial: 62,
        show: deg,
      },
      goal: {
        at: [30],
        text: "30°: the flat part is √3/2, and the high part is 1/2.",
      },
      view: { x: [-0.36, 1.45], y: [-0.22, 1.24], step: 0.5 },
      items: (v, tip) => [
        {
          kind: "angle",
          at: [0, 0],
          from: 0,
          to: v,
          name: deg(v),
          color: TONE.c,
          r: 46,
        },
        {
          kind: "arrow",
          from: [0, 0],
          to: [tip[0], 0],
          color: TONE.i,
          thick: 8,
          plain: true,
          quiet: 0.85,
          tag: ["cos", "down", 0.7, 26],
        },
        {
          kind: "arrow",
          from: [tip[0], 0],
          to: tip,
          color: TONE.j,
          thick: 8,
          plain: true,
          quiet: 0.85,
          tag: ["sin", "right", 0.5, 24],
        },
      ],
      cards: (_v, tip, ok) => [
        {
          name: "x-part (cosine)",
          value: ok ? "√3/2" : show(tip[0]),
          color: TONE.i,
          ok,
        },
        {
          name: "y-part (sine)",
          value: ok ? "1/2" : show(tip[1]),
          color: TONE.j,
          ok,
        },
        { name: "length", value: "1", color: TONE.dark },
      ],
      caption: "All unit vectors end on this circle. Turn the arrow to 30°.",
      kid: 1,
      tests: [["length", (v) => Math.hypot(Math.cos(v), Math.sin(v)), () => 1]],
    }),
    ways: make(
      "Cosine and sine are the parts",
      "In a circle with radius 1 the parts are cos and sin.",
      [
        [
          x`\vec r = \cos\theta\,\hat i+\sin\theta\,\hat j`,
          "Unit vector with the angle theta.",
        ],
      ],
      ["ijk", ["\\theta", "angle with the x-axis (say: theta)"]],
      [
        [
          "Put in 30°",
          x`$$\vec r = \cos 30^\circ\,\hat i+\sin 30^\circ\,\hat j$$`,
        ],
        ["Result", x`$$\vec r = \frac{\sqrt3}{2}\hat i+\frac12\hat j$$`],
      ],
      [
        [
          "Draw the arrow",
          "It starts at the origin and has the length $1$. Its tip lies on a circle with radius $1$.",
        ],
        ["Flat part", x`$$\cos 30^\circ = \frac{\sqrt3}{2}$$`],
        ["High part", x`$$\sin 30^\circ = \frac12$$`],
        [
          "Write the vector",
          x`$$\vec r = \frac{\sqrt3}{2}\hat i+\frac12\hat j$$`,
        ],
      ],
    ),
    answer: x`$\frac{\sqrt3}{2}\hat i+\frac12\hat j$`,
  }),
  question({
    n: 2,
    ask: "Find the scalar components and magnitude of the vector joining the points $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$.",
    topic: "End minus start, with letters",
    story: flight({
      title: "Example: from P(1, 1, 1) to Q(4, 3, 7)",
      v: [3, 2, 6],
      name: "PQ",
      length: "7",
      kid: 2,
      note: "Example: the steps are 4 − 1, 3 − 1 and 7 − 1. The straight way is √(9 + 4 + 36) = 7.",
    }),
    ways: make(
      "End minus start",
      "Subtract the coordinates of P from the coordinates of Q.",
      ["join", "size"],
      [
        ["x_1,\\ y_1,\\ z_1", "coordinates of the start P"],
        ["x_2,\\ y_2,\\ z_2", "coordinates of the end Q"],
      ],
      [
        ["Components", "$$x_2-x_1,\\quad y_2-y_1,\\quad z_2-z_1$$"],
        ["Magnitude", x`$$\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$$`],
      ],
      [
        [
          "Which one is the start?",
          "The vector goes from $P$ to $Q$. So $P$ is the start and $Q$ is the end.",
        ],
        [
          "Vector",
          x`$$\overrightarrow{PQ} = (x_2-x_1)\hat i+(y_2-y_1)\hat j+(z_2-z_1)\hat k$$`,
        ],
        [
          "Scalar components",
          "Only the numbers in front:\n$$x_2-x_1,\\quad y_2-y_1,\\quad z_2-z_1$$",
        ],
        [
          "Magnitude",
          x`Square, add, and take the root:
$$\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$$`,
        ],
      ],
    ),
    answer: x`Components $p = x_2-x_1$, $q = y_2-y_1$, $r = z_2-z_1$; magnitude $\sqrt{p^2+q^2+r^2}$`,
  }),
  question({
    n: 3,
    ask: "A girl walks $4$ km towards west, then she walks $3$ km in a direction $30^\\circ$ east of north and stops. Determine the girl's displacement from her initial point of departure.",
    topic: "A walk with two parts",
    story: trail({
      title: "The girl's walk",
      legs: [
        { v: [-4, 0], name: "4 km west", color: TONE.a },
        { v: [1.5, 1.5 * Math.sqrt(3)], name: "3 km", color: TONE.b },
      ],
      total: "displacement",
      view: { x: [-5.8, 1.4], y: [-1.2, 4.6] },
      angle: [
        {
          kind: "arrow",
          from: [-4, 0],
          to: [-4, 3.2],
          color: "#64748B",
          thick: 2.4,
          dash: true,
          tag: ["north", "left", 0.9, 18],
        },
        {
          kind: "angle",
          at: [-4, 0],
          from: 60,
          to: 90,
          name: "30°",
          color: TONE.c,
          r: 60,
        },
      ],
      points: [{ at: [0, 0], name: "start", side: "down" }],
      cards: (t, at) => [
        {
          name: "to the east (x)",
          value: t > 2.95 ? "−5/2" : show(at[0]),
          color: TONE.i,
          ok: t > 2.95,
        },
        {
          name: "to the north (y)",
          value: t > 2.95 ? "3√3/2" : show(at[1]),
          color: TONE.j,
          ok: t > 2.95,
        },
      ],
      caption: (t) =>
        t < 1
          ? "First 4 km to the west. West is minus on the x-axis."
          : t < 2
            ? "Then 3 km. The direction is turned 30° from the north to the east."
            : "The displacement is the straight way from start to end.",
      kid: 1,
      tests: [
        ["x", () => -4 + 3 * Math.cos(Math.PI / 3), () => -5 / 2],
        ["y", () => 3 * Math.sin(Math.PI / 3), () => (3 * Math.sqrt(3)) / 2],
      ],
    }),
    ways: make(
      "Write both parts with i and j",
      "East is the x-axis, north is the y-axis. Then add.",
      ["sum"],
      [
        [x`\hat i`, "1 km to the east"],
        [x`\hat j`, "1 km to the north"],
      ],
      [
        ["First part", x`$$-4\hat i$$`],
        [
          "Second part",
          x`$$3\cos 60^\circ\,\hat i+3\sin 60^\circ\,\hat j = \frac32\hat i+\frac{3\sqrt3}{2}\hat j$$`,
        ],
        ["Add", x`$$-\frac52\hat i+\frac{3\sqrt3}{2}\hat j$$`],
      ],
      [
        [
          "Choose the axes",
          x`$\hat i$ is $1$ km to the east, $\hat j$ is $1$ km to the north.`,
        ],
        [
          "First part: 4 km west",
          x`West is the opposite of east:
$$-4\hat i$$`,
        ],
        [
          "Angle of the second part",
          x`$30^\circ$ from the **north** to the east. From the **east** this is $90^\circ-30^\circ = 60^\circ$.`,
        ],
        [
          "Second part: 3 km",
          x`$$3\cos 60^\circ = \frac32$$
$$3\sin 60^\circ = \frac{3\sqrt3}{2}$$
So it is $\frac32\hat i+\frac{3\sqrt3}{2}\hat j$.`,
        ],
        [
          "Add both parts",
          x`$$-4+\frac32 = -\frac52$$
$$-\frac52\hat i+\frac{3\sqrt3}{2}\hat j$$`,
        ],
      ],
    ),
    answer: x`$-\frac52\hat i+\frac{3\sqrt3}{2}\hat j$ (in km)`,
  }),
  question({
    n: 4,
    ask: x`If $\vec a = \vec b+\vec c$, then is it true that $|\vec a| = |\vec b|+|\vec c|$? Justify your answer.`,
    topic: "A detour is longer",
    story: elbow({
      title: "Straight way and detour",
      legs: [4, 3],
      names: ["b", "c", "a"],
      goal: 0,
      first: 70,
      cards: (way, ok) => [
        { name: "|b| + |c| (detour)", value: "7", color: TONE.dark },
        { name: "|a| (straight way)", value: show(way), color: TONE.sum, ok },
        { name: "equal?", value: ok ? "yes" : "no", color: "#475569", ok },
      ],
      caption: (ok) =>
        ok
          ? "Only now, when b and c have the same direction, both ways are equally long."
          : "The straight way a is shorter than the detour along b and c.",
      kid: 0,
    }),
    ways: make(
      "Think of a triangle",
      "Two sides of a triangle are together longer than the third side.",
      ["triangle"],
      [[x`|\vec a|,\ |\vec b|,\ |\vec c|`, "lengths of the three sides"]],
      [
        [
          "Draw a triangle",
          x`$\vec b = \overrightarrow{AB}$, $\vec c = \overrightarrow{BC}$. Then $\vec a = \overrightarrow{AC}$ is the third side.`,
        ],
        [
          "Compare",
          x`$$|\vec a|<|\vec b|+|\vec c|$$
So it is **not true** in general.`,
        ],
      ],
      [
        [
          "Draw the walk",
          x`First along $\vec b$, then along $\vec c$. The straight way from start to end is $\vec a$.`,
        ],
        [
          "This is a triangle",
          x`If $\vec b$ and $\vec c$ have different directions, the three vectors are the sides of a triangle.`,
        ],
        [
          "Compare the sides",
          x`Two sides together are always longer than the third side:
$$|\vec a|<|\vec b|+|\vec c|$$`,
        ],
        [
          "Example",
          x`$\vec b = 3\hat i$ and $\vec c = 4\hat j$: $|\vec a| = \sqrt{9+16} = 5$, but $3+4 = 7$.`,
        ],
        [
          "When is it true?",
          x`Only if $\vec b$ and $\vec c$ have the same direction. So in general it is **not true**.`,
        ],
      ],
    ),
    answer: x`No. In a triangle $|\vec a|<|\vec b|+|\vec c|$; equal only if $\vec b$ and $\vec c$ have the same direction`,
  }),
  question({
    n: 5,
    ask: x`Find the value of $x$ for which $x(\hat i+\hat j+\hat k)$ is a unit vector.`,
    topic: "Two numbers fit",
    story: stretch({
      title: "x times (i + j + k)",
      v: [1, 1, 1],
      goal: 1,
      most: 1.1,
      name: "i + j + k",
      factor: {
        least: -1.1,
        goals: [1 / Math.sqrt(3), -1 / Math.sqrt(3)],
        letter: "x",
        shown: ["1/√3", "−1/√3"],
      },
      note: "Change x until the red arrow has the length 1. There are two places.",
      done: "The length is 1. The same works on the other side with the opposite sign.",
      kid: 3,
    }),
    ways: make(
      "Length must be 1",
      "Find the length with x, and put it equal to 1.",
      ["size"],
      [["x", "the number that we look for"], "ijk"],
      [
        [
          "Length",
          x`$$\sqrt{x^2+x^2+x^2} = 1$$
$$3x^2 = 1$$`,
        ],
        ["Solve", x`$$x = \pm\frac{1}{\sqrt3}$$`],
      ],
      [
        ["Multiply", x`$$x\hat i+x\hat j+x\hat k$$`],
        ["The length must be 1", x`$$\sqrt{x^2+x^2+x^2} = 1$$`],
        [
          "Square both sides",
          x`$$3x^2 = 1$$
$$x^2 = \frac13$$`,
        ],
        [
          "Two solutions",
          x`$$x = \pm\frac{1}{\sqrt3}$$
The minus gives the opposite arrow. It has the length $1$, too.`,
        ],
      ],
    ),
    answer: x`$x = \pm\frac{1}{\sqrt3}$`,
  }),
  question({
    n: 6,
    ask: x`Find a vector of magnitude $5$ units, and parallel to the resultant of the vectors $\vec a = 2\hat i+3\hat j-\hat k$ and $\vec b = \hat i-2\hat j+\hat k$.`,
    topic: "First add, then make it 5 long",
    story: stretch({
      title: "Make a + b = 3i + j exactly 5 long",
      v: [3, 1, 0],
      goal: 5,
      most: 6,
      name: "a + b",
      shown: ["3√10/2", "√10/2", "0"],
      kid: 4,
      note: "The resultant is 3i + j. Make the red arrow longer until its length is 5.",
    }),
    ways: make(
      "Resultant, length 1, then times 5",
      "Resultant means sum. Then bring the length to 5.",
      ["sum", "size", "unit"],
      ["ijk"],
      [
        ["Resultant", x`$$\vec a+\vec b = 3\hat i+\hat j$$`],
        ["Length", x`$$\sqrt{3^2+1^2} = \sqrt{10}$$`],
        [
          "Length 5",
          x`$$\frac{5}{\sqrt{10}}(3\hat i+\hat j) = \frac{3\sqrt{10}}{2}\hat i+\frac{\sqrt{10}}{2}\hat j$$`,
        ],
      ],
      [
        [
          "Resultant means sum",
          x`$$(2+1)\hat i+(3-2)\hat j+(-1+1)\hat k$$
$$\vec a+\vec b = 3\hat i+\hat j$$`,
        ],
        ["Length of the sum", x`$$\sqrt{3^2+1^2} = \sqrt{10}$$`],
        ["Unit vector", x`$$\frac{1}{\sqrt{10}}(3\hat i+\hat j)$$`],
        [
          "Times 5",
          x`$$\frac{5}{\sqrt{10}}(3\hat i+\hat j) = \frac{15}{\sqrt{10}}\hat i+\frac{5}{\sqrt{10}}\hat j$$`,
        ],
        [
          "Remove the root below",
          x`$$\frac{5}{\sqrt{10}} = \frac{5\sqrt{10}}{10} = \frac{\sqrt{10}}{2}$$
So the vector is $\frac{3\sqrt{10}}{2}\hat i+\frac{\sqrt{10}}{2}\hat j$.`,
        ],
      ],
    ),
    answer: x`$\frac{3\sqrt{10}}{2}\hat i+\frac{\sqrt{10}}{2}\hat j$`,
  }),
  question({
    n: 7,
    ask: x`If $\vec a = \hat i+\hat j+\hat k$, $\vec b = 2\hat i-\hat j+3\hat k$ and $\vec c = \hat i-2\hat j+\hat k$, find a unit vector parallel to the vector $2\vec a-\vec b+3\vec c$.`,
    topic: "Three flights, then length 1",
    story: chain({
      title: "2a − b + 3c",
      legs: [
        { v: [2, 2, 2], name: "2a", color: TONE.a },
        { v: [-2, 1, -3], name: "−b", color: TONE.b },
        { v: [3, -6, 3], name: "3c", color: TONE.c },
      ],
      total: "sum",
      kid: 0,
      note: "The sum is 3i − 3j + 2k. Its length is √22. Divide by √22, and the length is 1.",
    }),
    ways: make(
      "Calculate the vector, then divide by its length",
      "First multiply and add. Then make the length 1.",
      ["sum", "size", "unit"],
      ["ijk"],
      [
        ["Vector", x`$$2\vec a-\vec b+3\vec c = 3\hat i-3\hat j+2\hat k$$`],
        ["Length", x`$$\sqrt{9+9+4} = \sqrt{22}$$`],
        [
          "Divide",
          x`$$\frac{3}{\sqrt{22}}\hat i-\frac{3}{\sqrt{22}}\hat j+\frac{2}{\sqrt{22}}\hat k$$`,
        ],
      ],
      [
        [
          "Three parts",
          x`$$2\vec a = 2\hat i+2\hat j+2\hat k$$
$$-\vec b = -2\hat i+\hat j-3\hat k$$
$$3\vec c = 3\hat i-6\hat j+3\hat k$$`,
        ],
        [
          "Add all i, all j, all k",
          x`$$2-2+3 = 3$$
$$2+1-6 = -3$$
$$2-3+3 = 2$$`,
        ],
        ["Length", x`$$\sqrt{3^2+(-3)^2+2^2} = \sqrt{22}$$`],
        [
          "Divide by the length",
          x`$$\frac{3}{\sqrt{22}}\hat i-\frac{3}{\sqrt{22}}\hat j+\frac{2}{\sqrt{22}}\hat k$$`,
        ],
      ],
    ),
    answer: x`$\frac{3}{\sqrt{22}}\hat i-\frac{3}{\sqrt{22}}\hat j+\frac{2}{\sqrt{22}}\hat k$`,
  }),
  question({
    n: 8,
    ask: "Show that the points $A(1, -2, -8)$, $B(5, 0, -2)$ and $C(11, 3, 7)$ are collinear, and find the ratio in which $B$ divides $AC$.",
    topic: "Where does the ring meet B?",
    story: rope({
      title: "Rope from A to C",
      P: "(1, −2, −8)",
      Q: "(11, 3, 7)",
      names: ["A", "C", "B"],
      first: 0.75,
      goals: [{ at: 0.4, text: "2 : 3", place: "(5, 0, −2)" }],
      spot: (t) => place([1 + 10 * t, -2 + 5 * t, -8 + 15 * t]),
      ratio: (t) => (t > 0.985 ? "all : 0" : `${show((3 * t) / (1 - t))} : 3`),
      note: "Move the ring until its place is (5, 0, −2). Then read the ratio.",
      kid: 2,
      tests: [
        ["x", () => 1 + 10 * 0.4, () => 5],
        ["z", () => -8 + 15 * 0.4, () => -2],
        ["ratio", () => len([4, 2, 6]) / len([6, 3, 9]), () => 2 / 3],
      ],
    }),
    ways: make(
      "Compare AB and BC",
      "If one is a multiple of the other, the points are collinear. The factor gives the ratio.",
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
          x`$$\overrightarrow{AB} = 4\hat i+2\hat j+6\hat k$$
$$\overrightarrow{BC} = 6\hat i+3\hat j+9\hat k$$`,
        ],
        [
          "Compare",
          x`$$\overrightarrow{AB} = \frac23\overrightarrow{BC}$$
Collinear, and the ratio is $2 : 3$.`,
        ],
      ],
      [
        [
          "From A to B",
          x`$$(5-1)\hat i+(0+2)\hat j+(-2+8)\hat k$$
$$\overrightarrow{AB} = 4\hat i+2\hat j+6\hat k$$`,
        ],
        [
          "From B to C",
          x`$$(11-5)\hat i+(3-0)\hat j+(7+2)\hat k$$
$$\overrightarrow{BC} = 6\hat i+3\hat j+9\hat k$$`,
        ],
        [
          "Divide the parts",
          x`$$\frac46 = \frac23$$
The parts with $\hat j$ give $\frac23$, and the parts with $\hat k$ give $\frac69 = \frac23$, too.
All three parts have the same factor $\frac23$.`,
        ],
        [
          "Collinear",
          x`$$\overrightarrow{AB} = \frac23\overrightarrow{BC}$$
Same direction, and they share the point $B$. So $A$, $B$, $C$ lie on one line.`,
        ],
        [
          "Ratio",
          x`$$|\overrightarrow{AB}| : |\overrightarrow{BC}| = 2 : 3$$
$B$ divides $AC$ in the ratio $2 : 3$.`,
        ],
      ],
    ),
    answer: "Collinear; $B$ divides $AC$ in the ratio $2 : 3$",
  }),
  question({
    n: 9,
    ask: x`Find the position vector of a point $R$ which divides the line joining two points $P$ and $Q$ whose position vectors are $(2\vec a+\vec b)$ and $(\vec a-3\vec b)$ externally in the ratio $1 : 2$. Also, show that $P$ is the mid point of the line segment $RQ$.`,
    topic: "The ring lies before P",
    story: rope({
      title: "R outside, before P",
      P: "= 2a + b",
      Q: "= a − 3b",
      min: -1.4,
      max: -0.4,
      first: -0.6,
      goals: [{ at: -1, text: "1 : 2", place: "3a + 5b" }],
      spot: (t) => `${show(2 - t)}a + ${show(1 - 4 * t)}b`,
      ratio: (t) => `1 : ${show((1 - t) / -t)}`,
      note: "R is outside and nearer to P. Move it until PR is half of RQ.",
      kid: 3,
      tests: [
        ["part with a", () => 2 - -1, () => 3],
        ["part with b", () => 1 - 4 * -1, () => 5],
      ],
    }),
    ways: make(
      "Section formula (outside)",
      "Use the formula with minus signs. Then test the middle.",
      ["outside", "middle"],
      [
        [x`\vec p,\ \vec q,\ \vec r`, "position vectors of P, Q and R"],
        ["m : n", "ratio PR : RQ. Here 1 : 2"],
      ],
      [
        [
          "Formula",
          x`$$\vec r = \frac{1(\vec a-3\vec b)-2(2\vec a+\vec b)}{1-2}$$
$$\vec r = \frac{-3\vec a-5\vec b}{-1} = 3\vec a+5\vec b$$`,
        ],
        [
          "Middle of RQ",
          x`$$\frac{(3\vec a+5\vec b)+(\vec a-3\vec b)}{2} = 2\vec a+\vec b$$
This is $P$.`,
        ],
      ],
      [
        [
          "What is m, what is n?",
          "$PR : RQ = 1 : 2$. So $m = 1$ and $n = 2$. Outside means: minus signs.",
        ],
        [
          "Put into the formula",
          x`$$\vec r = \frac{1(\vec a-3\vec b)-2(2\vec a+\vec b)}{1-2}$$`,
        ],
        ["Top", x`$$\vec a-3\vec b-4\vec a-2\vec b = -3\vec a-5\vec b$$`],
        ["Divide by −1", x`$$\vec r = 3\vec a+5\vec b$$`],
        [
          "Middle of R and Q",
          x`$$\frac{(3\vec a+5\vec b)+(\vec a-3\vec b)}{2} = \frac{4\vec a+2\vec b}{2}$$
$$= 2\vec a+\vec b$$`,
        ],
        [
          "Compare",
          "This is exactly the position vector of $P$. So $P$ is the mid point of $RQ$.",
        ],
      ],
    ),
    answer: x`$\vec r = 3\vec a+5\vec b$; the middle of $RQ$ is $2\vec a+\vec b$, this is $P$`,
  }),
  question({
    n: 10,
    ask: x`The two adjacent sides of a parallelogram are $2\hat i-4\hat j+5\hat k$ and $\hat i-2\hat j-3\hat k$. Find the unit vector parallel to its diagonal. Also, find its area.`,
    topic: "Diagonal and area of a field",
    story: land({
      title: "Parallelogram with its diagonal",
      state: (v) => ({ a: Math.sqrt(14), b: Math.sqrt(45), angle: v }),
      names: ["b", "a"],
      diagonal: "a + b",
      slider: {
        label: "Turn side b",
        min: 20,
        max: 140,
        initial: 60,
        show: deg,
      },
      goal: {
        at: between([2, -4, 5], [1, -2, -3]),
        text: "This is the real angle. The diagonal has the length 7, and the area is 11√5 ≈ 24.6.",
      },
      cards: (_v, now, ok) => {
        const w = (now.angle * Math.PI) / 180;
        const diagonal = Math.sqrt(
          now.a ** 2 + now.b ** 2 + 2 * now.a * now.b * Math.cos(w),
        );
        return [
          {
            name: "diagonal a + b",
            value: ok ? "7" : show(diagonal),
            color: TONE.c,
            ok,
          },
          {
            name: "area",
            value: ok ? "11√5" : show(now.a * now.b * Math.sin(w)),
            color: TONE.dark,
            ok,
          },
        ];
      },
      note: "Turn b to the real angle between both sides: about 101.5°.",
      kid: 1,
      tests: [
        [
          "area",
          () => len(cross([2, -4, 5], [1, -2, -3])),
          () => 11 * Math.sqrt(5),
        ],
        ["diagonal", () => len([3, -6, 2]), () => 7],
      ],
    }),
    ways: make(
      "Sum for the diagonal, cross product for the area",
      "The diagonal is a + b. The area is the length of a × b.",
      ["sum", "unit", "cross"],
      ["ab", "cross"],
      [
        [
          "Diagonal",
          x`$$\vec a+\vec b = 3\hat i-6\hat j+2\hat k$$
$$\sqrt{9+36+4} = 7$$`,
        ],
        ["Unit vector", x`$$\frac17(3\hat i-6\hat j+2\hat k)$$`],
        [
          "Area",
          x`$$\vec a\times\vec b = 22\hat i+11\hat j+0\hat k$$
$$\sqrt{484+121} = 11\sqrt5$$`,
        ],
      ],
      [
        [
          "Diagonal is the sum",
          x`$$\vec a+\vec b = (2+1)\hat i+(-4-2)\hat j+(5-3)\hat k$$
$$= 3\hat i-6\hat j+2\hat k$$`,
        ],
        [
          "Length of the diagonal",
          x`$$\sqrt{3^2+(-6)^2+2^2} = \sqrt{49} = 7$$`,
        ],
        ["Unit vector", x`$$\frac37\hat i-\frac67\hat j+\frac27\hat k$$`],
        [
          "Cross product",
          x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\2&-4&5\\1&-2&-3\end{vmatrix}$$
$$= \hat i(12+10)-\hat j(-6-5)+\hat k(-4+4)$$
$$= 22\hat i+11\hat j$$`,
        ],
        ["Area", x`$$\sqrt{22^2+11^2} = \sqrt{605} = 11\sqrt5$$`],
      ],
    ),
    answer: x`Unit vector $\frac17(3\hat i-6\hat j+2\hat k)$; area $11\sqrt5$ square units`,
  }),
  question({
    n: 11,
    ask: x`Show that the direction cosines of a vector equally inclined to the axes $OX$, $OY$ and $OZ$ are $\pm\left(\frac{1}{\sqrt3},\ \frac{1}{\sqrt3},\ \frac{1}{\sqrt3}\right)$.`,
    topic: "Three equal angles",
    story: flight({
      title: "Equal angles with all three axes",
      v: [1, 1, 1],
      name: "a",
      length: "√3",
      cosines: ["1/√3", "1/√3", "1/√3"],
      kid: 2,
      note: "Equal steps along all axes: the arrow is the diagonal of a cube. The opposite arrow has the cosines −1/√3.",
    }),
    ways: make(
      "One letter for all three cosines",
      "Equal angles mean equal cosines.",
      ["one"],
      ["lmn"],
      [
        ["Equal angles", x`$$l = m = n$$`],
        [
          "Squares give 1",
          x`$$3l^2 = 1$$
$$l = \pm\frac{1}{\sqrt3}$$`,
        ],
      ],
      [
        [
          "Equally inclined",
          "The angles with all three axes are equal. So the three cosines are equal:\n$$l = m = n$$",
        ],
        ["Known rule", x`$$l^2+m^2+n^2 = 1$$`],
        [
          "Put in",
          x`$$l^2+l^2+l^2 = 1$$
$$3l^2 = 1$$`,
        ],
        ["Solve", x`$$l = \pm\frac{1}{\sqrt3}$$`],
        [
          "Result",
          x`$$\pm\left(\frac{1}{\sqrt3},\ \frac{1}{\sqrt3},\ \frac{1}{\sqrt3}\right)$$
Plus and minus belong to the two opposite directions.`,
        ],
      ],
    ),
    answer: x`$l = m = n$ and $3l^2 = 1$ give $\pm\left(\frac{1}{\sqrt3},\ \frac{1}{\sqrt3},\ \frac{1}{\sqrt3}\right)$`,
  }),
  question({
    n: 12,
    ask: x`Let $\vec a = \hat i+4\hat j+2\hat k$, $\vec b = 3\hat i-2\hat j+7\hat k$ and $\vec c = 2\hat i-\hat j+4\hat k$. Find a vector $\vec d$ which is perpendicular to both $\vec a$ and $\vec b$, and $\vec c\cdot\vec d = 15$.`,
    topic: "A pole with the right length",
    story: around({
      title: "d is perpendicular to a and b",
      arrows: [
        { v: [1, 4, 2], name: "a", color: TONE.a },
        { v: [3, -2, 7], name: "b", color: TONE.b },
        {
          v: times(D, 7 / len(D)) as unknown as V3,
          name: "d (made shorter)",
          color: TONE.sum,
        },
      ],
      marks: [
        [0, 2],
        [1, 2],
      ],
      area: true,
      cards: [
        { name: "a · d", value: "0", ok: true },
        { name: "b · d", value: "0", ok: true },
        { name: "c · d", value: "15", ok: true },
      ],
      caption:
        "d stands at a right angle on the plane of a and b. In the picture it is shorter, because it is really about 58 long.",
      kid: 3,
      tests: [
        ["a · d", () => dot([1, 4, 2], D), () => 0],
        ["b · d", () => dot([3, -2, 7], D), () => 0],
        ["c · d", () => dot([2, -1, 4], D), () => 15],
      ],
    }),
    ways: make(
      "Cross product gives the direction",
      "d is a multiple of a × b. The condition with c gives the factor.",
      ["cross", "right"],
      ["la", "cross"],
      [
        [
          "Direction",
          x`$$\vec a\times\vec b = 32\hat i-\hat j-14\hat k$$
$$\vec d = \lambda(32\hat i-\hat j-14\hat k)$$`,
        ],
        [
          "Condition with c",
          x`$$\lambda(64+1-56) = 15$$
$$9\lambda = 15,\quad\lambda = \frac53$$`,
        ],
        ["Result", x`$$\vec d = \frac13(160\hat i-5\hat j-70\hat k)$$`],
      ],
      [
        [
          "Direction of d",
          x`$\vec d$ is perpendicular to $\vec a$ and $\vec b$. So it has the direction of $\vec a\times\vec b$.`,
        ],
        [
          "Cross product",
          x`$$\begin{vmatrix}\hat i&\hat j&\hat k\\1&4&2\\3&-2&7\end{vmatrix}$$
$$= \hat i(28+4)-\hat j(7-6)+\hat k(-2-12)$$
$$= 32\hat i-\hat j-14\hat k$$`,
        ],
        ["Unknown length", x`$$\vec d = \lambda(32\hat i-\hat j-14\hat k)$$`],
        [
          "Condition with c",
          x`$$\vec c\cdot\vec d = \lambda(2\cdot 32+(-1)\cdot(-1)+4\cdot(-14))$$
$$9\lambda = 15$$`,
        ],
        ["Solve", x`$$\lambda = \frac{15}{9} = \frac53$$`],
        [
          "Result",
          x`$$\vec d = \frac53(32\hat i-\hat j-14\hat k)$$
$$= \frac13(160\hat i-5\hat j-70\hat k)$$`,
        ],
      ],
    ),
    answer: x`$\vec d = \frac13(160\hat i-5\hat j-70\hat k)$`,
  }),
  question({
    n: 13,
    ask: x`The scalar product of the vector $\hat i+\hat j+\hat k$ with a unit vector along the sum of vectors $2\hat i+4\hat j-5\hat k$ and $\lambda\hat i+2\hat j+3\hat k$ is equal to one. Find the value of $\lambda$.`,
    topic: "A shadow with the length 1",
    story: shadow({
      title: "Shadow of i + j + k on the sum",
      slider: {
        label: "Change λ",
        min: -5,
        max: 6,
        initial: -3,
        show: (v) => `λ = ${show(v)}`,
      },
      state: (v) => ({
        a: Math.sqrt(3),
        b: 1,
        angle: between([1, 1, 1], S13(v)),
      }),
      names: ["i + j + k", "unit vector"],
      goal: { at: 1, text: "λ = 1: the shadow is exactly 1." },
      note: "The unit vector has the length 1. So the scalar product is the shadow. Change λ until it is 1.",
      cards: (v, now, ok) => [
        { name: "λ", value: show(v), color: TONE.sum, ok },
        { name: "angle", value: deg(now.angle), color: TONE.c },
        {
          name: "scalar product",
          value: show(dot([1, 1, 1], S13(v)) / len(S13(v))),
          color: TONE.dark,
          ok,
        },
      ],
      kid: 4,
      tests: [
        [
          "product",
          (v) => dot([1, 1, 1], S13(v)) / len(S13(v)),
          (v) => (v + 6) / Math.sqrt(v * v + 4 * v + 44),
        ],
        ["goal", () => dot([1, 1, 1], S13(1)) / len(S13(1)), () => 1],
      ],
    }),
    ways: make(
      "Unit vector first, then the equation",
      "Add, divide by the length, and multiply with i + j + k.",
      ["sum", "unit", "dotParts"],
      ["la"],
      [
        ["Sum", x`$$(2+\lambda)\hat i+6\hat j-2\hat k$$`],
        [
          "Equation",
          x`$$\frac{(2+\lambda)+6-2}{\sqrt{(2+\lambda)^2+36+4}} = 1$$`,
        ],
        [
          "Solve",
          x`$$(\lambda+6)^2 = (2+\lambda)^2+40$$
$$8\lambda = 8,\quad\lambda = 1$$`,
        ],
      ],
      [
        [
          "Sum of both vectors",
          x`$$(2+\lambda)\hat i+(4+2)\hat j+(-5+3)\hat k$$
$$= (2+\lambda)\hat i+6\hat j-2\hat k$$`,
        ],
        [
          "Length of the sum",
          x`$$\sqrt{(2+\lambda)^2+6^2+(-2)^2}$$
$$= \sqrt{\lambda^2+4\lambda+44}$$`,
        ],
        [
          "Dot product with i + j + k",
          x`All three parts are multiplied with $1$:
$$(2+\lambda)+6-2 = \lambda+6$$`,
        ],
        [
          "Divided by the length it is 1",
          x`$$\frac{\lambda+6}{\sqrt{\lambda^2+4\lambda+44}} = 1$$`,
        ],
        [
          "Square both sides",
          x`$$\lambda^2+12\lambda+36 = \lambda^2+4\lambda+44$$`,
        ],
        [
          "Solve",
          x`$$8\lambda = 8$$
$$\lambda = 1$$`,
        ],
      ],
    ),
    answer: x`$\lambda = 1$`,
  }),
  question({
    n: 14,
    ask: x`If $\vec a,\ \vec b,\ \vec c$ are mutually perpendicular vectors of equal magnitudes, show that the vector $\vec a+\vec b+\vec c$ is equally inclined to $\vec a$, $\vec b$ and $\vec c$.`,
    topic: "The diagonal of a cube again",
    story: flight({
      title: "a, b and c are the edges of a cube",
      v: [1, 1, 1],
      name: "a + b + c",
      length: "√3",
      cosines: ["1/√3", "1/√3", "1/√3"],
      kid: 0,
      note: "The red, green and blue steps are a, b and c. The sum is the diagonal of the cube. All angles are equal.",
    }),
    ways: make(
      "Compare the three cosines",
      "Find the angle of the sum with a, with b and with c.",
      ["angle", "right", "self"],
      [
        ["m", "length of a, b and c"],
        [x`\vec s = \vec a+\vec b+\vec c`, "short name for the sum"],
      ],
      [
        ["Dot product with a", x`$$\vec s\cdot\vec a = m^2+0+0 = m^2$$`],
        [
          "Cosine",
          x`$$\cos\alpha = \frac{m^2}{|\vec s|\,m} = \frac{m}{|\vec s|}$$`,
        ],
        [
          "The same for b and c",
          "All three cosines are the same. So all three angles are equal.",
        ],
      ],
      [
        [
          "What is given?",
          x`$|\vec a| = |\vec b| = |\vec c| = m$, and all dot products of two different vectors are $0$.`,
        ],
        [
          "Dot product of s and a",
          x`$$\vec s\cdot\vec a = \vec a\cdot\vec a+\vec b\cdot\vec a+\vec c\cdot\vec a$$
$$= m^2+0+0 = m^2$$`,
        ],
        [
          "Angle with a",
          x`$$\cos\alpha = \frac{\vec s\cdot\vec a}{|\vec s||\vec a|} = \frac{m^2}{|\vec s|\,m} = \frac{m}{|\vec s|}$$`,
        ],
        [
          "Angles with b and c",
          x`In the same way:
$$\cos\beta = \frac{m}{|\vec s|},\quad\cos\gamma = \frac{m}{|\vec s|}$$`,
        ],
        [
          "Decide",
          "Equal cosines mean equal angles. So the sum is equally inclined to all three.\n**Note:** In some prints of the book the vector in this question is printed wrong. The sum $\\vec a+\\vec b+\\vec c$ is meant.",
        ],
      ],
    ),
    answer: "All three cosines are equal, so all three angles are equal",
  }),
  question({
    n: 15,
    ask: x`Prove that $(\vec a+\vec b)\cdot(\vec a+\vec b) = |\vec a|^2+|\vec b|^2$, if and only if $\vec a,\ \vec b$ are perpendicular, given $\vec a\ne\vec 0,\ \vec b\ne\vec 0$.`,
    topic: "Pythagoras with vectors",
    story: elbow({
      title: "Lengths 4 and 3",
      legs: [4, 3],
      names: ["a", "b", "a + b"],
      goal: 90,
      first: 50,
      cards: (way, ok) => [
        { name: "|a|² + |b|²", value: "25", color: TONE.dark },
        { name: "|a + b|²", value: show(way * way), color: TONE.sum, ok },
      ],
      caption: (ok) =>
        ok
          ? "Exactly at 90° both numbers are equal: 16 + 9 = 25."
          : "Change the angle. When is |a + b|² equal to 25?",
      kid: 1,
    }),
    ways: make(
      "Multiply the brackets",
      "The part 2 a · b decides. It is 0 only for a right angle.",
      ["self", "right"],
      ["dot"],
      [
        [
          "Multiply",
          x`$$(\vec a+\vec b)\cdot(\vec a+\vec b) = |\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2$$`,
        ],
        [
          "Compare",
          x`It is equal to $|\vec a|^2+|\vec b|^2$ exactly if $\vec a\cdot\vec b = 0$. This means $\vec a\perp\vec b$.`,
        ],
      ],
      [
        [
          "Multiply the brackets",
          x`$$\vec a\cdot\vec a+\vec a\cdot\vec b+\vec b\cdot\vec a+\vec b\cdot\vec b$$
$$= |\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2$$`,
        ],
        [
          "Compare with the right side",
          x`The left side has one part more: $2\,\vec a\cdot\vec b$.`,
        ],
        [
          "First direction",
          x`If the equation is true, then $2\,\vec a\cdot\vec b = 0$. No vector is $\vec 0$, so $\vec a\perp\vec b$.`,
        ],
        [
          "Second direction",
          x`If $\vec a\perp\vec b$, then $\vec a\cdot\vec b = 0$. So the equation is true.`,
        ],
        [
          "Result",
          "Both directions are shown. So it is true if and only if there is a right angle.",
        ],
      ],
    ),
    answer: "Proved",
  }),
  question({
    n: 16,
    ask: x`If $\theta$ is the angle between two vectors $\vec a$ and $\vec b$, then $\vec a\cdot\vec b\ge 0$ only when`,
    options: [
      x`(A) $0<\theta<\frac{\pi}{2}$`,
      x`(B) $0\le\theta\le\frac{\pi}{2}$`,
      x`(C) $0<\theta<\pi$`,
      x`(D) $0\le\theta\le\pi$`,
    ],
    topic: "Shadow in front or behind?",
    story: shadow({
      title: "When is the shadow in front?",
      state: (v) => ({ a: 2, b: 2.4, angle: v }),
      cards: (_v, now) => {
        const value = now.a * now.b * Math.cos((now.angle * Math.PI) / 180);
        const good = now.angle <= 90.5;
        return [
          { name: "angle", value: deg(now.angle), color: TONE.c },
          { name: "a · b", value: show(value), color: TONE.sum, ok: good },
          {
            name: "0 or more?",
            value: good ? "yes" : "no",
            color: TONE.sum,
            ok: good,
          },
        ];
      },
      note: "Up to 90° the shadow is in front (or 0). After 90° it falls behind, and the product is negative.",
      kid: 2,
    }),
    ways: make(
      "Sign of the cosine",
      "Lengths are never negative. So the cosine decides.",
      ["dot"],
      ["th"],
      [
        [
          "Look at the formula",
          x`$|\vec a||\vec b|\cos\theta\ge 0$ means $\cos\theta\ge 0$.`,
        ],
        [
          "Angles",
          x`$$0\le\theta\le\frac{\pi}{2}$$
Answer **(B)**.`,
        ],
      ],
      [
        [
          "Look at the formula",
          x`$$\vec a\cdot\vec b = |\vec a||\vec b|\cos\theta$$
Both lengths are never negative.`,
        ],
        ["The cosine decides", x`$$\cos\theta\ge 0$$`],
        [
          "Angles from 0 to π",
          x`The cosine is positive up to $\frac{\pi}{2}$. At $\frac{\pi}{2}$ it is $0$. After that it is negative.`,
        ],
        [
          "Border values",
          x`$0$ and $\frac{\pi}{2}$ belong to it, because “$\ge$” allows $0$.
$$0\le\theta\le\frac{\pi}{2}$$
Answer **(B)**.`,
        ],
      ],
    ),
    answer: x`(B) $0\le\theta\le\frac{\pi}{2}$`,
  }),
  question({
    n: 17,
    ask: x`Let $\vec a$ and $\vec b$ be two unit vectors and $\theta$ is the angle between them. Then $\vec a+\vec b$ is a unit vector if`,
    options: [
      x`(A) $\theta = \frac{\pi}{4}$`,
      x`(B) $\theta = \frac{\pi}{3}$`,
      x`(C) $\theta = \frac{\pi}{2}$`,
      x`(D) $\theta = \frac{2\pi}{3}$`,
    ],
    topic: "Three equal sides",
    story: elbow({
      title: "Two arrows with the length 1",
      legs: [1, 1],
      names: ["a", "b", "a + b"],
      goal: 120,
      first: 60,
      cards: (way, ok) => [
        { name: "|a| and |b|", value: "1", color: TONE.dark },
        { name: "|a + b|", value: show(way), color: TONE.sum, ok },
      ],
      caption: (ok) =>
        ok
          ? "At 120° = 2π/3 all three sides are 1. It is a triangle with equal sides."
          : "Change the angle until the sum has the length 1, too.",
      kid: 3,
    }),
    ways: make(
      "Square the sum",
      "The length of the sum must be 1.",
      ["self", "dot"],
      ["th"],
      [
        ["Square", x`$$1+2\cos\theta+1 = 1$$`],
        [
          "Solve",
          x`$$\cos\theta = -\frac12,\quad\theta = \frac{2\pi}{3}$$
Answer **(D)**.`,
        ],
      ],
      [
        ["The sum has the length 1", x`$$|\vec a+\vec b|^2 = 1$$`],
        [
          "Multiply the brackets",
          x`$$|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2 = 1$$`,
        ],
        [
          "Put in",
          x`$|\vec a| = |\vec b| = 1$ and $\vec a\cdot\vec b = \cos\theta$:
$$1+2\cos\theta+1 = 1$$`,
        ],
        [
          "Solve",
          x`$$2\cos\theta = -1$$
$$\cos\theta = -\frac12$$`,
        ],
        [
          "Angle",
          x`$$\theta = \frac{2\pi}{3}$$
This is $120^\circ$. Answer **(D)**.`,
        ],
      ],
    ),
    answer: x`(D) $\theta = \frac{2\pi}{3}$`,
  }),
  question({
    n: 18,
    ask: x`The value of $\hat i\cdot(\hat j\times\hat k)+\hat j\cdot(\hat i\times\hat k)+\hat k\cdot(\hat i\times\hat j)$ is`,
    options: ["(A) $0$", "(B) $-1$", "(C) $1$", "(D) $3$"],
    topic: "Around the wheel i, j, k",
    story: wheel("The wheel i → j → k → i"),
    ways: make(
      "Use the wheel",
      "With the arrow it is plus, against the arrow it is minus.",
      [
        [
          x`\hat i\times\hat j = \hat k,\quad\hat j\times\hat k = \hat i,\quad\hat k\times\hat i = \hat j`,
          "Two neighbours give the third one.",
        ],
        [
          x`\hat i\cdot\hat i = \hat j\cdot\hat j = \hat k\cdot\hat k = 1`,
          "Unit vectors times themselves give 1.",
        ],
      ],
      ["ijk"],
      [
        [
          "Three cross products",
          x`$$\hat j\times\hat k = \hat i,\quad\hat i\times\hat k = -\hat j,\quad\hat i\times\hat j = \hat k$$`,
        ],
        [
          "Dot products and sum",
          x`$$1-1+1 = 1$$
Answer **(C)**.`,
        ],
      ],
      [
        [
          "First part",
          x`$\hat j\times\hat k = \hat i$. Then $\hat i\cdot\hat i = 1$.`,
        ],
        [
          "Second part",
          x`$\hat i\times\hat k$ goes against the wheel: $-\hat j$. Then $\hat j\cdot(-\hat j) = -1$.`,
        ],
        [
          "Third part",
          x`$\hat i\times\hat j = \hat k$. Then $\hat k\cdot\hat k = 1$.`,
        ],
        [
          "Add",
          x`$$1-1+1 = 1$$
Answer **(C)**.`,
        ],
      ],
    ),
    answer: "(C) $1$",
  }),
  question({
    n: 19,
    ask: x`If $\theta$ is the angle between any two vectors $\vec a$ and $\vec b$, then $|\vec a\cdot\vec b| = |\vec a\times\vec b|$ when $\theta$ is equal to`,
    options: [
      "(A) $0$",
      x`(B) $\frac{\pi}{4}$`,
      x`(C) $\frac{\pi}{2}$`,
      x`(D) $\pi$`,
    ],
    topic: "Flat part and high part are equal",
    story: both({
      title: "When are both parts equal?",
      goal: 45,
      cards: (d, c, ok) => [
        {
          name: "|a · b| (flat part)",
          value: show(Math.abs(d)),
          color: "#B45309",
          ok,
        },
        {
          name: "|a × b| (high part)",
          value: show(Math.abs(c)),
          color: "#15803D",
          ok,
        },
      ],
      caption: (ok) =>
        ok
          ? "At 45° = π/4 the flat part and the high part are equally long."
          : "Turn a until both parts are equal.",
      kid: 4,
    }),
    ways: make(
      "Cosine and sine must be equal",
      "The lengths cancel. Only the angle is left.",
      ["dot", "crossSize"],
      ["th"],
      [
        [
          "Compare",
          x`$$|\vec a||\vec b||\cos\theta| = |\vec a||\vec b|\sin\theta$$
$$\tan\theta = 1$$`,
        ],
        [
          "Angle",
          x`$$\theta = \frac{\pi}{4}$$
Answer **(B)**.`,
        ],
      ],
      [
        [
          "Dot product",
          x`$$|\vec a\cdot\vec b| = |\vec a||\vec b||\cos\theta|$$`,
        ],
        [
          "Cross product",
          x`$$|\vec a\times\vec b| = |\vec a||\vec b|\sin\theta$$`,
        ],
        [
          "Both are equal",
          x`The lengths cancel:
$$|\cos\theta| = \sin\theta$$`,
        ],
        [
          "Test the options",
          x`$\theta = 0$: $1$ and $0$. $\theta = \frac{\pi}{2}$: $0$ and $1$. $\theta = \pi$: $1$ and $0$. Not equal.
$\theta = \frac{\pi}{4}$: both are $\frac{1}{\sqrt2}$. Equal.`,
        ],
        [
          "Result",
          x`$$\theta = \frac{\pi}{4}$$
Answer **(B)**.`,
        ],
      ],
    ),
    answer: x`(B) $\frac{\pi}{4}$`,
  }),
];
