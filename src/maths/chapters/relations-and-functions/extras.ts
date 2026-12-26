import type { Puzzle, Slip } from "../../lib/types";

const x = String.raw;

/** Proofs whose lines must be put in order. */
export const puzzles: Puzzle[] = [
  {
    id: "multiple",
    title: "A multiple of 5",
    prove: x`$R = \{(a, b) : 5 \text{ divides } a - b\}$ on $\mathbf{Z}$ is **transitive**.`,
    lines: [
      x`Let $(a, b) \in R$ and $(b, c) \in R$.`,
      x`Then $a - b = 5m$ and $b - c = 5n$ for some integers m and n.`,
      x`Adding gives $a - c = 5m + 5n = 5(m + n)$.`,
      x`$m + n$ is an integer, so 5 divides $a - c$.`,
      x`Hence $(a, c) \in R$, and R is transitive.`,
    ],
    after:
      "Start with two arrows, end with the short cut. Every proof of transitive has this frame.",
  },
  {
    id: "line",
    title: "One-one for a line",
    prove: x`$f : \mathbf{R} \to \mathbf{R}$, $f(x) = 7 - 2x$ is **one-one**.`,
    lines: [
      x`Let $x_1, x_2 \in \mathbf{R}$ with $f(x_1) = f(x_2)$.`,
      x`Then $7 - 2x_1 = 7 - 2x_2$.`,
      x`So $-2x_1 = -2x_2$.`,
      x`Dividing by $-2$ gives $x_1 = x_2$.`,
      "Hence f is one-one.",
    ],
    after: x`The first line has equal images, the last but one has equal inputs. Never the other way round.`,
  },
  {
    id: "fraction",
    title: "Onto with a fraction",
    prove: x`$f : \mathbf{R} - \{3\} \to \mathbf{R} - \{1\}$, $f(x) = \frac{x - 2}{x - 3}$ is **onto**.`,
    lines: [
      x`Let $y \in \mathbf{R} - \{1\}$ and put $y = \frac{x - 2}{x - 3}$.`,
      x`Then $xy - 3y = x - 2$.`,
      x`So $x(y - 1) = 3y - 2$.`,
      x`As $y \ne 1$, we get $x = \frac{3y - 2}{y - 1}$.`,
      x`This x is not 3, because $3y - 2 = 3y - 3$ is impossible.`,
      x`So x is in the domain and $f(x) = y$. Hence f is onto.`,
    ],
    after:
      "The line “this x is not 3” is the one that students forget most often.",
  },
  {
    id: "odd",
    title: "One odd, one even",
    prove: x`$f : \mathbf{N} \to \mathbf{N}$ with $f(x) = x + 1$ for odd x and $f(x) = x - 1$ for even x is **one-one**.`,
    lines: [
      x`Let $f(x_1) = f(x_2)$.`,
      x`Suppose $x_1$ is odd and $x_2$ is even. Then $x_1 + 1 = x_2 - 1$.`,
      x`So $x_2 - x_1 = 2$. But even minus odd is odd, so this is impossible.`,
      "Hence both are odd or both are even.",
      x`Both odd: $x_1 + 1 = x_2 + 1$. Both even: $x_1 - 1 = x_2 - 1$. In each case $x_1 = x_2$.`,
      "Hence f is one-one.",
    ],
    after:
      "First rule out the mixed case. Only then may you use one formula for both numbers.",
  },
  {
    id: "both",
    title: "In both relations",
    prove: x`If $R_1$ and $R_2$ are symmetric, then $R_1 \cap R_2$ is **symmetric**.`,
    lines: [
      x`Let $(a, b) \in R_1 \cap R_2$.`,
      x`Then $(a, b) \in R_1$ and $(a, b) \in R_2$.`,
      x`Both relations are symmetric, so $(b, a) \in R_1$ and $(b, a) \in R_2$.`,
      x`So $(b, a) \in R_1 \cap R_2$.`,
      x`Hence $R_1 \cap R_2$ is symmetric.`,
    ],
    after:
      "Take the intersection apart, work in each relation, put it together again.",
  },
  {
    id: "finite",
    title: "Onto gives one-one",
    prove: x`An onto function $f : \{1, 2, 3\} \to \{1, 2, 3\}$ is always **one-one**.`,
    lines: [
      "Suppose f is not one-one.",
      "Then two elements of the domain have the same image.",
      "The third element has only one image.",
      "So the range has at most two elements.",
      "Then f is not onto. This is a contradiction.",
      "Hence f is one-one.",
    ],
    after: "Proof by contradiction: suppose the opposite and run into a wall.",
  },
];

/** Solutions with one wrong line. */
export const slips: Slip[] = [
  {
    id: "square",
    title: "Always smaller than its square?",
    claim: x`$R = \{(a, b) : a \le b^2\}$ on $\mathbf{R}$ is reflexive.`,
    lines: [
      x`For reflexive we need $(a, a) \in R$ for every real a.`,
      x`This means $a \le a^2$ for every real a.`,
      x`Squaring makes a number larger, so $a \le a^2$ is always true.`,
      "Hence R is reflexive.",
    ],
    wrong: 2,
    why: x`Between 0 and 1 squaring makes a number ==smaller==: $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$.`,
    repair: x`$\frac{1}{2} \le \frac{1}{4}$ is false. So $\left(\frac{1}{2}, \frac{1}{2}\right) \notin R$ and R is **not** reflexive.`,
  },
  {
    id: "wayback",
    title: "Symmetric and transitive are enough?",
    claim: "Every symmetric and transitive relation on A is reflexive.",
    lines: [
      x`Take any $a \in A$.`,
      x`There is an element b with $(a, b) \in R$.`,
      x`R is symmetric, so $(b, a) \in R$.`,
      x`R is transitive: $(a, b), (b, a) \in R$ gives $(a, a) \in R$.`,
      "Hence R is reflexive.",
    ],
    wrong: 1,
    why: "An element may have ==no arrow at all==. Then there is no such b.",
    repair: x`On $\{1, 2, 3\}$ take $R = \{(1,1), (2,2), (1,2), (2,1)\}$. It is symmetric and transitive, but $(3, 3) \notin R$.`,
  },
  {
    id: "root",
    title: "The lost minus sign",
    claim: x`$f : \mathbf{R} \to \mathbf{R}$, $f(x) = x^2$ is one-one.`,
    lines: [
      x`Let $f(x_1) = f(x_2)$.`,
      x`Then $x_1^2 = x_2^2$.`,
      x`Taking square roots gives $x_1 = x_2$.`,
      "Hence f is one-one.",
    ],
    wrong: 2,
    why: x`$x_1^2 = x_2^2$ gives ==$x_1 = \pm x_2$==. On $\mathbf{R}$ both signs are possible.`,
    repair: x`$f(-1) = f(1) = 1$ but $-1 \ne 1$. So f is **not** one-one.`,
  },
  {
    id: "wrongway",
    title: "The wrong direction",
    claim: x`$f : \mathbf{R} \to \mathbf{R}$, $f(x) = 4x + 1$ is one-one.`,
    lines: [
      x`Let $x_1 = x_2$.`,
      x`Then $4x_1 + 1 = 4x_2 + 1$.`,
      x`So $f(x_1) = f(x_2)$.`,
      "Hence f is one-one.",
    ],
    wrong: 0,
    why: "Equal inputs give equal images for ==every== function. This proves nothing. The proof must start with equal images.",
    repair: x`Let $f(x_1) = f(x_2)$. Then $4x_1 + 1 = 4x_2 + 1$, so $4x_1 = 4x_2$ and $x_1 = x_2$. Hence f is one-one.`,
  },
  {
    id: "half",
    title: "A half integer",
    claim: x`$f : \mathbf{Z} \to \mathbf{Z}$, $f(x) = 2x$ is onto.`,
    lines: [
      x`Let $y \in \mathbf{Z}$.`,
      x`$y = 2x$ gives $x = \frac{y}{2}$.`,
      x`Then $x \in \mathbf{Z}$ and $f(x) = 2 \cdot \frac{y}{2} = y$.`,
      "Hence f is onto.",
    ],
    wrong: 2,
    why: x`$\frac{y}{2}$ is ==not always an integer==. Always check that x belongs to the domain.`,
    repair: x`For $y = 1$ we need $x = \frac{1}{2} \notin \mathbf{Z}$. So 1 has no pre-image and f is **not** onto.`,
  },
  {
    id: "nochain",
    title: "No chain in sight",
    claim: x`$R = \{(1, 4), (2, 5), (3, 6)\}$ on $\{1, 2, 3, 4, 5, 6\}$ is not transitive.`,
    lines: [
      x`For a chain we need two pairs $(a, b)$ and $(b, c)$ in R.`,
      "The second numbers are 4, 5, 6. No pair starts with 4, 5 or 6.",
      "So there is no chain in R.",
      "Hence the condition is not satisfied and R is not transitive.",
    ],
    wrong: 3,
    why: "Transitive says: ==if== there is a chain, then there is a short cut. Without a chain nothing can go wrong.",
    repair:
      "There is no chain, so the condition is never broken. R **is** transitive.",
  },
  {
    id: "example",
    title: "One example is not a proof",
    claim: x`$R = \{(a, b) : a \le b\}$ on $\mathbf{R}$ is transitive.`,
    lines: [
      x`$(a, b), (b, c) \in R$ must give $(a, c) \in R$ for all real a, b, c.`,
      x`$1 \le 2$ and $2 \le 3$ are true, and $1 \le 3$ is true.`,
      "So the condition holds for all real numbers.",
      "Hence R is transitive.",
    ],
    wrong: 2,
    why: "The result is true, but ==one example never proves “for all”==. An example can only show that something is **not** true.",
    repair: x`Let $a \le b$ and $b \le c$. Then $a \le b \le c$, so $a \le c$. This holds for all real a, b, c.`,
  },
];

/** Board style questions with marks. */
export interface BoardQuestion {
  id: string;
  kind: string;
  marks: number;
  ask: string;
  options?: string[];
  right?: number;
  /** Lines of the answer with the marks they can bring. */
  lines: { text: string; marks: number }[];
}
const REASONS = [
  "Both A and R are true and R is the correct explanation of A.",
  "Both A and R are true but R is not the correct explanation of A.",
  "A is true but R is false.",
  "A is false but R is true.",
];
export const board: BoardQuestion[] = [
  {
    id: "mcq1",
    kind: "MCQ",
    marks: 1,
    ask: x`The relation $R = \{(1,1), (2,2), (3,3), (1,2)\}$ on $A = \{1, 2, 3\}$ is`,
    options: [
      "reflexive but not transitive",
      "reflexive and transitive but not symmetric",
      "symmetric and transitive",
      "an equivalence relation",
    ],
    right: 1,
    lines: [
      {
        text: x`All loops are there: reflexive. $(1,2) \in R$ but $(2,1) \notin R$: not symmetric. The chains with $(1,2)$ use a loop, and their short cut is $(1,2)$: transitive.`,
        marks: 1,
      },
    ],
  },
  {
    id: "mcq2",
    kind: "MCQ",
    marks: 1,
    ask: x`The function $f : \mathbf{N} \to \mathbf{N}$ given by $f(x) = 2x + 3$ is`,
    options: [
      "one-one and onto",
      "one-one but not onto",
      "onto but not one-one",
      "neither one-one nor onto",
    ],
    right: 1,
    lines: [
      {
        text: x`$2x_1 + 3 = 2x_2 + 3$ gives $x_1 = x_2$: one-one. The smallest image is 5, so 1 has no pre-image: not onto.`,
        marks: 1,
      },
    ],
  },
  {
    id: "mcq3",
    kind: "MCQ",
    marks: 1,
    ask: x`The number of equivalence relations on the set $\{1, 2, 3\}$ is`,
    options: ["2", "4", "5", "8"],
    right: 2,
    lines: [
      {
        text: x`Count the ways to share out rooms: $\{1\}\{2\}\{3\}$; $\{1,2\}\{3\}$; $\{1,3\}\{2\}$; $\{2,3\}\{1\}$; $\{1,2,3\}$. That is 5.`,
        marks: 1,
      },
    ],
  },
  {
    id: "ar1",
    kind: "Assertion and Reason",
    marks: 1,
    ask: x`**A:** The relation $R = \{(1, 2), (2, 1)\}$ on $\{1, 2, 3\}$ is not transitive. **R:** $(1, 2) \in R$ and $(2, 1) \in R$ but $(1, 1) \notin R$.`,
    options: REASONS,
    right: 0,
    lines: [
      {
        text: x`The chain $1 \to 2 \to 1$ needs $(1, 1)$. So R explains exactly why A is true.`,
        marks: 1,
      },
    ],
  },
  {
    id: "ar2",
    kind: "Assertion and Reason",
    marks: 1,
    ask: x`**A:** $f : \mathbf{R} \to \mathbf{R}$, $f(x) = |x|$ is not one-one. **R:** $|x| \ge 0$ for all $x \in \mathbf{R}$.`,
    options: REASONS,
    right: 1,
    lines: [
      {
        text: x`Both are true. But A follows from $|-1| = |1|$. The reason $|x| \ge 0$ explains why f is not **onto**.`,
        marks: 1,
      },
    ],
  },
  {
    id: "two1",
    kind: "Very short answer",
    marks: 2,
    ask: x`Check whether $f : \mathbf{R} \to \mathbf{R}$, $f(x) = x^2 + 4x$ is one-one and whether it is onto.`,
    lines: [
      {
        text: x`$f(0) = 0$ and $f(-4) = 16 - 16 = 0$, but $0 \ne -4$. So f is not one-one.`,
        marks: 1,
      },
      {
        text: x`$x^2 + 4x = (x + 2)^2 - 4 \ge -4$. So $-5$ has no pre-image and f is not onto.`,
        marks: 1,
      },
    ],
  },
  {
    id: "two2",
    kind: "Very short answer",
    marks: 2,
    ask: x`On $A = \{0, 1, 2, \dots, 10\}$ let $R = \{(a, b) : 3 \text{ divides } a - b\}$, an equivalence relation. Write the equivalence class $[2]$.`,
    lines: [
      {
        text: x`$b \in [2]$ means that 3 divides $b - 2$, so $b = 2, 5, 8$ inside A.`,
        marks: 1,
      },
      { text: x`$[2] = \{2, 5, 8\}$`, marks: 1 },
    ],
  },
  {
    id: "three",
    kind: "Short answer",
    marks: 3,
    ask: x`Show that $f : \mathbf{R} - \left\{\frac{4}{3}\right\} \to \mathbf{R} - \left\{\frac{4}{3}\right\}$, $f(x) = \frac{4x + 3}{3x - 4}$ is bijective.`,
    lines: [
      {
        text: x`Let $f(x_1) = f(x_2)$. Then $(4x_1 + 3)(3x_2 - 4) = (4x_2 + 3)(3x_1 - 4)$. This gives $-16x_1 + 9x_2 = -16x_2 + 9x_1$, so $25x_1 = 25x_2$ and $x_1 = x_2$. f is one-one.`,
        marks: 1.5,
      },
      {
        text: x`Let $y \ne \frac{4}{3}$ and $y = \frac{4x + 3}{3x - 4}$. Then $x(3y - 4) = 4y + 3$, so $x = \frac{4y + 3}{3y - 4}$.`,
        marks: 1,
      },
      {
        text: x`$x = \frac{4}{3}$ would give $12y + 9 = 12y - 16$, which is impossible. So x is in the domain, $f(x) = y$, and f is onto. Hence f is bijective.`,
        marks: 0.5,
      },
    ],
  },
  {
    id: "five",
    kind: "Long answer",
    marks: 5,
    ask: x`Let $A = \{1, 2, \dots, 9\}$ and let R be the relation on $A \times A$ defined by $(a, b)\,R\,(c, d)$ if $a + d = b + c$. Prove that R is an equivalence relation and find the equivalence class $[(2, 5)]$.`,
    lines: [
      {
        text: x`$a + b = b + a$, so $(a, b)\,R\,(a, b)$ for all $(a, b)$. R is reflexive.`,
        marks: 1,
      },
      {
        text: x`Let $(a, b)\,R\,(c, d)$. Then $a + d = b + c$, so $c + b = d + a$, that is $(c, d)\,R\,(a, b)$. R is symmetric.`,
        marks: 1,
      },
      {
        text: x`Let $(a, b)\,R\,(c, d)$ and $(c, d)\,R\,(e, f)$. Then $a + d = b + c$ and $c + f = d + e$. Adding gives $a + f = b + e$, that is $(a, b)\,R\,(e, f)$. R is transitive.`,
        marks: 1.5,
      },
      { text: "Hence R is an equivalence relation.", marks: 0.5 },
      {
        text: x`$(2, 5)\,R\,(c, d)$ means $2 + d = 5 + c$, so $d = c + 3$. $[(2,5)] = \{(1,4), (2,5), (3,6), (4,7), (5,8), (6,9)\}$`,
        marks: 1,
      },
    ],
  },
  {
    id: "case",
    kind: "Case study",
    marks: 4,
    ask: x`On sports day three runners $A = \{a, b, c\}$ are placed on five lanes $B = \{1, 2, 3, 4, 5\}$. The plan is a function $f : A \to B$. No two runners may share a lane. **(i)** What type of function is f? (1 mark) **(ii)** Can f be onto? Give a reason. (1 mark) **(iii)** How many such plans are possible? (2 marks)`,
    lines: [
      {
        text: "(i) Different runners have different lanes. So f is one-one.",
        marks: 1,
      },
      {
        text: "(ii) No. Three runners can use at most three of the five lanes. Two lanes have no pre-image.",
        marks: 1,
      },
      {
        text: x`(iii) The first runner has 5 choices, the second 4, the third 3: $5 \times 4 \times 3 = 60$ plans.`,
        marks: 2,
      },
    ],
  },
];
