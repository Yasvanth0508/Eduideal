import { sheet } from "../shared/exercises";

const x = String.raw;
const basic = [
  [
    "Power",
    x`\frac{d}{dx}x^n = nx^{n-1}`,
    "Also for roots: write the root as a power.",
  ],
  [
    "Square root",
    x`\frac{d}{dx}\sqrt x = \frac{1}{2\sqrt x}`,
    "Good to know by heart.",
  ],
] as const;
const trig = [
  [
    "Sine and cosine",
    x`\frac{d}{dx}\sin x = \cos x,\quad \frac{d}{dx}\cos x = -\sin x`,
    "Cosine gives the minus.",
  ],
  [
    "Tangent and cotangent",
    x`\frac{d}{dx}\tan x = \sec^2x,\quad \frac{d}{dx}\cot x = -\text{cosec}^2x`,
    "All functions with “co” give a minus.",
  ],
  [
    "Secant and cosecant",
    x`\frac{d}{dx}\sec x = \sec x\tan x,\quad \frac{d}{dx}\text{cosec}\,x = -\text{cosec}\,x\cot x`,
    "Used in Exercises 5.2 and 5.6.",
  ],
] as const;
const inverse = [
  [
    "Inverse sine and cosine",
    x`\frac{d}{dx}\sin^{-1}x = \frac{1}{\sqrt{1-x^2}},\quad \frac{d}{dx}\cos^{-1}x = -\frac{1}{\sqrt{1-x^2}}`,
    "Only the sign is different.",
  ],
  [
    "Inverse tangent",
    x`\frac{d}{dx}\tan^{-1}x = \frac{1}{1+x^2}`,
    "No root here.",
  ],
] as const;
const exponential = [
  [
    "Exponential function",
    x`\frac{d}{dx}e^x = e^x,\quad \frac{d}{dx}a^x = a^x\log a`,
    "x stands only in the exponent.",
  ],
  ["Logarithm", x`\frac{d}{dx}\log x = \frac1x`, "log means base e."],
] as const;
const rules = [
  [
    "Chain rule",
    x`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}`,
    "Outside first, then the inside. Multiply.",
    "chain-rule",
  ],
  ["Product rule", "(uv)' = u'v+uv'", "Change one factor after the other."],
  [
    "Quotient rule",
    x`\left(\frac uv\right)' = \frac{u'v-uv'}{v^2}`,
    "The minus belongs to v′.",
  ],
] as const;
const logs = [
  ["Power comes down", x`\log(u^v) = v\log u`, "The most important step."],
  [
    "Product and quotient",
    x`\log(ab) = \log a+\log b,\quad \log\frac ab = \log a-\log b`,
    "Many factors become a sum.",
  ],
  [
    "Derivative of log y",
    x`\frac{d}{dx}\log y = \frac1y\cdot\frac{dy}{dx}`,
    "Then multiply with y.",
  ],
] as const;

/** Exercise 5.1. */
export const sheet51 = sheet({
  "Continuous at a place": [
    [
      "Three equal numbers",
      x`\lim_{x\to c^-}f(x) = \lim_{x\to c^+}f(x) = f(c)`,
      "Left limit, right limit and value.",
    ],
    ["Polynomial", x`\lim_{x\to c}p(x) = p(c)`, "Simply put in c."],
    [
      "Inside each other",
      x`\lim_{x\to c}g(f(x)) = g(f(c))`,
      "Questions 31 to 33: no gap inside, no gap outside.",
    ],
  ],
  "Important limits": [
    [
      "Sine over x",
      x`\lim_{x\to 0}\frac{\sin x}{x} = 1`,
      "Questions 23 and 26.",
    ],
    [
      "Between two functions",
      x`-x^2\le x^2\sin\frac1x\le x^2`,
      "Question 24: both outer sides go to 0.",
    ],
  ],
  "Special functions": [
    [
      "Absolute value",
      x`|x| = \begin{cases}x, & x\ge 0\\ -x, & x<0\end{cases}`,
      "Questions 7, 8, 9 and 34.",
    ],
    [
      "Greatest integer",
      x`[x] = n\ \text{ for } n\le x<n+1`,
      "Question 19: round down.",
    ],
  ],
  "Find a letter": [
    [
      "Close the road",
      x`\text{left end} = \text{right end}`,
      "Questions 17, 18 and 26 to 30.",
      "close-the-road",
    ],
  ],
});
/** Exercise 5.2. */
export const sheet52 = sheet({
  "Three rules": rules,
  "Basic derivatives": basic,
  Trigonometry: trig,
  "No derivative": [
    [
      "Derivative at c",
      x`f'(c) = \lim_{h\to 0}\frac{f(c+h)-f(c)}{h}`,
      "Questions 9 and 10: left and right must be equal.",
    ],
    [
      "Differentiable means continuous",
      x`\text{jump}\Rightarrow\text{no derivative}`,
      "Question 10. A corner also has no derivative.",
    ],
  ],
});
/** Exercise 5.3. */
export const sheet53 = sheet({
  "y is not alone": [
    [
      "Factor dy/dx",
      x`\frac{d}{dx}g(y) = g'(y)\cdot\frac{dy}{dx}`,
      "Questions 1 to 8.",
    ],
    [
      "Product with y",
      x`\frac{d}{dx}(xy) = y+x\frac{dy}{dx}`,
      "Product rule. Often forgotten.",
    ],
  ],
  "Good substitutions": [
    [
      "Put x = tan t",
      x`\sin 2t = \frac{2\tan t}{1+\tan^2t},\quad \cos 2t = \frac{1-\tan^2t}{1+\tan^2t}`,
      "Questions 9, 11, 12 and 13.",
    ],
    [
      "Triple angle",
      x`\tan 3t = \frac{3\tan t-\tan^3t}{1-3\tan^2t}`,
      "Question 10.",
    ],
    [
      "Put x = sin t or x = cos t",
      x`\sin 2t = 2\sin t\cos t,\quad \cos 2t = 2\cos^2t-1`,
      "Questions 14 and 15.",
    ],
  ],
  "Inverse functions": [
    ...inverse,
    [
      "Right angle",
      x`\sin^{-1}x+\cos^{-1}x = \frac{\pi}{2}`,
      "Questions 12 and 13.",
    ],
  ],
});
/** Exercise 5.4. */
export const sheet54 = sheet({
  "Exponential function and logarithm": exponential,
  "With something inside": [
    [
      "Exponential function",
      x`\frac{d}{dx}e^{u} = e^{u}\cdot\frac{du}{dx}`,
      "It stays. Then multiply with the derivative of the exponent.",
    ],
    [
      "Logarithm",
      x`\frac{d}{dx}\log u = \frac1u\cdot\frac{du}{dx}`,
      "Derivative of the inside over the inside.",
    ],
  ],
  "Three rules": rules,
  "Inverse functions": inverse,
});
/** Exercise 5.5. */
export const sheet55 = sheet({
  "Work with the logarithm": logs,
  "x below, above, or both": [
    ["x only below", x`\frac{d}{dx}x^a = ax^{a-1}`, "Power rule."],
    ["x only above", x`\frac{d}{dx}a^x = a^x\log a`, "Exponential rule."],
    [
      "x below and above",
      x`\frac{d}{dx}x^x = x^x(1+\log x)`,
      "Take the logarithm.",
    ],
  ],
  "Many factors": [
    ["Three factors", "(uvw)' = u'vw+uv'w+uvw'", "Question 18."],
    [
      "With the logarithm",
      x`\frac{y'}{y} = \frac{u'}{u}+\frac{v'}{v}+\frac{w'}{w}`,
      "Questions 1, 2, 5 and 16.",
    ],
  ],
});
/** Exercise 5.6. */
export const sheet56 = sheet({
  "Parametric form": [
    [
      "Slope from two speeds",
      x`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`,
      "All questions. The part with y stands on top.",
      "two-speeds",
    ],
  ],
  "Half and double angles": [
    [
      "Half angle",
      x`1-\cos\theta = 2\sin^2\frac{\theta}{2},\quad \sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}`,
      "Question 6.",
    ],
    ["Double angle", x`\sin 2t = 2\sin t\cos t`, "Questions 3 and 7."],
    [
      "Triple angle",
      x`\sin 3t = 3\sin t-4\sin^3t,\quad \cos 3t = 4\cos^3t-3\cos t`,
      "Question 7.",
    ],
  ],
  Trigonometry: trig,
  "Inverse functions": [
    [
      "Right angle",
      x`\sin^{-1}t+\cos^{-1}t = \frac{\pi}{2}`,
      "Question 11: x · y is fixed.",
    ],
  ],
});
/** Exercise 5.7. */
export const sheet57 = sheet({
  "Second derivative": [
    [
      "Two times",
      x`\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)`,
      "Also written y″ or y₂.",
    ],
    [
      "Bend",
      x`y''>0:\ \text{bowl},\quad y''<0:\ \text{hat}`,
      "What the second derivative tells.",
    ],
  ],
  "Rules you need": rules,
  Derivatives: [...exponential, inverse[1], trig[0]],
  "Trick for proofs": [
    [
      "Remove fractions first",
      x`(x^2+1)y_1 = 2\tan^{-1}x`,
      "Questions 13 and 17: multiply, then take the derivative again.",
    ],
  ],
});
/** Miscellaneous exercise of chapter 5. */
export const sheetMisc5 = sheet({
  "Three rules": rules,
  "Work with the logarithm": logs,
  "Parametric form": [
    [
      "Slope",
      x`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`,
      "Questions 12 and 17.",
      "two-speeds",
    ],
    [
      "Second derivative",
      x`\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right)\cdot\frac{dt}{dx}`,
      "Question 17: do not forget dt/dx.",
    ],
  ],
  "Inverse functions": [
    ...inverse,
    ["Right angle", x`\sin^{-1}x+\cos^{-1}x = \frac{\pi}{2}`, "Question 13."],
  ],
  "Special steps": [
    [
      "Squares below the root",
      x`1\pm\sin x = \left(\cos\frac x2\pm\sin\frac x2\right)^2`,
      "Question 6.",
    ],
    [
      "Turn the fraction around",
      x`\frac{dy}{dx} = \frac{1}{dx/dy}`,
      "Question 16.",
    ],
    [
      "Cube of the absolute value",
      x`f(x) = |x|^3,\quad f''(x) = 6|x|`,
      "Question 18.",
    ],
  ],
});
