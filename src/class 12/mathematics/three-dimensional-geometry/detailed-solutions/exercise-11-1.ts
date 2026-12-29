import { detail, type Details, type Line } from "../../shared/exercises";
import { dot, less, type Vec } from "../../shared/space";
import { n, root } from "../tex";
import { lengthText, rows, subtractText } from "./steps";

const x = String.raw;
const ALWAYS: [string, string] = [
  "l^2+m^2+n^2 = 1",
  "The squares of the three direction cosines always add up to 1.",
];
const LMN: [string, string] = [
  "l, m, n",
  "the direction cosines: three numbers that tell where the line points",
];

const [A, B, C]: Vec[] = [
  [3, 5, -4],
  [-1, 1, 2],
  [-5, -5, -2],
];
/** Subtract, find the length, divide: for one side of the triangle. */
const sideLines = (name: string, from: Vec, to: Vec, at: number): Line[] => {
  const v = less(to, from);
  const [out, inside] = root(dot(v, v));
  return [
    [
      `Side ${name}: subtract`,
      `Go from $${name[0]}$ to $${name[1]}$. Always calculate **end minus start**.
${subtractText(name, from, to)}`,
      at,
    ],
    [`Side ${name}: length`, lengthText(name, v), at],
    [
      `Side ${name}: divide`,
      `Divide each direction ratio by the length. Then cancel the $${out}$ at the top and at the bottom.
${rows(
  ...v.map(
    (part, i) =>
      x`${"lmn"[i]} = \frac{${n(part)}}{${out}\sqrt{${inside}}} = \frac{${n(part / out)}}{\sqrt{${inside}}}`,
  ),
)}`,
      at,
    ],
  ];
};

export const details111: Details = {
  "1": [
    detail(
      [
        [
          x`l = \cos\alpha,\quad m = \cos\beta,\quad n = \cos\gamma`,
          "Each direction cosine is the cosine of one angle.",
        ],
        [
          x`\cos(180^\circ-\theta) = -\cos\theta`,
          "For an angle bigger than 90°, the cosine is negative.",
        ],
        ALWAYS,
      ],
      [
        [x`\alpha`, "angle between the line and the $x$-axis (say: alpha)"],
        [x`\beta`, "angle between the line and the $y$-axis (say: beta)"],
        [x`\gamma`, "angle between the line and the $z$-axis (say: gamma)"],
        LMN,
      ],
      [
        "What do we know?",
        x`The question gives three angles.
$$\alpha = 90^\circ$$
$$\beta = 135^\circ$$
$$\gamma = 45^\circ$$`,
        0,
      ],
      [
        "What do we need?",
        x`We need three numbers: $l,\ m$ and $n$. For each one we take the **cosine** of its angle. The cosine turns an angle into a number between $-1$ and $1$.`,
        0.2,
      ],
      [
        "Find l",
        x`$$l = \cos\alpha = \cos 90^\circ = 0$$
The line is at a right angle to the $x$-axis. So it does not go along $x$ at all. That is why the number is $0$.`,
        0.34,
      ],
      [
        "Find m",
        x`$135^\circ$ is not in the small table of values. But we can write it with $45^\circ$.
$$135^\circ = 180^\circ-45^\circ$$
$$\cos 135^\circ = -\cos 45^\circ$$
$$m = -\frac{1}{\sqrt2}$$`,
        0.67,
      ],
      ["Find n", x`$$n = \cos\gamma = \cos 45^\circ = \frac{1}{\sqrt2}$$`, 1],
      [
        "Check the answer",
        x`Square each number.
$$0^2 = 0$$
$$\left(-\frac{1}{\sqrt2}\right)^2 = \frac12$$
$$\left(\frac{1}{\sqrt2}\right)^2 = \frac12$$
Add them.
$$0+\frac12+\frac12 = 1$$
The sum is $1$. So the answer is right.`,
        1,
      ],
    ),
  ],
  "2": [
    detail(
      [
        [x`l = \cos\alpha`, "A direction cosine is the cosine of an angle."],
        ALWAYS,
      ],
      [
        [
          x`\alpha`,
          "the angle with each axis. It is the same for all three axes",
        ],
        LMN,
      ],
      [
        "What do we know?",
        x`The line makes **equal** angles with the $x$-axis, the $y$-axis and the $z$-axis. We do not know the angle, so we give it a name: $\alpha$.`,
        0,
      ],
      [
        "Equal angles give equal cosines",
        x`$$l = \cos\alpha$$
$$m = \cos\alpha$$
$$n = \cos\alpha$$
All three numbers are the same. So we must find only **one** number.`,
        0.2,
      ],
      [
        "Use the rule that is always true",
        x`$$l^2+m^2+n^2 = 1$$
Write $\cos\alpha$ in place of $l,\ m$ and $n$.
$$\cos^2\alpha+\cos^2\alpha+\cos^2\alpha = 1$$`,
        0.4,
      ],
      [
        "Add the three equal things",
        x`One apple and one apple and one apple are three apples. In the same way:
$$3\cos^2\alpha = 1$$
Divide both sides by $3$.
$$\cos^2\alpha = \frac13$$`,
        0.6,
      ],
      [
        "Take the square root",
        x`Which number times itself gives $\dfrac13$? There are two such numbers, one with plus and one with minus.
$$\cos\alpha = +\frac{1}{\sqrt3}\quad\text{or}\quad\cos\alpha = -\frac{1}{\sqrt3}$$`,
        0.8,
      ],
      [
        "Why two answers?",
        x`You can walk along a line forwards or backwards. The plus sign is for one way, the minus sign is for the other way. It is still the same line.
$$l = m = n = \pm\frac{1}{\sqrt3}$$
Check: $\dfrac13+\dfrac13+\dfrac13 = 1$.`,
        1,
      ],
    ),
  ],
  "3": [
    detail(
      [
        [
          x`\text{length} = \sqrt{a^2+b^2+c^2}`,
          "Square the numbers, add them, take the root.",
        ],
        [
          x`l = \frac{a}{\text{length}},\quad m = \frac{b}{\text{length}},\quad n = \frac{c}{\text{length}}`,
          "Divide each ratio by the length.",
        ],
        ALWAYS,
      ],
      [
        [
          "a, b, c",
          "the direction ratios: how far to go along $x$, $y$ and $z$",
        ],
        LMN,
      ],
      [
        "What do we know?",
        x`$$a = -18$$
$$b = 12$$
$$c = -4$$
These numbers tell us the way: $18$ steps back along $x$, $12$ steps along $y$ and $4$ steps down along $z$.`,
        0,
      ],
      [
        "Square each number",
        x`A minus number times a minus number gives a plus number.
$$(-18)^2 = (-18)\times(-18) = 324$$
$$12^2 = 12\times 12 = 144$$
$$(-4)^2 = (-4)\times(-4) = 16$$`,
        0.2,
      ],
      ["Add the squares", x`$$324+144+16 = 484$$`, 0.35],
      [
        "Take the root",
        x`$$\sqrt{484} = 22$$
because $22\times 22 = 484$. So the arrow is $22$ long.`,
        0.5,
      ],
      [
        "Divide each ratio by 22",
        x`Then make the fractions small: divide top and bottom by $2$.
$$l = \frac{-18}{22} = -\frac{9}{11}$$
$$m = \frac{12}{22} = \frac{6}{11}$$
$$n = \frac{-4}{22} = -\frac{2}{11}$$`,
        0.8,
      ],
      [
        "Check the answer",
        x`$$l^2+m^2+n^2 = \frac{81}{121}+\frac{36}{121}+\frac{4}{121}$$
$$= \frac{121}{121} = 1$$
The sum is $1$. So the answer is right.`,
        1,
      ],
    ),
  ],
  "4": [
    detail(
      [
        [
          x`x_2-x_1,\ \ y_2-y_1,\ \ z_2-z_1`,
          "Direction ratios of the line from one point to the next: end minus start.",
        ],
        [
          x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
          "If the three fractions are equal, the directions are the same.",
        ],
      ],
      [
        ["A, B, C", "names of the three points"],
        ["a_1, b_1, c_1", "direction ratios of $BC$"],
        ["a_2, b_2, c_2", "direction ratios of $AB$"],
      ],
      [
        "What does collinear mean?",
        "Collinear means: **all points lie on one straight line**, like three beads on one stretched thread. Give the points names.\n$$A(2,3,4)$$\n$$B(-1,-2,1)$$\n$$C(5,8,7)$$",
        0,
      ],
      [
        "Our plan",
        "First find the direction from $A$ to $B$. Then find the direction from $B$ to $C$. If both directions are the same, all three points are on one line.",
        0.1,
      ],
      [
        "Direction from A to B",
        subtractText("AB", [2, 3, 4], [-1, -2, 1]),
        0.3,
      ],
      [
        "Direction from B to C",
        `Minus a minus number means plus.
${subtractText("BC", [-1, -2, 1], [5, 8, 7])}`,
        0.5,
      ],
      [
        "Compare the two directions",
        x`Divide each number of $BC$ by the number of $AB$ that stands at the same place.
$$\frac{6}{-3} = -2$$
$$\frac{10}{-5} = -2$$
$$\frac{6}{-3} = -2$$
We get the same number $-2$ three times. So $AB$ and $BC$ are parallel.`,
        0.75,
      ],
      [
        "Why is it one line?",
        "Two parallel lines can still be apart, like railway tracks. But here the point $B$ is on **both** lines. Parallel lines with a common point are one and the same line. So $A,\\ B$ and $C$ are collinear.",
        1,
      ],
    ),
    detail(
      [
        [
          x`\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}`,
          "Distance of two points: subtract, square, add, take the root.",
        ],
      ],
      [
        ["A, B, C", "names of the three points"],
        ["AB", "distance from $A$ to $B$. In the same way $BC$ and $AC$"],
      ],
      [
        "The idea",
        "Three towns stand on one straight road. Then the two short ways together are exactly as long as the long way. We test this with $A(2,3,4),\\ B(-1,-2,1)$ and $C(5,8,7)$.",
        0,
      ],
      [
        "Distance AB",
        `End minus start gives $-3,\\ -5,\\ -3$.
${lengthText("AB", [-3, -5, -3])}`,
        0.2,
      ],
      [
        "Distance BC",
        `End minus start gives $6,\\ 10,\\ 6$.
${lengthText("BC", [6, 10, 6])}`,
        0.4,
      ],
      [
        "Distance AC",
        `End minus start gives $3,\\ 5,\\ 3$.
${lengthText("AC", [3, 5, 3])}`,
        0.6,
      ],
      [
        "Add the two short distances",
        x`One $\sqrt{43}$ and one more $\sqrt{43}$ are two of them.
$$AB+AC = \sqrt{43}+\sqrt{43} = 2\sqrt{43}$$`,
        0.8,
      ],
      [
        "Compare with the long distance",
        x`$$BC = 2\sqrt{43}$$
$$AB+AC = BC$$
The two short ways together are the long way. So $A$ lies on the straight line between $B$ and $C$. The points are collinear.`,
        1,
      ],
    ),
  ],
  "5": [
    detail(
      [
        [
          x`x_2-x_1,\ \ y_2-y_1,\ \ z_2-z_1`,
          "Direction ratios of a side: end minus start.",
        ],
        [
          x`\text{length} = \sqrt{a^2+b^2+c^2}`,
          "Square the numbers, add them, take the root.",
        ],
        [
          x`l = \frac{a}{\text{length}},\quad m = \frac{b}{\text{length}},\quad n = \frac{c}{\text{length}}`,
          "Divide each ratio by the length.",
        ],
      ],
      [
        ["A, B, C", "the three corners of the triangle"],
        ["a, b, c", "direction ratios of a side"],
        LMN,
      ],
      [
        "What do we need?",
        "A triangle has three sides: $AB,\\ BC$ and $CA$. For each side we do the same three small jobs: **subtract, find the length, divide**. Give the corners names.\n$$A(3,5,-4)$$\n$$B(-1,1,2)$$\n$$C(-5,-5,-2)$$",
        0,
      ],
      ...sideLines("AB", A, B, 0.2),
      ...sideLines("BC", B, C, 0.5),
      ...sideLines("CA", C, A, 0.8),
      [
        "What if I go the other way?",
        "If you go from $B$ to $A$, all three signs change. That is also correct, because a line has two opposite directions.",
        1,
      ],
    ),
  ],
};
