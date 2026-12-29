import type { Pattern } from "../shared/exercises";

const x = String.raw;
const D = x`\frac{dy}{dx}`;

export const patterns51: Pattern[] = [
  {
    name: "One rule: put the number in",
    spot: [
      "“Is $f$ continuous at $x = 3$?” and only **one** rule",
      x`Polynomials, $\sin x$, $\cos x$`,
    ],
    rule: x`\lim_{x\to c}f(x) = f(c)`,
    example: "$f(x) = 2x^2-1$ at $x = 3$",
    steps: [
      ["Name the kind of function.", x`\text{polynomial: no gap}`],
      ["Limit: put in c.", x`2\times 3^2-1 = 17`],
      ["Value: put in c.", "f(3) = 17"],
      ["Compare.", "17 = 17"],
    ],
    answer: "Continuous at $x = 3$",
    trap: "If the lower part of a fraction is 0 at $c$, then $c$ is not in the domain. There is nothing to check at $c$.",
    questions: [1, 2, 3, 4, 20, 21, 22],
  },
  {
    name: "Several rules: check the joints",
    spot: [
      "A large bracket with two or three rules",
      "“Find all points of discontinuity”",
    ],
    rule: x`\lim_{x\to c^-}f(x) = \lim_{x\to c^+}f(x) = f(c)`,
    example: x`$2x+3$ for $x\le 2$ and $2x-3$ for $x>2$`,
    steps: [
      ["Find the places where the rule changes.", "x = 2"],
      ["Left limit: rule of the left side.", x`2\times 2+3 = 7`],
      ["Right limit: rule of the right side.", x`2\times 2-3 = 1`],
      ["Compare all three numbers.", x`7\ne 1`],
    ],
    answer: "Discontinuous at $x = 2$",
    trap: "Look at the sign $\\le$ or $<$. It tells which rule gives the **value** at the joint.",
    questions: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 23, 24, 25],
  },
  {
    name: "Find k, a or b",
    spot: ["“Find the value of $k$ so that $f$ is continuous at …”"],
    rule: x`\text{left end} = \text{right end}`,
    example: x`$kx+1$ for $x\le 5$ and $3x-5$ for $x>5$`,
    steps: [
      ["Left end with the letter.", "5k+1"],
      ["Right end.", x`3\times 5-5 = 10`],
      ["Make them equal and solve.", x`5k+1 = 10,\quad k = \frac95`],
    ],
    answer: x`$k = \frac95$`,
    trap: x`If both parts of a fraction become 0, first use $x = c+h$ and $\frac{\sin h}{h}\to 1$ (question 26). In question 18 no value is possible.`,
    questions: [17, 18, 26, 27, 28, 29, 30],
  },
  {
    name: "Greatest integer [x]",
    spot: ["Square brackets: $[x]$ or $x-[x]$"],
    rule: x`[x] = n\ \text{ for } n\le x<n+1`,
    example: "$x-[x]$ at $x = 2$",
    steps: [
      ["Left of n is [x] = n − 1.", x`2-1 = 1`],
      ["Right of n is [x] = n.", x`2-2 = 0`],
      ["Compare.", x`1\ne 0`],
    ],
    answer: "Discontinuous at every integer",
    trap: "$[1.99]$ is 1, not 2. The greatest integer always rounds **down**.",
    questions: [19],
  },
  {
    name: "One function inside another one",
    spot: [x`“Show that $\cos(x^2)$, $|\cos x|$, $\sin|x|$ is continuous”`],
    rule: x`f(x) = h(g(x))`,
    example: x`$|\cos x|$`,
    steps: [
      ["Name the inside.", x`g(x) = \cos x`],
      ["Name the outside.", "h(t) = |t|"],
      ["Both have no gap.", x`h(g(x))\ \text{has no gap}`],
    ],
    answer: "Continuous for all real $x$",
    trap: "A corner is **not** a gap. $|x|$ is continuous at 0, but not differentiable.",
    questions: [31, 32, 33, 34],
  },
];

export const patterns52: Pattern[] = [
  {
    name: "Peel the onion: chain rule",
    spot: ["A function **inside** another one: brackets, roots, exponents"],
    rule: x`${D} = \frac{dy}{du}\cdot\frac{du}{dx}`,
    example: x`$\sin(x^2+5)$`,
    steps: [
      [
        "Name the outer layer. Take its derivative, keep the inside.",
        x`\cos(x^2+5)`,
      ],
      ["Take the derivative of the inside.", "2x"],
      ["Multiply.", x`2x\cos(x^2+5)`],
    ],
    answer: x`$2x\cos(x^2+5)$`,
    trap: "Do not change the inside while you work on the outside. Three layers give **three** factors.",
    questions: [1, 2, 3, 4, 7, 8],
  },
  {
    name: "Chain rule inside a product or quotient",
    spot: [
      "Two functions multiplied or divided, and each has something inside",
    ],
    rule: x`(uv)' = u'v+uv',\quad \left(\frac uv\right)' = \frac{u'v-uv'}{v^2}`,
    example: x`$\cos x^3\cdot\sin^2(x^5)$`,
    steps: [
      ["Name u and v.", x`u = \cos x^3,\quad v = \sin^2(x^5)`],
      ["Chain rule for u.", x`u' = -3x^2\sin x^3`],
      ["Chain rule for v.", x`v' = 10x^4\sin x^5\cos x^5`],
      ["Put all four into the rule.", "u'v+uv'"],
    ],
    answer: "$u'v+uv'$",
    trap: x`$\sin^2(x^5)$ has three layers: the square, the sine and $x^5$.`,
    questions: [5, 6],
  },
  {
    name: "Show: not differentiable",
    spot: [
      "“Prove that … is not differentiable at $x = 1$”",
      "Absolute value or greatest integer",
    ],
    rule: x`\lim_{h\to 0^-}\frac{f(c+h)-f(c)}{h}\ \ne\ \lim_{h\to 0^+}\frac{f(c+h)-f(c)}{h}`,
    example: "$|x-1|$ at $x = 1$",
    steps: [
      ["Slope from the left (h < 0).", x`\frac{-h}{h} = -1`],
      ["Slope from the right (h > 0).", x`\frac hh = 1`],
      ["Different slopes: a corner.", x`-1\ne 1`],
    ],
    answer: "Not differentiable at $x = 1$",
    trap: "For $[x]$ there is an even shorter way: a function with a jump is never differentiable there.",
    questions: [9, 10],
  },
];

export const patterns53: Pattern[] = [
  {
    name: "y is not alone",
    spot: ["$x$ and $y$ are mixed in one equation"],
    rule: x`\frac{d}{dx}g(y) = g'(y)\cdot${D}`,
    example: "$x^2+xy+y^2 = 100$",
    steps: [
      [
        "Derivative of both sides. Each y brings dy/dx.",
        x`2x+y+x${D}+2y${D} = 0`,
      ],
      ["Parts with dy/dx to one side.", x`(x+2y)${D} = -(2x+y)`],
      ["Divide.", x`${D} = -\frac{2x+y}{x+2y}`],
    ],
    answer: x`$-\frac{2x+y}{x+2y}$`,
    trap: "$xy$ is a **product**. Its derivative has two parts. And the derivative of 100 is 0.",
    questions: [1, 2, 3, 4, 5, 6, 7, 8],
  },
  {
    name: "Inverse function with a long formula",
    spot: [x`$\sin^{-1}\left(\frac{2x}{1+x^2}\right)$ or a similar formula`],
    rule: x`1+x^2:\ x = \tan t,\quad \sqrt{1-x^2}:\ x = \sin t`,
    example: x`$\sin^{-1}\left(\frac{2x}{1+x^2}\right)$`,
    steps: [
      ["Choose the substitution.", x`x = \tan t`],
      ["Use a double angle formula.", x`\frac{2\tan t}{1+\tan^2t} = \sin 2t`],
      ["Short form.", x`y = 2t = 2\tan^{-1}x`],
      ["Derivative.", x`\frac{2}{1+x^2}`],
    ],
    answer: x`$\frac{2}{1+x^2}$`,
    trap: x`If the inverse function does not fit (for example $\sin^{-1}(\cos 2t)$), use $\cos 2t = \sin\left(\frac{\pi}{2}-2t\right)$.`,
    questions: [9, 10, 11, 12, 13, 14, 15],
  },
];

export const patterns54: Pattern[] = [
  {
    name: "e to the power of something",
    spot: [x`$e^{x^3}$, $e^{\sin^{-1}x}$, $\sqrt{e^{\sqrt x}}$`],
    rule: x`\frac{d}{dx}e^u = e^u\cdot\frac{du}{dx}`,
    example: "$e^{x^3}$",
    steps: [
      ["Copy the whole power.", "e^{x^3}"],
      ["Derivative of the exponent.", "3x^2"],
      ["Multiply.", "3x^2e^{x^3}"],
    ],
    answer: "$3x^2e^{x^3}$",
    trap: "Never use the power rule for $e^u$. The exponent does **not** come down.",
    questions: [2, 3, 6, 7],
  },
  {
    name: "Logarithm or a wave outside",
    spot: [
      x`$\log(\log x)$, $\log(\cos e^x)$, $\sin(\tan^{-1}e^{-x})$, $\cos(\log x+e^x)$`,
    ],
    rule: x`\frac{d}{dx}\log u = \frac1u\cdot\frac{du}{dx}`,
    example: x`$\log(\cos e^x)$`,
    steps: [
      ["Outside: 1 over the inside.", x`\frac{1}{\cos e^x}`],
      ["Next layer.", x`-\sin e^x`],
      ["Inner layer.", "e^x"],
      ["Multiply and simplify.", x`-e^x\tan e^x`],
    ],
    answer: x`$-e^x\tan e^x$`,
    trap: "The derivative of $e^{-x}$ is $-e^{-x}$. The minus is often forgotten.",
    questions: [4, 5, 8, 10],
  },
  {
    name: "Quotient with e or log",
    spot: [x`$\frac{e^x}{\sin x}$, $\frac{\cos x}{\log x}$`],
    rule: x`\left(\frac uv\right)' = \frac{u'v-uv'}{v^2}`,
    example: x`$\frac{e^x}{\sin x}$`,
    steps: [
      ["Name both parts.", x`u = e^x,\quad v = \sin x`],
      ["Derivatives.", x`u' = e^x,\quad v' = \cos x`],
      ["Put them in.", x`\frac{e^x\sin x-e^x\cos x}{\sin^2x}`],
      ["Take out the common factor.", x`\frac{e^x(\sin x-\cos x)}{\sin^2x}`],
    ],
    answer: x`$\frac{e^x(\sin x-\cos x)}{\sin^2x}$`,
    trap: "Say where the function is defined: here $\\sin x$ must not be 0.",
    questions: [1, 9],
  },
];

export const patterns55: Pattern[] = [
  {
    name: "Many factors",
    spot: [
      "Three or more brackets multiplied, or a large fraction below a root",
    ],
    rule: x`\log y = \log a+\log b-\log c`,
    example: "$(1+x)(1+x^2)$",
    steps: [
      ["Take the logarithm: a sum.", x`\log(1+x)+\log(1+x^2)`],
      ["Derivative.", x`\frac1y${D} = \frac{1}{1+x}+\frac{2x}{1+x^2}`],
      [
        "Multiply with y.",
        x`${D} = y\left[\frac{1}{1+x}+\frac{2x}{1+x^2}\right]`,
      ],
    ],
    answer: "$(1+x^2)+2x(1+x)$",
    trap: "At the end write the formula of $y$, not the letter $y$.",
    questions: [1, 2, 5, 16, 17, 18],
  },
  {
    name: "x below and above",
    spot: [x`$x^x$, $(\log x)^{\cos x}$, $x^{\sin x}$`],
    rule: x`y = u^v\ \Rightarrow\ \log y = v\log u`,
    example: "$x^x$",
    steps: [
      ["Take the logarithm.", x`\log y = x\log x`],
      ["Derivative with the product rule.", x`\frac1y${D} = \log x+1`],
      ["Multiply with y.", x`${D} = x^x(1+\log x)`],
    ],
    answer: x`$x^x(1+\log x)$`,
    trap: x`Two such powers with a plus between them? Do each one alone. $\log(u+v)$ cannot be split.`,
    questions: [3, 4, 6, 7, 8, 9, 10, 11],
  },
  {
    name: "Equation with exponents",
    spot: ["$x^y = y^x$, $xy = e^{x-y}$, $x^y+y^x = 1$"],
    rule: x`\log(x^y) = y\log x`,
    example: "$xy = e^{x-y}$",
    steps: [
      ["Take the logarithm on both sides.", x`\log x+\log y = x-y`],
      ["Derivative. y brings dy/dx.", x`\frac1x+\frac1y${D} = 1-${D}`],
      ["Solve.", x`${D} = \frac{y(x-1)}{x(y+1)}`],
    ],
    answer: x`$\frac{y(x-1)}{x(y+1)}$`,
    trap: "In $x^y+y^x = 1$ there is a **sum**. Find both derivatives alone. Their sum is 0.",
    questions: [12, 13, 14, 15],
  },
];

export const patterns56: Pattern[] = [
  {
    name: "Two speeds",
    spot: [
      "$x = \\dots$ and $y = \\dots$ with the same letter $t$ or $\\theta$",
    ],
    rule: x`${D} = \frac{dy/dt}{dx/dt}`,
    example: "$x = 2at^2,\\ y = at^4$",
    steps: [
      ["Derivative of x.", x`\frac{dx}{dt} = 4at`],
      ["Derivative of y.", x`\frac{dy}{dt} = 4at^3`],
      ["y above, x below. Cancel.", x`\frac{4at^3}{4at} = t^2`],
    ],
    answer: "$t^2$",
    trap: "The part with $y$ stands on **top**. The answer may contain $t$.",
    questions: [1, 2, 3, 4, 5, 9],
  },
  {
    name: "Simplify with half and double angles",
    spot: [x`$1-\cos\theta$, $\sin 2t$, $\cos 2t$ in the quotient`],
    rule: x`1-\cos\theta = 2\sin^2\frac{\theta}{2},\quad \sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}`,
    example: x`$\frac{-\sin\theta}{1-\cos\theta}$`,
    steps: [
      [
        "Upper part with half angles.",
        x`-2\sin\frac{\theta}{2}\cos\frac{\theta}{2}`,
      ],
      ["Lower part with half angles.", x`2\sin^2\frac{\theta}{2}`],
      ["Cancel.", x`-\cot\frac{\theta}{2}`],
    ],
    answer: x`$-\cot\frac{\theta}{2}$`,
    trap: "In questions 8 and 10 many parts cancel already in $\\frac{dx}{dt}$. Look for them before you divide.",
    questions: [6, 7, 8, 10],
  },
  {
    name: "Multiply x and y first",
    spot: [x`“Show that $${D} = -\frac yx$”`],
    rule: x`xy = \text{fixed number}\ \Rightarrow\ ${D} = -\frac yx`,
    example: "Question 11",
    steps: [
      ["Multiply x and y.", x`xy = \sqrt{a^{\sin^{-1}t+\cos^{-1}t}}`],
      ["The exponent is a fixed number.", x`xy = \sqrt{a^{\frac{\pi}{2}}}`],
      ["Derivative of both sides.", x`y+x${D} = 0`],
    ],
    answer: x`$-\frac yx$`,
    trap: "The derivative of a fixed number is 0, even if it looks complicated.",
    questions: [11],
  },
];

export const patterns57: Pattern[] = [
  {
    name: "Derivative two times",
    spot: ["“Find the second order derivative”"],
    rule: x`\frac{d^2y}{dx^2} = \frac{d}{dx}\left(${D}\right)`,
    example: x`$x^3\log x$`,
    steps: [
      ["First derivative.", x`3x^2\log x+x^2`],
      ["Write it as simple as possible.", x`x^2(1+3\log x)`],
      ["Second derivative.", x`6x\log x+5x`],
      ["Factorise.", x`x(5+6\log x)`],
    ],
    answer: x`$x(5+6\log x)$`,
    trap: "Simplify the first derivative **before** you go on. A mistake there spoils everything.",
    questions: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    name: "Put the derivatives into an equation",
    spot: [x`“Prove that $\frac{d^2y}{dx^2}+y = 0$”`],
    rule: x`y,\ y',\ y''\ \to\ \text{put them in}`,
    example: x`$y = 5\cos x-3\sin x$`,
    steps: [
      ["First derivative.", x`-5\sin x-3\cos x`],
      ["Second derivative.", x`-5\cos x+3\sin x`],
      ["Look for y in it.", "y'' = -y"],
    ],
    answer: "$y''+y = 0$",
    trap: "If the function has $e^y$, solve for $y$ first (question 16).",
    questions: [11, 14, 15, 16],
  },
  {
    name: "Remove the fraction first",
    spot: [x`“Show that $x^2y_2+xy_1+y = 0$”`, x`“… in terms of $y$ alone”`],
    rule: x`(x^2+1)y_1 = 2\tan^{-1}x`,
    example: x`$y = (\tan^{-1}x)^2$`,
    steps: [
      ["First derivative.", x`y_1 = \frac{2\tan^{-1}x}{x^2+1}`],
      ["Multiply with the lower part.", x`(x^2+1)y_1 = 2\tan^{-1}x`],
      [
        "Derivative again: product rule.",
        x`(x^2+1)y_2+2xy_1 = \frac{2}{x^2+1}`,
      ],
      ["Multiply once more.", x`(x^2+1)^2y_2+2x(x^2+1)y_1 = 2`],
    ],
    answer: "Shown",
    trap: "For “$y$ alone” turn the function around: $x = \\cos y$ (question 12).",
    questions: [12, 13, 17],
  },
];

export const patternsMisc5: Pattern[] = [
  {
    name: "Which rule fits?",
    spot: ["“Differentiate” and a mix of powers, roots and inverse functions"],
    rule: x`${D} = \frac{dy}{du}\cdot\frac{du}{dx}`,
    example: "$(3x^2-9x+5)^9$",
    steps: [
      ["Outer layer.", "9(3x^2-9x+5)^8"],
      ["Inner layer.", "6x-9"],
      ["Multiply and simplify.", "27(3x^2-9x+5)^8(2x-3)"],
    ],
    answer: "$27(3x^2-9x+5)^8(2x-3)$",
    trap: "Before you start, look for a short form. Questions 6 and 13 become very easy.",
    questions: [1, 2, 4, 5, 6, 8, 13],
  },
  {
    name: "Exponent with x: logarithm",
    spot: [x`$(5x)^{3\cos 2x}$, $(\log x)^{\log x}$, $x^x+x^a+a^x+a^a$`],
    rule: x`\log(u^v) = v\log u`,
    example: x`$(\log x)^{\log x}$`,
    steps: [
      ["Take the logarithm.", x`\log y = \log x\cdot\log(\log x)`],
      ["Derivative.", x`\frac1y${D} = \frac{\log(\log x)}{x}+\frac1x`],
      [
        "Multiply with y.",
        x`(\log x)^{\log x}\left[\frac1x+\frac{\log(\log x)}{x}\right]`,
      ],
    ],
    answer: x`$(\log x)^{\log x}\left[\frac1x+\frac{\log(\log x)}{x}\right]$`,
    trap: "In question 10 every part needs another rule. Ask first: where is $x$?",
    questions: [3, 7, 9, 10, 11],
  },
  {
    name: "Parameter t",
    spot: ["$x$ and $y$ are given with $t$", x`“Find $\frac{d^2y}{dx^2}$”`],
    rule: x`\frac{d^2y}{dx^2} = \frac{d}{dt}\left(${D}\right)\cdot\frac{dt}{dx}`,
    example: "Question 17",
    steps: [
      ["Slope from two speeds.", x`${D} = \tan t`],
      ["Derivative of the slope for t.", x`\sec^2t`],
      [
        "Multiply with dt/dx.",
        x`\sec^2t\cdot\frac{1}{at\cos t} = \frac{\sec^3t}{at}`,
      ],
    ],
    answer: x`$\frac{\sec^3t}{at}$`,
    trap: x`Do not forget $\frac{dt}{dx}$. The second derivative is **not** $\frac{d^2y/dt^2}{d^2x/dt^2}$.`,
    questions: [12, 17],
  },
  {
    name: "Prove a formula for the slope",
    spot: ["“Prove that $\\frac{dy}{dx} = \\dots$” and $x$, $y$ are mixed"],
    rule: x`\text{make } y \text{ or } x \text{ free first}`,
    example: "Question 14",
    steps: [
      ["Square both sides.", "x^2(1+y) = y^2(1+x)"],
      ["Factorise.", "(x-y)(x+y+xy) = 0"],
      ["Make y free.", x`y = -\frac{x}{1+x}`],
      ["Quotient rule.", x`-\frac{1}{(1+x)^2}`],
    ],
    answer: x`$-\frac{1}{(1+x)^2}$`,
    trap: "In question 16 it is easier to make $x$ free and to find $\\frac{dx}{dy}$.",
    questions: [14, 15, 16, 22],
  },
  {
    name: "Think about the graph",
    spot: [
      "“Does there exist a function …?”",
      "$|x|^3$",
      "A formula from another formula",
    ],
    rule: x`\text{corner}\Rightarrow\text{no derivative}`,
    example: "Question 20",
    steps: [
      ["One absolute value gives one corner.", x`|x|:\ \text{corner at } 0`],
      ["Two corners: add two of them.", "|x|+|x-1|"],
      ["Check the slopes.", x`-2,\ 0,\ 2`],
    ],
    answer: "Yes: $|x|+|x-1|$",
    trap: "$|x|^3$ has **no** corner. It has even a second derivative: $6|x|$.",
    questions: [18, 19, 20, 21],
  },
];
