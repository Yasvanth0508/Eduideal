import type { Question } from "../shared/exercises";
import { steps, water, INT, type Pair, type Step } from "./ways";

const x = String.raw;
const PI = Math.PI;
const NEW: Pair = [
  x`\int_a^bf(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)}f(t)\,dt`,
  "Change the borders together with the letter. Then you need not go back to x.",
];
interface Change {
  t: string;
  dt: string;
  why: string;
  /** Old border → new border. */
  borders: [string, string][];
  /** Integral with t. */
  inner: string;
  solve: Step[];
  result: string;
  used: Pair[];
}
/** Substitution with new borders. */
const change = (
  integral: string,
  { t, dt, why, borders, inner, solve, result, used }: Change,
) => {
  const list = borders
    .map(([a, b]) => x`$$x = ${a}\ \to\ t = ${b}$$`)
    .join("\n");
  return steps(
    "Substitution with new borders",
    `Put $t = ${t}$, and change the borders, too.`,
    [NEW, ...used],
    [
      ["t", "the new letter"],
      [x`\int_a^b`, "from the lower border to the upper border"],
    ],
    [
      ["New letter", `$$t = ${t}$$\n$$dt = ${dt}\\,dx$$`],
      ["New borders", list],
      ["Integral with t", `$$${integral} = ${inner}$$`],
      ["Solve", solve.map(([, text]) => text).join("\n")],
      ["Result", `$$${integral} = ${result}$$`],
    ],
    [
      ["What do we see?", why],
      ["New letter", `$$t = ${t}$$\n$$dt = ${dt}\\,dx$$`],
      ["New borders", `Put the old borders into $t = ${t}$.\n${list}`],
      ["Write everything with t", `$$${integral} = ${inner}$$`],
      ...solve,
      [
        "Result",
        `$$${integral} = ${result}$$\nWe do not go back to x, because the borders belong to t.`,
      ],
    ],
  );
};

export const questions79: Question[] = [
  water({
    n: 1,
    integral: x`\int_0^1\frac{x}{x^2+1}\,dx`,
    ask: x`Evaluate the integral using substitution:
$$\int_0^1\frac{x}{x^2+1}\,dx$$`,
    topic: "The top is half of the derivative",
    tank: {
      f: x`\frac{x}{x^2+1}`,
      F: x`\frac12\log(x^2+1)`,
      from: 0,
      to: 1,
      ends: ["0", "1"],
      total: ["½ log 2", x`\frac12\log 2`],
    },
    ways: [
      change(x`\int_0^1\frac{x}{x^2+1}\,dx`, {
        t: "x^2+1",
        dt: "2x",
        why: "The derivative of $x^2+1$ is $2x$, and $x$ stands on top.",
        borders: [
          ["0", "1"],
          ["1", "2"],
        ],
        inner: x`\frac12\int_1^2\frac{dt}{t}`,
        solve: [
          [
            "Integrate",
            x`$$\frac12\left[\log t\right]_1^2 = \frac12(\log 2-\log 1)$$`,
          ],
        ],
        result: x`\frac12\log 2`,
        used: [INT.inv],
      }),
    ],
    answer: x`$\frac12\log 2$`,
  }),
  water({
    n: 2,
    integral: x`\int_0^{\frac{\pi}{2}}\sqrt{\sin\phi}\,\cos^5\phi\,d\phi`,
    ask: x`Evaluate the integral using substitution:
$$\int_0^{\frac{\pi}{2}}\sqrt{\sin\phi}\,\cos^5\phi\,d\phi$$`,
    topic: "Keep one cosine for dt",
    tank: {
      f: x`\sqrt{\sin\phi}\cos^5\phi`,
      letter: "φ",
      from: 0,
      to: PI / 2,
      ends: ["0", "π/2"],
      total: ["64/231", x`\frac{64}{231}`],
    },
    ways: [
      steps(
        "Substitution with new borders",
        x`Put $t = \sin\phi$. Keep one cosine for $dt$.`,
        [NEW, INT.one, INT.power],
        [
          ["t", "the new letter"],
          [x`\phi`, "an angle (say: phi)"],
        ],
        [
          [
            "New letter",
            x`$$t = \sin\phi,\quad dt = \cos\phi\,d\phi$$
$$\cos^4\phi = (1-t^2)^2$$`,
          ],
          [
            "New borders",
            x`$$\phi = 0\ \to\ t = 0$$
$$\phi = \frac{\pi}{2}\ \to\ t = 1$$`,
          ],
          [
            "Integral with t",
            x`$$\int_0^1\sqrt t(1-t^2)^2\,dt = \int_0^1\left(t^{\frac12}-2t^{\frac52}+t^{\frac92}\right)dt$$`,
          ],
          ["Result", x`$$\frac23-\frac47+\frac{2}{11} = \frac{64}{231}$$`],
        ],
        [
          [
            "What do we see?",
            x`$\cos^5\phi$ has an odd power. Keep one cosine for $dt$, and change the other four.`,
          ],
          ["New letter", x`$$t = \sin\phi,\quad dt = \cos\phi\,d\phi$$`],
          [
            "Change four cosines",
            x`$$\cos^4\phi = (1-\sin^2\phi)^2 = (1-t^2)^2$$`,
          ],
          [
            "New borders",
            x`$$\phi = 0\ \to\ t = 0$$
$$\phi = \frac{\pi}{2}\ \to\ t = 1$$`,
          ],
          [
            "Multiply",
            x`$$\sqrt t(1-2t^2+t^4) = t^{\frac12}-2t^{\frac52}+t^{\frac92}$$`,
          ],
          [
            "Integrate",
            x`$$\left[\frac23t^{\frac32}-\frac47t^{\frac72}+\frac{2}{11}t^{\frac{11}{2}}\right]_0^1$$`,
          ],
          [
            "Put in the borders",
            x`At 0 everything is 0.
$$\frac23-\frac47+\frac{2}{11} = \frac{154-132+42}{231} = \frac{64}{231}$$`,
          ],
        ],
      ),
    ],
    answer: x`$\dfrac{64}{231}$`,
  }),
  water({
    n: 3,
    integral: x`\int_0^1\sin^{-1}\left(\frac{2x}{1+x^2}\right)dx`,
    ask: x`Evaluate the integral using substitution:
$$\int_0^1\sin^{-1}\left(\frac{2x}{1+x^2}\right)dx$$`,
    topic: "Put x = tan t",
    tank: {
      f: x`\sin^{-1}\left(\frac{2x}{1+x^2}\right)`,
      F: x`2x\tan^{-1}x-\log(1+x^2)`,
      from: 0,
      to: 1,
      ends: ["0", "1"],
      total: ["π/2 − log 2", x`\frac{\pi}{2}-\log 2`],
    },
    ways: [
      steps(
        "Substitution with new borders",
        x`Put $x = \tan t$. Then the inside is $\sin 2t$.`,
        [
          NEW,
          [
            x`\sin 2t = \frac{2\tan t}{1+\tan^2t}`,
            "Double angle with tangent.",
          ],
          INT.parts,
          INT.tan,
        ],
        [["t", "the new letter"]],
        [
          [
            "New letter",
            x`$$x = \tan t,\quad dx = \sec^2t\,dt$$
$$x = 0\ \to\ t = 0,\qquad x = 1\ \to\ t = \frac{\pi}{4}$$`,
          ],
          ["Integral with t", x`$$\int_0^{\frac{\pi}{4}}2t\sec^2t\,dt$$`],
          [
            "By parts",
            x`$$\left[2t\tan t\right]_0^{\frac{\pi}{4}}-2\int_0^{\frac{\pi}{4}}\tan t\,dt$$`,
          ],
          ["Result", x`$$\frac{\pi}{2}-\log 2$$`],
        ],
        [
          [
            "What do we see?",
            x`$\frac{2x}{1+x^2}$ is the formula for $\sin 2t$ with $x = \tan t$.`,
          ],
          ["New letter", x`$$x = \tan t,\quad dx = \sec^2t\,dt$$`],
          [
            "New borders",
            x`$$x = 0\ \to\ t = 0$$
$$x = 1\ \to\ t = \frac{\pi}{4}$$`,
          ],
          [
            "Integral with t",
            x`$$\sin^{-1}(\sin 2t) = 2t$$
$$\int_0^{\frac{\pi}{4}}2t\sec^2t\,dt$$`,
          ],
          [
            "By parts",
            x`First function $2t$, second function $\sec^2t$.
$$\left[2t\tan t\right]_0^{\frac{\pi}{4}}-2\int_0^{\frac{\pi}{4}}\tan t\,dt$$`,
          ],
          [
            "Both parts",
            x`$$2\cdot\frac{\pi}{4}\cdot 1 = \frac{\pi}{2}$$
$$2\int_0^{\frac{\pi}{4}}\tan t\,dt = 2\cdot\frac12\log 2 = \log 2$$`,
          ],
          ["Result", x`$$\frac{\pi}{2}-\log 2$$`],
        ],
      ),
    ],
    answer: x`$\dfrac{\pi}{2}-\log 2$`,
  }),
  water({
    n: 4,
    integral: x`\int_0^2x\sqrt{x+2}\,dx`,
    ask: x`Evaluate the integral using substitution:
$$\int_0^2x\sqrt{x+2}\,dx$$
(Put $x+2 = t^2$)`,
    topic: "Use the hint: x + 2 = t²",
    tank: {
      f: x`x\sqrt{x+2}`,
      F: x`\frac25(x+2)^{\frac52}-\frac43(x+2)^{\frac32}`,
      from: 0,
      to: 2,
      ends: ["0", "2"],
      total: ["16√2(√2 + 1)/15", x`\frac{16\sqrt2}{15}(\sqrt2+1)`],
    },
    ways: [
      steps(
        "Substitution with new borders",
        "Put $x+2 = t^2$. Then the root disappears.",
        [NEW, INT.power],
        [["t", "the new letter: the root itself"]],
        [
          [
            "New letter",
            x`$$x = t^2-2,\quad dx = 2t\,dt$$
$$x = 0\ \to\ t = \sqrt2,\qquad x = 2\ \to\ t = 2$$`,
          ],
          [
            "Integral with t",
            x`$$\int_{\sqrt2}^2(t^2-2)\cdot t\cdot 2t\,dt = 2\int_{\sqrt2}^2(t^4-2t^2)\,dt$$`,
          ],
          [
            "Integrate",
            x`$$2\left[\frac{t^5}{5}-\frac{2t^3}{3}\right]_{\sqrt2}^2$$`,
          ],
          ["Result", x`$$\frac{16\sqrt2}{15}(\sqrt2+1)$$`],
        ],
        [
          [
            "Why t²?",
            x`With $x+2 = t^2$ is $\sqrt{x+2} = t$. The root is gone.`,
          ],
          ["New letter", x`$$x = t^2-2,\quad dx = 2t\,dt$$`],
          [
            "New borders",
            x`$$x = 0\ \to\ t = \sqrt2$$
$$x = 2\ \to\ t = 2$$`,
          ],
          [
            "Integral with t",
            x`$$\int_{\sqrt2}^2(t^2-2)\cdot t\cdot 2t\,dt = 2\int_{\sqrt2}^2(t^4-2t^2)\,dt$$`,
          ],
          [
            "Upper border",
            x`$$2\left(\frac{32}{5}-\frac{16}{3}\right) = \frac{32}{15}$$`,
          ],
          [
            "Lower border",
            x`$$2\left(\frac{4\sqrt2}{5}-\frac{4\sqrt2}{3}\right) = -\frac{16\sqrt2}{15}$$`,
          ],
          [
            "Subtract",
            x`$$\frac{32}{15}+\frac{16\sqrt2}{15} = \frac{16\sqrt2}{15}(\sqrt2+1)$$`,
          ],
        ],
      ),
    ],
    answer: x`$\dfrac{16\sqrt2}{15}(\sqrt2+1)$`,
  }),
  water({
    n: 5,
    integral: x`\int_0^{\frac{\pi}{2}}\frac{\sin x}{1+\cos^2x}\,dx`,
    ask: x`Evaluate the integral using substitution:
$$\int_0^{\frac{\pi}{2}}\frac{\sin x}{1+\cos^2x}\,dx$$`,
    topic: "The borders change places",
    tank: {
      f: x`\frac{\sin x}{1+\cos^2x}`,
      F: x`-\tan^{-1}(\cos x)`,
      from: 0,
      to: PI / 2,
      ends: ["0", "π/2"],
      total: ["π/4", x`\frac{\pi}{4}`],
    },
    ways: [
      change(x`\int_0^{\frac{\pi}{2}}\frac{\sin x}{1+\cos^2x}\,dx`, {
        t: x`\cos x`,
        dt: x`-\sin x`,
        why: x`The derivative of $\cos x$ is $-\sin x$.`,
        borders: [
          ["0", "1"],
          [x`\frac{\pi}{2}`, "0"],
        ],
        inner: x`-\int_1^0\frac{dt}{1+t^2} = \int_0^1\frac{dt}{1+t^2}`,
        solve: [
          [
            "Integrate",
            x`The minus turns the borders around.
$$\left[\tan^{-1}t\right]_0^1 = \frac{\pi}{4}-0$$`,
          ],
        ],
        result: x`\frac{\pi}{4}`,
        used: [
          [
            x`\int_a^bf\,dx = -\int_b^af\,dx`,
            "Changing the borders gives a minus.",
          ],
          INT.atan,
        ],
      }),
    ],
    answer: x`$\dfrac{\pi}{4}$`,
  }),
  water({
    n: 6,
    integral: x`\int_0^2\frac{dx}{x+4-x^2}`,
    ask: x`Evaluate the integral using substitution:
$$\int_0^2\frac{dx}{x+4-x^2}$$`,
    topic: "Complete the square",
    tank: {
      f: x`\frac{1}{x+4-x^2}`,
      F: x`\frac{1}{\sqrt{17}}\log\left|\frac{\sqrt{17}+2x-1}{\sqrt{17}-2x+1}\right|`,
      from: 0,
      to: 2,
      ends: ["0", "2"],
      total: ["≈ 0.57", x`\frac{1}{\sqrt{17}}\log\frac{21+5\sqrt{17}}{4}`],
    },
    ways: [
      steps(
        "Complete the square, new borders",
        x`$x+4-x^2 = \frac{17}{4}-\left(x-\frac12\right)^2$. Then use the formula for $a^2-t^2$.`,
        [NEW, INT.logB],
        [
          ["t", x`$x-\frac12$`],
          ["a", x`$\frac{\sqrt{17}}{2}$`],
        ],
        [
          [
            "Complete the square",
            x`$$x+4-x^2 = \frac{17}{4}-\left(x-\frac12\right)^2$$`,
          ],
          [
            "New letter and borders",
            x`$$t = x-\frac12,\quad dt = dx$$
$$x = 0\ \to\ t = -\frac12,\qquad x = 2\ \to\ t = \frac32$$`,
          ],
          [
            "Use the formula",
            x`$$\frac{1}{\sqrt{17}}\left[\log\left|\frac{\sqrt{17}+2t}{\sqrt{17}-2t}\right|\right]_{-\frac12}^{\frac32}$$`,
          ],
          ["Result", x`$$\frac{1}{\sqrt{17}}\log\frac{21+5\sqrt{17}}{4}$$`],
        ],
        [
          [
            "Complete the square",
            x`Take the minus out: $4-(x^2-x) = 4+\frac14-\left(x-\frac12\right)^2$.
$$x+4-x^2 = \frac{17}{4}-\left(x-\frac12\right)^2$$`,
          ],
          [
            "New letter and borders",
            x`$$t = x-\frac12,\quad dt = dx$$
$$x = 0\ \to\ t = -\frac12$$
$$x = 2\ \to\ t = \frac32$$`,
          ],
          [
            "Use the formula",
            x`$a = \frac{\sqrt{17}}{2}$, so $2a = \sqrt{17}$.
$$\frac{1}{\sqrt{17}}\left[\log\left|\frac{\sqrt{17}+2t}{\sqrt{17}-2t}\right|\right]_{-\frac12}^{\frac32}$$`,
          ],
          [
            "Put in the borders",
            x`$$\log\frac{\sqrt{17}+3}{\sqrt{17}-3}-\log\frac{\sqrt{17}-1}{\sqrt{17}+1}$$
$$= \log\frac{(\sqrt{17}+3)(\sqrt{17}+1)}{(\sqrt{17}-3)(\sqrt{17}-1)}$$`,
          ],
          [
            "Multiply the brackets",
            x`$$\frac{20+4\sqrt{17}}{20-4\sqrt{17}} = \frac{5+\sqrt{17}}{5-\sqrt{17}}$$`,
          ],
          [
            "Remove the root below",
            x`Multiply top and bottom with $5+\sqrt{17}$.
$$\frac{(5+\sqrt{17})^2}{25-17} = \frac{42+10\sqrt{17}}{8} = \frac{21+5\sqrt{17}}{4}$$`,
          ],
          ["Result", x`$$\frac{1}{\sqrt{17}}\log\frac{21+5\sqrt{17}}{4}$$`],
        ],
      ),
    ],
    answer: x`$\dfrac{1}{\sqrt{17}}\log\dfrac{21+5\sqrt{17}}{4}$`,
  }),
  water({
    n: 7,
    integral: x`\int_{-1}^1\frac{dx}{x^2+2x+5}`,
    ask: x`Evaluate the integral using substitution:
$$\int_{-1}^1\frac{dx}{x^2+2x+5}$$`,
    topic: "Complete the square",
    tank: {
      f: x`\frac{1}{x^2+2x+5}`,
      F: x`\frac12\tan^{-1}\frac{x+1}{2}`,
      from: -1,
      to: 1,
      ends: ["−1", "1"],
      total: ["π/8", x`\frac{\pi}{8}`],
    },
    ways: [
      change(x`\int_{-1}^1\frac{dx}{x^2+2x+5}`, {
        t: "x+1",
        dt: "1",
        why: "Complete the square: $x^2+2x+5 = (x+1)^2+4$. So put $t = x+1$.",
        borders: [
          ["-1", "0"],
          ["1", "2"],
        ],
        inner: x`\int_0^2\frac{dt}{t^2+4}`,
        solve: [
          [
            "Integrate",
            x`Formula with $a = 2$:
$$\left[\frac12\tan^{-1}\frac t2\right]_0^2 = \frac12\cdot\frac{\pi}{4}-0$$`,
          ],
        ],
        result: x`\frac{\pi}{8}`,
        used: [INT.atanA],
      }),
    ],
    answer: x`$\dfrac{\pi}{8}$`,
  }),
  water({
    n: 8,
    integral: x`\int_1^2\left(\frac1x-\frac{1}{2x^2}\right)e^{2x}\,dx`,
    ask: x`Evaluate the integral using substitution:
$$\int_1^2\left(\frac1x-\frac{1}{2x^2}\right)e^{2x}\,dx$$`,
    topic: "A function plus its derivative",
    tank: {
      f: x`\left(\frac1x-\frac{1}{2x^2}\right)e^{2x}`,
      F: x`\frac{e^{2x}}{2x}`,
      from: 1,
      to: 2,
      ends: ["1", "2"],
      total: ["e²(e² − 2)/4", x`\frac{e^2(e^2-2)}{4}`],
    },
    ways: [
      steps(
        "Substitution, then the rule for eˣ",
        x`Put $t = 2x$. Then the bracket is a function plus its derivative.`,
        [NEW, INT.ex],
        [["t", "the new letter, $t = 2x$"]],
        [
          [
            "New letter and borders",
            x`$$t = 2x,\quad dx = \frac{dt}{2}$$
$$x = 1\ \to\ t = 2,\qquad x = 2\ \to\ t = 4$$`,
          ],
          [
            "Integral with t",
            x`$$\int_2^4\left(\frac1t-\frac{1}{t^2}\right)e^t\,dt$$`,
          ],
          [
            "Use the rule",
            x`$$\left[\frac{e^t}{t}\right]_2^4 = \frac{e^4}{4}-\frac{e^2}{2} = \frac{e^2(e^2-2)}{4}$$`,
          ],
        ],
        [
          [
            "New letter and borders",
            x`$$t = 2x,\quad dx = \frac{dt}{2}$$
$$x = 1\ \to\ t = 2$$
$$x = 2\ \to\ t = 4$$`,
          ],
          [
            "Write the bracket with t",
            x`$x = \frac t2$, so $\frac1x = \frac2t$ and $\frac{1}{2x^2} = \frac{2}{t^2}$.
$$\int_2^4\left(\frac2t-\frac{2}{t^2}\right)e^t\cdot\frac{dt}{2} = \int_2^4\left(\frac1t-\frac{1}{t^2}\right)e^t\,dt$$`,
          ],
          [
            "Function and derivative",
            x`$$f(t) = \frac1t,\quad f'(t) = -\frac{1}{t^2}$$
The rule for $e^t(f+f')$ fits.`,
          ],
          [
            "Integrate",
            x`$$\left[\frac{e^t}{t}\right]_2^4 = \frac{e^4}{4}-\frac{e^2}{2}$$`,
          ],
          ["Take out e²", x`$$\frac{e^2(e^2-2)}{4}$$`],
        ],
      ),
    ],
    answer: x`$\dfrac{e^2(e^2-2)}{4}$`,
  }),
  water({
    n: 9,
    integral: x`\int_{\frac13}^1\frac{(x-x^3)^{\frac13}}{x^4}\,dx`,
    ask: x`The value of the integral $\displaystyle\int_{\frac13}^1\frac{(x-x^3)^{\frac13}}{x^4}\,dx$ is`,
    options: ["(A) $6$", "(B) $0$", "(C) $3$", "(D) $4$"],
    topic: "Take out x³ below the root",
    tank: {
      f: x`\frac{(x-x^3)^{\frac13}}{x^4}`,
      F: x`-\frac38\left(\frac{1}{x^2}-1\right)^{\frac43}`,
      from: 1 / 3,
      to: 1,
      ends: ["1/3", "1"],
      total: ["6", "6"],
    },
    ways: [
      steps(
        "Substitution with new borders",
        x`Take $x^3$ out of the root. Then put $t = \frac{1}{x^2}-1$.`,
        [NEW, INT.power],
        [["t", x`$\frac{1}{x^2}-1$`]],
        [
          [
            "Take out x³",
            x`$$(x-x^3)^{\frac13} = x\left(\frac{1}{x^2}-1\right)^{\frac13}$$
$$f(x) = \left(\frac{1}{x^2}-1\right)^{\frac13}\cdot\frac{1}{x^3}$$`,
          ],
          [
            "New letter and borders",
            x`$$t = \frac{1}{x^2}-1,\quad dt = -\frac{2}{x^3}\,dx$$
$$x = \frac13\ \to\ t = 8,\qquad x = 1\ \to\ t = 0$$`,
          ],
          [
            "Integrate",
            x`$$\frac12\int_0^8t^{\frac13}\,dt = \frac12\cdot\frac34\cdot 16 = 6$$
Answer **(A)**.`,
          ],
        ],
        [
          [
            "Take out x³ below the root",
            x`$x-x^3 = x^3\left(\frac{1}{x^2}-1\right)$. The third root of $x^3$ is $x$.
$$(x-x^3)^{\frac13} = x\left(\frac{1}{x^2}-1\right)^{\frac13}$$`,
          ],
          [
            "Divide by x⁴",
            x`$$f(x) = \left(\frac{1}{x^2}-1\right)^{\frac13}\cdot\frac{1}{x^3}$$`,
          ],
          [
            "New letter",
            x`$$t = \frac{1}{x^2}-1,\quad dt = -\frac{2}{x^3}\,dx$$
So $\frac{1}{x^3}\,dx = -\frac12\,dt$.`,
          ],
          [
            "New borders",
            x`$$x = \frac13\ \to\ t = 9-1 = 8$$
$$x = 1\ \to\ t = 0$$`,
          ],
          [
            "Integral with t",
            x`$$-\frac12\int_8^0t^{\frac13}\,dt = \frac12\int_0^8t^{\frac13}\,dt$$`,
          ],
          [
            "Integrate",
            x`$8^{\frac43} = 2^4 = 16$
$$\frac12\left[\frac34t^{\frac43}\right]_0^8 = \frac12\cdot\frac34\cdot 16 = 6$$`,
          ],
          [
            "Choose",
            "Answer **(A)**. (The list of answers in some prints of the book says (D). The calculation and the tank in the picture both give 6.)",
          ],
        ],
      ),
    ],
    answer: "(A) $6$",
  }),
  water({
    n: 10,
    integral: x`\int_0^xt\sin t\,dt`,
    ask: x`If $f(x) = \displaystyle\int_0^xt\sin t\,dt$, then $f'(x)$ is`,
    options: [
      x`(A) $\cos x+x\sin x$`,
      x`(B) $x\sin x$`,
      x`(C) $x\cos x$`,
      x`(D) $\sin x+x\cos x$`,
    ],
    topic: "How fast does the water rise now?",
    tank: {
      title: "The water f(x) and the flow x sin x",
      f: x`t\sin t`,
      F: x`\sin t-t\cos t`,
      letter: "t",
      from: 0,
      to: PI,
      ends: ["0", "x = π"],
      total: ["π", x`\pi`],
      note: "The speed of the water level is exactly the flow of the tap at this moment.",
    },
    ways: [
      steps(
        "First fundamental theorem",
        "The water rises exactly as fast as the tap flows now.",
        [
          [
            x`\frac{d}{dx}\int_a^xf(t)\,dt = f(x)`,
            "The derivative of the area function is the function itself.",
          ],
        ],
        [
          ["x", "upper border: the time until now"],
          ["t", "letter inside the integral"],
        ],
        [
          [
            "Use the theorem",
            x`$$f'(x) = \frac{d}{dx}\int_0^xt\sin t\,dt = x\sin x$$`,
          ],
          ["Choose", "Answer **(B)**."],
        ],
        [
          [
            "Think of the tank",
            x`$f(x)$ is the water that has come in until the time $x$. $f'(x)$ is the speed of the water now.`,
          ],
          [
            "Speed of the water = flow of the tap",
            x`The flow at the time $x$ is $x\sin x$.
$$f'(x) = x\sin x$$`,
          ],
          [
            "Test it by integration",
            x`$$\int_0^xt\sin t\,dt = \sin x-x\cos x$$
$$\frac{d}{dx}(\sin x-x\cos x) = \cos x-\cos x+x\sin x = x\sin x$$`,
          ],
          ["Choose", "Answer **(B)**."],
        ],
      ),
    ],
    answer: x`(B) $x\sin x$`,
  }),
];
