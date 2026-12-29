import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
  withModels,
} from "../shared/exercises";
import * as beam from "./2d-frames/beam";
import * as houses from "./2d-frames/houses";
import {
  halvesModel,
  integersModel,
  smallModel,
  squareModel,
} from "./3d-models/stories";

const x = String.raw;
type Text = [short: string, long: string, at?: number];
const ONE: [string, string] = [
  x`f(x_1) = f(x_2)\ \Rightarrow\ x_1 = x_2`,
  "One-one (injective): two different numbers never have the same value.",
];
const ONTO: [string, string] = [
  x`\text{for every } y \text{ there is an } x \text{ with } f(x) = y`,
  "Onto (surjective): every number of the codomain is a value.",
];
export const BOTH = [ONE, ONTO];
const LETTERS: [string, string][] = [
  ["x_1, x_2", "two numbers of the domain (the numbers that we may put in)"],
  ["y", "a number of the codomain (the numbers that may come out)"],
];
const HOUSES =
  "Think of children and houses. $x$ is a child, and $f(x)$ is the house where the child goes. **One-one**: no house has two children. **Onto**: no house is empty.";

/** Both tests of a function. */
export function test({
  idea,
  start,
  more = [],
  one,
  onto,
  end,
  sheets = [],
  letters = LETTERS,
  at = [2, 3],
  name = "Two tests",
}: {
  name?: string;
  idea: string;
  start: string;
  /** Extra small lines at the beginning of the long solution. */
  more?: Line[];
  one: Text;
  onto: Text;
  end: string;
  sheets?: [string, string][];
  letters?: [string, string][];
  /** Slider places of both tests. */
  at?: [number, number];
}): Way {
  return solve(
    name,
    idea,
    [
      ["One-one?", one[0], one[2] ?? at[0]],
      ["Onto?", onto[0], onto[2] ?? at[1]],
    ],
    detail(
      [...sheets, ...BOTH],
      letters,
      ["The idea", start, at[0]],
      ...more,
      ["Test 1: one-one?", one[1], one[2] ?? at[0]],
      ["Test 2: onto?", onto[1], onto[2] ?? at[1]],
      ["Say the result", end, onto[2] ?? at[1]],
    ),
  );
}
const BEAM =
  "Send a flat light beam at the graph. If it always meets the graph **once or not at all**, the function is one-one. If it **always** meets the graph, the function is onto.";

const list: Question[] = [
  {
    n: 1,
    ask: x`Show that the function $f : \mathbf R_* \to \mathbf R_*$ defined by $f(x) = \dfrac1x$ is one-one and onto, where $\mathbf R_*$ is the set of all non-zero real numbers. Is the result true, if the domain $\mathbf R_*$ is replaced by $\mathbf N$ with co-domain being same as $\mathbf R_*$?`,
    topic: "f(x) = 1/x",
    parts: [
      {
        label: "On R*",
        ask: x`$f : \mathbf R_* \to \mathbf R_*,\ f(x) = \dfrac1x$`,
        story: beam.reciprocal,
        ways: [
          test({
            idea: x`Set $f(x_1) = f(x_2)$ for one-one. Solve $f(x) = y$ for onto.`,
            at: [1, -0.5],
            start: BEAM,
            one: [
              x`$$f(x_1) = f(x_2)\ \Rightarrow\ \frac{1}{x_1} = \frac{1}{x_2}\ \Rightarrow\ x_1 = x_2$$
So $f$ is **one-one**.`,
              x`Let two numbers have the same value.
$$\frac{1}{x_1} = \frac{1}{x_2}$$
If two fractions with 1 on top are equal, the numbers below are equal too. (Turn both fractions upside down.)
$$x_1 = x_2$$
So two different numbers never have the same value: **one-one**.`,
            ],
            onto: [
              x`Take any $y\in\mathbf R_*$. Then $x = \dfrac1y$ is in $\mathbf R_*$, and
$$f\left(\frac1y\right) = y$$
So $f$ is **onto**.`,
              x`Take any number $y$ that is not 0. We look for an $x$ with $\dfrac1x = y$. Turn both sides upside down.
$$x = \frac1y$$
This is allowed, because $y$ is not 0. Example: for $y = 5$ take $x = \dfrac15$. So every $y$ has an $x$: **onto**.`,
            ],
            end: "$f$ is one-one and onto. Such a function is called **bijective**.",
          }),
        ],
        answer: x`$f : \mathbf R_*\to\mathbf R_*$ is one-one and onto. (Proved)`,
      },
      {
        label: "On N",
        ask: x`$f : \mathbf N \to \mathbf R_*,\ f(x) = \dfrac1x$`,
        story: beam.reciprocalN,
        ways: [
          test({
            idea: x`Now only $x = 1, 2, 3, \dots$ may be put in.`,
            at: [0.5, 0.8],
            start: x`The rule is the same, but now we may only put in natural numbers. So the graph is not a curve any more. It is a row of dots: $1, \dfrac12, \dfrac13, \dots$`,
            one: [
              x`$\dfrac{1}{x_1} = \dfrac{1}{x_2}$ gives $x_1 = x_2$ again: **one-one**.`,
              x`The same calculation works for natural numbers. If $\dfrac{1}{x_1} = \dfrac{1}{x_2}$, then $x_1 = x_2$. No two dots are equally high: **one-one**.`,
            ],
            onto: [
              x`Take $y = \dfrac45$. Then $\dfrac1x = \dfrac45$ gives $x = \dfrac54$. This is not a natural number. So $y$ has no $x$: **not onto**.`,
              x`Try to reach $y = 0.8 = \dfrac45$.
$$x = \frac54$$
$$\frac54 = 1.25$$
But 1.25 is not a natural number. So the value 0.8 is never reached. (Negative numbers are never reached either.) **Not onto**.`,
            ],
            end: "With the domain $\\mathbf N$ the function is still one-one, but it is no longer onto. So the result is **not** true.",
          }),
        ],
        answer: x`No. With the domain $\mathbf N$, $f$ is one-one but not onto.`,
      },
    ],
  },
  {
    n: 2,
    ask: "Check the injectivity and surjectivity of the following functions:",
    topic: "Squares and cubes",
    parts: [
      {
        label: "(i)",
        ask: x`$f : \mathbf N\to\mathbf N$ given by $f(x) = x^2$`,
        story: houses.naturalSquare,
        ways: [
          test({
            idea: "Natural numbers are positive. That makes the square one-one.",
            start: HOUSES,
            more: [
              [
                "Send some children",
                x`$$1^2 = 1$$
$$2^2 = 4$$
$$3^2 = 9$$
The children 1, 2, 3 go to the houses 1, 4, 9.`,
                0.98,
              ],
            ],
            one: [
              x`$x_1^2 = x_2^2\ \Rightarrow\ x_1 = x_2$, because natural numbers are not negative. **Injective**.`,
              x`Let $x_1^2 = x_2^2$. Take the root. Normally we get $x_1 = x_2$ or $x_1 = -x_2$. But natural numbers are never negative. So only $x_1 = x_2$ is possible: **injective** (one-one).`,
            ],
            onto: [
              x`$x^2 = 2$ has no solution in $\mathbf N$. So 2 is not a value: **not surjective**.`,
              x`Is every natural number a square? No. Nobody goes to house 2, because
$$1^2 = 1$$
$$2^2 = 4$$
and there is no natural number between 1 and 2: **not surjective** (not onto).`,
            ],
            end: "$f$ is injective, but not surjective.",
          }),
        ],
        answer: "Injective, but not surjective",
      },
      {
        label: "(ii)",
        ask: x`$f : \mathbf Z\to\mathbf Z$ given by $f(x) = x^2$`,
        story: houses.integerSquare,
        ways: [
          test({
            idea: "Now negative numbers may be put in too.",
            start: HOUSES,
            more: [
              [
                "Send some children",
                x`Minus times minus is plus.
$$(-1)\times(-1) = 1$$
$$1\times 1 = 1$$
So the children $-1$ and $1$ go to the same house.`,
                0.98,
              ],
            ],
            one: [
              x`$f(-1) = 1$ and $f(1) = 1$, but $-1\ne 1$: **not injective**.`,
              x`$-1$ and $1$ are different children, but both live in house 1. One such pair is enough: **not injective**.`,
            ],
            onto: [
              x`$x^2 = -1$ has no solution. So $-1$ is not a value: **not surjective**.`,
              x`A square is never negative. So nobody goes to house $-1$. Nobody goes to house 2 either. **Not surjective**.`,
            ],
            end: "$f$ is neither injective nor surjective. The rule is the same as in (i). The **sets** make the difference.",
          }),
        ],
        answer: "Neither injective nor surjective",
      },
      {
        label: "(iii)",
        ask: x`$f : \mathbf R\to\mathbf R$ given by $f(x) = x^2$`,
        story: beam.square,
        ways: [
          test({
            idea: "Look at the graph with a flat light beam.",
            at: [1, -1],
            start: BEAM,
            one: [
              x`$f(-1) = f(1) = 1$, but $-1\ne 1$: **not injective**.`,
              x`At the height 1 the beam meets the graph at $x = -1$ and at $x = 1$. Two numbers have the same value: **not injective**.`,
            ],
            onto: [
              x`$x^2 = -1$ has no real solution: **not surjective**.`,
              x`The graph is never below 0. A beam at the height $-1$ meets nothing. So $-1$ is not a value: **not surjective**.`,
            ],
            end: "$f$ is neither injective nor surjective.",
          }),
        ],
        answer: "Neither injective nor surjective",
      },
      {
        label: "(iv)",
        ask: x`$f : \mathbf N\to\mathbf N$ given by $f(x) = x^3$`,
        story: houses.naturalCube,
        ways: [
          test({
            idea: "Different numbers have different cubes. But not every number is a cube.",
            start: HOUSES,
            more: [
              [
                "Send some children",
                x`$$1^3 = 1$$
$$2^3 = 8$$
$$3^3 = 27$$
Between these houses there are many empty ones.`,
                0.98,
              ],
            ],
            one: [
              x`$x_1^3 = x_2^3\ \Rightarrow\ x_1 = x_2$: **injective**.`,
              x`Let $x_1^3 = x_2^3$. Take the cube root on both sides. It has only one answer: $x_1 = x_2$. **Injective**.`,
            ],
            onto: [
              x`$x^3 = 2$ has no solution in $\mathbf N$: **not surjective**.`,
              x`$1^3 = 1$ and $2^3 = 8$. There is no natural number between 1 and 2. So nobody goes to house 2: **not surjective**.`,
            ],
            end: "$f$ is injective, but not surjective.",
          }),
        ],
        answer: "Injective, but not surjective",
      },
      {
        label: "(v)",
        ask: x`$f : \mathbf Z\to\mathbf Z$ given by $f(x) = x^3$`,
        story: houses.integerCube,
        ways: [
          test({
            idea: "The cube keeps the sign. So $-1$ and $1$ go to different houses.",
            start: HOUSES,
            more: [
              [
                "Send some children",
                x`$$(-2)\times(-2)\times(-2) = -8$$
$$2\times 2\times 2 = 8$$
A negative number has a negative cube.`,
                0.98,
              ],
            ],
            one: [
              x`$x_1^3 = x_2^3\ \Rightarrow\ x_1 = x_2$: **injective**.`,
              x`A cube root has only one answer, also for negative numbers. So $x_1^3 = x_2^3$ gives $x_1 = x_2$: **injective**.`,
            ],
            onto: [
              x`$x^3 = 2$ has no solution in $\mathbf Z$: **not surjective**.`,
              x`No integer has the cube 2, because $1^3 = 1$ is too small and $2^3 = 8$ is too large. So house 2 is empty: **not surjective**.`,
            ],
            end: "$f$ is injective, but not surjective.",
          }),
        ],
        answer: "Injective, but not surjective",
      },
    ],
  },
  {
    n: 3,
    ask: x`Prove that the Greatest Integer Function $f : \mathbf R\to\mathbf R$, given by $f(x) = [x]$, is neither one-one nor onto, where $[x]$ denotes the greatest integer less than or equal to $x$.`,
    topic: "Stairs",
    story: beam.floorSteps,
    ways: [
      test({
        idea: "The graph looks like stairs. All $x$ on one step have the same value.",
        at: [1, 1.5],
        start:
          "$[x]$ means: go down to the next whole number, or stay if you are already on one. The graph is like stairs.",
        more: [
          [
            "Calculate some values",
            x`$[1.2] = 1$, because 1 is the largest whole number that is not above 1.2. In the same way $[1.9] = 1$, $[2] = 2$ and $[-0.5] = -1$.`,
            1,
          ],
        ],
        one: [
          x`$[1.2] = 1$ and $[1.9] = 1$, but $1.2\ne 1.9$: **not one-one**.`,
          x`1.2 and 1.9 stand on the same step, at the height 1. They are different numbers with the same value: **not one-one**.`,
        ],
        onto: [
          x`$[x]$ is always an integer. So no $x$ has the value $1.5$: **not onto**.`,
          x`The steps have only the heights $\dots, -1, 0, 1, 2, \dots$ There is no step at the height 1.5. So 1.5 is never a value: **not onto**.`,
        ],
        end: "$[x]$ is neither one-one nor onto. This is what we had to prove.",
        sheets: [
          [
            x`[x] = n\ \text{ if }\ n\le x < n+1`,
            "The greatest integer that is not larger than x.",
          ],
        ],
        letters: [
          ["[x]", "greatest integer that is not larger than $x$"],
          ["n", "an integer"],
        ],
      }),
    ],
    answer: "$f(x) = [x]$ is neither one-one nor onto. (Proved)",
  },
  {
    n: 4,
    ask: x`Show that the Modulus Function $f : \mathbf R\to\mathbf R$, given by $f(x) = |x|$, is neither one-one nor onto, where $|x|$ is $x$, if $x$ is positive or 0 and $|x|$ is $-x$, if $x$ is negative.`,
    topic: "Modulus",
    story: beam.modulus,
    ways: [
      test({
        idea: "The modulus takes the minus sign away.",
        at: [1, -1],
        start:
          "$|x|$ is the distance of $x$ from 0. A distance is never negative. The graph looks like the letter V.",
        one: [
          x`$|-1| = 1$ and $|1| = 1$, but $-1\ne 1$: **not one-one**.`,
          x`$-1$ and $1$ are equally far from 0. So both have the value 1. The beam at the height 1 meets the graph twice: **not one-one**.`,
        ],
        onto: [
          x`$|x|\ge 0$ for all $x$. So $-1$ is never a value: **not onto**.`,
          x`A distance is never negative. So no $x$ has the value $-1$. The beam at the height $-1$ meets nothing: **not onto**.`,
        ],
        end: "$|x|$ is neither one-one nor onto.",
        sheets: [
          [
            x`|x| = x\ (x\ge 0),\quad |x| = -x\ (x < 0)`,
            "The modulus makes a negative number positive.",
          ],
        ],
        letters: [
          ["|x|", "modulus of $x$: its distance from 0"],
          ["y", "a number of the codomain"],
        ],
      }),
    ],
    answer: "$f(x) = |x|$ is neither one-one nor onto. (Proved)",
  },
  {
    n: 5,
    ask: x`Show that the Signum Function $f : \mathbf R\to\mathbf R$, given by $f(x) = \begin{cases}1, & \text{if } x > 0\\ 0, & \text{if } x = 0\\ -1, & \text{if } x < 0\end{cases}$ is neither one-one nor onto.`,
    topic: "Signum",
    story: beam.signum,
    ways: [
      test({
        idea: "The function only tells the sign. It has just three values.",
        at: [1, 0.5],
        start:
          "The signum function looks only at the sign of $x$: plus gives 1, minus gives $-1$, and zero gives 0. So there are only three possible values.",
        one: [
          x`$f(1) = 1$ and $f(2) = 1$, but $1\ne 2$: **not one-one**.`,
          x`1 and 2 are both positive. So both have the value 1. Different numbers, same value: **not one-one**.`,
        ],
        onto: [
          x`The values are only $-1, 0, 1$. So 2 is never a value: **not onto**.`,
          x`The codomain is the set of all real numbers. But only $-1$, $0$ and $1$ are reached. The number 2 is never reached, and 0.5 is not reached either: **not onto**.`,
        ],
        end: "The signum function is neither one-one nor onto.",
        letters: [
          ["f(x)", "the sign of $x$, written as 1, 0 or $-1$"],
          ["x", "any real number"],
        ],
      }),
    ],
    answer: "The signum function is neither one-one nor onto. (Proved)",
  },
  {
    n: 6,
    ask: x`Let $A = \{1, 2, 3\}$, $B = \{4, 5, 6, 7\}$ and let $f = \{(1,4),(2,5),(3,6)\}$ be a function from $A$ to $B$. Show that $f$ is one-one.`,
    topic: "Small sets",
    story: houses.threeToFour,
    ways: [
      solve(
        "Compare the images",
        "Write down where each element goes. All three places must be different.",
        [
          ["Read the images", x`$$f(1) = 4,\quad f(2) = 5,\quad f(3) = 6$$`, 1],
          [
            "Compare",
            "4, 5 and 6 are all different. Different elements of $A$ have different images in $B$. So $f$ is **one-one**.",
            2,
          ],
        ],
        detail(
          [ONE],
          [
            ["f(1)", "the image of 1: the place where 1 goes"],
            ["A, B", "the set of the children and the set of the houses"],
          ],
          ["The idea", HOUSES, 0],
          [
            "Read the pairs",
            x`$(1,4)$ means: child 1 goes to house 4. So
$$f(1) = 4$$
$$f(2) = 5$$
$$f(3) = 6$$`,
            1,
          ],
          [
            "Does a house have two children?",
            "House 4 has only child 1. House 5 has only child 2. House 6 has only child 3. No house has two children. So $f$ is **one-one**.",
            2,
          ],
          [
            "Something extra",
            "House 7 is empty. So $f$ is not onto. But the question asks only for one-one.",
            3,
          ],
        ),
      ),
    ],
    answer:
      "Different elements have different images, so $f$ is one-one. (Proved)",
  },
  {
    n: 7,
    ask: "In each of the following cases, state whether the function is one-one, onto or bijective. Justify your answer.",
    topic: "Line and parabola",
    parts: [
      {
        label: "(i)",
        ask: x`$f : \mathbf R\to\mathbf R$ defined by $f(x) = 3-4x$`,
        story: beam.line34,
        ways: [
          test({
            idea: "A straight line that is not flat is always one-one and onto.",
            at: [5, -5],
            start: BEAM,
            one: [
              x`$$3-4x_1 = 3-4x_2\ \Rightarrow\ x_1 = x_2$$
So $f$ is **one-one**.`,
              x`Let two numbers have the same value.
$$3-4x_1 = 3-4x_2$$
Take 3 away on both sides.
$$-4x_1 = -4x_2$$
Divide by $-4$.
$$x_1 = x_2$$
So $f$ is **one-one**.`,
            ],
            onto: [
              x`$$y = 3-4x\ \Rightarrow\ x = \frac{3-y}{4}$$
This $x$ is a real number for every $y$, and $f(x) = y$. So $f$ is **onto**.`,
              x`Take any $y$ and find its $x$.
$$y = 3-4x$$
$$4x = 3-y$$
$$x = \frac{3-y}{4}$$
We can always calculate this. Example: $y = 11$ gives
$$\frac{3-11}{4} = -2$$
$$3-4\times(-2) = 11$$
It works. So every $y$ has an $x$: **onto**.`,
            ],
            end: "$f$ is one-one and onto. So it is **bijective**.",
          }),
        ],
        answer: "One-one and onto, so $f$ is bijective",
      },
      {
        label: "(ii)",
        ask: x`$f : \mathbf R\to\mathbf R$ defined by $f(x) = 1+x^2$`,
        story: beam.onePlusSquare,
        ways: [
          test({
            idea: "A square hides the sign, and $1+x^2$ is never smaller than 1.",
            at: [2, 0],
            start: BEAM,
            one: [
              x`$f(1) = 2$ and $f(-1) = 2$, but $1\ne -1$: **not one-one**.`,
              x`$$1+1^2 = 2$$
$$1+(-1)\times(-1) = 2$$
1 and $-1$ have the same value 2: **not one-one**.`,
            ],
            onto: [
              x`$x^2\ge 0$, so $f(x)\ge 1$. The value 0 is never reached: **not onto**.`,
              x`A square is never negative. So $1+x^2$ is always 1 or more. The number 0 is in the codomain, but it is never a value: **not onto**.`,
            ],
            end: "$f$ is neither one-one nor onto. So it is not bijective.",
          }),
        ],
        answer: "Neither one-one nor onto",
      },
    ],
  },
  {
    n: 8,
    ask: x`Let $A$ and $B$ be sets. Show that $f : A\times B\to B\times A$ such that $f(a,b) = (b,a)$ is bijective function.`,
    topic: "Swap",
    story: houses.swap,
    ways: [
      test({
        idea: "The function only changes the order of the two entries.",
        start: x`$A\times B$ is the set of all pairs with the first entry from $A$ and the second one from $B$. The function turns each pair around. In the picture $A = \{1,2\}$ and $B = \{x,y,z\}$.`,
        one: [
          x`$$f(a_1,b_1) = f(a_2,b_2)$$
$$(b_1,a_1) = (b_2,a_2)$$
So $b_1 = b_2$ and $a_1 = a_2$. The pairs are equal: **one-one**.`,
          x`Let two pairs have the same value.
$$(b_1,a_1) = (b_2,a_2)$$
Two pairs are equal only if the first entries are equal **and** the second entries are equal.
$$b_1 = b_2$$
$$a_1 = a_2$$
So $(a_1,b_1) = (a_2,b_2)$: **one-one**.`,
        ],
        onto: [
          x`Take any $(b,a)\in B\times A$. Then $(a,b)\in A\times B$ and $f(a,b) = (b,a)$: **onto**.`,
          x`Take any pair $(b,a)$ of $B\times A$. Who goes there? Turn it around: $(a,b)$. This pair is in $A\times B$, and
$$f(a,b) = (b,a)$$
So no pair is left out: **onto**.`,
        ],
        end: "$f$ is one-one and onto. So it is **bijective**.",
        letters: [
          [x`(a,b)`, "a pair: $a$ from the set $A$, $b$ from the set $B$"],
          [x`A\times B`, "set of all such pairs"],
        ],
      }),
    ],
    answer: "$f$ is one-one and onto, so it is bijective. (Proved)",
  },
  {
    n: 9,
    ask: x`Let $f : \mathbf N\to\mathbf N$ be defined by $f(n) = \begin{cases}\dfrac{n+1}{2}, & \text{if } n \text{ is odd}\\[4pt] \dfrac n2, & \text{if } n \text{ is even}\end{cases}$ for all $n\in\mathbf N$. State whether the function $f$ is bijective. Justify your answer.`,
    topic: "Two rules",
    story: houses.halves,
    ways: [
      test({
        idea: "Calculate the first values. Then you see it.",
        start: HOUSES,
        more: [
          [
            "Send the first children",
            x`1 and 3 are odd, 2 and 4 are even.
$$\frac{1+1}{2} = 1$$
$$\frac22 = 1$$
$$\frac{3+1}{2} = 2$$
$$\frac42 = 2$$
Two children go to each house.`,
            0.98,
          ],
        ],
        one: [
          x`$f(1) = \dfrac{1+1}{2} = 1$ and $f(2) = \dfrac22 = 1$, but $1\ne 2$: **not one-one**.`,
          x`Child 1 and child 2 both go to house 1. Different numbers have the same value: **not one-one**.`,
        ],
        onto: [
          x`For every $y\in\mathbf N$ take $x = 2y$. It is even, so $f(2y) = \dfrac{2y}{2} = y$: **onto**.`,
          x`Take any house $y$. Who goes there? The child $2y$. It is an even number, so we use the second rule.
$$f(2y) = \frac{2y}{2} = y$$
Example: child 10 goes to house 5. So no house is empty: **onto**.`,
        ],
        end: "Bijective means one-one **and** onto. $f$ is onto, but not one-one. So it is **not bijective**.",
        letters: [
          ["n", "a natural number: the child"],
          ["f(n)", "the house of the child $n$"],
          ["y", "any house"],
        ],
      }),
    ],
    answer: "No. $f$ is onto but not one-one, so it is not bijective.",
  },
  {
    n: 10,
    ask: x`Let $A = \mathbf R-\{3\}$ and $B = \mathbf R-\{1\}$. Consider the function $f : A\to B$ defined by $f(x) = \left(\dfrac{x-2}{x-3}\right)$. Is $f$ one-one and onto? Justify your answer.`,
    topic: "Fraction",
    story: beam.fraction,
    ways: [
      test({
        idea: "Multiply crosswise for one-one. Solve for $x$ for onto.",
        at: [2, -1],
        start: x`3 is not allowed for $x$, because then the number below is 0. 1 is not in the codomain, because the graph never reaches the height 1. ${BEAM}`,
        one: [
          x`$$\frac{x_1-2}{x_1-3} = \frac{x_2-2}{x_2-3}$$
$$(x_1-2)(x_2-3) = (x_2-2)(x_1-3)$$
$$-3x_1-2x_2 = -3x_2-2x_1$$
$$x_1 = x_2$$
So $f$ is **one-one**.`,
          x`Let two numbers have the same value. Multiply crosswise.
$$(x_1-2)(x_2-3) = (x_2-2)(x_1-3)$$
Multiply out both sides.
$$x_1x_2-3x_1-2x_2+6$$
$$= x_1x_2-3x_2-2x_1+6$$
$x_1x_2$ and 6 stand on both sides. Take them away.
$$-3x_1-2x_2 = -3x_2-2x_1$$
Bring $x_1$ to one side and $x_2$ to the other side.
$$-x_1 = -x_2$$
$$x_1 = x_2$$
So $f$ is **one-one**.`,
        ],
        onto: [
          x`$$y = \frac{x-2}{x-3}\ \Rightarrow\ x = \frac{2-3y}{1-y}$$
For every $y\in B$ we have $y\ne 1$, so $x$ exists, and $x\ne 3$. So $f$ is **onto**.`,
          x`Take any $y$ of $B$ and find its $x$.
$$y(x-3) = x-2$$
$$xy-3y = x-2$$
Bring everything with $x$ to one side.
$$xy-x = 3y-2$$
$$x(y-1) = 3y-2$$
$$x = \frac{3y-2}{y-1}$$
$y$ is never 1, so we can divide. $x$ is never 3 either: $x = 3$ would give $3y-2 = 3y-3$, and this is impossible. So every $y$ of $B$ has an $x$ in $A$: **onto**.`,
        ],
        end: "Yes, $f$ is one-one and onto. The numbers 3 and 1 were taken out exactly for this reason.",
        letters: [
          ["x_1, x_2", "two numbers of $A$, not 3"],
          ["y", "a number of $B$, not 1"],
        ],
      }),
    ],
    answer: "Yes, $f$ is one-one and onto.",
  },
  {
    n: 11,
    ask: x`Let $f : \mathbf R\to\mathbf R$ be defined as $f(x) = x^4$. Choose the correct answer.`,
    options: [
      "$f$ is one-one onto",
      "$f$ is many-one onto",
      "$f$ is one-one but not onto",
      "$f$ is neither one-one nor onto.",
    ],
    topic: "f(x) = x⁴",
    story: beam.fourth,
    ways: [
      test({
        idea: "An even power hides the sign and is never negative.",
        at: [1, -1],
        start: x`$x^4 = x\times x\times x\times x$. ${BEAM}`,
        one: [
          x`$f(-1) = 1$ and $f(1) = 1$, but $-1\ne 1$: **not one-one**.`,
          x`Four minus signs give plus.
$$(-1)\times(-1)\times(-1)\times(-1) = 1$$
$$1\times 1\times 1\times 1 = 1$$
$-1$ and 1 have the same value: **not one-one**. So the options (A) and (C) are wrong.`,
        ],
        onto: [
          x`$x^4\ge 0$. So $-1$ is never a value: **not onto**.`,
          x`$x^4$ is the square of $x^2$. A square is never negative. So $-1$ is never a value: **not onto**. So option (B) is wrong too.`,
        ],
        end: "$f$ is neither one-one nor onto: option (D).",
      }),
    ],
    answer: "(D) $f$ is neither one-one nor onto.",
  },
  {
    n: 12,
    ask: x`Let $f : \mathbf R\to\mathbf R$ be defined as $f(x) = 3x$. Choose the correct answer.`,
    options: [
      "$f$ is one-one onto",
      "$f$ is many-one onto",
      "$f$ is one-one but not onto",
      "$f$ is neither one-one nor onto.",
    ],
    topic: "f(x) = 3x",
    story: beam.triple,
    ways: [
      test({
        idea: "The graph is a straight line that is not flat.",
        at: [6, -3],
        start: BEAM,
        one: [
          x`$3x_1 = 3x_2\ \Rightarrow\ x_1 = x_2$: **one-one**.`,
          x`Let two numbers have the same value.
$$3x_1 = 3x_2$$
Divide by 3.
$$x_1 = x_2$$
So $f$ is **one-one**.`,
        ],
        onto: [
          x`For every $y$ take $x = \dfrac y3$. Then $f(x) = 3\times\dfrac y3 = y$: **onto**.`,
          x`Take any $y$. We need $3x = y$, so
$$x = \frac y3$$
Example: for $y = 6$ take $x = 2$, because $3\times 2 = 6$. This works for every real number: **onto**.`,
        ],
        end: "$f$ is one-one and onto: option (A).",
      }),
    ],
    answer: "(A) $f$ is one-one onto.",
  },
];

export const questions12 = withModels(list, {
  "2 (i)": squareModel,
  "2 (ii)": integersModel,
  "6": smallModel,
  "9": halvesModel,
});
