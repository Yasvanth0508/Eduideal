import { detail, solve, type Question, type Way } from "../shared/exercises";
import * as frame from "./2d-frames/identities";
import * as values from "./2d-frames/values";
import { backwards, replace, THETA } from "./exercise-2-2";

const x = String.raw;
type Pair = [string, string];
const TAN_SUM: Pair = [
  x`\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}`,
  "Tangent of a sum.",
];
const PYTHAGORAS: Pair = [
  x`\sin^2A+\cos^2A = 1`,
  "From the sine we get the cosine, and the other way round.",
];

/** Two angles from right triangles, and a formula for their sum. */
function triangles({
  first,
  second,
  name,
  formula,
  work,
  small,
  check,
}: {
  /** Name of the angle, its triangle in words, and the values that we need. */
  first: [name: string, triangle: string, values: string, root: string];
  second: [name: string, triangle: string, values: string, root: string];
  name: string;
  formula: Pair;
  /** Calculation in the short solution. */
  work: string;
  /** The same in small pieces. */
  small: [title: string, text: string][];
  check: string;
}): Way {
  return solve(
    name,
    "Give both angles a name. Read their values from right triangles, and use the formula for a sum.",
    [
      [
        "First angle",
        x`Let $A = ${first[0]}$. ${first[1]}
$$${first[2]}$$`,
        1,
      ],
      [
        "Second angle",
        x`Let $B = ${second[0]}$. ${second[1]}
$$${second[2]}$$`,
        2,
      ],
      ["The sum", work, 3],
    ],
    detail(
      [formula, PYTHAGORAS],
      [
        ["A", `the angle $${first[0]}$`],
        ["B", `the angle $${second[0]}$`],
      ],
      [
        "The idea",
        "A boy looks up to a blue kite and then further up to a violet kite. The left side of the question is the **whole angle**. We calculate one value of this angle and compare it with the right side.",
        0,
      ],
      [
        "Triangle of A",
        x`${first[1]}
$$${first[3]}$$
$$${first[2]}$$`,
        1,
      ],
      [
        "Triangle of B",
        x`${second[1]}
$$${second[3]}$$
$$${second[2]}$$`,
        2,
      ],
      ...small.map(([title, text], i): [string, string, number] => [
        title,
        text,
        i === small.length - 1 ? 3 : 2.4,
      ]),
      ["Say the result", check, 3],
    ),
  );
}

export const questionsMisc: Question[] = [
  {
    n: 1,
    ask: x`Find the value of $\cos^{-1}\left(\cos\dfrac{13\pi}{6}\right)$.`,
    topic: "More than one turn",
    story: values.cos390,
    ways: [
      backwards({
        tex: "\\cos",
        angle: x`\frac{13\pi}{6}`,
        degrees: 390,
        range: x`[0,\pi]`,
        words: "from $0^\\circ$ to $180^\\circ$",
        move: [
          x`$$\cos\frac{13\pi}{6} = \cos\left(2\pi+\frac{\pi}{6}\right) = \cos\frac{\pi}{6}$$`,
          x`After one full turn the wheel is at the same place. So we may take away $360^\circ$.
$$\cos(2\pi+\theta) = \cos\theta$$`,
        ],
        small: "390-360 = 30",
        end: [x`\frac{\pi}{6}`, x`30^\circ`],
        at: [390, 200],
        final: 30,
      }),
    ],
    answer: x`$\dfrac{\pi}{6}$`,
  },
  {
    n: 2,
    ask: x`Find the value of $\tan^{-1}\left(\tan\dfrac{7\pi}{6}\right)$.`,
    topic: "Outside the branch",
    story: values.tan210,
    ways: [
      backwards({
        tex: "\\tan",
        angle: x`\frac{7\pi}{6}`,
        degrees: 210,
        range: x`\left(-\frac{\pi}{2},\frac{\pi}{2}\right)`,
        words: "from $-90^\\circ$ to $90^\\circ$",
        move: [
          x`$$\tan\frac{7\pi}{6} = \tan\left(\pi+\frac{\pi}{6}\right) = \tan\frac{\pi}{6}$$`,
          x`The tangent repeats after half a turn. So we may take away $180^\circ$.
$$\tan(\pi+\theta) = \tan\theta$$`,
        ],
        small: "210-180 = 30",
        end: [x`\frac{\pi}{6}`, x`30^\circ`],
        at: [210, 120],
        final: 30,
      }),
    ],
    answer: x`$\dfrac{\pi}{6}$`,
  },
  {
    n: 3,
    ask: x`Prove that $2\sin^{-1}\dfrac35 = \tan^{-1}\dfrac{24}{7}$.`,
    topic: "Two kites",
    story: frame.kitesM3,
    ways: [
      solve(
        "Double angle",
        x`Let $A = \sin^{-1}\dfrac35$. Find $\tan 2A$.`,
        [
          [
            "Values of A",
            x`$\sin A = \dfrac35$. The triangle has the sides 3, 4, 5. So $\tan A = \dfrac34$.`,
            1,
          ],
          [
            "Tangent of 2A",
            x`$$\tan 2A = \frac{2\tan A}{1-\tan^2A} = \frac{2\cdot\frac34}{1-\frac{9}{16}}$$
$$= \frac{\frac32}{\frac{7}{16}} = \frac{24}{7}$$`,
            3,
          ],
          [
            "Go back",
            x`$A < \dfrac{\pi}{4}$, because $\tan A < 1$. So $2A < \dfrac{\pi}{2}$, and
$$2\sin^{-1}\frac35 = 2A = \tan^{-1}\frac{24}{7}$$`,
            3,
          ],
        ],
        detail(
          [
            [
              x`\tan 2A = \frac{2\tan A}{1-\tan^2A}`,
              "Tangent of a double angle.",
            ],
            PYTHAGORAS,
          ],
          [["A", x`the angle $\sin^{-1}\dfrac35$`]],
          [
            "The idea",
            "The left side is two times the same angle. In the picture the boy turns by $A$, and then by $A$ again. We calculate the tangent of the whole angle.",
            0,
          ],
          [
            "Triangle of A",
            x`$\sin A = \dfrac35$ means: height 3, long side 5.
$$\sqrt{5^2-3^2} = \sqrt{16} = 4$$
$$\tan A = \frac34$$`,
            1,
          ],
          ["Upper part", x`$$2\times\frac34 = \frac32$$`, 2],
          [
            "Lower part",
            x`$$1-\frac34\times\frac34 = 1-\frac{9}{16} = \frac{7}{16}$$`,
            2,
          ],
          [
            "Divide",
            x`Dividing by a fraction means: multiply by it upside down.
$$\frac32\times\frac{16}{7} = \frac{48}{14} = \frac{24}{7}$$`,
            3,
          ],
          [
            "May we use tan⁻¹?",
            x`$\tan A$ is smaller than 1, so $A$ is smaller than $45^\circ$. Then $2A$ is smaller than $90^\circ$. It lies in the branch of $\tan^{-1}$. So $2A = \tan^{-1}\dfrac{24}{7}$.`,
            3,
          ],
        ),
      ),
      triangles({
        name: "Sum of two equal angles",
        first: [
          x`\sin^{-1}\frac35`,
          "The triangle has the sides 3, 4, 5.",
          x`\tan A = \frac34`,
          x`\sqrt{5^2-3^2} = 4`,
        ],
        second: [
          x`\sin^{-1}\frac35`,
          "It is the same angle again.",
          x`\tan B = \frac34`,
          x`\sqrt{5^2-3^2} = 4`,
        ],
        formula: TAN_SUM,
        work: x`$$\tan(A+B) = \frac{\frac34+\frac34}{1-\frac34\cdot\frac34} = \frac{\frac32}{\frac{7}{16}} = \frac{24}{7}$$
$A+B < \dfrac{\pi}{2}$, so $A+B = \tan^{-1}\dfrac{24}{7}$.`,
        small: [
          ["Upper part", x`$$\frac34+\frac34 = \frac32$$`],
          ["Lower part", x`$$1-\frac{9}{16} = \frac{7}{16}$$`],
          ["Divide", x`$$\frac32\times\frac{16}{7} = \frac{24}{7}$$`],
        ],
        check: x`The whole angle is smaller than $90^\circ$ and has the tangent $\dfrac{24}{7}$. So it is $\tan^{-1}\dfrac{24}{7}$.`,
      }),
    ],
    answer: x`$2\sin^{-1}\dfrac35 = \tan^{-1}\dfrac{24}{7}$ (Proved)`,
  },
  {
    n: 4,
    ask: x`Prove that $\sin^{-1}\dfrac{8}{17}+\sin^{-1}\dfrac35 = \tan^{-1}\dfrac{77}{36}$.`,
    topic: "Two kites",
    story: frame.kitesM4,
    ways: [
      triangles({
        name: "Two triangles",
        first: [
          x`\sin^{-1}\frac{8}{17}`,
          "Height 8, long side 17, ground side 15.",
          x`\tan A = \frac{8}{15}`,
          x`\sqrt{17^2-8^2} = \sqrt{225} = 15`,
        ],
        second: [
          x`\sin^{-1}\frac35`,
          "Height 3, long side 5, ground side 4.",
          x`\tan B = \frac34`,
          x`\sqrt{5^2-3^2} = \sqrt{16} = 4`,
        ],
        formula: TAN_SUM,
        work: x`$$\tan(A+B) = \frac{\frac{8}{15}+\frac34}{1-\frac{8}{15}\cdot\frac34} = \frac{\frac{77}{60}}{\frac{36}{60}} = \frac{77}{36}$$
$A$ and $B$ are smaller than $\dfrac{\pi}{4}$, so $A+B = \tan^{-1}\dfrac{77}{36}$.`,
        small: [
          [
            "Upper part",
            x`$$\frac{8}{15}+\frac34 = \frac{32}{60}+\frac{45}{60} = \frac{77}{60}$$`,
          ],
          [
            "Lower part",
            x`$$1-\frac{8}{15}\times\frac34 = 1-\frac{24}{60} = \frac{36}{60}$$`,
          ],
          [
            "Divide",
            x`60 cancels.
$$\frac{77}{60}\div\frac{36}{60} = \frac{77}{36}$$`,
          ],
        ],
        check: x`Both tangents are smaller than 1. So both angles are smaller than $45^\circ$, and the sum is smaller than $90^\circ$. So $A+B = \tan^{-1}\dfrac{77}{36}$.`,
      }),
    ],
    answer: x`$\sin^{-1}\dfrac{8}{17}+\sin^{-1}\dfrac35 = \tan^{-1}\dfrac{77}{36}$ (Proved)`,
  },
  {
    n: 5,
    ask: x`Prove that $\cos^{-1}\dfrac45+\cos^{-1}\dfrac{12}{13} = \cos^{-1}\dfrac{33}{65}$.`,
    topic: "Two kites",
    story: frame.kitesM5,
    ways: [
      triangles({
        name: "Two triangles",
        first: [
          x`\cos^{-1}\frac45`,
          "Ground side 4, long side 5, height 3.",
          x`\cos A = \frac45,\quad \sin A = \frac35`,
          x`\sqrt{5^2-4^2} = \sqrt{9} = 3`,
        ],
        second: [
          x`\cos^{-1}\frac{12}{13}`,
          "Ground side 12, long side 13, height 5.",
          x`\cos B = \frac{12}{13},\quad \sin B = \frac{5}{13}`,
          x`\sqrt{13^2-12^2} = \sqrt{25} = 5`,
        ],
        formula: [
          x`\cos(A+B) = \cos A\cos B-\sin A\sin B`,
          "Cosine of a sum. Look: a minus sign in the middle.",
        ],
        work: x`$$\cos(A+B) = \frac45\cdot\frac{12}{13}-\frac35\cdot\frac{5}{13}$$
$$= \frac{48-15}{65} = \frac{33}{65}$$
So $A+B = \cos^{-1}\dfrac{33}{65}$.`,
        small: [
          ["First product", x`$$\frac45\times\frac{12}{13} = \frac{48}{65}$$`],
          ["Second product", x`$$\frac35\times\frac{5}{13} = \frac{15}{65}$$`],
          ["Subtract", x`$$\frac{48}{65}-\frac{15}{65} = \frac{33}{65}$$`],
        ],
        check: x`$A+B$ is between 0 and $\pi$, so it lies in the branch of $\cos^{-1}$. So $A+B = \cos^{-1}\dfrac{33}{65}$.`,
      }),
    ],
    answer: x`$\cos^{-1}\dfrac45+\cos^{-1}\dfrac{12}{13} = \cos^{-1}\dfrac{33}{65}$ (Proved)`,
  },
  {
    n: 6,
    ask: x`Prove that $\cos^{-1}\dfrac{12}{13}+\sin^{-1}\dfrac35 = \sin^{-1}\dfrac{56}{65}$.`,
    topic: "Two kites",
    story: frame.kitesM6,
    ways: [
      triangles({
        name: "Two triangles",
        first: [
          x`\cos^{-1}\frac{12}{13}`,
          "Ground side 12, long side 13, height 5.",
          x`\cos A = \frac{12}{13},\quad \sin A = \frac{5}{13}`,
          x`\sqrt{13^2-12^2} = \sqrt{25} = 5`,
        ],
        second: [
          x`\sin^{-1}\frac35`,
          "Height 3, long side 5, ground side 4.",
          x`\sin B = \frac35,\quad \cos B = \frac45`,
          x`\sqrt{5^2-3^2} = \sqrt{16} = 4`,
        ],
        formula: [x`\sin(A+B) = \sin A\cos B+\cos A\sin B`, "Sine of a sum."],
        work: x`$$\sin(A+B) = \frac{5}{13}\cdot\frac45+\frac{12}{13}\cdot\frac35$$
$$= \frac{20+36}{65} = \frac{56}{65}$$
Both angles are smaller than $\dfrac{\pi}{4}$, so $A+B < \dfrac{\pi}{2}$ and $A+B = \sin^{-1}\dfrac{56}{65}$.`,
        small: [
          ["First product", x`$$\frac{5}{13}\times\frac45 = \frac{20}{65}$$`],
          ["Second product", x`$$\frac{12}{13}\times\frac35 = \frac{36}{65}$$`],
          ["Add", x`$$\frac{20}{65}+\frac{36}{65} = \frac{56}{65}$$`],
        ],
        check: x`Both angles are smaller than $45^\circ$. So the sum is smaller than $90^\circ$ and lies in the branch of $\sin^{-1}$. So $A+B = \sin^{-1}\dfrac{56}{65}$.`,
      }),
    ],
    answer: x`$\cos^{-1}\dfrac{12}{13}+\sin^{-1}\dfrac35 = \sin^{-1}\dfrac{56}{65}$ (Proved)`,
  },
  {
    n: 7,
    ask: x`Prove that $\tan^{-1}\dfrac{63}{16} = \sin^{-1}\dfrac{5}{13}+\cos^{-1}\dfrac35$.`,
    topic: "Two kites",
    story: frame.kitesM7,
    ways: [
      triangles({
        name: "Two triangles",
        first: [
          x`\sin^{-1}\frac{5}{13}`,
          "Height 5, long side 13, ground side 12.",
          x`\tan A = \frac{5}{12}`,
          x`\sqrt{13^2-5^2} = \sqrt{144} = 12`,
        ],
        second: [
          x`\cos^{-1}\frac35`,
          "Ground side 3, long side 5, height 4.",
          x`\tan B = \frac43`,
          x`\sqrt{5^2-3^2} = \sqrt{16} = 4`,
        ],
        formula: TAN_SUM,
        work: x`$$\tan(A+B) = \frac{\frac{5}{12}+\frac43}{1-\frac{5}{12}\cdot\frac43} = \frac{\frac{63}{36}}{\frac{16}{36}} = \frac{63}{16}$$
So $A+B = \tan^{-1}\dfrac{63}{16}$.`,
        small: [
          [
            "Upper part",
            x`$$\frac{5}{12}+\frac43 = \frac{15}{36}+\frac{48}{36} = \frac{63}{36}$$`,
          ],
          [
            "Lower part",
            x`$$1-\frac{5}{12}\times\frac43 = 1-\frac{20}{36} = \frac{16}{36}$$`,
          ],
          [
            "Divide",
            x`36 cancels.
$$\frac{63}{36}\div\frac{16}{36} = \frac{63}{16}$$`,
          ],
        ],
        check: x`$1-\tan A\tan B$ is positive, so $A+B$ is smaller than $90^\circ$. It lies in the branch of $\tan^{-1}$, so $A+B = \tan^{-1}\dfrac{63}{16}$.`,
      }),
    ],
    answer: x`$\tan^{-1}\dfrac{63}{16} = \sin^{-1}\dfrac{5}{13}+\cos^{-1}\dfrac35$ (Proved)`,
  },
  {
    n: 8,
    ask: x`Prove that $\tan^{-1}\sqrt x = \dfrac12\cos^{-1}\left(\dfrac{1-x}{1+x}\right)$, $x\in[0,1]$.`,
    topic: "Double angle",
    story: frame.rootTangent,
    ways: [
      replace({
        idea: x`Put $\sqrt x = \tan\theta$. Then the bracket is $\cos 2\theta$.`,
        at: [0.36, 0.5, 0.8],
        put: [
          x`Let $\tan^{-1}\sqrt x = \theta$. Then $\sqrt x = \tan\theta$ and $x = \tan^2\theta$, with $0\le\theta\le\dfrac{\pi}{4}$.`,
          x`Begin on the side with $\sqrt x$. Call the angle $\theta$.
$$\sqrt x = \tan\theta$$
Square both sides.
$$x = \tan^2\theta$$`,
        ],
        change: [
          x`$$\frac{1-x}{1+x} = \frac{1-\tan^2\theta}{1+\tan^2\theta} = \cos 2\theta$$`,
          x`Put $x = \tan^2\theta$ into the fraction.
$$\frac{1-\tan^2\theta}{1+\tan^2\theta}$$
This is the formula for $\cos 2\theta$.`,
        ],
        back: [
          x`$$\frac12\cos^{-1}(\cos 2\theta) = \frac12\cdot 2\theta = \theta = \tan^{-1}\sqrt x$$`,
          x`$x$ is between 0 and 1, so $\theta$ is between $0^\circ$ and $45^\circ$. Then $2\theta$ is between $0^\circ$ and $90^\circ$. It lies in the branch of $\cos^{-1}$.
$$\frac12\cdot 2\theta = \theta$$
This is the left side.`,
        ],
        formulas: [
          [
            x`\cos 2\theta = \frac{1-\tan^2\theta}{1+\tan^2\theta}`,
            "Cosine of a double angle, written with the tangent.",
          ],
        ],
        close:
          "The blue beam arrives at the height $\\sqrt x$. The violet beam has the double angle. Its point on the circle stands $\\dfrac{1-x}{1+x}$ to the right.",
      }),
    ],
    answer: x`$\tan^{-1}\sqrt x = \dfrac12\cos^{-1}\left(\dfrac{1-x}{1+x}\right)$ (Proved)`,
  },
  {
    n: 9,
    ask: x`Prove that
$$\small\cot^{-1}\left(\frac{\sqrt{1+\sin x}+\sqrt{1-\sin x}}{\sqrt{1+\sin x}-\sqrt{1-\sin x}}\right)$$
$$= \frac x2,\quad x\in\left(0,\frac{\pi}{4}\right)$$`,
    topic: "Half angle",
    story: frame.halfCot,
    ways: [
      solve(
        "Write squares under the roots",
        x`$1\pm\sin x$ is a complete square of the half angle.`,
        [
          [
            "Complete squares",
            x`$$1+\sin x = \left(\cos\frac x2+\sin\frac x2\right)^2$$
$$1-\sin x = \left(\cos\frac x2-\sin\frac x2\right)^2$$`,
            40,
          ],
          [
            "Take the roots",
            x`For $0 < x < \dfrac{\pi}{4}$ both brackets are positive. Let $c = \cos\dfrac x2$ and $s = \sin\dfrac x2$.
$$\frac{(c+s)+(c-s)}{(c+s)-(c-s)} = \frac{2c}{2s} = \cot\frac x2$$`,
            30,
          ],
          ["Cancel", x`$$\cot^{-1}\left(\cot\frac x2\right) = \frac x2$$`, 24],
        ],
        detail(
          [
            [
              x`\sin x = 2\sin\frac x2\cos\frac x2`,
              "The sine of an angle from its half.",
            ],
            [x`\sin^2\frac x2+\cos^2\frac x2 = 1`, "We write the 1 like this."],
            [x`(c\pm s)^2 = c^2+s^2\pm 2cs`, "Complete square."],
          ],
          [
            ["x", "an angle between $0^\\circ$ and $45^\\circ$"],
            ["c", x`short for $\cos\dfrac x2$`],
            ["s", x`short for $\sin\dfrac x2$`],
          ],
          [
            "The idea",
            "The roots disturb us. They go away if a **square** stands under each root.",
            40,
          ],
          [
            "Write 1 in another way",
            x`$1 = c^2+s^2$ and $\sin x = 2cs$. So
$$1+\sin x = c^2+s^2+2cs = (c+s)^2$$
$$1-\sin x = c^2+s^2-2cs = (c-s)^2$$`,
            40,
          ],
          [
            "Take the roots",
            x`$\dfrac x2$ is smaller than $22.5^\circ$. There the cosine is larger than the sine, so $c-s$ is positive.
$$\sqrt{1+\sin x} = c+s$$
$$\sqrt{1-\sin x} = c-s$$`,
            36,
          ],
          [
            "Upper part",
            x`$s$ goes away.
$$(c+s)+(c-s) = 2c$$`,
            32,
          ],
          [
            "Lower part",
            x`$c$ goes away.
$$(c+s)-(c-s) = 2s$$`,
            28,
          ],
          [
            "Divide and cancel",
            x`$$\frac{2c}{2s} = \frac cs = \cot\frac x2$$
$\cot^{-1}$ and $\cot$ cancel. $\dfrac x2$ remains. In the picture this is the violet beam.`,
            24,
          ],
        ),
      ),
    ],
    answer: x`The left side is $\dfrac x2$. (Proved)`,
  },
  {
    n: 10,
    ask: x`Prove that
$$\tan^{-1}\left(\frac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}\right)$$
$$= \frac{\pi}{4}-\frac12\cos^{-1}x$$
for $-\dfrac{1}{\sqrt2}\le x\le 1$.
[Hint: Put $x = \cos 2\theta$]`,
    topic: "45° minus θ",
    story: frame.quarterHalf,
    ways: [
      replace({
        idea: x`Follow the hint: put $x = \cos 2\theta$. Then both roots go away.`,
        at: [0.5, 0.7, 0.3],
        put: [
          x`Put $x = \cos 2\theta$. Then $\theta = \dfrac12\cos^{-1}x$ and
$$\sqrt{1+x} = \sqrt2\cos\theta,\quad \sqrt{1-x} = \sqrt2\sin\theta$$`,
          x`The hint says $x = \cos 2\theta$. Use the double angle formulas.
$$1+\cos 2\theta = 2\cos^2\theta$$
$$1-\cos 2\theta = 2\sin^2\theta$$
Now the roots are easy: $\sqrt2\cos\theta$ and $\sqrt2\sin\theta$.`,
        ],
        change: [
          x`$$\frac{\cos\theta-\sin\theta}{\cos\theta+\sin\theta} = \frac{1-\tan\theta}{1+\tan\theta} = \tan\left(\frac{\pi}{4}-\theta\right)$$`,
          x`Put the roots into the fraction. $\sqrt2$ cancels.
$$\frac{\cos\theta-\sin\theta}{\cos\theta+\sin\theta}$$
Divide everything by $\cos\theta$.
$$\frac{1-\tan\theta}{1+\tan\theta} = \tan\left(\frac{\pi}{4}-\theta\right)$$
This is the same step as in Exercise 2.2, question 5.`,
        ],
        back: [
          x`$$\tan^{-1}\left(\tan\left(\frac{\pi}{4}-\theta\right)\right) = \frac{\pi}{4}-\theta = \frac{\pi}{4}-\frac12\cos^{-1}x$$`,
          x`$\tan^{-1}$ and $\tan$ cancel.
$$\frac{\pi}{4}-\theta$$
From $x = \cos 2\theta$ we get $2\theta = \cos^{-1}x$. So $\theta$ is half of $\cos^{-1}x$. This is the right side.`,
        ],
        formulas: [
          [
            x`1+\cos 2\theta = 2\cos^2\theta,\quad 1-\cos 2\theta = 2\sin^2\theta`,
            "They remove both roots.",
          ],
          [
            x`\frac{1-\tan\theta}{1+\tan\theta} = \tan\left(\frac{\pi}{4}-\theta\right)`,
            "Tangent of 45° minus an angle.",
          ],
        ],
        close:
          "The blue beam has the angle $2\\theta$, and its foot stands at $x$. The violet beam has the angle $45^\\circ-\\theta$. It meets the wall at the value of the long fraction.",
      }),
    ],
    answer: x`The left side is $\dfrac{\pi}{4}-\dfrac12\cos^{-1}x$. (Proved)`,
  },
  {
    n: 11,
    ask: x`Solve the equation $2\tan^{-1}(\cos x) = \tan^{-1}(2\operatorname{cosec}x)$.`,
    topic: "Two paths meet",
    story: frame.equation11,
    ways: [
      solve(
        "Take the tangent",
        "Write the left side as one $\\tan^{-1}$. Then compare the brackets.",
        [
          [
            "One tan⁻¹ on the left",
            x`$$2\tan^{-1}(\cos x) = \tan^{-1}\left(\frac{2\cos x}{1-\cos^2x}\right)$$
$$= \tan^{-1}\left(\frac{2\cos x}{\sin^2x}\right)$$`,
            100,
          ],
          [
            "Compare",
            x`$$\frac{2\cos x}{\sin^2x} = \frac{2}{\sin x}\ \Rightarrow\ \frac{\cos x}{\sin x} = 1$$`,
            70,
          ],
          [
            "Solve",
            x`$\cot x = 1$, so $\tan x = 1$.
$$x = n\pi+\frac{\pi}{4},\quad n\in\mathbf Z$$`,
            45,
          ],
        ],
        detail(
          [
            [
              x`2\tan^{-1}t = \tan^{-1}\frac{2t}{1-t^2}`,
              "Double angle for tan⁻¹.",
            ],
            [x`1-\cos^2x = \sin^2x`, "Sine and cosine squared make 1."],
            [
              x`\operatorname{cosec}x = \frac{1}{\sin x}`,
              "Cosecant is 1 divided by the sine.",
            ],
          ],
          [
            ["x", "the angle that we look for"],
            ["t", "short for $\\cos x$"],
            ["n", "any integer: the number of half turns"],
          ],
          [
            "The idea",
            "Think of two paths, one blue and one violet. The solution is the place where they **meet**.",
            100,
          ],
          [
            "Left side",
            x`Put $t = \cos x$ into the double angle formula.
$$\tan^{-1}\left(\frac{2\cos x}{1-\cos^2x}\right)$$`,
            100,
          ],
          [
            "Make it shorter",
            x`Below the line we have $1-\cos^2x = \sin^2x$.
$$\tan^{-1}\left(\frac{2\cos x}{\sin^2x}\right)$$`,
            80,
          ],
          [
            "Compare both sides",
            x`On both sides stands $\tan^{-1}$ of something. So the brackets are equal.
$$\frac{2\cos x}{\sin^2x} = \frac{2}{\sin x}$$`,
            70,
          ],
          [
            "Cancel",
            x`Divide by 2 and multiply by $\sin x$.
$$\frac{\cos x}{\sin x} = 1$$
So cosine and sine are equal: $\tan x = 1$.`,
            55,
          ],
          [
            "Find the angle",
            x`The tangent is 1 at $45^\circ = \dfrac{\pi}{4}$. It repeats after each half turn. So all solutions are
$$x = n\pi+\frac{\pi}{4}$$
Check with $x = 45^\circ$: both sides are about $70.5^\circ$.`,
            45,
          ],
        ),
      ),
    ],
    answer: x`$x = n\pi+\dfrac{\pi}{4},\ n\in\mathbf Z$`,
  },
  {
    n: 12,
    ask: x`Solve the equation $\tan^{-1}\dfrac{1-x}{1+x} = \dfrac12\tan^{-1}x$, $(x > 0)$.`,
    topic: "Two beams meet",
    story: frame.meeting,
    ways: [
      solve(
        "Use 45° minus θ",
        x`The left side is $\dfrac{\pi}{4}-\tan^{-1}x$.`,
        [
          [
            "Left side",
            x`With $x = \tan\theta$: $\dfrac{1-\tan\theta}{1+\tan\theta} = \tan\left(\dfrac{\pi}{4}-\theta\right)$. So
$$\tan^{-1}\frac{1-x}{1+x} = \frac{\pi}{4}-\tan^{-1}x$$`,
            0.3,
          ],
          [
            "Solve",
            x`$$\frac{\pi}{4}-\tan^{-1}x = \frac12\tan^{-1}x$$
$$\frac32\tan^{-1}x = \frac{\pi}{4}\ \Rightarrow\ \tan^{-1}x = \frac{\pi}{6}$$`,
            0.45,
          ],
          ["Find x", x`$$x = \tan\frac{\pi}{6} = \frac{1}{\sqrt3}$$`, 0.577],
        ],
        detail(
          [
            [
              x`\tan\left(\frac{\pi}{4}-\theta\right) = \frac{1-\tan\theta}{1+\tan\theta}`,
              "Tangent of 45° minus an angle.",
            ],
            [x`\tan\frac{\pi}{6} = \frac{1}{\sqrt3}`, "The tangent of 30°."],
          ],
          [THETA, ["x", "the number that we look for, positive"]],
          [
            "The idea",
            "Each side of the equation is an angle. In the picture they are two beams. Move $x$ until both beams are **one**.",
            0.2,
          ],
          [
            "Give the angle a name",
            x`Let $\theta = \tan^{-1}x$. Then $x = \tan\theta$.`,
            0.3,
          ],
          [
            "Left side",
            x`$$\frac{1-\tan\theta}{1+\tan\theta} = \tan\left(\frac{\pi}{4}-\theta\right)$$
So the left side is the angle $45^\circ-\theta$.`,
            0.4,
          ],
          ["Right side", x`It is half of the angle: $\dfrac{\theta}{2}$.`, 0.4],
          [
            "Set them equal",
            x`$45^\circ-\theta$ must be equal to half of $\theta$. So $45^\circ$ is one and a half times $\theta$.
$$45\div 1.5 = 30$$
So $\theta = 30^\circ = \dfrac{\pi}{6}$.`,
            0.5,
          ],
          [
            "Find x",
            x`$$x = \tan 30^\circ = \frac{1}{\sqrt3}$$
This is about 0.577. Check: $45^\circ-30^\circ = 15^\circ$, and half of $30^\circ$ is $15^\circ$.`,
            0.577,
          ],
        ),
      ),
    ],
    answer: x`$x = \dfrac{1}{\sqrt3}$`,
  },
  {
    n: 13,
    ask: x`$\sin(\tan^{-1}x)$, $|x| < 1$ is equal to`,
    options: [
      x`$\dfrac{x}{\sqrt{1-x^2}}$`,
      x`$\dfrac{1}{\sqrt{1-x^2}}$`,
      x`$\dfrac{1}{\sqrt{1+x^2}}$`,
      x`$\dfrac{x}{\sqrt{1+x^2}}$`,
    ],
    topic: "Triangle 1, x",
    story: frame.sineOfTangent,
    ways: [
      solve(
        "Right triangle",
        x`Let $\theta = \tan^{-1}x$. Draw a triangle with the tangent $x$ and read the sine.`,
        [
          [
            "Draw the triangle",
            x`$\tan\theta = x = \dfrac x1$: height $x$, ground side 1. The long side is $\sqrt{1+x^2}$.`,
            0.76,
          ],
          [
            "Read the sine",
            x`$$\sin(\tan^{-1}x) = \sin\theta = \frac{x}{\sqrt{1+x^2}}$$
This is option (D).`,
            0.5,
          ],
        ],
        detail(
          [
            [
              x`\tan\theta = \frac{\text{height}}{\text{ground}},\quad \sin\theta = \frac{\text{height}}{\text{long side}}`,
              "Tangent and sine in a right triangle.",
            ],
            [
              x`\text{long side} = \sqrt{\text{ground}^2+\text{height}^2}`,
              "Pythagoras.",
            ],
          ],
          [THETA, ["x", "the given number"]],
          [
            "The idea",
            x`$\tan^{-1}x$ is an **angle**. Call it $\theta$. We know its tangent and want its sine. A right triangle helps.`,
            0.76,
          ],
          [
            "Draw the triangle",
            x`The tangent is height divided by ground. Take the ground side 1 and the height $x$. Then
$$\frac x1 = x$$`,
            0.76,
          ],
          ["Long side", x`$$\sqrt{1^2+x^2} = \sqrt{1+x^2}$$`, 0.6],
          [
            "Read the sine",
            x`Height divided by the long side:
$$\sin\theta = \frac{x}{\sqrt{1+x^2}}$$
This is option (D). Test with $x = 0.75$: the long side is 1.25.
$$\frac{0.75}{1.25} = 0.6$$`,
            0.76,
          ],
        ),
      ),
    ],
    answer: x`(D) $\dfrac{x}{\sqrt{1+x^2}}$`,
  },
  {
    n: 14,
    ask: x`$\sin^{-1}(1-x)-2\sin^{-1}x = \dfrac{\pi}{2}$, then $x$ is equal to`,
    options: [x`$0,\ \dfrac12$`, x`$1,\ \dfrac12$`, "0", x`$\dfrac12$`],
    topic: "Check the solution",
    story: frame.equation14,
    ways: [
      solve(
        "Solve, then check",
        "Solve the equation. Then put every result into the **first** equation again.",
        [
          [
            "Take the sine",
            x`Let $\sin^{-1}x = \theta$. Then $\sin^{-1}(1-x) = \dfrac{\pi}{2}+2\theta$, so
$$1-x = \sin\left(\frac{\pi}{2}+2\theta\right) = \cos 2\theta$$`,
            0.25,
          ],
          [
            "Solve",
            x`$\cos 2\theta = 1-2\sin^2\theta = 1-2x^2$.
$$1-x = 1-2x^2\ \Rightarrow\ x(2x-1) = 0$$
So $x = 0$ or $x = \dfrac12$.`,
            0.4,
          ],
          [
            "Check",
            x`$x = 0$: $\sin^{-1}1-0 = \dfrac{\pi}{2}$. True.
$x = \dfrac12$: $\dfrac{\pi}{6}-2\cdot\dfrac{\pi}{6} = -\dfrac{\pi}{6}$. False. So only $x = 0$.`,
            0,
          ],
        ],
        detail(
          [
            [
              x`\sin\left(\frac{\pi}{2}+\alpha\right) = \cos\alpha`,
              "The sine of 90° plus an angle is a cosine.",
            ],
            [x`\cos 2\theta = 1-2\sin^2\theta`, "Double angle for the cosine."],
          ],
          [
            THETA,
            [x`\alpha`, "any angle"],
            ["x", "the number that we look for"],
          ],
          [
            "Move one part",
            x`Let $\theta = \sin^{-1}x$, so $x = \sin\theta$. Bring $2\theta$ to the right side.
$$\sin^{-1}(1-x) = \frac{\pi}{2}+2\theta$$`,
            0.25,
          ],
          [
            "Take the sine of both sides",
            x`$$1-x = \sin\left(\frac{\pi}{2}+2\theta\right)$$
$$1-x = \cos 2\theta$$`,
            0.25,
          ],
          [
            "Write it with x",
            x`$\cos 2\theta = 1-2\sin^2\theta = 1-2x^2$. So
$$1-x = 1-2x^2$$
Take 1 away and bring everything to one side.
$$2x^2-x = 0$$
$$x(2x-1) = 0$$`,
            0.4,
          ],
          [
            "Two candidates",
            x`A product is 0 if one part is 0. So $x = 0$, or $2x = 1$, that is $x = \dfrac12$.`,
            0.5,
          ],
          [
            "Test x = 1/2",
            x`$\sin^{-1}\dfrac12$ is $30^\circ$.
$$30-2\times 30 = -30$$
It should be $90^\circ$. So $\dfrac12$ is **no** solution. Taking the sine brought in a false candidate.`,
            0.5,
          ],
          [
            "Test x = 0",
            x`$\sin^{-1}1$ is $90^\circ$ and $\sin^{-1}0$ is $0^\circ$.
$$90-2\times 0 = 90$$
This is right. So $x = 0$: option (C).`,
            0,
          ],
        ),
      ),
    ],
    answer: "(C) 0",
  },
];
