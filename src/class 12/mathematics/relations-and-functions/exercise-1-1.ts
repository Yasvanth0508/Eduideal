import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
  withModels,
} from "../shared/exercises";
import * as arrows from "./2d-frames/arrows";
import * as scenes from "./2d-frames/scenes";
import * as town from "./2d-frames/town";
import { evenModel, foursModel } from "./3d-models/stories";

const x = String.raw;
type Text = [string, string];
const REFLEXIVE: Text = [
  x`(a,a)\in R\ \text{ for every } a\in A`,
  "Reflexive: every element is related to itself. In the picture everybody has a loop.",
];
const SYMMETRIC: Text = [
  x`(a,b)\in R\ \Rightarrow\ (b,a)\in R`,
  "Symmetric: every arrow has a way back.",
];
const TRANSITIVE: Text = [
  x`(a,b),(b,c)\in R\ \Rightarrow\ (a,c)\in R`,
  "Transitive: if a goes to b and b goes to c, then a also goes to c directly.",
];
export const TESTS = [REFLEXIVE, SYMMETRIC, TRANSITIVE];
/** A long set may go on in the next line. */
const soft = (set: string) => set.replaceAll("),(", "),\\allowbreak(");
const PAIR: Text = [
  "(a,b)\\in R",
  "$a$ is related to $b$: an arrow goes from $a$ to $b$",
];
const IDEA =
  "Do three small tests, one after the other. To say **no**, one example is enough. To say **yes**, it must be true for all elements.";

/** The three tests of a relation: short lines and long lines. */
function tests({
  idea = "Test the three properties one after the other.",
  start,
  loop,
  back,
  chain,
  end,
  sheets = [],
  letters = [PAIR],
  classes,
}: {
  idea?: string;
  start?: Text;
  /** Short and long text of each test. */
  loop: Text;
  back: Text;
  chain: Text;
  end: Text;
  sheets?: Text[];
  letters?: Text[];
  classes?: { short: Line; long: Line[] };
}): Way {
  const names = ["Reflexive?", "Symmetric?", "Transitive?"];
  const three = [loop, back, chain];
  return solve(
    "Three tests",
    idea,
    [
      ...three.map(([short], i): Line => [names[i], short, i + 1]),
      ...(classes ? [classes.short] : []),
    ],
    detail(
      [...sheets, ...TESTS],
      letters,
      ["The idea", start?.[0] ?? IDEA, 0],
      ...(start ? [["Read the relation", start[1], 0] as Line] : []),
      ...three.map(([, long], i): Line => [
        `Test ${i + 1}: ${names[i].toLowerCase()}`,
        long,
        i + 1,
      ]),
      ...(classes?.long ?? []),
      ["Say the result", end[1], classes ? 4 : 3],
    ),
  );
}

const list: Question[] = [
  {
    n: 1,
    ask: "Determine whether each of the following relations are reflexive, symmetric and transitive:",
    topic: "Three tests",
    parts: [
      {
        label: "(i)",
        ask: x`$A = \{1, 2, 3, \dots, 14\}$, $R = \{(x,y) : 3x-y = 0\}$`,
        story: arrows.triple,
        ways: [
          tests({
            start: [
              IDEA,
              x`$3x-y = 0$ means $y = 3x$. The second number is three times the first one.
$$R = \{(1,3),(2,6),(3,9),(4,12)\}$$
There are no more pairs, because $3\times 5 = 15$ and 15 is not in $A$.`,
            ],
            loop: [
              x`Put $x = 1$ and $y = 1$: $3\times 1-1 = 2$. This is not 0. So $(1,1)\notin R$: **not reflexive**.`,
              x`Is 1 related to itself? Put $x = 1$ and $y = 1$.
$$3\times 1-1 = 2$$
The result is not 0. So $(1,1)$ is not in $R$. One missing loop is enough: **not reflexive**.`,
            ],
            back: [
              x`$(1,3)\in R$. But $3\times 3-1 = 8\ne 0$, so $(3,1)\notin R$: **not symmetric**.`,
              x`$(1,3)$ is in $R$, because $3\times 1-3 = 0$. Now turn the pair around: $x = 3$ and $y = 1$.
$$3\times 3-1 = 8$$
This is not 0. The way back is missing: **not symmetric**.`,
            ],
            chain: [
              x`$(1,3)\in R$ and $(3,9)\in R$. But $3\times 1-9 = -6\ne 0$, so $(1,9)\notin R$: **not transitive**.`,
              x`1 goes to 3, and 3 goes to 9. Does 1 go to 9 directly?
$$3\times 1-9 = -6$$
This is not 0, so $(1,9)$ is not in $R$: **not transitive**.`,
            ],
            end: [
              "",
              "All three tests fail. $R$ is neither reflexive, nor symmetric, nor transitive.",
            ],
          }),
        ],
        answer: "Neither reflexive, nor symmetric, nor transitive",
      },
      {
        label: "(ii)",
        ask: x`On $\mathbf N$: $R = \{(x,y) : y = x+5 \text{ and } x < 4\}$`,
        story: arrows.plusFive,
        ways: [
          tests({
            start: [
              "Write the pairs first. Here there are only three of them. Then the tests are easy.",
              x`$x$ is a natural number smaller than 4. So $x$ is 1, 2 or 3. Add 5 each time.
$$1+5 = 6$$
$$2+5 = 7$$
$$3+5 = 8$$
$$R = \{(1,6),(2,7),(3,8)\}$$`,
            ],
            loop: [
              x`$R = \{(1,6),(2,7),(3,8)\}$. The pair $(1,1)$ is not there: **not reflexive**.`,
              x`Look for $(1,1)$ in the list. It is not there. So 1 is not related to itself: **not reflexive**.`,
            ],
            back: [
              x`$(1,6)\in R$, but $(6,1)\notin R$: **not symmetric**.`,
              x`$(1,6)$ is in the list. Turn it around: $(6,1)$. It is not in the list. The way back is missing: **not symmetric**.`,
            ],
            chain: [
              x`No pair begins with 6, 7 or 8. So there are no two pairs $(a,b)$ and $(b,c)$, and nothing can break the rule: **transitive**.`,
              x`For a chain we need two arrows, one after the other: $a\to b$ and $b\to c$. The arrows end at 6, 7 and 8. No arrow **begins** at 6, 7 or 8. So there is no chain at all.
A rule that nobody can break is true. So $R$ is **transitive**.`,
            ],
            end: [
              "",
              "Only the third test is passed: $R$ is transitive, but neither reflexive nor symmetric.",
            ],
          }),
        ],
        answer: "Transitive, but neither reflexive nor symmetric",
      },
      {
        label: "(iii)",
        ask: x`$A = \{1, 2, 3, 4, 5, 6\}$, $R = \{(x,y) : y \text{ is divisible by } x\}$`,
        story: arrows.divides,
        ways: [
          tests({
            start: [
              IDEA,
              "“$y$ is divisible by $x$” means: $y\\div x$ is a whole number. For example $(2,6)$ is in $R$, because $6\\div 2 = 3$.",
            ],
            loop: [
              x`Every number is divisible by itself. So $(x,x)\in R$ for all $x$: **reflexive**.`,
              x`Is every number divisible by itself? Yes: $1\div 1 = 1$, $2\div 2 = 1$, and so on. Everybody has a loop: **reflexive**.`,
            ],
            back: [
              x`$(1,2)\in R$, because 2 is divisible by 1. But 1 is not divisible by 2: **not symmetric**.`,
              x`$(1,2)$ is in $R$, because $2\div 1 = 2$. Turn it around: is 1 divisible by 2?
$$1\div 2 = 0.5$$
This is not a whole number. So $(2,1)$ is not in $R$: **not symmetric**.`,
            ],
            chain: [
              x`If $y = kx$ and $z = my$, then $z = (mk)x$. So $z$ is divisible by $x$: **transitive**.`,
              x`Let $y$ be divisible by $x$, and $z$ be divisible by $y$. Then
$$y = kx,\quad z = my$$
with whole numbers $k$ and $m$. Put the first into the second.
$$z = m(kx) = (mk)x$$
So $z$ is divisible by $x$. Example: 2 divides 4, and 4 divides 12, so 2 divides 12. **Transitive**.`,
            ],
            end: [
              "",
              "Test 1 and test 3 are passed: $R$ is reflexive and transitive, but not symmetric.",
            ],
            letters: [
              PAIR,
              [
                "k, m",
                "whole numbers that tell how often one number fits into the other",
              ],
            ],
          }),
        ],
        answer: "Reflexive and transitive, but not symmetric",
      },
      {
        label: "(iv)",
        ask: x`On $\mathbf Z$: $R = \{(x,y) : x-y \text{ is an integer}\}$`,
        story: arrows.integers,
        ways: [
          tests({
            start: [
              IDEA,
              "Integers are the numbers $\\dots,-2,-1,0,1,2,\\dots$ If you subtract two integers, you always get an integer. So **every** pair is in $R$.",
            ],
            loop: [
              x`$x-x = 0$ is an integer. So $(x,x)\in R$: **reflexive**.`,
              x`Take any integer and subtract it from itself.
$$x-x = 0$$
0 is an integer. So everybody is related to himself: **reflexive**.`,
            ],
            back: [
              x`If $x-y$ is an integer, then $y-x = -(x-y)$ is an integer too: **symmetric**.`,
              x`Let $x-y$ be an integer. If you turn the pair around, only the sign changes.
$$y-x = -(x-y)$$
Example: $5-3 = 2$ and $3-5 = -2$. Both are integers: **symmetric**.`,
            ],
            chain: [
              x`If $x-y$ and $y-z$ are integers, then their sum $x-z$ is an integer: **transitive**.`,
              x`Let $x-y$ and $y-z$ be integers. Add them. The $y$ goes away.
$$(x-y)+(y-z) = x-z$$
The sum of two integers is an integer. So $(x,z)$ is in $R$: **transitive**.`,
            ],
            end: [
              "",
              "All three tests are passed. Such a relation is called an **equivalence relation**.",
            ],
          }),
        ],
        answer: "Reflexive, symmetric and transitive",
      },
      {
        label: "(v) (a)",
        ask: x`People in a town: $R = \{(x,y) : x \text{ and } y \text{ work at the same place}\}$`,
        story: town.work,
        ways: [
          tests({
            loop: [
              "$x$ works at the same place as $x$: **reflexive**.",
              "Asha works in the hospital. Does she work at the same place as Asha? Of course. This is true for every person: **reflexive**.",
            ],
            back: [
              "If $x$ and $y$ work at the same place, then $y$ and $x$ do too: **symmetric**.",
              "Asha works at the same place as Ravi. Then Ravi works at the same place as Asha. The order of the names does not matter: **symmetric**.",
            ],
            chain: [
              "If $x, y$ work at one place and $y, z$ work at one place, then all three work there: **transitive**.",
              "Asha and Ravi work at the same place. Ravi and Meena work at the same place. This place is the hospital for all three. So Asha and Meena work at the same place: **transitive**.",
            ],
            end: [
              "",
              "Words like “the **same** place” nearly always pass all three tests. $R$ is reflexive, symmetric and transitive.",
            ],
          }),
        ],
        answer: "Reflexive, symmetric and transitive",
      },
      {
        label: "(b)",
        ask: x`$R = \{(x,y) : x \text{ and } y \text{ live in the same locality}\}$`,
        story: town.locality,
        ways: [
          tests({
            loop: [
              "$x$ lives in the same locality as $x$: **reflexive**.",
              "A locality is a part of a town. Asha lives in the same locality as herself. This is true for every person: **reflexive**.",
            ],
            back: [
              "If $x$ and $y$ live in the same locality, then $y$ and $x$ do too: **symmetric**.",
              "Asha lives in the same locality as Ravi. Then Ravi lives in the same locality as Asha: **symmetric**.",
            ],
            chain: [
              "If $x, y$ and $y, z$ live in the same locality, then $x, z$ do too: **transitive**.",
              "Asha and Ravi live in Green Park. Ravi and Meena live in the same locality, so Meena lives in Green Park too. So Asha and Meena live in the same locality: **transitive**.",
            ],
            end: [
              "",
              "Again we have the word “same”. All three tests are passed.",
            ],
          }),
        ],
        answer: "Reflexive, symmetric and transitive",
      },
      {
        label: "(c)",
        ask: x`$R = \{(x,y) : x \text{ is exactly 7 cm taller than } y\}$`,
        story: town.taller,
        ways: [
          tests({
            loop: [
              "Nobody is 7 cm taller than himself: **not reflexive**.",
              x`Dev is 164 cm tall. Is he 7 cm taller than himself?
$$164-164 = 0$$
The difference is 0 cm, not 7 cm: **not reflexive**.`,
            ],
            back: [
              "If $x$ is 7 cm taller than $y$, then $y$ is **shorter** than $x$: **not symmetric**.",
              x`Dev is 7 cm taller than Sara.
$$164-157 = 7$$
Turn it around: Sara is shorter than Dev, not taller. The way back is missing: **not symmetric**.`,
            ],
            chain: [
              "If $x$ is 7 cm taller than $y$ and $y$ is 7 cm taller than $z$, then $x$ is 14 cm taller than $z$: **not transitive**.",
              x`Dev is 7 cm taller than Sara, and Sara is 7 cm taller than Tina. Add both steps.
$$7+7 = 14$$
Dev is 14 cm taller than Tina, not exactly 7 cm: **not transitive**.`,
            ],
            end: [
              "",
              "All three tests fail. The word “exactly” is important here.",
            ],
          }),
        ],
        answer: "Neither reflexive, nor symmetric, nor transitive",
      },
      {
        label: "(d)",
        ask: x`$R = \{(x,y) : x \text{ is wife of } y\}$`,
        story: town.wife,
        ways: [
          tests({
            loop: [
              "Nobody is the wife of herself: **not reflexive**.",
              "Neha is not her own wife. One missing loop is enough: **not reflexive**.",
            ],
            back: [
              "If $x$ is the wife of $y$, then $y$ is the husband of $x$, not the wife: **not symmetric**.",
              "Neha is the wife of Arjun. Turn it around: Arjun is the **husband** of Neha, not her wife. The way back is missing: **not symmetric**.",
            ],
            chain: [
              "If $x$ is the wife of $y$, then $y$ is a man. He is not the wife of anybody. So there is no chain, and nothing breaks the rule: **transitive**.",
              "For a chain, Neha must be the wife of Arjun, and Arjun must be the wife of somebody. But Arjun is a man, so he is nobody's wife. There is no chain at all.\nA rule that nobody can break is true: **transitive**. It is the same reason as in part (ii).",
            ],
            end: [
              "",
              "Only the third test is passed: transitive, but neither reflexive nor symmetric.",
            ],
          }),
        ],
        answer: "Transitive, but neither reflexive nor symmetric",
      },
      {
        label: "(e)",
        ask: x`$R = \{(x,y) : x \text{ is father of } y\}$`,
        story: town.father,
        ways: [
          tests({
            loop: [
              "Nobody is the father of himself: **not reflexive**.",
              "Mohan is not his own father. One missing loop is enough: **not reflexive**.",
            ],
            back: [
              "If $x$ is the father of $y$, then $y$ is the child of $x$, not the father: **not symmetric**.",
              "Mohan is the father of Vijay. Turn it around: Vijay is the **son** of Mohan, not his father: **not symmetric**.",
            ],
            chain: [
              "If $x$ is the father of $y$ and $y$ is the father of $z$, then $x$ is the **grandfather** of $z$: **not transitive**.",
              "Mohan is the father of Vijay, and Vijay is the father of Rohan. Then Mohan is the **grandfather** of Rohan, not his father. The short way is missing: **not transitive**.",
            ],
            end: ["", "All three tests fail."],
          }),
        ],
        answer: "Neither reflexive, nor symmetric, nor transitive",
      },
    ],
  },
  {
    n: 2,
    ask: x`Show that the relation $R$ in the set $\mathbf R$ of real numbers, defined as $R = \{(a,b) : a\le b^2\}$ is neither reflexive nor symmetric nor transitive.`,
    topic: "Counterexamples",
    story: arrows.squareRule,
    ways: [
      tests({
        idea: "To show **not**, find one example that breaks the rule. Try numbers between 0 and 1 and small numbers.",
        start: [
          "We must show “not” three times. For each “not” one example is enough. It is called a **counterexample**.",
          x`$(a,b)$ is in $R$ if $a$ is not larger than the square of $b$. Example: $(3,2)$ is in $R$, because $2^2 = 4$ and $3\le 4$.`,
        ],
        loop: [
          x`$a = \dfrac12$: is $\dfrac12\le\left(\dfrac12\right)^2 = \dfrac14$? No. So $\left(\dfrac12,\dfrac12\right)\notin R$: **not reflexive**.`,
          x`Numbers between 0 and 1 become **smaller** when we square them. Try one half.
$$\left(\frac12\right)^2 = \frac14$$
Is $\dfrac12\le\dfrac14$? No, one half is larger. So $\left(\dfrac12,\dfrac12\right)$ is not in $R$: **not reflexive**.`,
        ],
        back: [
          x`$1\le 4^2 = 16$, so $(1,4)\in R$. But $4\le 1^2 = 1$ is false, so $(4,1)\notin R$: **not symmetric**.`,
          x`Try 1 and 4. First $a = 1$, $b = 4$.
$$4^2 = 16$$
$1\le 16$ is true, so $(1,4)$ is in $R$. Now turn it around: $a = 4$, $b = 1$.
$$1^2 = 1$$
$4\le 1$ is false: **not symmetric**.`,
        ],
        chain: [
          x`$3\le 2^2 = 4$ and $2\le 1.5^2 = 2.25$. So $(3,2)$ and $(2,1.5)$ are in $R$. But $3\le 2.25$ is false, so $(3,1.5)\notin R$: **not transitive**.`,
          x`Try 3, 2 and 1.5. The first two arrows:
$$2^2 = 4$$
$$1.5^2 = 2.25$$
$3\le 4$ is true, so $(3,2)$ is in $R$. $2\le 2.25$ is true, so $(2,1.5)$ is in $R$.
Now the short way from 3 to 1.5: is $3\le 2.25$? No: **not transitive**.`,
        ],
        end: [
          "",
          "We found a counterexample for each test. So $R$ is neither reflexive, nor symmetric, nor transitive.",
        ],
      }),
    ],
    answer:
      "Each property is broken by an example, so $R$ has none of the three. (Proved)",
  },
  {
    n: 3,
    ask: x`Check whether the relation $R$ defined in the set $\{1, 2, 3, 4, 5, 6\}$ as $R = \{(a,b) : b = a+1\}$ is reflexive, symmetric or transitive.`,
    topic: "Next number",
    story: arrows.next,
    ways: [
      tests({
        start: [
          "Write all pairs first. Then the tests are easy to see.",
          x`$b = a+1$ means: $b$ is the **next** number after $a$.
$$R = \{(1,2),(2,3),(3,4),(4,5),(5,6)\}$$`,
        ],
        loop: [
          x`$1\ne 1+1$. So $(1,1)\notin R$: **not reflexive**.`,
          x`Is 1 the next number after 1? No, the next number is 2. So $(1,1)$ is not in $R$: **not reflexive**.`,
        ],
        back: [
          x`$(1,2)\in R$, but $1\ne 2+1$, so $(2,1)\notin R$: **not symmetric**.`,
          x`$(1,2)$ is in $R$. Turn it around: is 1 the next number after 2? No, it is 3. So $(2,1)$ is not in $R$: **not symmetric**.`,
        ],
        chain: [
          x`$(1,2),(2,3)\in R$, but $3\ne 1+1$, so $(1,3)\notin R$: **not transitive**.`,
          x`1 goes to 2, and 2 goes to 3. For the short way, 3 must be the next number after 1. But
$$1+1 = 2$$
So $(1,3)$ is not in $R$: **not transitive**.`,
        ],
        end: [
          "",
          "All three tests fail: $R$ is neither reflexive, nor symmetric, nor transitive.",
        ],
      }),
    ],
    answer: "Neither reflexive, nor symmetric, nor transitive",
  },
  {
    n: 4,
    ask: x`Show that the relation $R$ in $\mathbf R$ defined as $R = \{(a,b) : a\le b\}$, is reflexive and transitive but not symmetric.`,
    topic: "Less or equal",
    story: arrows.lessEqual,
    ways: [
      tests({
        start: [
          IDEA,
          x`$a\le b$ means: $a$ is smaller than $b$, or equal to $b$. On the number line all arrows go to the right or stay at the same place.`,
        ],
        loop: [
          x`$a\le a$ is true for every real number: **reflexive**.`,
          x`Is $3\le 3$? Yes, because the sign $\le$ allows “equal”. This is true for every number $a$: **reflexive**.`,
        ],
        back: [
          x`$1\le 2$ is true, but $2\le 1$ is false: **not symmetric**.`,
          x`$1\le 2$ is true, so $(1,2)$ is in $R$. Turn it around: $2\le 1$ is false. All arrows go to the right, and there is no way back: **not symmetric**.`,
        ],
        chain: [
          x`If $a\le b$ and $b\le c$, then $a\le c$: **transitive**.`,
          x`If $a$ is not larger than $b$, and $b$ is not larger than $c$, then $a$ is not larger than $c$. Two steps to the right are one large step to the right: **transitive**.`,
        ],
        end: [
          "",
          "Test 1 and test 3 are passed, test 2 is not. This is what we had to show.",
        ],
      }),
    ],
    answer: x`$R$ is reflexive and transitive, but not symmetric. (Proved)`,
  },
  {
    n: 5,
    ask: x`Check whether the relation $R$ in $\mathbf R$ defined by $R = \{(a,b) : a\le b^3\}$ is reflexive, symmetric or transitive.`,
    topic: "Counterexamples",
    story: arrows.cubeRule,
    ways: [
      tests({
        idea: "Try numbers between 0 and 1 first, and small numbers for the chain.",
        start: [
          "Look for examples that break the rules. One example is enough for each “no”.",
          x`$b^3 = b\times b\times b$. Example: $(5,2)$ is in $R$, because $2^3 = 8$ and $5\le 8$.`,
        ],
        loop: [
          x`$a = \dfrac12$: $\left(\dfrac12\right)^3 = \dfrac18$ and $\dfrac12 > \dfrac18$. So $\left(\dfrac12,\dfrac12\right)\notin R$: **not reflexive**.`,
          x`Numbers between 0 and 1 become smaller when we cube them.
$$\left(\frac12\right)^3 = \frac12\times\frac12\times\frac12 = \frac18$$
Is $\dfrac12\le\dfrac18$? No. So one half is not related to itself: **not reflexive**.`,
        ],
        back: [
          x`$1\le 2^3 = 8$, so $(1,2)\in R$. But $2\le 1^3 = 1$ is false: **not symmetric**.`,
          x`Try 1 and 2.
$$2^3 = 8$$
$1\le 8$ is true, so $(1,2)$ is in $R$. Turn it around:
$$1^3 = 1$$
$2\le 1$ is false: **not symmetric**.`,
        ],
        chain: [
          x`$3\le\left(\dfrac32\right)^3 = 3.375$ and $\dfrac32\le\left(\dfrac65\right)^3 = 1.728$. But $3\le 1.728$ is false. So $\left(3,\dfrac65\right)\notin R$: **not transitive**.`,
          x`Try $3$, $\dfrac32 = 1.5$ and $\dfrac65 = 1.2$. The first two arrows:
$$1.5\times 1.5\times 1.5 = 3.375$$
$$1.2\times 1.2\times 1.2 = 1.728$$
$3\le 3.375$ is true, and $1.5\le 1.728$ is true. Now the short way from 3 to 1.2: is $3\le 1.728$? No: **not transitive**.`,
        ],
        end: [
          "",
          "All three tests fail: $R$ is neither reflexive, nor symmetric, nor transitive.",
        ],
      }),
    ],
    answer: "Neither reflexive, nor symmetric, nor transitive",
  },
  {
    n: 6,
    ask: x`Show that the relation $R$ in the set $\{1, 2, 3\}$ given by $R = \{(1,2),(2,1)\}$ is symmetric but neither reflexive nor transitive.`,
    topic: "Small relation",
    story: arrows.onlyTwo,
    ways: [
      tests({
        start: [
          "The relation is a short list. So just look for the pairs in the list.",
          "There are only two arrows: from 1 to 2, and from 2 to 1. Child 3 stands alone.",
        ],
        loop: [
          x`$(1,1)\notin R$: **not reflexive**.`,
          x`We need $(1,1)$, $(2,2)$ and $(3,3)$. None of them is in the list: **not reflexive**.`,
        ],
        back: [
          x`$(1,2)\in R$ and $(2,1)\in R$: **symmetric**.`,
          x`The way back of $(1,2)$ is $(2,1)$. It is there. The way back of $(2,1)$ is $(1,2)$. It is there too. Every arrow has a way back: **symmetric**.`,
        ],
        chain: [
          x`$(1,2),(2,1)\in R$, but $(1,1)\notin R$: **not transitive**.`,
          x`Go from 1 to 2, and then from 2 to 1. The chain begins at 1 and ends at 1. So the short way is $(1,1)$. It is not in the list: **not transitive**.
Many students forget this case. $c$ may be the same as $a$.`,
        ],
        end: [
          "",
          "Only the second test is passed. This is what we had to show.",
        ],
      }),
    ],
    answer: "$R$ is symmetric, but neither reflexive nor transitive. (Proved)",
  },
  {
    n: 7,
    ask: x`Show that the relation $R$ in the set $A$ of all the books in a library of a college, given by $R = \{(x,y) :$ $x$ and $y$ have same number of pages$\}$ is an equivalence relation.`,
    topic: "Books",
    story: arrows.books,
    ways: [
      tests({
        idea: "An equivalence relation passes all three tests. The word “same” makes them easy.",
        start: [
          "An **equivalence relation** is a relation that is reflexive, symmetric **and** transitive. So we do the three tests.",
          "Two books are related if they have equally many pages. Example: a book with 120 pages is related to every other book with 120 pages.",
        ],
        loop: [
          "$x$ has the same number of pages as $x$: **reflexive**.",
          "Every book has as many pages as itself. So $(x,x)$ is in $R$ for every book $x$: **reflexive**.",
        ],
        back: [
          "If $x$ and $y$ have the same number of pages, then $y$ and $x$ have it too: **symmetric**.",
          "If book $x$ has as many pages as book $y$, then book $y$ has as many pages as book $x$: **symmetric**.",
        ],
        chain: [
          "If pages of $x$ = pages of $y$ and pages of $y$ = pages of $z$, then pages of $x$ = pages of $z$: **transitive**.",
          "Let $x$ and $y$ both have 120 pages. Let $y$ and $z$ have the same number too. Then $z$ also has 120 pages. So $x$ and $z$ have the same number: **transitive**.",
        ],
        end: [
          "",
          "All three tests are passed. So $R$ is an equivalence relation. It puts the books on shelves: on each shelf all books have the same number of pages.",
        ],
        letters: [PAIR, ["x, y, z", "any books of the library"]],
      }),
    ],
    answer:
      "$R$ is reflexive, symmetric and transitive, so it is an equivalence relation. (Proved)",
  },
  {
    n: 8,
    ask: x`Show that the relation $R$ in the set $A = \{1, 2, 3, 4, 5\}$ given by $R = \{(a,b) : |a-b| \text{ is even}\}$, is an equivalence relation. Show that all the elements of $\{1, 3, 5\}$ are related to each other and all the elements of $\{2, 4\}$ are related to each other. But no element of $\{1, 3, 5\}$ is related to any element of $\{2, 4\}$.`,
    topic: "Even difference",
    story: arrows.evenGap,
    ways: [
      tests({
        idea: "The difference of two numbers is even if both are odd or both are even.",
        start: [
          "Do the three tests first. Then make groups of numbers that are related.",
          x`$|a-b|$ is the distance of the two numbers, without a sign. Example: $|1-5| = 4$ is even, so $(1,5)$ is in $R$.`,
        ],
        loop: [
          x`$|a-a| = 0$ is even: **reflexive**.`,
          x`The distance of a number from itself is 0.
$$|a-a| = 0$$
0 is an even number, because $0 = 2\times 0$: **reflexive**.`,
        ],
        back: [
          x`$|a-b| = |b-a|$. If one is even, the other one is even: **symmetric**.`,
          x`The distance from $a$ to $b$ is the same as from $b$ to $a$.
$$|a-b| = |b-a|$$
So if the first one is even, the second one is even too: **symmetric**.`,
        ],
        chain: [
          x`If $a-b$ and $b-c$ are even, then $a-c = (a-b)+(b-c)$ is even: **transitive**.`,
          x`Let $|a-b|$ and $|b-c|$ be even. Then $a-b$ and $b-c$ are even too. Add them.
$$(a-b)+(b-c) = a-c$$
Even plus even is even. So $|a-c|$ is even: **transitive**.`,
        ],
        classes: {
          short: [
            "Look at the groups",
            x`$\{1,3,5\}$: all are odd, so every difference is even. $\{2,4\}$: both are even, so the difference is even. Odd minus even is odd, so no number of one group is related to a number of the other group.`,
            4,
          ],
          long: [
            [
              "Group of the odd numbers",
              x`$$|1-3| = 2$$
$$|3-5| = 2$$
$$|1-5| = 4$$
All results are even. So 1, 3 and 5 are related to each other.`,
              4,
            ],
            [
              "Group of the even numbers",
              x`$$|2-4| = 2$$
The result is even. So 2 and 4 are related.`,
              4,
            ],
            [
              "One from each group",
              x`Take an odd and an even number, for example 1 and 2.
$$|1-2| = 1$$
Odd minus even is always odd. So nobody of $\{1,3,5\}$ is related to anybody of $\{2,4\}$.`,
              4,
            ],
          ],
        },
        end: [
          "",
          "$R$ is an equivalence relation. It makes two groups: $\\{1,3,5\\}$ and $\\{2,4\\}$. Such groups are called **equivalence classes**.",
        ],
      }),
    ],
    answer: x`$R$ is an equivalence relation with the classes $\{1,3,5\}$ and $\{2,4\}$. (Proved)`,
  },
  {
    n: 9,
    ask: x`Show that each of the relation $R$ in the set $A = \{x\in\mathbf Z : 0\le x\le 12\}$, given by the rules below is an equivalence relation. Find the set of all elements related to 1 in each case.`,
    topic: "Classes",
    parts: [
      {
        label: "(i)",
        ask: x`$R = \{(a,b) : |a-b| \text{ is a multiple of } 4\}$`,
        story: arrows.fours,
        ways: [
          tests({
            idea: "Do the three tests. Then look for all numbers whose distance from 1 is 0, 4, 8 or 12.",
            start: [
              "First show that $R$ is an equivalence relation. Then find the group of the number 1.",
              "$A = \\{0, 1, 2, \\dots, 12\\}$. The multiples of 4 are $0, 4, 8, 12$. So two numbers are related if their distance is 0, 4, 8 or 12.",
            ],
            loop: [
              x`$|a-a| = 0 = 4\times 0$ is a multiple of 4: **reflexive**.`,
              x`$$|a-a| = 0$$
$$4\times 0 = 0$$
So 0 is a multiple of 4, and every number is related to itself: **reflexive**.`,
            ],
            back: [
              x`$|a-b| = |b-a|$: **symmetric**.`,
              x`The distance is the same in both directions: $|a-b| = |b-a|$. If one is a multiple of 4, the other one is too: **symmetric**.`,
            ],
            chain: [
              x`If $a-b = 4k$ and $b-c = 4m$, then $a-c = 4(k+m)$: **transitive**.`,
              x`Let $a-b = 4k$ and $b-c = 4m$ with integers $k$ and $m$. Add both lines.
$$(a-b)+(b-c) = 4k+4m$$
$$a-c = 4(k+m)$$
This is a multiple of 4 again: **transitive**.`,
            ],
            classes: {
              short: [
                "Elements related to 1",
                x`$|a-1|$ must be 0, 4, 8 or 12. So $a = 1$, $a = 5$ or $a = 9$. (13 is not in $A$.)
$$\{1,5,9\}$$`,
                4,
              ],
              long: [
                [
                  "Who is related to 1?",
                  x`Begin at 1 and add 4 again and again.
$$1+4 = 5$$
$$5+4 = 9$$
$$9+4 = 13$$
13 is larger than 12, so it is not in $A$. Below 1 there is $1-4 = -3$, which is not in $A$ either. So the set is $\{1,5,9\}$.`,
                  4,
                ],
              ],
            },
            end: [
              "",
              "$R$ is an equivalence relation, and the elements related to 1 are 1, 5 and 9.",
            ],
            letters: [PAIR, ["k, m", "any integers"]],
          }),
        ],
        answer: x`$R$ is an equivalence relation. The elements related to 1 are $\{1,5,9\}$.`,
      },
      {
        label: "(ii)",
        ask: x`$R = \{(a,b) : a = b\}$`,
        story: arrows.same,
        ways: [
          tests({
            idea: "Everybody is related only to himself.",
            start: [
              "The rule is the simplest one: equal. Do the three tests.",
              "$(a,b)$ is in $R$ only if both numbers are the same. So $R = \\{(0,0),(1,1),\\dots,(12,12)\\}$.",
            ],
            loop: [
              x`$a = a$: **reflexive**.`,
              "Every number is equal to itself: **reflexive**.",
            ],
            back: [
              x`If $a = b$, then $b = a$: **symmetric**.`,
              "If $a = b$, then we can also write $b = a$: **symmetric**.",
            ],
            chain: [
              x`If $a = b$ and $b = c$, then $a = c$: **transitive**.`,
              "If $a = b$ and $b = c$, then all three numbers are the same. So $a = c$: **transitive**.",
            ],
            classes: {
              short: [
                "Elements related to 1",
                x`$a = 1$ is the only one.
$$\{1\}$$`,
                4,
              ],
              long: [
                [
                  "Who is related to 1?",
                  "Only a number that is equal to 1. This is 1 itself. So the set is $\\{1\\}$.",
                  4,
                ],
              ],
            },
            end: [
              "",
              "$R$ is an equivalence relation, and only 1 is related to 1.",
            ],
          }),
        ],
        answer: x`$R$ is an equivalence relation. The only element related to 1 is $\{1\}$.`,
      },
    ],
  },
  {
    n: 10,
    ask: "Give an example of a relation. Which is",
    topic: "Make examples",
    parts: (
      [
        [
          "(i)",
          "Symmetric but neither reflexive nor transitive.",
          "i",
          x`\{(1,2),(2,1)\}`,
          [
            "Take one arrow and its way back.",
            x`We need a way back for every arrow, but no loops. So take $(1,2)$ and its way back $(2,1)$.`,
          ],
          [
            x`$(1,1)$ is missing: **not reflexive**.`,
            x`$(1,1)$ is not in the list. Good, we do not want it: **not reflexive**.`,
          ],
          [
            x`$(1,2)$ and $(2,1)$ are both there: **symmetric**.`,
            x`$(1,2)$ has the way back $(2,1)$, and $(2,1)$ has the way back $(1,2)$: **symmetric**.`,
          ],
          [
            x`$(1,2),(2,1)\in R$, but $(1,1)\notin R$: **not transitive**.`,
            x`From 1 to 2 and back to 1. The short way would be $(1,1)$. It is missing: **not transitive**.`,
          ],
        ],
        [
          "(ii)",
          "Transitive but neither reflexive nor symmetric.",
          "ii",
          x`\{(1,2),(2,3),(1,3)\}`,
          [
            "Take a chain and its short way.",
            x`We need a chain with its short way, but no loop and no way back. Take $(1,2)$, $(2,3)$ and the short way $(1,3)$. This is the relation “smaller than”.`,
          ],
          [
            x`$(1,1)$ is missing: **not reflexive**.`,
            x`There is no loop. No number is smaller than itself: **not reflexive**.`,
          ],
          [
            x`$(1,2)\in R$, but $(2,1)\notin R$: **not symmetric**.`,
            x`$(1,2)$ is there, but the way back $(2,1)$ is missing: **not symmetric**.`,
          ],
          [
            x`The only chain is $1\to 2\to 3$, and $(1,3)\in R$: **transitive**.`,
            x`There is only one chain: $1\to 2\to 3$. Its short way $(1,3)$ is in the list: **transitive**.`,
          ],
        ],
        [
          "(iii)",
          "Reflexive and symmetric but not transitive.",
          "iii",
          x`\{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)\}`,
          [
            "Take neighbours: 1 with 2, and 2 with 3, but not 1 with 3.",
            x`Begin with all loops. Then join neighbours in both directions: 1 with 2, and 2 with 3. Leave out the arrow between 1 and 3.`,
          ],
          [
            x`$(1,1),(2,2),(3,3)\in R$: **reflexive**.`,
            x`All three loops are in the list: **reflexive**.`,
          ],
          [
            x`$(1,2)$ has $(2,1)$, and $(2,3)$ has $(3,2)$: **symmetric**.`,
            x`$(1,2)$ has the way back $(2,1)$. $(2,3)$ has the way back $(3,2)$: **symmetric**.`,
          ],
          [
            x`$(1,2),(2,3)\in R$, but $(1,3)\notin R$: **not transitive**.`,
            x`1 is a neighbour of 2, and 2 is a neighbour of 3. But 1 is not a neighbour of 3. $(1,3)$ is missing: **not transitive**.`,
          ],
        ],
        [
          "(iv)",
          "Reflexive and transitive but not symmetric.",
          "iv",
          x`\{(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)\}`,
          [
            x`Take the relation $a\le b$ on $\{1,2,3\}$.`,
            x`We need loops and short ways, but no way back. The relation $a\le b$ is like that. Write it as a list for 1, 2 and 3.`,
          ],
          [
            x`$(1,1),(2,2),(3,3)\in R$: **reflexive**.`,
            x`All three loops are in the list: **reflexive**.`,
          ],
          [
            x`$(1,2)\in R$, but $(2,1)\notin R$: **not symmetric**.`,
            x`$1\le 2$ is true, but $2\le 1$ is false. $(2,1)$ is missing: **not symmetric**.`,
          ],
          [
            x`$1\to 2\to 3$ has the short way $(1,3)$: **transitive**.`,
            x`The chain $1\to 2\to 3$ has its short way $(1,3)$ in the list. Chains with a loop are always fine: **transitive**.`,
          ],
        ],
        [
          "(v)",
          "Symmetric and transitive but not reflexive.",
          "v",
          x`\{(1,1),(1,2),(2,1),(2,2)\}`,
          [
            "Let 1 and 2 have everything, and leave 3 alone.",
            x`Take all four pairs with 1 and 2. The number 3 is in the set, but it has no arrow at all.`,
          ],
          [
            x`$(3,3)\notin R$: **not reflexive**.`,
            x`3 is in the set $\{1,2,3\}$, but $(3,3)$ is missing. **Every** element needs a loop: **not reflexive**.`,
          ],
          [
            x`$(1,2)$ and $(2,1)$ are both there: **symmetric**.`,
            x`$(1,2)$ has the way back $(2,1)$: **symmetric**.`,
          ],
          [
            x`$1\to 2\to 1$ needs $(1,1)$, and $2\to 1\to 2$ needs $(2,2)$. Both are there: **transitive**.`,
            x`The chain $1\to 2\to 1$ needs $(1,1)$. The chain $2\to 1\to 2$ needs $(2,2)$. Both are in the list: **transitive**.`,
          ],
        ],
      ] as [
        string,
        string,
        "i" | "ii" | "iii" | "iv" | "v",
        string,
        Text,
        Text,
        Text,
        Text,
      ][]
    ).map(([label, ask, kind, set, [short, plan], loop, back, chain]) => ({
      label,
      ask,
      story: arrows.kinds[kind],
      ways: [
        tests({
          idea: `On the set $\\{1,2,3\\}$. ${short}`,
          start: [
            "Take a very small set, for example $\\{1,2,3\\}$, and choose the arrows as you need them. Many answers are possible.",
            `${plan} So $R = ${soft(set)}$.`,
          ],
          loop,
          back,
          chain,
          end: [
            "",
            `The example $R = ${soft(set)}$ has exactly the properties that the question wants.`,
          ],
        }),
      ],
      answer: `On $\\{1,2,3\\}$: $R = ${soft(set)}$. Other examples are possible.`,
    })),
  },
  {
    n: 11,
    ask: x`Show that the relation $R$ in the set $A$ of points in a plane given by $R = \{(P,Q) :$ distance of the point $P$ from the origin is same as the distance of the point $Q$ from the origin$\}$, is an equivalence relation. Further, show that the set of all points related to a point $P\ne(0,0)$ is the circle passing through $P$ with origin as centre.`,
    topic: "Circle",
    story: scenes.fountain,
    ways: [
      tests({
        idea: x`Write the rule as $OP = OQ$. $O$ is the origin.`,
        start: [
          "Three children hold ropes that begin at the origin $O$. Two children are related if their ropes are equally long.",
          x`The distance of $P$ from the origin is the length $OP$. So the rule is
$$OP = OQ$$`,
        ],
        loop: [
          x`$OP = OP$: **reflexive**.`,
          x`The rope of $P$ is as long as the rope of $P$: $OP = OP$. **Reflexive**.`,
        ],
        back: [
          x`If $OP = OQ$, then $OQ = OP$: **symmetric**.`,
          x`If $OP = OQ$, then we can write it the other way round: $OQ = OP$. **Symmetric**.`,
        ],
        chain: [
          x`If $OP = OQ$ and $OQ = OS$, then $OP = OS$: **transitive**.`,
          x`$P$ and $Q$ have equal ropes. $Q$ and $S$ have equal ropes. So all three ropes are equal, and $OP = OS$: **transitive**.`,
        ],
        classes: {
          short: [
            "All points related to P",
            x`Let $OP = k$, with $k\ne 0$. A point $Q$ is related to $P$ if $OQ = k$. All points at the distance $k$ from $O$ make the circle with the centre $O$ and the radius $k$. $P$ lies on it.`,
            4,
          ],
          long: [
            [
              "Who is related to P?",
              x`Give the distance a name: $OP = k$. $P$ is not the origin, so $k$ is not 0. A point $Q$ is related to $P$ if $OQ = k$ too.`,
              3.4,
            ],
            [
              "Walk with a tight rope",
              x`Fix the rope at $O$ and walk with a tight rope of length $k$. You walk on a **circle** around $O$ with the radius $k$. Every point of this circle has the distance $k$, and no other point has it. The circle goes through $P$, because $OP = k$.`,
              4,
            ],
          ],
        },
        end: [
          "",
          "$R$ is an equivalence relation. The class of $P$ is the circle through $P$ with the centre $O$.",
        ],
        letters: [
          ["O", "the origin $(0,0)$"],
          ["P, Q, S", "any points of the plane"],
          ["k", "distance of $P$ from the origin"],
        ],
      }),
    ],
    answer: x`$R$ is an equivalence relation, and the points related to $P$ form the circle through $P$ with centre $O$. (Proved)`,
  },
  {
    n: 12,
    ask: x`Show that the relation $R$ defined in the set $A$ of all triangles as $R = \{(T_1,T_2) : T_1 \text{ is similar to } T_2\}$, is equivalence relation. Consider three right angle triangles $T_1$ with sides 3, 4, 5, $T_2$ with sides 5, 12, 13 and $T_3$ with sides 6, 8, 10. Which triangles among $T_1$, $T_2$ and $T_3$ are related?`,
    topic: "Similar triangles",
    story: scenes.similar,
    ways: [
      solve(
        "Tests and side ratios",
        "Similar triangles have the same shape. Their sides have the same ratio.",
        [
          [
            "Three tests",
            x`Every triangle is similar to itself: **reflexive**. If $T_1\sim T_2$, then $T_2\sim T_1$: **symmetric**. If $T_1\sim T_2$ and $T_2\sim T_3$, then $T_1\sim T_3$: **transitive**. So $R$ is an equivalence relation.`,
            1,
          ],
          [
            "Compare T₁ and T₃",
            x`$$\frac36 = \frac48 = \frac{5}{10} = \frac12$$
All ratios are equal. So $T_1$ and $T_3$ are similar.`,
            2,
          ],
          [
            "Compare with T₂",
            x`$$\frac35 = 0.6,\qquad \frac{4}{12} = 0.333\dots$$
The ratios are different. So $T_1$ is not similar to $T_2$. Then $T_3$ is not similar to $T_2$ either.`,
            2.4,
          ],
        ],
        detail(
          [
            [
              x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
              "Similar triangles: small side to small side, middle to middle and large to large have the same ratio.",
            ],
            ...TESTS,
          ],
          [
            ["T_1, T_2, T_3", "the triangles"],
            [
              x`T_1\sim T_2`,
              "$T_1$ is similar to $T_2$: same shape, but maybe another size",
            ],
          ],
          [
            "What does similar mean?",
            "Take a photo of a triangle and make the photo larger. The shape stays the same, only the size changes. Such triangles are **similar**.",
            1,
          ],
          [
            "Test 1: reflexive?",
            "Every triangle has the same shape as itself. All ratios are 1: **reflexive**.",
            1,
          ],
          [
            "Test 2: symmetric?",
            "If $T_1$ has the shape of $T_2$, then $T_2$ has the shape of $T_1$: **symmetric**.",
            1,
          ],
          [
            "Test 3: transitive?",
            "If $T_1$ has the shape of $T_2$, and $T_2$ has the shape of $T_3$, then $T_1$ has the shape of $T_3$: **transitive**. So $R$ is an equivalence relation.",
            1,
          ],
          [
            "Compare T₁ and T₃",
            x`Write the sides from small to large: $3,4,5$ and $6,8,10$. Divide.
$$6\div 3 = 2$$
$$8\div 4 = 2$$
$$10\div 5 = 2$$
All results are 2. $T_3$ is $T_1$, two times larger. They are **related**.`,
            2,
          ],
          [
            "Compare T₁ and T₂",
            x`Now $3,4,5$ and $5,12,13$.
$$12\div 4 = 3$$
$$5\div 3 = 1.67\dots$$
The results are different. $T_2$ is flat and long. It has another shape: **not related**.`,
            1.67,
          ],
          [
            "Compare T₂ and T₃",
            x`$T_3$ has the same shape as $T_1$. $T_1$ does not have the shape of $T_2$. So $T_3$ does not have it either: **not related**.`,
            2.4,
          ],
        ),
      ),
    ],
    answer: x`$R$ is an equivalence relation. $T_1$ is related to $T_3$.`,
  },
  {
    n: 13,
    ask: x`Show that the relation $R$ defined in the set $A$ of all polygons as $R = \{(P_1,P_2) :$ $P_1$ and $P_2$ have same number of sides$\}$, is an equivalence relation. What is the set of all elements in $A$ related to the right angle triangle $T$ with sides 3, 4 and 5?`,
    topic: "Polygons",
    story: arrows.polygons,
    ways: [
      tests({
        idea: "Only the **number** of sides counts. The lengths do not matter.",
        start: [
          "A polygon is a closed shape with straight sides, for example a triangle or a square. Do the three tests.",
          "Two polygons are related if they have equally many sides. A small and a large triangle are related, because both have 3 sides.",
        ],
        loop: [
          "$P_1$ has the same number of sides as $P_1$: **reflexive**.",
          "Every polygon has as many sides as itself: **reflexive**.",
        ],
        back: [
          "If $P_1$ and $P_2$ have the same number of sides, then $P_2$ and $P_1$ have it too: **symmetric**.",
          "If $P_1$ has as many sides as $P_2$, then $P_2$ has as many sides as $P_1$: **symmetric**.",
        ],
        chain: [
          "If $P_1, P_2$ and $P_2, P_3$ have the same number of sides, then $P_1, P_3$ have it too: **transitive**.",
          "Let $P_1$ and $P_2$ have $n$ sides. $P_3$ has as many sides as $P_2$, so it has $n$ sides too. So $P_1$ and $P_3$ have equally many sides: **transitive**.",
        ],
        classes: {
          short: [
            "Elements related to T",
            "$T$ is a triangle, so it has 3 sides. Related to $T$ are all polygons with 3 sides: **all triangles**.",
            4,
          ],
          long: [
            [
              "Who is related to T?",
              "$T$ has 3 sides. The lengths 3, 4 and 5 are not important, and the right angle is not important. A polygon with 3 sides is a triangle. So **all triangles** are related to $T$, not only the right ones.",
              4,
            ],
          ],
        },
        end: [
          "",
          "$R$ is an equivalence relation, and the class of $T$ is the set of all triangles.",
        ],
        letters: [
          ["P_1, P_2, P_3", "any polygons"],
          ["n", "a number of sides"],
          ["T", "the triangle with the sides 3, 4 and 5"],
        ],
      }),
    ],
    answer:
      "$R$ is an equivalence relation. The set of all elements related to $T$ is the set of all triangles.",
  },
  {
    n: 14,
    ask: x`Let $L$ be the set of all lines in $XY$ plane and $R$ be the relation in $L$ defined as $R = \{(L_1,L_2) : L_1 \text{ is parallel to } L_2\}$. Show that $R$ is an equivalence relation. Find the set of all lines related to the line $y = 2x+4$.`,
    topic: "Parallel lines",
    story: scenes.roads,
    ways: [
      solve(
        "Tests and slope",
        "Parallel lines have the same slope. For $y = mx+c$ the slope is $m$.",
        [
          [
            "Reflexive?",
            "Every line is parallel to itself. So $(L_1,L_1)\\in R$: **reflexive**.",
            4,
          ],
          [
            "Symmetric?",
            x`If $L_1\parallel L_2$, then $L_2\parallel L_1$: **symmetric**.`,
            -2,
          ],
          [
            "Transitive?",
            x`If $L_1\parallel L_2$ and $L_2\parallel L_3$, then $L_1\parallel L_3$: **transitive**. So $R$ is an equivalence relation.`,
            -5,
          ],
          [
            "Lines related to y = 2x + 4",
            x`The slope is $m = 2$. Every line with the slope 2 is parallel to it.
$$y = 2x+c,\quad c\in\mathbf R$$`,
            -4,
          ],
        ],
        detail(
          [
            [
              "y = mx+c",
              "Equation of a line. m is the slope, and c is the place where it cuts the y-axis.",
            ],
            [
              x`L_1\parallel L_2\ \Leftrightarrow\ m_1 = m_2`,
              "Lines are parallel if they have the same slope.",
            ],
            ...TESTS,
          ],
          [
            ["m", "slope: how far the line goes up for one step to the right"],
            ["c", "any real number"],
            ["L_1, L_2, L_3", "any lines of the plane"],
          ],
          [
            "The idea",
            "Think of straight roads. Two roads are parallel if they never meet and are equally steep. We do the three tests with roads.",
            -4,
          ],
          [
            "Test 1: reflexive?",
            "A line is equally steep as itself. We say: every line is parallel to itself. **Reflexive**.",
            4,
          ],
          [
            "Test 2: symmetric?",
            "If road 1 is parallel to road 2, then road 2 is parallel to road 1: **symmetric**.",
            -2,
          ],
          [
            "Test 3: transitive?",
            "If road 1 is as steep as road 2, and road 2 is as steep as road 3, then road 1 is as steep as road 3: **transitive**. So $R$ is an equivalence relation.",
            -5,
          ],
          [
            "Read the slope",
            x`Compare $y = 2x+4$ with $y = mx+c$.
$$m = 2,\quad c = 4$$
For one step to the right the line goes up 2 steps.`,
            -4,
          ],
          [
            "Which lines are parallel?",
            x`They need the same $m = 2$. The number $c$ may change: it only moves the line up or down. Move the slider and look.
$$y = 2x+c$$
So the set is: all lines $y = 2x+c$, where $c$ is any real number.`,
            6,
          ],
        ),
      ),
    ],
    answer: x`$R$ is an equivalence relation. The set of all related lines is $y = 2x+c,\ c\in\mathbf R$.`,
  },
  {
    n: 15,
    ask: x`Let $R$ be the relation in the set $\{1, 2, 3, 4\}$ given by $R = \{(1,2),(2,2),(1,1),\allowbreak(4,4),(1,3),(3,3),(3,2)\}$. Choose the correct answer.`,
    options: [
      "$R$ is reflexive and symmetric but not transitive.",
      "$R$ is reflexive and transitive but not symmetric.",
      "$R$ is symmetric and transitive but not reflexive.",
      "$R$ is an equivalence relation.",
    ],
    topic: "Read a list",
    story: arrows.seven,
    ways: [
      tests({
        idea: "Look for the pairs in the list.",
        start: [
          "The relation is a list. Put the pairs into two groups: loops and other arrows.",
          x`Loops: $(1,1),(2,2),(3,3),(4,4)$.
Other arrows: $(1,2),(1,3),(3,2)$.`,
        ],
        loop: [
          x`$(1,1),(2,2),(3,3),(4,4)\in R$: **reflexive**.`,
          x`The set has four elements. All four loops are in the list: **reflexive**. So option (C) is wrong.`,
        ],
        back: [
          x`$(1,2)\in R$, but $(2,1)\notin R$: **not symmetric**.`,
          x`$(1,2)$ is in the list. Look for $(2,1)$: it is not there. **Not symmetric**. So the options (A) and (D) are wrong.`,
        ],
        chain: [
          x`The only chain of different numbers is $1\to 3\to 2$, and $(1,2)\in R$: **transitive**.`,
          x`Which arrow begins where another one ends? $(1,3)$ ends at 3, and $(3,2)$ begins at 3. The chain is $1\to 3\to 2$. Its short way is $(1,2)$. It is in the list: **transitive**.`,
        ],
        end: [
          "",
          "$R$ is reflexive and transitive, but not symmetric. This is option (B).",
        ],
      }),
    ],
    answer: "(B) $R$ is reflexive and transitive but not symmetric.",
  },
  {
    n: 16,
    ask: x`Let $R$ be the relation in the set $\mathbf N$ given by $R = \{(a,b) : a = b-2,\ b > 6\}$. Choose the correct answer.`,
    options: [
      x`$(2,4)\in R$`,
      x`$(3,8)\in R$`,
      x`$(6,8)\in R$`,
      x`$(8,7)\in R$`,
    ],
    topic: "Two rules",
    story: scenes.gate,
    ways: [
      solve(
        "Check both rules",
        "A pair must obey **both** rules: $b > 6$ and $a = b-2$.",
        [
          [
            "Rule b > 6",
            x`In $(2,4)$ we have $b = 4$. This is not larger than 6. So (A) is out.`,
            1,
          ],
          [
            "Rule a = b − 2",
            x`$(3,8)$: $8-2 = 6\ne 3$, so (B) is out. $(8,7)$: $7-2 = 5\ne 8$, so (D) is out.`,
            2,
          ],
          [
            "The last one",
            x`$(6,8)$: $8 > 6$ is true, and $8-2 = 6$ is true. So $(6,8)\in R$.`,
            3,
          ],
        ],
        detail(
          [
            ["a = b-2", "The first number is 2 smaller than the second one."],
            ["b > 6", "The second number is larger than 6: 7, 8, 9 and so on."],
          ],
          [
            ["a", "first number of the pair"],
            ["b", "second number of the pair"],
          ],
          [
            "The idea",
            "Think of two gates. A pair may go through only if **both** gates open. Test the four options one after the other.",
            0,
          ],
          [
            "Option (A): (2, 4)",
            x`Here $b = 4$. Is $4 > 6$? No. The first gate stays closed.`,
            1,
          ],
          [
            "Option (B): (3, 8)",
            x`$b = 8$, and $8 > 6$ is true. Second rule:
$$8-2 = 6$$
But $a = 3$. The second gate stays closed.`,
            2,
          ],
          [
            "Option (C): (6, 8)",
            x`$b = 8$, and $8 > 6$ is true. Second rule:
$$8-2 = 6$$
And $a = 6$. Both gates open. The pair is in $R$.`,
            3,
          ],
          [
            "Option (D): (8, 7)",
            x`$b = 7$, and $7 > 6$ is true. Second rule:
$$7-2 = 5$$
But $a = 8$. The second gate stays closed. So (C) is the answer.`,
            4,
          ],
        ),
      ),
    ],
    answer: x`(C) $(6,8)\in R$`,
  },
];

export const questions11 = withModels(list, {
  "8": evenModel,
  "9 (i)": foursModel,
});
