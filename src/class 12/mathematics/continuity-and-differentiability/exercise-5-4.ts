import type { Question } from "../shared/exercises";
import { hill } from "../shared/hill";
import { chainQuestion } from "./make";
import { free, RULE, rules, spread, twoWay } from "./ways";

const x = String.raw;
const quotient1 = hill({
  title: "eˣ/sin x",
  y: x`\frac{e^x}{\sin x}`,
  dy: x`\frac{e^x(\sin x-\cos x)}{\sin^2x}`,
  x: [0.35, 2.5],
  panel: {
    kind: "bars",
    rows: [
      ["from eˣ", x`\frac{e^x}{\sin x}`],
      ["from sin x", x`-\frac{e^x\cos x}{\sin^2x}`],
    ],
    total: ["slope", x`\frac{e^x(\sin x-\cos x)}{\sin^2x}`],
  },
});
const sum6 = hill({
  title: "eˣ + e^(x²) + e^(x³) + e^(x⁴) + e^(x⁵)",
  y: "e^x+e^{x^2}+e^{x^3}+e^{x^4}+e^{x^5}",
  dy: "e^x+2xe^{x^2}+3x^2e^{x^3}+4x^3e^{x^4}+5x^4e^{x^5}",
  x: [-0.9, 1],
  first: 0.6,
  panel: {
    kind: "bars",
    rows: [
      ["from eˣ", "e^x"],
      ["from e^(x²)", "2xe^{x^2}"],
      ["from e^(x³)", "3x^2e^{x^3}"],
      ["from e^(x⁴)", "4x^3e^{x^4}"],
      ["from e^(x⁵)", "5x^4e^{x^5}"],
    ],
    total: ["slope", "e^x+2xe^{x^2}+3x^2e^{x^3}+4x^3e^{x^4}+5x^4e^{x^5}"],
  },
});
const quotient9 = hill({
  title: "cos x/log x",
  y: x`\frac{\cos x}{\log x}`,
  dy: x`\frac{-(x\sin x\log x+\cos x)}{x(\log x)^2}`,
  x: [1.5, 9],
  panel: {
    kind: "bars",
    rows: [
      ["from cos x", x`-\frac{\sin x}{\log x}`],
      ["from log x", x`-\frac{\cos x}{x(\log x)^2}`],
    ],
    total: ["slope", x`\frac{-(x\sin x\log x+\cos x)}{x(\log x)^2}`],
  },
});
export const questions54: Question[] = [
  {
    n: 1,
    ask: x`Differentiate with respect to $x$:
$$\frac{e^x}{\sin x}$$`,
    topic: "A quotient with the exponential function",
    story: quotient1,
    ways: spread(quotient1, [
      twoWay("quotient", {
        y: x`\frac{e^x}{\sin x}`,
        u: "e^x",
        v: x`\sin x`,
        du: "e^x",
        dv: x`\cos x`,
        put: x`\frac{e^x\sin x-e^x\cos x}{\sin^2x}`,
        result: x`\frac{e^x(\sin x-\cos x)}{\sin^2x}`,
        used: ["exp", "sin"],
        say: ["The exponential function does not change.", ""],
        steps: [
          [
            "Take out eˣ",
            x`Both parts on top have the factor $e^x$.
$$e^x\sin x-e^x\cos x = e^x(\sin x-\cos x)$$
$\sin x$ must not be 0. So $x\ne n\pi$.`,
          ],
        ],
      }),
    ]),
    answer: x`$\dfrac{e^x(\sin x-\cos x)}{\sin^2x},\ x\ne n\pi$`,
  },
  chainQuestion(
    2,
    "An inverse sine in the exponent",
    ["sin⁻¹ x", "eᵘ"],
    {
      y: x`e^{\sin^{-1}x}`,
      layers: [
        [x`\sin^{-1}x`, x`\frac{1}{\sqrt{1-x^2}}`],
        ["e^u", "e^u"],
      ],
      factors: [x`e^{\sin^{-1}x}`, x`\frac{1}{\sqrt{1-x^2}}`],
      result: x`\frac{e^{\sin^{-1}x}}{\sqrt{1-x^2}}`,
    },
    { x: [-0.95, 0.95], title: "e^(sin⁻¹ x)" },
  ),
  chainQuestion(
    3,
    "A power in the exponent",
    ["x³", "eᵘ"],
    {
      y: "e^{x^3}",
      layers: [
        ["x^3", "3x^2"],
        ["e^u", "e^u"],
      ],
      factors: ["e^{x^3}", "3x^2"],
      result: "3x^2e^{x^3}",
    },
    { x: [-1.4, 1.25], title: "e^(x³)" },
  ),
  chainQuestion(
    4,
    "Three gears",
    ["e⁻ˣ", "tan⁻¹ u", "sin u"],
    {
      y: x`\sin(\tan^{-1}e^{-x})`,
      layers: [
        ["e^{-x}", "-e^{-x}"],
        [x`\tan^{-1}u`, x`\frac{1}{1+u^2}`],
        [x`\sin u`, x`\cos u`],
      ],
      factors: [x`\cos(\tan^{-1}e^{-x})`, x`\frac{1}{1+e^{-2x}}`, "-e^{-x}"],
      result: x`\frac{-e^{-x}\cos(\tan^{-1}e^{-x})}{1+e^{-2x}}`,
    },
    { x: [-2.4, 3], title: "sin(tan⁻¹ e⁻ˣ)" },
  ),
  chainQuestion(
    5,
    "Three gears with a logarithm outside",
    ["eˣ", "cos u", "log u"],
    {
      y: x`\log(\cos e^x)`,
      layers: [
        ["e^x", "e^x"],
        [x`\cos u`, x`-\sin u`],
        [x`\log u`, x`\frac1u`],
      ],
      factors: [x`\frac{1}{\cos e^x}`, x`-\sin e^x`, "e^x"],
      result: x`-e^x\tan e^x`,
    },
    { x: [-2, 0.36], title: "log(cos eˣ)" },
  ),
  {
    n: 6,
    ask: "Differentiate with respect to $x$:\n$$e^x+e^{x^2}+\\dots+e^{x^5}$$",
    topic: "Five parts, one slope",
    story: sum6,
    ways: spread(sum6, [
      free(
        "Part by part",
        "The dots mean: go on in the same way. So there are five parts.",
        rules("exp", "chain", "power"),
        [["x^n", "exponent of one part, with $n = 1, 2, 3, 4, 5$"]],
        [
          ["One part", x`$$\frac{d}{dx}e^{x^n} = e^{x^n}\cdot n\,x^{n-1}$$`],
          [
            "Add all five",
            x`$$\frac{dy}{dx} = e^x+2xe^{x^2}+3x^2e^{x^3}$$
$$+4x^3e^{x^4}+5x^4e^{x^5}$$`,
          ],
        ],
        ["Write all parts", "$$y = e^x+e^{x^2}+e^{x^3}+e^{x^4}+e^{x^5}$$"],
        [
          "Rule for one part",
          x`Outside is $e^u$, inside is $u = x^n$. The exponential function stays, then multiply with the derivative of the exponent.
$$\frac{d}{dx}e^{x^n} = e^{x^n}\cdot n\,x^{n-1}$$`,
        ],
        [
          "Use it five times",
          x`$$e^x\to e^x$$
$$e^{x^2}\to 2xe^{x^2}$$
$$e^{x^3}\to 3x^2e^{x^3}$$
$$e^{x^4}\to 4x^3e^{x^4}$$
$$e^{x^5}\to 5x^4e^{x^5}$$`,
        ],
        [
          "Add",
          x`$$\frac{dy}{dx} = e^x+2xe^{x^2}+3x^2e^{x^3}$$
$$+4x^3e^{x^4}+5x^4e^{x^5}$$`,
        ],
      ),
    ]),
    answer: "$e^x+2xe^{x^2}+3x^2e^{x^3}+4x^3e^{x^4}+5x^4e^{x^5}$",
  },
  chainQuestion(
    7,
    "A root, a power and a root",
    ["√x", "eᵘ", "√u"],
    {
      y: x`\sqrt{e^{\sqrt x}}`,
      domain: "x>0",
      layers: [
        [x`\sqrt x`, x`\frac{1}{2\sqrt x}`],
        ["e^u", "e^u"],
        [x`\sqrt u`, x`\frac{1}{2\sqrt u}`],
      ],
      factors: [
        x`\frac{1}{2\sqrt{e^{\sqrt x}}}`,
        x`e^{\sqrt x}`,
        x`\frac{1}{2\sqrt x}`,
      ],
      tidy: x`\frac{e^{\sqrt x}}{4\sqrt x\sqrt{e^{\sqrt x}}}`,
      result: x`\frac{e^{\sqrt x}}{4\sqrt{xe^{\sqrt x}}}`,
    },
    { x: [0.15, 9], title: "√(e^√x)" },
  ),
  chainQuestion(
    8,
    "A logarithm inside a logarithm",
    ["log x", "log u"],
    {
      y: x`\log(\log x)`,
      domain: "x>1",
      layers: [
        [x`\log x`, x`\frac1x`],
        [x`\log u`, x`\frac1u`],
      ],
      factors: [x`\frac{1}{\log x}`, x`\frac1x`],
      result: x`\frac{1}{x\log x}`,
    },
    { x: [1.2, 7] },
  ),
  {
    n: 9,
    ask: x`Differentiate with respect to $x$:
$$\frac{\cos x}{\log x},\quad x>0$$`,
    topic: "A quotient with a logarithm",
    story: quotient9,
    ways: spread(quotient9, [
      twoWay("quotient", {
        y: x`\frac{\cos x}{\log x}`,
        u: x`\cos x`,
        v: x`\log x`,
        du: x`-\sin x`,
        dv: x`\frac1x`,
        put: x`\frac{-\sin x\log x-\cos x\cdot\frac1x}{(\log x)^2}`,
        result: x`\frac{-(x\sin x\log x+\cos x)}{x(\log x)^2}`,
        used: ["cos", "log"],
        steps: [
          [
            "Remove the small fraction",
            x`Multiply the upper and the lower part with $x$.
$$\frac{-x\sin x\log x-\cos x}{x(\log x)^2}$$`,
          ],
        ],
      }),
    ]),
    answer: x`$\dfrac{-(x\sin x\log x+\cos x)}{x(\log x)^2}$`,
  },
  chainQuestion(
    10,
    "A sum inside a cosine",
    ["log x + eˣ", "cos u"],
    {
      y: x`\cos(\log x+e^x)`,
      domain: "x>0",
      layers: [
        [x`\log x+e^x`, x`\frac1x+e^x`],
        [x`\cos u`, x`-\sin u`],
      ],
      factors: [x`-\sin(\log x+e^x)`, x`\frac1x+e^x`],
      result: x`-\left(\frac1x+e^x\right)\sin(\log x+e^x)`,
      more: [RULE.exp, RULE.log],
    },
    { x: [0.12, 1.9], title: "cos(log x + eˣ)" },
  ),
];
