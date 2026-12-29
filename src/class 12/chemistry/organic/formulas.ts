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
export const modes: Record<string, Mode[]> = {};
function experiment(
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
    if (domain === "percent") return [label, 0, 100, 1, initial];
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
  return item;
}

function ratio(
  slug: string,
  section: string,
  title: string,
  observe: string,
  [out, y, n]: [string, string, number],
  [input, x, d]: [string, string, number],
) {
  return experiment(slug, section, title, observe, [
    [
      out,
      [`${y} (mol)`, n, "nonnegative"],
      `${n === 1 ? "" : n}${input}${d === 1 ? "" : "/" + d}`,
      (v) => (v[input] * n) / d,
    ],
    [
      input,
      [`${x} (mol)`, d, "nonnegative"],
      `${d === 1 ? "" : d}${out}${n === 1 ? "" : "/" + n}`,
      (v) => (v[out] * d) / n,
    ],
  ]);
}

export const haloExperiments = [
  experiment(
    "bond-dipole",
    "2.1",
    "C–X bond dipole",
    "Separate equal and opposite charges by a distance d. Enter q in units of 10⁻¹⁹ C and d in pm. The result describes one bond, not the vector sum for a molecule.",
    [
      [tex`\mu`, ["Bond dipole (10⁻³¹ C m)", 60], "qd", (v) => v.q * v.d],
      ["d", ["Distance (pm)", 150], tex`\mu/q`, (v) => v[tex`\mu`] / v.q],
      [
        "q",
        ["Charge magnitude (10⁻¹⁹ C)", 0.4],
        tex`\mu/d`,
        (v) => v[tex`\mu`] / v.d,
      ],
    ],
  ),
  ratio(
    "phosphorus-trichloride",
    "3.2",
    "Alcohol conversion by PCl₃",
    "One mole of PCl₃ can convert three moles of alcohol to alkyl chloride. Assume complete conversion.",
    ["n_{ROH}", "Alcohol", 3],
    ["n_{PCl_3}", "Phosphorus trichloride", 1],
  ),
  experiment(
    "liquid-density",
    "5.5",
    "Density of a liquid halide",
    "Compare the calculated density with water at about 1 g/mL. An immiscible liquid denser than water forms the lower layer.",
    [
      [tex`\rho`, ["Density (g/mL)", 1.3], "m/V", (v) => v.m / v.V],
      ["m", ["Mass (g)", 13], tex`\rho V`, (v) => v[tex`\rho`] * v.V],
      ["V", ["Volume (mL)", 10], tex`m/\rho`, (v) => v.m / v[tex`\rho`]],
    ],
  ),
  experiment(
    "sn2-rate",
    "6.3 6.5",
    "SN2 substitution rate",
    "Double the nucleophile concentration at fixed halide concentration. The rate doubles because both reactants participate in the same step.",
    [
      [
        "r",
        ["Rate (mol/L/s)", 0.001],
        "k[RX][Nu^-]",
        (v) => v.k * v["[RX]"] * v["[Nu^-]"],
      ],
      [
        "[Nu^-]",
        ["Nucleophile (mol/L)", 0.1],
        tex`\frac{r}{k[RX]}`,
        (v) => v.r / (v.k * v["[RX]"]),
      ],
      [
        "[RX]",
        ["Halide (mol/L)", 0.2],
        tex`\frac{r}{k[Nu^-]}`,
        (v) => v.r / (v.k * v["[Nu^-]"]),
      ],
      [
        "k",
        ["Rate constant (L/mol/s)", 0.05],
        tex`\frac{r}{[RX][Nu^-]}`,
        (v) => v.r / (v["[RX]"] * v["[Nu^-]"]),
      ],
    ],
  ),
  experiment(
    "sn1-rate",
    "6.4 6.5",
    "SN1 substitution rate",
    "Only the halide concentration enters the rate law. Doubling it doubles the rate at a fixed rate constant.",
    [
      ["r", ["Rate (mol/L/s)", 0.002], "k[RX]", (v) => v.k * v["[RX]"]],
      ["[RX]", ["Halide (mol/L)", 0.2], "r/k", (v) => v.r / v.k],
      ["k", ["Rate constant (s⁻¹)", 0.01], "r/[RX]", (v) => v.r / v["[RX]"]],
    ],
  ),
  experiment(
    "optical-rotation",
    "6.6 6.8",
    "Rotation of an enantiomer mixture",
    "Keep path length and total concentration fixed. Let p be the percentage of the (+) enantiomer. Equal proportions give zero rotation.",
    [
      [
        tex`\alpha`,
        ["Observed rotation (°)", 10, "real"],
        tex`(p/50-1)\alpha_{+}`,
        (v) => (v.p / 50 - 1) * v[tex`\alpha_{+}`],
      ],
      [
        "p",
        ["Positive enantiomer (%)", 75, "percent"],
        tex`50(1+\alpha/\alpha_{+})`,
        (v) => 50 * (1 + v[tex`\alpha`] / v[tex`\alpha_{+}`]),
      ],
      [tex`\alpha_{+}`, ["Pure positive rotation (°)", 20]],
    ],
  ),
  ratio(
    "wurtz",
    "8.2",
    "Wurtz coupling",
    "Two identical alkyl halide molecules form one alkane. Calculate the theoretical yield with sufficient sodium.",
    ["n_{RR}", "Alkane", 1],
    ["n_{RX}", "Alkyl halide", 2],
  ),
];

export const alcoholsExperiments = [
  ratio(
    "sodium-alcohol",
    "6.3",
    "Hydrogen released by sodium",
    "Two molecules of a monohydric alcohol release one molecule of hydrogen on complete reaction with sodium.",
    ["n_{H_2}", "Hydrogen", 1],
    ["n_{ROH}", "Alcohol", 2],
  ),
  experiment(
    "acid-strength",
    "6.4 6.5",
    "Acid strength and pKₐ",
    "Phenol has pKₐ close to 10. Multiply Kₐ by ten to see why a stronger acid has a smaller pKₐ.",
    [
      [
        "pK_a",
        ["pKₐ", 10, "real"],
        tex`-\log_{10} K_a`,
        (v) => -Math.log10(v.K_a),
      ],
      ["K_a", ["Acid constant", 1e-10], "10^{-pK_a}", (v) => 10 ** -v.pK_a],
    ],
  ),
  experiment(
    "phenol-dissociation",
    "6.5",
    "Phenol dissociation constant",
    "Use equilibrium concentrations in mol/L for a dilute solution. PhOH represents phenol and PhO⁻ represents phenoxide.",
    [
      [
        "K_a",
        ["Acid constant", 1e-10],
        tex`\frac{[PhO^-][H_3O^+]}{[PhOH]}`,
        (v) => (v["[PhO^-]"] * v["[H_3O^+]"]) / v["[PhOH]"],
      ],
      [
        "[PhO^-]",
        ["Phenoxide (mol/L)", 1e-6],
        tex`\frac{K_a[PhOH]}{[H_3O^+]}`,
        (v) => (v.K_a * v["[PhOH]"]) / v["[H_3O^+]"],
      ],
      [
        "[H_3O^+]",
        ["Hydronium (mol/L)", 1e-6],
        tex`\frac{K_a[PhOH]}{[PhO^-]}`,
        (v) => (v.K_a * v["[PhOH]"]) / v["[PhO^-]"],
      ],
      [
        "[PhOH]",
        ["Phenol (mol/L)", 0.01],
        tex`\frac{[PhO^-][H_3O^+]}{K_a}`,
        (v) => (v["[PhO^-]"] * v["[H_3O^+]"]) / v.K_a,
      ],
    ],
  ),
  ratio(
    "tribromophenol",
    "8.1",
    "Bromination of phenol",
    "A bromine molecule is consumed at each of the three substituted positions in the bromine water test.",
    ["n_{Br_2}", "Bromine", 3],
    ["n_{PhOH}", "Phenol", 1],
  ),
  ratio(
    "methanol-synthesis",
    "9.1",
    "Hydrogen demand for methanol",
    "Use the mole ratio in the balanced equation for hydrogenation of CO to methanol.",
    ["n_{H_2}", "Hydrogen", 2],
    ["n_{CO}", "Carbon monoxide", 1],
  ),
  ratio(
    "fermentation",
    "9.2",
    "Theoretical ethanol yield",
    "Each glucose molecule gives two ethanol molecules and two carbon dioxide molecules. Actual yields can be lower.",
    ["n_{EtOH}", "Ethanol", 2],
    ["n_{glucose}", "Glucose", 1],
  ),
  ratio(
    "diethyl-ether",
    "10.1",
    "Ether from ethanol",
    "At 413 K, two ethanol molecules can form one ether molecule and water. Assume complete conversion to ether.",
    ["n_{Et_2O}", "Diethyl ether", 1],
    ["n_{EtOH}", "Ethanol", 2],
  ),
];
const widgets = (experiments: Experiment[]): FormulaItem[] =>
  experiments.map((item) => ({
    slug: item.slug,
    title: item.title,
    category: item.graph,
    description: item.observe,
    formula: item.formula,
    component: dynamic(() =>
      import("../chemical-kinetics/formulas/widget").then(({ Studio }) => {
        return function OrganicWidget() {
          return createElement(Studio, { item, modes: modes[item.slug] });
        };
      }),
    ),
  }));

export const haloFormulas = widgets(haloExperiments);
export const alcoholsFormulas = widgets(alcoholsExperiments);
