import { withModels, type Question } from "../shared/exercises";
import { halvesModel } from "./3d-models/stories";
import { INT, steps, water, type Pair, type Step } from "./ways";

const x = String.raw;
const PI = Math.PI;
const P =
  "By using the properties of definite integrals, evaluate the integral:\n";
const I: Pair = ["I", "short name for the integral that we look for"];
const ask = (integral: string) => `${P}$$${integral}$$`;
interface Mirror {
  /** The same integral read from the other side. */
  other: string;
  how: string;
  sum: string;
  solve: Step[];
  result: string;
  used?: Pair[];
}
/** I with f(x) plus I with f(a − x): the sum is easy. */
const twice = (
  integral: string,
  rule: string,
  { other, how, sum, solve, result, used = [] }: Mirror,
) =>
  steps(
    "Read it from the other side, then add",
    `Replace x by ${rule}. The integral stays the same. The sum of both is easy.`,
    [INT.mirror, ...used],
    [I, ["a-x", "the same place, measured from the right border"]],
    [
      ["From the other side", `$$I = ${integral}$$\n$$I = ${other}$$`],
      ["Add both", `$$2I = ${sum}$$`],
      [
        "Solve",
        `${solve.map(([, text]) => text).join("\n")}\n$$I = ${result}$$`,
      ],
    ],
    [
      [
        "The idea",
        "In the picture two children fill the same field. The blue part belongs to $f(x)$, the orange part to $f(a-x)$. Both parts are equally large, because one is the mirror picture of the other.",
      ],
      ["Call the integral I", `$$I = ${integral}$$`],
      [`Replace x by ${rule}`, `${how}\n$$I = ${other}$$`],
      ["Add both lines", `$$2I = ${sum}$$`],
      ...solve,
      ["Divide by 2", `$$I = ${result}$$`],
    ],
  );
const ratio = (
  n: number,
  top: string,
  other: string,
  integral: string,
  topic: string,
) =>
  water({
    n,
    integral,
    ask: ask(integral),
    topic,
    tank: {
      f: x`\frac{${top}}{${top}+${other}}`,
      from: 0,
      to: PI / 2,
      ends: ["0", "π/2"],
      total: ["π/4", x`\frac{\pi}{4}`],
      mirror: {
        f: x`\frac{${other}}{${top}+${other}}`,
        own: "f(x)",
        name: "f(π/2 − x)",
        sum: "1",
      },
      note: "Blue and orange together always reach the height 1. So each part gets half of the rectangle.",
    },
    ways: [
      twice(integral, "π/2 − x", {
        other: x`\int_0^{\frac{\pi}{2}}\frac{${other}}{${other}+${top}}\,dx`,
        how: x`$\sin\left(\frac{\pi}{2}-x\right) = \cos x$ and $\cos\left(\frac{\pi}{2}-x\right) = \sin x$. So sine and cosine change places.`,
        sum: x`\int_0^{\frac{\pi}{2}}\frac{${top}+${other}}{${top}+${other}}\,dx = \int_0^{\frac{\pi}{2}}1\,dx`,
        solve: [
          ["A rectangle", x`$$\int_0^{\frac{\pi}{2}}1\,dx = \frac{\pi}{2}$$`],
        ],
        result: x`\frac{\pi}{4}`,
      }),
    ],
    answer: x`$\dfrac{\pi}{4}$`,
  });

export const questions710: Question[] = withModels(
  [
    water({
      n: 1,
      integral: x`\int_0^{\frac{\pi}{2}}\cos^2x\,dx`,
      ask: ask(x`\int_0^{\frac{\pi}{2}}\cos^2x\,dx`),
      topic: "cos² and sin² share a rectangle",
      tank: {
        f: x`\cos^2x`,
        F: x`\frac x2+\frac{\sin 2x}{4}`,
        from: 0,
        to: PI / 2,
        ends: ["0", "π/2"],
        total: ["π/4", x`\frac{\pi}{4}`],
        mirror: { f: x`\sin^2x`, own: "cos² x", name: "sin² x", sum: "1" },
        note: "cos² x and sin² x together always give 1. So each gets half of the rectangle.",
      },
      ways: [
        twice(x`\int_0^{\frac{\pi}{2}}\cos^2x\,dx`, "π/2 − x", {
          other: x`\int_0^{\frac{\pi}{2}}\sin^2x\,dx`,
          how: x`$\cos\left(\frac{\pi}{2}-x\right) = \sin x$`,
          sum: x`\int_0^{\frac{\pi}{2}}(\cos^2x+\sin^2x)\,dx = \int_0^{\frac{\pi}{2}}1\,dx`,
          solve: [
            ["A rectangle", x`$$\int_0^{\frac{\pi}{2}}1\,dx = \frac{\pi}{2}$$`],
          ],
          result: x`\frac{\pi}{4}`,
          used: [INT.one],
        }),
      ],
      answer: x`$\dfrac{\pi}{4}$`,
    }),
    ratio(
      2,
      x`\sqrt{\sin x}`,
      x`\sqrt{\cos x}`,
      x`\int_0^{\frac{\pi}{2}}\frac{\sqrt{\sin x}}{\sqrt{\sin x}+\sqrt{\cos x}}\,dx`,
      "Two parts that share a rectangle",
    ),
    ratio(
      3,
      x`\sin^{\frac32}x`,
      x`\cos^{\frac32}x`,
      x`\int_0^{\frac{\pi}{2}}\frac{\sin^{\frac32}x}{\sin^{\frac32}x+\cos^{\frac32}x}\,dx`,
      "The same with another power",
    ),
    ratio(
      4,
      x`\cos^5x`,
      x`\sin^5x`,
      x`\int_0^{\frac{\pi}{2}}\frac{\cos^5x}{\sin^5x+\cos^5x}\,dx`,
      "The same with the power 5",
    ),
    water({
      n: 5,
      integral: x`\int_{-5}^5|x+2|\,dx`,
      ask: ask(x`\int_{-5}^5|x+2|\,dx`),
      topic: "Two triangles",
      tank: {
        f: "|x+2|",
        from: -5,
        to: 5,
        ends: ["−5", "5"],
        total: ["29", "29"],
      },
      ways: [
        steps(
          "Split at the corner",
          "The sign of x + 2 changes at −2. So split there.",
          [
            INT.split,
            [
              x`|x+2| = \begin{cases}x+2, & x\ge -2\\ -(x+2), & x<-2\end{cases}`,
              "Absolute value with two rules.",
            ],
          ],
          [["|x+2|", "distance of $x$ from $-2$"]],
          [
            [
              "Split at −2",
              x`$$\int_{-5}^{-2}-(x+2)\,dx+\int_{-2}^5(x+2)\,dx$$`,
            ],
            [
              "Integrate",
              x`$$-\left[\frac{x^2}{2}+2x\right]_{-5}^{-2}+\left[\frac{x^2}{2}+2x\right]_{-2}^5$$`,
            ],
            ["Put in the borders", x`$$\frac92+\frac{49}{2} = 29$$`],
          ],
          [
            [
              "Where is the corner?",
              "$x+2 = 0$ for $x = -2$. Left of it $x+2$ is negative, so the absolute value changes the sign.",
            ],
            [
              "Split at −2",
              x`$$\int_{-5}^{-2}-(x+2)\,dx+\int_{-2}^5(x+2)\,dx$$`,
            ],
            [
              "First part",
              x`$$-\left[\frac{x^2}{2}+2x\right]_{-5}^{-2} = -\left[(2-4)-\left(\frac{25}{2}-10\right)\right]$$
$$-\left(-2-\frac52\right) = \frac92$$`,
            ],
            [
              "Second part",
              x`$$\left(\frac{25}{2}+10\right)-(2-4) = \frac{49}{2}$$`,
            ],
            ["Add", x`$$\frac92+\frac{49}{2} = 29$$`],
          ],
        ),
        steps(
          "Two triangles",
          "The graph is a V. So the area is two triangles.",
          [
            [
              x`\text{area} = \frac12\times\text{base}\times\text{height}`,
              "Area of a triangle.",
            ],
          ],
          [[x`\text{base}`, "length on the x-axis"]],
          [
            [
              "Left triangle",
              x`Base from $-5$ to $-2$: 3. Height $|-5+2| = 3$.
$$\frac12\times 3\times 3 = \frac92$$`,
            ],
            [
              "Right triangle",
              x`Base from $-2$ to $5$: 7. Height $5+2 = 7$.
$$\frac12\times 7\times 7 = \frac{49}{2}$$
$$\frac92+\frac{49}{2} = 29$$`,
            ],
          ],
          [
            [
              "Look at the graph",
              "It touches the axis at $-2$. Left and right of it are triangles.",
            ],
            ["Left triangle", x`$$\frac12\times 3\times 3 = \frac92$$`],
            ["Right triangle", x`$$\frac12\times 7\times 7 = \frac{49}{2}$$`],
            ["Add", x`$$\frac92+\frac{49}{2} = 29$$`],
          ],
        ),
      ],
      answer: "$29$",
    }),
    water({
      n: 6,
      integral: x`\int_2^8|x-5|\,dx`,
      ask: ask(x`\int_2^8|x-5|\,dx`),
      topic: "Two equal triangles",
      tank: { f: "|x-5|", from: 2, to: 8, ends: ["2", "8"], total: ["9", "9"] },
      ways: [
        steps(
          "Split at the corner",
          "The sign of x − 5 changes at 5. So split there.",
          [INT.split, INT.power],
          [["|x-5|", "distance of $x$ from 5"]],
          [
            ["Split at 5", x`$$\int_2^5(5-x)\,dx+\int_5^8(x-5)\,dx$$`],
            [
              "Integrate",
              x`$$\left[5x-\frac{x^2}{2}\right]_2^5+\left[\frac{x^2}{2}-5x\right]_5^8$$`,
            ],
            ["Put in the borders", x`$$\frac92+\frac92 = 9$$`],
          ],
          [
            ["Where is the corner?", "$x-5 = 0$ for $x = 5$."],
            ["Split at 5", x`$$\int_2^5(5-x)\,dx+\int_5^8(x-5)\,dx$$`],
            [
              "First part",
              x`$$\left(25-\frac{25}{2}\right)-(10-2) = \frac92$$`,
            ],
            [
              "Second part",
              x`$$(32-40)-\left(\frac{25}{2}-25\right) = \frac92$$`,
            ],
            [
              "Add",
              x`$$\frac92+\frac92 = 9$$
Check with triangles: both have the base 3 and the height 3.`,
            ],
          ],
        ),
      ],
      answer: "$9$",
    }),
    water({
      n: 7,
      integral: x`\int_0^1x(1-x)^n\,dx`,
      ask: ask(x`\int_0^1x(1-x)^n\,dx`),
      topic: "The bracket becomes a simple power",
      tank: {
        title: "f(x) = x(1 − x)ⁿ for n = 2",
        f: "x(1-x)^2",
        F: x`\frac{x^2}{2}-\frac{2x^3}{3}+\frac{x^4}{4}`,
        from: 0,
        to: 1,
        ends: ["0", "1"],
        total: ["1/12", x`\frac{1}{12}`],
      },
      ways: [
        steps(
          "Read it from the other side",
          "Replace x by 1 − x. Then the bracket is only xⁿ.",
          [INT.mirror, INT.power],
          [["n", "a fixed number"], I],
          [
            [
              "Replace x by 1 − x",
              x`$$I = \int_0^1(1-x)x^n\,dx = \int_0^1(x^n-x^{n+1})\,dx$$`,
            ],
            [
              "Integrate",
              x`$$I = \left[\frac{x^{n+1}}{n+1}-\frac{x^{n+2}}{n+2}\right]_0^1 = \frac{1}{n+1}-\frac{1}{n+2}$$`,
            ],
            ["Result", x`$$I = \frac{1}{(n+1)(n+2)}$$`],
          ],
          [
            [
              "What is the problem?",
              "$(1-x)^n$ is hard to multiply out. But $x^n$ is easy.",
            ],
            [
              "Replace x by 1 − x",
              x`$1-(1-x) = x$, so
$$I = \int_0^1(1-x)x^n\,dx$$`,
            ],
            ["Multiply", x`$$I = \int_0^1(x^n-x^{n+1})\,dx$$`],
            [
              "Integrate and put in the borders",
              x`At 0 everything is 0.
$$I = \frac{1}{n+1}-\frac{1}{n+2}$$`,
            ],
            [
              "One fraction",
              x`$$I = \frac{(n+2)-(n+1)}{(n+1)(n+2)} = \frac{1}{(n+1)(n+2)}$$
For $n = 2$ as in the picture: $\frac{1}{3\times 4} = \frac{1}{12}$.`,
            ],
          ],
        ),
      ],
      answer: x`$\dfrac{1}{(n+1)(n+2)}$`,
    }),
    water({
      n: 8,
      integral: x`\int_0^{\frac{\pi}{4}}\log(1+\tan x)\,dx`,
      ask: ask(x`\int_0^{\frac{\pi}{4}}\log(1+\tan x)\,dx`),
      topic: "Both parts together reach log 2",
      tank: {
        f: x`\log(1+\tan x)`,
        from: 0,
        to: PI / 4,
        ends: ["0", "π/4"],
        total: ["(π/8) log 2", x`\frac{\pi}{8}\log 2`],
        mirror: {
          f: x`\log\left(\frac{2}{1+\tan x}\right)`,
          own: "f(x)",
          name: "f(π/4 − x)",
          sum: x`\log 2`,
        },
        note: "Blue and orange together always reach the height log 2. So each part gets half of the rectangle.",
      },
      ways: [
        twice(x`\int_0^{\frac{\pi}{4}}\log(1+\tan x)\,dx`, "π/4 − x", {
          other: x`\int_0^{\frac{\pi}{4}}\log\frac{2}{1+\tan x}\,dx`,
          how: x`$$\tan\left(\frac{\pi}{4}-x\right) = \frac{1-\tan x}{1+\tan x}$$
$$1+\frac{1-\tan x}{1+\tan x} = \frac{2}{1+\tan x}$$`,
          sum: x`\int_0^{\frac{\pi}{4}}\log 2\,dx`,
          solve: [
            [
              "A rectangle",
              x`The logarithms add up: $\log(1+\tan x)+\log\frac{2}{1+\tan x} = \log 2$.
$$2I = \frac{\pi}{4}\log 2$$`,
            ],
          ],
          result: x`\frac{\pi}{8}\log 2`,
          used: [
            [
              x`\tan(A-B) = \frac{\tan A-\tan B}{1+\tan A\tan B}`,
              "Tangent of a difference.",
            ],
          ],
        }),
      ],
      answer: x`$\dfrac{\pi}{8}\log 2$`,
    }),
    water({
      n: 9,
      integral: x`\int_0^2x\sqrt{2-x}\,dx`,
      ask: ask(x`\int_0^2x\sqrt{2-x}\,dx`),
      topic: "The root becomes simple",
      tank: {
        f: x`x\sqrt{2-x}`,
        F: x`\frac25(2-x)^{\frac52}-\frac43(2-x)^{\frac32}`,
        from: 0,
        to: 2,
        ends: ["0", "2"],
        total: ["16√2/15", x`\frac{16\sqrt2}{15}`],
      },
      ways: [
        steps(
          "Read it from the other side",
          "Replace x by 2 − x. Then the root is only √x.",
          [INT.mirror, INT.power],
          [I],
          [
            [
              "Replace x by 2 − x",
              x`$$I = \int_0^2(2-x)\sqrt x\,dx = \int_0^2\left(2x^{\frac12}-x^{\frac32}\right)dx$$`,
            ],
            [
              "Integrate",
              x`$$I = \left[\frac43x^{\frac32}-\frac25x^{\frac52}\right]_0^2$$`,
            ],
            [
              "Result",
              x`$$I = \frac{8\sqrt2}{3}-\frac{8\sqrt2}{5} = \frac{16\sqrt2}{15}$$`,
            ],
          ],
          [
            [
              "What is the problem?",
              x`$\sqrt{2-x}$ is not nice. But $\sqrt x$ is easy.`,
            ],
            [
              "Replace x by 2 − x",
              x`$2-(2-x) = x$, so
$$I = \int_0^2(2-x)\sqrt x\,dx$$`,
            ],
            [
              "Multiply",
              x`$$I = \int_0^2\left(2x^{\frac12}-x^{\frac32}\right)dx$$`,
            ],
            [
              "Integrate",
              x`$$I = \left[\frac43x^{\frac32}-\frac25x^{\frac52}\right]_0^2$$`,
            ],
            [
              "Put in 2",
              x`$2^{\frac32} = 2\sqrt2$ and $2^{\frac52} = 4\sqrt2$.
$$I = \frac{8\sqrt2}{3}-\frac{8\sqrt2}{5}$$`,
            ],
            [
              "One fraction",
              x`$$\frac{40\sqrt2-24\sqrt2}{15} = \frac{16\sqrt2}{15}$$`,
            ],
          ],
        ),
      ],
      answer: x`$\dfrac{16\sqrt2}{15}$`,
    }),
    water({
      n: 10,
      integral: x`\int_0^{\frac{\pi}{2}}(2\log\sin x-\log\sin 2x)\,dx`,
      ask: ask(x`\int_0^{\frac{\pi}{2}}(2\log\sin x-\log\sin 2x)\,dx`),
      topic: "Only a fixed number is left",
      tank: {
        title: "f(x) = 2 log sin x − log sin 2x",
        f: x`2\log(\sin x)-\log(\sin 2x)`,
        from: 0,
        to: PI / 2,
        ends: ["0", "π/2"],
        total: ["(π/2) log ½", x`\frac{\pi}{2}\log\frac12`],
        flow: [-3.4, 2.4],
      },
      ways: [
        steps(
          "First logarithm rules, then the other side",
          x`$\sin 2x = 2\sin x\cos x$. Then most parts cancel.`,
          [
            INT.mirror,
            [
              x`\log\sin 2x = \log 2+\log\sin x+\log\cos x`,
              "Logarithm of the double angle formula.",
            ],
          ],
          [I],
          [
            [
              "Use the double angle",
              x`$$I = \int_0^{\frac{\pi}{2}}(\log\sin x-\log\cos x-\log 2)\,dx$$`,
            ],
            [
              "From the other side",
              x`$$\int_0^{\frac{\pi}{2}}\log\sin x\,dx = \int_0^{\frac{\pi}{2}}\log\cos x\,dx$$
So these two parts cancel.`,
            ],
            [
              "Result",
              x`$$I = -\frac{\pi}{2}\log 2 = \frac{\pi}{2}\log\frac12$$`,
            ],
          ],
          [
            [
              "Double angle",
              x`$$\log\sin 2x = \log(2\sin x\cos x)$$
$$= \log 2+\log\sin x+\log\cos x$$`,
            ],
            [
              "Subtract",
              x`$$2\log\sin x-\log\sin 2x = \log\sin x-\log\cos x-\log 2$$`,
            ],
            [
              "Read one part from the other side",
              x`Replace $x$ by $\frac{\pi}{2}-x$: sine becomes cosine.
$$\int_0^{\frac{\pi}{2}}\log\sin x\,dx = \int_0^{\frac{\pi}{2}}\log\cos x\,dx$$`,
            ],
            [
              "Cancel",
              "The two parts have the same value and opposite signs. Only $-\\log 2$ is left.",
            ],
            [
              "A rectangle",
              x`$$I = -\log 2\cdot\frac{\pi}{2}$$
$$I = \frac{\pi}{2}\log\frac12$$`,
            ],
          ],
        ),
      ],
      answer: x`$\dfrac{\pi}{2}\log\dfrac12$`,
    }),
    water({
      n: 11,
      integral: x`\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\sin^2x\,dx`,
      ask: ask(x`\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\sin^2x\,dx`),
      topic: "Left and right are equal",
      tank: {
        f: x`\sin^2x`,
        F: x`\frac x2-\frac{\sin 2x}{4}`,
        from: -PI / 2,
        to: PI / 2,
        ends: ["−π/2", "π/2"],
        total: ["π/2", x`\frac{\pi}{2}`],
      },
      ways: [
        steps(
          "Even function",
          "sin² x is the same for x and −x. So take the right half two times.",
          [INT.even, INT.half],
          [
            [
              x`\text{even}`,
              "$f(-x) = f(x)$: left and right are mirror pictures",
            ],
          ],
          [
            [
              "Take the right half two times",
              x`$$2\int_0^{\frac{\pi}{2}}\sin^2x\,dx = \int_0^{\frac{\pi}{2}}(1-\cos 2x)\,dx$$`,
            ],
            [
              "Integrate",
              x`$$\left[x-\frac{\sin 2x}{2}\right]_0^{\frac{\pi}{2}} = \frac{\pi}{2}$$`,
            ],
          ],
          [
            [
              "Even or odd?",
              x`$$\sin^2(-x) = (-\sin x)^2 = \sin^2x$$
The function is even.`,
            ],
            [
              "Take the right half two times",
              x`$$2\int_0^{\frac{\pi}{2}}\sin^2x\,dx$$`,
            ],
            ["Remove the square", x`$$2\sin^2x = 1-\cos 2x$$`],
            [
              "Integrate",
              x`$$\left[x-\frac{\sin 2x}{2}\right]_0^{\frac{\pi}{2}} = \frac{\pi}{2}-0$$`,
            ],
          ],
        ),
      ],
      answer: x`$\dfrac{\pi}{2}$`,
    }),
    water({
      n: 12,
      integral: x`\int_0^{\pi}\frac{x\,dx}{1+\sin x}`,
      ask: ask(x`\int_0^{\pi}\frac{x\,dx}{1+\sin x}`),
      topic: "The x on top disappears",
      tank: {
        f: x`\frac{x}{1+\sin x}`,
        from: 0,
        to: PI,
        ends: ["0", "π"],
        total: ["π", x`\pi`],
        mirror: {
          f: x`\frac{\pi-x}{1+\sin x}`,
          own: "f(x)",
          name: "f(π − x)",
          sum: x`\frac{\pi}{1+\sin x}`,
        },
        note: "The upper line is the sum of both parts. In the sum there is no x on top any more.",
      },
      ways: [
        twice(x`\int_0^{\pi}\frac{x\,dx}{1+\sin x}`, "π − x", {
          other: x`\int_0^{\pi}\frac{(\pi-x)\,dx}{1+\sin x}`,
          how: x`$\sin(\pi-x) = \sin x$. So only the top changes.`,
          sum: x`\int_0^{\pi}\frac{\pi\,dx}{1+\sin x}`,
          solve: [
            [
              "Multiply with 1 − sin x",
              x`$$\frac{1}{1+\sin x} = \frac{1-\sin x}{\cos^2x} = \sec^2x-\sec x\tan x$$`,
            ],
            [
              "Integrate",
              x`$$2I = \pi\left[\tan x-\sec x\right]_0^{\pi}$$
$$\pi\left[(0+1)-(0-1)\right] = 2\pi$$`,
            ],
          ],
          result: x`\pi`,
          used: [INT.sec2, INT.sectan],
        }),
      ],
      answer: x`$\pi$`,
    }),
    water({
      n: 13,
      integral: x`\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\sin^7x\,dx`,
      ask: ask(x`\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\sin^7x\,dx`),
      topic: "First out, then in: nothing is left",
      tank: {
        f: x`\sin^7x`,
        from: -PI / 2,
        to: PI / 2,
        ends: ["−π/2", "π/2"],
        total: ["0", "0"],
      },
      ways: [
        steps(
          "Odd function",
          "The left part and the right part cancel.",
          [INT.odd],
          [[x`\text{odd}`, "$f(-x) = -f(x)$"]],
          [
            ["Even or odd?", x`$$\sin^7(-x) = (-\sin x)^7 = -\sin^7x$$`],
            [
              "Result",
              "The function is odd and the borders are opposite numbers. So the integral is $0$.",
            ],
          ],
          [
            [
              "Look at the borders",
              x`They are $-\frac{\pi}{2}$ and $\frac{\pi}{2}$: the same distance on both sides of 0.`,
            ],
            [
              "Even or odd?",
              x`An odd power keeps the minus.
$$\sin^7(-x) = (-\sin x)^7 = -\sin^7x$$`,
            ],
            [
              "Result",
              "Left of 0 the area is negative, right of 0 it is positive, and both are equally large. So the integral is $0$. No calculation is needed.",
            ],
          ],
        ),
      ],
      answer: "$0$",
    }),
    water({
      n: 14,
      integral: x`\int_0^{2\pi}\cos^5x\,dx`,
      ask: ask(x`\int_0^{2\pi}\cos^5x\,dx`),
      topic: "Four equal pieces with different signs",
      tank: {
        f: x`\cos^5x`,
        F: x`\sin x-\frac23\sin^3x+\frac15\sin^5x`,
        from: 0,
        to: 2 * PI,
        ends: ["0", "2π"],
        total: ["0", "0"],
      },
      ways: [
        steps(
          "Two properties",
          "First fold at π, then look at 0 to π.",
          [
            [
              x`f(2a-x) = f(x)\Rightarrow\int_0^{2a}f\,dx = 2\int_0^af\,dx`,
              "Both halves are equal.",
            ],
            [
              x`f(2a-x) = -f(x)\Rightarrow\int_0^{2a}f\,dx = 0`,
              "Both halves cancel.",
            ],
          ],
          [["2a", "the upper border"]],
          [
            [
              "Fold at π",
              x`$\cos^5(2\pi-x) = \cos^5x$, so
$$\int_0^{2\pi}\cos^5x\,dx = 2\int_0^{\pi}\cos^5x\,dx$$`,
            ],
            [
              "Fold at π/2",
              x`$\cos^5(\pi-x) = -\cos^5x$, so this integral is $0$.`,
            ],
            ["Result", "$$2\\times 0 = 0$$"],
          ],
          [
            [
              "Fold at π",
              x`$\cos(2\pi-x) = \cos x$. Both halves are equal.
$$\int_0^{2\pi}\cos^5x\,dx = 2\int_0^{\pi}\cos^5x\,dx$$`,
            ],
            [
              "Now from 0 to π",
              x`$\cos(\pi-x) = -\cos x$. With the odd power 5 the minus stays.
$$\cos^5(\pi-x) = -\cos^5x$$`,
            ],
            ["The halves cancel", x`$$\int_0^{\pi}\cos^5x\,dx = 0$$`],
            [
              "Result",
              "$$2\\times 0 = 0$$\nIn the picture the tank fills, empties, goes below the start and comes back to 0.",
            ],
          ],
        ),
      ],
      answer: "$0$",
    }),
    water({
      n: 15,
      integral: x`\int_0^{\frac{\pi}{2}}\frac{\sin x-\cos x}{1+\sin x\cos x}\,dx`,
      ask: ask(
        x`\int_0^{\frac{\pi}{2}}\frac{\sin x-\cos x}{1+\sin x\cos x}\,dx`,
      ),
      topic: "The mirror picture is the opposite",
      tank: {
        f: x`\frac{\sin x-\cos x}{1+\sin x\cos x}`,
        from: 0,
        to: PI / 2,
        ends: ["0", "π/2"],
        total: ["0", "0"],
      },
      ways: [
        steps(
          "Read it from the other side",
          "Sine and cosine change places. Then the top gets a minus.",
          [INT.mirror],
          [I],
          [
            [
              "From the other side",
              x`$$I = \int_0^{\frac{\pi}{2}}\frac{\cos x-\sin x}{1+\cos x\sin x}\,dx = -I$$`,
            ],
            ["Result", x`$$2I = 0\ \Rightarrow\ I = 0$$`],
          ],
          [
            [
              "Replace x by π/2 − x",
              x`$\sin$ and $\cos$ change places.
$$I = \int_0^{\frac{\pi}{2}}\frac{\cos x-\sin x}{1+\cos x\sin x}\,dx$$`,
            ],
            [
              "Compare with the beginning",
              x`The lower part is the same, the upper part has the opposite sign. So $I = -I$.`,
            ],
            [
              "Result",
              x`$$2I = 0$$
$$I = 0$$`,
            ],
          ],
        ),
      ],
      answer: "$0$",
    }),
    water({
      n: 16,
      integral: x`\int_0^{\pi}\log(1+\cos x)\,dx`,
      ask: ask(x`\int_0^{\pi}\log(1+\cos x)\,dx`),
      topic: "Three times a property",
      tank: {
        f: x`\log(1+\cos x)`,
        from: 0,
        to: PI,
        ends: ["0", "π"],
        total: ["−π log 2", x`-\pi\log 2`],
        flow: [-5, 1.2],
      },
      ways: [
        steps(
          "From the other side, then log sin x",
          x`$1+\cos x$ and $1-\cos x$ together give $\sin^2x$.`,
          [
            INT.mirror,
            INT.one,
            [
              x`f(2a-x) = f(x)\Rightarrow\int_0^{2a}f\,dx = 2\int_0^af\,dx`,
              "Both halves are equal.",
            ],
            [
              x`\int_0^{\frac{\pi}{2}}\log\sin x\,dx = -\frac{\pi}{2}\log 2`,
              "Known from the book (Example 34).",
            ],
          ],
          [I],
          [
            ["From the other side", x`$$I = \int_0^{\pi}\log(1-\cos x)\,dx$$`],
            [
              "Add both",
              x`$$2I = \int_0^{\pi}\log(1-\cos^2x)\,dx = 2\int_0^{\pi}\log\sin x\,dx$$`,
            ],
            [
              "Two equal halves",
              x`$$I = 2\int_0^{\frac{\pi}{2}}\log\sin x\,dx$$`,
            ],
            [
              "Result",
              x`$$I = 2\cdot\left(-\frac{\pi}{2}\log 2\right) = -\pi\log 2$$`,
            ],
          ],
          [
            [
              "Replace x by π − x",
              x`$\cos(\pi-x) = -\cos x$
$$I = \int_0^{\pi}\log(1-\cos x)\,dx$$`,
            ],
            [
              "Add both lines",
              x`$$2I = \int_0^{\pi}\log\left[(1+\cos x)(1-\cos x)\right]dx$$
$$= \int_0^{\pi}\log\sin^2x\,dx = 2\int_0^{\pi}\log\sin x\,dx$$`,
            ],
            [
              "Two equal halves",
              x`$\sin(\pi-x) = \sin x$, so
$$I = 2\int_0^{\frac{\pi}{2}}\log\sin x\,dx$$`,
            ],
            [
              "Call the last integral J",
              x`From the other side: $J = \int_0^{\frac{\pi}{2}}\log\cos x\,dx$. Add both:
$$2J = \int_0^{\frac{\pi}{2}}\log\frac{\sin 2x}{2}\,dx = \int_0^{\frac{\pi}{2}}\log\sin 2x\,dx-\frac{\pi}{2}\log 2$$`,
            ],
            [
              "The first part is J again",
              x`With $t = 2x$ this integral is again $J$. So
$$2J = J-\frac{\pi}{2}\log 2$$
$$J = -\frac{\pi}{2}\log 2$$`,
            ],
            ["Result", x`$$I = 2J = -\pi\log 2$$`],
          ],
        ),
      ],
      answer: x`$-\pi\log 2$`,
    }),
    water({
      n: 17,
      integral: x`\int_0^a\frac{\sqrt x}{\sqrt x+\sqrt{a-x}}\,dx`,
      ask: ask(x`\int_0^a\frac{\sqrt x}{\sqrt x+\sqrt{a-x}}\,dx`),
      topic: "Two parts that share a rectangle",
      tank: {
        title: "f(x) = √x/(√x + √(a − x)) for a = 4",
        f: x`\frac{\sqrt x}{\sqrt x+\sqrt{4-x}}`,
        from: 0,
        to: 4,
        ends: ["0", "a = 4"],
        total: ["a/2 = 2", "2"],
        mirror: {
          f: x`\frac{\sqrt{4-x}}{\sqrt x+\sqrt{4-x}}`,
          own: "f(x)",
          name: "f(a − x)",
          sum: "1",
        },
        note: "Blue and orange together always reach the height 1. So each part gets half of the rectangle.",
      },
      ways: [
        twice(x`\int_0^a\frac{\sqrt x}{\sqrt x+\sqrt{a-x}}\,dx`, "a − x", {
          other: x`\int_0^a\frac{\sqrt{a-x}}{\sqrt{a-x}+\sqrt x}\,dx`,
          how: "$a-(a-x) = x$. So both roots change places.",
          sum: x`\int_0^a1\,dx`,
          solve: [["A rectangle", "$$2I = a$$"]],
          result: x`\frac a2`,
        }),
      ],
      answer: x`$\dfrac a2$`,
    }),
    water({
      n: 18,
      integral: x`\int_0^4|x-1|\,dx`,
      ask: ask(x`\int_0^4|x-1|\,dx`),
      topic: "A small and a large triangle",
      tank: { f: "|x-1|", from: 0, to: 4, ends: ["0", "4"], total: ["5", "5"] },
      ways: [
        steps(
          "Split at the corner",
          "The sign of x − 1 changes at 1. So split there.",
          [INT.split, INT.power],
          [["|x-1|", "distance of $x$ from 1"]],
          [
            ["Split at 1", x`$$\int_0^1(1-x)\,dx+\int_1^4(x-1)\,dx$$`],
            [
              "Integrate",
              x`$$\left[x-\frac{x^2}{2}\right]_0^1+\left[\frac{x^2}{2}-x\right]_1^4$$`,
            ],
            ["Put in the borders", x`$$\frac12+\frac92 = 5$$`],
          ],
          [
            ["Where is the corner?", "$x-1 = 0$ for $x = 1$."],
            ["Split at 1", x`$$\int_0^1(1-x)\,dx+\int_1^4(x-1)\,dx$$`],
            ["First part", x`$$1-\frac12 = \frac12$$`],
            ["Second part", x`$$(8-4)-\left(\frac12-1\right) = \frac92$$`],
            [
              "Add",
              x`$$\frac12+\frac92 = 5$$
Check with triangles: $\frac12\times 1\times 1$ and $\frac12\times 3\times 3$.`,
            ],
          ],
        ),
      ],
      answer: "$5$",
    }),
    water({
      n: 19,
      integral: x`\int_0^af(x)g(x)\,dx`,
      ask: x`Show that $\displaystyle\int_0^af(x)g(x)\,dx = 2\int_0^af(x)\,dx$, if $f$ and $g$ are defined as $f(x) = f(a-x)$ and $g(x)+g(a-x) = 4$.`,
      topic: "g gives 4 together with its mirror picture",
      tank: {
        title: "Example: a = 4, f(x) = x(4 − x), g(x) = x",
        f: "x(4-x)x",
        from: 0,
        to: 4,
        ends: ["0", "a = 4"],
        total: ["64/3", x`\frac{64}{3}`],
        mirror: {
          f: "x(4-x)(4-x)",
          own: "f(x) · g(x)",
          name: "f(x) · g(a − x)",
          sum: "4x(4-x)",
        },
        note: "The upper line is 4 · f(x). The blue part is half of it. So it is 2 times the area of f.",
      },
      ways: [
        steps(
          "Read it from the other side, then add",
          "Replace x by a − x. Then f stays and g changes.",
          [INT.mirror],
          [I, ["f,\\ g", "two functions. $f$ is equal on both sides"]],
          [
            [
              "From the other side",
              x`$$I = \int_0^af(a-x)g(a-x)\,dx = \int_0^af(x)g(a-x)\,dx$$`,
            ],
            [
              "Add both",
              x`$$2I = \int_0^af(x)\left[g(x)+g(a-x)\right]dx = 4\int_0^af(x)\,dx$$`,
            ],
            [
              "Divide by 2",
              x`$$I = 2\int_0^af(x)\,dx$$
(Shown)`,
            ],
          ],
          [
            ["Call the integral I", x`$$I = \int_0^af(x)g(x)\,dx$$`],
            ["Replace x by a − x", x`$$I = \int_0^af(a-x)g(a-x)\,dx$$`],
            [
              "Use the first condition",
              x`$f(a-x) = f(x)$, so
$$I = \int_0^af(x)g(a-x)\,dx$$`,
            ],
            [
              "Add both lines",
              x`$$2I = \int_0^af(x)\left[g(x)+g(a-x)\right]dx$$`,
            ],
            [
              "Use the second condition",
              x`$g(x)+g(a-x) = 4$, so
$$2I = 4\int_0^af(x)\,dx$$`,
            ],
            [
              "Divide by 2",
              x`$$I = 2\int_0^af(x)\,dx$$
(Shown)`,
            ],
          ],
        ),
      ],
      answer: x`$\int_0^af(x)g(x)\,dx = 2\int_0^af(x)\,dx$`,
    }),
    water({
      n: 20,
      integral: x`\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}(x^3+x\cos x+\tan^5x+1)\,dx`,
      ask: x`The value of $\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}(x^3+x\cos x+\tan^5x+1)\,dx$ is`,
      options: ["(A) $0$", "(B) $2$", x`(C) $\pi$`, "(D) $1$"],
      topic: "Only the number 1 is left",
      tank: {
        title:
          "f and its mirror picture together always give 2 (shown from −1 to 1)",
        f: x`x^3+x\cos x+\tan^5x+1`,
        from: -1,
        to: 1,
        ends: ["−1", "1"],
        total: ["2", "2"],
        note: "Between −1 and 1 the odd parts cancel. Only the area below 1 is left: its width is 2, so the area is 2. In the same way the width π gives π.",
      },
      ways: [
        steps(
          "Odd parts give 0",
          "Look at each part: even or odd?",
          [INT.odd, INT.even],
          [[x`\text{odd}`, "$f(-x) = -f(x)$"]],
          [
            [
              "Find the odd parts",
              x`$x^3$, $x\cos x$ and $\tan^5x$ are odd. Each integral is 0.`,
            ],
            [
              "What is left",
              x`$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}1\,dx = \frac{\pi}{2}-\left(-\frac{\pi}{2}\right) = \pi$$
Answer **(C)**.`,
            ],
          ],
          [
            ["First part", "$(-x)^3 = -x^3$: odd."],
            ["Second part", x`$(-x)\cos(-x) = -x\cos x$: odd.`],
            ["Third part", x`$\tan^5(-x) = -\tan^5x$: odd.`],
            [
              "All odd parts give 0",
              "The borders are opposite numbers. So these three parts give 0 in the sense of the rule for odd functions.",
            ],
            [
              "The number 1",
              x`It is a rectangle with the width $\pi$ and the height 1.
$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}1\,dx = \pi$$
Answer **(C)**.`,
            ],
          ],
        ),
      ],
      answer: x`(C) $\pi$`,
    }),
    water({
      n: 21,
      integral: x`\int_0^{\frac{\pi}{2}}\log\left(\frac{4+3\sin x}{4+3\cos x}\right)dx`,
      ask: x`The value of $\displaystyle\int_0^{\frac{\pi}{2}}\log\left(\frac{4+3\sin x}{4+3\cos x}\right)dx$ is`,
      options: ["(A) $2$", x`(B) $\frac34$`, "(C) $0$", "(D) $-2$"],
      topic: "The fraction turns upside down",
      tank: {
        f: x`\log\left(\frac{4+3\sin x}{4+3\cos x}\right)`,
        from: 0,
        to: PI / 2,
        ends: ["0", "π/2"],
        total: ["0", "0"],
      },
      ways: [
        steps(
          "Read it from the other side",
          "Sine and cosine change places. The fraction turns upside down.",
          [
            INT.mirror,
            [
              x`\log\frac ab = -\log\frac ba`,
              "Turning a fraction around gives a minus.",
            ],
          ],
          [I],
          [
            [
              "From the other side",
              x`$$I = \int_0^{\frac{\pi}{2}}\log\left(\frac{4+3\cos x}{4+3\sin x}\right)dx = -I$$`,
            ],
            [
              "Result",
              x`$$2I = 0\ \Rightarrow\ I = 0$$
Answer **(C)**.`,
            ],
          ],
          [
            [
              "Replace x by π/2 − x",
              x`$\sin$ and $\cos$ change places.
$$I = \int_0^{\frac{\pi}{2}}\log\left(\frac{4+3\cos x}{4+3\sin x}\right)dx$$`,
            ],
            [
              "Compare",
              x`The fraction is upside down. The logarithm gets a minus. So $I = -I$.`,
            ],
            [
              "Result",
              x`$$2I = 0$$
$$I = 0$$
Answer **(C)**.`,
            ],
          ],
        ),
      ],
      answer: "(C) $0$",
    }),
  ],
  { "2": halvesModel },
);
