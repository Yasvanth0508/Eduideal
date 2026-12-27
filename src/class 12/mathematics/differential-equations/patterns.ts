import type { Pattern } from "../shared/exercises";

const x = String.raw;
const D = x`\frac{dy}{dx}`;

export const patterns91: Pattern[] = [
  {
    name: "Order and degree",
    spot: ["“Find the order and the degree”", "Only powers of derivatives"],
    rule: x`\text{order} = \text{highest derivative},\quad\text{degree} = \text{its power}`,
    example: "$(y''')^2+(y'')^3+(y')^4+y^5 = 0$",
    steps: [
      ["Which derivative is the highest?", "y'''"],
      ["Its number of dashes is the order.", "3"],
      ["Its power is the degree.", "2"],
    ],
    answer: "Order 3, degree 2",
    trap: "Do not take the largest power of the equation. The powers $3$, $4$ and $5$ belong to lower floors.",
    questions: [2, 3, 5, 6, 7, 8, 9, 10, 12],
  },
  {
    name: "A derivative is locked in",
    spot: [x`$\sin(y''')$, $\cos(y')$, $e^{y'}$ or $\log(y')$`],
    rule: x`\text{derivative inside another function}\ \Rightarrow\ \text{no degree}`,
    example: x`$\left(y''\right)^2+\cos(y') = 0$`,
    steps: [
      ["Highest derivative: order.", "y'',\\ \\text{order } 2"],
      ["Is a derivative locked in?", x`\cos(y')`],
      ["Then there is no degree.", x`\text{not defined}`],
    ],
    answer: "Order 2, degree not defined",
    trap: x`$\sin y$ and $\sin x$ are allowed. Only a **derivative** inside is a problem.`,
    questions: [1, 4, 11],
  },
];

export const patterns92: Pattern[] = [
  {
    name: "y is alone: derive and put in",
    spot: ["“Verify that … is a solution”, and $y = \\dots$"],
    rule: x`\text{left side} = \text{right side}`,
    example: "$y = e^x+1$ for $y''-y' = 0$",
    steps: [
      ["First derivative.", "y' = e^x"],
      ["Second derivative.", "y'' = e^x"],
      ["Put both in.", "e^x-e^x = 0"],
    ],
    answer: "It is a solution",
    trap: "Do not solve the equation. You only have to test.",
    questions: [1, 2, 3, 4, 5, 6, 10],
  },
  {
    name: "y is not alone: derive both sides",
    spot: ["$y$ and $x$ are mixed, for example $xy = \\log y+C$"],
    rule: x`(xy)' = y+xy',\quad(\log y)' = \frac{y'}{y}`,
    example: x`$xy = \log y+C$`,
    steps: [
      ["Derivative of both sides.", x`y+xy' = \frac{y'}{y}`],
      ["Multiply with y.", "y^2+xyy' = y'"],
      ["Make y′ free.", x`y' = \frac{y^2}{1-xy}`],
    ],
    answer: "It is a solution",
    trap: "Every $y$ brings the factor $y'$. In question 8 also replace $x$ by the function of $y$.",
    questions: [7, 8, 9],
  },
  {
    name: "Count the constants",
    spot: ["“The number of arbitrary constants …”"],
    rule: x`\text{general}: n,\quad\text{particular}: 0`,
    example: "General solution, order 4",
    steps: [
      ["Each integration brings one constant.", x`4\text{ integrations}`],
      ["General solution.", x`4\text{ constants}`],
      ["Particular solution.", x`0\text{ constants}`],
    ],
    answer: "4 (general), 0 (particular)",
    trap: "Read exactly: **general** or **particular** solution?",
    questions: [11, 12],
  },
];

export const patterns93: Pattern[] = [
  {
    name: "Only x on the right side",
    spot: [x`$${D} = $ a function of $x$ only`],
    rule: x`${D} = g(x)\ \Rightarrow\ y = \int g(x)\,dx+C`,
    example: x`$${D} = \sin^{-1}x$`,
    steps: [
      ["Multiply with dx.", x`dy = \sin^{-1}x\,dx`],
      ["Integrate (by parts).", x`y = x\sin^{-1}x+\sqrt{1-x^2}+C`],
    ],
    answer: x`$y = x\sin^{-1}x+\sqrt{1-x^2}+C$`,
    trap: "This is only an integral. First bring it to a form from chapter 7.",
    questions: [1, 5, 9, 11, 12, 13, 15],
  },
  {
    name: "x and y can be separated",
    spot: ["A product: one part with $x$, one part with $y$"],
    rule: x`\int\frac{dy}{h(y)} = \int g(x)\,dx`,
    example: x`$${D} = (1+x^2)(1+y^2)$`,
    steps: [
      ["All y to the left side.", x`\frac{dy}{1+y^2} = (1+x^2)\,dx`],
      ["Integrate both sides.", x`\tan^{-1}y = x+\frac{x^3}{3}+C`],
    ],
    answer: x`$\tan^{-1}y = x+\frac{x^3}{3}+C$`,
    trap: "$dy$ and $dx$ must stand on **top**, never below.",
    questions: [2, 3, 6, 8, 16, 17, 23],
  },
  {
    name: "Logarithms on both sides",
    spot: ["After integrating, every part is a logarithm"],
    rule: x`\log|y| = \log|x|+\log|C|\ \Rightarrow\ y = Cx`,
    example: x`$y\log y\,dx-x\,dy = 0$`,
    steps: [
      ["Separate.", x`\frac{dy}{y\log y} = \frac{dx}{x}`],
      ["Integrate. The constant is log C.", x`\log|\log y| = \log|x|+\log|C|`],
      ["Remove the logarithm.", x`\log y = Cx`],
    ],
    answer: "$y = e^{Cx}$",
    trap: "$\\log a+\\log b$ is $\\log(ab)$, not $\\log(a+b)$.",
    questions: [4, 7, 10, 14, 18],
  },
  {
    name: "Growth in real life",
    spot: [
      "“increases at the rate of 5 % per year”",
      "“rate of growth is proportional to the number present”",
    ],
    rule: x`\frac{dP}{dt} = kP\ \Rightarrow\ P = P_0e^{kt}`,
    example: "₹1000 at 5 % for 10 years",
    steps: [
      ["Write the sentence as an equation.", x`\frac{dP}{dt} = \frac{P}{20}`],
      ["Solve it.", x`P = 1000\,e^{\frac{t}{20}}`],
      ["Put in the time.", "P = 1000\\,e^{0.5}"],
    ],
    answer: "₹1648",
    trap: "In question 19 the **volume** grows equally fast, not the radius: $\\frac{dV}{dt} = k$.",
    questions: [19, 20, 21, 22],
  },
];

export const patterns94: Pattern[] = [
  {
    name: "Only powers: put y = vx",
    spot: ["$x^2$, $xy$ and $y^2$: every part has the same total power"],
    rule: x`y = vx,\quad${D} = v+x\frac{dv}{dx}`,
    example: "$(x^2-y^2)\\,dx+2xy\\,dy = 0$",
    steps: [
      ["Make the slope free.", x`${D} = \frac{y^2-x^2}{2xy}`],
      ["Put y = vx.", x`v+x\frac{dv}{dx} = \frac{v^2-1}{2v}`],
      ["Take v away and separate.", x`\frac{2v\,dv}{1+v^2} = -\frac{dx}{x}`],
      ["Integrate.", "x(1+v^2) = C"],
      ["Write y/x for v.", "x^2+y^2 = Cx"],
    ],
    answer: "$x^2+y^2 = Cx$",
    trap: "Do not forget to take $v$ to the other side **before** you separate.",
    questions: [1, 2, 3, 4, 5, 6],
  },
  {
    name: "y/x inside sine, cosine or log",
    spot: [x`$\sin\frac yx$, $\cos\frac yx$, $\log\frac yx$`],
    rule: x`y = vx,\quad\sin\frac yx = \sin v`,
    example: x`$x${D}-y+x\sin\frac yx = 0$`,
    steps: [
      ["Make the slope free.", x`${D} = \frac yx-\sin\frac yx`],
      ["Put y = vx. Here v cancels.", x`x\frac{dv}{dx} = -\sin v`],
      ["Separate.", x`\text{cosec}\,v\,dv = -\frac{dx}{x}`],
      ["Integrate.", x`x(\text{cosec}\,v-\cot v) = C`],
    ],
    answer: x`$x\left(1-\cos\frac yx\right) = C\sin\frac yx$`,
    trap: x`If $\frac xy$ is inside (question 10), put $x = vy$ and use $\frac{dx}{dy}$.`,
    questions: [7, 8, 9, 10],
  },
  {
    name: "With a given point",
    spot: ["“$y = 1$ when $x = 1$”"],
    rule: x`\text{first go back to } y,\ \text{then find } C`,
    example: x`$2xy+y^2-2x^2${D} = 0$, $y = 2$ when $x = 1$`,
    steps: [
      ["Put y = vx.", x`x\frac{dv}{dx} = \frac{v^2}{2}`],
      ["Integrate.", x`-\frac{2x}{y} = \log|x|+C`],
      ["Put in the point.", "-1 = 0+C"],
      ["Result.", x`y = \frac{2x}{1-\log|x|}`],
    ],
    answer: x`$y = \frac{2x}{1-\log|x|}$`,
    trap: "$\\log 1 = 0$. And $1+\\log|x|$ can be written as $\\log|ex|$.",
    questions: [11, 12, 13, 14, 15],
  },
  {
    name: "Is it homogeneous?",
    spot: ["“Which of the following is homogeneous?”"],
    rule: x`F(\lambda x,\lambda y) = F(x,y)`,
    example: "$y^2\\,dx+(x^2-xy-y^2)\\,dy = 0$",
    steps: [
      ["Add the powers in each part.", "2,\\ 2,\\ 2,\\ 2"],
      ["All equal? Then yes.", x`\lambda^2\text{ cancels}`],
    ],
    answer: "Homogeneous",
    trap: "A number alone, like $+5$, has the power $0$. It destroys the balance.",
    questions: [16, 17],
  },
];

export const patterns95: Pattern[] = [
  {
    name: "Integrating factor",
    spot: ["$y$ stands alone with a factor: no $y^2$, no $\\sin y$"],
    rule: x`\text{IF} = e^{\int P\,dx},\quad y\cdot\text{IF} = \int(Q\cdot\text{IF})\,dx+C`,
    example: x`$${D}+\frac yx = x^2$`,
    steps: [
      ["Read P and Q.", x`P = \frac1x,\quad Q = x^2`],
      ["Integrating factor.", x`e^{\log x} = x`],
      ["Multiply and integrate.", x`xy = \int x^3\,dx`],
      ["Result.", x`xy = \frac{x^4}{4}+C`],
    ],
    answer: x`$xy = \frac{x^4}{4}+C$`,
    trap: x`In front of $${D}$ must stand **1**. Divide first (questions 5 to 9).`,
    questions: [1, 2, 3, 4, 5, 6, 7, 8, 9, 18],
  },
  {
    name: "Turn it around: x is the unknown",
    spot: ["$y^2$ is in the equation, but $x$ stands alone"],
    rule: x`\frac{dx}{dy}+P_1x = Q_1,\quad\text{IF} = e^{\int P_1\,dy}`,
    example: "$y\\,dx+(x-y^2)\\,dy = 0$",
    steps: [
      ["Divide by y dy.", x`\frac{dx}{dy}+\frac xy = y`],
      ["Integrating factor.", x`e^{\log y} = y`],
      ["Multiply and integrate.", x`xy = \int y^2\,dy`],
      ["Result.", x`xy = \frac{y^3}{3}+C`],
    ],
    answer: x`$x = \frac{y^2}{3}+\frac Cy$`,
    trap: "$P_1$ and $Q_1$ may contain only $y$. Integrate for $y$, not for $x$.",
    questions: [10, 11, 12, 19],
  },
  {
    name: "Linear, with a given point",
    spot: ["“$y = 0$ when $x = 1$” or “passing through the origin”"],
    rule: x`\text{first the general solution, then } C`,
    example: "Slope $= x+y$, through $(0, 0)$",
    steps: [
      ["Standard form.", x`${D}-y = x`],
      ["Integrating factor.", "e^{-x}"],
      ["General solution.", "y = -x-1+Ce^x"],
      ["Put in the point.", "0 = -1+C"],
    ],
    answer: "$x+y+1 = e^x$",
    trap: "Multiply $C$, too, when you divide by the factor: $C$ becomes $Ce^x$.",
    questions: [13, 14, 15, 16, 17],
  },
];

export const patternsMisc9: Pattern[] = [
  {
    name: "Order, degree and testing",
    spot: ["“Find order and degree”", "“Verify that …”"],
    rule: x`\text{highest derivative first}`,
    example: x`$\left(${D}\right)^3-4\left(${D}\right)^2+7y = \sin x$`,
    steps: [
      ["Highest derivative.", D],
      ["Order.", "1"],
      ["Its largest power.", "3"],
    ],
    answer: "Order 1, degree 3",
    trap: "In question 2 do not solve anything. Derive, put in, and compare.",
    questions: [1, 2],
  },
  {
    name: "Remove the constant c",
    spot: ["“Prove that … is the general solution of …”"],
    rule: x`\text{derive},\ \text{find } c,\ \text{put it in}`,
    example: "$x^2-y^2 = c(x^2+y^2)^2$",
    steps: [
      ["Derive both sides.", "x-yy' = 2c(x^2+y^2)(x+yy')"],
      ["Find c from the function.", x`c = \frac{x^2-y^2}{(x^2+y^2)^2}`],
      ["Put it in and sort.", "x^3-3xy^2 = (y^3-3x^2y)y'"],
    ],
    answer: "Proved",
    trap: "At the end no $c$ may be left. This shows that **every** $c$ gives a solution.",
    questions: [3],
  },
  {
    name: "Separate the variables",
    spot: ["$x$ and $y$ stand in different factors"],
    rule: x`\int\frac{dy}{h(y)} = \int g(x)\,dx`,
    example: x`$${D}+\sqrt{\frac{1-y^2}{1-x^2}} = 0$`,
    steps: [
      ["Separate.", x`\frac{dy}{\sqrt{1-y^2}} = -\frac{dx}{\sqrt{1-x^2}}`],
      ["Integrate.", x`\sin^{-1}y = -\sin^{-1}x+C`],
    ],
    answer: x`$\sin^{-1}y+\sin^{-1}x = C$`,
    trap: "In question 12 multiply top and bottom with $e^y$. Then the top is the derivative of the bottom.",
    questions: [4, 5, 6, 7, 12, 13],
  },
  {
    name: "A clever new letter",
    spot: [x`$x-y$ in every bracket, or $\frac xy$ in the exponent`],
    rule: x`t = x-y\ \Rightarrow\ \frac{dt}{dx} = 1-${D}`,
    example: "$(x-y)(dx+dy) = dx-dy$",
    steps: [
      ["Slope with t.", x`${D} = \frac{1-t}{1+t}`],
      ["Equation for t.", x`\frac{dt}{dx} = \frac{2t}{1+t}`],
      ["Integrate.", x`t+\log|t| = 2x+C`],
      ["Go back, and use the point.", x`\log|x-y| = x+y+1`],
    ],
    answer: x`$\log|x-y| = x+y+1$`,
    trap: "Go back to $x$ and $y$ before you put in the given point.",
    questions: [8, 9],
  },
  {
    name: "Integrating factor",
    spot: ["$y$ stands alone, or a turned fraction $\\frac{dx}{dy}$"],
    rule: x`y\cdot\text{IF} = \int(Q\cdot\text{IF})\,dx+C`,
    example: x`$${D}+y\cot x = 4x\,\text{cosec}\,x$`,
    steps: [
      ["Factor.", x`e^{\log\sin x} = \sin x`],
      ["Multiply and integrate.", x`y\sin x = \int 4x\,dx`],
      ["Result.", x`y\sin x = 2x^2+C`],
    ],
    answer: x`$y\sin x = 2x^2-\frac{\pi^2}{2}$`,
    trap: x`Question 10: the bracket is already $${D}$. Turn the fraction around first.`,
    questions: [10, 11, 14, 15],
  },
];
