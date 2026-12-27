import {
  detail,
  solve,
  type Line,
  type Question,
  withModels,
} from "../shared/exercises";
import { skewModel, symModel, turnModel } from "./3d-models/stories";
import {
  blend,
  flip,
  product,
  unit,
  type Entry,
  type Matrix,
} from "../shared/matrix";
import * as board from "./2d-frames/boards";
import * as school from "./2d-frames/school";
import * as data from "./data";
import { blendRow, mat, productRow, size, type Pair } from "./ways";

const x = String.raw;
const TURN: Pair = [x`(A')_{ij} = a_{ji}`, "Transpose: rows become columns."];
const SYM: Pair = [
  "A' = A",
  "Symmetric: the matrix does not change when you turn it.",
];
const SKEW: Pair = [
  "A' = -A",
  "Skew symmetric: every entry gets a minus sign.",
];
const LETTERS: Pair[] = [["A'", "transpose of $A$ (say: A dash)"]];
type Term = [Entry, Matrix];

/** Transpose of one matrix. */
const turnWay = (m: Matrix) =>
  solve(
    "Rows become columns",
    "Write the first row as the first column, the second row as the second column, and so on.",
    [
      [
        "Take the rows",
        m
          .map(
            (row, i) =>
              x`Row ${i + 1}: $${mat([row])}$ becomes column ${i + 1}.`,
          )
          .join("\n\n"),
        m.flat().length - 0.1,
      ],
      ["Write A′", `$$A' = ${mat(flip(m))}$$`, m.flat().length],
    ],
    detail(
      [TURN],
      LETTERS,
      [
        "The idea",
        "Transpose means: turn the matrix so that what was lying is now standing. Rows become columns.",
        0,
      ],
      ...m.map((row, i): Line => [
        `Row ${i + 1}`,
        x`$${mat([row])}$ lies flat. Let it stand up. It is now column ${i + 1}.`,
        (i + 1) * row.length,
      ]),
      [
        "Look at the order",
        x`$A$ was $${size(m)}$. $A'$ is $${size(flip(m))}$. The two numbers have changed places.
$$A' = ${mat(flip(m))}$$`,
        m.flat().length,
      ],
    ),
  );

/** (A ± B)′ = A′ ± B′ */
const ruleWay = (a: Matrix, b: Matrix, sign: 1 | -1, given?: Line) => {
  const op = sign > 0 ? "+" : "-";
  const terms: Term[] = [
    [1, a],
    [sign, b],
  ];
  const turned: Term[] = [
    [1, flip(a)],
    [sign, flip(b)],
  ];
  const n = a.flat().length;
  const sum = blend(...terms);
  return solve(
    "Calculate both sides",
    `Left side: first ${sign > 0 ? "add" : "subtract"}, then turn. Right side: first turn, then ${sign > 0 ? "add" : "subtract"}.`,
    [
      ...(given ? [given] : []),
      [
        "Left side",
        `$$A${op}B = ${mat(sum)}$$\n$$(A${op}B)' = ${mat(flip(sum))}$$`,
        2 * n,
      ],
      [
        "Right side",
        `$$A'${op}B'$$\n$$= ${mat(flip(a))}${op}${mat(flip(b))}$$\n$$= ${mat(blend(...turned))}$$`,
        3 * n,
      ],
      ["Compare", "Both sides are equal. (Verified)", 3 * n],
    ],
    detail(
      [
        [
          `(A${op}B)' = A'${op}B'`,
          "You may turn first or calculate first. The result is the same.",
        ],
        TURN,
      ],
      LETTERS,
      [
        "The idea",
        "“Verify” means: calculate both sides alone and compare them.",
        0,
      ],
      ...(given ? [given] : []),
      [
        `Left side: A ${sign > 0 ? "+" : "−"} B`,
        `${sum.map((_, i) => blendRow(terms, i)).join("\n")}\n$$A${op}B = ${mat(sum)}$$`,
        n,
      ],
      [
        "Left side: turn it",
        `Rows become columns.\n$$(A${op}B)' = ${mat(flip(sum))}$$`,
        2 * n,
      ],
      [
        "Right side: turn first",
        `$$A' = ${mat(flip(a))}$$\n$$B' = ${mat(flip(b))}$$`,
        2 * n,
      ],
      [
        `Right side: ${sign > 0 ? "add" : "subtract"}`,
        `$$A'${op}B' = ${mat(blend(...turned))}$$`,
        3 * n,
      ],
      [
        "Compare",
        "Look at every place: the numbers are the same on both sides.",
        3 * n,
      ],
    ),
  );
};

/** (AB)′ = B′A′ */
const reversedWay = ([a, b]: [Matrix, Matrix]) => {
  const ab = product(a, b);
  return solve(
    "Calculate both sides",
    "Left side: multiply, then turn. Right side: turn both, then multiply in the **other order**.",
    [
      ["Left side", `$$AB = ${mat(ab)}$$\n$$(AB)' = ${mat(flip(ab))}$$`, 18],
      [
        "Right side",
        `$$B' = ${mat(flip(b))},\\quad A' = ${mat(flip(a))}$$\n$$B'A' = ${mat(product(flip(b), flip(a)))}$$`,
        27,
      ],
      ["Compare", "Both sides are equal. (Verified)", 27],
    ],
    detail(
      [["(AB)' = B'A'", "The order changes! It is not A′B′."], TURN],
      LETTERS,
      [
        "The idea",
        "Think of shoes and socks. You put on the socks first and then the shoes. To go back, you take off the **shoes first**. In the same way the order changes here.",
        0,
      ],
      [
        "Multiply A and B",
        `${a.map((_, i) => productRow(a, b, i)).join("\n")}\n$$AB = ${mat(ab)}$$`,
        9,
      ],
      ["Turn the product", `$$(AB)' = ${mat(flip(ab))}$$`, 18],
      [
        "Turn both matrices",
        x`The column $A$ becomes a row, and the row $B$ becomes a column.
$$A' = ${mat(flip(a))}$$
$$B' = ${mat(flip(b))}$$`,
        18,
      ],
      [
        "Multiply B′ and A′",
        `${flip(b)
          .map((_, i) => productRow(flip(b), flip(a), i))
          .join("\n")}\n$$B'A' = ${mat(product(flip(b), flip(a)))}$$`,
        27,
      ],
      [
        "Compare",
        "All nine places are equal. $A'B'$ would be only one number, so it cannot be right.",
        27,
      ],
    ),
  );
};
/** A = symmetric part + skew symmetric part */
const splitWay = (m: Matrix) => {
  const t = flip(m);
  const [p, q] = [
    blend(["1/2", m], ["1/2", t]),
    blend(["1/2", m], ["-1/2", t]),
  ];
  const n = m.flat().length;
  return solve(
    "Half of the sum and half of the difference",
    x`$A = P+Q$ with $P = \dfrac12(A+A')$ and $Q = \dfrac12(A-A')$.`,
    [
      ["Transpose", `$$A' = ${mat(t)}$$`, 0],
      [
        "Symmetric part",
        `$$P = \\frac12(A+A') = \\frac12${mat(blend([1, m], [1, t]))}$$\n$$= ${mat(p)}$$`,
        n,
      ],
      [
        "Skew symmetric part",
        `$$Q = \\frac12(A-A') = \\frac12${mat(blend([1, m], [-1, t]))}$$\n$$= ${mat(q)}$$`,
        2 * n,
      ],
      ["Check", "$P' = P$ and $Q' = -Q$, and $P+Q = A$.", 3 * n],
    ],
    detail(
      [
        [
          x`A = \frac12(A+A')+\frac12(A-A')`,
          "Every square matrix can be written like this.",
        ],
        SYM,
        SKEW,
      ],
      [
        ...LETTERS,
        ["P", "the symmetric part"],
        ["Q", "the skew symmetric part"],
      ],
      [
        "The idea",
        "Take each number and its mirror number on the other side of the diagonal. Their **average** goes into $P$. What is missing goes into $Q$.",
        0,
      ],
      ["Turn the matrix", `$$A' = ${mat(t)}$$`, 0],
      [
        "Add A and A′",
        `${m
          .map((_, i) =>
            blendRow(
              [
                [1, m],
                [1, t],
              ],
              i,
            ),
          )
          .join("\n")}`,
        n / 2,
      ],
      [
        "Halve: this is P",
        `$$P = ${mat(p)}$$\nLook into the mirror: both sides are equal. So $P$ is symmetric.`,
        n,
      ],
      [
        "Subtract A′ from A",
        `${m
          .map((_, i) =>
            blendRow(
              [
                [1, m],
                [-1, t],
              ],
              i,
            ),
          )
          .join("\n")}`,
        1.5 * n,
      ],
      [
        "Halve: this is Q",
        `$$Q = ${mat(q)}$$\nThe diagonal is 0, and mirror numbers have opposite signs. So $Q$ is skew symmetric.`,
        2 * n,
      ],
      [
        "Put them together",
        `$$P+Q = ${mat(blend([1, p], [1, q]))} = A$$`,
        3 * n,
      ],
    ),
  );
};
const splitAnswer = (m: Matrix) =>
  `$A = ${mat(blend(["1/2", m], ["1/2", flip(m)]))}+${mat(blend(["1/2", m], ["-1/2", flip(m)]))}$`;

/** Rotation matrices: A′A = I. */
const spinWay = (rows: [string, string][], work: [string, string, string]) =>
  solve(
    "Multiply A′ and A",
    "Turn $A$, multiply, and use $\\sin^2\\alpha+\\cos^2\\alpha = 1$.",
    [
      [
        "Transpose",
        x`$$A' = \begin{bmatrix}${rows[0][0]} & ${rows[1][0]}\\ ${rows[0][1]} & ${rows[1][1]}\end{bmatrix}$$`,
        0,
      ],
      [
        "Multiply",
        `$$${work[0]} = 1$$\n$$${work[1]} = 0$$\n$$${work[2]} = 1$$`,
        3.9,
      ],
      ["Result", x`$$A'A = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix} = I$$`, 4],
    ],
    detail(
      [
        [
          x`\sin^2\alpha+\cos^2\alpha = 1`,
          "Sine square plus cosine square is always 1.",
        ],
        TURN,
      ],
      [...LETTERS, [x`\alpha`, "an angle"], ["I", "identity matrix"]],
      [
        "Turn A",
        x`Rows become columns.
$$A' = \begin{bmatrix}${rows[0][0]} & ${rows[1][0]}\\ ${rows[0][1]} & ${rows[1][1]}\end{bmatrix}$$`,
        0,
      ],
      ["Row 1 times column 1", `$$${work[0]} = 1$$`, 1],
      [
        "Row 1 times column 2",
        `$$${work[1]} = 0$$\nBoth products are the same, but with different signs.`,
        2,
      ],
      ["Row 2 times column 1", "The same two products again: 0.", 3],
      ["Row 2 times column 2", `$$${work[2]} = 1$$`, 4],
      [
        "Result",
        x`$$A'A = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix} = I$$
$A$ turns everything by an angle. $A'$ turns it back. So together nothing happens.`,
        4,
      ],
    ),
  );

/** A + A′ or A − A′ of a given matrix. */
const pairWay = (m: Matrix, sign: 1 | -1) => {
  const out = blend([1, m], [sign, flip(m)]);
  const op = sign > 0 ? "+" : "-";
  const n = m.flat().length;
  return solve(
    "Calculate and turn",
    `Calculate $A${op}A'$. Then turn the result and compare.`,
    [
      [
        "Calculate",
        `$$A${op}A' = ${mat(m)}${op}${mat(flip(m))}$$\n$$= ${mat(out)}$$`,
        n,
      ],
      [
        "Turn",
        sign > 0
          ? `Let $B = A+A'$.\n$$B' = ${mat(flip(out))} = B$$\nSo $B$ is **symmetric**.`
          : `Let $C = A-A'$.\n$$C' = ${mat(flip(out))} = -C$$\nSo $C$ is **skew symmetric**.`,
        n + 1,
      ],
    ],
    detail(
      [TURN, sign > 0 ? SYM : SKEW],
      LETTERS,
      ["Turn A", `$$A' = ${mat(flip(m))}$$`, 0],
      [
        sign > 0 ? "Add" : "Subtract",
        `${m
          .map((_, i) =>
            blendRow(
              [
                [1, m],
                [sign, flip(m)],
              ],
              i,
            ),
          )
          .join("\n")}`,
        n,
      ],
      [
        "Look into the mirror",
        sign > 0
          ? "On both sides of the diagonal stands 11. So nothing changes when we turn it: **symmetric**."
          : "On the diagonal stands 0. Beside it stand $-1$ and 1: opposite numbers. When we turn it, all signs change: **skew symmetric**.",
        n + 1,
      ],
      [
        "Is this always so?",
        sign > 0
          ? "Yes. $(A+A')' = A'+A$, and this is $A+A'$ again."
          : "Yes. $(A-A')' = A'-A$, and this is $-(A-A')$.",
        n + 1,
      ],
    ),
  );
};
const { T2, T3s, T4, T8 } = data;
const givenT: Line = [
  "Turn A′ back",
  x`$A'$ is given. Turn it once more to get $A$.
$$A = ${mat(flip(T3s.At))}$$`,
  0,
];

const list33: Question[] = [
  {
    n: 1,
    ask: "Find the transpose of each of the following matrices:",
    topic: "Transpose",
    parts: (["i", "ii", "iii"] as const).map((key) => ({
      label: `(${key})`,
      ask: `$${mat(data.T1[key])}$`,
      story: board.turn1[key],
      ways: [turnWay(data.T1[key])],
      answer: `$${mat(flip(data.T1[key]))}$`,
    })),
  },
  {
    n: 2,
    ask: x`If $A = ${mat(T2.A)}$ and $B = ${mat(T2.B)}$, then verify that`,
    topic: "Rules for A′",
    parts: [
      {
        label: "(i)",
        ask: "$(A+B)' = A'+B'$",
        story: board.turn2.i,
        ways: [ruleWay(T2.A, T2.B, 1)],
        answer: `Both sides are $${mat(flip(blend([1, T2.A], [1, T2.B])))}$. (Verified)`,
      },
      {
        label: "(ii)",
        ask: "$(A-B)' = A'-B'$",
        story: board.turn2.ii,
        ways: [ruleWay(T2.A, T2.B, -1)],
        answer: `Both sides are $${mat(flip(blend([1, T2.A], [-1, T2.B])))}$. (Verified)`,
      },
    ],
  },
  {
    n: 3,
    ask: x`If $A' = ${mat(T3s.At)}$ and $B = ${mat(T3s.B)}$, then verify that`,
    topic: "Rules for A′",
    parts: [
      {
        label: "(i)",
        ask: "$(A+B)' = A'+B'$",
        story: board.turn3.i,
        ways: [ruleWay(flip(T3s.At), T3s.B, 1, givenT)],
        answer: `Both sides are $${mat(flip(blend([1, flip(T3s.At)], [1, T3s.B])))}$. (Verified)`,
      },
      {
        label: "(ii)",
        ask: "$(A-B)' = A'-B'$",
        story: board.turn3.ii,
        ways: [ruleWay(flip(T3s.At), T3s.B, -1, givenT)],
        answer: `Both sides are $${mat(flip(blend([1, flip(T3s.At)], [-1, T3s.B])))}$. (Verified)`,
      },
    ],
  },
  {
    n: 4,
    ask: x`If $A' = ${mat(T4.At)}$ and $B = ${mat(T4.B)}$, then find $(A+2B)'$`,
    topic: "Rules for A′",
    story: board.turn4,
    ways: [
      solve(
        "Use the rule",
        "$(A+2B)' = A'+2B'$. So only $B$ must be turned.",
        [
          ["Turn B", `$$B' = ${mat(flip(T4.B))}$$`, 4],
          [
            "Add",
            `$$A'+2B' = ${mat(T4.At)}+${mat(blend([2, flip(T4.B)]))}$$\n$$= ${mat(blend([1, T4.At], [2, flip(T4.B)]))}$$`,
            8,
          ],
        ],
        detail(
          [
            ["(A+B)' = A'+B'", "Turn each matrix alone."],
            ["(kB)' = kB'", "A number in front stays."],
          ],
          LETTERS,
          [
            "The idea",
            "$A'$ is already given. So we do not need $A$ at all. Use the rules for the transpose.",
            0,
          ],
          ["Turn B", `Rows become columns.\n$$B' = ${mat(flip(T4.B))}$$`, 4],
          ["Double it", `$$2B' = ${mat(blend([2, flip(T4.B)]))}$$`, 5],
          [
            "Add place by place",
            `${blendRow(
              [
                [1, T4.At],
                [2, flip(T4.B)],
              ],
              0,
            )}\n${blendRow(
              [
                [1, T4.At],
                [2, flip(T4.B)],
              ],
              1,
            )}`,
            7,
          ],
          [
            "Write the matrix",
            `$$(A+2B)' = ${mat(blend([1, T4.At], [2, flip(T4.B)]))}$$`,
            8,
          ],
        ),
      ),
    ],
    answer: `$(A+2B)' = ${mat(blend([1, T4.At], [2, flip(T4.B)]))}$`,
  },
  {
    n: 5,
    ask: "For the matrices $A$ and $B$, verify that $(AB)' = B'A'$, where",
    topic: "Order changes",
    parts: (["i", "ii"] as const).map((key) => ({
      label: `(${key})`,
      ask: `$A = ${mat(data.T5[key][0])},\\ B = ${mat(data.T5[key][1])}$`,
      story: board.turn5[key],
      ways: [reversedWay(data.T5[key])],
      answer: `Both sides are $${mat(flip(product(...data.T5[key])))}$. (Verified)`,
    })),
  },
  {
    n: 6,
    ask: "Verify that $A'A = I$, if",
    topic: "Turn back",
    parts: [
      {
        label: "(i)",
        ask: x`$A = \begin{bmatrix}\cos\alpha & \sin\alpha\\ -\sin\alpha & \cos\alpha\end{bmatrix}$`,
        story: board.turn6.i,
        ways: [
          spinWay(
            [
              [x`\cos\alpha`, x`\sin\alpha`],
              [x`-\sin\alpha`, x`\cos\alpha`],
            ],
            [
              x`\cos^2\alpha+\sin^2\alpha`,
              x`\cos\alpha\sin\alpha-\sin\alpha\cos\alpha`,
              x`\sin^2\alpha+\cos^2\alpha`,
            ],
          ),
        ],
        answer: "$A'A = I$ (Verified)",
      },
      {
        label: "(ii)",
        ask: x`$A = \begin{bmatrix}\sin\alpha & \cos\alpha\\ -\cos\alpha & \sin\alpha\end{bmatrix}$`,
        story: board.turn6.ii,
        ways: [
          spinWay(
            [
              [x`\sin\alpha`, x`\cos\alpha`],
              [x`-\cos\alpha`, x`\sin\alpha`],
            ],
            [
              x`\sin^2\alpha+\cos^2\alpha`,
              x`\sin\alpha\cos\alpha-\cos\alpha\sin\alpha`,
              x`\cos^2\alpha+\sin^2\alpha`,
            ],
          ),
        ],
        answer: "$A'A = I$ (Verified)",
      },
    ],
  },
  {
    n: 7,
    ask: "Show that",
    topic: "Look into the mirror",
    parts: [
      {
        label: "(i)",
        ask: x`the matrix $A = ${mat(data.T7.i)}$ is a symmetric matrix.`,
        story: board.mirror7.i,
        ways: [
          solve(
            "Compare A and A′",
            "Symmetric means $A' = A$.",
            [
              ["Transpose", `$$A' = ${mat(flip(data.T7.i))}$$`, 1],
              ["Compare", "$A' = A$. So $A$ is a symmetric matrix.", 3],
            ],
            detail(
              [SYM],
              LETTERS,
              [
                "The idea",
                "The diagonal goes from the upper left to the lower right corner. Think of it as a **mirror**. A symmetric matrix looks the same on both sides.",
                0,
              ],
              [
                "First pair",
                "Row 1, column 2 is $-1$. Row 2, column 1 is $-1$ too.",
                1,
              ],
              [
                "Second pair",
                "Row 1, column 3 is 5. Row 3, column 1 is 5 too.",
                2,
              ],
              [
                "Third pair",
                "Row 2, column 3 is 1. Row 3, column 2 is 1 too.",
                3,
              ],
              [
                "Say the result",
                "All pairs are equal. The numbers on the diagonal do not matter. So $A' = A$, and $A$ is **symmetric**.",
                3,
              ],
            ),
          ),
        ],
        answer: "$A' = A$, so $A$ is symmetric. (Proved)",
      },
      {
        label: "(ii)",
        ask: x`the matrix $A = ${mat(data.T7.ii)}$ is a skew symmetric matrix.`,
        story: board.mirror7.ii,
        ways: [
          solve(
            "Compare A′ and −A",
            "Skew symmetric means $A' = -A$.",
            [
              ["Transpose", `$$A' = ${mat(flip(data.T7.ii))}$$`, 2],
              [
                "Compare",
                `$$-A = ${mat(blend([-1, data.T7.ii]))}$$\n$A' = -A$. So $A$ is a skew symmetric matrix.`,
                6,
              ],
            ],
            detail(
              [SKEW],
              LETTERS,
              [
                "The idea",
                "Again the diagonal is a mirror. But now the number on the other side must have the **opposite** sign.",
                0,
              ],
              [
                "Diagonal",
                "Every number on the diagonal is its own mirror picture. It must be equal to its opposite. This works only with 0. Here all three are 0.",
                1,
              ],
              [
                "The pairs",
                "1 and $-1$, then $-1$ and 1, then 1 and $-1$. All pairs are opposite.",
                5,
              ],
              [
                "Say the result",
                "So $A' = -A$, and $A$ is **skew symmetric**.",
                6,
              ],
            ),
          ),
        ],
        answer: "$A' = -A$, so $A$ is skew symmetric. (Proved)",
      },
    ],
  },
  {
    n: 8,
    ask: x`For the matrix $A = ${mat(T8)}$, verify that`,
    topic: "Sum and difference",
    parts: [
      {
        label: "(i)",
        ask: "$(A+A')$ is a symmetric matrix",
        story: board.mirror8.i,
        ways: [pairWay(T8, 1)],
        answer: `$A+A' = ${mat(blend([1, T8], [1, flip(T8)]))}$ is symmetric. (Verified)`,
      },
      {
        label: "(ii)",
        ask: "$(A-A')$ is a skew symmetric matrix",
        story: board.mirror8.ii,
        ways: [pairWay(T8, -1)],
        answer: `$A-A' = ${mat(blend([1, T8], [-1, flip(T8)]))}$ is skew symmetric. (Verified)`,
      },
    ],
  },
  {
    n: 9,
    ask: x`Find $\dfrac12(A+A')$ and $\dfrac12(A-A')$, when $A = \begin{bmatrix}0 & a & b\\ -a & 0 & c\\ -b & -c & 0\end{bmatrix}$`,
    topic: "Both halves",
    story: board.half9,
    ways: [
      solve(
        "Turn, add, halve",
        "First write $A'$. Here it is $-A$.",
        [
          [
            "Transpose",
            x`$$A' = \begin{bmatrix}0 & -a & -b\\ a & 0 & -c\\ b & c & 0\end{bmatrix} = -A$$`,
            0,
          ],
          [
            "First matrix",
            x`$$\frac12(A+A') = \frac12(A-A) = \begin{bmatrix}0 & 0 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$$`,
            9,
          ],
          ["Second matrix", x`$$\frac12(A-A') = \frac12(A+A) = A$$`, 18],
        ],
        detail(
          [TURN, SKEW],
          [...LETTERS, ["a, b, c", "letters: they stand for numbers"]],
          [
            "Turn A",
            x`Rows become columns.
$$A' = \begin{bmatrix}0 & -a & -b\\ a & 0 & -c\\ b & c & 0\end{bmatrix}$$`,
            0,
          ],
          [
            "Look at the signs",
            "Every entry of $A'$ is the opposite of the entry of $A$. So $A' = -A$: the matrix is skew symmetric.",
            0,
          ],
          [
            "Add",
            "At every place a number and its opposite meet, for example $a+(-a) = 0$. All nine places are 0. Half of 0 is 0.",
            9,
          ],
          [
            "Subtract",
            "Minus a negative number is plus. For example $a-(-a) = 2a$. So we get $2A$.",
            14,
          ],
          [
            "Halve",
            x`$$\frac12\cdot 2A = A$$
So the second matrix is $A$ itself.`,
            18,
          ],
        ),
      ),
    ],
    answer: x`$\dfrac12(A+A') = \begin{bmatrix}0 & 0 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix}$, $\dfrac12(A-A') = \begin{bmatrix}0 & a & b\\ -a & 0 & c\\ -b & -c & 0\end{bmatrix}$`,
  },
  {
    n: 10,
    ask: "Express the following matrices as the sum of a symmetric and a skew symmetric matrix:",
    topic: "Split a matrix",
    parts: (["i", "ii", "iii", "iv"] as const).map((key) => ({
      label: `(${key})`,
      ask: `$${mat(data.T10[key])}$`,
      story: board.split10[key],
      ways: [splitWay(data.T10[key])],
      answer: splitAnswer(data.T10[key]),
    })),
  },
  {
    n: 11,
    ask: "If $A$, $B$ are symmetric matrices of same order, then $AB-BA$ is a",
    options: [
      "Skew symmetric matrix",
      "Symmetric matrix",
      "Zero matrix",
      "Identity matrix",
    ],
    topic: "AB − BA",
    story: board.skew11,
    ways: [
      solve(
        "Turn the difference",
        "Use $(AB)' = B'A'$, and then $A' = A$ and $B' = B$.",
        [
          ["Turn", "$$(AB-BA)' = (AB)'-(BA)'$$\n$$= B'A'-A'B'$$", 8],
          [
            "Use symmetric",
            "$$= BA-AB = -(AB-BA)$$\nSo it is skew symmetric: option (A).",
            15,
          ],
        ],
        detail(
          [["(AB)' = B'A'", "The order changes."], SYM, SKEW],
          LETTERS,
          [
            "The idea",
            "We want to know what happens to $AB-BA$ when we turn it. If only the sign changes, it is skew symmetric.",
            0,
          ],
          [
            "Look at an example",
            "The picture takes two symmetric matrices, calculates $AB$ and $BA$, and subtracts. The result has 0 on the diagonal and opposite numbers beside it.",
            12,
          ],
          ["Turn the difference", "$$(AB-BA)' = (AB)'-(BA)'$$", 12],
          ["Change the order", "$$(AB)' = B'A'$$\n$$(BA)' = A'B'$$", 12],
          [
            "A and B are symmetric",
            "$A' = A$ and $B' = B$. So we get $BA-AB$.",
            12,
          ],
          [
            "Compare",
            "$BA-AB$ is the opposite of $AB-BA$. So the matrix is **skew symmetric**: option (A).",
            15,
          ],
        ),
      ),
    ],
    answer: "(A) Skew symmetric matrix",
  },
  {
    n: 12,
    ask: x`If $A = \begin{bmatrix}\cos\alpha & -\sin\alpha\\ \sin\alpha & \cos\alpha\end{bmatrix}$, and $A+A' = I$, then the value of $\alpha$ is`,
    options: [
      x`$\dfrac{\pi}{6}$`,
      x`$\dfrac{\pi}{3}$`,
      x`$\pi$`,
      x`$\dfrac{3\pi}{2}$`,
    ],
    topic: "Find the angle",
    story: school.alpha12,
    ways: [
      solve(
        "Add and compare",
        "Calculate $A+A'$ and compare it with $I$.",
        [
          [
            "Add",
            x`$$A+A' = \begin{bmatrix}2\cos\alpha & 0\\ 0 & 2\cos\alpha\end{bmatrix}$$`,
            30,
          ],
          [
            "Compare with I",
            x`$$2\cos\alpha = 1\ \Rightarrow\ \cos\alpha = \frac12$$
So $\alpha = \dfrac{\pi}{3}$: option (B).`,
            60,
          ],
        ],
        detail(
          [
            TURN,
            [x`\cos\frac{\pi}{3} = \frac12`, "The cosine of 60° is one half."],
          ],
          [...LETTERS, [x`\alpha`, "the angle that we look for"]],
          [
            "Turn A",
            x`$$A' = \begin{bmatrix}\cos\alpha & \sin\alpha\\ -\sin\alpha & \cos\alpha\end{bmatrix}$$`,
            30,
          ],
          [
            "Add",
            x`On the diagonal: $\cos\alpha+\cos\alpha = 2\cos\alpha$. Beside it: $-\sin\alpha+\sin\alpha = 0$.`,
            30,
          ],
          [
            "Compare with I",
            x`$I$ has 1 on the diagonal.
$$2\cos\alpha = 1$$
$$\cos\alpha = \frac12$$`,
            45,
          ],
          [
            "Which angle?",
            x`The cosine is one half at $60^\circ = \dfrac{\pi}{3}$. In the picture this is the cabin that stands one half to the right. So option (B).`,
            60,
          ],
        ),
      ),
    ],
    answer: x`(B) $\dfrac{\pi}{3}$`,
  },
];

export const questions33 = withModels(list33, {
  "1 (ii)": turnModel,
  "7 (i)": symModel,
  "7 (ii)": skewModel,
});

const [IA, IB]: [Matrix, Matrix] = [
  [
    [2, 3],
    [1, 2],
  ],
  [
    [2, -3],
    [-1, 2],
  ],
];
export const questions34: Question[] = [
  {
    n: 1,
    ask: "Matrices $A$ and $B$ will be inverse of each other only if",
    options: [
      "$AB = BA$",
      "$AB = BA = 0$",
      "$AB = 0,\\ BA = I$",
      "$AB = BA = I$",
    ],
    topic: "Inverse",
    story: board.inverse1,
    ways: [
      solve(
        "Use the definition",
        "$B$ is the inverse of $A$ if both products are the identity matrix.",
        [
          ["Definition", "$B = A^{-1}$ means $AB = I$ **and** $BA = I$.", 4],
          ["Compare with the options", "Only (D) says both: $AB = BA = I$.", 8],
        ],
        detail(
          [
            [
              "AB = BA = I",
              "Then B is the inverse of A, and A is the inverse of B.",
            ],
            [x`I = ${mat(unit(2))}`, "Identity matrix: it changes nothing."],
          ],
          [
            ["A^{-1}", "inverse of $A$ (say: A inverse)"],
            ["I", "identity matrix"],
          ],
          [
            "Think of numbers",
            x`The inverse of 5 is $\dfrac15$, because
$$5\times\frac15 = 1$$
For matrices the number 1 is the identity matrix $I$.`,
            0,
          ],
          [
            "First product",
            `The picture shows an example.\n${productRow(IA, IB, 0)}\n${productRow(IA, IB, 1)}\nSo $AB = I$.`,
            4,
          ],
          [
            "Second product",
            `The order matters. So we test $BA$ too.\n${productRow(IB, IA, 0)}\n${productRow(IB, IA, 1)}\nSo $BA = I$.`,
            8,
          ],
          [
            "Choose the answer",
            "(A) is not enough: many matrices have $AB = BA$ without being inverse. (B) and (C) have a zero matrix, this is wrong. (D) is the definition.",
            8,
          ],
        ),
      ),
    ],
    answer: "(D) $AB = BA = I$",
  },
];
