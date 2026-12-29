import type { Pattern } from "../shared/exercises";

const x = String.raw;

export const patterns131: Pattern[] = [
  {
    name: "Put numbers into the formula",
    spot: [x`$P(E\cap F)$ and $P(F)$ are given`],
    rule: x`P(E\mid F) = \frac{P(E\cap F)}{P(F)}`,
    example: x`$P(E) = 0.6$, $P(F) = 0.3$, $P(E\cap F) = 0.2$. Find $P(E\mid F)$`,
    steps: [
      ["Which event is given? It stands below.", "P(F) = 0.3"],
      ["The common part stands above.", x`P(E\cap F) = 0.2`],
      ["Divide.", x`\frac{0.2}{0.3} = \frac23`],
    ],
    answer: x`$\frac23$`,
    trap: x`$P(E\mid F)$ and $P(F\mid E)$ are different: here $\frac23$ and $\frac13$.`,
    questions: [1, 2],
  },
  {
    name: "First find the common part",
    spot: [x`$P(A\cup B)$ is given or asked`, x`$P(B\mid A)$ is given`],
    rule: x`P(A\cap B) = P(A)+P(B)-P(A\cup B)`,
    example: x`$P(A) = \frac{6}{11}$, $P(B) = \frac{5}{11}$, $P(A\cup B) = \frac{7}{11}$. Find $P(A\mid B)$`,
    steps: [
      ["Add both events.", x`\frac{6}{11}+\frac{5}{11} = \frac{11}{11}`],
      ["Subtract “or”.", x`\frac{11}{11}-\frac{7}{11} = \frac{4}{11}`],
      ["Divide by the given event.", x`\frac{4}{11}\div\frac{5}{11} = \frac45`],
    ],
    answer: x`$\frac45$`,
    trap: x`If $P(B\mid A)$ is given, the common part is $P(A)\cdot P(B\mid A)$, not $P(B)\cdot P(B\mid A)$.`,
    questions: [3, 4, 5],
  },
  {
    name: "List the results and count",
    spot: ["Coins, dice, children, photo", "All results are equally likely"],
    rule: x`P(E\mid F) = \frac{n(E\cap F)}{n(F)}`,
    example:
      "Two dice show different numbers. Find the probability of the sum $4$",
    steps: [
      ["Count F: take away the 6 doubles.", "36-6 = 30"],
      ["Count E inside of F.", x`(1,3),\ (3,1)`],
      ["Divide.", x`\frac{2}{30} = \frac{1}{15}`],
    ],
    answer: x`$\frac{1}{15}$`,
    trap: "Count only inside of $F$. The result $(2, 2)$ has the sum $4$, but it is a double.",
    questions: [6, 7, 8, 9, 10, 11, 12, 14],
  },
  {
    name: "Table with groups",
    spot: ["“$300$ easy, $200$ difficult …”"],
    rule: x`P(E\mid F) = \frac{\text{number in both groups}}{\text{number in group }F}`,
    example:
      "$500$ easy and $400$ difficult multiple choice questions. Find P(easy, if it is multiple choice)",
    steps: [
      ["All multiple choice questions.", "500+400 = 900"],
      ["Easy ones of them.", "500"],
      ["Divide.", x`\frac{500}{900} = \frac59`],
    ],
    answer: x`$\frac59$`,
    trap: "Do not divide by all $1400$ questions. We already know the type.",
    questions: [13],
  },
  {
    name: "Results with different chances",
    spot: ["“if … throw again, if not, toss a coin”"],
    rule: x`P(E\mid F) = \frac{P(E\cap F)}{P(F)}`,
    example:
      "A multiple of $3$: throw again. Other numbers: toss a coin. Tail, given at least one $3$?",
    steps: [
      ["Results with a 3 come from two throws.", x`(3,1),\ldots,(3,6),\ (6,3)`],
      ["Is there a coin in one of them? No.", x`E\cap F = \varnothing`],
      ["The common part is 0.", "P(E\\mid F) = 0"],
    ],
    answer: "$0$",
    trap: x`$(3, 1)$ has the chance $\frac{1}{36}$, but $(1, H)$ has $\frac{1}{12}$. So use probabilities here, do not count.`,
    questions: [15],
  },
  {
    name: "Special cases in options",
    spot: ["$P(B) = 0$", x`$P(A\mid B) = P(B\mid A)$`],
    rule: x`P(A\mid B)\ \text{needs}\ P(B)\ne 0`,
    example: x`$P(A\mid B) = P(B\mid A)$. What follows?`,
    steps: [
      [
        "Write both fractions.",
        x`\frac{P(A\cap B)}{P(B)} = \frac{P(A\cap B)}{P(A)}`,
      ],
      ["The top is the same, so the bottom is the same.", "P(A) = P(B)"],
    ],
    answer: "$P(A) = P(B)$",
    trap: "Dividing by $0$ is not possible: then the answer is **not defined**.",
    questions: [16, 17],
  },
];

export const patterns132: Pattern[] = [
  {
    name: "Independent: just multiply",
    spot: ["“$A$ and $B$ are independent”", "Two dice"],
    rule: x`P(A\cap B) = P(A)\cdot P(B)`,
    example: "$P(A) = 0.3$, $P(B) = 0.6$, independent",
    steps: [
      ["A and B: multiply.", x`0.3\cdot 0.6 = 0.18`],
      ["A or B: add, then subtract the common part.", "0.3+0.6-0.18 = 0.72"],
      ["Neither: the rest.", "1-0.72 = 0.28"],
    ],
    answer: "$0.18$, $0.72$ and $0.28$",
    trap: x`For independent events $P(A\mid B)$ is just $P(A)$. You do not need to divide.`,
    questions: [1, 8, 11, 17],
  },
  {
    name: "Are they independent?",
    spot: ["“Check whether”, “State whether”, “Are … independent?”"],
    rule: x`P(A)\cdot P(B)\overset{?}{=}P(A\cap B)`,
    example: "Die with $1, 2, 3$ in red. $A$: even, $B$: red",
    steps: [
      ["Product of both.", x`\frac12\cdot\frac12 = \frac14`],
      ["Common results: only the 2.", x`P(A\cap B) = \frac16`],
      ["Compare.", x`\frac14\ne\frac16`],
    ],
    answer: "Not independent",
    trap: "Do not decide with a feeling. Always calculate both numbers.",
    questions: [4, 5, 6, 10, 15, 18],
  },
  {
    name: "Take one after the other",
    spot: ["“without replacement”, “with replacement”"],
    rule: x`P(E\cap F) = P(E)\cdot P(F\mid E)`,
    example: "Two black cards from $52$, without replacement",
    steps: [
      ["First card.", x`\frac{26}{52} = \frac12`],
      ["One black card is missing.", x`\frac{25}{51}`],
      ["Multiply.", x`\frac12\cdot\frac{25}{51} = \frac{25}{102}`],
    ],
    answer: x`$\frac{25}{102}$`,
    trap: "**With** replacement the fraction stays the same. “One black and one red” has **two** ways: add both.",
    questions: [2, 3, 13],
  },
  {
    name: "Find the missing p",
    spot: [x`$P(A\cup B)$ is given, $P(B) = p$`],
    rule: x`P(A\cup B) = P(A)+p-P(A)\cdot p`,
    example: x`$P(A) = \frac12$, $P(A\cup B) = \frac35$, independent`,
    steps: [
      ["Put in the numbers.", x`\frac35 = \frac12+p-\frac12p`],
      ["Simplify.", x`\frac{1}{10} = \frac12p`],
      ["Solve.", x`p = \frac15`],
    ],
    answer: x`$p = \frac15$`,
    trap: x`Mutually exclusive is different: the common part is $0$. Then $p = \frac35-\frac12 = \frac{1}{10}$.`,
    questions: [7],
  },
  {
    name: "Not A and not B",
    spot: ["“not $A$ and not $B$”, “neither”", "“not $A$ or not $B$”"],
    rule: x`P(A'\cap B') = 1-P(A\cup B)`,
    example: x`$P(A) = \frac14$, $P(B) = \frac12$, $P(A\cap B) = \frac18$`,
    steps: [
      ["First “or”.", x`\frac14+\frac12-\frac18 = \frac58`],
      ["Then the rest.", x`1-\frac58 = \frac38`],
    ],
    answer: x`$\frac38$`,
    trap: x`“Not $A$ **or** not $B$” is the opposite of “$A$ **and** $B$”: $1-P(A\cap B)$.`,
    questions: [9, 10],
  },
  {
    name: "At least once",
    spot: ["“at least once”, “the problem is solved”"],
    rule: x`P(\text{at least one}) = 1-P(\text{none})`,
    example: x`$A$ solves it with $\frac12$, $B$ with $\frac13$. Is it solved?`,
    steps: [
      ["A does not, B does not.", x`\frac12,\quad\frac23`],
      ["Nobody solves it.", x`\frac12\cdot\frac23 = \frac13`],
      ["Opposite.", x`1-\frac13 = \frac23`],
    ],
    answer: x`$\frac23$`,
    trap: x`“Exactly one” is different: $\frac12\cdot\frac23+\frac12\cdot\frac13 = \frac12$.`,
    questions: [12, 14],
  },
  {
    name: "Two newspapers",
    spot: [x`“$60\%$ read …, $20\%$ read both”`],
    rule: x`P(E\mid H) = \frac{P(E\cap H)}{P(H)}`,
    example: x`Hindi $60\%$, English $40\%$, both $20\%$`,
    steps: [
      ["At least one newspaper.", x`60\%+40\%-20\% = 80\%`],
      ["No newspaper.", x`100\%-80\% = 20\%`],
      ["English, given Hindi.", x`\frac{20}{60} = \frac13`],
    ],
    answer: x`$\frac15$ read none, $\frac13$ of the Hindi readers read English`,
    trap: x`“If she reads Hindi” means: divide by $60\%$, not by $100\%$.`,
    questions: [16],
  },
];

export const patterns133: Pattern[] = [
  {
    name: "Add all ways",
    spot: ["“probability that the second ball is red”"],
    rule: x`P(A) = P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)`,
    example: "$5$ red, $5$ black. After the first ball $2$ more of its colour",
    steps: [
      ["First red.", x`\frac12\cdot\frac{7}{12} = \frac{7}{24}`],
      ["First black.", x`\frac12\cdot\frac{5}{12} = \frac{5}{24}`],
      ["Add.", x`\frac{7}{24}+\frac{5}{24} = \frac12`],
    ],
    answer: x`$\frac12$`,
    trap: "There is no “given” here. So do not divide.",
    questions: [1],
  },
  {
    name: "Two ways: which one was it?",
    spot: ["“is found to be …”, “What is the probability that it was from …?”"],
    rule: x`\frac{\text{asked way}}{\text{asked way}+\text{other way}}`,
    example: x`$60\%$ hostel, $40\%$ day scholars. A grade: $30\%$ and $20\%$`,
    steps: [
      ["Hostel and A grade.", x`0.6\cdot 0.3 = 0.18`],
      ["Day scholar and A grade.", x`0.4\cdot 0.2 = 0.08`],
      ["Asked way by both ways.", x`\frac{0.18}{0.26} = \frac{9}{13}`],
    ],
    answer: x`$\frac{9}{13}$`,
    trap: "Do not forget the first step: the groups do not have the same size.",
    questions: [2, 3, 8, 9, 10],
  },
  {
    name: "Test, truth or guess",
    spot: ["Blood test", "“speaks truth”", "“knows the answer or guesses”"],
    rule: x`\frac{\text{true and seen}}{\text{true and seen}+\text{false and seen}}`,
    example: x`A speaks truth with $\frac45$ and reports “head”`,
    steps: [
      ["Head, and A tells the truth.", x`\frac12\cdot\frac45 = \frac25`],
      ["Tail, and A lies.", x`\frac12\cdot\frac15 = \frac{1}{10}`],
      ["Divide.", x`\frac25\div\frac12 = \frac45`],
    ],
    answer: x`$\frac45$`,
    trap: "A positive test does not mean “surely ill”. Healthy people with a false result count, too.",
    questions: [4, 5, 13],
  },
  {
    name: "Three ways",
    spot: ["Three coins, three operators, three kinds of drivers"],
    rule: x`\frac{P(E_1)P(A\mid E_1)}{\text{sum of three products}}`,
    example: x`Coins with head: $1$, $\frac34$ and $\frac12$. Head appears`,
    steps: [
      [
        "Three products.",
        x`\frac13,\quad\frac13\cdot\frac34 = \frac14,\quad\frac13\cdot\frac12 = \frac16`,
      ],
      ["Add.", x`\frac13+\frac14+\frac16 = \frac34`],
      ["Divide.", x`\frac13\div\frac34 = \frac49`],
    ],
    answer: x`$\frac49$`,
    trap: x`Numbers of people are not probabilities. First divide: $\frac{2000}{12000} = \frac16$.`,
    questions: [6, 7, 11],
  },
  {
    name: "The lost card",
    spot: ["“a card is lost”, then two cards are drawn"],
    rule: x`\text{diamond lost: }12\text{ of }51,\quad\text{other lost: }13\text{ of }51`,
    example: "Both drawn cards are diamonds. Was the lost card a diamond?",
    steps: [
      ["Diamond is lost.", x`\frac14\cdot\frac{12\cdot 11}{51\cdot 50}`],
      ["Other card is lost.", x`\frac34\cdot\frac{13\cdot 12}{51\cdot 50}`],
      [
        "Divide. 51, 50 and 12 cancel.",
        x`\frac{11}{11+3\cdot 13} = \frac{11}{50}`,
      ],
    ],
    answer: x`$\frac{11}{50}$`,
    trap: "Do not calculate large numbers. Everything that is in both ways cancels.",
    questions: [12],
  },
  {
    name: "One event inside of the other",
    spot: [x`$A\subset B$`],
    rule: x`A\cap B = A`,
    example: x`$A\subset B$. Compare $P(A\mid B)$ and $P(A)$`,
    steps: [
      ["The common part is A.", x`P(A\mid B) = \frac{P(A)}{P(B)}`],
      ["P(B) is at most 1.", x`\frac{P(A)}{P(B)}\ge P(A)`],
    ],
    answer: x`$P(A\mid B)\ge P(A)$`,
    trap: "Dividing by a number below $1$ makes the result **larger**.",
    questions: [14],
  },
];

export const patternsMisc13: Pattern[] = [
  {
    name: "Think with sets",
    spot: [x`$A\subset B$, $A\cap B = \varnothing$, $P(B\mid A) = 1$`],
    rule: x`P(B\mid A) = \frac{P(A\cap B)}{P(A)}`,
    example: x`$P(B\mid A) = 1$. What do we know?`,
    steps: [
      ["Multiply by P(A).", x`P(A\cap B) = P(A)`],
      ["Everything of A is also in B.", x`A\subset B`],
    ],
    answer: x`$A\subset B$`,
    trap: x`“$A$ inside of $B$” gives $P(B\mid A) = 1$. “No common part” gives $P(B\mid A) = 0$.`,
    questions: [1, 11, 12, 13],
  },
  {
    name: "Write down all cases",
    spot: ["Two children, leap year, determinant with $0$ and $1$"],
    rule: x`\frac{\text{good cases}}{\text{all possible cases}}`,
    example: "$53$ Tuesdays in a leap year",
    steps: [
      ["Days after 52 weeks.", x`366-52\cdot 7 = 2`],
      ["Pairs of neighbour days.", "7"],
      ["Pairs with a Tuesday.", x`\text{Mon-Tue},\ \text{Tue-Wed}`],
    ],
    answer: x`$\frac27$`,
    trap: "Look only at the cases that are still possible. “At least one boy” leaves $3$ of $4$ families.",
    questions: [2, 5, 8],
  },
  {
    name: "Bayes: which way was it?",
    spot: ["“is found to be red”, “has grey hair”, “suffers a heart attack”"],
    rule: x`\frac{\text{asked way}}{\text{all ways that end with }A}`,
    example:
      "Bag I ($3$ red, $4$ black) gives one ball to bag II ($4$ red, $5$ black). Then a red ball comes. Was the moved ball black?",
    steps: [
      ["Red moved, then red.", x`\frac37\cdot\frac{5}{10} = \frac{15}{70}`],
      ["Black moved, then red.", x`\frac47\cdot\frac{4}{10} = \frac{16}{70}`],
      ["Divide.", x`\frac{16}{15+16} = \frac{16}{31}`],
    ],
    answer: x`$\frac{16}{31}$`,
    trap: x`“Reduces the risk by $30\%$” means: $70\%$ of the old risk stays, $0.7\cdot 0.4 = 0.28$.`,
    questions: [3, 6, 7, 10],
  },
  {
    name: "Exactly r of n",
    spot: ["“at most $6$ of $10$ people”"],
    rule: x`P(r) = {}^{n}C_r\,p^r(1-p)^{n-r}`,
    example: x`$90\%$ are right-handed. At most $6$ of $10$ people?`,
    steps: [
      ["One number r.", x`{}^{10}C_r\,(0.9)^r(0.1)^{10-r}`],
      ["The opposite has only 4 cases.", x`r = 7,\ 8,\ 9,\ 10`],
      [
        "1 minus the opposite.",
        x`1-\sum_{r=7}^{10}{}^{10}C_r(0.9)^r(0.1)^{10-r}`,
      ],
    ],
    answer: "About $0.0128$",
    trap: "“At most $6$” contains $0$ to $6$. Going over the opposite is shorter.",
    questions: [4],
  },
  {
    name: "Both fail, or one alone",
    spot: ["“fails alone”"],
    rule: x`P(B) = P(B\text{ alone})+P(A\text{ and }B)`,
    example:
      "$P(A) = 0.2$, $P(B\\text{ alone}) = 0.15$, $P(A\\text{ and }B) = 0.15$",
    steps: [
      ["All failures of B.", "0.15+0.15 = 0.30"],
      ["A, given B has failed.", x`\frac{0.15}{0.30} = 0.5`],
      ["A alone.", "0.2-0.15 = 0.05"],
    ],
    answer: "$0.5$ and $0.05$",
    trap: "“Fails” contains both cases: alone, and together with the other one.",
    questions: [9],
  },
];
