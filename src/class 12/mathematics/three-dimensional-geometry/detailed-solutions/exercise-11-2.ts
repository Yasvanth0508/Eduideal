import { detail, type Details, type Line } from "../../shared/exercises";
import type { Vec } from "../../shared/space";
import {
  angleDetail,
  gapDetail,
  plus,
  RATIOS,
  readVector,
  RIGHT_ANGLE,
  rightAngleLines,
  rows,
  subtractText,
  times,
} from "./steps";

const x = String.raw;
const FROM_POINTS: [string, string] = [
  x`x_2-x_1,\ \ y_2-y_1,\ \ z_2-z_1`,
  "Direction ratios of a line through two points: end minus start.",
];
const VECTOR_FORM: [string, string] = [
  x`\vec r = \vec a+\lambda\vec b`,
  "Start at the point a, then go along the direction b.",
];
const CARTESIAN_FORM: [string, string] = [
  x`\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}`,
  "Point above the line, direction below the line.",
];
const R: [string, string] = [x`\vec r`, "position of any point of the line"];
const A: [string, string] = [x`\vec a`, "position of the point that we know"];
const B: [string, string] = [x`\vec b`, "direction of the line"];
const LAMBDA: [string, string] = [
  x`\lambda`,
  "any real number (say: lambda). It moves the point along the line",
];

const three: Vec[] = [
  [12, -3, -4],
  [4, 12, 3],
  [3, -4, 12],
];
/** One pair of the three lines of question 1. */
const pairLine = (i: number, j: number, at: number): Line => {
  const [p, q] = [three[i], three[j]];
  const parts = p.map((part, k) => part * q[k]);
  return [
    `Line ${i + 1} and line ${j + 1}`,
    `Multiply the top numbers in pairs.
${rows(...parts.map((part, k) => `${times(p[k], q[k])} = ${part}`))}
Add them. Each product has $13\\times 13 = 169$ at the bottom.
${rows(x`\frac{${plus(parts)}}{169} = \frac{0}{169} = 0`)}
The sum is $0$: right angle.`,
    at,
  ];
};
/** Point and direction of a line in cartesian form. */
const readFraction = (
  which: 0 | 1,
  [px, py, pz]: Vec,
  d: Vec,
  at: number,
): Line => [
  `Read the ${["first", "second"][which]} line`,
  x`Above we read the point. Take each number with the **other sign**, because the form is $x-x_1$. Below we read the direction.
$$\vec a_${which + 1}:\ (${px},\ ${py},\ ${pz})$$
$$\vec b_${which + 1}:\ (${d.join(",\\ ")})$$`,
  at,
];

export const details112: Details = {
  "1": [
    detail(
      [
        [
          "l_1l_2+m_1m_2+n_1n_2 = 0",
          "Multiply in pairs and add. If the result is 0, the lines are perpendicular.",
        ],
      ],
      [
        ["l_1, m_1, n_1", "direction cosines of one line"],
        ["l_2, m_2, n_2", "direction cosines of the other line"],
      ],
      [
        "What do we have to show?",
        "“Mutually perpendicular” means: **each** line makes a right angle with **each** other line. Look at a corner of your room. The three edges there are like this.",
        0,
      ],
      [
        "How many tests?",
        "Three lines give three pairs: line 1 with line 2, line 2 with line 3, and line 3 with line 1. So we do the same test three times.",
        0.2,
      ],
      pairLine(0, 1, 0),
      pairLine(1, 2, 0.5),
      pairLine(2, 0, 1),
      [
        "Say the result",
        "All three sums are $0$. So every pair of lines makes a right angle. The three lines are mutually perpendicular.",
        1,
      ],
    ),
  ],
  "2": [
    detail(
      [FROM_POINTS, RIGHT_ANGLE],
      [
        [
          "(x_1, y_1, z_1),\\ (x_2, y_2, z_2)",
          "start point and end point on a line",
        ],
        ...RATIOS,
      ],
      [
        "Our plan",
        "First find the direction of each line. Then multiply in pairs and add. If we get $0$, the lines are perpendicular. Give the points names.\n$$A(1,-1,2),\\ B(3,4,-2)$$\n$$C(0,3,2),\\ D(3,5,6)$$",
        0,
      ],
      [
        "Direction of the first line",
        `Minus a minus number means plus.
${subtractText("AB", [1, -1, 2], [3, 4, -2])}`,
        0.25,
      ],
      [
        "Direction of the second line",
        subtractText("CD", [0, 3, 2], [3, 5, 6]),
        0.5,
      ],
      ...rightAngleLines([2, 5, -4], [3, 2, 4], [0.75, 1]),
    ),
  ],
  "3": [
    detail(
      [
        FROM_POINTS,
        [
          x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
          "If the three fractions are equal, the lines are parallel.",
        ],
      ],
      [
        [
          "(x_1, y_1, z_1),\\ (x_2, y_2, z_2)",
          "start point and end point on a line",
        ],
        ...RATIOS,
      ],
      [
        "What does parallel mean?",
        "Parallel lines point the same way, like railway tracks. So we find both directions and compare them. Give the points names.\n$$A(4,7,8),\\ B(2,3,4)$$\n$$C(-1,-2,1),\\ D(1,2,5)$$",
        0,
      ],
      [
        "Direction of the first line",
        subtractText("AB", [4, 7, 8], [2, 3, 4]),
        0.25,
      ],
      [
        "Direction of the second line",
        `Minus a minus number means plus.
${subtractText("CD", [-1, -2, 1], [1, 2, 5])}`,
        0.5,
      ],
      [
        "Divide the numbers in pairs",
        x`$$\frac{-2}{2} = -1$$
$$\frac{-4}{4} = -1$$
$$\frac{-4}{4} = -1$$`,
        0.75,
      ],
      [
        "Say the result",
        "All three fractions are the same number $-1$. So the lines are parallel. The minus sign only means: we walked along one line forwards and along the other line backwards.",
        1,
      ],
    ),
  ],
  "4": [
    detail(
      [VECTOR_FORM],
      [R, A, B, LAMBDA],
      [
        "What do we need?",
        "To draw a straight line you need a place to start and a way to go. In maths: **one point** $\\vec a$ and **one direction** $\\vec b$.",
        -1,
      ],
      [
        "The point as a vector",
        x`The point is $(1,2,3)$. Put $\hat i,\ \hat j,\ \hat k$ behind the three numbers.
$$\vec a = 1\hat i+2\hat j+3\hat k$$
$$= \hat i+2\hat j+3\hat k$$`,
        0,
      ],
      [
        "The direction",
        x`Our line is parallel to the given vector. Parallel means the same direction. So we take this vector.
$$\vec b = 3\hat i+2\hat j-2\hat k$$`,
        1,
      ],
      [
        "Put both into the formula",
        x`$$\vec r = \vec a+\lambda\vec b$$
$$\vec r = (\hat i+2\hat j+3\hat k)+\lambda(3\hat i+2\hat j-2\hat k)$$`,
        1,
      ],
      [
        "Try it: λ = 0",
        x`$0$ times the direction is nothing. So we stay at the start.
$$\vec r = \hat i+2\hat j+3\hat k$$
This is the point $(1,2,3)$. It is on the line, as it should be.`,
        0,
      ],
      [
        "Try it: λ = 1",
        x`Now go one full direction arrow.
$$1+3 = 4$$
$$2+2 = 4$$
$$3-2 = 1$$
We are at the point $(4,4,1)$. Each number $\lambda$ gives one more point of the line.`,
        1,
      ],
    ),
  ],
  "5": [
    detail(
      [VECTOR_FORM, CARTESIAN_FORM],
      [
        R,
        A,
        B,
        LAMBDA,
        ["x, y, z", "coordinates of any point of the line"],
        ["(x_1, y_1, z_1)", "the known point"],
        ["a, b, c", "the direction ratios"],
      ],
      [
        "What do we have to write?",
        "The same line in two ways: once with vectors and once with $x,\\ y,\\ z$. It is like one sentence in two languages.",
        -1,
      ],
      [
        "Read the point and the direction",
        x`Both are given in the question.
$$\vec a = 2\hat i-\hat j+4\hat k$$
$$\vec b = \hat i+2\hat j-\hat k$$`,
        0,
      ],
      [
        "First answer: vector form",
        x`Put them into $\vec r = \vec a+\lambda\vec b$.
$$\vec r = (2\hat i-\hat j+4\hat k)+\lambda(\hat i+2\hat j-\hat k)$$`,
        1,
      ],
      [
        "Write x, y and z",
        x`Take the numbers of $\hat i$ for $x$, of $\hat j$ for $y$, of $\hat k$ for $z$.
$$x = 2+1\times\lambda = 2+\lambda$$
$$y = -1+2\times\lambda = -1+2\lambda$$
$$z = 4+(-1)\times\lambda = 4-\lambda$$`,
        1,
      ],
      [
        "Find λ from each line",
        x`$$x-2 = \lambda\ \Rightarrow\ \lambda = \frac{x-2}{1}$$
$$y+1 = 2\lambda\ \Rightarrow\ \lambda = \frac{y+1}{2}$$
$$z-4 = -\lambda\ \Rightarrow\ \lambda = \frac{z-4}{-1}$$`,
        1.5,
      ],
      [
        "Second answer: cartesian form",
        x`All three are the same number $\lambda$. So they are equal.
$$\frac{x-2}{1} = \frac{y+1}{2} = \frac{z-4}{-1}$$`,
        2,
      ],
      [
        "Check with the point",
        x`Put $(2,-1,4)$ into the cartesian form.
$$\frac{2-2}{1} = \frac{-1+1}{2} = \frac{4-4}{-1} = 0$$
All three are equal. So the point is on the line.`,
        0,
      ],
    ),
  ],
  "6": [
    detail(
      [CARTESIAN_FORM],
      [
        ["(x_1, y_1, z_1)", "the point of the new line: $(-2,4,-5)$"],
        ["a, b, c", "direction ratios of the new line"],
      ],
      [
        "What do we need?",
        "We need **a point** and **a direction** for the new line. The point is given. The direction comes from the other line, because the two lines are parallel.",
        0,
      ],
      [
        "Read the direction",
        x`Look at the numbers **below** the fraction lines of the given line.
$$\frac{x+3}{3} = \frac{y-4}{5} = \frac{z+8}{6}$$
$$a = 3,\quad b = 5,\quad c = 6$$
Parallel lines have the same direction, so the new line has them too.`,
        0,
      ],
      [
        "Do not take the wrong point",
        "The numbers above belong to a point of the **given** line. We do not need them. We take our own point.\n$$x_1 = -2,\\quad y_1 = 4,\\quad z_1 = -5$$",
        0.4,
      ],
      [
        "Calculate the parts above",
        x`Minus a minus number means plus.
$$x-(-2) = x+2$$
$$y-4 = y-4$$
$$z-(-5) = z+5$$`,
        0.7,
      ],
      [
        "Write the equation",
        x`$$\frac{x+2}{3} = \frac{y-4}{5} = \frac{z+5}{6}$$`,
        1,
      ],
    ),
  ],
  "7": [
    detail(
      [CARTESIAN_FORM, VECTOR_FORM],
      [
        ["(x_1, y_1, z_1)", "a point of the line. It gives $\\vec a$"],
        ["a, b, c", "the direction ratios. They give $\\vec b$"],
        R,
        LAMBDA,
      ],
      [
        "What do we need?",
        x`For the vector form $\vec r = \vec a+\lambda\vec b$ we need the point $\vec a$ and the direction $\vec b$. Both are hidden in the given equation.`,
        -0.8,
      ],
      [
        "Find the point (above)",
        x`The formula has $x-x_1$. So take each number with the **other sign**.
$$x-5\ \Rightarrow\ x_1 = 5$$
$$y+4 = y-(-4)\ \Rightarrow\ y_1 = -4$$
$$z-6\ \Rightarrow\ z_1 = 6$$`,
        0,
      ],
      [
        "Write the point as a vector",
        x`$$\vec a = 5\hat i-4\hat j+6\hat k$$`,
        0,
      ],
      [
        "Find the direction (below)",
        x`Here the sign does **not** change. Below stand $3,\ 7$ and $2$.
$$\vec b = 3\hat i+7\hat j+2\hat k$$`,
        1,
      ],
      [
        "Put both into the formula",
        x`$$\vec r = \vec a+\lambda\vec b$$
$$\vec r = (5\hat i-4\hat j+6\hat k)+\lambda(3\hat i+7\hat j+2\hat k)$$`,
        1.2,
      ],
    ),
  ],
  "8 (i)": [
    angleDetail(
      [3, 2, 6],
      [1, 2, 2],
      x`The direction is the vector **after** $\lambda$ or $\mu$.
$$\vec b_1 = 3\hat i+2\hat j+6\hat k$$
$$\vec b_2 = \hat i+2\hat j+2\hat k$$`,
      {
        text: x`$$\cos\theta = \frac{19}{7\times 3} = \frac{19}{21}$$`,
        round: x`$$\theta = \cos^{-1}\left(\frac{19}{21}\right)$$
A calculator shows about $25.2^\circ$. In the exam you can leave the answer with $\cos^{-1}$.`,
      },
    ),
  ],
  "8 (ii)": [
    angleDetail(
      [1, -1, -2],
      [3, -5, -4],
      x`The direction is the vector **after** $\lambda$ or $\mu$.
$$\vec b_1 = \hat i-\hat j-2\hat k$$
$$\vec b_2 = 3\hat i-5\hat j-4\hat k$$`,
      {
        text: x`$$\cos\theta = \frac{16}{\sqrt6\times 5\sqrt2}$$
Make the bottom simple.
$$\sqrt6\times\sqrt2 = \sqrt{12} = 2\sqrt3$$
$$5\times 2\sqrt3 = 10\sqrt3$$
Divide top and bottom by $2$.
$$\cos\theta = \frac{16}{10\sqrt3} = \frac{8}{5\sqrt3}$$`,
        round: x`$$\theta = \cos^{-1}\left(\frac{8}{5\sqrt3}\right)$$
A calculator shows about $22.5^\circ$.`,
      },
    ),
  ],
  "9 (i)": [
    angleDetail(
      [2, 5, -3],
      [-1, 8, 4],
      x`The numbers **below** the fraction lines give the direction.
$$\vec b_1:\ 2,\ 5,\ -3$$
$$\vec b_2:\ -1,\ 8,\ 4$$`,
      {
        text: x`$$\cos\theta = \frac{26}{\sqrt{38}\times 9} = \frac{26}{9\sqrt{38}}$$`,
        round: x`$$\theta = \cos^{-1}\left(\frac{26}{9\sqrt{38}}\right)$$
A calculator shows about $62.1^\circ$.`,
      },
    ),
  ],
  "9 (ii)": [
    angleDetail(
      [2, 2, 1],
      [4, 1, 8],
      x`The numbers **below** the fraction lines give the direction.
$$\vec b_1:\ 2,\ 2,\ 1$$
$$\vec b_2:\ 4,\ 1,\ 8$$`,
      {
        text: x`$$\cos\theta = \frac{18}{3\times 9} = \frac{18}{27}$$
Divide top and bottom by $9$.
$$\cos\theta = \frac23$$`,
        round: x`$$\theta = \cos^{-1}\left(\frac23\right)$$
A calculator shows about $48.2^\circ$.`,
      },
    ),
  ],
  "10": [
    detail(
      [CARTESIAN_FORM, RIGHT_ANGLE],
      [["p", "the unknown number that we want"], ...RATIOS],
      [
        "Be careful: this is a trap",
        x`We may read the direction ratios only from the clean form $\dfrac{x-x_1}{a}$. Above there must be $x$ alone, with a plus sign and no number before it. Here we see $1-x,\ 7y-14,\ 7-7x$ and $6-z$. So first we clean both lines.`,
        1,
      ],
      [
        "Line 1: clean the x part",
        x`$1-x$ is the same as $-(x-1)$. Move the minus sign to the bottom.
$$\frac{1-x}{3} = \frac{-(x-1)}{3} = \frac{x-1}{-3}$$
First ratio: $-3$.`,
        2,
      ],
      [
        "Line 1: clean the y part",
        x`$7y-14 = 7(y-2)$. Divide top and bottom by $7$.
$$\frac{7(y-2)}{2p} = \frac{y-2}{\frac{2p}{7}}$$
Second ratio: $\dfrac{2p}{7}$. The $z$ part $\dfrac{z-3}{2}$ is already clean. Third ratio: $2$.`,
        2.5,
      ],
      [
        "Line 2: clean the x part",
        x`$7-7x = -7(x-1)$. Divide top and bottom by $-7$.
$$\frac{-7(x-1)}{3p} = \frac{x-1}{-\frac{3p}{7}}$$
First ratio: $-\dfrac{3p}{7}$.`,
        3.5,
      ],
      [
        "Line 2: the other two parts",
        x`$\dfrac{y-5}{1}$ is clean. Second ratio: $1$.
$$\frac{6-z}{5} = \frac{-(z-6)}{5} = \frac{z-6}{-5}$$
Third ratio: $-5$.`,
        4,
      ],
      [
        "Multiply in pairs",
        x`$$(-3)\times\left(-\frac{3p}{7}\right) = \frac{9p}{7}$$
$$\frac{2p}{7}\times 1 = \frac{2p}{7}$$
$$2\times(-5) = -10$$`,
        5,
      ],
      [
        "Add and write = 0",
        x`The lines are at right angles, so the sum must be $0$.
$$\frac{9p}{7}+\frac{2p}{7}-10 = 0$$
$$\frac{11p}{7} = 10$$`,
        5.8,
      ],
      [
        "Find p",
        x`Multiply both sides by $7$.
$$11p = 70$$
Divide both sides by $11$.
$$p = \frac{70}{11}$$`,
        6.36,
      ],
      [
        "Check the answer",
        x`$$\frac{11}{7}\times\frac{70}{11}-10$$
$$= 10-10 = 0$$
The sum is $0$. So the lines make a right angle.`,
        6.36,
      ],
    ),
  ],
  "11": [
    detail(
      [RIGHT_ANGLE],
      RATIOS,
      [
        "What do we have to show?",
        "“Perpendicular” means a right angle of $90^\\circ$, like the corner of a book. There is a quick test for it: multiply the direction ratios in pairs and add. The result must be $0$.",
        0,
      ],
      [
        "Read the direction ratios",
        x`Look at the numbers **below** the fraction lines.
$$a_1 = 7,\quad b_1 = -5,\quad c_1 = 1$$
$$a_2 = 1,\quad b_2 = 2,\quad c_2 = 3$$`,
        0.3,
      ],
      ...rightAngleLines([7, -5, 1], [1, 2, 3], [0.6, 1]),
    ),
  ],
  "12": [
    gapDetail({
      a1: [1, 2, 1],
      b1: [1, -1, 1],
      a2: [2, -1, -1],
      b2: [2, 1, 2],
      read: [
        readVector(0, [1, 2, 1], [1, -1, 1], x`\lambda`, 0.05),
        readVector(1, [2, -1, -1], [2, 1, 2], x`\mu`, 0.1),
      ],
      end: x`Cancel the $3$.
$$d = \frac{9}{3\sqrt2} = \frac{3}{\sqrt2}$$
We do not like a root at the bottom. Multiply top and bottom by $\sqrt2$.
$$d = \frac{3\times\sqrt2}{\sqrt2\times\sqrt2} = \frac{3\sqrt2}{2}$$
This is about $2.12$ units.`,
    }),
    detail(
      [
        [
          x`PQ\cdot\vec b_1 = 0\quad\text{and}\quad PQ\cdot\vec b_2 = 0`,
          "The shortest way makes a right angle with both lines.",
        ],
        [
          x`PQ = \sqrt{a^2+b^2+c^2}`,
          "Length: square the numbers, add them, take the root.",
        ],
      ],
      [
        ["P", "a point of the first line. It moves when $\\lambda$ changes"],
        ["Q", "a point of the second line. It moves when $\\mu$ changes"],
        [x`\lambda,\ \mu`, "two unknown numbers (say: lambda and mu)"],
        [x`\vec b_1,\ \vec b_2`, "directions $(1,-1,1)$ and $(2,1,2)$"],
      ],
      [
        "The idea",
        "Put a bead $P$ on the first line and a bead $Q$ on the second line. Tie them with a rubber band. The band pulls the beads to the places where it is shortest. There it stands at a right angle to both lines.",
        0,
      ],
      [
        "Any point P of line 1",
        x`Start at $(1,2,1)$ and go $\lambda$ times $(1,-1,1)$.
$$P:\ (1+\lambda,\ \ 2-\lambda,\ \ 1+\lambda)$$`,
        0.1,
      ],
      [
        "Any point Q of line 2",
        x`Start at $(2,-1,-1)$ and go $\mu$ times $(2,1,2)$.
$$Q:\ (2+2\mu,\ \ -1+\mu,\ \ -1+2\mu)$$`,
        0.15,
      ],
      [
        "The way from P to Q",
        x`Subtract: $Q$ minus $P$.
$$x:\ 2+2\mu-1-\lambda = 1+2\mu-\lambda$$
$$y:\ -1+\mu-2+\lambda = -3+\mu+\lambda$$
$$z:\ -1+2\mu-1-\lambda = -2+2\mu-\lambda$$`,
        0.3,
      ],
      [
        "Right angle with line 1",
        x`Multiply $PQ$ with $(1,-1,1)$ in pairs and add.
$$(1+2\mu-\lambda)-(-3+\mu+\lambda)$$
$$+(-2+2\mu-\lambda) = 0$$
Numbers: $1+3-2 = 2$. With $\mu$: $2-1+2 = 3$. With $\lambda$: $-1-1-1 = -3$.
$$2+3\mu-3\lambda = 0$$`,
        0.4,
      ],
      [
        "Right angle with line 2",
        x`Multiply $PQ$ with $(2,1,2)$ in pairs and add.
$$2(1+2\mu-\lambda)+(-3+\mu+\lambda)$$
$$+2(-2+2\mu-\lambda) = 0$$
Numbers: $2-3-4 = -5$. With $\mu$: $4+1+4 = 9$. With $\lambda$: $-2+1-2 = -3$.
$$-5+9\mu-3\lambda = 0$$`,
        0.5,
      ],
      [
        "Find μ",
        x`Both equations have $-3\lambda$. Subtract the first from the second, and $\lambda$ goes away.
$$(-5-2)+(9-3)\mu = 0$$
$$6\mu = 7$$
$$\mu = \frac76$$`,
        0.6,
      ],
      [
        "Find λ",
        x`Put $\mu = \dfrac76$ into the first equation.
$$3\lambda = 2+3\times\frac76 = 2+\frac72 = \frac{11}{2}$$
$$\lambda = \frac{11}{6}$$`,
        0.7,
      ],
      [
        "The shortest way PQ",
        x`Put both numbers into the three parts.
$$x:\ 1+\frac{14}{6}-\frac{11}{6} = \frac{9}{6} = \frac32$$
$$y:\ -3+\frac76+\frac{11}{6} = -3+3 = 0$$
$$z:\ -2+\frac{14}{6}-\frac{11}{6} = -\frac{9}{6} = -\frac32$$`,
        0.85,
      ],
      [
        "Its length",
        x`$$d = \sqrt{\left(\frac32\right)^2+0^2+\left(-\frac32\right)^2}$$
$$= \sqrt{\frac94+\frac94} = \sqrt{\frac{18}{4}}$$
$$= \frac{\sqrt{18}}{2} = \frac{3\sqrt2}{2}$$
It is the same answer as with the formula.`,
        1,
      ],
    ),
  ],
  "13": [
    gapDetail({
      a1: [-1, -1, -1],
      b1: [7, -6, 1],
      a2: [3, 5, 7],
      b2: [1, -2, 1],
      read: [
        readFraction(0, [-1, -1, -1], [7, -6, 1], 0.05),
        readFraction(1, [3, 5, 7], [1, -2, 1], 0.1),
      ],
      end: x`Divide top and bottom by $2$.
$$d = \frac{116}{2\sqrt{29}} = \frac{58}{\sqrt{29}}$$
Now $58 = 2\times 29$, and $29 = \sqrt{29}\times\sqrt{29}$. One root cancels.
$$d = \frac{2\times\sqrt{29}\times\sqrt{29}}{\sqrt{29}} = 2\sqrt{29}$$
This is about $10.77$ units.`,
    }),
  ],
  "14": [
    gapDetail({
      a1: [1, 2, 3],
      b1: [1, -3, 2],
      a2: [4, 5, 6],
      b2: [2, 3, 1],
      read: [
        readVector(0, [1, 2, 3], [1, -3, 2], x`\lambda`, 0.05),
        readVector(1, [4, 5, 6], [2, 3, 1], x`\mu`, 0.1),
      ],
      end: x`Divide top and bottom by $3$.
$$d = \frac{9}{3\sqrt{19}} = \frac{3}{\sqrt{19}}$$
This is about $0.69$ units.`,
    }),
  ],
  "15": [
    gapDetail({
      a1: [1, -2, 3],
      b1: [-1, 1, -2],
      a2: [1, -1, -1],
      b2: [1, 2, -2],
      read: [
        [
          "Sort the first line",
          x`Here the point and the direction are mixed. Put the numbers **without** $t$ together, then the numbers **with** $t$.
$$1-t:\ \ \text{number } 1,\ \ t\text{ part } {-1}$$
$$t-2:\ \ \text{number } {-2},\ \ t\text{ part } 1$$
$$3-2t:\ \ \text{number } 3,\ \ t\text{ part } {-2}$$
$$\vec a_1 = \hat i-2\hat j+3\hat k$$
$$\vec b_1 = -\hat i+\hat j-2\hat k$$`,
          0.05,
        ],
        [
          "Sort the second line",
          x`Be careful with $-(2s+1)$. The minus sign goes to both parts: $-2s-1$.
$$s+1:\ \ \text{number } 1,\ \ s\text{ part } 1$$
$$2s-1:\ \ \text{number } {-1},\ \ s\text{ part } 2$$
$$-2s-1:\ \ \text{number } {-1},\ \ s\text{ part } {-2}$$
$$\vec a_2 = \hat i-\hat j-\hat k$$
$$\vec b_2 = \hat i+2\hat j-2\hat k$$`,
          0.1,
        ],
      ],
      end: x`$8$ and $\sqrt{29}$ have nothing in common. So the answer stays as it is.
$$d = \frac{8}{\sqrt{29}}$$
This is about $1.49$ units.`,
    }),
  ],
};
