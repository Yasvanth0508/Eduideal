import type { Pattern } from "../shared/exercises";

const x = String.raw;
const CORNERS = x`\text{best } Z = \text{best corner value}`;

export const patterns121: Pattern[] = [
  {
    name: "Closed region: one best corner",
    spot: [
      "“Maximise” or “Minimise” with rules like $x+2y \\le 10$",
      "All rules have $\\le$, so the region is closed around the origin",
    ],
    rule: CORNERS,
    example: x`Maximise $Z = 3x+2y$, $x+2y \le 10$, $3x+y \le 15$`,
    steps: [
      [
        "Draw each line with two points: x = 0 and y = 0.",
        "(0,5),(10,0)\\ \\text{ and }\\ (0,15),(5,0)",
      ],
      ["Test the origin to find the allowed side.", x`0 \le 10,\ \ 0 \le 15`],
      ["Calculate where the lines meet.", "(4,3)"],
      ["Put every corner into Z.", "0,\\ 15,\\ 18,\\ 10"],
      ["Take the largest (or the smallest).", "Z = 18"],
    ],
    answer: x`Maximum $Z = 18$ at $(4,3)$`,
    trap: "Do not forget the corners **on the axes** and the origin.",
    questions: [1, 2, 3, 5],
  },
  {
    name: "Open region: make the extra test",
    spot: [
      "Rules with $\\ge$, like $x+3y \\ge 3$",
      "The region goes on without end",
    ],
    rule: x`px+qy < m\ \text{ or }\ px+qy > M`,
    example: x`Minimise $Z = 3x+5y$, $x+3y \ge 3$, $x+y \ge 2$`,
    steps: [
      [
        "Find the corners as always.",
        x`(3,0),\ \left(\frac32,\frac12\right),\ (0,2)`,
      ],
      ["Calculate Z at each corner.", "9,\\ 7,\\ 10"],
      ["Take the best corner value.", "m = 7"],
      ["Extra test: does the better side touch the region?", x`3x+5y < 7`],
      [
        "No common point: it is the answer. Common points: there is no answer.",
        x`\text{no common point}`,
      ],
    ],
    answer: x`Minimum $Z = 7$ at $\left(\dfrac32,\dfrac12\right)$`,
    trap: "In question 9 the extra test **fails**: there are common points, so there is no maximum.",
    questions: [4, 6, 9],
  },
  {
    name: "Two corners with the same best value",
    spot: [
      "“Show that the minimum occurs at more than two points”",
      "Two corners give the same largest or smallest $Z$",
    ],
    rule: x`Z(A) = Z(B)\ \Rightarrow\ Z\text{ same on } AB`,
    example: x`$Z = x+2y$ with the corners $(6,0)$ and $(0,3)$`,
    steps: [
      ["Calculate Z at both corners.", "6+0 = 6\\ \\text{ and }\\ 0+6 = 6"],
      [
        "Both are best: take the whole edge between them.",
        "(6,0)\\ \\text{ to }\\ (0,3)",
      ],
      ["Check with a point of the edge.", "2+2\\times 2 = 6"],
    ],
    answer: x`Minimum $Z = 6$ at **all points** of the line segment joining $(6,0)$ and $(0,3)$`,
    trap: "Write “at all points of the line segment”. Only two corners are not the full answer.",
    questions: [6, 7, 8],
  },
  {
    name: "A line through the origin",
    spot: [
      "A rule like $x-2y \\ge 0$ or $2x-y \\le 0$",
      "The number on the right is 0",
    ],
    rule: x`x-2y \ge 0\ \Leftrightarrow\ x \ge 2y`,
    example: x`$x-2y \ge 0$`,
    steps: [
      ["Write the line with y or x alone.", "x = 2y"],
      ["Find a second point.", "y = 20,\\ \\ x = 40"],
      ["Test a point that is not on the line.", x`(60,0):\ 60-0 = 60`],
      ["Is the rule true there? Then take this side.", x`60 \ge 0`],
    ],
    answer: "We need the side of the point $(60,0)$, below the line.",
    trap: "Do not test the **origin** here. It lies on the line and tells you nothing.",
    questions: [7, 8],
  },
  {
    name: "No common region",
    spot: [
      "Two rules that fight each other",
      "Parallel lines with the allowed sides facing away",
    ],
    rule: x`\text{no feasible region}\ \Rightarrow\ \text{no answer}`,
    example: x`$x-y \le -1$ and $-x+y \le 0$`,
    steps: [
      ["Write the first rule for y.", x`y \ge x+1`],
      ["Write the second rule for y.", x`y \le x`],
      ["Compare them.", x`y \ge x+1\ \text{ and }\ y \le x`],
      ["Both together are impossible.", x`x+1 \le x`],
    ],
    answer: "There is no feasible region, so there is no maximum value.",
    trap: "Do not calculate $Z$ at the point where a line meets the axis. It is **not** a corner of a region.",
    questions: [10],
  },
];
