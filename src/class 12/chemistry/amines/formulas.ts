import dynamic from "next/dynamic";
import { createElement } from "react";
import type {
  Experiment,
  FormulaItem,
  Field,
} from "../chemical-kinetics/formulas";
import {
  field,
  type Variable,
  type Mode,
} from "../chemical-kinetics/formulas/solver";

const tex = String.raw;
type Domain = Variable["domain"];
type Param = [label: string, initial: number, domain?: Domain];
type Equation = [
  symbol: string,
  param: Param,
  rhs?: string,
  compute?: Variable["compute"],
];
export const experiments: Experiment[] = [];
export const modes: Record<string, Mode[]> = {};
function add(
  slug: string,
  sections: string,
  title: string,
  observe: string,
  rows: Equation[],
) {
  const fields = rows.map(([name, [label, value, domain], rhs, compute]) =>
    field(
      name,
      label,
      value,
      domain ?? "positive",
      rhs ? `${name}=${rhs}` : undefined,
      compute,
    ),
  );
  const [result, ...inputs] = fields;
  modes[slug] = fields
    .filter((v) => v.compute)
    .map((target) => ({
      target,
      fields,
      inputs: fields.filter((v) => v !== target),
    }));
  const sliders: Field[] = inputs.map(({ label, initial, domain }) => {
    if (domain === "real") return [label, 0, 14, 0.1, initial];
    if (domain === "positive")
      return [label, initial / 100, initial * 5, initial / 100, initial];
    return [label, 0, initial * 3, initial / 100, initial];
  });
  const curve = (x: number, ...others: number[]) => {
    const values = [x, ...others];
    return result.compute!(
      Object.fromEntries(inputs.map((input, i) => [input.name, values[i]])),
    );
  };
  const item: Experiment = {
    slug,
    sections: sections.split(" "),
    title,
    formula: result.equation!,
    observe,
    graph: `${result.label.split(" (")[0]} vs ${inputs[0].label.split(" (")[0]}`,
    fields: sliders,
    y: result.label,
    start: sliders[0][1],
    curve,
    explain: (x, ...others) =>
      `${inputs[0].label}: ${Number(x.toPrecision(5))} · ${result.label}: ${Number(curve(x, ...others).toPrecision(5))}`,
  };
  experiments.push(item);
  return item;
}

add(
  "base-constant",
  "5.4",
  "Base dissociation constant",
  "Use equilibrium concentrations in mol/L for a dilute aqueous solution. B is the free amine; BH⁺ is its conjugate acid.",
  [
    [
      "K_b",
      ["Base constant", 0.0001],
      tex`\frac{[BH^+][OH^-]}{[B]}`,
      (v) => (v["[BH^+]"] * v["[OH^-]"]) / v["[B]"],
    ],
    [
      "[BH^+]",
      ["Protonated amine (mol/L)", 0.001],
      tex`\frac{K_b[B]}{[OH^-]}`,
      (v) => (v.K_b * v["[B]"]) / v["[OH^-]"],
    ],
    [
      "[OH^-]",
      ["Hydroxide (mol/L)", 0.001],
      tex`\frac{K_b[B]}{[BH^+]}`,
      (v) => (v.K_b * v["[B]"]) / v["[BH^+]"],
    ],
    [
      "[B]",
      ["Free amine (mol/L)", 0.01],
      tex`\frac{[BH^+][OH^-]}{K_b}`,
      (v) => (v["[BH^+]"] * v["[OH^-]"]) / v.K_b,
    ],
  ],
);
add(
  "basic-strength",
  "5.4 6.4 6.5",
  "From base constant to pKᵦ",
  "Multiply the base constant by ten. The pKᵦ falls by one unit, so the base is stronger.",
  [
    [
      "pK_b",
      ["pKᵦ", 4, "real"],
      tex`-\log_{10} K_b`,
      (v) => -Math.log10(v.K_b),
    ],
    ["K_b", ["Base constant", 0.0001], tex`10^{-pK_b}`, (v) => 10 ** -v.pK_b],
  ],
);
add(
  "conjugate-acid",
  "5.1 5.4 6.6",
  "Conjugate acid and base",
  "In water at 25 °C, a stronger base has a weaker conjugate acid. The two pK values sum to approximately 14.",
  [
    ["pK_a", ["Conjugate acid pKₐ", 10, "real"], "14-pK_b", (v) => 14 - v.pK_b],
    ["pK_b", ["Amine pKᵦ", 4, "real"], "14-pK_a", (v) => 14 - v.pK_a],
  ],
);
add(
  "protonation",
  "5.3",
  "Protonation and separation",
  "For a dilute solution of a monobasic amine, half is protonated when the pH equals the pKₐ of its conjugate acid.",
  [
    [
      "P",
      ["Protonated (%)", 50, "percent"],
      tex`\frac{100}{1+10^{pH-pK_a}}`,
      (v) => 100 / (1 + 10 ** (v.pH - v.pK_a)),
    ],
    ["pH", ["Solution pH", 9, "real"]],
    ["pK_a", ["Conjugate acid pKₐ", 9, "real"]],
  ],
);
add(
  "nitro-reduction",
  "3.1",
  "Hydrogen for nitro reduction",
  "For complete hydrogenation, each nitro group requires three hydrogen molecules.",
  [
    [
      "n_{H}",
      ["Hydrogen (mol)", 3, "nonnegative"],
      "3n_{N}",
      (v) => 3 * v["n_{N}"],
    ],
    [
      "n_{N}",
      ["Nitrobenzene (mol)", 1, "nonnegative"],
      "n_{H}/3",
      (v) => v["n_{H}"] / 3,
    ],
  ],
);
add(
  "aniline-bromination",
  "9.2",
  "Bromination of aniline",
  "Three ring hydrogens are replaced per molecule of aniline in the tribromination reaction.",
  [
    [
      "n_{B}",
      ["Bromine (mol)", 3, "nonnegative"],
      "3n_{A}",
      (v) => 3 * v["n_{A}"],
    ],
    [
      "n_{A}",
      ["Aniline (mol)", 1, "nonnegative"],
      "n_{B}/3",
      (v) => v["n_{B}"] / 3,
    ],
  ],
);
add(
  "diazotisation",
  "10.3",
  "Acid for diazotisation",
  "Use the balanced equation with sodium nitrite and hydrochloric acid. This is the theoretical amount of acid.",
  [
    [
      "n_{H}",
      ["Hydrochloric acid (mol)", 2, "nonnegative"],
      "2n_{A}",
      (v) => 2 * v["n_{A}"],
    ],
    [
      "n_{A}",
      ["Aniline (mol)", 1, "nonnegative"],
      "n_{H}/2",
      (v) => v["n_{H}"] / 2,
    ],
  ],
);
export const aminesFormulas: FormulaItem[] = experiments.map((item) => ({
  slug: item.slug,
  title: item.title,
  category: item.graph,
  description: item.observe,
  formula: item.formula,
  component: dynamic(() =>
    import("../chemical-kinetics/formulas/widget").then(({ Studio }) => {
      return function AminesWidget() {
        return createElement(Studio, { item, modes: modes[item.slug] });
      };
    }),
  ),
}));
