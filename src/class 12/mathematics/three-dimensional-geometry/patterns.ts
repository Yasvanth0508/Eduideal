import type { Pattern } from "../shared/exercises";

const x = String.raw;
const GAP = x`d = \left|\frac{(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)}{|\vec b_1\times\vec b_2|}\right|`;
const ZERO = "a_1a_2+b_1b_2+c_1c_2 = 0";

export const patterns111: Pattern[] = [
  {
    name: "Angles given, find the direction cosines",
    spot: [
      "“makes angles 90°, 135°, 45° with the axes”",
      "“find its direction cosines”",
    ],
    rule: x`l = \cos\alpha,\quad m = \cos\beta,\quad n = \cos\gamma`,
    example: x`Angles $90^\circ,\ 135^\circ,\ 45^\circ$`,
    steps: [
      [
        "Take the cosine of each angle, in the order x, y, z.",
        x`\cos 90^\circ,\ \cos 135^\circ,\ \cos 45^\circ`,
      ],
      ["Write the values.", x`0,\ -\frac{1}{\sqrt2},\ \frac{1}{\sqrt2}`],
      ["Check: the squares add up to 1.", x`0+\frac12+\frac12 = 1`],
    ],
    answer: x`$0,\ -\dfrac{1}{\sqrt2},\ \dfrac{1}{\sqrt2}$`,
    trap: x`An angle bigger than $90^\circ$ has a **negative** cosine.`,
    questions: [1],
  },
  {
    name: "Equal angles with the axes",
    spot: [
      "“makes equal angles with the coordinate axes”",
      "No numbers are given",
    ],
    rule: "l^2+m^2+n^2 = 1",
    example: "Equal angles with all three axes",
    steps: [
      ["Write one letter for all three cosines.", "l = m = n"],
      ["Put it into the rule.", "3l^2 = 1"],
      ["Take the root with plus and minus.", x`l = \pm\frac{1}{\sqrt3}`],
    ],
    answer: x`$\pm\dfrac{1}{\sqrt3},\ \pm\dfrac{1}{\sqrt3},\ \pm\dfrac{1}{\sqrt3}$`,
    trap: x`Do not forget the $\pm$. The three signs are the same: all plus or all minus.`,
    questions: [2],
  },
  {
    name: "Ratios given, find the cosines",
    spot: ["“has the direction ratios −18, 12, −4”", "“direction cosines”"],
    rule: x`l = \frac{a}{\sqrt{a^2+b^2+c^2}}`,
    example: x`Direction ratios $-18,\ 12,\ -4$`,
    steps: [
      ["Square the three numbers and add.", "324+144+16 = 484"],
      ["Take the root. This is the length.", x`\sqrt{484} = 22`],
      [
        "Divide each ratio by the length.",
        x`\frac{-18}{22},\ \frac{12}{22},\ \frac{-4}{22}`,
      ],
      [
        "Make the fractions small.",
        x`-\frac{9}{11},\ \frac{6}{11},\ -\frac{2}{11}`,
      ],
    ],
    answer: x`$-\dfrac{9}{11},\ \dfrac{6}{11},\ -\dfrac{2}{11}$`,
    trap: "The minus sign stays in the answer. It goes away only in the square.",
    questions: [3],
  },
  {
    name: "Show that three points are on one line",
    spot: ["“Show that the points … are collinear”", "Three points are given"],
    rule: x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
    example: x`$A(2,3,4),\ B(-1,-2,1),\ C(5,8,7)$`,
    steps: [
      ["Find AB: end minus start.", "-3,\\ -5,\\ -3"],
      ["Find BC in the same way.", "6,\\ 10,\\ 6"],
      [
        "Divide in pairs. All three must be equal.",
        x`\frac{6}{-3} = \frac{10}{-5} = \frac{6}{-3} = -2`,
      ],
      [
        "Write: AB and BC are parallel and share the point B.",
        x`AB \parallel BC`,
      ],
    ],
    answer: "The points are collinear.",
    trap: "Do not stop at “parallel”. Say also that both have the **common point B**.",
    questions: [4],
  },
  {
    name: "Points given, find the cosines of a side",
    spot: [
      "“direction cosines of the sides of the triangle”",
      "Corners (vertices) are given",
    ],
    rule: x`\frac{x_2-x_1}{PQ},\ \ \frac{y_2-y_1}{PQ},\ \ \frac{z_2-z_1}{PQ}`,
    example: x`Side $AB$ with $A(3,5,-4),\ B(-1,1,2)$`,
    steps: [
      ["Subtract: end minus start.", "-4,\\ -4,\\ 6"],
      ["Find the length.", x`\sqrt{16+16+36} = \sqrt{68} = 2\sqrt{17}`],
      [
        "Divide by the length.",
        x`\frac{-2}{\sqrt{17}},\ \frac{-2}{\sqrt{17}},\ \frac{3}{\sqrt{17}}`,
      ],
      ["Do the same for the other sides.", x`BC,\ \ CA`],
    ],
    answer: x`$AB:\ \dfrac{-2}{\sqrt{17}},\ \dfrac{-2}{\sqrt{17}},\ \dfrac{3}{\sqrt{17}}$`,
    trap: "Take the brackets seriously: $1-5 = -4$, but $2-(-4) = 6$.",
    questions: [5],
  },
];

export const patterns112: Pattern[] = [
  {
    name: "Show that lines are perpendicular",
    spot: [
      "“Show that the lines are perpendicular”",
      "“mutually perpendicular”, “at right angles”",
    ],
    rule: ZERO,
    example: x`Directions $7,\ -5,\ 1$ and $1,\ 2,\ 3$`,
    steps: [
      [
        "Find the direction of each line. From two points: end minus start.",
        "7,\\ -5,\\ 1\\ \\text{ and }\\ 1,\\ 2,\\ 3",
      ],
      ["Multiply in pairs.", "7,\\ -10,\\ 3"],
      ["Add. The sum must be 0.", "7-10+3 = 0"],
    ],
    answer: "The lines are perpendicular.",
    trap: "For three lines you must test all **three pairs**.",
    questions: [1, 2, 11],
  },
  {
    name: "Show that lines are parallel",
    spot: [
      "“Show that the line … is parallel to the line …”",
      "Two points of each line are given",
    ],
    rule: x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
    example: x`$(4,7,8),(2,3,4)$ and $(-1,-2,1),(1,2,5)$`,
    steps: [
      ["Direction of line 1: end minus start.", "-2,\\ -4,\\ -4"],
      ["Direction of line 2.", "2,\\ 4,\\ 4"],
      [
        "Divide in pairs. All three must be equal.",
        x`\frac{-2}{2} = \frac{-4}{4} = \frac{-4}{4} = -1`,
      ],
    ],
    answer: "The lines are parallel.",
    trap: "Perpendicular: multiply and add. Parallel: **divide** and compare. Do not mix them up.",
    questions: [3],
  },
  {
    name: "Write the equation of a line",
    spot: [
      "“Find the equation of the line which passes through the point …”",
      "“parallel to the vector” or “in the direction”",
    ],
    rule: x`\vec r = \vec a+\lambda\vec b`,
    example: x`Point $(1,2,3)$, parallel to $3\hat i+2\hat j-2\hat k$`,
    steps: [
      ["The point gives a.", x`\vec a = \hat i+2\hat j+3\hat k`],
      [
        "The parallel vector or line gives b.",
        x`\vec b = 3\hat i+2\hat j-2\hat k`,
      ],
      [
        "Put both into the formula.",
        x`(\hat i+2\hat j+3\hat k)+\lambda(3\hat i+2\hat j-2\hat k)`,
      ],
      [
        "Cartesian form: point above, direction below.",
        x`\frac{x-1}{3} = \frac{y-2}{2} = \frac{z-3}{-2}`,
      ],
    ],
    answer: x`$\vec r = \hat i+2\hat j+3\hat k+\lambda(3\hat i+2\hat j-2\hat k)$`,
    trap: x`If a parallel **line** is given, take only its direction. Its point belongs to the other line.`,
    questions: [4, 5, 6],
  },
  {
    name: "Change the form of a line",
    spot: [
      "“The cartesian equation is … Write its vector form”",
      "“in vector and in cartesian form”",
    ],
    rule: x`\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}`,
    example: x`$\dfrac{x-5}{3} = \dfrac{y+4}{7} = \dfrac{z-6}{2}$`,
    steps: [
      [
        "Numbers above, with the other sign: the point.",
        x`\vec a = 5\hat i-4\hat j+6\hat k`,
      ],
      [
        "Numbers below, with the same sign: the direction.",
        x`\vec b = 3\hat i+7\hat j+2\hat k`,
      ],
      [
        "Write a + λb.",
        x`(5\hat i-4\hat j+6\hat k)+\lambda(3\hat i+7\hat j+2\hat k)`,
      ],
    ],
    answer: x`$\vec r = 5\hat i-4\hat j+6\hat k+\lambda(3\hat i+7\hat j+2\hat k)$`,
    trap: x`$y+4$ means $y-(-4)$. So the point has $-4$, not $4$.`,
    questions: [5, 7],
  },
  {
    name: "Find the angle between two lines",
    spot: ["“Find the angle between the lines”", "Two lines are given"],
    rule: x`\cos\theta = \left|\frac{\vec b_1\cdot\vec b_2}{|\vec b_1|\,|\vec b_2|}\right|`,
    example: x`Directions $3,\ 2,\ 6$ and $1,\ 2,\ 2$`,
    steps: [
      [
        "Take only the directions. Forget the points.",
        "3,\\ 2,\\ 6\\ \\text{ and }\\ 1,\\ 2,\\ 2",
      ],
      ["Multiply in pairs and add.", "3+4+12 = 19"],
      ["Find both lengths.", x`\sqrt{49} = 7,\ \ \sqrt{9} = 3`],
      ["Divide.", x`\cos\theta = \frac{19}{7\times 3} = \frac{19}{21}`],
    ],
    answer: x`$\theta = \cos^{-1}\left(\dfrac{19}{21}\right)$`,
    trap: x`The angle between lines is acute. If the top is negative, take it **without the minus sign**.`,
    questions: [8, 9],
  },
  {
    name: "Unknown number with a right angle",
    spot: [
      "“Find p so that the lines … are at right angles”",
      "A letter such as p stands below the fraction lines",
    ],
    rule: ZERO,
    example: x`$\dfrac{1-x}{3} = \dfrac{7y-14}{2p} = \dfrac{z-3}{2}$ and $\dfrac{7-7x}{3p} = \dfrac{y-5}{1} = \dfrac{6-z}{5}$`,
    steps: [
      [
        "Clean each part until only x, y or z stands in front.",
        x`\frac{1-x}{3} = \frac{x-1}{-3}`,
      ],
      ["Read the ratios of line 1.", x`-3,\ \frac{2p}{7},\ 2`],
      ["Read the ratios of line 2.", x`-\frac{3p}{7},\ 1,\ -5`],
      [
        "Multiply in pairs, add, write = 0.",
        x`\frac{9p}{7}+\frac{2p}{7}-10 = 0`,
      ],
      ["Solve for the letter.", x`11p = 70`],
    ],
    answer: x`$p = \dfrac{70}{11}$`,
    trap: x`Never read the ratios from $1-x$ or $7y-14$. **Clean first**, then read.`,
    questions: [10],
  },
  {
    name: "Shortest distance of two lines",
    spot: ["“Find the shortest distance between the lines”"],
    rule: GAP,
    example: x`$\vec a_1 = (1,2,1),\ \vec b_1 = (1,-1,1)$, $\vec a_2 = (2,-1,-1),\ \vec b_2 = (2,1,2)$`,
    steps: [
      [
        "Read the point and the direction of each line. Subtract the points.",
        x`\vec a_2-\vec a_1 = (1,-3,-2)`,
      ],
      [
        "Cross product of the directions.",
        x`\vec b_1\times\vec b_2 = (-3,0,3)`,
      ],
      ["Its length goes to the bottom.", x`\sqrt{9+0+9} = 3\sqrt2`],
      ["Dot product goes to the top.", "-3+0-6 = -9"],
      [
        "Divide, without the minus sign.",
        x`d = \frac{9}{3\sqrt2} = \frac{3\sqrt2}{2}`,
      ],
    ],
    answer: x`$d = \dfrac{3\sqrt2}{2}$ units`,
    trap: x`The middle part of the cross product has an **extra minus sign**. With $t$ and $s$ in the brackets, first sort into $\vec a+t\vec b$.`,
    questions: [12, 13, 14, 15],
  },
];

export const patternsMisc11: Pattern[] = [
  {
    name: "Angle with letters",
    spot: [
      "“direction ratios are a, b, c and b − c, c − a, a − b”",
      "Letters in place of numbers",
    ],
    rule: ZERO,
    example: x`Ratios $a,\ b,\ c$ and $b-c,\ c-a,\ a-b$`,
    steps: [
      ["Multiply in pairs and add.", "a(b-c)+b(c-a)+c(a-b)"],
      ["Open the brackets.", "ab-ac+bc-ab+ac-bc"],
      ["Cancel plus and minus.", "= 0"],
      ["Sum 0 means a right angle.", x`\theta = 90^\circ`],
    ],
    answer: x`$\theta = 90^\circ$`,
    trap: "$ba$ and $ab$ are the same. Write all letters in the same order, then you see what cancels.",
    questions: [1],
  },
  {
    name: "Line along an axis",
    spot: ["“parallel to x-axis”", "“passing through the origin”"],
    rule: x`x\text{-axis}:\ 1,0,0,\quad y\text{-axis}:\ 0,1,0,\quad z\text{-axis}:\ 0,0,1`,
    example: x`Parallel to the $x$-axis, through the origin`,
    steps: [
      ["Write the point.", "(0,0,0)"],
      ["Write the direction of the axis.", "1,\\ 0,\\ 0"],
      [
        "Point above, direction below.",
        x`\frac{x}{1} = \frac{y}{0} = \frac{z}{0}`,
      ],
    ],
    answer: x`$\dfrac{x}{1} = \dfrac{y}{0} = \dfrac{z}{0}$`,
    trap: "A $0$ below is allowed here. It means: this coordinate does not change.",
    questions: [2],
  },
  {
    name: "Unknown number with a right angle",
    spot: ["“lines … are perpendicular, find the value of k”"],
    rule: ZERO,
    example: x`Ratios $-3,\ 2k,\ 2$ and $3k,\ 1,\ -5$`,
    steps: [
      [
        "Read both lists of ratios.",
        "-3,\\ 2k,\\ 2\\ \\text{ and }\\ 3k,\\ 1,\\ -5",
      ],
      ["Multiply in pairs, add, write = 0.", "-9k+2k-10 = 0"],
      ["Solve for the letter.", "-7k = 10"],
    ],
    answer: x`$k = -\dfrac{10}{7}$`,
    trap: "The sign: $-7k = 10$ gives a **negative** $k$.",
    questions: [3],
  },
  {
    name: "Shortest distance of two lines",
    spot: ["“Find the shortest distance between lines”"],
    rule: GAP,
    example: x`$\vec a_1 = (6,2,2),\ \vec b_1 = (1,-2,2)$, $\vec a_2 = (-4,0,-1),\ \vec b_2 = (3,-2,-2)$`,
    steps: [
      ["Subtract the points.", x`\vec a_2-\vec a_1 = (-10,-2,-3)`],
      ["Cross product of the directions.", x`\vec b_1\times\vec b_2 = (8,8,4)`],
      ["Its length goes to the bottom.", x`\sqrt{64+64+16} = 12`],
      ["Dot product goes to the top.", "-80-16-12 = -108"],
      ["Divide, without the minus sign.", x`d = \frac{108}{12} = 9`],
    ],
    answer: x`$d = 9$ units`,
    trap: x`A missing letter means $0$: $-4\hat i-\hat k$ is $(-4,\ 0,\ -1)$.`,
    questions: [4],
  },
  {
    name: "Line at right angles to two lines",
    spot: [
      "“passing through the point … and perpendicular to the two lines”",
      "A point and **two** other lines are given",
    ],
    rule: x`\vec b = \vec b_1\times\vec b_2`,
    example: x`Point $(1,2,-4)$, directions $3,-16,7$ and $3,8,-5$`,
    steps: [
      [
        "Read the two directions below the fraction lines.",
        "(3,-16,7),\\ (3,8,-5)",
      ],
      ["Take the cross product.", "(24,\\ 36,\\ 72)"],
      ["Divide by a common number.", "(2,\\ 3,\\ 6)"],
      [
        "Use the given point and this direction.",
        x`(\hat i+2\hat j-4\hat k)+\lambda(2\hat i+3\hat j+6\hat k)`,
      ],
    ],
    answer: x`$\vec r = \hat i+2\hat j-4\hat k+\lambda(2\hat i+3\hat j+6\hat k)$`,
    trap: "The two given lines have points too. Do not use them. Use only **the given point**.",
    questions: [5],
  },
];
