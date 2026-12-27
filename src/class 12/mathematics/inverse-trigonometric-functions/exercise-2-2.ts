import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
} from "../shared/exercises";
import * as frame from "./2d-frames/identities";
import * as values from "./2d-frames/values";
import { sum } from "./exercise-2-1";

const x = String.raw;
type Pair = [string, string];
export const THETA: Pair = [x`\theta`, "a helping angle (say: theta)"];
const X: Pair = ["x", "the given number"];
export const PLAN =
  "The trick is always the same: **give the inner angle a name**. Put $x$ equal to a sine, a cosine or a tangent. Then a formula from trigonometry makes the long bracket short.";

/** Put x = …, use a formula, go back to x. */
export function replace({
  idea,
  put,
  change,
  back,
  more,
  at,
  formulas,
  letters = [THETA, X],
  close,
  name = "Replace x",
}: {
  name?: string;
  idea: string;
  /** Short and long text of each step. */
  put: Pair;
  change: Pair;
  back: Pair;
  /** Extra small steps before going back. */
  more?: Line[];
  /** Slider places of the three steps. */
  at: [number, number, number];
  formulas: Pair[];
  letters?: Pair[];
  close: string;
}): Way {
  return solve(
    name,
    idea,
    [
      ["Choose the helping angle", put[0], at[0]],
      ["Use the formula", change[0], at[1]],
      ["Go back to x", back[0], at[2]],
    ],
    detail(
      formulas,
      letters,
      ["The idea", PLAN, at[0]],
      ["Choose the helping angle", put[1], at[0]],
      ["Make the bracket short", change[1], at[1]],
      ...(more ?? []),
      ["Go back to x", back[1], at[2]],
      ["Look at the picture", close, at[2]],
    ),
  );
}
const HALF: Pair[] = [
  [
    x`1-\cos\theta = 2\sin^2\frac{\theta}{2}`,
    "Half angle formula for the sine.",
  ],
  [
    x`1+\cos\theta = 2\cos^2\frac{\theta}{2}`,
    "Half angle formula for the cosine.",
  ],
  [
    x`\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}`,
    "The sine of an angle from its half.",
  ],
];

/** f⁻¹(f(angle)) with an angle outside the branch. */
export function backwards({
  tex,
  angle,
  degrees,
  range,
  words,
  move,
  end,
  small,
  at,
  final,
}: {
  tex: string;
  angle: string;
  degrees: number;
  range: string;
  words: string;
  /** Formula that moves the angle into the branch. */
  move: Pair;
  end: Pair | [string, string];
  /** Calculation in degrees. */
  small: string;
  at: [number, number];
  final: number;
}): Way {
  return solve(
    "Move the angle",
    `Is the angle in the principal branch? If not, look for the angle in the branch with the **same value**.`,
    [
      [
        "Check the branch",
        x`$${angle}$ is $${degrees}^\circ$. The branch of $${tex}^{-1}$ is $${range}$. So $${angle}$ is **outside**, and the answer is not $${angle}$.`,
        at[0],
      ],
      ["Same value inside the branch", move[0], final],
      [
        "Read the angle",
        x`$$${tex}^{-1}\left(${tex}\,${angle}\right) = ${end[0]}$$
$${end[0]}$ lies in the branch.`,
        final,
      ],
    ],
    detail(
      [
        [
          x`${tex}^{-1}(${tex}\,\theta) = \theta`,
          "This is true only if θ lies in the principal branch.",
        ],
        [move[1].split("$$")[1], "It gives another angle with the same value."],
      ],
      [THETA, [x`\pi`, "in angles: $\\pi = 180^\\circ$"]],
      [
        "A trap",
        x`Many students say: the two functions cancel, so the answer is $${angle}$. This is wrong, because the answer must lie in the principal branch.`,
        at[0],
      ],
      [
        "Change to degrees",
        x`$\pi$ is $180^\circ$. So $${angle}$ is $${degrees}^\circ$. The branch goes ${words}. $${degrees}^\circ$ is outside.`,
        at[0],
      ],
      [
        "Look at the picture",
        x`The red ${tex === "\\tan" ? "line" : "child"} shows $${degrees}^\circ$. Move the slider until your ${tex === "\\tan" ? "torch" : "cabin"} has the same value in the **green** part.`,
        at[1],
      ],
      ["Find the angle with a formula", `${move[1]}\n$$${small}$$`, final],
      [
        "Say the result",
        x`$${end[1]}$ lies in the green part and has the same value. So the answer is $${end[0]}$.`,
        final,
      ],
    ),
  );
}

const list: Question[] = [
  {
    n: 1,
    ask: x`Prove that $3\sin^{-1}x = \sin^{-1}(3x-4x^3)$, $x\in\left[-\dfrac12,\dfrac12\right]$.`,
    topic: "Three times",
    story: frame.tripleSine,
    ways: [
      replace({
        idea: x`Put $x = \sin\theta$. Then the bracket is $\sin 3\theta$.`,
        at: [15, 25, 30],
        put: [
          x`Let $\sin^{-1}x = \theta$. Then $x = \sin\theta$. From $-\dfrac12\le x\le\dfrac12$ we get $-\dfrac{\pi}{6}\le\theta\le\dfrac{\pi}{6}$.`,
          x`On the left we see $\sin^{-1}x$. Call this angle $\theta$.
$$\theta = \sin^{-1}x$$
$$x = \sin\theta$$
$x$ is between $-\dfrac12$ and $\dfrac12$. So $\theta$ is between $-30^\circ$ and $30^\circ$.`,
        ],
        change: [
          x`$$3x-4x^3 = 3\sin\theta-4\sin^3\theta = \sin 3\theta$$`,
          x`Put $x = \sin\theta$ into the bracket.
$$3x-4x^3 = 3\sin\theta-4\sin^3\theta$$
This is exactly the formula for $\sin 3\theta$. So
$$\sin^{-1}(3x-4x^3) = \sin^{-1}(\sin 3\theta)$$`,
        ],
        back: [
          x`$3\theta$ lies in $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$. So
$$\sin^{-1}(\sin 3\theta) = 3\theta = 3\sin^{-1}x$$`,
          x`$\sin^{-1}$ and $\sin$ cancel only if the angle is between $-90^\circ$ and $90^\circ$.
$$3\times 30 = 90$$
So $3\theta$ is between $-90^\circ$ and $90^\circ$. It fits.
$$\sin^{-1}(\sin 3\theta) = 3\theta = 3\sin^{-1}x$$`,
        ],
        formulas: [
          [
            x`\sin 3\theta = 3\sin\theta-4\sin^3\theta`,
            "Sine of three times an angle.",
          ],
        ],
        close:
          "The violet cabin turns three times as far as the blue one. Its height is $3x-4x^3$. If the blue cabin went above $30^\\circ$, the violet one would pass the top. That is why $x$ may not be larger than $\\dfrac12$.",
      }),
    ],
    answer: x`$3\sin^{-1}x = \sin^{-1}(3x-4x^3)$ (Proved)`,
  },
  {
    n: 2,
    ask: x`Prove that $3\cos^{-1}x = \cos^{-1}(4x^3-3x)$, $x\in\left[\dfrac12,1\right]$.`,
    topic: "Three times",
    story: frame.tripleCosine,
    ways: [
      replace({
        idea: x`Put $x = \cos\theta$. Then the bracket is $\cos 3\theta$.`,
        at: [20, 40, 60],
        put: [
          x`Let $\cos^{-1}x = \theta$. Then $x = \cos\theta$. From $\dfrac12\le x\le 1$ we get $0\le\theta\le\dfrac{\pi}{3}$.`,
          x`Call the angle on the left $\theta$.
$$\theta = \cos^{-1}x$$
$$x = \cos\theta$$
$x$ is between $\dfrac12$ and 1. So $\theta$ is between $0^\circ$ and $60^\circ$.`,
        ],
        change: [
          x`$$4x^3-3x = 4\cos^3\theta-3\cos\theta = \cos 3\theta$$`,
          x`Put $x = \cos\theta$ into the bracket.
$$4x^3-3x = 4\cos^3\theta-3\cos\theta$$
This is the formula for $\cos 3\theta$.`,
        ],
        back: [
          x`$3\theta$ lies in $[0,\pi]$. So
$$\cos^{-1}(\cos 3\theta) = 3\theta = 3\cos^{-1}x$$`,
          x`$\cos^{-1}$ and $\cos$ cancel only if the angle is between $0^\circ$ and $180^\circ$.
$$3\times 60 = 180$$
So $3\theta$ fits.
$$\cos^{-1}(\cos 3\theta) = 3\theta = 3\cos^{-1}x$$`,
        ],
        formulas: [
          [
            x`\cos 3\theta = 4\cos^3\theta-3\cos\theta`,
            "Cosine of three times an angle.",
          ],
        ],
        close:
          "The blue bar is $x$. The violet cabin has turned three times as far, and its bar is $4x^3-3x$.",
      }),
    ],
    answer: x`$3\cos^{-1}x = \cos^{-1}(4x^3-3x)$ (Proved)`,
  },
  {
    n: 3,
    ask: x`Write in the simplest form: $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}{x}$, $x\ne 0$.`,
    topic: "Half angle",
    story: frame.halfTangent,
    ways: [
      replace({
        idea: x`$\sqrt{1+x^2}$ becomes simple with $x = \tan\theta$.`,
        at: [0.75, 0.6, 1],
        put: [
          x`Put $x = \tan\theta$. Then $\theta = \tan^{-1}x$ and $\sqrt{1+\tan^2\theta} = \sec\theta$.`,
          x`When you see $\sqrt{1+x^2}$, put $x = \tan\theta$. Then the root goes away.
$$\sqrt{1+\tan^2\theta} = \sqrt{\sec^2\theta} = \sec\theta$$`,
        ],
        change: [
          x`$$\frac{\sec\theta-1}{\tan\theta} = \frac{1-\cos\theta}{\sin\theta}$$
$$= \frac{2\sin^2\frac{\theta}{2}}{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}} = \tan\frac{\theta}{2}$$`,
          x`Write everything with sine and cosine. Multiply above and below by $\cos\theta$.
$$\frac{\sec\theta-1}{\tan\theta} = \frac{1-\cos\theta}{\sin\theta}$$
Now use the half angle formulas.
$$\frac{2\sin^2\frac{\theta}{2}}{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}$$
Cancel 2 and one $\sin\dfrac{\theta}{2}$.
$$= \frac{\sin\frac{\theta}{2}}{\cos\frac{\theta}{2}} = \tan\frac{\theta}{2}$$`,
        ],
        back: [
          x`$$\tan^{-1}\left(\tan\frac{\theta}{2}\right) = \frac{\theta}{2} = \frac12\tan^{-1}x$$`,
          x`$\tan^{-1}$ and $\tan$ cancel. $\dfrac{\theta}{2}$ remains.
$$\frac{\theta}{2} = \frac12\tan^{-1}x$$`,
        ],
        formulas: [
          [x`1+\tan^2\theta = \sec^2\theta`, "This removes the root."],
          ...HALF,
        ],
        close:
          "The blue beam arrives at the height $x$. The violet beam has half the angle. Its height on the wall is exactly the long fraction.",
      }),
    ],
    answer: x`$\dfrac12\tan^{-1}x$`,
  },
  {
    n: 4,
    ask: x`Write in the simplest form: $\tan^{-1}\left(\sqrt{\dfrac{1-\cos x}{1+\cos x}}\right)$, $0 < x < \pi$.`,
    topic: "Half angle",
    story: frame.halfAngle,
    ways: [
      solve(
        "Half angle formulas",
        x`Here $x$ is already an angle. Use $1-\cos x$ and $1+\cos x$.`,
        [
          [
            "Use both formulas",
            x`$$\frac{1-\cos x}{1+\cos x} = \frac{2\sin^2\frac x2}{2\cos^2\frac x2} = \tan^2\frac x2$$`,
            60,
          ],
          [
            "Take the root",
            x`$0 < \dfrac x2 < \dfrac{\pi}{2}$, so $\tan\dfrac x2$ is positive.
$$\tan^{-1}\left(\tan\frac x2\right) = \frac x2$$`,
            40,
          ],
        ],
        detail(
          [
            ...HALF.slice(0, 2),
            [
              x`\sqrt{t^2} = t\ \text{ for }\ t\ge 0`,
              "A root takes a square away, if the number is not negative.",
            ],
          ],
          [["x", "an angle between 0 and $\\pi$"]],
          [
            "The idea",
            x`$1-\cos x$ and $1+\cos x$ are the two half angle expressions. In a fraction they give the tangent of the **half** angle.`,
            60,
          ],
          [
            "Replace above and below",
            x`$$\frac{2\sin^2\frac x2}{2\cos^2\frac x2}$$`,
            60,
          ],
          [
            "Cancel the 2",
            x`Sine divided by cosine is tangent.
$$= \tan^2\frac x2$$`,
            60,
          ],
          [
            "Take the root",
            x`$x$ is between $0^\circ$ and $180^\circ$. So $\dfrac x2$ is between $0^\circ$ and $90^\circ$. There the tangent is positive.
$$\sqrt{\tan^2\frac x2} = \tan\frac x2$$`,
            80,
          ],
          [
            "Cancel tan⁻¹ and tan",
            x`$$\tan^{-1}\left(\tan\frac x2\right) = \frac x2$$
In the picture the violet beam has half the angle of the blue one.`,
            40,
          ],
        ),
      ),
    ],
    answer: x`$\dfrac x2$`,
  },
  {
    n: 5,
    ask: x`Write in the simplest form: $\tan^{-1}\left(\dfrac{\cos x-\sin x}{\cos x+\sin x}\right)$, $-\dfrac{\pi}{4} < x < \dfrac{3\pi}{4}$.`,
    topic: "45° minus x",
    story: frame.quarterMinus,
    ways: [
      solve(
        "Divide by cos x",
        x`Make tangents: divide above and below by $\cos x$.`,
        [
          [
            "Divide by cos x",
            x`$$\frac{\cos x-\sin x}{\cos x+\sin x} = \frac{1-\tan x}{1+\tan x}$$`,
            0,
          ],
          [
            "Use the tangent formula",
            x`$1 = \tan\dfrac{\pi}{4}$, so
$$\frac{\tan\frac{\pi}{4}-\tan x}{1+\tan\frac{\pi}{4}\tan x} = \tan\left(\frac{\pi}{4}-x\right)$$`,
            20,
          ],
          [
            "Cancel",
            x`$-\dfrac{\pi}{2} < \dfrac{\pi}{4}-x < \dfrac{\pi}{2}$, so the result is $\dfrac{\pi}{4}-x$.`,
            60,
          ],
        ],
        detail(
          [
            [
              x`\tan(A-B) = \frac{\tan A-\tan B}{1+\tan A\tan B}`,
              "Tangent of a difference.",
            ],
            [x`\tan\frac{\pi}{4} = 1`, "The tangent of 45° is 1."],
          ],
          [
            ["x", "an angle"],
            ["A, B", "two angles: here $A = \\dfrac{\\pi}{4}$ and $B = x$"],
          ],
          [
            "The idea",
            "We want a tangent inside the bracket, because then $\\tan^{-1}$ goes away. Sine divided by cosine is tangent.",
            0,
          ],
          [
            "Divide each part by cos x",
            x`$$\frac{\cos x}{\cos x} = 1,\quad \frac{\sin x}{\cos x} = \tan x$$
So the fraction is
$$\frac{1-\tan x}{1+\tan x}$$`,
            0,
          ],
          [
            "Write 1 as a tangent",
            x`$1 = \tan 45^\circ$. Put this into the fraction.
$$\frac{\tan 45^\circ-\tan x}{1+\tan 45^\circ\tan x}$$
This is the formula for $\tan(A-B)$.`,
            10,
          ],
          ["Read the angle", x`$$= \tan\left(\frac{\pi}{4}-x\right)$$`, 20],
          [
            "May we cancel?",
            x`The question says that $x$ is between $-45^\circ$ and $135^\circ$. Then $45^\circ-x$ is between $-90^\circ$ and $90^\circ$. This is the branch of $\tan^{-1}$. So the answer is $\dfrac{\pi}{4}-x$.`,
            60,
          ],
        ),
      ),
    ],
    answer: x`$\dfrac{\pi}{4}-x$`,
  },
  {
    n: 6,
    ask: x`Write in the simplest form: $\tan^{-1}\dfrac{x}{\sqrt{a^2-x^2}}$, $|x| < a$.`,
    topic: "Ladder",
    story: frame.ladder,
    ways: [
      replace({
        idea: x`$\sqrt{a^2-x^2}$ becomes simple with $x = a\sin\theta$.`,
        at: [3, 2, 4],
        put: [
          x`Put $x = a\sin\theta$. Then $\sin\theta = \dfrac xa$ and $\theta = \sin^{-1}\dfrac xa$.`,
          x`When you see $\sqrt{a^2-x^2}$, put $x = a\sin\theta$.
$$\sqrt{a^2-a^2\sin^2\theta} = \sqrt{a^2\cos^2\theta} = a\cos\theta$$`,
        ],
        change: [
          x`$$\frac{a\sin\theta}{\sqrt{a^2-a^2\sin^2\theta}} = \frac{a\sin\theta}{a\cos\theta} = \tan\theta$$`,
          x`Put $x$ and the root into the fraction.
$$\frac{a\sin\theta}{a\cos\theta}$$
$a$ cancels. Sine divided by cosine is tangent.
$$= \tan\theta$$`,
        ],
        back: [
          x`$$\tan^{-1}(\tan\theta) = \theta = \sin^{-1}\frac xa$$`,
          x`$\tan^{-1}$ and $\tan$ cancel, and $\theta$ remains. From $x = a\sin\theta$ we get
$$\theta = \sin^{-1}\frac xa$$`,
        ],
        formulas: [
          [x`1-\sin^2\theta = \cos^2\theta`, "This removes the root."],
          [
            x`\frac{\sin\theta}{\cos\theta} = \tan\theta`,
            "Sine divided by cosine.",
          ],
        ],
        letters: [
          THETA,
          X,
          ["a", "a fixed positive number, larger than $|x|$"],
        ],
        close:
          "The ladder has the length $a$, and its top is at the height $x$. The foot stands $\\sqrt{a^2-x^2}$ from the wall. So the tangent and the sine describe the **same** angle.",
      }),
      solve(
        "Look at the ladder",
        "Read the angle from a right triangle in two ways.",
        [
          [
            "Draw the triangle",
            x`Take a right triangle with the long side $a$ and the height $x$. Then the ground side is $\sqrt{a^2-x^2}$.`,
            3,
          ],
          [
            "Read the angle twice",
            x`$$\tan\theta = \frac{x}{\sqrt{a^2-x^2}},\quad \sin\theta = \frac xa$$
It is the same $\theta$. So the simple form is $\sin^{-1}\dfrac xa$.`,
            4,
          ],
        ],
        detail(
          [
            [
              x`\text{ground}^2+\text{height}^2 = \text{ladder}^2`,
              "Pythagoras: right triangle.",
            ],
            [
              x`\tan\theta = \frac{\text{height}}{\text{ground}},\quad \sin\theta = \frac{\text{height}}{\text{ladder}}`,
              "Tangent and sine in a right triangle.",
            ],
          ],
          [THETA, ["a", "length of the ladder"], ["x", "height of its top"]],
          [
            "A ladder at a wall",
            "Think of a ladder with the length $a$. Its top is at the height $x$.",
            3,
          ],
          [
            "Where is the foot?",
            x`$$\text{ground}^2 = a^2-x^2$$
$$\text{ground} = \sqrt{a^2-x^2}$$`,
            3,
          ],
          [
            "Angle with the tangent",
            x`$$\tan\theta = \frac{x}{\sqrt{a^2-x^2}}$$
So $\theta$ is the angle of the question.`,
            2,
          ],
          [
            "The same angle with the sine",
            x`$$\sin\theta = \frac xa$$
$$\theta = \sin^{-1}\frac xa$$
This is shorter. It is the answer.`,
            4,
          ],
        ),
      ),
    ],
    answer: x`$\sin^{-1}\dfrac xa$`,
  },
  {
    n: 7,
    ask: x`Write in the simplest form: $\tan^{-1}\left(\dfrac{3a^2x-x^3}{a^3-3ax^2}\right)$, $a > 0$; $-\dfrac{a}{\sqrt3} < x < \dfrac{a}{\sqrt3}$.`,
    topic: "Three times",
    story: frame.tripleTangent,
    ways: [
      replace({
        idea: x`Put $x = a\tan\theta$. Then the fraction is $\tan 3\theta$.`,
        at: [0.3, 0.25, 0.4],
        put: [
          x`Put $x = a\tan\theta$. Then $\theta = \tan^{-1}\dfrac xa$.`,
          x`All parts of the fraction have the same power: $a^2x$, $x^3$, $a^3$. This is a sign for $x = a\tan\theta$.`,
        ],
        change: [
          x`$$\frac{3a^3\tan\theta-a^3\tan^3\theta}{a^3-3a^3\tan^2\theta} = \frac{3\tan\theta-\tan^3\theta}{1-3\tan^2\theta}$$
$$= \tan 3\theta$$`,
          x`Put $x = a\tan\theta$ everywhere.
$$\frac{3a^2\cdot a\tan\theta-a^3\tan^3\theta}{a^3-3a\cdot a^2\tan^2\theta}$$
Every part has $a^3$. Cancel it.
$$\frac{3\tan\theta-\tan^3\theta}{1-3\tan^2\theta}$$
This is the formula for $\tan 3\theta$.`,
        ],
        back: [
          x`$-\dfrac{\pi}{6} < \theta < \dfrac{\pi}{6}$, so $3\theta$ lies in the branch.
$$\tan^{-1}(\tan 3\theta) = 3\theta = 3\tan^{-1}\frac xa$$`,
          x`$\tan\theta = \dfrac xa$ is between $-\dfrac{1}{\sqrt3}$ and $\dfrac{1}{\sqrt3}$. So $\theta$ is between $-30^\circ$ and $30^\circ$, and $3\theta$ is between $-90^\circ$ and $90^\circ$. We may cancel.
$$3\theta = 3\tan^{-1}\frac xa$$`,
        ],
        formulas: [
          [
            x`\tan 3\theta = \frac{3\tan\theta-\tan^3\theta}{1-3\tan^2\theta}`,
            "Tangent of three times an angle.",
          ],
        ],
        letters: [THETA, X, ["a", "a positive number"]],
        close:
          "Three equal turns, one after the other. The last beam has the angle $3\\theta$. Its height on the wall is the long fraction.",
      }),
    ],
    answer: x`$3\tan^{-1}\dfrac xa$`,
  },
  {
    n: 8,
    ask: x`Find the value of $\tan^{-1}\left[2\cos\left(2\sin^{-1}\dfrac12\right)\right]$.`,
    topic: "Machines",
    story: frame.fiveMachines,
    ways: [
      solve(
        "From the inside",
        "Begin with the innermost bracket and work to the outside.",
        [
          [
            "Inside",
            x`$$\sin^{-1}\frac12 = \frac{\pi}{6},\quad 2\times\frac{\pi}{6} = \frac{\pi}{3}$$`,
            2,
          ],
          ["Then", x`$$2\cos\frac{\pi}{3} = 2\times\frac12 = 1$$`, 4],
          ["Outside", x`$$\tan^{-1}1 = \frac{\pi}{4}$$`, 5],
        ],
        detail(
          [
            [x`\sin\frac{\pi}{6} = \frac12`, "The sine of 30° is one half."],
            [x`\cos\frac{\pi}{3} = \frac12`, "The cosine of 60° is one half."],
            [x`\tan\frac{\pi}{4} = 1`, "The tangent of 45° is 1."],
          ],
          [[x`\sin^{-1},\ \tan^{-1}`, "they ask: which angle?"]],
          [
            "The idea",
            "Think of a row of machines. A number goes in on the left. Each machine changes it. We always begin **inside** the brackets.",
            0,
          ],
          [
            "Machine 1: sin⁻¹",
            x`Which angle has the sine $\dfrac12$? It is $30^\circ$, that is $\dfrac{\pi}{6}$.`,
            1,
          ],
          [
            "Machine 2: times 2",
            x`$$2\times 30 = 60$$
$60^\circ$ is $\dfrac{\pi}{3}$.`,
            2,
          ],
          ["Machine 3: cos", x`$$\cos 60^\circ = \frac12$$`, 3],
          ["Machine 4: times 2", x`$$2\times\frac12 = 1$$`, 4],
          [
            "Machine 5: tan⁻¹",
            x`Which angle has the tangent 1? It is $45^\circ$, that is $\dfrac{\pi}{4}$.`,
            5,
          ],
        ),
      ),
    ],
    answer: x`$\dfrac{\pi}{4}$`,
  },
  {
    n: 9,
    ask: x`Find the value of $\tan\dfrac12\Big[\sin^{-1}\dfrac{2x}{1+x^2}$ $+\cos^{-1}\dfrac{1-y^2}{1+y^2}\Big]$, $|x| < 1$, $y > 0$ and $xy < 1$.`,
    topic: "Two angles",
    story: frame.twoAngles,
    ways: [
      replace({
        idea: x`Put $x = \tan A$ and $y = \tan B$. Both parts become double angles.`,
        at: [0.4, 0.3, 0.5],
        put: [
          x`Put $x = \tan A$ and $y = \tan B$. Then
$$\frac{2x}{1+x^2} = \sin 2A,\quad \frac{1-y^2}{1+y^2} = \cos 2B$$`,
          x`These two fractions are famous. With a tangent they become double angles.
$$\frac{2\tan A}{1+\tan^2A} = \sin 2A$$
$$\frac{1-\tan^2B}{1+\tan^2B} = \cos 2B$$`,
        ],
        change: [
          x`$$\tan\frac12\left[2A+2B\right] = \tan(A+B)$$`,
          x`The inverse functions cancel: $\sin^{-1}(\sin 2A) = 2A$ and $\cos^{-1}(\cos 2B) = 2B$. This is allowed, because $|x| < 1$ and $y > 0$.
$$\frac12(2A+2B) = A+B$$
So we need $\tan(A+B)$.`,
        ],
        back: [
          x`$$\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}$$
$$= \frac{x+y}{1-xy}$$`,
          x`Use the formula for the tangent of a sum. Then write $x$ and $y$ again.
$$\frac{\tan A+\tan B}{1-\tan A\tan B} = \frac{x+y}{1-xy}$$`,
        ],
        formulas: [
          [
            x`\sin 2A = \frac{2\tan A}{1+\tan^2A},\quad \cos 2B = \frac{1-\tan^2B}{1+\tan^2B}`,
            "Double angles written with the tangent.",
          ],
          [
            x`\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}`,
            "Tangent of a sum.",
          ],
        ],
        letters: [
          ["A, B", "helping angles: $A = \\tan^{-1}x$, $B = \\tan^{-1}y$"],
          ["x, y", "the given numbers"],
        ],
        close:
          "The torch turns by $A$ and then by $B$. The light arrives at the height $\\dfrac{x+y}{1-xy}$. In the picture $y = \\dfrac13$.",
      }),
    ],
    answer: x`$\dfrac{x+y}{1-xy}$`,
  },
  {
    n: 10,
    ask: x`Find the value of $\sin^{-1}\left(\sin\dfrac{2\pi}{3}\right)$.`,
    topic: "Outside the branch",
    story: values.sin120,
    ways: [
      backwards({
        tex: "\\sin",
        angle: x`\frac{2\pi}{3}`,
        degrees: 120,
        range: x`\left[-\frac{\pi}{2},\frac{\pi}{2}\right]`,
        words: "from $-90^\\circ$ to $90^\\circ$",
        move: [
          x`$$\sin\frac{2\pi}{3} = \sin\left(\pi-\frac{2\pi}{3}\right) = \sin\frac{\pi}{3}$$`,
          x`On the wheel the angles $\theta$ and $180^\circ-\theta$ have the same height.
$$\sin\theta = \sin(\pi-\theta)$$`,
        ],
        small: "180-120 = 60",
        end: [x`\frac{\pi}{3}`, x`60^\circ`],
        at: [120, 100],
        final: 60,
      }),
    ],
    answer: x`$\dfrac{\pi}{3}$`,
  },
  {
    n: 11,
    ask: x`Find the value of $\tan^{-1}\left(\tan\dfrac{3\pi}{4}\right)$.`,
    topic: "Outside the branch",
    story: values.tan135,
    ways: [
      backwards({
        tex: "\\tan",
        angle: x`\frac{3\pi}{4}`,
        degrees: 135,
        range: x`\left(-\frac{\pi}{2},\frac{\pi}{2}\right)`,
        words: "from $-90^\\circ$ to $90^\\circ$",
        move: [
          x`$$\tan\frac{3\pi}{4} = \tan\left(\frac{3\pi}{4}-\pi\right) = \tan\left(-\frac{\pi}{4}\right)$$`,
          x`The tangent repeats after half a turn. So we may take away $180^\circ$.
$$\tan\theta = \tan(\theta-\pi)$$`,
        ],
        small: "135-180 = -45",
        end: [x`-\frac{\pi}{4}`, x`-45^\circ`],
        at: [135, 100],
        final: -45,
      }),
    ],
    answer: x`$-\dfrac{\pi}{4}$`,
  },
  {
    n: 12,
    ask: x`Find the value of $\tan\left(\sin^{-1}\dfrac35+\cot^{-1}\dfrac32\right)$.`,
    topic: "Two kites",
    story: frame.kites12,
    ways: [
      solve(
        "Two triangles",
        "Change both angles to tangents. Then use the formula for a sum.",
        [
          [
            "Tangent of the first angle",
            x`$\sin A = \dfrac35$. The triangle has the sides 3, 4, 5. So $\tan A = \dfrac34$.`,
            1,
          ],
          [
            "Tangent of the second angle",
            x`$\cot B = \dfrac32$. So $\tan B = \dfrac23$.`,
            2,
          ],
          [
            "Tangent of the sum",
            x`$$\tan(A+B) = \frac{\frac34+\frac23}{1-\frac34\cdot\frac23} = \frac{\frac{17}{12}}{\frac{6}{12}} = \frac{17}{6}$$`,
            3,
          ],
        ],
        detail(
          [
            [
              x`\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}`,
              "Tangent of a sum.",
            ],
            [x`\tan B = \frac{1}{\cot B}`, "Tangent is cotangent upside down."],
          ],
          [
            ["A", x`the angle $\sin^{-1}\dfrac35$`],
            ["B", x`the angle $\cot^{-1}\dfrac32$`],
          ],
          [
            "The idea",
            "A boy looks up to a blue kite. Then he looks further up to a violet kite. We need the tangent of the whole angle.",
            0,
          ],
          [
            "Triangle of A",
            x`$\sin A = \dfrac35$ means: height 3, long side 5. The ground side comes from Pythagoras.
$$\sqrt{5^2-3^2} = \sqrt{16} = 4$$
$$\tan A = \frac34$$`,
            1,
          ],
          [
            "Triangle of B",
            x`$\cot B = \dfrac32$ means: ground side 3, height 2. So
$$\tan B = \frac23$$`,
            2,
          ],
          [
            "Upper part of the formula",
            x`$$\frac34+\frac23 = \frac{9}{12}+\frac{8}{12} = \frac{17}{12}$$`,
            2.5,
          ],
          [
            "Lower part of the formula",
            x`$$1-\frac34\times\frac23 = 1-\frac12 = \frac12$$`,
            2.7,
          ],
          ["Divide", x`$$\frac{17}{12}\div\frac12 = \frac{17}{6}$$`, 3],
        ),
      ),
    ],
    answer: x`$\dfrac{17}{6}$`,
  },
  {
    n: 13,
    ask: x`$\cos^{-1}\left(\cos\dfrac{7\pi}{6}\right)$ is equal to`,
    options: [
      x`$\dfrac{7\pi}{6}$`,
      x`$\dfrac{5\pi}{6}$`,
      x`$\dfrac{\pi}{3}$`,
      x`$\dfrac{\pi}{6}$`,
    ],
    topic: "Outside the branch",
    story: values.cos210,
    ways: [
      backwards({
        tex: "\\cos",
        angle: x`\frac{7\pi}{6}`,
        degrees: 210,
        range: x`[0,\pi]`,
        words: "from $0^\\circ$ to $180^\\circ$",
        move: [
          x`$$\cos\frac{7\pi}{6} = \cos\left(2\pi-\frac{7\pi}{6}\right) = \cos\frac{5\pi}{6}$$`,
          x`On the wheel the angles $\theta$ and $360^\circ-\theta$ are equally far to the side.
$$\cos\theta = \cos(2\pi-\theta)$$`,
        ],
        small: "360-210 = 150",
        end: [x`\frac{5\pi}{6}`, x`150^\circ`],
        at: [210, 60],
        final: 150,
      }),
    ],
    answer: x`(B) $\dfrac{5\pi}{6}$`,
  },
  {
    n: 14,
    ask: x`$\sin\left(\dfrac{\pi}{3}-\sin^{-1}\left(-\dfrac12\right)\right)$ is equal to`,
    options: [x`$\dfrac12$`, x`$\dfrac13$`, x`$\dfrac14$`, "1"],
    topic: "Two turns",
    story: frame.two14b,
    ways: [
      solve(
        "From the inside",
        x`First find $\sin^{-1}\left(-\dfrac12\right)$. Then subtract. Then take the sine.`,
        [
          [
            "Inner value",
            x`$$\sin^{-1}\left(-\frac12\right) = -\frac{\pi}{6}$$`,
            1,
          ],
          [
            "Subtract",
            x`$$\frac{\pi}{3}-\left(-\frac{\pi}{6}\right) = \frac{\pi}{3}+\frac{\pi}{6} = \frac{\pi}{2}$$`,
            2,
          ],
          ["Take the sine", x`$$\sin\frac{\pi}{2} = 1$$`, 2],
        ],
        detail(
          [
            [
              x`\sin(-\theta) = -\sin\theta`,
              "A minus sign in the value is a minus sign in the angle.",
            ],
            [
              x`\sin\frac{\pi}{2} = 1`,
              "The sine of 90° is 1: the highest place of the wheel.",
            ],
          ],
          [[x`\pi`, "in angles: $\\pi = 180^\\circ$"]],
          [
            "The idea",
            "Work from the inside to the outside. The inside is an angle.",
            0,
          ],
          [
            "Inner value",
            x`The sine is $\dfrac12$ at $30^\circ$. So it is $-\dfrac12$ at $-30^\circ$. This lies in the branch.`,
            1,
          ],
          [
            "Minus minus is plus",
            x`$$60-(-30) = 90$$
In the picture the child turns further, not back.`,
            2,
          ],
          [
            "Take the sine",
            x`$90^\circ$ is the top of the wheel. The height there is 1. So the answer is (D).`,
            2,
          ],
        ),
      ),
    ],
    answer: "(D) 1",
  },
  {
    n: 15,
    ask: x`$\tan^{-1}\sqrt3-\cot^{-1}(-\sqrt3)$ is equal to`,
    options: [x`$\pi$`, x`$-\dfrac{\pi}{2}$`, "0", x`$2\sqrt3$`],
    topic: "Two turns",
    story: frame.two15,
    ways: [
      sum(
        [
          {
            ask: x`\tan^{-1}\sqrt3`,
            tex: x`\frac{\pi}{3}`,
            degrees: 60,
            range: x`\left(-\frac{\pi}{2},\frac{\pi}{2}\right)`,
            why: "Which angle has the tangent $\\sqrt3$?",
          },
          {
            ask: x`\cot^{-1}(-\sqrt3)`,
            tex: x`\frac{5\pi}{6}`,
            degrees: 150,
            range: x`(0,\pi)`,
            why: "The cotangent is $\\sqrt3$ at $30^\\circ$. The minus sign moves the angle to $180^\\circ-30^\\circ$.",
          },
        ],
        x`\frac{\pi}{3}-\frac{5\pi}{6} = \frac{2\pi-5\pi}{6} = -\frac{\pi}{2}`,
        ["60-150 = -90"],
        "This is option (B).",
        "Subtract",
      ),
    ],
    answer: x`(B) $-\dfrac{\pi}{2}$`,
  },
];
export const questions22 = list;
