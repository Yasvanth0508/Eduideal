import type { Sum } from "../../lib/types";

const x = String.raw;

/** Things to play with, drawn by labs.tsx. */
export type LabName =
  | "arrows"
  | "loops"
  | "back"
  | "short"
  | "rooms"
  | "remainder"
  | "function"
  | "one"
  | "line"
  | "onto"
  | "sets"
  | "proof"
  | "finite"
  | "both"
  | "count"
  | "equal"
  | "chain"
  | "inverse";

export interface Idea {
  id: string;
  title: string;
  /** Everyday picture of the idea. */
  hook: string;
  say: string[];
  /** The definition of the book, in signs. */
  tex: string;
  lab: LabName;
  /** What to try in the lab. */
  play: string;
  check: { ask: string; options: string[]; right: number; why: string };
  examples: Sum["n"][];
  extra?: boolean;
}
export interface Room {
  id: "relations" | "functions" | "mixed";
  exercise: string;
  name: string;
  about: string;
  ideas: Idea[];
}

export const rooms: Room[] = [
  {
    id: "relations",
    exercise: "1.1",
    name: "Relations",
    about: "Arrows inside one set: loops, ways back and short cuts",
    ideas: [
      {
        id: "arrows",
        title: "A relation is a choice of arrows",
        hook: "Think of a class. Draw an arrow from a to b whenever “a is a friend of b” is true. The finished drawing is the relation.",
        say: [
          x`$A \times A$ contains ==all== pairs $(a, b)$ with a and b from A. A relation R picks some of them. If $(a, b)$ is picked, we say “a is related to b” and write $a\,R\,b$.`,
          "Pick nothing: **empty relation**. Pick everything: **universal relation**.",
        ],
        tex: x`R \subset A \times A, \qquad a\,R\,b \iff (a, b) \in R`,
        lab: "arrows",
        play: "Choose a rule and watch the arrows. Then open the table: each dot is one arrow.",
        check: {
          ask: x`A has 4 elements. How many pairs does the universal relation on A have?`,
          options: ["4", "8", "16"],
          right: 2,
          why: x`It is all of $A \times A$, and that has $4 \times 4 = 16$ pairs.`,
        },
        examples: [1],
      },
      {
        id: "loops",
        title: "Reflexive: everybody has a loop",
        hook: "Everybody can look into a mirror and see himself.",
        say: [
          x`R is **reflexive** when ==every== element is related to itself. In the drawing each element has a loop. In the table the whole diagonal is filled.`,
          "One missing loop is enough to destroy it.",
        ],
        tex: x`(a, a) \in R \quad \text{for every } a \in A`,
        lab: "loops",
        play: "Two loops are missing. Repair the relation: tap an element twice.",
        check: {
          ask: x`$A = \{1, 2, 3\}$ and $R = \{(1,1), (2,2), (1,2)\}$. Is R reflexive?`,
          options: ["Yes", "No, (3, 3) is missing", "No, (2, 1) is missing"],
          right: 1,
          why: x`Every element of A needs its loop, also 3. The pair $(2, 1)$ has to do with symmetric.`,
        },
        examples: [2, 4],
      },
      {
        id: "back",
        title: "Symmetric: every arrow has a way back",
        hook: "If you sit next to me, then I sit next to you. But if you are my father, I am not your father.",
        say: [
          x`R is **symmetric** when for each arrow $a \to b$ there is also $b \to a$. In the table the dots are a ==mirror picture== at the diagonal.`,
          "Loops are their own way back. They never disturb.",
        ],
        tex: x`(a, b) \in R \ \Rightarrow\ (b, a) \in R`,
        lab: "back",
        play: "Some arrows are one-way streets. Add the ways back.",
        check: {
          ask: "Which relation is symmetric?",
          options: [
            "a is taller than b",
            "a is a brother of b",
            "a is a cousin of b",
          ],
          right: 2,
          why: "If a is a cousin of b, then b is a cousin of a. “Brother” fails when b is a girl.",
        },
        examples: [3, 4],
      },
      {
        id: "short",
        title: "Transitive: every chain has a short cut",
        hook: "Train from Chennai to Vellore, then from Vellore to Bengaluru. Transitive means: there is also a direct train from Chennai to Bengaluru.",
        say: [
          x`R is **transitive** when each chain $a \to b \to c$ comes with the direct arrow $a \to c$.`,
          x`Two traps. ==No chain at all?== Then nothing is broken and R is transitive. And $a \to b \to a$ is a chain too: its short cut is the loop $(a, a)$.`,
        ],
        tex: x`(a, b) \in R \text{ and } (b, c) \in R \ \Rightarrow\ (a, c) \in R`,
        lab: "short",
        play: "Find the chains without a short cut and add the direct arrows.",
        check: {
          ask: x`$R = \{(1, 2)\}$ on $\{1, 2, 3\}$. Is R transitive?`,
          options: [
            "Yes, there is no chain",
            "No, (1, 3) is missing",
            "No, (1, 1) is missing",
          ],
          right: 0,
          why: "After 1 → 2 no arrow goes on from 2. There is no chain, so nothing can be missing.",
        },
        examples: [3, 4],
      },
      {
        id: "rooms",
        title: "Equivalence relation: all three together",
        hook: "Sort your clothes into drawers: “lies in the same drawer” is an equivalence relation.",
        say: [
          "An **equivalence relation** is reflexive, symmetric **and** transitive.",
          x`The magic: it always sorts the set into ==separate rooms==. Inside a room everybody is related to everybody. Between two rooms there is no arrow.`,
        ],
        tex: x`\text{equivalence} = \text{reflexive} + \text{symmetric} + \text{transitive}`,
        lab: "rooms",
        play: "Add arrows until all three lamps are green. Then the rooms appear.",
        check: {
          ask: "Which one is an equivalence relation?",
          options: [
            "a is not older than b",
            "a lives near b",
            "a and b were born in the same year",
          ],
          right: 2,
          why: "“Same year” is a same-something relation. “Not older” has no way back, “near” has no short cut.",
        },
        examples: [2, 5, 18, 19, 21],
      },
      {
        id: "remainder",
        title: "Equivalence classes: the rooms have names",
        hook: "The days of a month fall into 7 rooms: all Mondays, all Tuesdays, … Two days are in one room when their dates differ by a multiple of 7.",
        say: [
          x`The **class** $[a]$ is the room in which a lives: all elements related to a. Any member can give the room its name. For n = 3: $[1] = [4] = [7]$.`,
          x`Every element is in ==exactly one== room. The rooms do not overlap and together they give the whole set. This is called a **partition**.`,
        ],
        tex: x`[a] = \{b \in A : b\,R\,a\}`,
        lab: "remainder",
        play: "Change n. The numbers move into n rooms, one for each remainder.",
        check: {
          ask: x`On $\mathbf{Z}$ let a R b when 3 divides $a - b$. Which class is $[7]$?`,
          options: ["[0]", "[1]", "[2]"],
          right: 1,
          why: x`$7 - 1 = 6$ is divisible by 3. So 7 lives in the room of 1.`,
        },
        examples: [5, 6, 20],
      },
    ],
  },
  {
    id: "functions",
    exercise: "1.2",
    name: "Functions",
    about: "Arrows from one set to another: no clash, nobody left alone",
    ideas: [
      {
        id: "function",
        title: "A function sends out exactly one arrow",
        hook: "Every student has exactly one roll number. Not two, and not none.",
        say: [
          x`$f : A \to B$ gives ==each== element of A ==exactly one== image in B. A is the **domain**, B is the **co-domain**. The images that really occur form the **range**.`,
          "All rules are about the left side. On the right side anything may happen: an element can be hit twice or never. This is what the next ideas are about.",
        ],
        tex: x`f : A \to B, \qquad \text{range} = \{f(x) : x \in A\} \subset B`,
        lab: "function",
        play: "Tap an element of A, then its image in B. Try to break the rule. You cannot: a new arrow replaces the old one.",
        check: {
          ask: x`$f : \{1, 2, 3\} \to \{4, 5, 6, 7\}$ with $f(1) = 4, f(2) = 4, f(3) = 6$. What is the range?`,
          options: ["{4, 5, 6, 7}", "{4, 6}", "{1, 2, 3}"],
          right: 1,
          why: "Only 4 and 6 are images. {4, 5, 6, 7} is the co-domain.",
        },
        examples: [7],
      },
      {
        id: "one",
        title: "One-one: no two share an image",
        hook: "Cinema seats: two people never get the same seat.",
        say: [
          "f is **one-one** (injective) when different inputs have different images. If two inputs share an image, f is **many-one**.",
          x`For the proof we start from the other end: ==suppose the images are equal, and show that the inputs are equal.==`,
        ],
        tex: x`f(x_1) = f(x_2) \ \Rightarrow\ x_1 = x_2`,
        lab: "one",
        play: "Move the arrows until no two of them meet.",
        check: {
          ask: x`Which line proves that $f(x) = 5x$ is one-one?`,
          options: [
            x`$x_1 = x_2 \Rightarrow 5x_1 = 5x_2$`,
            x`$5x_1 = 5x_2 \Rightarrow x_1 = x_2$`,
            x`$f(1) = 5,\ f(2) = 10$`,
          ],
          right: 1,
          why: "Start with equal images. The first line is true for every function and proves nothing. Two examples are not a proof.",
        },
        examples: [7, 8, 14, 26],
      },
      {
        id: "line",
        title: "The horizontal line test",
        hook: "Lay a ruler flat on the graph and move it up and down.",
        say: [
          x`Each height y is a possible image. Where the line meets the graph, there sits an input with this image.`,
          "Never more than one meeting point: ==one-one==. At least one meeting point at every height of the co-domain: ==onto==. Exactly one everywhere: ==bijective==.",
        ],
        tex: x`\text{meeting points} \ \begin{cases} \le 1 & \text{one-one} \\ \ge 1 & \text{onto} \\ = 1 & \text{bijective} \end{cases}`,
        lab: "line",
        play: "Choose a function and slide the line. The line is yellow when it meets the graph more than once and red when it meets nothing.",
        check: {
          ask: x`A horizontal line meets the graph of $f : \mathbf{R} \to \mathbf{R}$ three times. What is certain?`,
          options: ["f is not one-one", "f is not onto", "f is not a function"],
          right: 0,
          why: "Three inputs have the same image. A graph fails to be a function only when an upright line meets it more than once.",
        },
        examples: [9, 11],
      },
      {
        id: "onto",
        title: "Onto: nobody in B is left alone",
        hook: "A teacher shares out all jobs in the class. Onto means: no job is left without a student.",
        say: [
          x`f is **onto** (surjective) when ==every== element of B is the image of some x. Then the range is the whole co-domain.`,
          x`For the proof take any y, solve $f(x) = y$ for x, and check that x belongs to the domain.`,
        ],
        tex: x`\text{for every } y \in B \text{ there is } x \in A \text{ with } f(x) = y`,
        lab: "onto",
        play: "Give every element of B at least one arrow.",
        check: {
          ask: "f goes from a set with 3 elements to a set with 4 elements. Can f be onto?",
          options: ["Yes", "Only if it is one-one", "No"],
          right: 2,
          why: "Three arrows can hit at most three elements. One is always left alone.",
        },
        examples: [10, 13],
      },
      {
        id: "sets",
        title: "The sets decide, not the rule",
        hook: "The same key opens one door and not the other.",
        say: [
          x`$f(x) = x^2$ is neither one-one nor onto on $\mathbf{R}$. Allow only $x \ge 0$, and it becomes one-one. Allow only $y \ge 0$ as co-domain, and it becomes onto.`,
          "So always ==read domain and co-domain first==.",
        ],
        tex: x`\text{function} = \text{domain} + \text{co-domain} + \text{rule}`,
        lab: "sets",
        play: x`Keep the rule and change the two sets. Can you make $x^2$ bijective?`,
        check: {
          ask: x`$f(x) = 2x$ is bijective as a function …`,
          options: [
            x`$\mathbf{N} \to \mathbf{N}$`,
            x`$\mathbf{Z} \to \mathbf{Z}$`,
            x`$\mathbf{R} \to \mathbf{R}$`,
          ],
          right: 2,
          why: x`For $y = 1$ we need $x = \frac{1}{2}$. Only $\mathbf{R}$ has it.`,
        },
        examples: [8, 9, 25],
      },
      {
        id: "proof",
        title: "Bijective: the two-part proof",
        hook: "Two questions, two short proofs. The frame is always the same.",
        say: [
          "f is **bijective** when it is one-one **and** onto.",
          "The proof under the graph writes itself for every line. Learn the frame, not the numbers.",
        ],
        tex: x`\text{bijective} = \text{one-one} + \text{onto}`,
        lab: "proof",
        play: "Move a and b. Which lines change, and which stay? What happens at a = 0?",
        check: {
          ask: x`In the proof that $f(x) = 3 - 4x$ is onto, which x do we use?`,
          options: [
            x`$x = 3 - 4y$`,
            x`$x = \frac{3 - y}{4}$`,
            x`$x = \frac{y - 3}{4}$`,
          ],
          right: 1,
          why: x`$y = 3 - 4x$ gives $4x = 3 - y$, so $x = \frac{3 - y}{4}$.`,
        },
        examples: [9, 12],
      },
      {
        id: "finite",
        title: "Finite set to itself: one gives the other",
        hook: "Three chairs and three children. If no two share a chair, no chair is empty. If no chair is empty, no two share.",
        say: [
          x`For a ==finite== set X and $f : X \to X$: one-one gives onto, and onto gives one-one.`,
          x`For infinite sets this is wrong. $f(x) = 2x$ on $\mathbf{N}$ is one-one but not onto.`,
        ],
        tex: x`f : X \to X,\ X \text{ finite}: \quad \text{one-one} \iff \text{onto}`,
        lab: "finite",
        play: "Try to make f one-one but not onto. Or onto but not one-one. It is impossible here.",
        check: {
          ask: x`Where can a function be one-one and still not onto?`,
          options: [
            x`$\{1, 2, 3\} \to \{1, 2, 3\}$`,
            x`$\mathbf{N} \to \mathbf{N}$`,
            "nowhere",
          ],
          right: 1,
          why: x`$\mathbf{N}$ is infinite: $f(x) = x + 1$ is one-one, but 1 is left alone.`,
        },
        examples: [13, 14],
      },
    ],
  },
  {
    id: "mixed",
    exercise: "misc",
    name: "Mixed ideas",
    about:
      "Two relations at once, counting, equal functions, and two extras from the book",
    ideas: [
      {
        id: "both",
        title: "Two relations at once",
        hook: "Same school and same class: two sortings together give a finer sorting.",
        say: [
          x`$R_1 \cap R_2$ keeps the arrows that are in ==both==. If both are equivalence relations, the intersection is one too.`,
          x`$R_1 \cup R_2$ keeps the arrows that are in ==at least one==. It is reflexive and symmetric, but a chain can use one arrow from each. Then the short cut may be missing.`,
        ],
        tex: x`R_1, R_2 \text{ equivalence} \ \Rightarrow\ R_1 \cap R_2 \text{ equivalence}`,
        lab: "both",
        play: "Compare the four drawings. Where does the union break?",
        check: {
          ask: x`$R_1$: the difference is even. $R_2$: the difference is a multiple of 3. What is $R_1 \cap R_2$?`,
          options: [
            "a multiple of 5",
            "a multiple of 6",
            "a multiple of 2 or 3",
          ],
          right: 1,
          why: "Even and a multiple of 3 means a multiple of 6.",
        },
        examples: [18],
      },
      {
        id: "count",
        title: "Counting relations",
        hook: "Every square of the table is a light switch: on or off.",
        say: [
          x`A set with n elements has $n^2$ squares in its table. Each can be on or off. So there are $2^{n^2}$ relations.`,
          "Ask what is ==fixed==. Reflexive: the diagonal is always on. Symmetric: partners are switched together.",
        ],
        tex: x`2^{n^2}, \qquad \text{reflexive: } 2^{n^2 - n}, \qquad \text{symmetric: } 2^{\frac{n(n+1)}{2}}`,
        lab: "count",
        play: "Choose the type and count the free switches.",
        check: {
          ask: "How many reflexive relations are there on a set with 2 elements?",
          options: ["4", "8", "16"],
          right: 0,
          why: x`$2^2 - 2 = 2$ squares are free. So $2^2 = 4$.`,
        },
        examples: [22, 23, 24],
      },
      {
        id: "equal",
        title: "Equal functions",
        hook: "Two roads can look different and still lead every traveller to the same place.",
        say: [
          "Two functions are **equal** when they have the same domain, the same co-domain and the same value at every element.",
          "The formula does not matter. On a small set two different formulas can give the same function.",
        ],
        tex: x`f = g \iff f(a) = g(a) \text{ for every } a \in A`,
        lab: "equal",
        play: "Take away the elements where the ring misses its dot. What is left?",
        check: {
          ask: x`On $A = \{0, 1\}$: are $f(x) = x$ and $g(x) = x^2$ equal?`,
          options: ["Yes", "No, the formulas differ", "Only at 1"],
          right: 0,
          why: x`$0 = 0^2$ and $1 = 1^2$. A has no other elements.`,
        },
        examples: [25],
      },
      {
        id: "chain",
        title: "Composition: one after the other",
        hook: "First socks, then shoes. The order matters.",
        say: [
          x`$gof$ means: first f, then g. The result of f is the input of g.`,
          x`Usually $gof$ and $fog$ are different.`,
        ],
        tex: x`gof(x) = g(f(x))`,
        lab: "chain",
        play: "Tap an element of A and follow its way through both functions.",
        check: {
          ask: x`$f(x) = x + 1$ and $g(x) = 2x$. What is $gof(3)$?`,
          options: ["7", "8", "24"],
          right: 1,
          why: x`First $f(3) = 4$, then $g(4) = 8$. The other order gives 7.`,
        },
        examples: [15, 16],
        extra: true,
      },
      {
        id: "inverse",
        title: "Inverse: turn all arrows round",
        hook: "A phone book finds the number of a person. The inverse finds the person of a number.",
        say: [
          x`Turn every arrow round. Is the result a function again? It works only when ==nobody is hit twice and nobody is left alone==. So f is **invertible** exactly when it is bijective.`,
          x`To find $f^{-1}$, solve $y = f(x)$ for x.`,
        ],
        tex: x`gof = I_X \text{ and } fog = I_Y \ \Rightarrow\ g = f^{-1}`,
        lab: "inverse",
        play: "Turn the arrows round. Then change f until the way back is a function too.",
        check: {
          ask: x`Which function on $\mathbf{R}$ is invertible?`,
          options: [x`$x^2$`, x`$|x|$`, x`$x^3$`],
          right: 2,
          why: "Only the cube is one-one and onto.",
        },
        examples: [17],
        extra: true,
      },
    ],
  },
];
