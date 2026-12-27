import type { Pattern } from "../shared/exercises";

const x = String.raw;

export const patterns21: Pattern[] = [
  {
    name: "Principal value of a positive number",
    spot: ["“Find the principal values”", "A positive number in the bracket"],
    rule: x`\sin^{-1}a = y\ \Leftrightarrow\ \sin y = a`,
    example: x`$\cos^{-1}\dfrac{\sqrt3}{2}$`,
    steps: [
      ["Write the question for the angle.", x`\cos y = \frac{\sqrt3}{2}`],
      ["Remember the table.", x`\cos 30^\circ = \frac{\sqrt3}{2}`],
      ["Write it with π.", x`y = \frac{\pi}{6}`],
    ],
    answer: x`$\dfrac{\pi}{6}$`,
    trap: "For $\\sec$, $\\operatorname{cosec}$ and $\\cot$ turn the number **upside down** first. Then use the table of $\\cos$, $\\sin$ and $\\tan$.",
    questions: [2, 3, 7, 8],
  },
  {
    name: "Principal value of a negative number",
    spot: ["A minus sign in the bracket: $-\\dfrac12$, $-\\sqrt3$, $-1$"],
    rule: x`\begin{aligned}&\sin^{-1}(-a) = -\sin^{-1}a\\ &\cos^{-1}(-a) = \pi-\cos^{-1}a\end{aligned}`,
    example: x`$\cos^{-1}\left(-\dfrac12\right)$`,
    steps: [
      ["Forget the minus sign and find the angle.", x`\cos 60^\circ = \frac12`],
      ["Which family? cos, cot, sec: π minus the angle.", x`180-60 = 120`],
      ["Write it with π.", x`\frac{2\pi}{3}`],
    ],
    answer: x`$\dfrac{2\pi}{3}$`,
    trap: "$\\cos^{-1}\\left(-\\dfrac12\\right)$ is **not** $-\\dfrac{\\pi}{3}$. For cos, cot and sec the answer is never negative.",
    questions: [1, 4, 5, 6, 9, 10],
  },
  {
    name: "Sum of principal values",
    spot: ["Two or three inverse functions with $+$ or $-$"],
    rule: x`\text{angles first, then add}`,
    example: x`$\tan^{-1}\sqrt3-\sec^{-1}(-2)$`,
    steps: [
      ["Find the first angle.", x`\tan^{-1}\sqrt3 = \frac{\pi}{3}`],
      ["Find the second angle.", x`\sec^{-1}(-2) = \frac{2\pi}{3}`],
      ["Calculate.", x`60-120 = -60`],
    ],
    answer: x`$-\dfrac{\pi}{3}$`,
    trap: "Do not look for one formula. Find **each** angle alone. The sum may lie outside every branch.",
    questions: [11, 12, 14],
  },
  {
    name: "Know the branch",
    spot: ["“If $\\sin^{-1}x = y$, then …”", "The options are intervals"],
    rule: x`-\frac{\pi}{2}\le\sin^{-1}x\le\frac{\pi}{2}`,
    example: "$\\sin^{-1}x = y$",
    steps: [
      ["Smallest value.", x`\sin^{-1}(-1) = -\frac{\pi}{2}`],
      ["Largest value.", x`\sin^{-1}1 = \frac{\pi}{2}`],
      ["Do the ends belong to it?", x`\text{yes, so use } \le`],
    ],
    answer: x`$-\dfrac{\pi}{2}\le y\le\dfrac{\pi}{2}$`,
    trap: "For $\\tan^{-1}$ the ends do **not** belong to the branch: use $<$.",
    questions: [13],
  },
];

export const patterns22: Pattern[] = [
  {
    name: "Three times the angle",
    spot: ["$3x-4x^3$, $4x^3-3x$ or $\\dfrac{3a^2x-x^3}{a^3-3ax^2}$"],
    rule: x`\sin 3\theta = 3\sin\theta-4\sin^3\theta`,
    example: x`$\sin^{-1}(3x-4x^3)$`,
    steps: [
      ["Put x equal to the right function.", x`x = \sin\theta`],
      ["Read the formula.", x`3\sin\theta-4\sin^3\theta = \sin 3\theta`],
      ["Cancel and go back.", x`3\theta = 3\sin^{-1}x`],
    ],
    answer: x`$3\sin^{-1}x$`,
    trap: "Check that $3\\theta$ lies in the branch. This is why the question gives an interval for $x$.",
    questions: [1, 2, 7],
  },
  {
    name: "Write in the simplest form",
    spot: [
      "“Write in the simplest form”",
      "Roots like $\\sqrt{1+x^2}$ or $\\sqrt{a^2-x^2}$, or $1\\pm\\cos x$",
    ],
    rule: x`\begin{aligned}&\sqrt{1+x^2}:\ x = \tan\theta\\ &\sqrt{a^2-x^2}:\ x = a\sin\theta\end{aligned}`,
    example: x`$\tan^{-1}\dfrac{x}{\sqrt{a^2-x^2}}$`,
    steps: [
      ["Choose the helping angle.", x`x = a\sin\theta`],
      [
        "Simplify the bracket.",
        x`\frac{a\sin\theta}{a\cos\theta} = \tan\theta`,
      ],
      ["Cancel.", x`\tan^{-1}(\tan\theta) = \theta`],
      ["Go back to x.", x`\theta = \sin^{-1}\frac xa`],
    ],
    answer: x`$\sin^{-1}\dfrac xa$`,
    trap: "Do not stop at $\\theta$. The answer must contain $x$ again.",
    questions: [3, 4, 5, 6],
  },
  {
    name: "Work from the inside to the outside",
    spot: ["Brackets in brackets: $\\tan^{-1}[2\\cos(2\\sin^{-1}\\dots)]$"],
    rule: x`\text{inner bracket first}`,
    example: x`$\tan^{-1}\left[2\cos\left(2\sin^{-1}\dfrac12\right)\right]$`,
    steps: [
      ["Innermost angle.", x`\sin^{-1}\frac12 = 30^\circ`],
      ["Next steps.", x`2\times 30 = 60,\ \ 2\times\frac12 = 1`],
      ["Outside.", x`\tan^{-1}1 = \frac{\pi}{4}`],
    ],
    answer: x`$\dfrac{\pi}{4}$`,
    trap: "$2\\cos\\theta$ is not $\\cos 2\\theta$. Go step by step.",
    questions: [8, 14, 15],
  },
  {
    name: "f⁻¹(f(angle)) outside the branch",
    spot: [
      "$\\sin^{-1}(\\sin\\dots)$, $\\cos^{-1}(\\cos\\dots)$, $\\tan^{-1}(\\tan\\dots)$",
    ],
    rule: x`\begin{aligned}&\sin\theta = \sin(\pi-\theta)\\ &\cos\theta = \cos(2\pi-\theta)\\ &\tan\theta = \tan(\theta-\pi)\end{aligned}`,
    example: x`$\sin^{-1}\left(\sin\dfrac{2\pi}{3}\right)$`,
    steps: [
      ["Is the angle in the branch?", x`120^\circ > 90^\circ:\ \text{no}`],
      ["Find the partner with the same value.", x`180-120 = 60`],
      ["This is the answer.", x`\frac{\pi}{3}`],
    ],
    answer: x`$\dfrac{\pi}{3}$`,
    trap: "Do not simply cancel. $\\dfrac{2\\pi}{3}$ is **wrong** here.",
    questions: [10, 11, 13],
  },
  {
    name: "Tangent of a sum",
    spot: ["$\\tan(\\dots+\\dots)$ with two inverse functions"],
    rule: x`\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}`,
    example: x`$\tan\left(\sin^{-1}\dfrac35+\cot^{-1}\dfrac32\right)$`,
    steps: [
      [
        "Change both angles to tangents.",
        x`\tan A = \frac34,\ \ \tan B = \frac23`,
      ],
      ["Upper part.", x`\frac34+\frac23 = \frac{17}{12}`],
      ["Lower part.", x`1-\frac34\times\frac23 = \frac12`],
      ["Divide.", x`\frac{17}{12}\div\frac12 = \frac{17}{6}`],
    ],
    answer: x`$\dfrac{17}{6}$`,
    trap: "Below the line there is a **minus** sign.",
    questions: [9, 12],
  },
];

export const patternsMisc2: Pattern[] = [
  {
    name: "Take away full or half turns",
    spot: ["Large angles like $\\dfrac{13\\pi}{6}$ or $\\dfrac{7\\pi}{6}$"],
    rule: x`\begin{aligned}&\cos(2\pi+\theta) = \cos\theta\\ &\tan(\pi+\theta) = \tan\theta\end{aligned}`,
    example: x`$\cos^{-1}\left(\cos\dfrac{13\pi}{6}\right)$`,
    steps: [
      ["Change to degrees.", x`13\times 30 = 390`],
      ["Take away a full turn.", x`390-360 = 30`],
      ["In the branch: this is the answer.", x`\frac{\pi}{6}`],
    ],
    answer: x`$\dfrac{\pi}{6}$`,
    trap: "For cos take away $360^\\circ$, for tan $180^\\circ$.",
    questions: [1, 2],
  },
  {
    name: "Prove a sum with right triangles",
    spot: [
      "Fractions like $\\dfrac35$, $\\dfrac{12}{13}$, $\\dfrac{8}{17}$",
      "“Prove that … $+$ … $=$ …”",
    ],
    rule: x`\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}`,
    example: x`$\sin^{-1}\dfrac{8}{17}+\sin^{-1}\dfrac35$`,
    steps: [
      ["Draw both triangles.", x`(8,15,17)\ \text{ and }\ (3,4,5)`],
      [
        "Read the values that you need.",
        x`\tan A = \frac{8}{15},\ \ \tan B = \frac34`,
      ],
      [
        "Use the function of the right side.",
        x`\frac{8}{15}+\frac34 = \frac{77}{60}`,
      ],
      [
        "Finish the formula.",
        x`\frac{77}{60}\div\frac{36}{60} = \frac{77}{36}`,
      ],
    ],
    answer: x`$\tan^{-1}\dfrac{77}{36}$`,
    trap: "Look at the right side: $\\cos^{-1}$ there means use $\\cos(A+B)$, $\\sin^{-1}$ means use $\\sin(A+B)$.",
    questions: [3, 4, 5, 6, 7],
  },
  {
    name: "Prove an identity: replace x",
    spot: [
      "$\\sqrt x$, $\\sqrt{1+x}$, $\\sqrt{1+\\sin x}$",
      "The right side has $\\dfrac12\\cos^{-1}$ or $\\dfrac x2$",
    ],
    rule: x`\begin{aligned}&\sqrt x = \tan\theta\\ &x = \cos 2\theta\end{aligned}`,
    example: x`$\dfrac12\cos^{-1}\left(\dfrac{1-x}{1+x}\right)$`,
    steps: [
      ["Choose the helping angle.", x`x = \tan^2\theta`],
      [
        "Read the formula.",
        x`\frac{1-\tan^2\theta}{1+\tan^2\theta} = \cos 2\theta`,
      ],
      ["Cancel.", x`\frac12\cdot 2\theta = \theta`],
      ["Go back.", x`\theta = \tan^{-1}\sqrt x`],
    ],
    answer: x`$\tan^{-1}\sqrt x$`,
    trap: "Before you take a root, check the sign: $\\cos\\dfrac x2-\\sin\\dfrac x2$ must be positive.",
    questions: [8, 9, 10, 13],
  },
  {
    name: "Solve an equation with inverse functions",
    spot: [
      "“Solve the following equations”",
      "$x$ stands inside $\\tan^{-1}$ or $\\sin^{-1}$",
    ],
    rule: x`\text{one inverse function on each side}`,
    example: x`$\tan^{-1}\dfrac{1-x}{1+x} = \dfrac12\tan^{-1}x$`,
    steps: [
      ["Write the left side with one angle.", x`\frac{\pi}{4}-\theta`],
      ["Set equal and solve for the angle.", x`45\div 1.5 = 30`],
      ["Find x.", x`x = \tan 30^\circ = \frac{1}{\sqrt3}`],
    ],
    answer: x`$x = \dfrac{1}{\sqrt3}$`,
    trap: "Put every result into the **first** equation. In question 14 the value $\\dfrac12$ is false.",
    questions: [11, 12, 14],
  },
];
