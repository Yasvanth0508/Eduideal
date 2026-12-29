import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
  withModels,
} from "../shared/exercises";
import type { Story } from "../shared/frames";
import * as sums from "./2d-frames/identities";
import * as values from "./2d-frames/values";
import { cosWheelModel, sinWheelModel } from "./3d-models/stories";

const x = String.raw;
type Fn = "sin" | "cos" | "tan" | "cot" | "sec" | "cosec";
/** Facts about each inverse function. */
const FACTS: Record<
  Fn,
  { tex: string; range: string; words: string; rule: string; place: string }
> = {
  sin: {
    tex: "\\sin",
    range: x`\left[-\frac{\pi}{2},\frac{\pi}{2}\right]`,
    words: "from $-90^\\circ$ to $90^\\circ$",
    rule: x`\sin(-\theta) = -\sin\theta`,
    place: "the **height** of a cabin on a giant wheel with the radius 1",
  },
  cos: {
    tex: "\\cos",
    range: x`[0,\pi]`,
    words: "from $0^\\circ$ to $180^\\circ$",
    rule: x`\cos(\pi-\theta) = -\cos\theta`,
    place:
      "how far a cabin of a giant wheel stands to the **right** (plus) or to the **left** (minus)",
  },
  tan: {
    tex: "\\tan",
    range: x`\left(-\frac{\pi}{2},\frac{\pi}{2}\right)`,
    words: "between $-90^\\circ$ and $90^\\circ$",
    rule: x`\tan(-\theta) = -\tan\theta`,
    place:
      "the **height on a wall** where the light of a torch arrives. The wall is 1 m away",
  },
  cot: {
    tex: "\\cot",
    range: x`(0,\pi)`,
    words: "between $0^\\circ$ and $180^\\circ$",
    rule: x`\cot(\pi-\theta) = -\cot\theta`,
    place:
      "the **place on the ceiling** where the light of a torch arrives. The ceiling is 1 m above",
  },
  sec: {
    tex: "\\sec",
    range: x`[0,\pi]-\left\{\frac{\pi}{2}\right\}`,
    words: "from $0^\\circ$ to $180^\\circ$, without $90^\\circ$",
    rule: x`\sec(\pi-\theta) = -\sec\theta`,
    place: "the **length of a beam** from a torch to a wall that is 1 m away",
  },
  cosec: {
    tex: "\\operatorname{cosec}",
    range: x`\left[-\frac{\pi}{2},\frac{\pi}{2}\right]-\{0\}`,
    words: "from $-90^\\circ$ to $90^\\circ$, without $0^\\circ$",
    rule: x`\operatorname{cosec}(-\theta) = -\operatorname{cosec}\theta`,
    place:
      "the **length of a beam** from a torch to the ceiling that is 1 m above",
  },
};
export const LETTERS: [string, string][] = [
  ["y", "the angle that we look for"],
  [x`\pi`, "in angles: $\\pi = 180^\\circ$"],
];

interface Ask {
  fn: Fn;
  /** The number in the bracket. */
  arg: string;
  /** Its positive partner, if the number is negative. */
  plus?: string;
  /** Angle of the positive number: TeX and degrees. */
  base: [tex: string, degrees: number];
  /** The answer: TeX and degrees. */
  end: [tex: string, degrees: number];
  /** Slider place at the beginning. */
  at: number;
  /** How to remember the table value. */
  hint: string;
}
const odd = (fn: Fn) => fn === "sin" || fn === "tan" || fn === "cosec";
/** Principal value of one number. */
export function principal(ask: Ask): Way {
  const { fn, arg, plus, base, end, at, hint } = ask;
  const { tex, range, words, rule, place } = FACTS[fn];
  const turn: Line[] = plus
    ? [
        [
          "Bring in the minus sign",
          odd(fn)
            ? x`$$${rule}$$
So a minus sign in the value is a minus sign in the angle.
$$${tex}\left(-${base[0]}\right) = -${plus}$$
The angle is $-${base[0]} = ${end[1]}^\circ$. In the picture it is below the ground line.`
            : x`$$${rule}$$
So a minus sign in the value means: take the angle away from $\pi = 180^\circ$.
$$180^\circ-${base[1]}^\circ = ${end[1]}^\circ$$
$$\pi-${base[0]} = ${end[0]}$$`,
          end[1],
        ],
      ]
    : [];
  return solve(
    "Ask for the angle",
    `$${tex}^{-1}$ asks: **which angle** has this value? The angle must lie in the principal branch.`,
    [
      [
        "Write the question",
        x`Let $${tex}^{-1}\left(${arg}\right) = y$. Then
$$${tex}\,y = ${arg}$$`,
        at,
      ],
      ["Principal branch", x`$y$ must lie in $${range}$.`, at],
      [
        "Find the angle",
        plus
          ? odd(fn)
            ? x`$$${tex}\,${base[0]} = ${plus}$$
$$${tex}\left(-${base[0]}\right) = -${plus}$$
So $y = ${end[0]}$, and it lies in the branch.`
            : x`$$${tex}\,${base[0]} = ${plus}$$
$$${tex}\left(\pi-${base[0]}\right) = -${plus}$$
So $y = \pi-${base[0]} = ${end[0]}$, and it lies in the branch.`
          : x`$$${tex}\,${base[0]} = ${arg}$$
So $y = ${end[0]}$, and it lies in the branch.`,
        end[1],
      ],
    ],
    detail(
      [
        [
          x`${tex}^{-1}a = y\ \Leftrightarrow\ ${tex}\,y = a`,
          "The inverse function gives the angle back.",
        ],
        [
          range,
          `Principal branch: the angle must lie here (${words.replaceAll("$", "").replaceAll("^\\circ", "°")}).`,
        ],
        ...(plus
          ? [
              [rule, "This is how a minus sign moves the angle."] as [
                string,
                string,
              ],
            ]
          : []),
      ],
      LETTERS,
      [
        "What does the question mean?",
        `The small $-1$ does **not** mean “one divided by”. It means: go backwards. The value is known, and the **angle** is wanted. In the picture the value is ${place}.`,
        at,
      ],
      [
        "Write it as a normal question",
        x`$$${tex}\,y = ${arg}$$
In words: which angle $y$ has the value $${arg}$?`,
        at,
      ],
      [
        "Which angles are allowed?",
        x`Very many angles have this value. The book allows only one part of the circle, ${words}:
$$y\in ${range}$$
In the picture this part is **green**.`,
        at,
      ],
      [
        "Use the table",
        x`${plus ? "First forget the minus sign. " : ""}${hint}
$$${tex}\,${base[1]}^\circ = ${plus ?? arg}$$
$$${base[1]}^\circ = ${base[0]}$$`,
        plus ? at : end[1],
      ],
      ...turn,
      [
        "Check",
        x`$${end[1]}^\circ$ lies in the green part, and its value is right. So $y = ${end[0]}$.`,
        end[1],
      ],
    ),
  );
}
const value = (n: number, story: Story, ask: Ask): Question => ({
  n,
  ask: x`Find the principal value of $${FACTS[ask.fn].tex}^{-1}\left(${ask.arg}\right)$.`,
  topic: {
    sin: "Wheel: height",
    cos: "Wheel: side way",
    tan: "Torch and wall",
    sec: "Torch and wall",
    cot: "Torch and ceiling",
    cosec: "Torch and ceiling",
  }[ask.fn],
  story,
  ways: [principal(ask)],
  answer: x`$${ask.end[0]}$`,
});

/** Some principal values, and then their sum. */
export function sum(
  terms: {
    ask: string;
    range: string;
    tex: string;
    degrees: number;
    why: string;
  }[],
  add: string,
  small: string[],
  end: string,
  last = "Add",
): Way {
  return solve(
    "Values first",
    "Find each principal value alone. Then calculate with the angles.",
    [
      ...terms.map(({ ask, tex, range, degrees }, i): Line => [
        `Value ${i + 1}`,
        x`$$${ask} = ${tex}$$
It is $${degrees}^\circ$ and lies in $${range}$.`,
        i + 0.95,
      ]),
      [last, `$$${add}$$`, terms.length],
    ],
    detail(
      terms.map(({ ask, tex }): [string, string] => [
        `${ask} = ${tex}`,
        "A principal value.",
      ]),
      LETTERS,
      [
        "The idea",
        "The line looks long, but it has only small parts. Every part with $^{-1}$ is an **angle**. Find the angles one after the other, and turn the child in the picture by each of them.",
        0,
      ],
      ...terms.map(({ ask, tex, degrees, why, range }, i): Line => [
        `Part ${i + 1}`,
        x`${why}
$$${ask} = ${tex}$$
This is $${degrees}^\circ$. The allowed part is $${range}$, so it is right.`,
        i + 0.95,
      ]),
      [
        "Calculate in degrees",
        small.map((line) => `$$${line}$$`).join("\n"),
        terms.length,
      ],
      [
        "Write it with π",
        x`$180^\circ$ is $\pi$. So
$$${add}$$${end ? `\n${end}` : ""}`,
        terms.length,
      ],
    ),
  );
}
const R_SIN = FACTS.sin.range;
const R_COS = FACTS.cos.range;
const R_TAN = FACTS.tan.range;
const R_SEC = FACTS.sec.range;

const list: Question[] = [
  value(1, values.sinMinusHalf, {
    fn: "sin",
    arg: x`-\frac12`,
    plus: x`\frac12`,
    base: [x`\frac{\pi}{6}`, 30],
    end: [x`-\frac{\pi}{6}`, -30],
    at: 60,
    hint: "The sine is one half at $30^\\circ$.",
  }),
  value(2, values.cosRoot, {
    fn: "cos",
    arg: x`\frac{\sqrt3}{2}`,
    base: [x`\frac{\pi}{6}`, 30],
    end: [x`\frac{\pi}{6}`, 30],
    at: 120,
    hint: "$\\dfrac{\\sqrt3}{2}$ is about 0.87. The cosine is so large only for a small angle: $30^\\circ$.",
  }),
  value(3, values.cosecTwo, {
    fn: "cosec",
    arg: "2",
    base: [x`\frac{\pi}{6}`, 30],
    end: [x`\frac{\pi}{6}`, 30],
    at: 75,
    hint: "$\\operatorname{cosec}$ is 1 divided by the sine. The sine of $30^\\circ$ is $\\dfrac12$, and 1 divided by $\\dfrac12$ is 2.",
  }),
  value(4, values.tanMinusRoot, {
    fn: "tan",
    arg: x`-\sqrt3`,
    plus: x`\sqrt3`,
    base: [x`\frac{\pi}{3}`, 60],
    end: [x`-\frac{\pi}{3}`, -60],
    at: 45,
    hint: "$\\sqrt3$ is about 1.73. The tangent is $\\sqrt3$ at $60^\\circ$.",
  }),
  value(5, values.cosMinusHalf, {
    fn: "cos",
    arg: x`-\frac12`,
    plus: x`\frac12`,
    base: [x`\frac{\pi}{3}`, 60],
    end: [x`\frac{2\pi}{3}`, 120],
    at: 30,
    hint: "The cosine is one half at $60^\\circ$.",
  }),
  value(6, values.tanMinusOne, {
    fn: "tan",
    arg: "-1",
    plus: "1",
    base: [x`\frac{\pi}{4}`, 45],
    end: [x`-\frac{\pi}{4}`, -45],
    at: 30,
    hint: "The tangent is 1 at $45^\\circ$: then the height is as large as the way to the wall.",
  }),
  value(7, values.secRoot, {
    fn: "sec",
    arg: x`\frac{2}{\sqrt3}`,
    base: [x`\frac{\pi}{6}`, 30],
    end: [x`\frac{\pi}{6}`, 30],
    at: 60,
    hint: "$\\sec$ is 1 divided by the cosine. The cosine of $30^\\circ$ is $\\dfrac{\\sqrt3}{2}$. Turn it upside down: $\\dfrac{2}{\\sqrt3}$.",
  }),
  value(8, values.cotRoot, {
    fn: "cot",
    arg: x`\sqrt3`,
    base: [x`\frac{\pi}{6}`, 30],
    end: [x`\frac{\pi}{6}`, 30],
    at: 100,
    hint: "$\\cot$ is 1 divided by the tangent. The tangent of $30^\\circ$ is $\\dfrac{1}{\\sqrt3}$. Turn it upside down: $\\sqrt3$.",
  }),
  value(9, values.cosMinusRoot, {
    fn: "cos",
    arg: x`-\frac{1}{\sqrt2}`,
    plus: x`\frac{1}{\sqrt2}`,
    base: [x`\frac{\pi}{4}`, 45],
    end: [x`\frac{3\pi}{4}`, 135],
    at: 45,
    hint: "$\\dfrac{1}{\\sqrt2}$ is about 0.71. The cosine has this value at $45^\\circ$.",
  }),
  value(10, values.cosecMinus, {
    fn: "cosec",
    arg: x`-\sqrt2`,
    plus: x`\sqrt2`,
    base: [x`\frac{\pi}{4}`, 45],
    end: [x`-\frac{\pi}{4}`, -45],
    at: 45,
    hint: "The sine of $45^\\circ$ is $\\dfrac{1}{\\sqrt2}$. Turn it upside down: $\\sqrt2$.",
  }),
  {
    n: 11,
    ask: x`Find the value of $\tan^{-1}(1)+\cos^{-1}\left(-\dfrac12\right)+\sin^{-1}\left(-\dfrac12\right)$.`,
    topic: "Three turns",
    story: sums.three11,
    ways: [
      sum(
        [
          {
            ask: x`\tan^{-1}(1)`,
            tex: x`\frac{\pi}{4}`,
            degrees: 45,
            range: R_TAN,
            why: "Which angle has the tangent 1?",
          },
          {
            ask: x`\cos^{-1}\left(-\frac12\right)`,
            tex: x`\frac{2\pi}{3}`,
            degrees: 120,
            range: R_COS,
            why: "The cosine is $\\dfrac12$ at $60^\\circ$. The minus sign moves the angle to $180^\\circ-60^\\circ$.",
          },
          {
            ask: x`\sin^{-1}\left(-\frac12\right)`,
            tex: x`-\frac{\pi}{6}`,
            degrees: -30,
            range: R_SIN,
            why: "The sine is $\\dfrac12$ at $30^\\circ$. The minus sign turns the angle down.",
          },
        ],
        x`\frac{\pi}{4}+\frac{2\pi}{3}-\frac{\pi}{6} = \frac{3\pi+8\pi-2\pi}{12} = \frac{3\pi}{4}`,
        ["45+120 = 165", "165-30 = 135"],
        "Check: $135^\\circ$ is three times $45^\\circ$.",
      ),
    ],
    answer: x`$\dfrac{3\pi}{4}$`,
  },
  {
    n: 12,
    ask: x`Find the value of $\cos^{-1}\left(\dfrac12\right)+2\sin^{-1}\left(\dfrac12\right)$.`,
    topic: "Three turns",
    story: sums.three12,
    ways: [
      sum(
        [
          {
            ask: x`\cos^{-1}\left(\frac12\right)`,
            tex: x`\frac{\pi}{3}`,
            degrees: 60,
            range: R_COS,
            why: "Which angle has the cosine $\\dfrac12$?",
          },
          {
            ask: x`\sin^{-1}\left(\frac12\right)`,
            tex: x`\frac{\pi}{6}`,
            degrees: 30,
            range: R_SIN,
            why: "Which angle has the sine $\\dfrac12$?",
          },
        ],
        x`\frac{\pi}{3}+2\times\frac{\pi}{6} = \frac{\pi}{3}+\frac{\pi}{3} = \frac{2\pi}{3}`,
        [x`2\times 30 = 60`, "60+60 = 120"],
        "Do not forget the 2 in front of the second part.",
      ),
    ],
    answer: x`$\dfrac{2\pi}{3}$`,
  },
  {
    n: 13,
    ask: x`If $\sin^{-1}x = y$, then`,
    options: [
      x`$0\le y\le\pi$`,
      x`$-\dfrac{\pi}{2}\le y\le\dfrac{\pi}{2}$`,
      x`$0 < y < \pi$`,
      x`$-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$`,
    ],
    topic: "Branch of sin⁻¹",
    story: values.sinRange,
    ways: [
      solve(
        "Principal branch",
        "The question asks for all values that $\\sin^{-1}$ can have.",
        [
          [
            "Remember the branch",
            x`$\sin^{-1} : [-1,1]\to\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$`,
            -90,
          ],
          [
            "Are the ends included?",
            x`$\sin\dfrac{\pi}{2} = 1$ and $\sin\left(-\dfrac{\pi}{2}\right) = -1$. Both ends are values, so the sign is $\le$. This is option (B).`,
            90,
          ],
        ],
        detail(
          [
            [
              x`\sin^{-1} : [-1,1]\to\left[-\frac{\pi}{2},\frac{\pi}{2}\right]`,
              "We may put in numbers from −1 to 1. Angles from −90° to 90° come out.",
            ],
          ],
          [
            ["x", "the height of the cabin, a number from $-1$ to 1"],
            ["y", "the angle of the cabin"],
          ],
          [
            "Look at the wheel",
            "Turn the cabin from the lowest place to the highest place on the right side. It passes **every** height exactly once.",
            -90,
          ],
          [
            "Lowest place",
            x`$-90^\circ = -\dfrac{\pi}{2}$. The height is $-1$.`,
            -90,
          ],
          [
            "Highest place",
            x`$90^\circ = \dfrac{\pi}{2}$. The height is 1.`,
            90,
          ],
          [
            "Compare with the options",
            x`$y$ goes from $-\dfrac{\pi}{2}$ to $\dfrac{\pi}{2}$, and both ends belong to it. In (D) the ends are missing. (A) and (C) belong to $\cos^{-1}$ and $\cot^{-1}$. So (B) is right.`,
            0,
          ],
        ),
      ),
    ],
    answer: x`(B) $-\dfrac{\pi}{2}\le y\le\dfrac{\pi}{2}$`,
  },
  {
    n: 14,
    ask: x`$\tan^{-1}\sqrt3-\sec^{-1}(-2)$ is equal to`,
    options: [
      x`$\pi$`,
      x`$-\dfrac{\pi}{3}$`,
      x`$\dfrac{\pi}{3}$`,
      x`$\dfrac{2\pi}{3}$`,
    ],
    topic: "Two turns",
    story: sums.two14,
    ways: [
      sum(
        [
          {
            ask: x`\tan^{-1}\sqrt3`,
            tex: x`\frac{\pi}{3}`,
            degrees: 60,
            range: R_TAN,
            why: "Which angle has the tangent $\\sqrt3$?",
          },
          {
            ask: x`\sec^{-1}(-2)`,
            tex: x`\frac{2\pi}{3}`,
            degrees: 120,
            range: R_SEC,
            why: "$\\sec y = -2$ means $\\cos y = -\\dfrac12$. The cosine is $\\dfrac12$ at $60^\\circ$, so with the minus sign it is $180^\\circ-60^\\circ$.",
          },
        ],
        x`\frac{\pi}{3}-\frac{2\pi}{3} = -\frac{\pi}{3}`,
        ["60-120 = -60"],
        "This is option (B).",
        "Subtract",
      ),
    ],
    answer: x`(B) $-\dfrac{\pi}{3}$`,
  },
];
export const questions21 = withModels(list, {
  "1": sinWheelModel,
  "5": cosWheelModel,
});
