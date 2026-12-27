import type { Pattern } from "../shared/exercises";

const x = String.raw;
const THREE = x`\begin{aligned}&(a,a)\in R\\ &(a,b)\to(b,a)\\ &(a,b),(b,c)\to(a,c)\end{aligned}`;

export const patterns11: Pattern[] = [
  {
    name: "Relation as a short list",
    spot: [
      "The pairs are written as a list",
      "Or the rule gives only a few pairs, like $y = x+5$ and $x < 4$",
    ],
    rule: THREE,
    example: x`$R = \{(1,2),(2,1)\}$ on $\{1,2,3\}$`,
    steps: [
      ["Write all pairs.", x`(1,2),\ \ (2,1)`],
      ["Look for all loops.", x`(1,1)\notin R`],
      ["Look for every way back.", x`(1,2)\to(2,1)\in R`],
      [
        "Look for the short way of every chain.",
        x`1\to 2\to 1:\ \ (1,1)\notin R`,
      ],
    ],
    answer: "Symmetric, but neither reflexive nor transitive",
    trap: "The chain may come **back**: $1\\to 2\\to 1$ needs $(1,1)$. And if there is no chain at all, the relation **is** transitive.",
    questions: [1, 3, 6, 10, 15],
  },
  {
    name: "Rule with ≤ : find a counterexample",
    spot: [
      "$a\\le b$, $a\\le b^2$ or $a\\le b^3$ on the real numbers",
      "“neither … nor …”",
    ],
    rule: x`\text{one example is enough for “no”}`,
    example: x`$a\le b^2$ on $\mathbf R$`,
    steps: [
      ["Try one half for the loop.", x`\frac12\le\frac14\ \text{ is false}`],
      [
        "Try 1 and a larger number.",
        x`1\le 4^2,\ \ \text{but}\ 4\le 1^2\ \text{is false}`,
      ],
      [
        "Try three numbers for the chain.",
        x`3\le 2^2,\ \ 2\le 1.5^2,\ \ \text{but}\ 3 > 1.5^2`,
      ],
    ],
    answer: "Neither reflexive, nor symmetric, nor transitive",
    trap: "Numbers between 0 and 1 get **smaller** when you square or cube them. Test them first.",
    questions: [2, 4, 5],
  },
  {
    name: "People: work, live, wife, father",
    spot: [
      "$x$ and $y$ are persons",
      "Words like “same place”, “taller than”, “father of”",
    ],
    rule: x`\text{same} \to \text{all three tests are passed}`,
    example: "$x$ is father of $y$",
    steps: [
      ["Is a person related to himself?", x`\text{own father: no}`],
      ["Turn the sentence around.", x`\text{the son is not the father: no}`],
      ["Take three persons.", x`\text{he is the grandfather: no}`],
    ],
    answer: "None of the three properties",
    trap: "“**is wife of**” is transitive, because there is no chain that could break the rule.",
    questions: [1],
  },
  {
    name: "Show an equivalence relation with “same”",
    spot: [
      "“Show that $R$ is an equivalence relation”",
      "“same number of pages”, “same number of sides”, “same distance”, “parallel”, “similar”",
    ],
    rule: x`f(a) = f(b)`,
    example: "Books with the same number of pages",
    steps: [
      ["Reflexive: a thing is the same as itself.", x`p(x) = p(x)`],
      [
        "Symmetric: turn the equation around.",
        x`p(x) = p(y)\ \Rightarrow\ p(y) = p(x)`,
      ],
      ["Transitive: join two equations.", x`p(x) = p(y) = p(z)`],
      [
        "For the class: collect everything with the same value.",
        x`\text{all books with 120 pages}`,
      ],
    ],
    answer: "Equivalence relation",
    trap: "In question 13 **all** triangles belong to the class, not only the right ones.",
    questions: [7, 11, 12, 13, 14],
  },
  {
    name: "Difference is even or a multiple of 4",
    spot: [
      "$|a-b|$ is even, or a multiple of 4",
      "“Find all elements related to 1”",
    ],
    rule: x`(a-b)+(b-c) = a-c`,
    example: x`$|a-b|$ is a multiple of 4 on $\{0,\dots,12\}$`,
    steps: [
      ["Reflexive.", x`|a-a| = 0 = 4\times 0`],
      ["Symmetric.", x`|a-b| = |b-a|`],
      ["Transitive: add the differences.", x`4k+4m = 4(k+m)`],
      ["Class of 1: add 4 again and again.", x`1,\ 5,\ 9`],
    ],
    answer: x`$[1] = \{1,5,9\}$`,
    trap: "Stay inside the set. 13 would be next, but it is not in $A$.",
    questions: [8, 9],
  },
  {
    name: "Is this pair in R?",
    spot: ["Options like $(2,4)\\in R$", "The rule has two conditions"],
    rule: x`\text{both rules must be true}`,
    example: x`$a = b-2$ and $b > 6$`,
    steps: [
      ["Check the simple rule first.", x`(2,4):\ 4 > 6\ \text{is false}`],
      ["Then the other rule.", x`(3,8):\ 8-2 = 6\ne 3`],
      ["Take the pair that obeys both.", x`(6,8):\ 8 > 6,\ \ 8-2 = 6`],
    ],
    answer: x`$(6,8)\in R$`,
    trap: "Do not mix up $a$ and $b$. $a$ is always the **first** number.",
    questions: [16],
  },
];

export const patterns12: Pattern[] = [
  {
    name: "Show one-one and onto by solving",
    spot: [
      "“Show that $f$ is one-one and onto”",
      "Lines like $3-4x$, fractions like $\\dfrac1x$ or $\\dfrac{x-2}{x-3}$",
    ],
    rule: x`\begin{aligned}&f(x_1) = f(x_2)\Rightarrow x_1 = x_2\\ &y = f(x)\Rightarrow x = \dots\end{aligned}`,
    example: "$f(x) = 3-4x$ on $\\mathbf R$",
    steps: [
      ["Set two values equal.", x`3-4x_1 = 3-4x_2`],
      ["Solve. You must get equal numbers.", x`x_1 = x_2`],
      ["Write y and solve for x.", x`x = \frac{3-y}{4}`],
      [
        "Is x always in the domain?",
        x`\frac{3-y}{4}\in\mathbf R\ \text{ for every } y`,
      ],
    ],
    answer: "One-one and onto: bijective",
    trap: "For a fraction check two things: the number below is not 0, and $x$ is in the domain.",
    questions: [1, 7, 10, 12],
  },
  {
    name: "Even powers and modulus: two numbers, one value",
    spot: ["$x^2$, $x^4$, $1+x^2$, $|x|$ on $\\mathbf Z$ or $\\mathbf R$"],
    rule: x`f(-x) = f(x)`,
    example: "$f(x) = x^4$ on $\\mathbf R$",
    steps: [
      [
        "Take a number and its negative.",
        x`(-1)\times(-1)\times(-1)\times(-1) = 1`,
      ],
      ["Same value: not one-one.", x`f(-1) = f(1) = 1`],
      [
        "Find a value that is never reached.",
        x`x^4 = -1\ \text{ has no solution}`,
      ],
    ],
    answer: "Neither one-one nor onto",
    trap: "On $\\mathbf N$ there are no negative numbers. There $x^2$ **is** one-one.",
    questions: [2, 4, 7, 11],
  },
  {
    name: "Check the sets N, Z and R",
    spot: [
      "The same rule with different sets",
      "$f : \\mathbf N\\to\\mathbf N$, $f : \\mathbf Z\\to\\mathbf Z$",
    ],
    rule: x`\text{look for an empty house}`,
    example: "$f(x) = x^3$ on $\\mathbf N$",
    steps: [
      ["Write the first values.", x`1^3 = 1,\ \ 2^3 = 8,\ \ 3^3 = 27`],
      ["Are two values equal?", x`\text{no: one-one}`],
      ["Is a number left out?", x`2\ \text{is not a cube: not onto}`],
    ],
    answer: "One-one, but not onto",
    trap: "On $\\mathbf R$ the function $x^3$ is onto, because $\\sqrt[3]{2}$ is a real number. On $\\mathbf N$ and $\\mathbf Z$ it is not.",
    questions: [1, 2],
  },
  {
    name: "Functions with steps",
    spot: [
      "Greatest integer function, signum function",
      "The function has only some special values",
    ],
    rule: x`\text{many } x \to \text{one value}`,
    example: "$f(x) = [x]$",
    steps: [
      ["Take two numbers on one step.", x`[1.2] = 1,\ \ [1.9] = 1`],
      ["Not one-one.", x`1.2\ne 1.9`],
      ["Take a height without a step.", x`[x] = 1.5\ \text{ has no solution}`],
    ],
    answer: "Neither one-one nor onto",
    trap: "$[-0.5]$ is $-1$, not 0. Always go **down**.",
    questions: [3, 5],
  },
  {
    name: "Small sets and special rules",
    spot: [
      "A list of pairs, a swap $(a,b)\\to(b,a)$, or different rules for odd and even $n$",
    ],
    rule: x`\text{write down where everybody goes}`,
    example: x`$f(n) = \dfrac{n+1}{2}$ (odd), $\dfrac n2$ (even)`,
    steps: [
      [
        "Calculate the first values.",
        x`f(1) = \frac{1+1}{2} = 1,\ \ f(2) = \frac22 = 1`,
      ],
      ["Two children in one house: not one-one.", x`f(1) = f(2)`],
      ["Who goes to house y?", x`f(2y) = y`],
    ],
    answer: "Onto, but not one-one: not bijective",
    trap: "**Bijective** needs both. One failed test is enough for “no”.",
    questions: [6, 8, 9],
  },
];

export const patternsMisc1: Pattern[] = [
  {
    name: "One-one and onto with a modulus",
    spot: ["$|x|$ inside the function", "“is one one and onto function”"],
    rule: x`\text{case } x\ge 0,\quad \text{case } x < 0`,
    example: x`$f(x) = \dfrac{x}{1+|x|}$`,
    steps: [
      [
        "Equal values have equal signs. So take two cases.",
        x`x\ge 0:\ f(x) = \frac{x}{1+x}`,
      ],
      ["Multiply crosswise in each case.", x`x_1+x_1x_2 = x_2+x_1x_2`],
      [
        "Solve y = f(x) for x in each case.",
        x`x = \frac{y}{1-y}\ \text{ or }\ x = \frac{y}{1+y}`,
      ],
    ],
    answer: "One-one and onto",
    trap: "Say **why** $x_1$ and $x_2$ have the same sign. Otherwise one case is missing.",
    questions: [1],
  },
  {
    name: "Show injective",
    spot: ["“Show that $f$ is injective”", "Only one-one is asked"],
    rule: x`f(x_1) = f(x_2)\ \Rightarrow\ x_1 = x_2`,
    example: "$f(x) = x^3$",
    steps: [
      ["Set two values equal.", x`x_1^3 = x_2^3`],
      ["Take the cube root.", x`x_1 = x_2`],
    ],
    answer: "Injective",
    trap: "This does not work with $x^2$: a **square** root has two answers.",
    questions: [2],
  },
  {
    name: "Is it an equivalence relation?",
    spot: ["$A\\subset B$ for sets", "“Justify your answer”"],
    rule: x`\text{test all three, one “no” is enough}`,
    example: x`$ARB$ if $A\subset B$`,
    steps: [
      ["Reflexive.", x`A\subset A`],
      [
        "Symmetric: find an example against it.",
        x`\{1\}\subset\{1,2\},\ \ \{1,2\}\not\subset\{1\}`,
      ],
      ["Transitive.", x`A\subset B\subset C\ \Rightarrow\ A\subset C`],
    ],
    answer: "No, it is not symmetric",
    trap: "Write the example with numbers. Only “not symmetric” gives no full marks.",
    questions: [3],
  },
  {
    name: "Count functions or relations",
    spot: [
      "“Find the number of all onto functions”",
      "“number of equivalence relations containing $(1,2)$”",
    ],
    rule: x`n! \quad\text{or}\quad \text{count the groups}`,
    example: x`Equivalence relations on $\{1,2,3\}$ with $(1,2)$`,
    steps: [
      ["Write what is forced.", x`1 \text{ and } 2 \text{ in one group}`],
      ["Look at what is free.", x`3 \text{ is alone, or with them}`],
      ["Count.", x`1+1 = 2`],
    ],
    answer: "2",
    trap: "With $(2,3)$ also $(3,2)$ must come. Pairs often come **together**.",
    questions: [4, 6, 7],
  },
  {
    name: "Are two functions equal?",
    spot: ["“Are $f$ and $g$ equal?”", "The domain has only a few numbers"],
    rule: x`f(a) = g(a)\ \text{ for all } a`,
    example: x`$f(x) = x^2-x$, $g(x) = 2\left|x-\dfrac12\right|-1$`,
    steps: [
      ["Calculate f for every number.", x`f:\ 2,\ 0,\ 0,\ 2`],
      ["Calculate g for every number.", x`g:\ 2,\ 0,\ 0,\ 2`],
      ["Compare.", x`f(a) = g(a)`],
    ],
    answer: "Yes, they are equal",
    trap: "Inside the modulus make the result positive **first**. Then multiply and subtract.",
    questions: [5],
  },
];
