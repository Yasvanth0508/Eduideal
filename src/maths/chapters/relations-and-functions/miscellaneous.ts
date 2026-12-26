import type { Exercise } from "../../lib/types";
import { on } from "./tools";

const x = String.raw;
const loops = on([1, 2, 3], (a, b) => a === b);
const star = on([1, 2, 3], (a, b) => a === b || a === 1 || b === 1);
const all = on([1, 2, 3], () => true);
const pair = on([1, 2, 3], (a, b) => a === b || (a < 3 && b < 3));

export const miscellaneous: Exercise = {
  id: "misc",
  name: "Miscellaneous Exercise",
  about: "Mixed sums: harder functions, subsets and counting",
  sums: [
    {
      n: 1,
      ask: x`Show that the function $f : \mathbf{R} \to \{x \in \mathbf{R} : -1 < x < 1\}$ defined by $f(x) = \frac{x}{1 + |x|}$, $x \in \mathbf{R}$ is one one and onto function.`,
      key: x`==Split into two cases==: $x \ge 0$ and $x < 0$. The modulus disappears. Also note: $f(x)$ has the same sign as $x$.`,
      variation: "modulus",
      trap: "For one-one you must also explain why a positive x and a negative x cannot share an image.",
      parts: [
        {
          picture: {
            kind: "graph",
            f: "x/(1+|x|)",
            name: "f(x) = x/(1 + |x|)",
            domain: "R",
            codomain: "(−1, 1)",
            x: [-8, 8],
            y: [-1.4, 1.4],
            guides: [{ y: 1 }, { y: -1 }],
          },
          truth: { one: true, onto: true },
          steps: [
            {
              title: "See the shape",
              say: x`The curve climbs from $-1$ to $1$ but never touches these two values. The denominator is always larger than $|x|$.`,
            },
            {
              title: "Remove the modulus",
              say: "Write the two cases.",
              math: [
                x`f(x) = \begin{cases} \dfrac{x}{1 + x}, & x \ge 0 \\[2mm] \dfrac{x}{1 - x}, & x < 0 \end{cases}`,
              ],
            },
            {
              title: "One-one: signs first",
              say: x`$1 + |x|$ is positive, so $f(x)$ has the sign of $x$. If $f(x_1) = f(x_2)$, then $x_1$ and $x_2$ have the ==same sign==. Only two cases are left.`,
              math: [
                x`x_1, x_2 \ge 0:\quad \frac{x_1}{1+x_1} = \frac{x_2}{1+x_2} \Rightarrow x_1 + x_1x_2 = x_2 + x_1x_2 \Rightarrow x_1 = x_2`,
                x`x_1, x_2 < 0:\quad \frac{x_1}{1-x_1} = \frac{x_2}{1-x_2} \Rightarrow x_1 - x_1x_2 = x_2 - x_1x_2 \Rightarrow x_1 = x_2`,
              ],
              show: { level: 0.5, note: "one meeting point" },
              settles: ["one"],
            },
            {
              title: "Onto: solve for x in each case",
              say: x`Take $y$ with $-1 < y < 1$.`,
              math: [
                x`0 \le y < 1:\quad y = \frac{x}{1+x} \Rightarrow x = \frac{y}{1-y} \ge 0`,
                x`-1 < y < 0:\quad y = \frac{x}{1-x} \Rightarrow x = \frac{y}{1+y} < 0`,
              ],
              show: { level: -0.75, note: "every height between −1 and 1" },
              settles: ["onto"],
            },
          ],
          answer: "f is one-one and onto.",
          exam: [
            x`$1 + |x| > 0$, so $f(x)$ and $x$ have the same sign. Let $f(x_1) = f(x_2)$. Then $x_1, x_2$ are both $\ge 0$ or both $< 0$.`,
            x`If $x_1, x_2 \ge 0$: $\frac{x_1}{1+x_1} = \frac{x_2}{1+x_2} \Rightarrow x_1 + x_1x_2 = x_2 + x_1x_2 \Rightarrow x_1 = x_2$.`,
            x`If $x_1, x_2 < 0$: $\frac{x_1}{1-x_1} = \frac{x_2}{1-x_2} \Rightarrow x_1 - x_1x_2 = x_2 - x_1x_2 \Rightarrow x_1 = x_2$. So f is **one-one**.`,
            x`Let $-1 < y < 1$. If $y \ge 0$, take $x = \frac{y}{1-y} \ge 0$. Then $f(x) = \frac{\frac{y}{1-y}}{1 + \frac{y}{1-y}} = y$.`,
            x`If $y < 0$, take $x = \frac{y}{1+y} < 0$. Then $f(x) = \frac{\frac{y}{1+y}}{1 - \frac{y}{1+y}} = y$. So f is **onto**.`,
          ],
        },
      ],
    },
    {
      n: 2,
      ask: x`Show that the function $f : \mathbf{R} \to \mathbf{R}$ given by $f(x) = x^3$ is injective.`,
      key: x`Factorise: ==$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$==. The second bracket is zero only when both numbers are 0.`,
      variation: "modulus",
      parts: [
        {
          picture: {
            kind: "graph",
            f: "x^3",
            name: "f(x) = x³",
            domain: "R",
            codomain: "R",
            x: [-2.6, 2.6],
            y: [-9, 9],
          },
          truth: { one: true },
          steps: [
            {
              title: "Start as always",
              say: x`Let $f(x_1) = f(x_2)$.`,
              math: [
                x`x_1^3 - x_2^3 = 0 \ \Rightarrow\ (x_1 - x_2)(x_1^2 + x_1x_2 + x_2^2) = 0`,
              ],
              show: { level: 1 },
            },
            {
              title: "Look at the second bracket",
              say: "Complete the square. A sum of two squares is zero only if both are zero.",
              math: [
                x`x_1^2 + x_1x_2 + x_2^2 = \left(x_1 + \tfrac{x_2}{2}\right)^2 + \tfrac{3}{4}x_2^2`,
              ],
              show: { level: -3 },
            },
            {
              title: "Conclude",
              say: x`If the second bracket is 0, then $x_1 = x_2 = 0$. If not, then $x_1 - x_2 = 0$. In both cases $x_1 = x_2$.`,
              show: { level: 5, note: "always exactly one meeting point" },
              settles: ["one"],
            },
          ],
          answer: "f is injective.",
          exam: [
            x`Let $f(x_1) = f(x_2)$, that is $x_1^3 = x_2^3$.`,
            x`Then $(x_1 - x_2)(x_1^2 + x_1x_2 + x_2^2) = 0$.`,
            x`$x_1^2 + x_1x_2 + x_2^2 = \left(x_1 + \frac{x_2}{2}\right)^2 + \frac{3}{4}x_2^2$ is zero only when $x_1 = x_2 = 0$.`,
            x`So in every case $x_1 = x_2$. Hence f is **injective**.`,
          ],
        },
      ],
    },
    {
      n: 3,
      ask: x`Given a non empty set X, consider $P(X)$ which is the set of all subsets of X. Define the relation R in $P(X)$ as follows: For subsets A, B in $P(X)$, $A\,R\,B$ if and only if $A \subset B$. Is R an equivalence relation on $P(X)$? Justify your answer.`,
      key: x`“$\subset$” behaves like “$\le$”. So reflexive yes, transitive yes, ==symmetric no==. Use $\emptyset$ and X as the example.`,
      variation: "subset",
      parts: [
        {
          picture: { kind: "subsets" },
          truth: { r: true, s: false, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: x`Every set is a subset of itself: $A \subset A$.`,
              show: { stage: 1, note: "every set contains itself" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$\emptyset \subset X$ is true. But $X \subset \emptyset$ is false, because X is not empty.`,
              show: { stage: 2, note: "up is possible, down is not" },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`If $A \subset B$ and $B \subset C$, then $A \subset C$.`,
              show: { stage: 3, note: "{1} ⊂ {1,2} ⊂ {1,2,3}" },
              settles: ["t"],
            },
          ],
          answer:
            "No. R is reflexive and transitive but not symmetric. So it is not an equivalence relation.",
          exam: [
            x`$A \subset A$ for every $A \in P(X)$. So R is **reflexive**.`,
            x`If $A \subset B$ and $B \subset C$, then $A \subset C$. So R is **transitive**.`,
            x`X is non-empty. $\emptyset \subset X$, so $\emptyset\,R\,X$. But $X \not\subset \emptyset$. So R is **not symmetric**.`,
            "Hence R is **not an equivalence relation**.",
          ],
        },
      ],
    },
    {
      n: 4,
      ask: x`Find the number of all onto functions from the set $\{1, 2, 3, \dots, n\}$ to itself.`,
      key: x`On a finite set, ==onto to itself means one-one too==. So just count the ways to arrange n things.`,
      variation: "count",
      parts: [
        {
          picture: { kind: "seats" },
          steps: [
            {
              title: "Turn it into a seating plan",
              say: "n elements must cover all n images. So no image can be used twice: the function is also one-one.",
              show: { stage: 0 },
            },
            {
              title: "Count the choices",
              say: x`1 has $n$ choices. 2 has $n - 1$ choices left. 3 has $n - 2$. The last one has a single choice.`,
              show: { stage: 1, note: "one choice less each time" },
            },
            {
              title: "Multiply",
              say: "Move the slider and watch how fast it grows.",
              math: [x`n \times (n-1) \times (n-2) \times \dots \times 1 = n!`],
              show: { stage: 2 },
            },
          ],
          answer: x`$n!$`,
          exam: [
            x`An onto function from a finite set to itself is also one-one.`,
            x`So each onto function is an arrangement (permutation) of the n symbols $1, 2, \dots, n$.`,
            x`The number of such arrangements is $n!$. So the number of onto functions is **$n!$**.`,
          ],
        },
      ],
    },
    {
      n: 5,
      ask: x`Let $A = \{-1, 0, 1, 2\}$, $B = \{-4, -2, 0, 2\}$ and $f, g : A \to B$ be functions defined by $f(x) = x^2 - x$, $x \in A$ and $g(x) = 2\left|x - \frac{1}{2}\right| - 1$, $x \in A$. Are f and g equal? Justify your answer.`,
      key: "The formulas look different. That does not matter. ==Compare the four values.==",
      variation: "equal",
      parts: [
        {
          picture: {
            kind: "graph",
            f: "x^2-x",
            g: "2|x-0.5|-1",
            name: "f and g",
            domain: "list",
            list: [-1, 0, 1, 2],
            codomain: "B",
            x: [-2, 3],
            y: [-1.6, 3],
          },
          steps: [
            {
              title: "Values of f",
              say: x`Put $-1, 0, 1, 2$ into $x^2 - x$. These are the blue dots.`,
              math: [x`f(-1) = 2,\quad f(0) = 0,\quad f(1) = 0,\quad f(2) = 2`],
            },
            {
              title: "Values of g",
              say: x`Put the same numbers into $2|x - \frac{1}{2}| - 1$. These are the yellow rings.`,
              math: [
                x`g(-1) = 2 \cdot \tfrac{3}{2} - 1 = 2,\quad g(0) = 2 \cdot \tfrac{1}{2} - 1 = 0`,
                x`g(1) = 2 \cdot \tfrac{1}{2} - 1 = 0,\quad g(2) = 2 \cdot \tfrac{3}{2} - 1 = 2`,
              ],
              show: { note: "every ring sits on a dot" },
            },
            {
              title: "Compare",
              say: x`$f(a) = g(a)$ for every $a \in A$. Two functions with the same domain, co-domain and values are equal.`,
              show: { note: "on all of R they would be different" },
            },
          ],
          answer: "Yes, f and g are equal.",
          exam: [
            x`$f(-1) = (-1)^2 - (-1) = 2$ and $g(-1) = 2\left|-\frac{3}{2}\right| - 1 = 2$`,
            x`$f(0) = 0$ and $g(0) = 2\left|-\frac{1}{2}\right| - 1 = 0$`,
            x`$f(1) = 1 - 1 = 0$ and $g(1) = 2\left|\frac{1}{2}\right| - 1 = 0$`,
            x`$f(2) = 4 - 2 = 2$ and $g(2) = 2\left|\frac{3}{2}\right| - 1 = 2$`,
            x`So $f(a) = g(a)$ for all $a \in A$. Hence **f and g are equal**.`,
          ],
        },
      ],
    },
    {
      n: 6,
      ask: x`Let $A = \{1, 2, 3\}$. Then number of relations containing $(1, 2)$ and $(1, 3)$ which are reflexive and symmetric but not transitive is`,
      options: ["1", "2", "3", "4"],
      key: "Put in what you ==must==. Then ask what is still free.",
      variation: "count",
      parts: [
        {
          picture: star.picture,
          steps: [
            {
              title: "Reflexive: add the loops",
              say: x`$(1,1), (2,2), (3,3)$ must be there.`,
              show: { pairs: loops.pairs, good: loops.pairs, note: "3 loops" },
            },
            {
              title: "Given pairs and their way back",
              say: x`$(1,2)$ and $(1,3)$ are given. Symmetric means $(2,1)$ and $(3,1)$ too.`,
              show: {
                good: star.at([1, 2], [2, 1], [1, 3], [3, 1]),
                note: "now 7 pairs",
              },
            },
            {
              title: "Is it transitive?",
              say: x`$2 \to 1 \to 3$ is a chain, but $(2,3)$ is missing. Not transitive, as wanted. ==First relation found.==`,
              show: {
                mark: star.at([2, 1], [1, 3]),
                miss: star.at([2, 3]),
                note: "no short cut from 2 to 3",
              },
            },
            {
              title: "Anything else?",
              say: x`Only $(2,3)$ and $(3,2)$ are free. Symmetric means both or none. With both we have ==all nine pairs==, and that is transitive. So it is not allowed.`,
              show: {
                pairs: all.pairs,
                good: all.at([2, 3], [3, 2]),
                note: "all 9 pairs: transitive",
              },
            },
          ],
          answer: "(A) 1",
          exam: [
            x`Reflexive: $(1,1),(2,2),(3,3) \in R$. Symmetric with $(1,2),(1,3)$: $(2,1),(3,1) \in R$.`,
            x`$R = \{(1,1),(2,2),(3,3),(1,2),(2,1),(1,3),(3,1)\}$ is not transitive, because $(2,1),(1,3) \in R$ but $(2,3) \notin R$.`,
            x`If we add $(2,3)$, we must add $(3,2)$. Then R is the universal relation, which is transitive.`,
            "So there is only one such relation. Answer: **(A)**",
          ],
        },
      ],
    },
    {
      n: 7,
      ask: x`Let $A = \{1, 2, 3\}$. Then number of equivalence relations containing $(1, 2)$ is`,
      options: ["1", "2", "3", "4"],
      key: x`Think of ==rooms==. 1 and 2 share a room. Where can 3 live?`,
      variation: "count",
      parts: [
        {
          picture: pair.picture,
          steps: [
            {
              title: "Rooms in place of pairs",
              say: "An equivalence relation is the same as sorting the elements into rooms. (1, 2) says: 1 and 2 are in one room.",
              show: { good: pair.at([1, 2], [2, 1]) },
            },
            {
              title: "3 lives alone",
              say: "This is the first possibility.",
              math: [x`R_1 = \{(1,1),(2,2),(3,3),(1,2),(2,1)\}`],
              show: { rooms: true, note: "rooms {1, 2} and {3}" },
            },
            {
              title: "3 joins them",
              say: "This is the second possibility: everybody in one room. It is the universal relation.",
              math: [x`R_2 = A \times A`],
              show: {
                pairs: all.pairs,
                rooms: true,
                note: "one room {1, 2, 3}",
              },
            },
            {
              title: "No other choice",
              say: "3 is either alone or in the room of 1 and 2. So there are 2.",
              show: { pairs: all.pairs, rooms: true },
            },
          ],
          answer: "(B) 2",
          exam: [
            x`The smallest equivalence relation containing $(1,2)$ is $R_1 = \{(1,1),(2,2),(3,3),(1,2),(2,1)\}$.`,
            x`If we add one more pair, say $(2,3)$, then symmetry needs $(3,2)$ and transitivity needs $(1,3),(3,1)$. This gives the universal relation.`,
            "So there are two equivalence relations. Answer: **(B)**",
          ],
        },
      ],
    },
  ],
};
