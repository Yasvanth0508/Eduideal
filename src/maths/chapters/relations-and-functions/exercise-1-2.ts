import type { Exercise, Picture } from "../../lib/types";

const x = String.raw;
type Graph = Omit<Extract<Picture, { kind: "graph" }>, "kind">;
const graph = (spec: Graph): Picture => ({ kind: "graph", ...spec });

const reciprocal = graph({
  f: "1/x",
  name: "f(x) = 1/x",
  domain: "R*",
  codomain: "R*",
  x: [-5, 5],
  y: [-4, 4],
});
const reciprocalN = graph({
  f: "1/x",
  name: "f(x) = 1/x on N",
  domain: "N",
  codomain: "R*",
  x: [-0.6, 7],
  y: [-0.4, 2.4],
});
const power = (
  p: 2 | 3,
  domain: "N" | "Z" | "R",
  x: [number, number],
  y: [number, number],
) =>
  graph({
    f: `x^${p}`,
    name: `f(x) = x${p === 2 ? "²" : "³"} on ${domain}`,
    domain,
    codomain: domain,
    x,
    y,
  });
const steps = [-3, -2, -1, 0, 1, 2, 3];

export const exercise12: Exercise = {
  id: "1.2",
  name: "Exercise 1.2",
  about: "Functions: one-one, onto, bijective",
  sums: [
    {
      n: 1,
      ask: x`Show that the function $f : \mathbf{R_*} \to \mathbf{R_*}$ defined by $f(x) = \frac{1}{x}$ is one-one and onto, where $\mathbf{R_*}$ is the set of all non-zero real numbers. Is the result true, if the domain $\mathbf{R_*}$ is replaced by $\mathbf{N}$ with co-domain being same as $\mathbf{R_*}$?`,
      key: x`One-one: put $f(x_1) = f(x_2)$. Onto: put $y = f(x)$ and ==solve for x==. These two moves open almost every sum here.`,
      variation: "domain",
      trap: "The rule stays the same, but a new domain can change the answer.",
      parts: [
        {
          id: "First part",
          ask: x`$f : \mathbf{R_*} \to \mathbf{R_*}$, $f(x) = \frac{1}{x}$`,
          picture: reciprocal,
          truth: { one: true, onto: true },
          steps: [
            {
              title: "One-one?",
              say: "Suppose two inputs have the same image. Turn both sides upside down.",
              math: [x`\frac{1}{x_1} = \frac{1}{x_2}\ \Rightarrow\ x_1 = x_2`],
              show: { level: 2, note: "each line meets the graph once" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`Take any $y$ in $\mathbf{R_*}$ and solve $y = \frac{1}{x}$. We get $x = \frac{1}{y}$. It exists and is not zero, because $y \ne 0$.`,
              math: [x`f\left(\tfrac{1}{y}\right) = \frac{1}{1/y} = y`],
              show: { level: -1.5, note: "every y except 0 is reached" },
              settles: ["onto"],
            },
          ],
          answer: "f is one-one and onto.",
          exam: [
            x`Let $f(x_1) = f(x_2)$. Then $\frac{1}{x_1} = \frac{1}{x_2}$, so $x_1 = x_2$. So f is **one-one**.`,
            x`Let $y \in \mathbf{R_*}$. Put $x = \frac{1}{y}$. As $y \ne 0$, $x \in \mathbf{R_*}$ and $f(x) = \frac{1}{1/y} = y$. So f is **onto**.`,
          ],
        },
        {
          id: "Second part",
          ask: x`Domain $\mathbf{N}$, co-domain $\mathbf{R_*}$`,
          picture: reciprocalN,
          truth: { one: true, onto: false },
          steps: [
            {
              title: "The curve becomes dots",
              say: x`Only $x = 1, 2, 3, \dots$ are allowed. The images are $1, \frac{1}{2}, \frac{1}{3}, \dots$`,
            },
            {
              title: "One-one?",
              say: x`The same proof works: $\frac{1}{x_1} = \frac{1}{x_2}$ gives $x_1 = x_2$.`,
              show: { level: 0.5, note: "one dot on the line" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`Take $y = 2$. Then $x = \frac{1}{2}$, but $\frac{1}{2}$ is ==not a natural number==. Nobody has the image 2.`,
              show: { level: 2, note: "no dot at the height 2" },
              settles: ["onto"],
            },
          ],
          answer: x`No. With the domain $\mathbf{N}$ the function is one-one but **not onto**.`,
          exam: [
            x`With domain $\mathbf{N}$: $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$. So f is still **one-one**.`,
            x`$2 \in \mathbf{R_*}$, but $\frac{1}{x} = 2$ gives $x = \frac{1}{2} \notin \mathbf{N}$. So f is **not onto**.`,
            "So the result is **not true** for the domain N.",
          ],
        },
      ],
    },
    {
      n: 2,
      ask: "Check the injectivity and surjectivity of the following functions.",
      key: x`Even power: look for ==a number and its negative==. Odd power: safe. Whole numbers: look for a gap, like 2.`,
      variation: "domain",
      trap: x`$x^2$ is one-one on $\mathbf{N}$ but not on $\mathbf{Z}$ or $\mathbf{R}$. Read the domain first.`,
      parts: [
        {
          id: "(i)",
          ask: x`$f : \mathbf{N} \to \mathbf{N}$ given by $f(x) = x^2$`,
          picture: power(2, "N", [-0.6, 5], [-1, 17]),
          truth: { one: true, onto: false },
          steps: [
            {
              title: "Injective?",
              say: x`$x_1^2 = x_2^2$ gives $x_1 = \pm x_2$. Natural numbers are positive, so only $x_1 = x_2$ is left.`,
              show: { level: 9, note: "only x = 3" },
              settles: ["one"],
            },
            {
              title: "Surjective?",
              say: x`2 is in the co-domain. But $x^2 = 2$ has no natural solution.`,
              show: { level: 2, note: "2 is not a perfect square" },
              settles: ["onto"],
            },
          ],
          answer: "Injective but not surjective.",
          exam: [
            x`Let $x_1^2 = x_2^2$ with $x_1, x_2 \in \mathbf{N}$. Both are positive, so $x_1 = x_2$. f is **injective**.`,
            x`$2 \in \mathbf{N}$, but there is no $x \in \mathbf{N}$ with $x^2 = 2$. f is **not surjective**.`,
          ],
        },
        {
          id: "(ii)",
          ask: x`$f : \mathbf{Z} \to \mathbf{Z}$ given by $f(x) = x^2$`,
          picture: power(2, "Z", [-4.5, 4.5], [-4, 17]),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "Injective?",
              say: x`$f(-1) = 1$ and $f(1) = 1$. Two inputs, one image.`,
              show: {
                level: 1,
                same: [-1, 1],
                note: "−1 and 1 share an image",
              },
              settles: ["one"],
            },
            {
              title: "Surjective?",
              say: x`$-2$ is in the co-domain, but a square is never negative.`,
              show: { level: -2, note: "nothing below 0" },
              settles: ["onto"],
            },
          ],
          answer: "Neither injective nor surjective.",
          exam: [
            x`$f(-1) = f(1) = 1$ but $-1 \ne 1$. f is **not injective**.`,
            x`$-2 \in \mathbf{Z}$, but there is no $x \in \mathbf{Z}$ with $x^2 = -2$. f is **not surjective**.`,
          ],
        },
        {
          id: "(iii)",
          ask: x`$f : \mathbf{R} \to \mathbf{R}$ given by $f(x) = x^2$`,
          picture: power(2, "R", [-4, 4], [-4, 10]),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "Injective?",
              say: x`$f(-2) = f(2) = 4$.`,
              show: {
                level: 4,
                same: [-2, 2],
                note: "the line meets the curve twice",
              },
              settles: ["one"],
            },
            {
              title: "Surjective?",
              say: x`$x^2 = -2$ has no real solution. The range is only $[0, \infty)$.`,
              show: {
                level: -2,
                range: [0, null],
                note: "the lower half is empty",
              },
              settles: ["onto"],
            },
          ],
          answer: "Neither injective nor surjective.",
          exam: [
            x`$f(-2) = f(2) = 4$ but $-2 \ne 2$. f is **not injective**.`,
            x`$-2 \in \mathbf{R}$, but $x^2 \ge 0$ for all real x. So there is no x with $x^2 = -2$. f is **not surjective**.`,
          ],
        },
        {
          id: "(iv)",
          ask: x`$f : \mathbf{N} \to \mathbf{N}$ given by $f(x) = x^3$`,
          picture: power(3, "N", [-0.6, 4], [-2, 30]),
          truth: { one: true, onto: false },
          steps: [
            {
              title: "Injective?",
              say: x`$x_1^3 = x_2^3$ gives $x_1 = x_2$. Each number has only one cube root.`,
              show: { level: 8, note: "only x = 2" },
              settles: ["one"],
            },
            {
              title: "Surjective?",
              say: x`2 is not a cube: $1^3 = 1$ and $2^3 = 8$. There is a gap.`,
              show: { level: 2, note: "between 1 and 8 nothing is hit" },
              settles: ["onto"],
            },
          ],
          answer: "Injective but not surjective.",
          exam: [
            x`$x_1^3 = x_2^3 \Rightarrow x_1 = x_2$ for $x_1, x_2 \in \mathbf{N}$. f is **injective**.`,
            x`$2 \in \mathbf{N}$, but there is no $x \in \mathbf{N}$ with $x^3 = 2$. f is **not surjective**.`,
          ],
        },
        {
          id: "(v)",
          ask: x`$f : \mathbf{Z} \to \mathbf{Z}$ given by $f(x) = x^3$`,
          picture: power(3, "Z", [-3.4, 3.4], [-30, 30]),
          truth: { one: true, onto: false },
          steps: [
            {
              title: "Injective?",
              say: x`A cube keeps the sign: $(-2)^3 = -8$ and $2^3 = 8$. No two integers share a cube.`,
              show: { level: -8, note: "only x = −2" },
              settles: ["one"],
            },
            {
              title: "Surjective?",
              say: x`There is no integer with $x^3 = 2$.`,
              show: { level: 2, note: "a gap between 1 and 8" },
              settles: ["onto"],
            },
          ],
          answer: "Injective but not surjective.",
          exam: [
            x`$x_1^3 = x_2^3 \Rightarrow x_1 = x_2$ for $x_1, x_2 \in \mathbf{Z}$. f is **injective**.`,
            x`$2 \in \mathbf{Z}$, but there is no $x \in \mathbf{Z}$ with $x^3 = 2$. f is **not surjective**.`,
          ],
        },
      ],
    },
    {
      n: 3,
      ask: x`Prove that the Greatest Integer Function $f : \mathbf{R} \to \mathbf{R}$, given by $f(x) = [x]$, is neither one-one nor onto, where $[x]$ denotes the greatest integer less than or equal to x.`,
      key: x`$[x]$ ==cuts off the decimals downwards==. So 1.2 and 1.9 both become 1, and no decimal can ever come out.`,
      variation: "steps",
      trap: x`For negative numbers go down: $[-1.2] = -2$, not $-1$.`,
      parts: [
        {
          picture: graph({
            f: "floor(x)",
            name: "f(x) = [x]",
            domain: "R",
            codomain: "R",
            x: [-3.4, 3.9],
            y: [-3.4, 3.4],
            dots: steps.flatMap((k) => [
              { x: k, y: k },
              { x: k + 1, y: k, open: true },
            ]),
          }),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "See the stairs",
              say: "The graph is a staircase. Each stair is one unit long.",
            },
            {
              title: "One-one?",
              say: x`$[1.2] = 1$ and $[1.9] = 1$. Two inputs stand on the same stair.`,
              show: {
                level: 1,
                same: [1.2, 1.9],
                note: "both stand on the stair 1",
              },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`The images are always whole numbers. Take $y = 0.7$: no x has $[x] = 0.7$.`,
              show: { level: 0.7, note: "between two stairs" },
              settles: ["onto"],
            },
          ],
          answer: "f is neither one-one nor onto.",
          exam: [
            x`$f(1.2) = [1.2] = 1$ and $f(1.9) = [1.9] = 1$, but $1.2 \ne 1.9$. So f is **not one-one**.`,
            x`$f(x) = [x]$ is always an integer. $0.7 \in \mathbf{R}$, but there is no $x \in \mathbf{R}$ with $f(x) = 0.7$. So f is **not onto**.`,
          ],
        },
      ],
    },
    {
      n: 4,
      ask: x`Show that the Modulus Function $f : \mathbf{R} \to \mathbf{R}$, given by $f(x) = |x|$, is neither one-one nor onto.`,
      key: x`$|x|$ forgets the sign. So ==$-1$ and $1$ collide==, and a negative image is impossible.`,
      variation: "even",
      parts: [
        {
          picture: graph({
            f: "|x|",
            name: "f(x) = |x|",
            domain: "R",
            codomain: "R",
            x: [-4.5, 4.5],
            y: [-2.5, 4.5],
          }),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "One-one?",
              say: x`$|-1| = 1$ and $|1| = 1$.`,
              show: { level: 1, same: [-1, 1], note: "two arms, one height" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`$|x| \ge 0$ always. So $-1$ is never an image.`,
              show: { level: -1, range: [0, null], note: "nothing below 0" },
              settles: ["onto"],
            },
          ],
          answer: "f is neither one-one nor onto.",
          exam: [
            x`$f(-1) = |-1| = 1$ and $f(1) = |1| = 1$, but $-1 \ne 1$. So f is **not one-one**.`,
            x`$-1 \in \mathbf{R}$, but $|x| \ge 0$ for all $x \in \mathbf{R}$. So there is no x with $f(x) = -1$. So f is **not onto**.`,
          ],
        },
      ],
    },
    {
      n: 5,
      ask: x`Show that the Signum Function $f : \mathbf{R} \to \mathbf{R}$, given by $f(x) = \begin{cases} 1, & x > 0 \\ 0, & x = 0 \\ -1, & x < 0 \end{cases}$ is neither one-one nor onto.`,
      key: x`The whole function has only ==three possible answers==: $-1$, $0$ and $1$.`,
      variation: "steps",
      parts: [
        {
          picture: graph({
            f: "sgn(x)",
            name: "f(x) = signum x",
            domain: "R",
            codomain: "R",
            x: [-4.5, 4.5],
            y: [-3, 3],
            dots: [
              { x: 0, y: 1, open: true },
              { x: 0, y: -1, open: true },
              { x: 0, y: 0 },
            ],
          }),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "One-one?",
              say: x`$f(1) = 1$ and $f(2) = 1$. In fact all positive numbers share one image.`,
              show: {
                level: 1,
                same: [1, 2],
                note: "all positive x have the image 1",
              },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`The range is $\{-1, 0, 1\}$. So 2 is never an image.`,
              show: { level: 2, note: "only −1, 0 and 1 are reached" },
              settles: ["onto"],
            },
          ],
          answer: "f is neither one-one nor onto.",
          exam: [
            x`$f(1) = f(2) = 1$ but $1 \ne 2$. So f is **not one-one**.`,
            x`$f(x)$ is only $-1$, $0$ or $1$. $2 \in \mathbf{R}$ is not the image of any x. So f is **not onto**.`,
          ],
        },
      ],
    },
    {
      n: 6,
      ask: x`Let $A = \{1, 2, 3\}$, $B = \{4, 5, 6, 7\}$ and let $f = \{(1, 4), (2, 5), (3, 6)\}$ be a function from A to B. Show that f is one-one.`,
      key: "Read only the second numbers: 4, 5, 6. ==All different means one-one.==",
      variation: "arrows",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["1", "2", "3"],
            right: ["4", "5", "6", "7"],
            arrows: [
              [0, 0],
              [1, 1],
              [2, 2],
            ],
          },
          truth: { one: true, onto: false },
          steps: [
            {
              title: "Write the images",
              say: x`$f(1) = 4$, $f(2) = 5$, $f(3) = 6$.`,
              show: {
                mark: [
                  [0, 0],
                  [1, 1],
                  [2, 2],
                ],
              },
            },
            {
              title: "One-one?",
              say: "No element of B is hit twice. Different inputs have different images.",
              show: { note: "no two arrows meet" },
              settles: ["one"],
            },
            {
              title: "And onto?",
              say: "This is not asked, but look: 7 is left alone. So f is not onto.",
              show: { lonely: [3], note: "7 has no arrow" },
              settles: ["onto"],
            },
          ],
          answer: "f is one-one.",
          exam: [
            x`$f(1) = 4,\ f(2) = 5,\ f(3) = 6$.`,
            "The images of distinct elements of A are distinct. So f is **one-one**.",
          ],
        },
      ],
    },
    {
      n: 7,
      ask: "In each of the following cases, state whether the function is one-one, onto or bijective. Justify your answer.",
      key: x`A straight line that is not flat is always bijective on $\mathbf{R}$. A square is never.`,
      variation: "linear",
      parts: [
        {
          id: "(i)",
          ask: x`$f : \mathbf{R} \to \mathbf{R}$ defined by $f(x) = 3 - 4x$`,
          picture: graph({
            f: "3-4x",
            name: "f(x) = 3 − 4x",
            domain: "R",
            codomain: "R",
            x: [-3, 4],
            y: [-6, 8],
          }),
          truth: { one: true, onto: true },
          steps: [
            {
              title: "One-one?",
              say: "Take away 3 on both sides, then divide by −4.",
              math: [
                x`3 - 4x_1 = 3 - 4x_2 \ \Rightarrow\ -4x_1 = -4x_2 \ \Rightarrow\ x_1 = x_2`,
              ],
              show: { level: 3, note: "the line meets the graph once" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`Put $y = 3 - 4x$ and solve for $x$. Then check it.`,
              math: [
                x`x = \frac{3 - y}{4}`,
                x`f\left(\tfrac{3-y}{4}\right) = 3 - 4\cdot\frac{3-y}{4} = 3 - 3 + y = y`,
              ],
              show: { level: 5, note: "every height is reached" },
              settles: ["onto"],
            },
            {
              title: "Bijective?",
              say: "One-one **and** onto together mean bijective.",
              show: { level: -4 },
            },
          ],
          answer: "f is one-one and onto, so it is bijective.",
          exam: [
            x`Let $f(x_1) = f(x_2)$. Then $3 - 4x_1 = 3 - 4x_2$, so $x_1 = x_2$. f is **one-one**.`,
            x`Let $y \in \mathbf{R}$. Put $x = \frac{3-y}{4} \in \mathbf{R}$. Then $f(x) = 3 - 4\left(\frac{3-y}{4}\right) = y$. f is **onto**.`,
            "f is one-one and onto. So f is **bijective**.",
          ],
        },
        {
          id: "(ii)",
          ask: x`$f : \mathbf{R} \to \mathbf{R}$ defined by $f(x) = 1 + x^2$`,
          picture: graph({
            f: "1+x^2",
            name: "f(x) = 1 + x²",
            domain: "R",
            codomain: "R",
            x: [-3.6, 3.6],
            y: [-2, 9],
          }),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "One-one?",
              say: x`$f(-1) = 1 + 1 = 2$ and $f(1) = 1 + 1 = 2$.`,
              show: {
                level: 2,
                same: [-1, 1],
                note: "−1 and 1 share an image",
              },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`$x^2 \ge 0$, so $1 + x^2 \ge 1$. The number 0 is never reached.`,
              show: {
                level: 0,
                range: [1, null],
                note: "the curve starts at 1",
              },
              settles: ["onto"],
            },
          ],
          answer: "f is neither one-one nor onto, so it is not bijective.",
          exam: [
            x`$f(-1) = f(1) = 2$ but $-1 \ne 1$. f is **not one-one**.`,
            x`$1 + x^2 \ge 1$ for all $x \in \mathbf{R}$. So $0 \in \mathbf{R}$ has no pre-image. f is **not onto**.`,
            "So f is **not bijective**.",
          ],
        },
      ],
    },
    {
      n: 8,
      ask: x`Let A and B be sets. Show that $f : A \times B \to B \times A$ such that $f(a, b) = (b, a)$ is bijective function.`,
      key: x`Two pairs are equal when ==both parts are equal==. That is all you need.`,
      variation: "swap",
      parts: [
        {
          picture: { kind: "swap" },
          truth: { one: true, onto: true },
          steps: [
            {
              title: "What does f do?",
              say: "It only swaps the two parts of a pair.",
              show: { stage: 0 },
            },
            {
              title: "One-one?",
              say: x`Let $f(a_1, b_1) = f(a_2, b_2)$. Then compare part by part.`,
              math: [
                x`(b_1, a_1) = (b_2, a_2) \ \Rightarrow\ b_1 = b_2,\ a_1 = a_2 \ \Rightarrow\ (a_1, b_1) = (a_2, b_2)`,
              ],
              show: { stage: 1 },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`Take any $(b, a)$ in $B \times A$. It comes from $(a, b)$ in $A \times B$.`,
              math: [x`f(a, b) = (b, a)`],
              show: { stage: 2, note: "every place on the right is hit" },
              settles: ["onto"],
            },
          ],
          answer: "f is one-one and onto. So it is a bijective function.",
          exam: [
            x`Let $(a_1,b_1), (a_2,b_2) \in A \times B$ with $f(a_1,b_1) = f(a_2,b_2)$.`,
            x`Then $(b_1,a_1) = (b_2,a_2)$. So $b_1 = b_2$ and $a_1 = a_2$, that is $(a_1,b_1) = (a_2,b_2)$. f is **one-one**.`,
            x`Let $(b,a) \in B \times A$. Then $(a,b) \in A \times B$ and $f(a,b) = (b,a)$. f is **onto**.`,
            "Hence f is **bijective**.",
          ],
        },
      ],
    },
    {
      n: 9,
      ask: x`Let $f : \mathbf{N} \to \mathbf{N}$ be defined by $f(n) = \begin{cases} \frac{n+1}{2}, & \text{if } n \text{ is odd} \\ \frac{n}{2}, & \text{if } n \text{ is even} \end{cases}$ for all $n \in \mathbf{N}$. State whether the function f is bijective. Justify your answer.`,
      key: "==Make a small table== for n = 1, 2, 3, 4. The answer jumps out.",
      variation: "piecewise",
      parts: [
        {
          picture: {
            kind: "map",
            left: ["1", "2", "3", "4", "5", "6"],
            right: ["1", "2", "3"],
            arrows: [
              [0, 0],
              [1, 0],
              [2, 1],
              [3, 1],
              [4, 2],
              [5, 2],
            ],
            names: ["N", "N"],
          },
          truth: { one: false, onto: true },
          steps: [
            {
              title: "Make a table",
              say: "Put in the first few numbers.",
              math: [
                x`f(1) = \tfrac{1+1}{2} = 1,\quad f(2) = \tfrac{2}{2} = 1,\quad f(3) = 2,\quad f(4) = 2`,
              ],
            },
            {
              title: "One-one?",
              say: x`$f(1) = 1$ and $f(2) = 1$. Two inputs, one image. Not one-one.`,
              show: { clash: [0], note: "1 and 2 share an image" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`Take any $n \in \mathbf{N}$. The number $2n$ is even, and $f(2n) = \frac{2n}{2} = n$. So every n is reached.`,
              math: [x`f(2n) = n`],
              show: {
                mark: [
                  [1, 0],
                  [3, 1],
                  [5, 2],
                ],
                note: "2n is sent to n",
              },
              settles: ["onto"],
            },
            {
              title: "Bijective?",
              say: "It is onto but not one-one. ==Both are needed.== So it is not bijective.",
              show: { clash: [0, 1, 2] },
            },
          ],
          answer: "No. f is onto but not one-one, so it is not bijective.",
          exam: [
            x`$f(1) = \frac{1+1}{2} = 1$ and $f(2) = \frac{2}{2} = 1$, but $1 \ne 2$. So f is **not one-one**.`,
            x`For any $n \in \mathbf{N}$, $2n \in \mathbf{N}$ is even and $f(2n) = \frac{2n}{2} = n$. So f is **onto**.`,
            "As f is not one-one, f is **not bijective**.",
          ],
        },
      ],
    },
    {
      n: 10,
      ask: x`Let $A = \mathbf{R} - \{3\}$ and $B = \mathbf{R} - \{1\}$. Consider the function $f : A \to B$ defined by $f(x) = \frac{x-2}{x-3}$. Is f one-one and onto? Justify your answer.`,
      key: x`Cross multiply. The terms $x_1x_2$ and the constants cancel. For onto, ==collect all x on one side==.`,
      variation: "fraction",
      trap: x`After you find $x$, also show that $x \ne 3$. Otherwise the proof has a hole.`,
      parts: [
        {
          picture: graph({
            f: "(x-2)/(x-3)",
            name: "f(x) = (x − 2)/(x − 3)",
            domain: "R",
            codomain: "R − {1}",
            x: [-3, 9],
            y: [-5, 7],
            guides: [{ x: 3 }, { y: 1 }],
          }),
          truth: { one: true, onto: true },
          steps: [
            {
              title: "Why 3 and 1 are left out",
              say: x`At $x = 3$ we would divide by zero. And the curve never reaches the height 1. The red lines show the two forbidden values.`,
            },
            {
              title: "One-one?",
              say: x`Put $f(x_1) = f(x_2)$ and cross multiply.`,
              math: [
                x`(x_1 - 2)(x_2 - 3) = (x_2 - 2)(x_1 - 3)`,
                x`x_1x_2 - 3x_1 - 2x_2 + 6 = x_1x_2 - 3x_2 - 2x_1 + 6`,
                x`-3x_1 - 2x_2 = -3x_2 - 2x_1 \ \Rightarrow\ x_1 = x_2`,
              ],
              show: { level: 3, note: "one meeting point" },
              settles: ["one"],
            },
            {
              title: "Onto: solve for x",
              say: x`Put $y = \frac{x-2}{x-3}$ and bring all x to one side.`,
              math: [
                x`y(x - 3) = x - 2 \ \Rightarrow\ xy - x = 3y - 2`,
                x`x(y - 1) = 3y - 2 \ \Rightarrow\ x = \frac{3y - 2}{y - 1}`,
              ],
              show: { level: -2, note: "every height except 1" },
            },
            {
              title: "Is this x allowed?",
              say: x`$y \ne 1$, so we never divide by zero. And $x = 3$ would give $3y - 2 = 3y - 3$, that is $-2 = -3$: impossible. So $x \ne 3$ and $x \in A$.`,
              show: { level: 2 },
              settles: ["onto"],
            },
          ],
          answer: "Yes, f is one-one and onto.",
          exam: [
            x`Let $f(x_1) = f(x_2)$. Then $\frac{x_1-2}{x_1-3} = \frac{x_2-2}{x_2-3}$.`,
            x`$(x_1-2)(x_2-3) = (x_2-2)(x_1-3)$ gives $-3x_1 - 2x_2 = -3x_2 - 2x_1$, so $x_1 = x_2$. f is **one-one**.`,
            x`Let $y \in B$, so $y \ne 1$. $y = \frac{x-2}{x-3}$ gives $x = \frac{3y-2}{y-1}$.`,
            x`$x \ne 3$, because $\frac{3y-2}{y-1} = 3$ would give $-2 = -3$. So $x \in A$.`,
            x`$f(x) = \frac{\frac{3y-2}{y-1} - 2}{\frac{3y-2}{y-1} - 3} = \frac{3y - 2 - 2y + 2}{3y - 2 - 3y + 3} = \frac{y}{1} = y$. So f is **onto**.`,
          ],
        },
      ],
    },
    {
      n: 11,
      ask: x`Let $f : \mathbf{R} \to \mathbf{R}$ be defined as $f(x) = x^4$. Choose the correct answer.`,
      options: [
        "f is one-one onto",
        "f is many-one onto",
        "f is one-one but not onto",
        "f is neither one-one nor onto.",
      ],
      key: "Even power on R: the same story as x². Neither.",
      variation: "even",
      parts: [
        {
          picture: graph({
            f: "x^4",
            name: "f(x) = x⁴",
            domain: "R",
            codomain: "R",
            x: [-2.6, 2.6],
            y: [-3, 9],
          }),
          truth: { one: false, onto: false },
          steps: [
            {
              title: "One-one?",
              say: x`$(-1)^4 = 1$ and $1^4 = 1$. Options A and C are out.`,
              show: { level: 1, same: [-1, 1], note: "two meeting points" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`$x^4 \ge 0$, so $-1$ is never an image. Option B is out.`,
              show: { level: -1, range: [0, null], note: "nothing below 0" },
              settles: ["onto"],
            },
          ],
          answer: "(D) f is neither one-one nor onto.",
          exam: [
            x`$f(-1) = f(1) = 1$: not one-one. $x^4 \ge 0$, so $-1$ has no pre-image: not onto. Answer: **(D)**`,
          ],
        },
      ],
    },
    {
      n: 12,
      ask: x`Let $f : \mathbf{R} \to \mathbf{R}$ be defined as $f(x) = 3x$. Choose the correct answer.`,
      options: [
        "f is one-one onto",
        "f is many-one onto",
        "f is one-one but not onto",
        "f is neither one-one nor onto.",
      ],
      key: "A slanted straight line on R: always bijective.",
      variation: "linear",
      parts: [
        {
          picture: graph({
            f: "3x",
            name: "f(x) = 3x",
            domain: "R",
            codomain: "R",
            x: [-3.5, 3.5],
            y: [-6, 6],
          }),
          truth: { one: true, onto: true },
          steps: [
            {
              title: "One-one?",
              say: x`$3x_1 = 3x_2$ gives $x_1 = x_2$.`,
              show: { level: 3, note: "one meeting point" },
              settles: ["one"],
            },
            {
              title: "Onto?",
              say: x`For any $y$ take $x = \frac{y}{3}$. Then $f(x) = y$.`,
              show: { level: -4.5, note: "every height is reached" },
              settles: ["onto"],
            },
          ],
          answer: "(A) f is one-one onto",
          exam: [
            x`$3x_1 = 3x_2 \Rightarrow x_1 = x_2$: one-one. $f\left(\frac{y}{3}\right) = y$: onto. Answer: **(A)**`,
          ],
        },
      ],
    },
  ],
};
