import { pairsWhere } from "../../lib/relation";
import type { Exercise, Item, Picture } from "../../lib/types";
import { on, upTo } from "./tools";

const x = String.raw;
type Graph = Omit<Extract<Picture, { kind: "graph" }>, "kind">;
const graph = (spec: Graph): Picture => ({ kind: "graph", ...spec });

const boys: Item[] = ["Arun", "Dev", "Imran", "John"].map((label, i) => ({
  label,
  glyph: { is: "person", tone: i, tall: 0.9 + i * 0.15 },
}));
const everybody = pairsWhere(4, () => true);

/** Triangles 0, 1, 2 are congruent, and so are 3 and 4. */
const kind = [0, 0, 0, 1, 1];
const triangles: Item[] = kind.map((k, i) => ({
  label: k ? "small" : "large",
  glyph: { is: "polygon", sides: 3, turn: i * 0.7, size: k ? 0.6 : 1.15 },
}));

const four = on([1, 2, 3], (a, b) => a === b || b === a + 1);
const parity = on([-3, -2, -1, 0, 1, 2, 3], (a, b) => (a - b) % 2 === 0, {
  caption: "arrow a → b when 2 divides a − b",
});
const seven = on(upTo(7), (a, b) => (a - b) % 2 === 0, {
  caption: "arrow when both are odd or both are even",
});
const two = on(upTo(7), (a, b) => (a - b) % 2 === 0);
const three = on(upTo(7), (a, b) => (a - b) % 3 === 0);
const both = on(upTo(7), (a, b) => (a - b) % 6 === 0);

const fractions: [number, number][] = [
  [1, 2],
  [2, 4],
  [3, 6],
  [1, 3],
  [2, 6],
  [2, 3],
];
const nine = on(upTo(9), (a, b) => (a - b) % 3 === 0, {
  caption: "arrow x → y when x − y is divisible by 3",
});
const squares = on([-2, -1, 0, 1, 2], (a, b) => a * a === b * b, {
  caption: "example f(x) = x²: arrow when f(a) = f(b)",
});
const order = on([1, 2, 3], (a, b) => a <= b);
const withBack = on([1, 2, 3], (a, b) => a <= b || (a === 2 && b === 1));
const withBack2 = on([1, 2, 3], (a, b) => a <= b || (a === 3 && b === 2));
const all = on([1, 2, 3], () => true);
const pair = on([1, 2, 3], (a, b) => a === b || (a < 3 && b < 3));

export const examples: Exercise = {
  id: "examples",
  name: "Solved examples",
  about: "The 26 examples of the NCERT chapter, drawn step by step",
  sums: [
    {
      n: 1,
      ask: x`Let A be the set of all students of a boys school. Show that the relation R in A given by $R = \{(a, b) : a \text{ is sister of } b\}$ is the empty relation and $R' = \{(a, b) : \text{the difference between heights of } a \text{ and } b \text{ is less than 3 meters}\}$ is the universal relation.`,
      key: "Ask of each rule: is it ==never== true, or ==always== true?",
      variation: "same",
      parts: [
        {
          id: "R",
          ask: "a is sister of b",
          picture: { kind: "relation", items: boys, pairs: [] },
          truth: { r: false, s: true, t: true },
          steps: [
            {
              title: "Who can be a sister?",
              say: "The school has only boys. No student can be the sister of anybody. So no arrow can be drawn.",
              show: { note: "not a single arrow" },
            },
            {
              title: "Name it",
              say: x`No pair is in R, so $R = \emptyset$. This is the **empty relation**.`,
            },
            {
              title: "A closer look",
              say: "The loops are missing, so it is not reflexive. But there is no arrow without its way back and no chain without its short cut. ==An empty relation on a non-empty set is symmetric and transitive.==",
              show: {
                miss: [
                  [0, 0],
                  [1, 1],
                  [2, 2],
                  [3, 3],
                ],
                note: "only the loops are missed",
              },
              settles: ["r", "s", "t"],
            },
          ],
          answer: x`$R = \emptyset$ is the empty relation.`,
          exam: [
            x`The school is a boys school. So no student is the sister of any student. Hence $R = \emptyset$, the **empty relation**.`,
          ],
        },
        {
          id: "R′",
          ask: "the heights differ by less than 3 metres",
          picture: { kind: "relation", items: boys, pairs: everybody },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Can two heights differ by 3 metres?",
              say: "No person is that tall. So the rule is true for every pair of students.",
              show: { note: "every arrow is there" },
            },
            {
              title: "Name it",
              say: x`Every pair is in $R'$, so $R' = A \times A$. This is the **universal relation**. Nothing is missing, so it is an equivalence relation.`,
              show: { view: "table", note: "the table is full" },
              settles: ["r", "s", "t"],
            },
          ],
          answer: x`$R' = A \times A$ is the universal relation.`,
          exam: [
            x`The difference between the heights of any two students is less than 3 metres. So every pair is in $R'$. Hence $R' = A \times A$, the **universal relation**.`,
          ],
        },
      ],
    },
    {
      n: 2,
      ask: x`Let T be the set of all triangles in a plane with R a relation in T given by $R = \{(T_1, T_2) : T_1 \text{ is congruent to } T_2\}$. Show that R is an equivalence relation.`,
      key: "Congruent means ==same shape and same size==. A same-something relation is always an equivalence relation.",
      variation: "same",
      parts: [
        {
          picture: {
            kind: "relation",
            items: triangles,
            pairs: pairsWhere(5, (i, j) => kind[i] === kind[j]),
            caption: "arrow when two triangles are congruent",
          },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: "Every triangle is congruent to itself.",
              show: {
                good: [
                  [0, 0],
                  [1, 1],
                  [2, 2],
                  [3, 3],
                  [4, 4],
                ],
                note: "every triangle has a loop",
              },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`If $T_1$ covers $T_2$ exactly, then $T_2$ covers $T_1$ exactly.`,
              show: {
                good: [
                  [0, 1],
                  [1, 0],
                ],
                note: "there and back",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`$T_1$ congruent to $T_2$ and $T_2$ congruent to $T_3$ gives $T_1$ congruent to $T_3$.`,
              show: {
                mark: [
                  [0, 1],
                  [1, 2],
                ],
                good: [[0, 2]],
                note: "the short cut is there",
              },
              settles: ["t"],
            },
          ],
          answer: "R is an equivalence relation.",
          exam: [
            x`Every triangle is congruent to itself. So $(T_1, T_1) \in R$ and R is **reflexive**.`,
            x`$(T_1, T_2) \in R \Rightarrow T_1$ is congruent to $T_2 \Rightarrow T_2$ is congruent to $T_1 \Rightarrow (T_2, T_1) \in R$. R is **symmetric**.`,
            x`$(T_1, T_2), (T_2, T_3) \in R \Rightarrow T_1$ is congruent to $T_3 \Rightarrow (T_1, T_3) \in R$. R is **transitive**.`,
            "Hence R is an **equivalence relation**.",
          ],
        },
      ],
    },
    {
      n: 3,
      ask: x`Let L be the set of all lines in a plane and R be the relation in L defined as $R = \{(L_1, L_2) : L_1 \text{ is perpendicular to } L_2\}$. Show that R is symmetric but neither reflexive nor transitive.`,
      key: "Draw three lines. ==Two right angles make parallel lines.==",
      variation: "same",
      trap: "“Parallel” is an equivalence relation. “Perpendicular” is only symmetric.",
      parts: [
        {
          picture: { kind: "lines" },
          truth: { r: false, s: true, t: false },
          steps: [
            {
              title: "Reflexive?",
              say: "A line cannot stand at a right angle to itself.",
              show: { stage: 1, note: "the angle with itself is 0°" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`The right angle belongs to both lines. If $L_1 \perp L_2$, then $L_2 \perp L_1$.`,
              show: { stage: 2, note: "one right angle for both" },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`$L_1 \perp L_2$ and $L_2 \perp L_3$. Look at $L_1$ and $L_3$: they are ==parallel==, so they are not perpendicular.`,
              show: { stage: 3 },
              settles: ["t"],
            },
          ],
          answer: "R is symmetric but neither reflexive nor transitive.",
          exam: [
            x`A line cannot be perpendicular to itself. So $(L_1, L_1) \notin R$ and R is **not reflexive**.`,
            x`$(L_1, L_2) \in R \Rightarrow L_1 \perp L_2 \Rightarrow L_2 \perp L_1 \Rightarrow (L_2, L_1) \in R$. R is **symmetric**.`,
            x`If $L_1 \perp L_2$ and $L_2 \perp L_3$, then $L_1$ is parallel to $L_3$. So $(L_1, L_3) \notin R$ and R is **not transitive**.`,
          ],
        },
      ],
    },
    {
      n: 4,
      ask: x`Show that the relation R in the set $\{1, 2, 3\}$ given by $R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)\}$ is reflexive but neither symmetric nor transitive.`,
      key: "Look for loops, then for ways back, then for short cuts.",
      variation: "pairs",
      parts: [
        {
          picture: four.picture,
          truth: { r: true, s: false, t: false },
          steps: [
            {
              title: "Reflexive?",
              say: x`$(1,1)$, $(2,2)$ and $(3,3)$ are in the list.`,
              show: {
                good: four.loops,
                note: "three loops for three elements",
              },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$(1, 2)$ is in R, but $(2, 1)$ is not.`,
              show: {
                mark: four.at([1, 2]),
                miss: four.at([2, 1]),
                note: "no way back",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`$1 \to 2 \to 3$ is a chain, but $(1, 3)$ is missing.`,
              show: {
                mark: four.at([1, 2], [2, 3]),
                miss: four.at([1, 3]),
                note: "no short cut",
              },
              settles: ["t"],
            },
          ],
          answer: "R is reflexive but neither symmetric nor transitive.",
          exam: [
            x`$(1,1), (2,2), (3,3) \in R$. So R is **reflexive**.`,
            x`$(1,2) \in R$ but $(2,1) \notin R$. So R is **not symmetric**.`,
            x`$(1,2) \in R$ and $(2,3) \in R$ but $(1,3) \notin R$. So R is **not transitive**.`,
          ],
        },
      ],
    },
    {
      n: 5,
      ask: x`Show that the relation R in the set $\mathbf{Z}$ of integers given by $R = \{(a, b) : 2 \text{ divides } a - b\}$ is an equivalence relation.`,
      key: x`Use the bridge ==$a - c = (a - b) + (b - c)$==.`,
      variation: "multiple",
      parts: [
        {
          picture: parity.picture,
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: x`$a - a = 0$, and 2 divides 0.`,
              show: { good: parity.loops, note: "0 = 2 × 0" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`If 2 divides $a - b$, then 2 divides $b - a = -(a - b)$.`,
              show: {
                good: parity.at([-3, 1], [1, -3]),
                note: "−4 and 4 are both even",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: "Both differences are even, so their sum is even.",
              math: [x`a - c = (a - b) + (b - c)`],
              show: {
                mark: parity.at([-3, -1], [-1, 3]),
                good: parity.at([-3, 3]),
                note: "even + even = even",
              },
              settles: ["t"],
            },
            {
              title: "The classes",
              say: x`All even numbers live in the class $[0]$, all odd numbers in the class $[1]$. The two rooms together give all of $\mathbf{Z}$.`,
              math: [
                x`[0] = \{\dots, -2, 0, 2, \dots\}, \qquad [1] = \{\dots, -1, 1, 3, \dots\}`,
              ],
              show: { rooms: true, note: "two rooms, no arrow between them" },
            },
          ],
          answer:
            "R is an equivalence relation. Its classes are the even and the odd integers.",
          exam: [
            x`2 divides $a - a = 0$ for all $a \in \mathbf{Z}$. So R is **reflexive**.`,
            x`If 2 divides $a - b$, then 2 divides $b - a$. So R is **symmetric**.`,
            x`If 2 divides $a - b$ and $b - c$, then 2 divides $a - c = (a-b) + (b-c)$. So R is **transitive**.`,
            "Hence R is an **equivalence relation**.",
          ],
        },
      ],
    },
    {
      n: 6,
      ask: x`Let R be the relation defined in the set $A = \{1, 2, 3, 4, 5, 6, 7\}$ by $R = \{(a, b) : \text{both } a \text{ and } b \text{ are either odd or even}\}$. Show that R is an equivalence relation. Further, show that all the elements of the subset $\{1, 3, 5, 7\}$ are related to each other and all the elements of the subset $\{2, 4, 6\}$ are related to each other, but no element of the subset $\{1, 3, 5, 7\}$ is related to any element of the subset $\{2, 4, 6\}$.`,
      key: "“Both odd or both even” means ==same type==.",
      variation: "multiple",
      parts: [
        {
          picture: seven.picture,
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive and symmetric",
              say: "a and a are of the same type. If a and b are of the same type, so are b and a.",
              show: {
                good: [...seven.loops, ...seven.at([1, 5], [5, 1])],
                note: "loops and ways back",
              },
              settles: ["r", "s"],
            },
            {
              title: "Transitive?",
              say: "a and b have the same type, b and c have the same type. So all three have the same type.",
              show: {
                mark: seven.at([2, 4], [4, 6]),
                good: seven.at([2, 6]),
                note: "even, even, even",
              },
              settles: ["t"],
            },
            {
              title: "The two rooms",
              say: "All odd numbers are related to each other. All even numbers are related to each other. An odd and an even number are never of the same type.",
              show: { rooms: true, note: "{1, 3, 5, 7} and {2, 4, 6}" },
            },
          ],
          answer: x`R is an equivalence relation with the classes $\{1, 3, 5, 7\}$ and $\{2, 4, 6\}$.`,
          exam: [
            x`a and a are both odd or both even. So $(a,a) \in R$ and R is **reflexive**.`,
            x`$(a,b) \in R \Rightarrow$ both are odd or both are even $\Rightarrow (b,a) \in R$. R is **symmetric**.`,
            x`$(a,b), (b,c) \in R \Rightarrow$ a, b, c are all odd or all even $\Rightarrow (a,c) \in R$. R is **transitive**.`,
            "Hence R is an **equivalence relation**.",
            x`The elements of $\{1,3,5,7\}$ are all odd and those of $\{2,4,6\}$ are all even. So inside each subset all elements are related, and no element of one subset is related to an element of the other.`,
          ],
        },
      ],
    },
    {
      n: 7,
      ask: x`Let A be the set of all 50 students of Class X in a school. Let $f : A \to \mathbf{N}$ be function defined by $f(x)$ = roll number of the student x. Show that f is one-one but not onto.`,
      key: "Two students ==never share== a roll number. And the numbers after 50 are ==left alone==.",
      variation: "arrows",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["Asha", "Bala", "Ajay", "Devi"],
            right: ["1", "2", "3", "4", "5"],
            arrows: [
              [0, 0],
              [1, 1],
              [2, 2],
              [3, 3],
            ],
            names: ["A", "N"],
          },
          truth: { one: true, onto: false },
          steps: [
            {
              title: "Draw a small class",
              say: "To keep the picture small we take 4 students. The idea is the same for 50.",
            },
            {
              title: "One-one?",
              say: "Two different students never have the same roll number.",
              show: {
                mark: [
                  [0, 0],
                  [1, 1],
                  [2, 2],
                  [3, 3],
                ],
                note: "no two arrows meet",
              },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`The co-domain is all of $\mathbf{N}$. In the small class 5 is left alone. In the class of 50 students, 51 is left alone.`,
              show: { lonely: [4], note: "nobody has this roll number" },
              settles: ["onto"],
            },
          ],
          answer: "f is one-one but not onto.",
          exam: [
            "No two different students have the same roll number. So f is **one-one**.",
            x`The roll numbers are from 1 to 50. So $51 \in \mathbf{N}$ is not the roll number of any student. f is **not onto**.`,
          ],
        },
      ],
    },
    {
      n: 8,
      ask: x`Show that the function $f : \mathbf{N} \to \mathbf{N}$, given by $f(x) = 2x$, is one-one but not onto.`,
      key: x`$2x$ is always even. So ==odd numbers are left alone==.`,
      variation: "domain",
      parts: [
        {
          picture: graph({
            f: "2x",
            name: "f(x) = 2x on N",
            domain: "N",
            codomain: "N",
            x: [-0.6, 5],
            y: [-0.8, 10],
          }),
          truth: { one: true, onto: false },
          steps: [
            {
              title: "One-one?",
              say: "Divide by 2.",
              math: [x`2x_1 = 2x_2 \ \Rightarrow\ x_1 = x_2`],
              show: { level: 4, note: "one dot on the line" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`Take 1. $2x = 1$ gives $x = \frac{1}{2}$, and that is not a natural number.`,
              show: { level: 1, note: "no dot at the height 1" },
              settles: ["onto"],
            },
          ],
          answer: "f is one-one but not onto.",
          exam: [
            x`$f(x_1) = f(x_2) \Rightarrow 2x_1 = 2x_2 \Rightarrow x_1 = x_2$. So f is **one-one**.`,
            x`For $1 \in \mathbf{N}$ there is no $x \in \mathbf{N}$ with $2x = 1$. So f is **not onto**.`,
          ],
        },
      ],
    },
    {
      n: 9,
      ask: x`Prove that the function $f : \mathbf{R} \to \mathbf{R}$, given by $f(x) = 2x$, is one-one and onto.`,
      key: x`Same rule as in Example 8, but now ==halves are allowed==. The gaps are filled.`,
      variation: "linear",
      parts: [
        {
          picture: graph({
            f: "2x",
            name: "f(x) = 2x",
            domain: "R",
            codomain: "R",
            x: [-3.5, 3.5],
            y: [-5, 5],
          }),
          truth: { one: true, onto: true },
          steps: [
            {
              title: "One-one?",
              say: "Divide by 2.",
              math: [x`2x_1 = 2x_2 \ \Rightarrow\ x_1 = x_2`],
              show: { level: 2, note: "one meeting point" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`Take any real $y$. Its pre-image is $\frac{y}{2}$, which is a real number.`,
              math: [x`f\left(\tfrac{y}{2}\right) = 2 \cdot \tfrac{y}{2} = y`],
              show: { level: 1, trace: 0.5, note: "1 comes from ½" },
              settles: ["onto"],
            },
          ],
          answer: "f is one-one and onto.",
          exam: [
            x`$f(x_1) = f(x_2) \Rightarrow 2x_1 = 2x_2 \Rightarrow x_1 = x_2$. So f is **one-one**.`,
            x`For any $y \in \mathbf{R}$, $\frac{y}{2} \in \mathbf{R}$ and $f\left(\frac{y}{2}\right) = 2 \cdot \frac{y}{2} = y$. So f is **onto**.`,
          ],
        },
      ],
    },
    {
      n: 10,
      ask: x`Show that the function $f : \mathbf{N} \to \mathbf{N}$, given by $f(1) = f(2) = 1$ and $f(x) = x - 1$, for every $x > 2$, is onto but not one-one.`,
      key: "Write the images in a row: ==1, 1, 2, 3, 4, …== The 1 appears twice, and nothing is missing.",
      variation: "piecewise",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["1", "2", "3", "4", "5"],
            right: ["1", "2", "3", "4"],
            arrows: [
              [0, 0],
              [1, 0],
              [2, 1],
              [3, 2],
              [4, 3],
            ],
            names: ["N", "N"],
          },
          truth: { one: false, onto: true },
          steps: [
            {
              title: "One-one?",
              say: x`The question itself says $f(1) = f(2) = 1$.`,
              show: { clash: [0], note: "1 and 2 share an image" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`1 is reached by 1. Every other $y$ is reached by ==the next number== $y + 1$.`,
              math: [x`f(y + 1) = (y + 1) - 1 = y`],
              show: {
                mark: [
                  [2, 1],
                  [3, 2],
                  [4, 3],
                ],
                note: "y comes from y + 1",
              },
              settles: ["onto"],
            },
          ],
          answer: "f is onto but not one-one.",
          exam: [
            x`$f(1) = f(2) = 1$ but $1 \ne 2$. So f is **not one-one**.`,
            x`Let $y \in \mathbf{N}$. If $y = 1$, then $f(1) = 1$. If $y \ne 1$, take $x = y + 1 > 2$. Then $f(y+1) = y$. So f is **onto**.`,
          ],
        },
      ],
    },
    {
      n: 11,
      ask: x`Show that the function $f : \mathbf{R} \to \mathbf{R}$, defined as $f(x) = x^2$, is neither one-one nor onto.`,
      key: x`A square ==forgets the sign==. So 1 and $-1$ collide, and nothing below 0 is reached.`,
      variation: "even",
      parts: [
        {
          picture: graph({
            f: "x^2",
            name: "f(x) = x²",
            domain: "R",
            codomain: "R",
            x: [-3.2, 3.2],
            y: [-3, 7],
          }),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "One-one?",
              say: x`$f(-1) = 1 = f(1)$.`,
              show: { level: 1, same: [-1, 1], note: "two inputs, one image" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`$-2$ is in the co-domain, but $x^2 = -2$ has no real solution.`,
              show: {
                level: -2,
                range: [0, null],
                note: "the lower half is empty",
              },
              settles: ["onto"],
            },
          ],
          answer: "f is neither one-one nor onto.",
          exam: [
            x`$f(-1) = f(1) = 1$ but $-1 \ne 1$. So f is **not one-one**.`,
            x`$-2 \in \mathbf{R}$, but there is no $x \in \mathbf{R}$ with $x^2 = -2$. So f is **not onto**.`,
          ],
        },
      ],
    },
    {
      n: 12,
      ask: x`Show that $f : \mathbf{N} \to \mathbf{N}$, given by $f(x) = \begin{cases} x + 1, & \text{if } x \text{ is odd} \\ x - 1, & \text{if } x \text{ is even} \end{cases}$ is both one-one and onto.`,
      key: "The function only ==swaps neighbours==: 1 with 2, 3 with 4, 5 with 6.",
      variation: "piecewise",
      trap: "In the proof of one-one, also rule out one odd and one even number.",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["1", "2", "3", "4", "5", "6"],
            right: ["1", "2", "3", "4", "5", "6"],
            arrows: [
              [0, 1],
              [1, 0],
              [2, 3],
              [3, 2],
              [4, 5],
              [5, 4],
            ],
            names: ["N", "N"],
          },
          truth: { one: true, onto: true },
          steps: [
            {
              title: "See the pattern",
              say: "Odd numbers go one step up, even numbers go one step down. Partners change places.",
              show: {
                mark: [
                  [0, 1],
                  [1, 0],
                ],
                note: "1 and 2 change places",
              },
            },
            {
              title: "One odd, one even: impossible",
              say: x`Let $x_1$ be odd and $x_2$ even with the same image. Then $x_1 + 1 = x_2 - 1$, so $x_2 - x_1 = 2$. But even minus odd is odd, never 2.`,
              math: [x`x_1 + 1 = x_2 - 1 \ \Rightarrow\ x_2 - x_1 = 2`],
            },
            {
              title: "Same type",
              say: "So both are odd or both are even. In each case the inputs are equal.",
              math: [
                x`x_1 + 1 = x_2 + 1 \ \Rightarrow\ x_1 = x_2`,
                x`x_1 - 1 = x_2 - 1 \ \Rightarrow\ x_1 = x_2`,
              ],
              show: { note: "no two arrows meet" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`An odd number $2r + 1$ is the image of $2r + 2$. An even number $2r$ is the image of $2r - 1$.`,
              math: [x`f(2r + 2) = 2r + 1, \qquad f(2r - 1) = 2r`],
              show: {
                mark: [
                  [3, 2],
                  [2, 3],
                ],
                note: "3 comes from 4, 4 comes from 3",
              },
              settles: ["onto"],
            },
          ],
          answer: "f is both one-one and onto.",
          exam: [
            x`Let $f(x_1) = f(x_2)$. If $x_1$ is odd and $x_2$ is even, then $x_1 + 1 = x_2 - 1$, so $x_2 - x_1 = 2$. This is impossible. In the same way $x_1$ even and $x_2$ odd is impossible.`,
            x`If both are odd: $x_1 + 1 = x_2 + 1 \Rightarrow x_1 = x_2$. If both are even: $x_1 - 1 = x_2 - 1 \Rightarrow x_1 = x_2$. So f is **one-one**.`,
            x`Any odd number $2r + 1$ in $\mathbf{N}$ is the image of $2r + 2$. Any even number $2r$ in $\mathbf{N}$ is the image of $2r - 1$. So f is **onto**.`,
          ],
        },
      ],
    },
    {
      n: 13,
      ask: x`Show that an onto function $f : \{1, 2, 3\} \to \{1, 2, 3\}$ is always one-one.`,
      key: "Three arrows must cover three places. ==No arrow can be wasted.==",
      variation: "arrows",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["1", "2", "3"],
            right: ["1", "2", "3"],
            arrows: [
              [0, 1],
              [1, 2],
              [2, 0],
            ],
            names: ["X", "X"],
          },
          truth: { one: true, onto: true },
          steps: [
            {
              title: "Suppose it is not one-one",
              say: "Then two elements, say 1 and 2, have the same image.",
              show: {
                pairs: [
                  [0, 1],
                  [1, 1],
                  [2, 0],
                ],
                clash: [1],
                note: "two arrows for one place",
              },
            },
            {
              title: "What is left?",
              say: "Only the element 3 can still reach a new place. So at most two places are covered, and one is left alone.",
              show: {
                pairs: [
                  [0, 1],
                  [1, 1],
                  [2, 0],
                ],
                lonely: [2],
                note: "at most 2 of 3 places",
              },
            },
            {
              title: "Contradiction",
              say: "Then f is not onto. But f is onto. So our supposition was wrong: ==f is one-one==.",
              show: { note: "one arrow for each place" },
              settles: ["one", "onto"],
            },
          ],
          answer: "f must be one-one.",
          exam: [
            "Suppose f is not one-one. Then two elements, say 1 and 2, have the same image.",
            "The image of 3 can be only one element. So the range has at most two elements of the co-domain {1, 2, 3}.",
            "Then f is not onto, which is a contradiction. Hence f must be **one-one**.",
          ],
        },
      ],
    },
    {
      n: 14,
      ask: x`Show that a one-one function $f : \{1, 2, 3\} \to \{1, 2, 3\}$ must be onto.`,
      key: "Three different images in a set of three: ==nothing is left over==.",
      variation: "arrows",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["1", "2", "3"],
            right: ["1", "2", "3"],
            arrows: [
              [0, 2],
              [1, 0],
              [2, 1],
            ],
            names: ["X", "X"],
          },
          truth: { one: true, onto: true },
          steps: [
            {
              title: "Use one-one",
              say: "The three elements go to three different images.",
              show: {
                mark: [
                  [0, 2],
                  [1, 0],
                  [2, 1],
                ],
                note: "three different places",
              },
              settles: ["one"],
            },
            {
              title: "Count",
              say: "The co-domain has only three elements. So every one of them is an image.",
              show: { note: "nobody is left alone" },
              settles: ["onto"],
            },
            {
              title: "Remember",
              say: "This works for every ==finite== set X and $f : X \\to X$. For infinite sets it can fail: $f(x) = 2x$ on $\\mathbf{N}$ is one-one but not onto.",
            },
          ],
          answer: "f must be onto.",
          exam: [
            "f is one-one, so the three elements of {1, 2, 3} are taken to 3 different elements of the co-domain {1, 2, 3}.",
            "The co-domain has only 3 elements. So each of them is an image. Hence f is **onto**.",
          ],
        },
      ],
    },
    {
      n: 15,
      ask: x`Let $f : \{2, 3, 4, 5\} \to \{3, 4, 5, 9\}$ and $g : \{3, 4, 5, 9\} \to \{7, 11, 15\}$ be functions defined as $f(2) = 3, f(3) = 4, f(4) = f(5) = 5$ and $g(3) = g(4) = 7$ and $g(5) = g(9) = 11$. Find gof.`,
      key: x`gof means ==first f, then g==. Follow the arrows from left to right.`,
      variation: "compose",
      trap: x`$gof(x) = g(f(x))$. The function next to x works first.`,
      parts: [
        {
          picture: {
            kind: "chain",
            sets: [
              ["2", "3", "4", "5"],
              ["3", "4", "5", "9"],
              ["7", "11", "15"],
            ],
            f: [
              [0, 0],
              [1, 1],
              [2, 2],
              [3, 2],
            ],
            g: [
              [0, 0],
              [1, 0],
              [2, 1],
              [3, 1],
            ],
          },
          steps: [
            {
              title: "First f",
              say: "f leads from the first set to the second.",
              show: { stage: 0 },
            },
            {
              title: "Then g",
              say: "g takes over where f has arrived.",
              show: { stage: 1 },
            },
            {
              title: "Follow 2",
              say: x`$2 \to 3 \to 7$. So $gof(2) = g(f(2)) = g(3) = 7$.`,
              show: { stage: 2, trace: 0, note: "2 → 3 → 7" },
            },
            {
              title: "Do the same for 3, 4 and 5",
              say: "Tap an element in the picture to follow it.",
              math: [
                x`gof(3) = g(4) = 7, \quad gof(4) = g(5) = 11, \quad gof(5) = g(5) = 11`,
              ],
              show: { stage: 2, trace: 2, note: "4 → 5 → 11" },
            },
          ],
          answer: x`$gof = \{(2, 7), (3, 7), (4, 11), (5, 11)\}$`,
          exam: [
            x`$gof(2) = g(f(2)) = g(3) = 7$`,
            x`$gof(3) = g(f(3)) = g(4) = 7$`,
            x`$gof(4) = g(f(4)) = g(5) = 11$`,
            x`$gof(5) = g(f(5)) = g(5) = 11$`,
          ],
        },
      ],
    },
    {
      n: 16,
      ask: x`Find gof and fog, if $f : \mathbf{R} \to \mathbf{R}$ and $g : \mathbf{R} \to \mathbf{R}$ are given by $f(x) = \cos x$ and $g(x) = 3x^2$. Show that $gof \ne fog$.`,
      key: x`Put the ==whole inner function== in the place of x.`,
      variation: "compose",
      parts: [
        {
          picture: graph({
            f: "3cos(x)^2",
            g: "cos(3x^2)",
            name: "gof and fog",
            domain: "R",
            codomain: "R",
            x: [-2.2, 2.2],
            y: [-1.6, 3.6],
          }),
          steps: [
            {
              title: "gof: first f, then g",
              say: x`Put $\cos x$ into $3x^2$.`,
              math: [x`gof(x) = g(\cos x) = 3(\cos x)^2 = 3\cos^2 x`],
              show: { note: "blue curve" },
            },
            {
              title: "fog: first g, then f",
              say: x`Put $3x^2$ into $\cos x$.`,
              math: [x`fog(x) = f(3x^2) = \cos(3x^2)`],
              show: { note: "yellow curve" },
            },
            {
              title: "Compare at x = 0",
              say: "One different value is enough to show that two functions are not equal.",
              math: [x`gof(0) = 3\cos^2 0 = 3, \qquad fog(0) = \cos 0 = 1`],
              show: { trace: 0, note: "3 and 1 at x = 0" },
            },
          ],
          answer: x`$gof(x) = 3\cos^2 x$ and $fog(x) = \cos 3x^2$. They are different.`,
          exam: [
            x`$gof(x) = g(f(x)) = g(\cos x) = 3\cos^2 x$`,
            x`$fog(x) = f(g(x)) = f(3x^2) = \cos 3x^2$`,
            x`At $x = 0$: $3\cos^2 0 = 3$ but $\cos 0 = 1$. Hence $gof \ne fog$.`,
          ],
        },
      ],
    },
    {
      n: 17,
      ask: x`Let $f : \mathbf{N} \to Y$ be a function defined as $f(x) = 4x + 3$, where, $Y = \{y \in \mathbf{N} : y = 4x + 3 \text{ for some } x \in \mathbf{N}\}$. Show that f is invertible. Find the inverse.`,
      key: x`==Solve $y = 4x + 3$ for x.== The result is the inverse. Then check both ways.`,
      variation: "compose",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["1", "2", "3", "4"],
            right: ["7", "11", "15", "19"],
            arrows: [
              [0, 0],
              [1, 1],
              [2, 2],
              [3, 3],
            ],
            names: ["N", "Y"],
          },
          steps: [
            {
              title: "Look at Y",
              say: "Y contains exactly the images 7, 11, 15, 19, … So nobody in Y is left alone.",
            },
            {
              title: "Go back",
              say: "Solve for x: first take away 3, then divide by 4.",
              math: [x`y = 4x + 3 \ \Rightarrow\ x = \frac{y - 3}{4}`],
              show: { mark: [[1, 1]], note: "11 goes back to 2" },
            },
            {
              title: "Define g and check",
              say: x`Let $g(y) = \frac{y-3}{4}$. Going there and back must change nothing.`,
              math: [
                x`gof(x) = \frac{(4x + 3) - 3}{4} = x`,
                x`fog(y) = 4 \cdot \frac{y - 3}{4} + 3 = y`,
              ],
            },
          ],
          answer: x`f is invertible and $f^{-1}(y) = \frac{y - 3}{4}$.`,
          exam: [
            x`Let $y \in Y$. Then $y = 4x + 3$ for some $x \in \mathbf{N}$, so $x = \frac{y-3}{4}$. Define $g : Y \to \mathbf{N}$ by $g(y) = \frac{y-3}{4}$.`,
            x`$gof(x) = g(4x+3) = \frac{(4x+3)-3}{4} = x$, so $gof = I_{\mathbf{N}}$.`,
            x`$fog(y) = f\left(\frac{y-3}{4}\right) = 4 \cdot \frac{y-3}{4} + 3 = y$, so $fog = I_Y$.`,
            x`Hence f is **invertible** and $f^{-1}(y) = \frac{y-3}{4}$.`,
          ],
        },
      ],
    },
    {
      n: 18,
      ask: x`If $R_1$ and $R_2$ are equivalence relations in a set A, show that $R_1 \cap R_2$ is also an equivalence relation.`,
      key: "==“In the intersection” means “in both”.== Do each step in both relations, then put them together.",
      variation: "subset",
      trap: x`The union $R_1 \cup R_2$ need not be transitive.`,
      parts: [
        {
          picture: two.picture,
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Take two relations",
              say: x`Example: $R_1$ says “the difference is a multiple of 2”. $R_2$ says “a multiple of 3”.`,
              show: { note: "R₁: multiples of 2" },
            },
            {
              title: "The second relation",
              say: x`Here are the arrows of $R_2$.`,
              show: { pairs: three.pairs, note: "R₂: multiples of 3" },
            },
            {
              title: "Reflexive?",
              say: x`$(a, a)$ is in $R_1$ and in $R_2$. So it is in $R_1 \cap R_2$.`,
              show: {
                pairs: both.pairs,
                good: both.loops,
                note: "arrows that are in both",
              },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$(a, b)$ in both gives $(b, a)$ in both.`,
              show: {
                pairs: both.pairs,
                good: both.at([1, 7], [7, 1]),
                note: "1 and 7 differ by 6",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`$(a, b)$ and $(b, c)$ in both gives $(a, c)$ in $R_1$ and $(a, c)$ in $R_2$. So it is in the intersection.`,
              show: {
                pairs: both.pairs,
                rooms: true,
                note: "the rooms got smaller",
              },
              settles: ["t"],
            },
          ],
          answer: x`$R_1 \cap R_2$ is an equivalence relation.`,
          exam: [
            x`$(a,a) \in R_1$ and $(a,a) \in R_2$ for all $a \in A$. So $(a,a) \in R_1 \cap R_2$: **reflexive**.`,
            x`$(a,b) \in R_1 \cap R_2 \Rightarrow (a,b) \in R_1$ and $(a,b) \in R_2 \Rightarrow (b,a) \in R_1$ and $(b,a) \in R_2 \Rightarrow (b,a) \in R_1 \cap R_2$: **symmetric**.`,
            x`$(a,b), (b,c) \in R_1 \cap R_2 \Rightarrow (a,c) \in R_1$ and $(a,c) \in R_2 \Rightarrow (a,c) \in R_1 \cap R_2$: **transitive**.`,
            x`Hence $R_1 \cap R_2$ is an **equivalence relation**.`,
          ],
        },
      ],
    },
    {
      n: 19,
      ask: x`Let R be a relation on the set A of ordered pairs of positive integers defined by $(x, y)\,R\,(u, v)$ if and only if $xv = yu$. Show that R is an equivalence relation.`,
      key: x`Divide by $yv$: ==$\frac{x}{y} = \frac{u}{v}$==. Two pairs are related when they are the same fraction.`,
      variation: "same",
      parts: [
        {
          picture: {
            kind: "relation",
            items: fractions.map(([p, q]) => ({ label: `(${p},${q})` })),
            pairs: pairsWhere(
              6,
              (i, j) =>
                fractions[i][0] * fractions[j][1] ===
                fractions[i][1] * fractions[j][0],
            ),
            caption: "arrow (x, y) → (u, v) when xv = yu",
          },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Understand the rule",
              say: x`$(1, 2)$ and $(2, 4)$ are related, because $1 \times 4 = 2 \times 2$. Both stand for the fraction $\frac{1}{2}$.`,
              show: { mark: [[0, 1]], note: "1/2 = 2/4" },
            },
            {
              title: "Reflexive?",
              say: x`$(x, y)\,R\,(x, y)$ needs $xy = yx$. That is always true.`,
              show: {
                good: [
                  [0, 0],
                  [1, 1],
                  [2, 2],
                  [3, 3],
                  [4, 4],
                  [5, 5],
                ],
                note: "all loops",
              },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$xv = yu$ is the same as $uy = vx$. That is $(u, v)\,R\,(x, y)$.`,
              show: {
                good: [
                  [0, 1],
                  [1, 0],
                ],
                note: "there and back",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`Let $xv = yu$ and $ub = va$. Write them as fractions.`,
              math: [
                x`\frac{x}{y} = \frac{u}{v} \ \text{ and }\ \frac{u}{v} = \frac{a}{b} \ \Rightarrow\ \frac{x}{y} = \frac{a}{b} \ \Rightarrow\ xb = ya`,
              ],
              show: {
                mark: [
                  [0, 1],
                  [1, 2],
                ],
                good: [[0, 2]],
                note: "1/2 = 2/4 = 3/6",
              },
              settles: ["t"],
            },
            {
              title: "The rooms",
              say: "Each room holds one fraction in all its forms.",
              show: { rooms: true, note: "1/2, 1/3 and 2/3" },
            },
          ],
          answer: "R is an equivalence relation.",
          exam: [
            x`$xy = yx$, so $(x,y)\,R\,(x,y)$ for all $(x,y) \in A$. R is **reflexive**.`,
            x`$(x,y)\,R\,(u,v) \Rightarrow xv = yu \Rightarrow uy = vx \Rightarrow (u,v)\,R\,(x,y)$. R is **symmetric**.`,
            x`Let $(x,y)\,R\,(u,v)$ and $(u,v)\,R\,(a,b)$. Then $xv = yu$ and $ub = va$, so $\frac{x}{y} = \frac{u}{v} = \frac{a}{b}$.`,
            x`So $xb = ya$, that is $(x,y)\,R\,(a,b)$. R is **transitive**. Hence R is an **equivalence relation**.`,
          ],
        },
      ],
    },
    {
      n: 20,
      ask: x`Let $X = \{1, 2, \dots, 9\}$. Let $R_1$ be a relation in X given by $R_1 = \{(x, y) : x - y \text{ is divisible by } 3\}$ and $R_2$ be another relation on X given by $R_2 = \{(x, y) : \{x, y\} \subset \{1, 4, 7\} \text{ or } \{x, y\} \subset \{2, 5, 8\} \text{ or } \{x, y\} \subset \{3, 6, 9\}\}$. Show that $R_1 = R_2$.`,
      key: x`Two sets are equal when ==each one is inside the other==: $R_1 \subset R_2$ and $R_2 \subset R_1$.`,
      variation: "multiple",
      parts: [
        {
          picture: nine.picture,
          steps: [
            {
              title: "Look at the three sets",
              say: "In each set, every step is 3: 1, 4, 7 and 2, 5, 8 and 3, 6, 9.",
              show: { rooms: true, note: "remainder 1, 2 and 0" },
            },
            {
              title: x`R₁ is inside R₂`,
              say: x`If $x - y$ is divisible by 3, then x and y have the same remainder. So they stand in the same set.`,
              show: { mark: nine.at([1, 7]), note: "7 − 1 = 6" },
            },
            {
              title: "R₂ is inside R₁",
              say: "Two numbers of the same set differ by 0, 3 or 6. All are divisible by 3.",
              show: {
                mark: nine.at([2, 5], [5, 8]),
                good: nine.at([2, 8]),
                note: "3 + 3 = 6",
              },
            },
          ],
          answer: x`$R_1 = R_2$`,
          exam: [
            x`In each of the sets $\{1,4,7\}$, $\{2,5,8\}$, $\{3,6,9\}$ the difference of any two elements is a multiple of 3.`,
            x`$(x,y) \in R_1 \Rightarrow x - y$ is a multiple of 3 $\Rightarrow$ x and y are in the same one of these sets $\Rightarrow (x,y) \in R_2$. So $R_1 \subset R_2$.`,
            x`$(x,y) \in R_2 \Rightarrow$ x and y are in the same set $\Rightarrow x - y$ is divisible by 3 $\Rightarrow (x,y) \in R_1$. So $R_2 \subset R_1$.`,
            x`Hence $R_1 = R_2$.`,
          ],
        },
      ],
    },
    {
      n: 21,
      ask: x`Let $f : X \to Y$ be a function. Define a relation R in X given by $R = \{(a, b) : f(a) = f(b)\}$. Examine whether R is an equivalence relation or not.`,
      key: "“Same image” is a ==same-something== relation.",
      variation: "same",
      parts: [
        {
          picture: squares.picture,
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "See it with f(x) = x²",
              say: x`$-2$ and 2 have the same image 4. So they are related.`,
              show: { mark: squares.at([-2, 2]), note: "4 = 4" },
            },
            {
              title: "Reflexive and symmetric",
              say: x`$f(a) = f(a)$ is always true. And $f(a) = f(b)$ gives $f(b) = f(a)$.`,
              show: {
                good: [...squares.loops, ...squares.at([-1, 1], [1, -1])],
                note: "loops and ways back",
              },
              settles: ["r", "s"],
            },
            {
              title: "Transitive?",
              say: x`$f(a) = f(b)$ and $f(b) = f(c)$ give $f(a) = f(c)$.`,
              math: [x`f(a) = f(b) = f(c)`],
              settles: ["t"],
            },
            {
              title: "The rooms",
              say: "All elements with the same image share a room.",
              show: { rooms: true, note: "images 4, 1 and 0" },
            },
          ],
          answer: "Yes, R is an equivalence relation.",
          exam: [
            x`$f(a) = f(a)$ for every $a \in X$. So $(a,a) \in R$: **reflexive**.`,
            x`$(a,b) \in R \Rightarrow f(a) = f(b) \Rightarrow f(b) = f(a) \Rightarrow (b,a) \in R$: **symmetric**.`,
            x`$(a,b), (b,c) \in R \Rightarrow f(a) = f(b)$ and $f(b) = f(c) \Rightarrow f(a) = f(c) \Rightarrow (a,c) \in R$: **transitive**.`,
            "Hence R is an **equivalence relation**.",
          ],
        },
      ],
    },
    {
      n: 22,
      ask: x`Find the number of all one-one functions from set $A = \{1, 2, 3\}$ to itself.`,
      key: "The three elements choose their images one after the other: ==3, then 2, then 1==.",
      variation: "count",
      parts: [
        {
          picture: { kind: "seats", n: 3 },
          steps: [
            {
              title: "Let them choose",
              say: "1 can choose from 3 images. 2 must take another one: 2 choices. For 3 only one is left.",
              show: { stage: 1, note: "no image twice" },
            },
            {
              title: "Multiply",
              say: "Each such function is a permutation of the symbols 1, 2, 3.",
              math: [x`3! = 3 \times 2 \times 1 = 6`],
              show: { stage: 2 },
            },
          ],
          answer: x`$3! = 6$`,
          exam: [
            x`A one-one function from $\{1,2,3\}$ to itself is a permutation of the three symbols 1, 2, 3.`,
            x`So the number of one-one functions is $3! = 6$.`,
          ],
        },
      ],
    },
    {
      n: 23,
      ask: x`Let $A = \{1, 2, 3\}$. Then show that the number of relations containing $(1, 2)$ and $(2, 3)$ which are reflexive and transitive but not symmetric is three.`,
      key: "First put in what you ==must==. Then try to add the free pairs one by one.",
      variation: "count",
      parts: [
        {
          picture: order.picture,
          steps: [
            {
              title: "What must be there",
              say: x`The three loops, the two given pairs, and the short cut $(1, 3)$. This is $R_1$. It is not symmetric.`,
              show: {
                mark: order.at([1, 2], [2, 3]),
                good: [...order.loops, ...order.at([1, 3])],
                note: "R₁: first relation",
              },
            },
            {
              title: "Add (2, 1)",
              say: x`All chains still have their short cut. $(2, 3)$ has no way back, so it is not symmetric. This is $R_2$.`,
              show: {
                pairs: withBack.pairs,
                good: withBack.at([2, 1]),
                note: "R₂: second relation",
              },
            },
            {
              title: "Or add (3, 2)",
              say: x`The same works here: $(1, 2)$ has no way back. This is $R_3$.`,
              show: {
                pairs: withBack2.pairs,
                good: withBack2.at([3, 2]),
                note: "R₃: third relation",
              },
            },
            {
              title: "Anything more?",
              say: x`If we add $(3, 1)$, or both $(2, 1)$ and $(3, 2)$, then transitivity forces ==all nine pairs==. That relation is symmetric, so it is not allowed.`,
              show: {
                pairs: all.pairs,
                note: "all 9 pairs: symmetric, not allowed",
              },
            },
          ],
          answer: "There are three such relations.",
          exam: [
            x`The smallest such relation is $R_1 = \{(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)\}$.`,
            x`Adding $(2,1)$ gives $R_2$ and adding $(3,2)$ gives $R_3$. Both are reflexive and transitive but not symmetric.`,
            x`If we add $(2,1)$ and $(3,2)$ together, or $(3,1)$, transitivity forces all remaining pairs. Then the relation is symmetric.`,
            "So the number of such relations is **three**.",
          ],
        },
      ],
    },
    {
      n: 24,
      ask: x`Show that the number of equivalence relation in the set $\{1, 2, 3\}$ containing $(1, 2)$ and $(2, 1)$ is two.`,
      key: "1 and 2 share a room. ==3 has two choices.==",
      variation: "count",
      parts: [
        {
          picture: pair.picture,
          steps: [
            {
              title: "The smallest one",
              say: "Three loops and the two given pairs. 3 lives alone.",
              show: { rooms: true, note: "{1, 2} and {3}" },
            },
            {
              title: "Add one more pair",
              say: x`Say $(2, 3)$. Symmetric needs $(3, 2)$. Transitive then needs $(1, 3)$ and $(3, 1)$. ==Everything is filled.==`,
              show: {
                pairs: all.pairs,
                good: all.at([2, 3], [3, 2], [1, 3], [3, 1]),
                note: "4 more pairs, all forced",
              },
            },
            {
              title: "Count",
              say: "So there is the smallest one and the universal one. No other.",
              show: { pairs: all.pairs, rooms: true, note: "one room for all" },
            },
          ],
          answer: "There are two such equivalence relations.",
          exam: [
            x`The smallest one is $R_1 = \{(1,1),(2,2),(3,3),(1,2),(2,1)\}$.`,
            x`Only $(2,3),(3,2),(1,3),(3,1)$ are left. If we add one, say $(2,3)$, symmetry needs $(3,2)$, and transitivity needs $(1,3)$ and $(3,1)$. This is the universal relation.`,
            "So the total number is **two**.",
          ],
        },
      ],
    },
    {
      n: 25,
      ask: x`Consider the identity function $I_{\mathbf{N}} : \mathbf{N} \to \mathbf{N}$ defined as $I_{\mathbf{N}}(x) = x\ \forall\ x \in \mathbf{N}$. Show that although $I_{\mathbf{N}}$ is onto but $I_{\mathbf{N}} + I_{\mathbf{N}} : \mathbf{N} \to \mathbf{N}$ defined as $(I_{\mathbf{N}} + I_{\mathbf{N}})(x) = I_{\mathbf{N}}(x) + I_{\mathbf{N}}(x) = x + x = 2x$ is not onto.`,
      key: x`$x + x = 2x$ is always even. ==Show one odd number.==`,
      variation: "domain",
      parts: [
        {
          picture: graph({
            f: "2x",
            g: "x",
            name: "2x and x on N",
            domain: "N",
            codomain: "N",
            x: [-0.6, 5],
            y: [-0.8, 10],
          }),
          steps: [
            {
              title: "The identity is onto",
              say: x`Every natural number $y$ is the image of itself. These are the yellow rings.`,
              math: [x`I_{\mathbf{N}}(y) = y`],
            },
            {
              title: "The sum is not",
              say: x`The blue dots show $2x$: 2, 4, 6, … Take 3. $2x = 3$ gives $x = \frac{3}{2}$, which is not in $\mathbf{N}$.`,
              show: { level: 3, note: "no blue dot at the height 3" },
            },
          ],
          answer: x`$I_{\mathbf{N}}$ is onto, but $I_{\mathbf{N}} + I_{\mathbf{N}}$ is not onto.`,
          exam: [
            x`For every $y \in \mathbf{N}$, $I_{\mathbf{N}}(y) = y$. So $I_{\mathbf{N}}$ is **onto**.`,
            x`For $3 \in \mathbf{N}$ there is no $x \in \mathbf{N}$ with $(I_{\mathbf{N}} + I_{\mathbf{N}})(x) = 2x = 3$. So $I_{\mathbf{N}} + I_{\mathbf{N}}$ is **not onto**.`,
          ],
        },
      ],
    },
    {
      n: 26,
      ask: x`Consider a function $f : \left[0, \frac{\pi}{2}\right] \to \mathbf{R}$ given by $f(x) = \sin x$ and $g : \left[0, \frac{\pi}{2}\right] \to \mathbf{R}$ given by $g(x) = \cos x$. Show that f and g are one-one, but $f + g$ is not one-one.`,
      key: x`Try the ==two end points== 0 and $\frac{\pi}{2}$ in $\sin x + \cos x$.`,
      variation: "even",
      parts: [
        {
          id: "f and g",
          ask: x`$\sin x$ and $\cos x$ on $\left[0, \frac{\pi}{2}\right]$`,
          picture: graph({
            f: "sin(x)",
            g: "cos(x)",
            name: "sin x and cos x",
            domain: "R",
            codomain: "R",
            x: [0, 1.5708],
            marks: [
              [0.7854, "π/4"],
              [1.5708, "π/2"],
            ],
            y: [-0.3, 1.6],
          }),
          truth: { one: true },
          steps: [
            {
              title: "sin x only climbs",
              say: x`From 0 to $\frac{\pi}{2}$ the blue curve goes up all the time. So no height comes twice.`,
              show: { level: 0.5, note: "blue: one meeting point" },
            },
            {
              title: "cos x only falls",
              say: "The yellow curve goes down all the time. So again no height comes twice. Both are one-one.",
              show: { note: "always down, never the same height" },
              settles: ["one"],
            },
          ],
          answer: "f and g are one-one.",
          exam: [
            x`For two distinct elements $x_1, x_2 \in \left[0, \frac{\pi}{2}\right]$, $\sin x_1 \ne \sin x_2$ and $\cos x_1 \ne \cos x_2$. So f and g are **one-one**.`,
          ],
        },
        {
          id: "f + g",
          ask: x`$(f + g)(x) = \sin x + \cos x$`,
          picture: graph({
            f: "sin(x)+cos(x)",
            name: "sin x + cos x",
            domain: "R",
            codomain: "R",
            x: [0, 1.5708],
            marks: [
              [0.7854, "π/4"],
              [1.5708, "π/2"],
            ],
            y: [-0.3, 1.8],
          }),
          truth: { one: false },
          steps: [
            {
              title: "Test the end points",
              say: "The sum climbs first and falls afterwards. Both ends have the same height.",
              math: [
                x`(f+g)(0) = \sin 0 + \cos 0 = 0 + 1 = 1`,
                x`(f+g)\left(\tfrac{\pi}{2}\right) = \sin\tfrac{\pi}{2} + \cos\tfrac{\pi}{2} = 1 + 0 = 1`,
              ],
              show: { same: [0, 1.5708], note: "both ends at the height 1" },
              settles: ["one"],
            },
          ],
          answer: "f + g is not one-one.",
          exam: [
            x`$(f+g)(0) = \sin 0 + \cos 0 = 1$ and $(f+g)\left(\frac{\pi}{2}\right) = \sin\frac{\pi}{2} + \cos\frac{\pi}{2} = 1$.`,
            x`But $0 \ne \frac{\pi}{2}$. So $f + g$ is **not one-one**.`,
          ],
        },
      ],
    },
  ],
};
