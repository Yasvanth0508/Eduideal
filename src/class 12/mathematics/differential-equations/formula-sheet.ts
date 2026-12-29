import { INT } from "../integrals/table";
import { sheet } from "../shared/exercises";

const x = String.raw;
const e = (name: string, key: keyof typeof INT, use = INT[key][1]) =>
  [name, INT[key][0], use] as const;
const separate = [
  [
    "Separate the variables",
    x`\frac{dy}{dx} = g(x)h(y)\ \Rightarrow\ \int\frac{dy}{h(y)} = \int g(x)\,dx`,
    "All y to one side, all x to the other side.",
  ],
] as const;
const homogeneous = [
  [
    "Test",
    x`F(\lambda x,\lambda y) = F(x,y)`,
    "λ must cancel. Every part has the same total power.",
  ],
  ["Put y = vx", x`\frac{dy}{dx} = v+x\frac{dv}{dx}`, "If y/x is inside."],
  ["Put x = vy", x`\frac{dx}{dy} = v+y\frac{dv}{dy}`, "If x/y is inside."],
] as const;
const linear = [
  [
    "Standard form",
    x`\frac{dy}{dx}+Py = Q`,
    "P and Q depend only on x.",
    "linear-equation",
  ],
  [
    "Integrating factor",
    x`\text{IF} = e^{\int P\,dx}`,
    "No + C is needed here.",
  ],
  [
    "Solution",
    x`y\cdot\text{IF} = \int(Q\cdot\text{IF})\,dx+C`,
    "The left side is the derivative of y · IF.",
  ],
] as const;
const turned = [
  [
    "x is the unknown function",
    x`\frac{dx}{dy}+P_1x = Q_1,\quad\text{IF} = e^{\int P_1\,dy}`,
    "Exchange x and y.",
  ],
] as const;
const logs = [
  [
    "Constant as a logarithm",
    x`\log|y| = \log|x|+\log|C|\ \Rightarrow\ y = Cx`,
    "Useful if all parts are logarithms.",
  ],
  ["Remove log", x`\log u = w\ \Rightarrow\ u = e^w`, "e and log cancel."],
  [
    "Derivative on top",
    x`\int\frac{f'}{f}\,dx = \log|f|+C`,
    "The most common integral in this chapter.",
  ],
] as const;

/** Exercise 9.1. */
export const sheet91 = sheet({
  "Order and degree": [
    [
      "Order",
      x`\text{order} = \text{highest derivative}`,
      "Count the dashes: y″ has the order 2.",
    ],
    [
      "Degree",
      x`\text{degree} = \text{power of the highest derivative}`,
      "Powers of lower derivatives do not count.",
    ],
    [
      "No degree",
      x`\sin(y'),\ \cos(y'),\ e^{y'}`,
      "Questions 1, 4 and 11: a derivative is locked in.",
    ],
  ],
});
/** Exercise 9.2. */
export const sheet92 = sheet({
  "Is it a solution?": [
    [
      "Test",
      x`\text{left side} = \text{right side}`,
      "Find the derivatives and put them in.",
    ],
    [
      "y is not alone",
      x`\frac{d}{dx}g(y) = g'(y)\cdot y'`,
      "Questions 7, 8 and 9: chain rule.",
    ],
    ["Product with y", "(xy)' = y+xy'", "Question 7."],
  ],
  "How many constants?": [
    [
      "General solution",
      x`\text{order } n\ \Rightarrow\ n\text{ constants}`,
      "Question 11.",
    ],
    ["Particular solution", x`0\text{ free constants}`, "Question 12."],
  ],
});
/** Exercise 9.3. */
export const sheet93 = sheet({
  "The method": separate,
  Logarithms: logs,
  "Integrals you need": [
    e("Inverse tangent", "atan", "Questions 6 and 11."),
    e("Inverse sine", "asinA", "Question 2."),
    e("Tangent", "tan", "Question 14."),
    e("Integration by parts", "parts", "Questions 9 and 15."),
  ],
  Growth: [
    [
      "Proportional growth",
      x`\frac{dP}{dt} = kP\ \Rightarrow\ P = P_0e^{kt}`,
      "Questions 20, 21 and 22.",
      "continuous-growth",
    ],
    [
      "Time to reach a goal",
      x`t = T\cdot\frac{\log F}{\log\left(1+\frac{p}{100}\right)}`,
      "Question 22: grows by p % in the time T.",
      "time-to-reach",
    ],
    ["Volume of a ball", x`V = \frac43\pi r^3`, "Question 19."],
  ],
});
/** Exercise 9.4. */
export const sheet94 = sheet({
  "Homogeneous equations": homogeneous,
  "After y = vx": [
    [
      "Separate v and x",
      x`x\frac{dv}{dx} = g(v)\ \Rightarrow\ \int\frac{dv}{g(v)} = \log|x|+C`,
      "v on the right side cancels very often.",
    ],
    ["Go back", x`v = \frac yx`, "At the end write y/x for v."],
  ],
  "Integrals you need": [
    e("Inverse tangent", "atan", "Questions 3 and 11."),
    e("Root with a plus", "rootP", "Question 6."),
    e("a² − x² below", "logB", "Question 5."),
    [
      "Cosecant",
      x`\int\text{cosec}\,v\,dv = \log|\text{cosec}\,v-\cot v|+C`,
      "Question 8.",
    ],
  ],
  Logarithms: logs,
});
/** Exercise 9.5. */
export const sheet95 = sheet({
  "Linear equations": linear,
  "Turned around": turned,
  "Good to know": [
    ["e and log cancel", x`e^{\log u} = u`, "Almost all questions."],
    [
      "Factor from the logarithm",
      x`e^{n\log u} = u^n`,
      "Questions 6, 13, 15 and 19.",
    ],
    e("Integration by parts", "parts", "Questions 1, 5, 6, 7, 9, 10, 16."),
    ["Secant", x`\int\sec x\,dx = \log|\sec x+\tan x|+C`, "Question 4."],
    ["Cotangent", x`\int\cot x\,dx = \log|\sin x|+C`, "Questions 8, 9 and 15."],
  ],
});
/** Miscellaneous exercise. */
export const sheetMisc9 = sheet({
  "Three methods": [...separate, ...homogeneous.slice(1), ...linear.slice(1)],
  "Turned around": turned,
  "Hidden derivatives": [
    ["Product", x`y\,dx+x\,dy = d(xy)`, "Question 15 works like this."],
    [
      "Quotient",
      x`\frac{y\,dx-x\,dy}{y^2} = d\left(\frac xy\right)`,
      "Questions 8 and 13.",
    ],
  ],
  "Good to know": [
    [
      "Sum of inverse tangents",
      x`\tan^{-1}a+\tan^{-1}b = \tan^{-1}\frac{a+b}{1-ab}`,
      "Question 5.",
    ],
    ["Right angle", x`\tan^{-1}1 = \frac{\pi}{4}`, "Questions 6 and 7."],
  ],
});
