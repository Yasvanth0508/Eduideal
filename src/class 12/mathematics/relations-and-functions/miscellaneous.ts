import { detail, solve, type Question } from "../shared/exercises";
import * as arrows from "./2d-frames/arrows";
import * as beam from "./2d-frames/beam";
import * as houses from "./2d-frames/houses";
import * as scenes from "./2d-frames/scenes";
import { TESTS } from "./exercise-1-1";
import { test } from "./exercise-1-2";

const x = String.raw;

export const questionsMisc: Question[] = [
  {
    n: 1,
    ask: x`Show that the function $f : \mathbf R\to\{x\in\mathbf R : -1 < x < 1\}$ defined by $f(x) = \dfrac{x}{1+|x|}$, $x\in\mathbf R$ is one one and onto function.`,
    topic: "Squeezed line",
    story: beam.squeezed,
    ways: [
      test({
        name: "Two cases",
        idea: x`Take $x\ge 0$ and $x < 0$ one after the other. Then the modulus goes away.`,
        at: [0.5, -0.5],
        start: x`The function squeezes the whole number line between $-1$ and 1. Large numbers come near 1, but never reach it. Example: $f(9) = \dfrac{9}{10}$ and $f(99) = \dfrac{99}{100}$.`,
        more: [
          [
            "The sign stays",
            x`$1+|x|$ is always positive. So $f(x)$ has the same sign as $x$. If $f(x_1) = f(x_2)$, both numbers have the same sign. So we need only two cases.`,
            0.5,
          ],
        ],
        one: [
          x`Equal values have equal signs. For $x_1, x_2\ge 0$:
$$\frac{x_1}{1+x_1} = \frac{x_2}{1+x_2}\ \Rightarrow\ x_1 = x_2$$
For $x_1, x_2 < 0$:
$$\frac{x_1}{1-x_1} = \frac{x_2}{1-x_2}\ \Rightarrow\ x_1 = x_2$$
So $f$ is **one-one**.`,
          x`**Case 1: both are positive or 0.** Then $|x| = x$. Multiply crosswise.
$$x_1(1+x_2) = x_2(1+x_1)$$
$$x_1+x_1x_2 = x_2+x_1x_2$$
$$x_1 = x_2$$
**Case 2: both are negative.** Then $|x| = -x$.
$$x_1(1-x_2) = x_2(1-x_1)$$
$$x_1-x_1x_2 = x_2-x_1x_2$$
$$x_1 = x_2$$
In both cases the numbers are equal: **one-one**.`,
        ],
        onto: [
          x`Let $-1 < y < 1$. If $y\ge 0$, take $x = \dfrac{y}{1-y}$. If $y < 0$, take $x = \dfrac{y}{1+y}$. In both cases $f(x) = y$: **onto**.`,
          x`Take any $y$ between $-1$ and 1. First let $y\ge 0$. Then $x\ge 0$ too.
$$y = \frac{x}{1+x}$$
$$y+xy = x$$
$$y = x(1-y)$$
$$x = \frac{y}{1-y}$$
$y$ is smaller than 1, so we may divide. Example: $y = 0.5$ gives $x = 1$, and
$$\frac{1}{1+1} = 0.5$$
For $y < 0$ the same calculation gives $x = \dfrac{y}{1+y}$. So every $y$ has an $x$: **onto**.`,
        ],
        end: "$f$ is one-one and onto. This is what we had to show.",
        sheets: [
          [
            x`|x| = x\ (x\ge 0),\quad |x| = -x\ (x < 0)`,
            "How to write the modulus without the lines.",
          ],
        ],
        letters: [
          ["x_1, x_2", "two real numbers"],
          ["y", "a number between $-1$ and 1"],
          ["|x|", "the modulus of $x$"],
        ],
      }),
    ],
    answer: "$f$ is one-one and onto. (Proved)",
  },
  {
    n: 2,
    ask: x`Show that the function $f : \mathbf R\to\mathbf R$ given by $f(x) = x^3$ is injective.`,
    topic: "Cube",
    story: beam.cube,
    ways: [
      solve(
        "Cube roots",
        "Injective is another word for one-one. Set two values equal.",
        [
          ["Set equal", x`$$f(x_1) = f(x_2)\ \Rightarrow\ x_1^3 = x_2^3$$`, 1],
          [
            "Take the cube root",
            x`A real number has exactly one real cube root. So $x_1 = x_2$, and $f$ is **injective**.`,
            5,
          ],
        ],
        detail(
          [
            [
              x`f(x_1) = f(x_2)\ \Rightarrow\ x_1 = x_2`,
              "Injective (one-one): equal values come only from equal numbers.",
            ],
          ],
          [["x_1, x_2", "two real numbers"]],
          [
            "What must we show?",
            "**Injective** means one-one. Two different numbers must have two different cubes.",
            1,
          ],
          ["Set two values equal", x`$$x_1^3 = x_2^3$$`, 1],
          [
            "Take the cube root",
            x`A square root has two answers, plus and minus. But a **cube root** has only one answer, because the cube keeps the sign.
$$2\times 2\times 2 = 8$$
$$(-2)\times(-2)\times(-2) = -8$$
So from $x_1^3 = x_2^3$ we get $x_1 = x_2$.`,
            8,
          ],
          [
            "Say the result",
            "Equal values come only from equal numbers. So $f$ is **injective**. In the picture every beam meets the curve exactly once.",
            -5,
          ],
        ),
      ),
      solve(
        "Factor the difference",
        x`Use $x_1^3-x_2^3 = (x_1-x_2)(x_1^2+x_1x_2+x_2^2)$.`,
        [
          [
            "Bring to one side",
            x`$$x_1^3-x_2^3 = 0$$
$$(x_1-x_2)(x_1^2+x_1x_2+x_2^2) = 0$$`,
            1,
          ],
          [
            "Look at the second bracket",
            x`$$x_1^2+x_1x_2+x_2^2 = \left(x_1+\frac{x_2}{2}\right)^2+\frac34x_2^2$$
It is 0 only if $x_1 = x_2 = 0$. In every other case $x_1-x_2 = 0$. So always $x_1 = x_2$.`,
            4,
          ],
        ],
        detail(
          [
            [
              x`p^3-q^3 = (p-q)(p^2+pq+q^2)`,
              "Difference of two cubes as a product.",
            ],
          ],
          [["x_1, x_2", "two real numbers"]],
          [
            "Bring to one side",
            x`From $x_1^3 = x_2^3$ we get
$$x_1^3-x_2^3 = 0$$`,
            1,
          ],
          [
            "Write a product",
            x`$$(x_1-x_2)(x_1^2+x_1x_2+x_2^2) = 0$$
A product is 0 only if one of the brackets is 0.`,
            1,
          ],
          [
            "Can the second bracket be 0?",
            x`Write it as a sum of squares.
$$\left(x_1+\frac{x_2}{2}\right)^2+\frac34x_2^2$$
Squares are never negative. The sum is 0 only if both squares are 0. That means $x_2 = 0$ and $x_1 = 0$. But then $x_1 = x_2$ anyway.`,
            4,
          ],
          [
            "Say the result",
            x`In every other case the first bracket is 0.
$$x_1-x_2 = 0$$
$$x_1 = x_2$$
So $f$ is **injective**.`,
            8,
          ],
        ),
      ),
    ],
    answer: "$f(x) = x^3$ is injective. (Proved)",
  },
  {
    n: 3,
    ask: x`Given a non empty set $X$, consider $P(X)$ which is the set of all subsets of $X$. Define the relation $R$ in $P(X)$ as follows: For subsets $A, B$ in $P(X)$, $ARB$ if and only if $A\subset B$. Is $R$ an equivalence relation on $P(X)$? Justify your answer.`,
    topic: "Subsets",
    story: arrows.subsets,
    ways: [
      solve(
        "Three tests",
        "An equivalence relation must pass all three tests.",
        [
          ["Reflexive?", x`$A\subset A$ for every set $A$: **reflexive**.`, 1],
          [
            "Symmetric?",
            x`Let $A = \{1\}$ and $B = \{1,2\}$. Then $A\subset B$, but $B\not\subset A$: **not symmetric**.`,
            2,
          ],
          [
            "Transitive?",
            x`If $A\subset B$ and $B\subset C$, then $A\subset C$: **transitive**. But one test failed, so $R$ is **not** an equivalence relation.`,
            3,
          ],
        ],
        detail(
          TESTS,
          [
            ["P(X)", "power set: the set of all subsets of $X$"],
            [
              x`A\subset B`,
              "$A$ is a subset of $B$: everything in box $A$ is also in box $B$",
            ],
          ],
          [
            "Understand the question",
            x`Think of boxes. For $X = \{1,2\}$ there are four boxes: the empty box, $\{1\}$, $\{2\}$ and $\{1,2\}$. An arrow goes from $A$ to $B$ if everything in $A$ is also in $B$.`,
            0,
          ],
          [
            "Test 1: reflexive?",
            "Everything in box $A$ is in box $A$. So $A\\subset A$: **reflexive**. (In this book $A\\subset B$ allows $A = B$.)",
            1,
          ],
          [
            "Test 2: symmetric?",
            x`$\{1\}\subset\{1,2\}$ is true. Turn it around: is everything of $\{1,2\}$ also in $\{1\}$? No, the 2 is missing. So there is no way back: **not symmetric**.`,
            2,
          ],
          [
            "Test 3: transitive?",
            "If everything of $A$ is in $B$, and everything of $B$ is in $C$, then everything of $A$ is in $C$: **transitive**.",
            3,
          ],
          [
            "Say the result",
            "Only two of the three tests are passed. So $R$ is **not** an equivalence relation.",
            3,
          ],
        ),
      ),
    ],
    answer:
      "No. $R$ is reflexive and transitive, but not symmetric. So it is not an equivalence relation.",
  },
  {
    n: 4,
    ask: x`Find the number of all onto functions from the set $\{1, 2, 3, \dots, n\}$ to itself.`,
    topic: "Count functions",
    story: scenes.chairs,
    ways: [
      solve(
        "Children and chairs",
        "Onto means that no element is left out. With equal sets every element is then used exactly once.",
        [
          [
            "Onto means one-one here",
            x`The set has $n$ elements, and all $n$ elements must be images. So no image is used twice. An onto function is an **arrangement** of the $n$ elements.`,
            0,
          ],
          [
            "Count the choices",
            x`The first element has $n$ choices, the second one $n-1$, and so on. The last one has 1.
$$n(n-1)(n-2)\cdots 2\cdot 1 = n!$$`,
            4,
          ],
        ],
        detail(
          [
            [
              x`n! = n(n-1)(n-2)\cdots 2\cdot 1`,
              "n factorial: multiply all whole numbers from n down to 1.",
            ],
          ],
          [
            ["n", "number of elements of the set"],
            ["n!", "say: $n$ factorial"],
          ],
          [
            "Think of chairs",
            "Let the elements be children, and let the images be chairs. There are $n$ children and $n$ chairs. **Onto** means: no chair stays empty.",
            0,
          ],
          [
            "No chair has two children",
            "If two children sat on one chair, only $n-1$ children would be left for the other chairs. Then one chair would be empty. So each child has its own chair.",
            0,
          ],
          [
            "Count for n = 4",
            x`The first child can choose from 4 chairs. Then 3 are free, then 2, then only 1.
$$4\times 3\times 2\times 1 = 24$$`,
            4,
          ],
          [
            "Count for any n",
            x`The first child has $n$ choices, the next one $n-1$, and so on.
$$n(n-1)(n-2)\cdots 2\cdot 1$$
This product is written as $n!$. So there are $n!$ onto functions.`,
            4,
          ],
        ),
      ),
    ],
    answer: x`$n!$`,
  },
  {
    n: 5,
    ask: x`Let $A = \{-1, 0, 1, 2\}$, $B = \{-4, -2, 0, 2\}$ and $f, g : A\to B$ be functions defined by $f(x) = x^2-x$, $x\in A$ and $g(x) = 2\left|x-\dfrac12\right|-1$, $x\in A$. Are $f$ and $g$ equal? Justify your answer. (Hint: One may note that two functions $f : A\to B$ and $g : A\to B$ such that $f(a) = g(a)\ \forall\ a\in A$, are called equal functions).`,
    topic: "Equal functions",
    story: houses.equalRules,
    ways: [
      solve(
        "Calculate all values",
        "The set $A$ has only four numbers. So calculate both functions for all four.",
        [
          [
            "Values of f",
            x`$$f(-1) = 1+1 = 2,\quad f(0) = 0$$
$$f(1) = 1-1 = 0,\quad f(2) = 4-2 = 2$$`,
            1,
          ],
          [
            "Values of g",
            x`$$g(-1) = 2\cdot\frac32-1 = 2$$
$$g(0) = 2\cdot\frac12-1 = 0$$
$$g(1) = 2\cdot\frac12-1 = 0$$
$$g(2) = 2\cdot\frac32-1 = 2$$`,
            2,
          ],
          ["Compare", x`$f(a) = g(a)$ for all $a\in A$. So $f = g$.`, 3],
        ],
        detail(
          [
            [
              x`f(a) = g(a)\ \text{ for all } a\in A`,
              "Equal functions: both give the same value everywhere.",
            ],
            [
              x`|x| = x\ (x\ge 0),\quad |x| = -x\ (x < 0)`,
              "The modulus takes the minus sign away.",
            ],
          ],
          [
            ["f, g", "two rules for the same children"],
            [x`\left|x-\frac12\right|`, "distance of $x$ from one half"],
          ],
          [
            "The idea",
            "The two rules look very different. But only the **results** count. If all results are the same, the functions are equal.",
            0,
          ],
          [
            "Rule f",
            x`Put the four numbers into $x^2-x$.
$$(-1)\times(-1)-(-1) = 2$$
$$0\times 0-0 = 0$$
$$1\times 1-1 = 0$$
$$2\times 2-2 = 2$$`,
            1,
          ],
          [
            "Rule g for −1",
            x`First the inside of the modulus: $-1-\dfrac12 = -\dfrac32$. Without the minus sign it is $\dfrac32$.
$$2\times\frac32-1 = 2$$`,
            1.2,
          ],
          [
            "Rule g for 0",
            x`Inside: $0-\dfrac12 = -\dfrac12$. Without the minus sign: $\dfrac12$.
$$2\times\frac12-1 = 0$$`,
            1.45,
          ],
          [
            "Rule g for 1 and 2",
            x`$1-\dfrac12 = \dfrac12$ and $2-\dfrac12 = \dfrac32$.
$$2\times\frac12-1 = 0$$
$$2\times\frac32-1 = 2$$`,
            2,
          ],
          [
            "Compare",
            "$f$ gives $2, 0, 0, 2$. $g$ gives $2, 0, 0, 2$. All four values are the same. So **$f = g$**.",
            3,
          ],
        ),
      ),
    ],
    answer:
      "Yes, $f$ and $g$ are equal, because $f(a) = g(a)$ for every $a\\in A$.",
  },
  {
    n: 6,
    ask: x`Let $A = \{1, 2, 3\}$. Then number of relations containing $(1,2)$ and $(1,3)$ which are reflexive and symmetric but not transitive is`,
    options: ["1", "2", "3", "4"],
    topic: "Count relations",
    story: arrows.fromMiddle,
    ways: [
      solve(
        "Put in what is needed",
        "Begin with the two given pairs. Then add only pairs that must be there.",
        [
          ["Reflexive", x`We need $(1,1),(2,2),(3,3)$.`, 1],
          [
            "Symmetric",
            x`With $(1,2)$ and $(1,3)$ we also need $(2,1)$ and $(3,1)$.`,
            2,
          ],
          [
            "Not transitive",
            x`Only $(2,3)$ and $(3,2)$ are left. If we add one, we need both for symmetry. Then all 9 pairs are there, and $R$ is transitive. So we may not add them. There is exactly **1** relation.`,
            3,
          ],
        ],
        detail(
          TESTS,
          [
            ["(a,b)", "a pair: an arrow from $a$ to $b$"],
            [x`3\times 3 = 9`, "number of all possible pairs"],
          ],
          [
            "The idea",
            x`There are $3\times 3 = 9$ possible arrows. Two are given. Look which ones are forced, and then which ones are free.`,
            0,
          ],
          [
            "Loops",
            "Reflexive: all three loops $(1,1),(2,2),(3,3)$ must be there. Now we have 5 arrows.",
            1,
          ],
          [
            "Ways back",
            "Symmetric: $(1,2)$ needs $(2,1)$, and $(1,3)$ needs $(3,1)$. Now we have 7 arrows.",
            2,
          ],
          [
            "Is it transitive?",
            "Go from 2 to 1, and from 1 to 3. The short way $(2,3)$ is missing. So this relation is **not transitive**. It counts.",
            3,
          ],
          [
            "Can we add more?",
            x`Only two arrows are left: $(2,3)$ and $(3,2)$. Each needs the other one as a way back. So we can add only both. Then we have all 9 arrows, and the relation **is** transitive. This does not count.
So there is only **1** relation: option (A).`,
            3,
          ],
        ),
      ),
    ],
    answer: "(A) 1",
  },
  {
    n: 7,
    ask: x`Let $A = \{1, 2, 3\}$. Then number of equivalence relations containing $(1,2)$ is`,
    options: ["1", "2", "3", "4"],
    topic: "Count classes",
    story: scenes.partitions,
    ways: [
      solve(
        "Make groups",
        "Every equivalence relation puts the elements into groups. $(1,2)\\in R$ means: 1 and 2 are in the same group.",
        [
          [
            "Where is 3?",
            "1 and 2 are together. So only the place of 3 is open.",
            0,
          ],
          [
            "3 is alone",
            x`Groups $\{1,2\}$ and $\{3\}$:
$$R_1 = \{(1,1),(2,2),(3,3),(1,2),(2,1)\}$$`,
            2,
          ],
          [
            "3 is with them",
            x`One group $\{1,2,3\}$: all 9 pairs are in $R_2$. So there are **2** equivalence relations.`,
            5,
          ],
        ],
        detail(
          [...TESTS],
          [
            [
              x`\{1,2\}`,
              "a group (class): all elements in it are related to each other",
            ],
            ["R_1, R_2", "the relations that we find"],
          ],
          [
            "Relations and groups",
            "An equivalence relation always makes groups. Inside a group everybody is related to everybody. Between two groups there is no arrow. So we can count **groupings** instead of relations.",
            0,
          ],
          [
            "All groupings of 1, 2, 3",
            "There are five: all alone; three times a pair and one alone; and all three together. Move the slider and look at them.",
            0.98,
          ],
          [
            "Which ones keep 1 and 2 together?",
            x`$(1,2)$ must be in $R$. So 1 and 2 must be in the same group. Only two groupings do this: $\{1,2\},\{3\}$ and $\{1,2,3\}$.`,
            5,
          ],
          [
            "Write the first relation",
            x`$$R_1 = \{(1,1),(2,2),(3,3),(1,2),(2,1)\}$$
3 has only its loop.`,
            2,
          ],
          [
            "Write the second relation",
            x`Everybody is related to everybody. This is the set of all $3\times 3 = 9$ pairs. So there are **2** equivalence relations: option (B).`,
            5,
          ],
        ),
      ),
    ],
    answer: "(B) 2",
  },
];
