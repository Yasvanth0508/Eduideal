import { pairsWhere } from "../../lib/relation";
import type { Exercise, Item, Part, Picture } from "../../lib/types";
import { items, on, upTo } from "./tools";

const x = String.raw;

const triple = on(upTo(14), (a, b) => b === 3 * a, {
  caption: "arrow x → y when y = 3x",
});
const five = on([1, 2, 3, 6, 7, 8], (a, b) => b === a + 5 && a < 4, {
  caption: "arrow x → y when y = x + 5, x < 4",
});
const divides = on(upTo(6), (a, b) => b % a === 0, {
  caption: "arrow x → y when x divides y",
});
const whole = on([-2, -1, 0, 1, 2], () => true, {
  caption: "a few integers; the pattern never changes",
});

const people = (names: string[], tones: number[]): Item[] =>
  names.map((label, i) => ({ label, glyph: { is: "person", tone: tones[i] } }));
const samePlace = (
  names: string[],
  tones: number[],
  caption: string,
): Picture => ({
  kind: "relation",
  items: people(names, tones),
  pairs: pairsWhere(names.length, (i, j) => tones[i] === tones[j]),
  caption,
});
const heights: Item[] = [
  {
    label: "Asha, 166 cm",
    at: [0.1, 0.34],
    glyph: { is: "person", tall: 1.5, tone: 0 },
  },
  {
    label: "Bina, 159 cm",
    at: [0.5, 0.78],
    glyph: { is: "person", tall: 1.2, tone: 1 },
  },
  {
    label: "Chitra, 152 cm",
    at: [0.9, 0.34],
    glyph: { is: "person", tall: 0.9, tone: 2 },
  },
];
const couples: Item[] = [
  { label: "Meena", at: [0.2, 0.25], glyph: { is: "person", tone: 4 } },
  { label: "Ravi", at: [0.8, 0.25], glyph: { is: "person", tone: 0 } },
  { label: "Sita", at: [0.2, 0.8], glyph: { is: "person", tone: 4 } },
  { label: "Arun", at: [0.8, 0.8], glyph: { is: "person", tone: 0 } },
];
const fathers: Item[] = [
  {
    label: "Grandfather",
    at: [0.12, 0.34],
    glyph: { is: "person", tall: 1.3, tone: 5 },
  },
  {
    label: "Father",
    at: [0.5, 0.78],
    glyph: { is: "person", tall: 1.4, tone: 0 },
  },
  {
    label: "Son",
    at: [0.88, 0.34],
    glyph: { is: "person", tall: 0.8, tone: 2 },
  },
];

const q1: Part[] = [
  {
    id: "(i)",
    ask: x`$A = \{1, 2, 3, \dots, 14\}$ and $R = \{(x, y) : 3x - y = 0\}$`,
    picture: triple.picture,
    truth: { r: false, s: false, t: false },
    steps: [
      {
        title: "List the pairs",
        say: x`$3x - y = 0$ means $y = 3x$. Put $x = 1, 2, 3, 4$. For $x = 5$ we get 15, which is ==outside A==. So stop.`,
        math: [x`R = \{(1,3),\ (2,6),\ (3,9),\ (4,12)\}`],
      },
      {
        title: "Reflexive?",
        say: x`Every element needs a loop. But $(1, 1)$ is not in R, because $1 \ne 3 \times 1$. One missing loop is enough.`,
        show: { miss: triple.at([1, 1]), note: "1 has no loop" },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: x`$(1, 3)$ is in R. The way back $(3, 1)$ is not, because $1 \ne 3 \times 3$.`,
        show: {
          mark: triple.at([1, 3]),
          miss: triple.at([3, 1]),
          note: "no way back from 3 to 1",
        },
        settles: ["s"],
      },
      {
        title: "Transitive?",
        say: x`Find a chain: $1 \to 3$ and $3 \to 9$. The short cut $(1, 9)$ is missing, because $9 \ne 3 \times 1$.`,
        show: {
          mark: triple.at([1, 3], [3, 9]),
          miss: triple.at([1, 9]),
          note: "no short cut from 1 to 9",
        },
        settles: ["t"],
      },
    ],
    answer: "Not reflexive, not symmetric, not transitive.",
    exam: [
      x`$R = \{(1,3), (2,6), (3,9), (4,12)\}$`,
      x`$(1,1) \notin R$. So R is **not reflexive**.`,
      x`$(1,3) \in R$ but $(3,1) \notin R$. So R is **not symmetric**.`,
      x`$(1,3) \in R$ and $(3,9) \in R$ but $(1,9) \notin R$. So R is **not transitive**.`,
    ],
  },
  {
    id: "(ii)",
    ask: x`On $\mathbf{N}$: $R = \{(x, y) : y = x + 5 \text{ and } x < 4\}$`,
    picture: five.picture,
    truth: { r: false, s: false, t: true },
    steps: [
      {
        title: "List the pairs",
        say: x`$x$ can only be 1, 2 or 3.`,
        math: [x`R = \{(1,6),\ (2,7),\ (3,8)\}`],
      },
      {
        title: "Reflexive?",
        say: x`$(1, 1)$ is not in R, because $1 \ne 1 + 5$.`,
        show: { miss: five.at([1, 1]), note: "1 has no loop" },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: x`$(1, 6)$ is in R, but $(6, 1)$ is not.`,
        show: {
          mark: five.at([1, 6]),
          miss: five.at([6, 1]),
          note: "no way back",
        },
        settles: ["s"],
      },
      {
        title: "Transitive?",
        say: x`Look for a chain $a \to b \to c$. Every arrow ends at 6, 7 or 8, and ==no arrow starts there==. There is no chain at all, so nothing can break the rule. R **is** transitive.`,
        show: { good: five.pairs, note: "arrows end here, none goes on" },
        settles: ["t"],
      },
    ],
    answer: "Not reflexive, not symmetric, but transitive.",
    exam: [
      x`$R = \{(1,6), (2,7), (3,8)\}$`,
      x`$(1,1) \notin R$. So R is **not reflexive**.`,
      x`$(1,6) \in R$ but $(6,1) \notin R$. So R is **not symmetric**.`,
      x`There are no pairs $(a,b)$ and $(b,c)$ in R together. So the condition is never broken and R is **transitive**.`,
    ],
  },
  {
    id: "(iii)",
    ask: x`$A = \{1, 2, 3, 4, 5, 6\}$ and $R = \{(x, y) : y \text{ is divisible by } x\}$`,
    picture: divides.picture,
    truth: { r: true, s: false, t: true },
    steps: [
      {
        title: "Read the arrow",
        say: x`$x \to y$ means: $x$ divides $y$. From 2 we can go to 2, 4 and 6.`,
        show: {
          mark: divides.at([2, 2], [2, 4], [2, 6]),
          note: "2 divides 2, 4 and 6",
        },
      },
      {
        title: "Reflexive?",
        say: x`Every number divides itself. All six loops are there.`,
        show: { good: divides.loops, note: "all loops are there" },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: x`2 divides 4, but 4 does not divide 2.`,
        show: {
          mark: divides.at([2, 4]),
          miss: divides.at([4, 2]),
          note: "no way back from 4 to 2",
        },
        settles: ["s"],
      },
      {
        title: "Transitive?",
        say: x`If $y = mx$ and $z = ny$, then $z = (mn)x$. So $x$ divides $z$. Example: $1 \to 2 \to 6$ and $1 \to 6$.`,
        math: [x`y = mx,\quad z = ny \ \Rightarrow\ z = (mn)\,x`],
        show: {
          mark: divides.at([1, 2], [2, 6]),
          good: divides.at([1, 6]),
          note: "the short cut is there",
        },
        settles: ["t"],
      },
    ],
    answer: "Reflexive and transitive, but not symmetric.",
    exam: [
      x`Every $x \in A$ is divisible by itself, so $(x,x) \in R$. R is **reflexive**.`,
      x`$(2,4) \in R$ but $(4,2) \notin R$. So R is **not symmetric**.`,
      x`Let $(x,y) \in R$ and $(y,z) \in R$. Then $y = mx$ and $z = ny$ for some integers $m, n$.`,
      x`So $z = (mn)x$ and $(x,z) \in R$. R is **transitive**.`,
    ],
  },
  {
    id: "(iv)",
    ask: x`On $\mathbf{Z}$: $R = \{(x, y) : x - y \text{ is an integer}\}$`,
    picture: whole.picture,
    truth: { r: true, s: true, t: true },
    steps: [
      {
        title: "What does the rule forbid?",
        say: x`The difference of two integers is ==always== an integer. The rule forbids nothing. Every pair is in R: it is the **universal** relation.`,
        show: { note: "every arrow is there" },
      },
      {
        title: "Reflexive?",
        say: x`$x - x = 0$ is an integer.`,
        show: { good: whole.loops, note: "all loops are there" },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: x`If $x - y$ is an integer, then $y - x = -(x - y)$ is one too.`,
        show: { good: whole.at([-1, 2], [2, -1]), note: "there and back" },
        settles: ["s"],
      },
      {
        title: "Transitive?",
        say: x`Add the two differences. The middle letter goes away.`,
        math: [x`x - z = (x - y) + (y - z)`],
        show: {
          mark: whole.at([-2, 0], [0, 1]),
          good: whole.at([-2, 1]),
          note: "the short cut is there",
        },
        settles: ["t"],
      },
    ],
    answer: "Reflexive, symmetric and transitive.",
    exam: [
      x`$x - x = 0$ is an integer. So R is **reflexive**.`,
      x`If $x - y$ is an integer, then $y - x = -(x-y)$ is an integer. So R is **symmetric**.`,
      x`If $x - y$ and $y - z$ are integers, then $x - z = (x-y) + (y-z)$ is an integer. So R is **transitive**.`,
    ],
  },
  {
    id: "(v)(a)",
    ask: x`People in a town: $R = \{(x, y) : x \text{ and } y \text{ work at the same place}\}$`,
    picture: samePlace(
      ["Anu", "Bala", "Devi", "Esha", "Farid"],
      [0, 0, 1, 1, 1],
      "same colour: same workplace",
    ),
    truth: { r: true, s: true, t: true },
    steps: [
      {
        title: "Look for the word “same”",
        say: x`“Same place” is a ==same-something== relation. Such a relation is always reflexive, symmetric and transitive.`,
      },
      {
        title: "Reflexive?",
        say: "Anu works at the same place as Anu. True for everybody.",
        show: {
          good: [
            [0, 0],
            [1, 1],
            [2, 2],
            [3, 3],
            [4, 4],
          ],
          note: "everybody has a loop",
        },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: "If Anu works where Bala works, then Bala works where Anu works.",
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
        say: "Devi and Esha work together. Esha and Farid work together. So Devi and Farid work together.",
        show: {
          mark: [
            [2, 3],
            [3, 4],
          ],
          good: [[2, 4]],
          note: "the short cut is there",
        },
        settles: ["t"],
      },
      {
        title: "See the rooms",
        say: "The relation sorts the people into workplaces. Arrows stay inside a room.",
        show: { rooms: true, note: "one room for each workplace" },
      },
    ],
    answer: "Reflexive, symmetric and transitive.",
    exam: [
      "Each person works at the same place as himself. So R is **reflexive**.",
      "If x and y work at the same place, then y and x work at the same place. So R is **symmetric**.",
      "If x, y work at the same place and y, z work at the same place, then x, z work at the same place. So R is **transitive**.",
    ],
  },
  {
    id: "(v)(b)",
    ask: x`$R = \{(x, y) : x \text{ and } y \text{ live in the same locality}\}$`,
    picture: samePlace(
      ["Gita", "Hari", "Indu", "Jaya", "Kavi"],
      [2, 3, 2, 3, 2],
      "same colour: same locality",
    ),
    truth: { r: true, s: true, t: true },
    steps: [
      {
        title: "Same idea as before",
        say: "Only the word changes: “locality” in place of “workplace”. It is again a ==same-something== relation.",
      },
      {
        title: "All three hold",
        say: "x lives in his own locality. If x lives where y lives, then y lives where x lives. If x, y share a locality and y, z share it, then x and z share it.",
        show: {
          good: [
            [0, 2],
            [2, 0],
            [2, 4],
            [0, 4],
            [0, 0],
          ],
          note: "loops, returns, short cuts",
        },
        settles: ["r", "s", "t"],
      },
      {
        title: "See the rooms",
        say: "Each locality is one room.",
        show: { rooms: true, note: "two localities, two rooms" },
      },
    ],
    answer: "Reflexive, symmetric and transitive.",
    exam: [
      "Each person lives in the same locality as himself. So R is **reflexive**.",
      "If x and y live in the same locality, so do y and x. So R is **symmetric**.",
      "If x, y live in the same locality and y, z live in the same locality, then x, z do. So R is **transitive**.",
    ],
  },
  {
    id: "(v)(c)",
    ask: x`$R = \{(x, y) : x \text{ is exactly 7 cm taller than } y\}$`,
    picture: {
      kind: "relation",
      items: heights,
      pairs: [
        [0, 1],
        [1, 2],
      ],
      caption: "arrow x → y when x is 7 cm taller",
    },
    truth: { r: false, s: false, t: false },
    steps: [
      {
        title: "Take three people",
        say: "Asha is 166 cm, Bina 159 cm, Chitra 152 cm. Each is exactly 7 cm taller than the next.",
        show: {
          mark: [
            [0, 1],
            [1, 2],
          ],
          note: "7 cm and 7 cm",
        },
      },
      {
        title: "Reflexive?",
        say: "Nobody is 7 cm taller than himself.",
        show: { miss: [[0, 0]], note: "no loops" },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: "Asha is taller than Bina. So Bina cannot be taller than Asha.",
        show: { mark: [[0, 1]], miss: [[1, 0]], note: "no way back" },
        settles: ["s"],
      },
      {
        title: "Transitive?",
        say: x`Asha is $7 + 7 = 14$ cm taller than Chitra, ==not exactly 7 cm==.`,
        show: {
          mark: [
            [0, 1],
            [1, 2],
          ],
          miss: [[0, 2]],
          note: "14 cm, not 7 cm",
        },
        settles: ["t"],
      },
    ],
    answer: "Not reflexive, not symmetric, not transitive.",
    exam: [
      "No person is 7 cm taller than himself. So R is **not reflexive**.",
      "If x is exactly 7 cm taller than y, then y is shorter than x. So R is **not symmetric**.",
      "If x is 7 cm taller than y and y is 7 cm taller than z, then x is 14 cm taller than z. So R is **not transitive**.",
    ],
  },
  {
    id: "(v)(d)",
    ask: x`$R = \{(x, y) : x \text{ is wife of } y\}$`,
    picture: {
      kind: "relation",
      items: couples,
      pairs: [
        [0, 1],
        [2, 3],
      ],
      caption: "arrow x → y when x is the wife of y",
    },
    truth: { r: false, s: false, t: true },
    steps: [
      {
        title: "Draw two couples",
        say: "The arrow always goes from the wife to the husband.",
        show: {
          mark: [
            [0, 1],
            [2, 3],
          ],
        },
      },
      {
        title: "Reflexive?",
        say: "Nobody is her own wife.",
        show: { miss: [[0, 0]], note: "no loops" },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: "Meena is the wife of Ravi. Ravi is the husband of Meena, not her wife.",
        show: { mark: [[0, 1]], miss: [[1, 0]], note: "no way back" },
        settles: ["s"],
      },
      {
        title: "Transitive?",
        say: "For a chain, Ravi would have to be somebody's wife. That never happens. ==No chain, so nothing is broken.== R **is** transitive.",
        show: {
          good: [
            [0, 1],
            [2, 3],
          ],
          note: "the arrows end at the husbands",
        },
        settles: ["t"],
      },
    ],
    answer: "Not reflexive, not symmetric, but transitive.",
    exam: [
      "x cannot be the wife of herself. So R is **not reflexive**.",
      "If x is the wife of y, then y is the husband of x. So R is **not symmetric**.",
      "If x is the wife of y, then y is not the wife of anybody. So (x, y) and (y, z) never occur together, and R is **transitive**.",
    ],
  },
  {
    id: "(v)(e)",
    ask: x`$R = \{(x, y) : x \text{ is father of } y\}$`,
    picture: {
      kind: "relation",
      items: fathers,
      pairs: [
        [0, 1],
        [1, 2],
      ],
      caption: "arrow x → y when x is the father of y",
    },
    truth: { r: false, s: false, t: false },
    steps: [
      {
        title: "Draw three generations",
        say: "Grandfather → father → son. Here a chain **does** exist. This is the difference to “wife of”.",
        show: {
          mark: [
            [0, 1],
            [1, 2],
          ],
        },
      },
      {
        title: "Reflexive?",
        say: "Nobody is his own father.",
        show: { miss: [[1, 1]], note: "no loops" },
        settles: ["r"],
      },
      {
        title: "Symmetric?",
        say: "The son is not the father of his father.",
        show: { mark: [[1, 2]], miss: [[2, 1]], note: "no way back" },
        settles: ["s"],
      },
      {
        title: "Transitive?",
        say: "The grandfather is not the father of the boy.",
        show: {
          mark: [
            [0, 1],
            [1, 2],
          ],
          miss: [[0, 2]],
          note: "he is the grandfather",
        },
        settles: ["t"],
      },
    ],
    answer: "Not reflexive, not symmetric, not transitive.",
    exam: [
      "x cannot be the father of himself. So R is **not reflexive**.",
      "If x is the father of y, then y is not the father of x. So R is **not symmetric**.",
      "If x is the father of y and y is the father of z, then x is the grandfather of z. So R is **not transitive**.",
    ],
  },
];

const next = on(upTo(6), (a, b) => b === a + 1, {
  caption: "arrow a → b when b = a + 1",
});
const swapped = on([1, 2, 3], (a, b) => a + b === 3, {
  caption: "R = {(1, 2), (2, 1)}",
});
const even = on(upTo(5), (a, b) => (a - b) % 2 === 0, {
  caption: "arrow a → b when |a − b| is even",
});
const four = on(upTo(12, 0), (a, b) => (a - b) % 4 === 0, {
  caption: "arrow a → b when |a − b| is a multiple of 4",
});
const equal = on(upTo(12, 0), (a, b) => a === b, { caption: "a = b" });
const small = (test: (a: number, b: number) => boolean, caption: string) =>
  on([1, 2, 3], test, { caption });
const less = small((a, b) => a < b, "a < b");
const neighbours = small((a, b) => Math.abs(a - b) < 2, "|a − b| ≤ 1");
const atMost = small((a, b) => a <= b, "a ≤ b");
const corner = small((a, b) => a < 3 && b < 3, "only 1 and 2 take part");
const listed = on(
  [1, 2, 3, 4],
  (a, b) => a === b || (a === 1 && b < 4) || (a === 3 && b === 2),
  { caption: "the seven given pairs" },
);
const above = on([2, 3, 4, 6, 7, 8], (a, b) => a === b - 2 && b > 6, {
  caption: "arrow a → b when a = b − 2 and b > 6",
});

const books: Item[] = [80, 80, 240, 240, 240, 400].map((pages, i) => ({
  label: `${pages} p.`,
  at: [0.12 + (i % 3) * 0.38, i < 3 ? 0.24 : 0.78],
  glyph: { is: "book", pages },
}));
const shapes: Item[] = [
  ["triangle", 3, 0],
  ["triangle", 3, 0.5],
  ["triangle", 3, 1],
  ["square", 4, 0.785],
  ["quadrilateral", 4, 0.2],
  ["pentagon", 5, 0],
].map(([label, sides, turn]) => ({
  label: String(label),
  glyph: { is: "polygon", sides: Number(sides), turn: Number(turn) },
}));

export const exercise11: Exercise = {
  id: "1.1",
  name: "Exercise 1.1",
  about: "Relations: reflexive, symmetric, transitive, equivalence",
  sums: [
    {
      n: 1,
      ask: "Determine whether each relation is reflexive, symmetric and transitive.",
      key: "List a few pairs first. Then ask three short questions: Loops? Way back? Short cut?",
      variation: "rule",
      parts: q1,
      trap: "When there is no chain at all, the relation is transitive. Do not write “not transitive”.",
    },
    {
      n: 2,
      ask: x`Show that the relation R in the set $\mathbf{R}$ of real numbers, $R = \{(a, b) : a \le b^2\}$, is neither reflexive nor symmetric nor transitive.`,
      key: x`“Neither” means: find one example that breaks each property. ==Try fractions between 0 and 1==, because there $b^2$ is smaller than $b$.`,
      variation: "inequality",
      trap: x`$a \le a^2$ looks true, but it fails for $0 < a < 1$.`,
      parts: [
        {
          picture: { kind: "plane", rule: "a<=b^2", say: "{a} ≤ ({b})²" },
          truth: { r: false, s: false, t: false },
          steps: [
            {
              title: "See the relation",
              say: x`Each point of the plane is a pair $(a, b)$. The coloured part contains all pairs with $a \le b^2$.`,
            },
            {
              title: "Reflexive?",
              say: x`All pairs $(a, a)$ lie on the yellow line. A piece of it, between 0 and 1, is ==outside the colour==. Take $a = \frac{1}{2}$.`,
              math: [
                x`\tfrac{1}{2} \le \left(\tfrac{1}{2}\right)^2 = \tfrac{1}{4}\quad\text{is false}`,
              ],
              show: {
                diagonal: true,
                points: [{ a: 0.5, b: 0.5, ok: false }],
                note: "a hole in the line",
              },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`Swap the numbers: the point jumps over the mirror line. $(1, 4)$ is in R, $(4, 1)$ is not.`,
              math: [
                x`1 \le 4^2 = 16\ \text{is true},\qquad 4 \le 1^2 = 1\ \text{is false}`,
              ],
              show: {
                mirror: true,
                points: [
                  { a: 1, b: 4, ok: true },
                  { a: 4, b: 1, ok: false },
                ],
                note: "the mirror picture is outside",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`We want $a$ a little too large for $c^2$. Take $a = 3$, $b = 2$, $c = 1.5$.`,
              math: [
                x`3 \le 2^2 = 4\ \checkmark \qquad 2 \le (1.5)^2 = 2.25\ \checkmark`,
                x`3 \le (1.5)^2 = 2.25\quad\text{is false}`,
              ],
              show: {
                points: [
                  { a: 3, b: 2, ok: true },
                  { a: 2, b: 1.5, ok: true },
                  { a: 3, b: 1.5, ok: false },
                ],
                note: "two steps yes, short cut no",
              },
              settles: ["t"],
            },
          ],
          answer: "R is neither reflexive, nor symmetric, nor transitive.",
          exam: [
            x`$\frac{1}{2} \le \left(\frac{1}{2}\right)^2$ is false, so $\left(\frac{1}{2}, \frac{1}{2}\right) \notin R$. R is **not reflexive**.`,
            x`$1 \le 4^2$, so $(1,4) \in R$. But $4 > 1^2$, so $(4,1) \notin R$. R is **not symmetric**.`,
            x`$3 \le 2^2$ and $2 \le (1.5)^2$, so $(3,2) \in R$ and $(2,1.5) \in R$.`,
            x`But $3 > (1.5)^2 = 2.25$, so $(3,1.5) \notin R$. R is **not transitive**.`,
          ],
        },
      ],
    },
    {
      n: 3,
      ask: x`Check whether the relation R defined in the set $\{1, 2, 3, 4, 5, 6\}$ as $R = \{(a, b) : b = a + 1\}$ is reflexive, symmetric or transitive.`,
      key: "List the pairs. They form one long chain, so the short cut is easy to test.",
      variation: "rule",
      parts: [
        {
          picture: next.picture,
          truth: { r: false, s: false, t: false },
          steps: [
            {
              title: "List the pairs",
              say: "Each number points to the next one.",
              math: [x`R = \{(1,2),(2,3),(3,4),(4,5),(5,6)\}`],
            },
            {
              title: "Reflexive?",
              say: x`$1 \ne 1 + 1$, so $(1, 1)$ is not in R.`,
              show: { miss: next.at([1, 1]), note: "1 has no loop" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$(1, 2)$ is in R, $(2, 1)$ is not.`,
              show: {
                mark: next.at([1, 2]),
                miss: next.at([2, 1]),
                note: "no way back",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`$1 \to 2 \to 3$ is a chain, but $3 \ne 1 + 1$.`,
              show: {
                mark: next.at([1, 2], [2, 3]),
                miss: next.at([1, 3]),
                note: "1 to 3 is a step of 2",
              },
              settles: ["t"],
            },
          ],
          answer: "Not reflexive, not symmetric, not transitive.",
          exam: [
            x`$R = \{(1,2), (2,3), (3,4), (4,5), (5,6)\}$`,
            x`$(1,1) \notin R$. So R is **not reflexive**.`,
            x`$(1,2) \in R$ but $(2,1) \notin R$. So R is **not symmetric**.`,
            x`$(1,2), (2,3) \in R$ but $(1,3) \notin R$. So R is **not transitive**.`,
          ],
        },
      ],
    },
    {
      n: 4,
      ask: x`Show that the relation R in $\mathbf{R}$ defined as $R = \{(a, b) : a \le b\}$ is reflexive and transitive but not symmetric.`,
      key: x`For “is”, prove it with letters. For “is not”, one example with numbers is enough.`,
      variation: "inequality",
      parts: [
        {
          picture: { kind: "plane", rule: "a<=b", say: "{a} ≤ {b}" },
          truth: { r: true, s: false, t: true },
          steps: [
            {
              title: "See the relation",
              say: x`The colour covers everything ==on and above== the line $b = a$.`,
            },
            {
              title: "Reflexive?",
              say: x`$a \le a$ is true for every real number. The whole line belongs to the colour.`,
              show: { diagonal: true, note: "the whole line is inside" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$(1, 2)$ is in R, because $1 \le 2$. But $2 \le 1$ is false.`,
              show: {
                mirror: true,
                points: [
                  { a: 1, b: 2, ok: true },
                  { a: 2, b: 1, ok: false },
                ],
                note: "the mirror picture is outside",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`If $a \le b$ and $b \le c$, then $a \le c$. This is the usual order of numbers.`,
              math: [x`a \le b \le c \ \Rightarrow\ a \le c`],
              show: {
                points: [
                  { a: -2, b: 1, ok: true },
                  { a: 1, b: 3, ok: true },
                  { a: -2, b: 3, ok: true },
                ],
                note: "−2 ≤ 1 ≤ 3",
              },
              settles: ["t"],
            },
          ],
          answer: "R is reflexive and transitive but not symmetric.",
          exam: [
            x`For every $a \in \mathbf{R}$, $a \le a$. So $(a,a) \in R$ and R is **reflexive**.`,
            x`$1 \le 2$, so $(1,2) \in R$. But $2 > 1$, so $(2,1) \notin R$. R is **not symmetric**.`,
            x`Let $(a,b) \in R$ and $(b,c) \in R$. Then $a \le b$ and $b \le c$, so $a \le c$.`,
            x`So $(a,c) \in R$ and R is **transitive**.`,
          ],
        },
      ],
    },
    {
      n: 5,
      ask: x`Check whether the relation R in $\mathbf{R}$ defined by $R = \{(a, b) : a \le b^3\}$ is reflexive, symmetric or transitive.`,
      key: x`Same trick as sum 2: ==fractions between 0 and 1== become smaller when we cube them.`,
      variation: "inequality",
      parts: [
        {
          picture: { kind: "plane", rule: "a<=b^3", say: "{a} ≤ ({b})³" },
          truth: { r: false, s: false, t: false },
          steps: [
            {
              title: "See the relation",
              say: x`The colour covers all pairs with $a \le b^3$.`,
            },
            {
              title: "Reflexive?",
              say: x`Take $a = \frac{1}{2}$.`,
              math: [
                x`\tfrac{1}{2} \le \left(\tfrac{1}{2}\right)^3 = \tfrac{1}{8}\quad\text{is false}`,
              ],
              show: {
                diagonal: true,
                points: [{ a: 0.5, b: 0.5, ok: false }],
                note: "the line leaves the colour",
              },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$1 \le 2^3 = 8$ is true, but $2 \le 1^3 = 1$ is false.`,
              show: {
                mirror: true,
                points: [
                  { a: 1, b: 2, ok: true },
                  { a: 2, b: 1, ok: false },
                ],
                note: "the mirror picture is outside",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`Take $a = 3$, $b = \frac{3}{2}$, $c = \frac{6}{5}$.`,
              math: [
                x`3 \le \left(\tfrac{3}{2}\right)^3 = 3.375\ \checkmark \qquad \tfrac{3}{2} \le \left(\tfrac{6}{5}\right)^3 = 1.728\ \checkmark`,
                x`3 \le \left(\tfrac{6}{5}\right)^3 = 1.728\quad\text{is false}`,
              ],
              show: {
                points: [
                  { a: 3, b: 1.5, ok: true },
                  { a: 1.5, b: 1.2, ok: true },
                  { a: 3, b: 1.2, ok: false },
                ],
                note: "two steps yes, short cut no",
              },
              settles: ["t"],
            },
          ],
          answer: "R is neither reflexive, nor symmetric, nor transitive.",
          exam: [
            x`$\frac{1}{2} > \left(\frac{1}{2}\right)^3 = \frac{1}{8}$, so $\left(\frac{1}{2},\frac{1}{2}\right) \notin R$. R is **not reflexive**.`,
            x`$1 \le 2^3$, so $(1,2) \in R$. But $2 > 1^3$, so $(2,1) \notin R$. R is **not symmetric**.`,
            x`$3 \le \left(\frac{3}{2}\right)^3 = 3.375$ and $\frac{3}{2} \le \left(\frac{6}{5}\right)^3 = 1.728$, so $\left(3,\frac{3}{2}\right), \left(\frac{3}{2},\frac{6}{5}\right) \in R$.`,
            x`But $3 > \left(\frac{6}{5}\right)^3$, so $\left(3,\frac{6}{5}\right) \notin R$. R is **not transitive**.`,
          ],
        },
      ],
    },
    {
      n: 6,
      ask: x`Show that the relation R in the set $\{1, 2, 3\}$ given by $R = \{(1, 2), (2, 1)\}$ is symmetric but neither reflexive nor transitive.`,
      key: x`The way there and back is also a chain: $1 \to 2 \to 1$. Its short cut is the loop $(1, 1)$.`,
      variation: "pairs",
      trap: x`Symmetric does not give the loops for free. The chain $1 \to 2 \to 1$ needs $(1,1)$.`,
      parts: [
        {
          picture: swapped.picture,
          truth: { r: false, s: true, t: false },
          steps: [
            {
              title: "Draw the two arrows",
              say: "Only 1 and 2 take part. 3 stands alone.",
            },
            {
              title: "Reflexive?",
              say: "None of the three loops is there.",
              show: { miss: swapped.loops, note: "all loops are missing" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$(1, 2)$ has its way back $(2, 1)$, and $(2, 1)$ has $(1, 2)$.`,
              show: { good: swapped.pairs, note: "there and back" },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`$1 \to 2$ and $2 \to 1$ is a chain from 1 to 1. It needs $(1, 1)$, which is missing.`,
              show: {
                mark: swapped.pairs,
                miss: swapped.at([1, 1]),
                note: "the short cut is a loop",
              },
              settles: ["t"],
            },
          ],
          answer: "R is symmetric but neither reflexive nor transitive.",
          exam: [
            x`$(1,1), (2,2), (3,3) \notin R$. So R is **not reflexive**.`,
            x`$(1,2) \in R$ and $(2,1) \in R$. So R is **symmetric**.`,
            x`$(1,2) \in R$ and $(2,1) \in R$ but $(1,1) \notin R$. So R is **not transitive**.`,
          ],
        },
      ],
    },
    {
      n: 7,
      ask: x`Show that the relation R in the set A of all the books in a library of a college, given by $R = \{(x, y) : x \text{ and } y \text{ have same number of pages}\}$, is an equivalence relation.`,
      key: "“Same number of pages” is a same-something relation. All three proofs are one line each.",
      variation: "same",
      parts: [
        {
          picture: {
            kind: "relation",
            items: books,
            pairs: pairsWhere(
              6,
              (i, j) =>
                [80, 80, 240, 240, 240, 400][i] ===
                [80, 80, 240, 240, 240, 400][j],
            ),
            caption: "arrow when the page numbers are equal",
          },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: "A book has the same number of pages as itself.",
              show: {
                good: [
                  [0, 0],
                  [1, 1],
                  [2, 2],
                  [3, 3],
                  [4, 4],
                  [5, 5],
                ],
                note: "every book has a loop",
              },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: "If x has as many pages as y, then y has as many pages as x.",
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
              say: "x and y have equal pages, y and z have equal pages. So x and z have equal pages.",
              show: {
                mark: [
                  [2, 3],
                  [3, 4],
                ],
                good: [[2, 4]],
                note: "240 = 240 = 240",
              },
              settles: ["t"],
            },
            {
              title: "Conclude",
              say: "All three hold, so R is an **equivalence relation**. It sorts the library onto shelves: one shelf for each number of pages.",
              show: { rooms: true, note: "one shelf for each page number" },
            },
          ],
          answer:
            "R is reflexive, symmetric and transitive. So it is an equivalence relation.",
          exam: [
            x`Every book x has the same number of pages as itself. So $(x,x) \in R$ and R is **reflexive**.`,
            x`Let $(x,y) \in R$. Then x and y have the same number of pages, so y and x have. So $(y,x) \in R$ and R is **symmetric**.`,
            x`Let $(x,y), (y,z) \in R$. Then x, y and z all have the same number of pages. So $(x,z) \in R$ and R is **transitive**.`,
            "Hence R is an **equivalence relation**.",
          ],
        },
      ],
    },
    {
      n: 8,
      ask: x`Show that the relation R in the set $A = \{1, 2, 3, 4, 5\}$ given by $R = \{(a, b) : |a - b| \text{ is even}\}$ is an equivalence relation. Show that all the elements of $\{1, 3, 5\}$ are related to each other and all the elements of $\{2, 4\}$ are related to each other. But no element of $\{1, 3, 5\}$ is related to any element of $\{2, 4\}$.`,
      key: x`For the chain use the bridge: ==$a - c = (a - b) + (b - c)$==. Even plus even is even.`,
      variation: "multiple",
      parts: [
        {
          picture: even.picture,
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: x`$|a - a| = 0$, and 0 is even.`,
              show: { good: even.loops, note: "0 is even" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$|a - b| = |b - a|$. Both are even together.`,
              show: {
                good: even.at([1, 5], [5, 1]),
                note: "same distance both ways",
              },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`Let $a - b$ and $b - c$ be even. Build the bridge from $a$ to $c$.`,
              math: [
                x`a - c = \underbrace{(a - b)}_{\text{even}} + \underbrace{(b - c)}_{\text{even}} = \text{even}`,
              ],
              show: {
                mark: even.at([1, 3], [3, 5]),
                good: even.at([1, 5]),
                note: "2 + 2 = 4",
              },
              settles: ["t"],
            },
            {
              title: "The two rooms",
              say: x`Odd minus odd is even, so 1, 3, 5 are related to each other. Even minus even is even, so 2 and 4 are related. ==Odd minus even is odd==, so there is no arrow between the rooms.`,
              show: { rooms: true, note: "odd numbers and even numbers" },
            },
          ],
          answer: x`R is an equivalence relation. Its classes are $\{1, 3, 5\}$ and $\{2, 4\}$.`,
          exam: [
            x`$|a-a| = 0$ is even. So R is **reflexive**.`,
            x`If $|a-b|$ is even, then $|b-a| = |a-b|$ is even. So R is **symmetric**.`,
            x`If $|a-b|$ and $|b-c|$ are even, then $a-b$ and $b-c$ are even. So $a-c = (a-b)+(b-c)$ is even and $|a-c|$ is even. R is **transitive**.`,
            "Hence R is an **equivalence relation**.",
            x`1, 3, 5 are odd, and the difference of two odd numbers is even. So they are related to each other. 2, 4 are even, and their difference is even. So they are related.`,
            x`The difference of an odd and an even number is odd. So no element of $\{1,3,5\}$ is related to any element of $\{2,4\}$.`,
          ],
        },
      ],
    },
    {
      n: 9,
      ask: x`Show that each of the relation R in the set $A = \{x \in \mathbf{Z} : 0 \le x \le 12\}$, given below, is an equivalence relation. Find the set of all elements related to 1 in each case.`,
      key: x`To find everything related to 1: start at 1 and ==jump by 4==.`,
      variation: "multiple",
      parts: [
        {
          id: "(i)",
          ask: x`$R = \{(a, b) : |a - b| \text{ is a multiple of } 4\}$`,
          picture: four.picture,
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: x`$|a - a| = 0 = 4 \times 0$ is a multiple of 4.`,
              show: { good: four.loops, note: "0 = 4 × 0" },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`$|b - a| = |a - b|$, so both are multiples of 4 together.`,
              show: { good: four.at([1, 9], [9, 1]), note: "8 both ways" },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`Let $a - b = 4m$ and $b - c = 4n$. Add them.`,
              math: [x`a - c = (a-b) + (b-c) = 4m + 4n = 4(m + n)`],
              show: {
                mark: four.at([1, 5], [5, 9]),
                good: four.at([1, 9]),
                note: "4 + 4 = 8",
              },
              settles: ["t"],
            },
            {
              title: "Everything related to 1",
              say: x`Start at 1 and add 4 again and again: 1, 5, 9. The next one, 13, is outside A.`,
              math: [x`[1] = \{1, 5, 9\}`],
              show: { rooms: true, note: "4 rooms: remainder 0, 1, 2, 3" },
            },
          ],
          answer: x`R is an equivalence relation. The elements related to 1 are $\{1, 5, 9\}$.`,
          exam: [
            x`$|a-a| = 0$ is a multiple of 4. So R is **reflexive**.`,
            x`If $|a-b|$ is a multiple of 4, then $|b-a| = |a-b|$ is a multiple of 4. So R is **symmetric**.`,
            x`Let $a-b = 4m$ and $b-c = 4n$ with integers $m, n$. Then $a-c = 4(m+n)$. So $|a-c|$ is a multiple of 4 and R is **transitive**.`,
            "Hence R is an **equivalence relation**.",
            x`x is related to 1 if $|x-1|$ is 0, 4, 8, … So $x = 1, 5, 9$. The set is $\{1, 5, 9\}$.`,
          ],
        },
        {
          id: "(ii)",
          ask: x`$R = \{(a, b) : a = b\}$`,
          picture: equal.picture,
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Only loops",
              say: x`$a = b$ allows only the pairs $(a, a)$. This is the smallest equivalence relation.`,
              show: { good: equal.loops, note: "nothing but loops" },
              settles: ["r"],
            },
            {
              title: "Symmetric and transitive?",
              say: x`If $a = b$ then $b = a$. If $a = b$ and $b = c$ then $a = c$.`,
              show: { good: equal.loops },
              settles: ["s", "t"],
            },
            {
              title: "Everything related to 1",
              say: "Only 1 itself.",
              math: [x`[1] = \{1\}`],
              show: { rooms: true, note: "every number has its own room" },
            },
          ],
          answer: x`R is an equivalence relation. The only element related to 1 is 1: $\{1\}$.`,
          exam: [
            x`$a = a$ for every $a \in A$. So R is **reflexive**.`,
            x`If $a = b$, then $b = a$. So R is **symmetric**.`,
            x`If $a = b$ and $b = c$, then $a = c$. So R is **transitive**.`,
            x`Hence R is an **equivalence relation**. The set of elements related to 1 is $\{1\}$.`,
          ],
        },
      ],
    },
    {
      n: 10,
      ask: "Give an example of a relation which is as follows.",
      key: x`Take the small set $\{1, 2, 3\}$ and draw arrows. ==Add only what you need, and leave out what must fail.==`,
      variation: "build",
      parts: [
        {
          id: "(i)",
          ask: "Symmetric but neither reflexive nor transitive.",
          picture: swapped.picture,
          truth: { r: false, s: true, t: false },
          steps: [
            {
              title: "Start with one pair and its way back",
              say: x`$(1, 2)$ and $(2, 1)$ make it symmetric.`,
              show: { good: swapped.pairs },
              settles: ["s"],
            },
            {
              title: "Leave out the loops",
              say: "Without loops it is not reflexive.",
              show: { miss: swapped.loops },
              settles: ["r"],
            },
            {
              title: "Check the chain",
              say: x`$1 \to 2 \to 1$ needs $(1, 1)$. It is missing, so it is not transitive.`,
              show: { mark: swapped.pairs, miss: swapped.at([1, 1]) },
              settles: ["t"],
            },
          ],
          answer: x`On $\{1, 2, 3\}$: $R = \{(1,2), (2,1)\}$`,
          exam: [
            x`Let $A = \{1,2,3\}$ and $R = \{(1,2),(2,1)\}$.`,
            x`Symmetric: both pairs have their reverse. Not reflexive: $(1,1) \notin R$. Not transitive: $(1,2),(2,1) \in R$ but $(1,1) \notin R$.`,
          ],
        },
        {
          id: "(ii)",
          ask: "Transitive but neither reflexive nor symmetric.",
          picture: less.picture,
          truth: { r: false, s: false, t: true },
          steps: [
            {
              title: "Think of “less than”",
              say: x`$a < b$ on $\{1, 2, 3\}$ gives three arrows, all in one direction.`,
              math: [x`R = \{(1,2),(2,3),(1,3)\}`],
            },
            {
              title: "Transitive",
              say: x`The only chain is $1 \to 2 \to 3$, and $(1, 3)$ is there.`,
              show: {
                mark: less.at([1, 2], [2, 3]),
                good: less.at([1, 3]),
                note: "the short cut is there",
              },
              settles: ["t"],
            },
            {
              title: "Not reflexive, not symmetric",
              say: "No number is less than itself, and no arrow has a way back.",
              show: { miss: [...less.at([1, 1], [2, 1])] },
              settles: ["r", "s"],
            },
          ],
          answer: x`On $\{1, 2, 3\}$: $R = \{(1,2), (2,3), (1,3)\}$, that is $a < b$`,
          exam: [
            x`Let $A = \{1,2,3\}$ and $R = \{(1,2),(2,3),(1,3)\}$.`,
            x`Transitive: $(1,2),(2,3) \in R$ and $(1,3) \in R$. Not reflexive: $(1,1) \notin R$. Not symmetric: $(1,2) \in R$ but $(2,1) \notin R$.`,
          ],
        },
        {
          id: "(iii)",
          ask: "Reflexive and symmetric but not transitive.",
          picture: neighbours.picture,
          truth: { r: true, s: true, t: false },
          steps: [
            {
              title: "Think of “neighbours”",
              say: "Each number is related to itself and to its neighbours. Being a neighbour works both ways.",
              math: [x`R = \{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)\}`],
              show: { good: neighbours.pairs },
              settles: ["r", "s"],
            },
            {
              title: "Break the chain",
              say: x`$1 \to 2 \to 3$ is a chain, but 1 and 3 are not neighbours.`,
              show: {
                mark: neighbours.at([1, 2], [2, 3]),
                miss: neighbours.at([1, 3]),
                note: "1 and 3 are not neighbours",
              },
              settles: ["t"],
            },
          ],
          answer: x`On $\{1, 2, 3\}$: $R = \{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)\}$`,
          exam: [
            x`Let $A = \{1,2,3\}$ and $R = \{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)\}$.`,
            x`Reflexive: all $(a,a) \in R$. Symmetric: each pair has its reverse. Not transitive: $(1,2),(2,3) \in R$ but $(1,3) \notin R$.`,
          ],
        },
        {
          id: "(iv)",
          ask: "Reflexive and transitive but not symmetric.",
          picture: atMost.picture,
          truth: { r: true, s: false, t: true },
          steps: [
            {
              title: "Think of “at most”",
              say: x`$a \le b$ on $\{1, 2, 3\}$: all loops, and arrows only upwards.`,
              math: [x`R = \{(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)\}`],
              show: { good: atMost.loops },
              settles: ["r"],
            },
            {
              title: "Transitive",
              say: x`$1 \to 2 \to 3$ has its short cut $(1, 3)$.`,
              show: {
                mark: atMost.at([1, 2], [2, 3]),
                good: atMost.at([1, 3]),
              },
              settles: ["t"],
            },
            {
              title: "Not symmetric",
              say: x`$(1, 2)$ is there, $(2, 1)$ is not.`,
              show: { mark: atMost.at([1, 2]), miss: atMost.at([2, 1]) },
              settles: ["s"],
            },
          ],
          answer: x`On $\{1, 2, 3\}$: $a \le b$, that is $R = \{(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)\}$`,
          exam: [
            x`Let $A = \{1,2,3\}$ and $R = \{(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)\}$.`,
            x`Reflexive: all $(a,a) \in R$. Transitive: $(1,2),(2,3) \in R$ and $(1,3) \in R$. Not symmetric: $(1,2) \in R$ but $(2,1) \notin R$.`,
          ],
        },
        {
          id: "(v)",
          ask: "Symmetric and transitive but not reflexive.",
          picture: corner.picture,
          truth: { r: false, s: true, t: true },
          steps: [
            {
              title: "Leave one element alone",
              say: "Let only 1 and 2 take part, with all their arrows. ==3 gets no arrow at all.==",
              math: [x`R = \{(1,1),(2,2),(1,2),(2,1)\}`],
            },
            {
              title: "Symmetric and transitive",
              say: x`Every arrow has its way back. The chain $1 \to 2 \to 1$ has $(1, 1)$, and $2 \to 1 \to 2$ has $(2, 2)$.`,
              show: { good: corner.pairs },
              settles: ["s", "t"],
            },
            {
              title: "Not reflexive",
              say: x`$(3, 3)$ is missing.`,
              show: { miss: corner.at([3, 3]), note: "3 has no loop" },
              settles: ["r"],
            },
          ],
          answer: x`On $\{1, 2, 3\}$: $R = \{(1,1),(2,2),(1,2),(2,1)\}$`,
          exam: [
            x`Let $A = \{1,2,3\}$ and $R = \{(1,1),(2,2),(1,2),(2,1)\}$.`,
            x`Symmetric: $(1,2)$ and $(2,1)$ are both in R. Transitive: every chain has its third pair, for example $(1,2),(2,1) \in R$ and $(1,1) \in R$. Not reflexive: $(3,3) \notin R$.`,
          ],
        },
      ],
    },
    {
      n: 11,
      ask: x`Show that the relation R in the set A of points in a plane given by $R = \{(P, Q) : \text{distance of } P \text{ from the origin is same as the distance of } Q \text{ from the origin}\}$ is an equivalence relation. Further, show that the set of all points related to a point $P \ne (0, 0)$ is the circle passing through P with origin as centre.`,
      key: x`“Same distance” again. Write the rule as ==$OP = OQ$== and every step is one line.`,
      variation: "same",
      parts: [
        {
          picture: { kind: "rings" },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: x`$OP = OP$ for every point P.`,
              show: { stage: 0 },
              settles: ["r"],
            },
            {
              title: "Symmetric?",
              say: x`If $OP = OQ$, then $OQ = OP$.`,
              show: { stage: 1, note: "both arms are equally long" },
              settles: ["s"],
            },
            {
              title: "Transitive?",
              say: x`If $OP = OQ$ and $OQ = OS$, then $OP = OS$.`,
              show: { stage: 2, note: "one length for all of them" },
              settles: ["t"],
            },
            {
              title: "Which points are related to P?",
              say: x`All points Q with $OQ = OP = r$. A fixed distance from a fixed point is a ==circle==, with centre O, and P lies on it.`,
              math: [
                x`\{Q : OQ = OP\} = \text{circle with centre } O \text{ through } P`,
              ],
              show: { stage: 3, note: "the class of P is a circle" },
            },
          ],
          answer:
            "R is an equivalence relation. The class of P is the circle through P with centre O.",
          exam: [
            x`Let O be the origin. Then $(P,Q) \in R$ means $OP = OQ$.`,
            x`$OP = OP$, so $(P,P) \in R$. R is **reflexive**.`,
            x`If $OP = OQ$, then $OQ = OP$. So R is **symmetric**.`,
            x`If $OP = OQ$ and $OQ = OS$, then $OP = OS$. So R is **transitive**. Hence R is an **equivalence relation**.`,
            x`Let $OP = r$ with $P \ne (0,0)$. The points related to P are all points Q with $OQ = r$. They form the circle with centre O and radius r, which passes through P.`,
          ],
        },
      ],
    },
    {
      n: 12,
      ask: x`Show that the relation R defined in the set A of all triangles as $R = \{(T_1, T_2) : T_1 \text{ is similar to } T_2\}$ is an equivalence relation. Consider three right angle triangles $T_1$ with sides 3, 4, 5, $T_2$ with sides 5, 12, 13 and $T_3$ with sides 6, 8, 10. Which triangles among $T_1$, $T_2$ and $T_3$ are related?`,
      key: "Similar means same shape. For the second part, ==divide the sides in order== and look for one common ratio.",
      variation: "same",
      parts: [
        {
          picture: { kind: "similar" },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Equivalence relation",
              say: x`Every triangle is similar to itself. If $T_1 \sim T_2$ then $T_2 \sim T_1$. If $T_1 \sim T_2$ and $T_2 \sim T_3$, then $T_1 \sim T_3$.`,
              show: { stage: 0 },
              settles: ["r", "s", "t"],
            },
            {
              title: "Compare T₁ and T₂",
              say: x`The ratios are different, so $T_1$ and $T_2$ are not related.`,
              math: [
                x`\frac{3}{5},\quad \frac{4}{12} = \frac{1}{3}\qquad \frac{3}{5} \ne \frac{1}{3}`,
              ],
              show: { stage: 1 },
            },
            {
              title: "Compare T₁ and T₃",
              say: x`All three ratios are equal. $T_1$ is similar to $T_3$.`,
              math: [x`\frac{3}{6} = \frac{4}{8} = \frac{5}{10} = \frac{1}{2}`],
              show: { stage: 3, note: "T₃ is T₁, two times larger" },
            },
            {
              title: "Compare T₂ and T₃",
              say: x`$\frac{5}{6}$ and $\frac{12}{8}$ are different. Not related.`,
              show: { stage: 3 },
            },
          ],
          answer: x`R is an equivalence relation. $T_1$ is related to $T_3$.`,
          exam: [
            x`Every triangle is similar to itself. So R is **reflexive**.`,
            x`If $T_1$ is similar to $T_2$, then $T_2$ is similar to $T_1$. So R is **symmetric**.`,
            x`If $T_1$ is similar to $T_2$ and $T_2$ is similar to $T_3$, then $T_1$ is similar to $T_3$. So R is **transitive**. Hence R is an **equivalence relation**.`,
            x`$\frac{3}{6} = \frac{4}{8} = \frac{5}{10} = \frac{1}{2}$. So $T_1$ and $T_3$ are similar: **$T_1$ is related to $T_3$**.`,
            x`$\frac{3}{5} \ne \frac{4}{12}$ and $\frac{5}{6} \ne \frac{12}{8}$. So $T_2$ is not related to $T_1$ or $T_3$.`,
          ],
        },
      ],
    },
    {
      n: 13,
      ask: x`Show that the relation R defined in the set A of all polygons as $R = \{(P_1, P_2) : P_1 \text{ and } P_2 \text{ have same number of sides}\}$ is an equivalence relation. What is the set of all elements in A related to the right angle triangle T with sides 3, 4 and 5?`,
      key: "The lengths 3, 4, 5 do not matter. Only the ==number of sides== counts.",
      variation: "same",
      trap: "The answer is all triangles, not only right triangles or similar triangles.",
      parts: [
        {
          picture: {
            kind: "relation",
            items: shapes,
            pairs: pairsWhere(
              6,
              (i, j) => [3, 3, 3, 4, 4, 5][i] === [3, 3, 3, 4, 4, 5][j],
            ),
            caption: "arrow when the number of sides is equal",
          },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Equivalence relation",
              say: "A polygon has as many sides as itself. “Same number of sides” works both ways, and it can be passed on.",
              show: {
                good: [
                  [0, 0],
                  [0, 1],
                  [1, 0],
                  [1, 2],
                  [0, 2],
                ],
                note: "loops, returns, short cuts",
              },
              settles: ["r", "s", "t"],
            },
            {
              title: "What is related to T?",
              say: "T has 3 sides. So every polygon with 3 sides is related to T: the set of ==all triangles==.",
              show: {
                rooms: true,
                note: "T lives in the room of the triangles",
              },
            },
          ],
          answer:
            "R is an equivalence relation. The set related to T is the set of all triangles.",
          exam: [
            x`Every polygon has the same number of sides as itself. So R is **reflexive**.`,
            x`If $P_1$ and $P_2$ have the same number of sides, so have $P_2$ and $P_1$. So R is **symmetric**.`,
            x`If $P_1, P_2$ have the same number of sides and $P_2, P_3$ have the same number of sides, then $P_1, P_3$ have. So R is **transitive**. Hence R is an **equivalence relation**.`,
            "T has 3 sides. The polygons related to T are those with 3 sides. So it is the **set of all triangles**.",
          ],
        },
      ],
    },
    {
      n: 14,
      ask: x`Let L be the set of all lines in XY plane and R be the relation in L defined as $R = \{(L_1, L_2) : L_1 \text{ is parallel to } L_2\}$. Show that R is an equivalence relation. Find the set of all lines related to the line $y = 2x + 4$.`,
      key: x`Parallel means ==same slope==. So keep the 2 and let the last number change.`,
      variation: "same",
      parts: [
        {
          picture: { kind: "parallel" },
          truth: { r: true, s: true, t: true },
          steps: [
            {
              title: "Reflexive?",
              say: "We take a line as parallel to itself, because it has the same slope as itself.",
              show: { stage: 0 },
              settles: ["r"],
            },
            {
              title: "Symmetric and transitive?",
              say: x`If $L_1 \parallel L_2$ then $L_2 \parallel L_1$. If $L_1 \parallel L_2$ and $L_2 \parallel L_3$, all three have one slope, so $L_1 \parallel L_3$.`,
              show: { stage: 1 },
              settles: ["s", "t"],
            },
            {
              title: "Lines related to y = 2x + 4",
              say: x`They must have the slope 2. The number $c$ is free. Move the slider: the line stays parallel.`,
              math: [x`\{\, y = 2x + c : c \in \mathbf{R} \,\}`],
              show: { stage: 3, note: "one slope, endless lines" },
            },
          ],
          answer: x`R is an equivalence relation. The set is all lines $y = 2x + c$, $c \in \mathbf{R}$.`,
          exam: [
            x`Every line is parallel to itself. So $(L_1,L_1) \in R$ and R is **reflexive**.`,
            x`If $L_1 \parallel L_2$, then $L_2 \parallel L_1$. So R is **symmetric**.`,
            x`If $L_1 \parallel L_2$ and $L_2 \parallel L_3$, then $L_1 \parallel L_3$. So R is **transitive**. Hence R is an **equivalence relation**.`,
            x`The slope of $y = 2x + 4$ is 2. Lines parallel to it have the slope 2. So the set is $\{y = 2x + c : c \in \mathbf{R}\}$.`,
          ],
        },
      ],
    },
    {
      n: 15,
      ask: x`Let R be the relation in the set $\{1, 2, 3, 4\}$ given by $R = \{(1, 2), (2, 2), (1, 1), (4, 4), (1, 3), (3, 3), (3, 2)\}$. Choose the correct answer.`,
      options: [
        "R is reflexive and symmetric but not transitive.",
        "R is reflexive and transitive but not symmetric.",
        "R is symmetric and transitive but not reflexive.",
        "R is an equivalence relation.",
      ],
      key: "Test the easiest property first. Loops: a quick look. Way back: one bad pair kills options A, C and D.",
      variation: "pairs",
      parts: [
        {
          picture: listed.picture,
          truth: { r: true, s: false, t: true },
          steps: [
            {
              title: "Loops?",
              say: x`$(1,1), (2,2), (3,3), (4,4)$ are all there. So it is reflexive, and option C is out.`,
              show: { good: listed.loops, note: "all four loops" },
              settles: ["r"],
            },
            {
              title: "Way back?",
              say: x`$(1, 2)$ is there, $(2, 1)$ is not. Not symmetric. Options A and D are out. ==Only B is left.==`,
              show: {
                mark: listed.at([1, 2]),
                miss: listed.at([2, 1]),
                note: "no way back",
              },
              settles: ["s"],
            },
            {
              title: "Check the chain",
              say: x`The only real chain is $1 \to 3 \to 2$, and $(1, 2)$ is there. Transitive.`,
              show: {
                mark: listed.at([1, 3], [3, 2]),
                good: listed.at([1, 2]),
                note: "the short cut is there",
              },
              settles: ["t"],
            },
          ],
          answer: "(B) R is reflexive and transitive but not symmetric.",
          exam: [
            x`$(1,1),(2,2),(3,3),(4,4) \in R$: reflexive.`,
            x`$(1,2) \in R$ but $(2,1) \notin R$: not symmetric.`,
            x`$(1,3),(3,2) \in R$ and $(1,2) \in R$: transitive. Answer: **(B)**`,
          ],
        },
      ],
    },
    {
      n: 16,
      ask: x`Let R be the relation in the set $\mathbf{N}$ given by $R = \{(a, b) : a = b - 2,\ b > 6\}$. Choose the correct answer.`,
      options: [
        x`$(2, 4) \in R$`,
        x`$(3, 8) \in R$`,
        x`$(6, 8) \in R$`,
        x`$(8, 7) \in R$`,
      ],
      key: x`Two conditions. Check the quick one first: is ==$b > 6$==?`,
      variation: "rule",
      parts: [
        {
          picture: above.picture,
          steps: [
            {
              title: "Option A: (2, 4)",
              say: x`$b = 4$ is not greater than 6. Out.`,
              show: { miss: above.at([2, 4]), note: "4 is not > 6" },
            },
            {
              title: "Option B: (3, 8)",
              say: x`$8 > 6$ is fine, but $8 - 2 = 6$, not 3. Out.`,
              show: { miss: above.at([3, 8]), note: "8 − 2 is not 3" },
            },
            {
              title: "Option C: (6, 8)",
              say: x`$8 > 6$ and $6 = 8 - 2$. Both are true.`,
              show: { good: above.at([6, 8]), note: "both conditions hold" },
            },
            {
              title: "Option D: (8, 7)",
              say: x`$7 - 2 = 5$, not 8. Out.`,
              show: { miss: above.at([8, 7]), note: "7 − 2 is not 8" },
            },
          ],
          answer: x`(C) $(6, 8) \in R$`,
          exam: [
            x`We need $b > 6$ and $a = b - 2$.`,
            x`For $(6,8)$: $8 > 6$ and $6 = 8 - 2$. Both hold. Answer: **(C)**`,
          ],
        },
      ],
    },
  ],
};

export { items };
