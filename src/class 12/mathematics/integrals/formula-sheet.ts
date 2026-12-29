import { sheet } from "../shared/exercises";
import { INT } from "./table";

const x = String.raw;
/** Entry with a formula from the table. */
const e = (
  name: string,
  key: keyof typeof INT,
  use = INT[key][1],
  studio?: string,
) => [name, INT[key][0], use, studio] as const;

const table = [
  e("Power", "power"),
  e("One over x", "inv"),
  e("Exponential function", "exp"),
] as const;
const trig = [
  e("Sine", "sin"),
  e("Cosine", "cos"),
  e("Secant squared", "sec2"),
  e("Cosecant squared", "csc2"),
  e("Secant times tangent", "sectan"),
] as const;
const inverse = [
  e("Inverse sine", "asin"),
  e("Inverse tangent", "atan"),
] as const;
const special = [
  e("x² + a² below", "atanA"),
  e("x² − a² below", "logA"),
  e("a² − x² below", "logB"),
] as const;
const specialRoots = [
  e("Root of a² − x² below", "asinA"),
  e("Root of x² + a² below", "rootP"),
  e("Root of x² − a² below", "rootM"),
] as const;
const square = [
  [
    "Complete the square",
    x`x^2+bx+c = \left(x+\frac b2\right)^2+c-\frac{b^2}{4}`,
    "Take half of the number in front of x.",
  ],
] as const;
const roots = [
  e("Root of a² − x²", "R3"),
  e("Root of x² + a²", "R2"),
  e("Root of x² − a²", "R1"),
] as const;
const fractions = [
  [
    "Two brackets",
    x`\frac{px+q}{(x-a)(x-b)} = \frac{A}{x-a}+\frac{B}{x-b}`,
    "Each bracket gets its own fraction.",
    "split-a-fraction",
  ],
  [
    "The same bracket two times",
    x`\frac{px+q}{(x-a)^2} = \frac{A}{x-a}+\frac{B}{(x-a)^2}`,
    "Never forget the first one.",
  ],
  [
    "A square without factors",
    x`\frac{px^2+qx+r}{(x-a)(x^2+bx+c)} = \frac{A}{x-a}+\frac{Bx+C}{x^2+bx+c}`,
    "On top of the square stands Bx + C.",
  ],
] as const;
const mirror = [
  e("From the other side", "mirror"),
  e("Any two borders", "mirror2"),
] as const;
const evenOdd = [e("Odd function", "odd"), e("Even function", "even")] as const;

/** Exercise 7.1. */
export const sheet71 = sheet({
  "What is an integral?": [
    [
      "Backwards",
      x`\frac{d}{dx}F(x) = f(x)\ \Rightarrow\ \int f(x)\,dx = F(x)+C`,
      "Questions 1 to 5: think backwards.",
    ],
    [
      "Find C",
      x`C = q-F(p)`,
      "Question 22: the road goes through the point (p, q).",
      "find-the-constant",
    ],
  ],
  "Powers and e": table,
  Trigonometry: trig,
  "Two easy rules": [
    e("Sum", "sum"),
    [
      "Number in front",
      x`\int k\,f(x)\,dx = k\int f(x)\,dx`,
      "A number may stand in front of the integral.",
    ],
    e("Something simple inside", "inside"),
  ],
});
/** Exercise 7.2. */
export const sheet72 = sheet({
  Substitution: [
    e("New letter", "swap"),
    [
      "Derivative on top",
      x`\int\frac{g'(x)}{g(x)}\,dx = \log|g(x)|+C`,
      "Questions 1, 19, 20, 24 and 38.",
    ],
    e("Straight line inside", "inside", "Questions 6, 16, 21 and 22."),
  ],
  "After the substitution": table,
  "Good to know": [
    e("Tangent squared", "tan2", "Question 21."),
    e("Secant squared", "sec2", "Questions 21, 22 and 25."),
    [
      "Clever way to write 1",
      x`1 = \sin^2x+\cos^2x`,
      "Question 39: split the fraction.",
    ],
  ],
});
/** Exercise 7.3. */
export const sheet73 = sheet({
  "Squares become double angles": [
    [
      "Sine squared",
      x`\sin^2x = \frac{1-\cos 2x}{2}`,
      "Questions 1, 8 and 10.",
    ],
    [
      "Cosine squared",
      x`\cos^2x = \frac{1+\cos 2x}{2}`,
      "Questions 8, 9 and 11.",
    ],
  ],
  "Products become sums": [
    [
      "Sine times cosine",
      x`\sin A\cos B = \frac12\left[\sin(A+B)+\sin(A-B)\right]`,
      "Questions 2 and 6.",
    ],
    [
      "Cosine times cosine",
      x`\cos A\cos B = \frac12\left[\cos(A+B)+\cos(A-B)\right]`,
      "Question 3.",
    ],
    [
      "Sine times sine",
      x`\sin A\sin B = \frac12\left[\cos(A-B)-\cos(A+B)\right]`,
      "Questions 6 and 7.",
    ],
  ],
  "Other useful formulas": [
    e("Always 1", "one", "Questions 4, 5 and 17."),
    e("Tangent squared", "tan2", "Questions 15 and 16."),
    ["Hidden square", x`1+\sin 2x = (\cos x+\sin x)^2`, "Questions 14 and 20."],
    [
      "Double angle",
      x`\cos 2x = \cos^2x-\sin^2x = 1-2\sin^2x`,
      "Questions 13, 18 and 20.",
    ],
  ],
  Table: trig,
});
/** Exercise 7.4. */
export const sheet74 = sheet({
  "Without a root": special,
  "With a root": specialRoots,
  Prepare: [
    ...square,
    [
      "Split the top",
      x`px+q = A\cdot\frac{d}{dx}(ax^2+bx+c)+B`,
      "Questions 18 to 23: one part for substitution, one part for the table.",
    ],
  ],
  "Before the formula": [
    e(
      "New letter",
      "swap",
      "Questions 1 to 9: find the square, for example x⁶ = (x³)².",
    ),
  ],
});
/** Exercise 7.5. */
export const sheet75 = sheet({
  "Split the fraction": fractions,
  "Before you split": [
    [
      "Top too large",
      x`\frac{\text{top}}{\text{below}} = \text{whole part}+\frac{\text{rest}}{\text{below}}`,
      "Questions 6, 12 and 18: divide first.",
    ],
    ["Factorise", x`x^2-a^2 = (x-a)(x+a)`, "Questions 2, 10, 11 and 15."],
  ],
  "Integrate each part": [
    ["Bracket", x`\int\frac{dx}{x-a} = \log|x-a|+C`, "The most common part."],
    [
      "Bracket squared",
      x`\int\frac{dx}{(x-a)^2} = -\frac{1}{x-a}+C`,
      "Questions 8, 9 and 14.",
    ],
    e("Square without factors", "atanA", "Questions 7, 13, 15 and 18."),
  ],
});
/** Exercise 7.6. */
export const sheet76 = sheet({
  "Integration by parts": [
    e("The rule", "parts"),
    [
      "Which one is first?",
      x`\text{inverse}\to\log\to x^n\to\text{trig}\to e^x`,
      "The function that comes first in this list is u.",
    ],
  ],
  "Exponential function": [
    e("Function plus derivative", "ex", "Questions 16 to 20 and 24."),
    [
      "The integral comes back",
      x`I = \dots-k\,I\ \Rightarrow\ (1+k)I = \dots`,
      "Question 21: solve for I.",
    ],
  ],
  "Derivatives you need": [
    [
      "Logarithm",
      x`\frac{d}{dx}\log x = \frac1x`,
      "Questions 4, 5, 6, 14, 15.",
    ],
    [
      "Inverse sine and cosine",
      x`\frac{d}{dx}\sin^{-1}x = \frac{1}{\sqrt{1-x^2}},\quad \frac{d}{dx}\cos^{-1}x = -\frac{1}{\sqrt{1-x^2}}`,
      "Questions 7, 9, 10 and 11.",
    ],
    [
      "Inverse tangent",
      x`\frac{d}{dx}\tan^{-1}x = \frac{1}{1+x^2}`,
      "Questions 8, 13 and 22.",
    ],
  ],
});
/** Exercise 7.7. */
export const sheet77 = sheet({
  "Three roots": roots,
  Prepare: [
    ...square,
    [
      "Square with a minus",
      x`c+bx-x^2 = c+\frac{b^2}{4}-\left(x-\frac b2\right)^2`,
      "Questions 5 and 7.",
    ],
  ],
});
/** Exercise 7.8. */
export const sheet78 = sheet({
  "Definite integral": [
    e(
      "Two borders",
      "border",
      "All questions. Here we need no + C.",
      "area-of-a-power",
    ),
  ],
  Table: [...table, ...trig],
  "With squares": [
    ...inverse,
    e("x² + a² below", "atanA"),
    e("x² − a² below", "logA"),
  ],
  "Two more": [
    e("Tangent", "tan", "Question 7."),
    [
      "Cosecant",
      x`\int\text{cosec}\,x\,dx = \log|\text{cosec}\,x-\cot x|+C`,
      "Question 8.",
    ],
  ],
});
/** Exercise 7.9. */
export const sheet79 = sheet({
  "New borders": [
    [
      "Change the borders, too",
      x`\int_a^bf(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)}f(t)\,dt`,
      "Questions 1 to 9. You need not go back to x.",
    ],
    [
      "Change the direction",
      x`\int_a^bf\,dx = -\int_b^af\,dx`,
      "Question 5: the new borders stand the wrong way round.",
    ],
  ],
  "First fundamental theorem": [
    [
      "Speed of the water",
      x`\frac{d}{dx}\int_0^xf(t)\,dt = f(x)`,
      "Question 10.",
    ],
  ],
  "After the substitution": [
    e("Power", "power"),
    e("Inverse tangent", "atan"),
    e("a² − x² below", "logB", "Question 6."),
    e("Function plus derivative", "ex", "Question 8."),
  ],
});
/** Exercise 7.10. */
export const sheet710 = sheet({
  "Read it from the other side": mirror,
  "Cut into pieces": [
    e("Stop and go on", "split", "Questions 5, 6 and 18: cut at the corner."),
    [
      "Twice the half",
      x`\int_0^{2a}f(x)\,dx = 2\int_0^af(x)\,dx,\ \text{if } f(2a-x) = f(x)`,
      "Questions 14 and 16.",
    ],
    [
      "The halves cancel",
      x`\int_0^{2a}f(x)\,dx = 0,\ \text{if } f(2a-x) = -f(x)`,
      "Question 14.",
    ],
  ],
  "Borders −a and a": evenOdd,
  "A result to know": [
    [
      "Logarithm of sine",
      x`\int_0^{\frac{\pi}{2}}\log\sin x\,dx = -\frac{\pi}{2}\log 2`,
      "Questions 10 and 16.",
    ],
  ],
});
/** Miscellaneous exercise. */
export const sheetMisc7 = sheet({
  "Which way?": [
    e("Substitution", "swap"),
    e("By parts", "parts"),
    e("Function plus derivative", "ex", "Questions 20 and 24."),
  ],
  "Split the fraction": fractions,
  "Definite integral": [
    e("Two borders", "border", undefined, "area-of-a-power"),
    ...mirror,
    e("Odd function", "odd", "Question 34."),
  ],
  "Useful tricks": [
    ["Remove e and log", x`e^{n\log x} = x^n`, "Questions 8, 15 and 16."],
    [
      "Remove roots below",
      x`(\sqrt a-\sqrt b)(\sqrt a+\sqrt b) = a-b`,
      "Questions 2 and 28.",
    ],
    [
      "sin 2x hides a square",
      x`\sin 2x = 1-(\sin x-\cos x)^2`,
      "Questions 27 and 29.",
    ],
  ],
});
