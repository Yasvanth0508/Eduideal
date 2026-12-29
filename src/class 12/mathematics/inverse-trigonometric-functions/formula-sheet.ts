import { sheet } from "../shared/exercises";

const x = String.raw;
const minus = [
  [
    "sin⁻¹, tan⁻¹, cosec⁻¹",
    x`\sin^{-1}(-a) = -\sin^{-1}a`,
    "The angle gets a minus sign.",
  ],
  [
    "cos⁻¹, cot⁻¹, sec⁻¹",
    x`\cos^{-1}(-a) = \pi-\cos^{-1}a`,
    "Take the angle away from π.",
  ],
] as const;
const table = [
  [
    "Sine",
    x`\sin 30^\circ = \frac12,\quad \sin 45^\circ = \frac{1}{\sqrt2},\quad \sin 60^\circ = \frac{\sqrt3}{2}`,
    "The cosine has the same values from right to left.",
    "wheel-height",
  ],
  [
    "Tangent",
    x`\tan 30^\circ = \frac{1}{\sqrt3},\quad \tan 45^\circ = 1,\quad \tan 60^\circ = \sqrt3`,
    "Height divided by ground.",
    "torch-wall",
  ],
  [
    "Degrees and π",
    x`30^\circ = \frac{\pi}{6},\quad 45^\circ = \frac{\pi}{4},\quad 60^\circ = \frac{\pi}{3}`,
    "180° is π.",
  ],
] as const;
const sums = [
  [
    "Tangent of a sum",
    x`\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}`,
    "For two triangles.",
    "tan-sum",
  ],
  [
    "Tangent of a difference",
    x`\tan(A-B) = \frac{\tan A-\tan B}{1+\tan A\tan B}`,
    "With A = 45°: (1 − tan B)/(1 + tan B).",
  ],
] as const;

/** Exercise 2.1. */
export const sheet21 = sheet({
  "Principal branches": [
    [
      "sin⁻¹",
      x`\left[-\frac{\pi}{2},\frac{\pi}{2}\right]`,
      "For numbers from −1 to 1. Both ends belong to it.",
    ],
    ["cos⁻¹", x`[0,\pi]`, "For numbers from −1 to 1."],
    [
      "tan⁻¹",
      x`\left(-\frac{\pi}{2},\frac{\pi}{2}\right)`,
      "For all numbers. The ends do not belong to it.",
    ],
    ["cot⁻¹", x`(0,\pi)`, "For all numbers."],
    [
      "sec⁻¹",
      x`[0,\pi]-\left\{\frac{\pi}{2}\right\}`,
      "For numbers ≥ 1 or ≤ −1.",
    ],
    [
      "cosec⁻¹",
      x`\left[-\frac{\pi}{2},\frac{\pi}{2}\right]-\{0\}`,
      "For numbers ≥ 1 or ≤ −1.",
    ],
  ],
  "Minus sign in the bracket": minus,
  "Values to know": table,
  "Upside down": [
    [
      "cosec, sec, cot",
      x`\operatorname{cosec}\theta = \frac{1}{\sin\theta},\quad \sec\theta = \frac{1}{\cos\theta},\quad \cot\theta = \frac{1}{\tan\theta}`,
      "Questions 3, 7, 8, 10 and 14.",
    ],
  ],
});

/** Exercise 2.2. */
export const sheet22 = sheet({
  "Replace x": [
    [
      "Root of a² − x²",
      x`x = a\sin\theta`,
      "Then the root is a cos θ. Question 6.",
    ],
    [
      "Root of 1 + x²",
      x`x = \tan\theta`,
      "Then the root is sec θ. Question 3.",
    ],
    ["Fractions with a and x", x`x = a\tan\theta`, "Question 7."],
  ],
  "Three times an angle": [
    ["Sine", x`\sin 3\theta = 3\sin\theta-4\sin^3\theta`, "Question 1."],
    ["Cosine", x`\cos 3\theta = 4\cos^3\theta-3\cos\theta`, "Question 2."],
    [
      "Tangent",
      x`\tan 3\theta = \frac{3\tan\theta-\tan^3\theta}{1-3\tan^2\theta}`,
      "Question 7.",
    ],
  ],
  "Half and double angles": [
    [
      "Half angle",
      x`1-\cos\theta = 2\sin^2\frac{\theta}{2},\quad 1+\cos\theta = 2\cos^2\frac{\theta}{2}`,
      "Questions 3 and 4.",
    ],
    [
      "Double angle with the tangent",
      x`\sin 2A = \frac{2\tan A}{1+\tan^2A},\quad \cos 2A = \frac{1-\tan^2A}{1+\tan^2A}`,
      "Question 9.",
    ],
  ],
  "Sum of two angles": sums,
  "Same value, other angle": [
    ["Sine", x`\sin\theta = \sin(\pi-\theta)`, "Question 10."],
    ["Cosine", x`\cos\theta = \cos(2\pi-\theta)`, "Question 13."],
    ["Tangent", x`\tan\theta = \tan(\theta-\pi)`, "Question 11."],
  ],
  "Minus sign in the bracket": minus,
});

/** Miscellaneous exercise of chapter 2. */
export const sheetMisc2 = sheet({
  "Same value, other angle": [
    ["One full turn", x`\cos(2\pi+\theta) = \cos\theta`, "Question 1."],
    ["Half a turn", x`\tan(\pi+\theta) = \tan\theta`, "Question 2."],
  ],
  "Triangles to know": [
    [
      "Whole sides",
      x`(3,4,5),\quad (5,12,13),\quad (8,15,17)`,
      "Questions 3 to 7.",
    ],
    ["Third side", x`\sin^2A+\cos^2A = 1`, "Pythagoras."],
  ],
  "Sum of two angles": [
    ...sums.slice(0, 1),
    ["Sine", x`\sin(A+B) = \sin A\cos B+\cos A\sin B`, "Question 6."],
    ["Cosine", x`\cos(A+B) = \cos A\cos B-\sin A\sin B`, "Question 5."],
    [
      "Double angle",
      x`\tan 2A = \frac{2\tan A}{1-\tan^2A}`,
      "Questions 3 and 11.",
    ],
  ],
  "Remove roots": [
    [
      "1 ± sin x",
      x`1\pm\sin x = \left(\cos\frac x2\pm\sin\frac x2\right)^2`,
      "Question 9.",
    ],
    [
      "1 ± cos 2θ",
      x`1+\cos 2\theta = 2\cos^2\theta,\quad 1-\cos 2\theta = 2\sin^2\theta`,
      "Question 10: x = cos 2θ.",
    ],
  ],
  "45° minus an angle": [
    [
      "Tangent",
      x`\tan\left(\frac{\pi}{4}-\theta\right) = \frac{1-\tan\theta}{1+\tan\theta}`,
      "Questions 10 and 12.",
    ],
  ],
  Equations: [
    ["tan x = 1", x`x = n\pi+\frac{\pi}{4}`, "Question 11. n is an integer."],
    [
      "Always check",
      x`\text{put } x \text{ into the first equation}`,
      "Question 14.",
    ],
  ],
});
