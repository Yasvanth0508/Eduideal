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
const F = 96500;
const R = 8.314;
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
const molar = "Λₘ (S cm²/mol)";
const conduct = "κ (S/cm)";
const volts = "E (V)";
const electrons: Param = ["Electrons n", 2, "integer"];
const temp: Param = ["Temperature (K)", 298];
const log = Math.log;
const exp = Math.exp;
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
    if (domain === "integer") return [label, 1, 8, 1, initial];
    if (domain === "real") return [label, -2, 2, 0.01, initial];
    if (domain === "fraction") return [label, 0.001, 0.999, 0.001, initial];
    if (label === "Temperature (K)") return [label, 250, 450, 1, initial];
    return [label, initial / 100, initial * 3, initial / 100, initial];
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
// Products and quotients use the same factors for the forward and inverse expressions.
type Factor = [symbol: string, param: Param];
function ratio(
  slug: string,
  sections: string,
  title: string,
  tip: string,
  out: Factor,
  top: Factor[],
  bottom: Factor[],
  scale = 1,
) {
  const make = (
    lhs: Factor,
    num: Factor[],
    den: Factor[],
    factor: number,
  ): Equation => {
    const symbols = (entries: Factor[]) =>
      entries.map(([symbol]) => symbol).join("\\,");
    const n =
      (factor > 1 ? String(Math.round(factor)) : "") + symbols(num) || "1";
    const d = (factor < 1 ? String(Math.round(1 / factor)) : "") + symbols(den);
    return [
      ...lhs,
      d ? tex`\frac{${n}}{${d}}` : n,
      (values) => {
        const product = (entries: Factor[]) =>
          entries.reduce((v, [key]) => v * values[key], 1);
        return (factor * product(num)) / product(den);
      },
    ];
  };
  const rows: Equation[] = [make(out, top, bottom, scale)];
  for (const part of top)
    rows.push(
      make(
        part,
        [out, ...bottom],
        top.filter((v) => v !== part),
        1 / scale,
      ),
    );
  for (const part of bottom)
    rows.push(
      make(part, top, [out, ...bottom.filter((v) => v !== part)], scale),
    );
  return add(slug, sections, title, tip, rows);
}
const rho: Factor = ["\\rho", ["ρ (Ω cm)", 12]];
const resistance: Factor = ["R", ["R (Ω)", 100]];
const length: Factor = ["l", ["Separation (cm)", 2]];
const area: Factor = ["A", ["Area (cm²)", 1]];
const kappa: Factor = ["\\kappa", [conduct, 0.01]];
const cell: Factor = ["G^*", ["Cell constant (cm⁻¹)", 1]];
const lambda: Factor = ["\\Lambda_m", [molar, 100]];
const charge: Factor = ["Q", ["Q (C)", 9650, "nonnegative"]];
const weight: Factor = ["w", ["Mass (g)", 3.175, "nonnegative"]];
ratio(
  "resistance",
  "1.7",
  "Resistance and resistivity",
  "A longer conducting path raises resistance. A larger area lowers it.",
  resistance,
  [length, rho],
  [area],
);
ratio(
  "conductance",
  "1.8",
  "Conductance",
  "Doubling resistance halves conductance.",
  ["G", ["G (S)", 0.01]],
  [],
  [resistance],
);
ratio(
  "resistivity",
  "1.8",
  "Specific conductivity",
  "Use matching length units for conductivity and resistivity.",
  kappa,
  [],
  [rho],
);
ratio(
  "cell-constant",
  "1.9",
  "Cell constant",
  "Geometry alone fixes the cell constant.",
  cell,
  [length],
  [area],
);
ratio(
  "conductivity",
  "1.8 1.9 1.10",
  "Conductivity from resistance",
  "Divide the calibrated cell constant by measured resistance.",
  kappa,
  [cell],
  [resistance],
);
ratio(
  "bridge",
  "1.10",
  "Balanced Wheatstone bridge",
  "At balance, the ratios of corresponding arms agree.",
  ["R_2", ["Unknown R₂ (Ω)", 50]],
  [
    ["R_1", ["R₁ (Ω)", 100]],
    ["R_4", ["R₄ (Ω)", 50]],
  ],
  [["R_3", ["R₃ (Ω)", 100]]],
);
ratio(
  "molar-conductivity",
  "2.1 3.3",
  "Molar conductivity",
  "Use S/cm and mol/L. For a saturated solution use the molar solubility and subtract the solvent conductivity.",
  lambda,
  [kappa],
  [["C", ["C (mol/L)", 0.1]]],
  1000,
);
ratio(
  "equivalent",
  "2.2",
  "Equivalent conductivity",
  "One litre contains 1000 cubic centimetres.",
  ["\\Lambda_{eq}", ["Λeq (S cm²/eq)", 100]],
  [kappa],
  [["N", ["Normality (eq/L)", 0.1]]],
  1000,
);
ratio(
  "equivalent-factor",
  "2.3",
  "Equivalents per mole",
  "Use the n-factor for the given reaction.",
  ["\\Lambda_{eq}", ["Λeq (S cm²/eq)", 50]],
  [lambda],
  [["n_f", ["Equivalents per mole", 2]]],
);
const trend = add(
  "dilution",
  "2.4 2.5",
  "Conductivity on dilution",
  "Red: dilute strong electrolyte. Green: weak acid, using the dilute dissociation model. The weak curve cannot be extrapolated as a straight line. Parameters are illustrative.",
  [
    [
      "\\Lambda_m",
      [molar, 140],
      tex`\Lambda_m^\circ-A\sqrt{C}`,
      ({ b, a, c }) => b - a * Math.sqrt(c),
    ],
    [
      "c",
      ["C (mol/L)", 0.01],
      tex`((\Lambda_m^\circ-\Lambda_m)/A)^2`,
      (v) =>
        v.b < v["\\Lambda_m"] ? NaN : ((v.b - v["\\Lambda_m"]) / v.a) ** 2,
    ],
    [
      "b",
      ["Λ°ₘ (S cm²/mol)", 150],
      tex`\Lambda_m+A\sqrt{C}`,
      (v) => v["\\Lambda_m"] + v.a * Math.sqrt(v.c),
    ],
    [
      "a",
      ["Slope magnitude A", 90],
      tex`(\Lambda_m^\circ-\Lambda_m)/\sqrt{C}`,
      (v) => (v.b - v["\\Lambda_m"]) / Math.sqrt(v.c),
    ],
  ],
);
Object.assign(trend, {
  graph: "Molar conductivity vs √C",
  start: 0,
  fields: [
    ["√C (mol/L)½", 0, 0.4, 0.001, 0.1],
    ["Strong Λ°ₘ", 120, 200, 1, 150],
    ["Slope magnitude A", 20, 150, 1, 90],
  ],
  curve: (x: number, b: number, a: number) => b - a * x,
  other: (x: number) => (390 * 2) / (1 + Math.sqrt(1 + (4 * x * x) / 1.8e-5)),
  legend: "Weak electrolyte",
  explain: (x: number, b: number, a: number) =>
    `C = ${(x * x).toPrecision(4)} mol/L. Strong: ${(b - a * x).toFixed(2)}. Weak: ${trend.other!(x).toFixed(2)} S cm²/mol.`,
});
add(
  "kohlrausch",
  "3.1 3.2",
  "Independent ionic contributions",
  "For molar quantities, include stoichiometric coefficients. With ionic equivalent conductivities use unit weights.",
  [
    [
      "L",
      ["Limiting conductivity", 250],
      tex`x\lambda_+^\circ+y\lambda_-^\circ`,
      ({ a, b, x, y }) => x * a + y * b,
    ],
    [
      "a",
      ["Cation contribution per ion", 127],
      tex`(L-y\lambda_-^\circ)/x`,
      ({ L, y, b, x }) => (L - y * b) / x,
    ],
    [
      "b",
      ["Anion contribution per ion", 76],
      tex`(L-x\lambda_+^\circ)/y`,
      ({ L, x, a, y }) => (L - x * a) / y,
    ],
    ["x", ["Cation coefficient", 1, "integer"]],
    ["y", ["Anion coefficient", 2, "integer"]],
  ],
);
const dissociation = ratio(
  "dissociation",
  "1.4 3.3",
  "Degree of dissociation",
  "Use the weak-electrolyte approximation with both conductivities in the same units.",
  ["\\alpha", ["Fraction α", 0.25, "fraction"]],
  [lambda],
  [["\\Lambda_m^\\circ", ["Λ°ₘ (S cm²/mol)", 400]]],
);
dissociation.limit = (b) => b;
add(
  "weak-electrolyte",
  "3.3",
  "Dissociation constant",
  "For a dilute 1:1 weak electrolyte, α must be below one for finite K.",
  [
    [
      "K",
      ["K (mol/L)", 0.001],
      tex`\frac{C\alpha^2}{1-\alpha}`,
      ({ a, c }) => (c * a * a) / (1 - a),
    ],
    [
      "a",
      ["Fraction α", 0.1, "fraction"],
      tex`\frac{2K}{K+\sqrt{K^2+4CK}}`,
      ({ K, c }) => (2 * K) / (K + Math.sqrt(K * K + 4 * c * K)),
    ],
    [
      "c",
      ["C (mol/L)", 0.1],
      tex`K(1-\alpha)/\alpha^2`,
      ({ K, a }) => (K * (1 - a)) / a ** 2,
    ],
  ],
);
add(
  "solubility-product",
  "3.3",
  "Solubility product",
  "Assume complete dissociation in pure water, no common ions and ideal dilute behaviour.",
  [
    [
      "K",
      ["Ksp", 1e-9],
      tex`(xs)^x(ys)^y`,
      ({ x, y, s }) => (x * s) ** x * (y * s) ** y,
    ],
    [
      "s",
      ["Solubility (mol/L)", 0.001],
      tex`(K_{sp}/(x^xy^y))^{1/(x+y)}`,
      ({ K, x, y }) => (K / (x ** x * y ** y)) ** (1 / (x + y)),
    ],
    ["x", ["Cation coefficient", 1, "integer"]],
    ["y", ["Anion coefficient", 2, "integer"]],
  ],
);
add(
  "acetate",
  "3.3",
  "Limiting conductivity of acetic acid",
  "Add sodium acetate and HCl, then subtract NaCl. All values are in S cm²/mol.",
  [
    ["L", ["Acetic acid", 391], "a+b-c", ({ a, b, c }) => a + b - c],
    ["a", ["Sodium acetate", 91], "L-b+c", ({ L, b, c }) => L - b + c],
    ["b", ["HCl", 426], "L-a+c", ({ L, a, c }) => L - a + c],
    ["c", ["NaCl", 126], "a+b-L", ({ a, b, L }) => a + b - L],
  ],
);
add(
  "cell-potential",
  "4.5 5.2 5.3",
  "Standard cell potential",
  "Enter both electrodes as reduction potentials. A positive voltage favours the reaction as written.",
  [
    [
      "E",
      ["E°cell (V)", 1.1, "real"],
      tex`E^\circ_{cathode}-E^\circ_{anode}`,
      ({ c, a }) => c - a,
    ],
    [
      "c",
      ["Cathode (V)", 0.34, "real"],
      tex`E^\circ_{cell}+E^\circ_{anode}`,
      ({ E, a }) => E + a,
    ],
    [
      "a",
      ["Anode (V)", -0.76, "real"],
      tex`E^\circ_{cathode}-E^\circ_{cell}`,
      ({ c, E }) => c - E,
    ],
  ],
);

add(
  "nernst",
  "6.1 6.2",
  "Nernst equation",
  "For a metal electrode use reciprocal ion activity for Q. For the Daniell cell use zinc ion activity divided by copper ion activity.",
  [
    [
      "E",
      [volts, 1.1, "real"],
      tex`E^\circ-\frac{RT}{nF}\ln Q`,
      ({ b, T, n, Q }) => b - ((R * T) / (n * F)) * log(Q),
    ],
    [
      "Q",
      ["Reaction quotient", 1],
      tex`e^{nF(E^\circ-E)/(RT)}`,
      ({ b, E, n, T }) => exp((n * F * (b - E)) / (R * T)),
    ],
    [
      "b",
      ["E° (V)", 1.1, "real"],
      tex`E+\frac{RT}{nF}\ln Q`,
      ({ E, n, Q, T }) => E + ((R * T) / (n * F)) * log(Q),
    ],
    ["n", electrons],
    ["T", temp],
  ],
);
add(
  "equilibrium",
  "6.3 6.5",
  "Equilibrium constant",
  "At equilibrium the cell voltage is zero. A positive standard voltage corresponds to K above one.",
  [
    [
      "K",
      ["Equilibrium constant", 10],
      tex`e^{nFE^\circ/(RT)}`,
      ({ E, n, T }) => exp((n * F * E) / (R * T)),
    ],
    [
      "E",
      ["E° (V)", 1.1, "real"],
      tex`\frac{RT}{nF}\ln K`,
      ({ K, T, n }) => ((R * T) / (n * F)) * log(K),
    ],
    ["n", electrons],
    ["T", temp],
  ],
);
add(
  "gibbs",
  "6.4 6.5 7.3",
  "Gibbs energy and voltage",
  "Use both standard quantities together or both actual quantities. Maximum reversible electrical work delivered equals minus the Gibbs energy change.",
  [
    [
      "\\Delta G",
      ["ΔG (kJ/mol)", -212.3, "real"],
      tex`-nFE/1000`,
      ({ n, E }) => (-n * F * E) / 1000,
    ],
    [
      "E",
      [volts, 1.1, "real"],
      tex`-1000\Delta G/(nF)`,
      (v) => (-1000 * v["\\Delta G"]) / (v.n * F),
    ],
    ["n", electrons],
  ],
);
for (const pressure of [false, true]) {
  const a = pressure ? "P_1" : "C_2";
  const b = pressure ? "P_2" : "C_1";
  add(
    pressure ? "pressure-cell" : "zinc-cell",
    pressure ? "7.4" : "7.2 7.3",
    pressure ? "Hydrogen pressure cell" : "Zinc concentration cell",
    pressure
      ? "Equal proton activities. The left pressure must exceed the right for positive voltage."
      : "Use the same units for both concentrations. The more concentrated zinc half-cell is the cathode.",
    [
      [
        "E",
        [volts, 0.03, "real"],
        tex`\frac{RT}{2F}\ln\frac{${a}}{${b}}`,
        (v) => ((R * v.T) / (2 * F)) * log(v[a] / v[b]),
      ],
      [
        a,
        [pressure ? "P₁ (bar)" : "C₂ (M)", 1],
        tex`${b}e^{2FE/(RT)}`,
        (v) => v[b] * exp((2 * F * v.E) / (R * v.T)),
      ],
      [
        b,
        [pressure ? "P₂ (bar)" : "C₁ (M)", 0.1],
        tex`${a}e^{-2FE/(RT)}`,
        (v) => v[a] * exp((-2 * F * v.E) / (R * v.T)),
      ],
      ["T", temp],
    ],
  );
}
ratio(
  "charge",
  "8.5 8.6",
  "Charge passed",
  "Use seconds and amperes to obtain coulombs.",
  charge,
  [
    ["I", ["Current (A)", 2, "nonnegative"]],
    ["t", ["Time (s)", 60, "nonnegative"]],
  ],
  [],
);
ratio(
  "mass",
  "8.5",
  "Mass deposited",
  "The electrochemical equivalent is mass deposited per coulomb.",
  weight,
  [charge, ["z", ["z (g/C)", 0.000329]]],
  [],
);
ratio(
  "faraday",
  "8.6",
  "Faraday electrolysis",
  "Assumes full current efficiency and 96500 coulombs per mole of electrons.",
  weight,
  [charge, ["EW", ["Equivalent mass (g/eq)", 31.75]]],
  [],
  1 / F,
);
ratio(
  "second-law",
  "8.7",
  "Equal charge through two cells",
  "For equal charge and full efficiency, masses are proportional to equivalent weights.",
  ["w_2", ["Mass 2 (g)", 2]],
  [
    ["w_1", ["Mass 1 (g)", 1]],
    ["EW_2", ["EW₂ (g/eq)", 108]],
  ],
  [["EW_1", ["EW₁ (g/eq)", 31.75]]],
);
const efficiency = ratio(
  "efficiency",
  "8.8",
  "Current efficiency",
  "Only the fraction used by the desired reaction counts.",
  ["\\eta", ["Efficiency (%)", 80, "percent"]],
  [["I_u", ["Useful current (A)", 8, "nonnegative"]]],
  [["I_t", ["Total current (A)", 10]]],
  100,
);
efficiency.limit = (total) => total;
export const electrochemistryFormulas: FormulaItem[] = experiments.map(
  (item) => ({
    slug: item.slug,
    title: item.title,
    category: item.graph,
    description: item.observe,
    formula: item.formula,
    component: dynamic(() =>
      import("../chemical-kinetics/formulas/widget").then(({ Studio }) => {
        return function ElectroWidget() {
          return createElement(Studio, { item, modes: modes[item.slug] });
        };
      }),
    ),
  }),
);
