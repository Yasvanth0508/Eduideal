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
    if (domain === "integer")
      return [label, slug === "peptide-bonds" ? 2 : 1, 50, 1, initial];
    if (domain === "percent") return [label, 0, 100, 1, initial];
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

for (const [source, section, mass] of [
  ["Sucrose", "2.1", 342],
  ["Starch", "2.2", 162],
] as const) {
  add(
    `${source.toLowerCase()}-hydrolysis`,
    section,
    `Glucose from ${source.toLowerCase()}`,
    mass === 342
      ? "Complete hydrolysis gives equal masses of glucose and fructose. The graph shows glucose alone."
      : "Each 162 g of dry starch repeat units incorporates 18 g of water on complete hydrolysis.",
    [
      [
        "G",
        ["Glucose (g)", 180, "nonnegative"],
        tex`\frac{180}{${mass}}S`,
        ({ S }) => (180 * S) / mass,
      ],
      [
        "S",
        [`${source} (g)`, mass, "nonnegative"],
        tex`\frac{${mass}}{180}G`,
        ({ G }) => (G * mass) / 180,
      ],
    ],
  );
}
add(
  "pentaacetate",
  "2.7 10.4",
  "Glucose acetylation",
  "Each of the five hydroxyl groups consumes one equivalent of acetic anhydride.",
  [
    ["A", ["Acetic anhydride (mol)", 5, "nonnegative"], "5G", ({ G }) => 5 * G],
    ["G", ["Glucose (mol)", 1, "nonnegative"], "A/5", ({ A }) => A / 5],
  ],
);
add(
  "invert-sugar",
  "3.2",
  "Rotation of a glucose–fructose mixture",
  "For these two sugars only, use the specific rotations in the lesson under the same conditions. Equal masses give a negative specific rotation.",
  [
    [
      "R",
      ["Specific rotation (°)", -19.95, "real"],
      tex`52.5\frac{p}{100}-92.4\left(1-\frac{p}{100}\right)`,
      ({ p }) => 1.449 * p - 92.4,
    ],
    [
      "p",
      ["Glucose by mass (%)", 50, "percent"],
      tex`\frac{100(R+92.4)}{144.9}`,
      ({ R }) => (100 * (R + 92.4)) / 144.9,
    ],
  ],
);
add(
  "starch-composition",
  "4.2",
  "Starch composition",
  "Assume starch contains only amylose and amylopectin. Try 15–20% amylose.",
  [
    ["B", ["Amylopectin (%)", 82, "percent"], "100-A", ({ A }) => 100 - A],
    ["A", ["Amylose (%)", 18, "percent"], "100-B", ({ B }) => 100 - B],
  ],
);
add(
  "peptide-bonds",
  "6.1",
  "Peptide bonds in one chain",
  "For a single linear peptide with at least two residues, count the joins. Each join corresponds to one water molecule lost in condensation. Read whole numbers only.",
  [
    ["b", ["Peptide bonds", 9, "integer"], "n-1", ({ n }) => n - 1],
    ["n", ["Residues", 10, "integer"], "b+1", ({ b }) => b + 1],
  ],
);
add(
  "dna-pairs",
  "9.5",
  "Hydrogen bonds in paired DNA",
  "Each A–T pair contributes two hydrogen bonds and each G–C pair contributes three. Use whole pairs of both types.",
  [
    [
      "H",
      ["Hydrogen bonds", 50, "integer"],
      "2a+3g",
      ({ a, g }) => 2 * a + 3 * g,
    ],
    [
      "a",
      ["A–T pairs", 10, "integer"],
      tex`\frac{H-3g}{2}`,
      ({ H, g }) => (H - 3 * g) / 2,
    ],
    [
      "g",
      ["G–C pairs", 10, "integer"],
      tex`\frac{H-2a}{3}`,
      ({ H, a }) => (H - 2 * a) / 3,
    ],
  ],
);
export const biomoleculesFormulas: FormulaItem[] = experiments.map((item) => ({
  slug: item.slug,
  title: item.title,
  category: item.graph,
  description: item.observe,
  formula: item.formula,
  component: dynamic(() =>
    import("../chemical-kinetics/formulas/widget").then(({ Studio }) => {
      return function BiomoleculesWidget() {
        return createElement(Studio, { item, modes: modes[item.slug] });
      };
    }),
  ),
}));
