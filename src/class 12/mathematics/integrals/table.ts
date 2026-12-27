const x = String.raw;
export type Pair = [tex: string, say: string];

/** Formulas that the solutions use. */
export const INT = {
  sum: [
    x`\int(f+g)\,dx = \int f\,dx+\int g\,dx`,
    "Integrate every part alone, then add.",
  ],
  power: [
    x`\int x^n\,dx = \frac{x^{n+1}}{n+1}+C`,
    "Make the power 1 larger, and divide by the new power. Not for n = −1.",
  ],
  inv: [x`\int\frac1x\,dx = \log|x|+C`, "The missing case n = −1."],
  exp: [x`\int e^x\,dx = e^x+C`, "The exponential function stays."],
  sin: [x`\int\sin x\,dx = -\cos x+C`, "Careful: here is the minus."],
  cos: [x`\int\cos x\,dx = \sin x+C`, "No minus."],
  sec2: [
    x`\int\sec^2x\,dx = \tan x+C`,
    "Because the derivative of tan x is sec² x.",
  ],
  csc2: [
    x`\int\text{cosec}^2x\,dx = -\cot x+C`,
    "All functions with “co” bring a minus.",
  ],
  sectan: [
    x`\int\sec x\tan x\,dx = \sec x+C`,
    "Because the derivative of sec x is sec x tan x.",
  ],
  asin: [
    x`\int\frac{dx}{\sqrt{1-x^2}} = \sin^{-1}x+C`,
    "1 minus x² below a root.",
  ],
  atan: [x`\int\frac{dx}{1+x^2} = \tan^{-1}x+C`, "1 plus x², without a root."],
  inside: [
    x`\int f(ax+b)\,dx = \frac1aF(ax+b)+C`,
    "Something simple is inside: divide by the number in front of x.",
  ],
  swap: [
    x`\int f(g(x))g'(x)\,dx = \int f(t)\,dt`,
    "Substitution: t = g(x) and dt = g′(x) dx.",
  ],
  atanA: [
    x`\int\frac{dx}{x^2+a^2} = \frac1a\tan^{-1}\frac xa+C`,
    "Sum of squares, no root: inverse tangent.",
  ],
  logA: [
    x`\int\frac{dx}{x^2-a^2} = \frac{1}{2a}\log\left|\frac{x-a}{x+a}\right|+C`,
    "Difference of squares, no root: logarithm.",
  ],
  logB: [
    x`\int\frac{dx}{a^2-x^2} = \frac{1}{2a}\log\left|\frac{a+x}{a-x}\right|+C`,
    "The same with a² first.",
  ],
  asinA: [
    x`\int\frac{dx}{\sqrt{a^2-x^2}} = \sin^{-1}\frac xa+C`,
    "Root with a² − x²: inverse sine.",
  ],
  rootP: [
    x`\int\frac{dx}{\sqrt{x^2+a^2}} = \log\left|x+\sqrt{x^2+a^2}\right|+C`,
    "Root with a plus: logarithm.",
  ],
  rootM: [
    x`\int\frac{dx}{\sqrt{x^2-a^2}} = \log\left|x+\sqrt{x^2-a^2}\right|+C`,
    "Root with a minus: logarithm.",
  ],
  parts: [
    x`\int uv\,dx = u\int v\,dx-\int\left(u'\int v\,dx\right)dx`,
    "First function times integral of the second, minus the integral of (derivative of the first times integral of the second).",
  ],
  ex: [
    x`\int e^x\left[f(x)+f'(x)\right]dx = e^xf(x)+C`,
    "e to the x times a function plus its derivative.",
  ],
  R1: [
    x`\int\sqrt{x^2-a^2}\,dx = \frac x2\sqrt{x^2-a^2}-\frac{a^2}{2}\log\left|x+\sqrt{x^2-a^2}\right|+C`,
    "Root with x² − a².",
  ],
  R2: [
    x`\int\sqrt{x^2+a^2}\,dx = \frac x2\sqrt{x^2+a^2}+\frac{a^2}{2}\log\left|x+\sqrt{x^2+a^2}\right|+C`,
    "Root with x² + a².",
  ],
  R3: [
    x`\int\sqrt{a^2-x^2}\,dx = \frac x2\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac xa+C`,
    "Root with a² − x².",
  ],
  tan: [x`\int\tan x\,dx = -\log|\cos x|+C`, "Also written as log |sec x|."],
  border: [
    x`\int_a^bf(x)\,dx = F(b)-F(a)`,
    "Value at the upper border minus value at the lower border.",
  ],
  mirror: [
    x`\int_0^af(x)\,dx = \int_0^af(a-x)\,dx`,
    "Read the same area from the other side.",
  ],
  mirror2: [
    x`\int_a^bf(x)\,dx = \int_a^bf(a+b-x)\,dx`,
    "The same for any two borders.",
  ],
  split: [
    x`\int_a^bf\,dx = \int_a^cf\,dx+\int_c^bf\,dx`,
    "You may stop at c and then go on.",
  ],
  odd: [
    x`f(-x) = -f(x)\ \Rightarrow\ \int_{-a}^af(x)\,dx = 0`,
    "Odd function: left and right cancel.",
  ],
  even: [
    x`f(-x) = f(x)\ \Rightarrow\ \int_{-a}^af(x)\,dx = 2\int_0^af(x)\,dx`,
    "Even function: both halves are equal.",
  ],
  one: [x`\sin^2x+\cos^2x = 1`, "Sine square plus cosine square is always 1."],
  half: [
    x`\sin^2x = \frac{1-\cos 2x}{2},\quad \cos^2x = \frac{1+\cos 2x}{2}`,
    "A square becomes a double angle.",
  ],
  tan2: [x`\tan^2x = \sec^2x-1`, "Useful, because we can integrate sec² x."],
} satisfies Record<string, Pair>;
