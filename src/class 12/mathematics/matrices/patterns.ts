import type { Pattern } from "../shared/exercises";

const x = String.raw;

export const patterns31: Pattern[] = [
  {
    name: "Order and entries",
    spot: [
      "“Write the order”, “number of elements”, “$a_{23}$”",
      "“is a square matrix, if”",
    ],
    rule: x`\text{rows}\times\text{columns}`,
    example: "A matrix with 3 rows and 4 columns",
    steps: [
      ["Count the rows, then the columns.", x`3\times 4`],
      ["Multiply for the number of entries.", x`3\times 4 = 12`],
      [
        "For an entry: down to the row, then right to the column.",
        x`a_{23}:\ \text{row 2, column 3}`,
      ],
    ],
    answer: x`Order $3\times 4$, 12 entries`,
    trap: "$a_{23}$ is **not** $a_{32}$. The first number is always the row.",
    questions: [1, 8],
  },
  {
    name: "Possible orders",
    spot: ["“If a matrix has 24 elements, what are the possible orders?”"],
    rule: x`m\cdot n = N`,
    example: "18 elements",
    steps: [
      ["Find all pairs of factors.", x`1\times 18,\ \ 2\times 9,\ \ 3\times 6`],
      ["Turn the pairs around.", x`6\times 3,\ \ 9\times 2,\ \ 18\times 1`],
    ],
    answer: "6 possible orders",
    trap: "$3\\times 6$ and $6\\times 3$ are **two** different orders. A prime number has only two orders.",
    questions: [2, 3],
  },
  {
    name: "Construct a matrix",
    spot: [
      "“Construct a … matrix whose elements are given by $a_{ij} = \\dots$”",
    ],
    rule: x`a_{ij}:\ \text{put in } i \text{ and } j`,
    example: x`$a_{ij} = 2i-j$`,
    steps: [
      ["Row 1: i = 1, and j = 1, 2, 3, 4.", x`2\times 1-1 = 1`],
      ["Row 2: i = 2.", x`2\times 2-1 = 3`],
      ["Write each number at its place.", x`a_{11} = 1,\ \ a_{21} = 3`],
    ],
    answer: "The full matrix",
    trap: "$i$ is the row, $j$ is the column. Do not change them.",
    questions: [4, 5],
  },
  {
    name: "Equal matrices: find the letters",
    spot: ["Two matrices with $=$ between them, and letters inside"],
    rule: x`a_{ij} = b_{ij}`,
    example: x`$2a-b = 0,\ a-b = -1,\ 2a+c = 5$`,
    steps: [
      ["Begin with a place that has few letters.", x`b = 2a`],
      ["Put it into the next place.", x`a-2a = -1,\ \ a = 1`],
      ["Go on until all letters are found.", x`c = 5-2 = 3`],
    ],
    answer: "$a = 1,\\ b = 2,\\ c = 3$",
    trap: "**Every** place must fit. In question 9 two places want different $x$, so there is no solution.",
    questions: [6, 7, 9],
  },
  {
    name: "Count all matrices",
    spot: ["“number of all possible matrices … with each entry 0 or 1”"],
    rule: x`\text{choices}^{\text{places}}`,
    example: x`$3\times 3$ with entries 0 or 1`,
    steps: [
      ["Count the places.", x`3\times 3 = 9`],
      ["Each place has 2 choices. Multiply.", x`8\times 8\times 8 = 512`],
    ],
    answer: "512",
    trap: "Not $2\\times 9$. Choices are **multiplied**.",
    questions: [10],
  },
];

export const patterns32: Pattern[] = [
  {
    name: "Sum, difference, number in front",
    spot: ["$A+B$, $A-B$, $3A-5B$", "“Compute”, “Simplify”, “verify that”"],
    rule: x`(kA\pm mB)_{ij} = k\,a_{ij}\pm m\,b_{ij}`,
    example: "$3A-C$, first entry: $a_{11} = 2$, $c_{11} = -2$",
    steps: [
      ["Multiply by the number in front.", x`3\times 2 = 6`],
      ["Take the entries from the same place.", x`6-(-2) = 8`],
    ],
    answer: "First entry: 8",
    trap: "Minus a negative number is **plus**.",
    questions: [1, 2, 4, 5, 6],
  },
  {
    name: "Product: row times column",
    spot: ["Two matrices without a sign between them, $AB$, $BA$"],
    rule: x`c_{ij} = \text{row } i\cdot\text{column } j`,
    example: x`Row $(2, 4)$, column $(1, -2)$`,
    steps: [
      ["Check the inner numbers of the orders.", x`2\times 2,\ \ 2\times 2`],
      [
        "Multiply first with first, second with second.",
        x`2\times 1 = 2,\ \ 4\times(-2) = -8`,
      ],
      ["Add.", x`2-8 = -6`],
    ],
    answer: "$-6$",
    trap: "$AB\\ne BA$. Always keep the order.",
    questions: [1, 3, 14, 20],
  },
  {
    name: "Find matrices X and Y",
    spot: ["“Find $X$ and $Y$, if $X+Y = \\dots$”"],
    rule: x`(X+Y)+(X-Y) = 2X`,
    example: "$X+Y = P$, $X-Y = Q$, first entries 7 and 3",
    steps: [
      ["Add the equations: Y goes away.", x`7+3 = 10`],
      ["Halve.", x`\frac{10}{2} = 5`],
      ["Subtract: X goes away. Halve.", x`\frac{7-3}{2} = 2`],
    ],
    answer: "First entries: $X$ has 5, $Y$ has 2",
    trap: "For $2X+3Y$ and $3X+2Y$ first make the same number of $Y$.",
    questions: [7, 8],
  },
  {
    name: "Find letters in an equation",
    spot: [
      "“Find $x$ and $y$, if $2\\begin{bmatrix}\\dots\\end{bmatrix}+\\dots$”",
      "“find $k$ so that”",
    ],
    rule: x`\text{one matrix on each side}`,
    example: x`$2x+3 = 9$ and $2z-3 = 15$`,
    steps: [
      ["Multiply in and add.", x`2x+3,\ \ 2z-3`],
      ["Compare place by place.", x`x = \frac{9-3}{2} = 3`],
      ["Next letter.", x`z = \frac{15+3}{2} = 9`],
    ],
    answer: "$x = 3,\\ z = 9$",
    trap: "Do not divide too early. First make **one** matrix on each side.",
    questions: [9, 10, 11, 12, 17],
  },
  {
    name: "Polynomial of a matrix",
    spot: ["$A^2-5A+6I$, $A^3-6A^2+7A+2I = 0$"],
    rule: x`A^2 = A\cdot A,\quad A^3 = A^2\cdot A`,
    example: x`$A^2-5A+6I$, first row of $A$: $(2, 0, 1)$`,
    steps: [
      ["Square with row times column.", x`2\times 2+0\times 2+1\times 1 = 5`],
      ["Write 5A and 6I.", x`5\times 2 = 10,\ \ 6\times 1 = 6`],
      ["Put them together.", x`5-10+6 = 1`],
    ],
    answer: "First entry: 1",
    trap: "A number alone like 6 must become $6I$. It stands only on the **diagonal**.",
    questions: [15, 16],
  },
  {
    name: "Matrices with sine and cosine",
    spot: [
      "“show that $F(x)F(y) = F(x+y)$”",
      "$\\tan\\dfrac{\\alpha}{2}$ in a matrix",
    ],
    rule: x`\cos(x+y) = \cos x\cos y-\sin x\sin y`,
    example: "$F(x)\\,F(y)$, first entry",
    steps: [
      ["Row times column.", x`\cos x\cos y-\sin x\sin y`],
      ["Read the formula from the right to the left.", x`\cos(x+y)`],
    ],
    answer: "$F(x+y)$",
    trap: "For question 18 write $t$ for $\\tan\\dfrac{\\alpha}{2}$ first.",
    questions: [13, 18],
  },
  {
    name: "Money questions",
    spot: [
      "“Using matrix multiplication, determine how to divide”",
      "“Find the total amount … using matrix algebra”",
    ],
    rule: x`\begin{bmatrix}\text{numbers}\end{bmatrix}\cdot\begin{bmatrix}\text{prices}\end{bmatrix}`,
    example: "₹ 30000 in bonds with 5 % and 7 %, interest ₹ 1800",
    steps: [
      ["Unknown amounts in a row, rates in a column.", x`x,\ \ 30000-x`],
      ["Multiply by 100 and open the bracket.", x`210000-2x = 180000`],
      ["Solve.", x`x = \frac{210000-180000}{2} = 15000`],
    ],
    answer: "₹ 15,000 in each bond",
    trap: "The second amount is $30000-x$, not another free letter.",
    questions: [19, 20],
  },
  {
    name: "Do the orders fit?",
    spot: [
      "Orders with letters: $2\\times n$, $3\\times k$",
      "“will be defined”",
    ],
    rule: x`(m\times n)(n\times p)\to m\times p`,
    example: x`$P: p\times k$, $Y: 3\times k$`,
    steps: [
      ["Product: compare the inner numbers.", x`k = 3`],
      ["Order of the product: outer numbers.", x`p\times k`],
      ["Sum: the orders must be equal.", x`p = n`],
    ],
    answer: "$k = 3,\\ p = n$",
    trap: "A product needs equal **inner** numbers, a sum needs equal **orders**.",
    questions: [21, 22],
  },
];

export const patterns33: Pattern[] = [
  {
    name: "Write the transpose",
    spot: ["“Find the transpose”"],
    rule: x`\text{rows}\to\text{columns}`,
    example: x`$\begin{bmatrix}1 & -1\\ 2 & 3\end{bmatrix}$`,
    steps: [
      ["First row becomes the first column.", x`(1, -1)`],
      ["Second row becomes the second column.", x`(2, 3)`],
    ],
    answer: x`$\begin{bmatrix}1 & 2\\ -1 & 3\end{bmatrix}$`,
    trap: "The diagonal stays. Only the other entries move.",
    questions: [1],
  },
  {
    name: "Verify a rule",
    spot: ["“verify that $(A+B)' = A'+B'$”, “$(AB)' = B'A'$”"],
    rule: x`(A+B)' = A'+B',\quad (AB)' = B'A'`,
    example: "$(AB)' = B'A'$",
    steps: [
      ["Left side: calculate, then turn.", "(AB)'"],
      ["Right side: turn, then calculate.", "B'A'"],
      ["Compare all places.", x`\text{equal}`],
    ],
    answer: "Verified",
    trap: "If $A'$ is given, turn it back first. And $(AB)'$ is **not** $A'B'$.",
    questions: [2, 3, 4, 5],
  },
  {
    name: "Symmetric or skew symmetric?",
    spot: [
      "“Show that the matrix … is symmetric”",
      "“$(A+A')$ is a symmetric matrix”",
    ],
    rule: x`A' = A\ \text{ or }\ A' = -A`,
    example: x`$\begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix}$`,
    steps: [
      ["Look at the diagonal.", x`0,\ \ 0`],
      ["Compare mirror places.", x`-1\ \text{ and }\ 1`],
      ["Opposite signs: skew symmetric.", "A' = -A"],
    ],
    answer: "Skew symmetric",
    trap: "If a number other than 0 stands on the diagonal, the matrix cannot be skew symmetric.",
    questions: [7, 8, 11],
  },
  {
    name: "Split into two parts",
    spot: ["“Express as the sum of a symmetric and a skew symmetric matrix”"],
    rule: x`A = \frac12(A+A')+\frac12(A-A')`,
    example: x`$\begin{bmatrix}3 & 5\\ 1 & -1\end{bmatrix}$, entries 5 and 1`,
    steps: [
      ["Average of both mirror entries.", x`\frac{5+1}{2} = 3`],
      ["Half of the difference.", x`\frac{5-1}{2} = 2`],
      ["Check.", x`3+2 = 5`],
    ],
    answer: x`$\begin{bmatrix}3 & 3\\ 3 & -1\end{bmatrix}+\begin{bmatrix}0 & 2\\ -2 & 0\end{bmatrix}$`,
    trap: "Do not forget the factor $\\dfrac12$ in **both** parts.",
    questions: [9, 10],
  },
  {
    name: "A′A = I with sine and cosine",
    spot: [
      "“verify that $A'A = I$”",
      "“$A+A' = I$, then the value of $\\alpha$ is”",
    ],
    rule: x`\sin^2\alpha+\cos^2\alpha = 1`,
    example: x`$A+A' = I$`,
    steps: [
      ["Add the diagonal.", x`2\cos\alpha = 1`],
      ["Solve.", x`\cos\alpha = \frac12`],
      ["Find the angle.", x`\alpha = \frac{\pi}{3}`],
    ],
    answer: x`$\alpha = \dfrac{\pi}{3}$`,
    trap: "$-\\sin\\alpha$ and $\\sin\\alpha$ change places when you turn the matrix.",
    questions: [6, 12],
  },
];

export const patterns34: Pattern[] = [
  {
    name: "Inverse of each other",
    spot: ["“inverse of each other”"],
    rule: "AB = BA = I",
    example: x`$\begin{bmatrix}2 & 3\\ 1 & 2\end{bmatrix}$ and $\begin{bmatrix}2 & -3\\ -1 & 2\end{bmatrix}$`,
    steps: [
      ["First place of AB.", x`2\times 2+3\times(-1) = 1`],
      ["Second place of AB.", x`2\times(-3)+3\times 2 = 0`],
      ["Test BA too.", "BA = I"],
    ],
    answer: "They are inverse to each other",
    trap: "$AB = BA$ alone is not enough. The product must be $I$.",
    questions: [1],
  },
];

export const patternsMisc3: Pattern[] = [
  {
    name: "Prove symmetric or skew symmetric",
    spot: [
      "“prove that $AB-BA$ is a skew symmetric matrix”",
      "“Show that the matrix $B'AB$ is …”",
    ],
    rule: "(AB)' = B'A'",
    example: "$AB-BA$ with symmetric $A$ and $B$",
    steps: [
      ["Turn the matrix.", "(AB-BA)' = B'A'-A'B'"],
      ["Use A′ = A and B′ = B.", "BA-AB"],
      ["Compare with the beginning.", "-(AB-BA)"],
    ],
    answer: "Skew symmetric",
    trap: "An example is not a proof. Turn the matrix with **letters**.",
    questions: [1, 2, 10],
  },
  {
    name: "Unknown numbers in a product",
    spot: [
      "“For what values of $x$ …”, “Find $x$, if … $= O$”",
      "“satisfy the equation $A'A = I$”",
    ],
    rule: x`\text{multiply, then compare}`,
    example: x`$\begin{bmatrix}6 & 2 & 4\end{bmatrix}\begin{bmatrix}0\\ 2\\ x\end{bmatrix} = O$`,
    steps: [
      ["Multiply from the left to the right.", x`6\times 0+2\times 2 = 4`],
      ["Write the equation.", "4+4x = 0"],
      ["Solve.", "x = -1"],
    ],
    answer: "$x = -1$",
    trap: "$x^2 = 48$ has **two** answers: $+4\\sqrt3$ and $-4\\sqrt3$.",
    questions: [3, 4, 6, 9],
  },
  {
    name: "Find a whole matrix X",
    spot: [
      "“Find the matrix $X$ so that $X\\begin{bmatrix}\\dots\\end{bmatrix} = \\dots$”",
    ],
    rule: x`X = \begin{bmatrix}a & b\\ c & d\end{bmatrix}`,
    example: x`$a+4b = -7$ and $2a+5b = -8$`,
    steps: [
      ["Find the order of X.", x`2\times 2`],
      ["First equation times 2, minus the second one.", x`3b = -14-(-8) = -6`],
      ["Solve.", x`b = \frac{-6}{3} = -2`],
      ["Find a.", x`a = -7+8 = 1`],
    ],
    answer: "First row of $X$: $(1, -2)$",
    trap: "$X$ stands on the **left**. So its rows meet the columns of the other matrix.",
    questions: [8],
  },
  {
    name: "Polynomial or power of a matrix",
    spot: ["“show that $A^2-5A+7I = 0$”", "“$A^2 = A$, then $(I+A)^3-7A$”"],
    rule: x`A^2 = A\cdot A`,
    example: "$A^2 = A$",
    steps: [
      ["Open the bracket.", "I+3A+3A^2+A^3"],
      ["Every power of A is A.", "I+3A+3A+A = I+7A"],
      ["Subtract.", "I+7A-7A = I"],
    ],
    answer: "$I$",
    trap: "The 1 in $(1+a)^3$ becomes $I$, not the number 1.",
    questions: [5, 11],
  },
  {
    name: "Markets, prices and profit",
    spot: [
      "A table with markets and products",
      "“total revenue”, “gross profit”",
    ],
    rule: x`\text{profit} = \text{revenue}-\text{cost}`,
    example: "Market I: 10000, 2000, 18000 pieces",
    steps: [
      ["Revenue: numbers times prices.", x`25000+3000+18000 = 46000`],
      ["Costs: numbers times costs.", x`20000+2000+9000 = 31000`],
      ["Subtract.", x`46000-31000 = 15000`],
    ],
    answer: "₹ 15,000",
    trap: "50 paise is ₹ 0.50.",
    questions: [7],
  },
];
