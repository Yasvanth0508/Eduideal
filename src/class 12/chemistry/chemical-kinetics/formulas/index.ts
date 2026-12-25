import dynamic from "next/dynamic";
import { createElement, type ComponentType } from "react";

export interface FormulaItem {
  slug: string;
  title: string;
  description?: string;
  formula?: string;
  category?: string;
  component: ComponentType;
}
export type Field = [
  label: string,
  min: number,
  max: number,
  step: number,
  initial: number,
];
type Curve = (x: number, ...p: number[]) => number;
export interface Experiment {
  slug: string;
  sections: string[];
  title: string;
  graph: string;
  formula: string;
  fields: Field[];
  y: string;
  curve: Curve;
  other?: Curve;
  legend?: string;
  observe: string;
  explain: (...v: number[]) => string;
  start?: number;
  limit?: (...params: number[]) => number;
  /** Only a graph shape: the lesson shows no formula for it. */
  sketch?: boolean;
}
const powers = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** Five significant figures, with very large and very small values as a × 10ⁿ. */
export function fmt(v: number, digits = 5): string {
  const [a, n] = v.toExponential(digits - 1).split("e").map(Number);
  if (!Number.isFinite(v) || v === 0 || (n > -5 && n < 6))
    return Number(v.toPrecision(digits)).toString();
  const power = String(Math.abs(n)).replace(/\d/g, (d) => powers[Number(d)]);
  return `${a}×10${n < 0 ? "⁻" : ""}${power}`;
}
const R = 0.008314462618; // kJ mol⁻¹ K⁻¹
const raw = String.raw;
const time: Field = ["Time (s)", 0, 100, 1, 25];
const initial: Field = ["Initial concentration (M)", 0.1, 4, 0.1, 2];
const first: Field = ["K (s⁻¹)", 0.005, 0.08, 0.005, 0.025];
const zero: Field = ["K (M s⁻¹)", 0.005, 0.05, 0.005, 0.01];
const temp: Field = ["Temperature (K)", 250, 600, 1, 300];
const barrier: Field = ["Eₐ (kJ/mol)", 10, 100, 1, 50];
const concentration: Field = ["Concentration (M)", 0, 4, 0.01, 1];
const rate = "Rate (M s⁻¹)";
const profile = (x: number, ea: number, er: number, drop: number) => {
  const u = Math.max(0, Math.min(1, (x - 0.1) / 0.8));
  return (
    er +
    (ea + (u > 0.5 ? drop : 0)) * Math.sin(Math.PI * u) ** 2 -
    (u > 0.5 ? drop : 0)
  );
};
const density = (e: number, t: number) =>
  (2 * Math.sqrt(e / Math.PI) * Math.exp(-e / (R * t))) / (R * t) ** 1.5;
const concentrationPlots: Experiment[] = [false, true].map((product) => ({
  slug: product ? "product-rate" : "average-rate",
  sections: product ? ["2.3"] : ["1.2", "2.1", "2.2", "2.3"],
  title: product ? "Product appearance" : "Average Rate of Reaction",
  graph: product ? "Product vs time" : "Reactant vs time",
  formula: product
    ? raw`r_{avg}=\frac{[P]_2-[P]_1}{t_2-t_1},\quad r=\frac{d[P]}{dt}`
    : raw`r_{avg}=-\frac{[R]_2-[R]_1}{t_2-t_1},\quad r=-\frac{d[R]}{dt}`,
  fields: [["t₂ (s)", 1, 100, 1, 60], initial, first, ["t₁ (s)", 0, 99, 1, 15]],
  y: product ? "[P] (M)" : "[R] (M)",
  curve: (t, a, k) => a * (product ? 1 - Math.exp(-k * t) : Math.exp(-k * t)),
  observe:
    "First-order example, R → P. Bring the two times together: the secant approaches the tangent at t₁.",
  explain: (t, a, k, s) =>
    `C₁ = ${fmt(a * (product ? 1 - Math.exp(-k * s) : Math.exp(-k * s)))} M. Average rate = ${fmt((a * (Math.exp(-k * s) - Math.exp(-k * t))) / (t - s))} M/s. Instantaneous rate at t₁ = ${fmt(k * a * Math.exp(-k * s))} M/s.`,
}));
export const experiments: Experiment[] = [
  ...concentrationPlots,
  {
    slug: "stoichiometric-rate",
    sections: ["2.4", "2.5"],
    title: "Stoichiometric rate",
    graph: "Rate vs disappearance",
    formula: raw`r=-\frac{1}{\alpha}\frac{d[A]}{dt}=-\frac{1}{\beta}\frac{d[B]}{dt}=\frac{1}{\gamma}\frac{d[C]}{dt}=\frac{1}{\delta}\frac{d[D]}{dt}`,
    fields: [
      ["−d[A]/dt (M/s)", 0, 2, 0.01, 0.6],
      ["α", 1, 6, 1, 2],
      ["β", 1, 6, 1, 1],
      ["γ", 1, 6, 1, 2],
      ["δ", 1, 6, 1, 1],
    ],
    y: rate,
    curve: (x, a) => x / a,
    observe:
      "Divide the disappearance rate by its balanced coefficient. Multiply the reaction rate by each other coefficient.",
    explain: (x, a, b, c, d) =>
      `−d[B]/dt = ${fmt((x * b) / a)}, d[C]/dt = ${fmt((x * c) / a)}, d[D]/dt = ${fmt((x * d) / a)} M/s.`,
  },
  {
    slug: "rate-law",
    sections: ["3.2", "4.1", "4.2", "4.4", "4.5"],
    title: "Rate law, order and units",
    graph: "Rate vs [A]",
    formula: raw`r=K[A]^x[B]^y,\quad n=x+y,\quad [K]=\mathrm{M}^{1-n}\mathrm{s}^{-1}`,
    fields: [
      ["[A] (M)", 0.1, 4, 0.1, 1],
      ["[B] (M)", 0.1, 4, 0.1, 1],
      ["K", 0.1, 3, 0.1, 1],
      ["Order x", -1, 3, 0.5, 1],
      ["Order y", -1, 3, 0.5, 1],
    ],
    start: 0.1,
    y: rate,
    curve: (a, b, k, x, y) => k * a ** x * b ** y,
    observe:
      "Double [A] with [B] fixed. Only the order in A determines the multiplier.",
    explain: (a, b, k, x, y) =>
      `Overall order = ${x + y}. K = ${k} M^(${1 - x - y}) s⁻¹. Doubling [A] multiplies rate by ${fmt(2 ** x)}.`,
  },
  {
    slug: "peroxide",
    sections: ["5.4", "10.3"],
    title: "Peroxide disappearance",
    graph: "Rate vs peroxide",
    formula: raw`-\frac{d[\mathrm{H_2O_2}]}{dt}=K[\mathrm{H_2O_2}][\mathrm{I^-}]`,
    fields: [
      ["[H₂O₂] (M)", 0, 2, 0.01, 1],
      ["[I⁻] (M)", 0.01, 1, 0.01, 0.1],
      ["K (M⁻¹ s⁻¹)", 0.1, 3, 0.1, 1],
    ],
    y: "Disappearance (M/s)",
    curve: (x, i, k) => k * x * i,
    observe:
      "The catalyst is regenerated. The measured law is first order in each species.",
    explain: (x, i, k) =>
      `Oxygen forms at half this rate: ${fmt((k * x * i) / 2)} M/s.`,
  },
  {
    slug: "zero-order-integrated",
    sections: ["6.1", "6.2"],
    title: "Zero-order concentration",
    graph: "[R] vs time",
    formula: raw`[R]=[R]_0-Kt,\quad K=\frac{[R]_0-[R]}{t}`,
    fields: [time, initial, zero],
    limit: (a, k) => Math.min(100, a / k),
    y: "[R] (M)",
    curve: (t, a, k) => Math.max(0, a - k * t),
    observe: "The line stops at depletion. The slope is −K.",
    explain: (t, a, k) =>
      `Consumed = ${fmt(k * t)} M. Depletion at ${fmt(a / k)} s.`,
  },
  {
    slug: "zero-rate",
    sections: ["6.2"],
    title: "Zero-order rate",
    graph: "Rate vs concentration",
    formula: raw`r=K[R]^0=K`,
    fields: [concentration, zero],
    y: rate,
    curve: (_, k) => k,
    observe:
      "While reactant is available, concentration does not affect the rate.",
    explain: (_, k) =>
      `Horizontal line at ${k} M/s. Zero concentration is the limiting intercept.`,
  },
  ...[false, true].map(
    (isFirst): Experiment => ({
      slug: isFirst ? "first-order-half-life" : "zero-order-half-life",
      sections: [isFirst ? "7.4" : "6.3"],
      title: isFirst ? "First-order half-life" : "Zero-order half-life",
      graph: "Half-life vs initial concentration",
      formula: isFirst
        ? raw`t_{1/2}=\frac{\ln 2}{K}\approx\frac{0.693}{K}`
        : raw`t_{1/2}=\frac{[R]_0}{2K}`,
      fields: [initial, isFirst ? first : zero],
      y: "Half-life (s)",
      curve: (a, k) => (isFirst ? Math.LN2 / k : a / (2 * k)),
      observe: isFirst
        ? "Changing the initial amount leaves half-life unchanged."
        : "The line passes through the origin. Its slope is 1/(2K).",
      explain: (a, k) =>
        `After one half-life, ${fmt(a / 2)} M remains. Slope = ${isFirst ? 0 : fmt(1 / (2 * k))}.`,
    }),
  ),
  ...[false, true].map(
    (ratio): Experiment => ({
      slug: ratio ? "first-order-ratio" : "first-order-integrated",
      sections: ratio ? ["7.3"] : ["7.2", "7.3"],
      title: ratio ? "First-order log ratio" : "First-order integrated law",
      graph: ratio ? "Log ratio vs time" : "ln(a − x) vs time",
      formula: ratio
        ? raw`\log_{10}\frac{a}{a-x}=\frac{Kt}{\ln 10}`
        : raw`\frac{dx}{dt}=K(a-x),\quad\ln(a-x)=\ln a-Kt`,
      fields: [time, initial, first],
      y: ratio ? "log₁₀[a/(a − x)]" : "ln(a − x)",
      curve: (t, a, k) => (ratio ? (k * t) / Math.LN10 : Math.log(a) - k * t),
      observe: ratio
        ? "The ratio is one at time zero. Its logarithm is zero."
        : "Use concentrations in M. The intercept is ln(a), not a.",
      explain: (t, a, k) =>
        `Remaining = ${fmt(a * Math.exp(-k * t))} M. Slope = ${fmt(ratio ? k / Math.LN10 : -k)} s⁻¹.`,
    }),
  ),
  {
    slug: "pseudo-first",
    sections: ["8.1"],
    title: "Pseudo first order",
    graph: "Rate vs substrate",
    formula: raw`K=K'[B]^m,\quad r=K[A]`,
    fields: [
      ["[A] (M)", 0, 0.1, 0.001, 0.05],
      ["Excess [B] (M)", 5, 60, 0.1, 55.5],
      ["K′ (M⁻ᵐ s⁻¹)", 0.001, 0.1, 0.001, 0.01],
      ["Power m", 1, 2, 1, 1],
    ],
    y: rate,
    curve: (a, b, k, m) => a * k * b ** m,
    observe:
      "Keep B in large excess. Use m = 1 for the hydrolysis examples and 2 for the ethanol model.",
    explain: (_, b, k, m) => `Apparent K = ${fmt(k * b ** m)} s⁻¹.`,
  },
  {
    slug: "arrhenius",
    sections: ["3.3", "8.2", "9.1"],
    title: "Arrhenius equation",
    graph: "K vs temperature",
    formula: raw`K=Ae^{-E_a/(RT)}`,
    fields: [temp, barrier, ["log₁₀ A (A in s⁻¹)", 2, 14, 1, 10]],
    start: 250,
    y: "K (s⁻¹)",
    curve: (t, e, a) => 10 ** a * Math.exp(-e / (R * t)),
    observe:
      "First-order example. R = 0.00831446 kJ mol⁻¹ K⁻¹. Compare the effect of warming by 10 K.",
    explain: (t, e, a) =>
      `A = 10^${a} s⁻¹. K(T + 10)/K(T) = ${fmt(Math.exp((e / R) * (1 / t - 1 / (t + 10))))}.`,
  },
  {
    slug: "two-temperature",
    sections: ["9.6"],
    title: "Two temperatures",
    graph: "Log ratio vs T₂",
    formula: raw`\log_{10}\frac{K_2}{K_1}=\frac{E_a}{R\ln 10}\left(\frac1{T_1}-\frac1{T_2}\right)`,
    fields: [
      ["T₂ (K)", 250, 600, 1, 320],
      temp.map((v, i) => (i ? v : "T₁ (K)")) as Field,
      barrier,
      ["K₁ (s⁻¹)", 0.01, 2, 0.01, 0.1],
    ],
    start: 250,
    y: "log₁₀(K₂/K₁)",
    curve: (t, s, e) => (e / (R * Math.LN10)) * (1 / s - 1 / t),
    observe:
      "Keep activation energy and the pre-exponential factor constant. Equal temperatures give equal rate constants.",
    explain: (t, s, e, k) =>
      `K₂ = ${fmt(k * Math.exp((e / R) * (1 / s - 1 / t)))} s⁻¹.`,
  },
  {
    slug: "distribution",
    sections: ["9.3"],
    title: "Kinetic energy distribution",
    graph: "T and T + 10 K",
    formula: raw`f(E)=\frac{2\sqrt E}{\sqrt\pi(RT)^{3/2}}e^{-E/(RT)}`,
    fields: [["Eₐ (kJ/mol)", 1, 29, 0.1, 8], temp],
    limit: () => 30,
    y: "Fraction per kJ/mol",
    curve: density,
    other: (e, t) => density(e, t + 10),
    legend: "T + 10 K",
    observe:
      "Red: T. The warmer distribution is lower and broader. Area to the right of Eₐ, not height, represents the fraction above the barrier.",
    explain: (e, t) =>
      `Most probable energies: ${fmt((R * t) / 2)} and ${fmt((R * (t + 10)) / 2)} kJ/mol. Threshold = ${e} kJ/mol.`,
  },
  {
    slug: "collision",
    sections: ["9.7", "9.8", "9.9"],
    title: "Effective collisions",
    graph: "Rate vs orientation factor",
    formula: raw`r=PZ_{AB}e^{-E_a/(RT)}`,
    fields: [
      ["Steric factor P", 0, 1, 0.01, 0.2],
      temp,
      barrier,
      ["log₁₀ Z (L⁻¹ s⁻¹)", 25, 28, 0.1, 26],
    ],
    y: "Events L⁻¹ s⁻¹",
    curve: (p, t, e, z) => p * 10 ** z * Math.exp(-e / (R * t)),
    observe:
      "P = 1 removes the orientation penalty. The energy requirement still applies.",
    explain: (p, t, e) =>
      `Effective fraction = ${fmt(p * Math.exp(-e / (R * t)))}.`,
  },
  {
    slug: "free-energy-catalyst",
    sections: ["10.1", "10.2"],
    title: "Gibbs free energy",
    graph: "ΔG vs temperature",
    formula: raw`\Delta G=\Delta H-T\Delta S`,
    fields: [
      temp,
      ["ΔH (kJ/mol)", -100, 100, 1, -30],
      ["ΔS (J/mol/K)", -200, 200, 1, -80],
    ],
    start: 250,
    y: "ΔG (kJ/mol)",
    curve: (t, h, s) => h - (t * s) / 1000,
    observe:
      "Convert entropy to kJ/mol/K. Holding ΔH and ΔS constant gives slope −ΔS. A catalyst does not shift this line.",
    explain: (t, h, s) =>
      h * 1000 === t * s
        ? "Equilibrium."
        : h * 1000 < t * s
          ? "Forward direction is spontaneous."
          : "Forward direction is non-spontaneous.",
  },
  ...["threshold", "catalysis", "inhibition"].map(
    (slug, i): Experiment => ({
      slug,
      sections: [["9.2", "9.4", "9.5"], ["3.4", "10.4"], ["10.5"]][i],
      title: ["Threshold energy", "Catalysed pathway", "Inhibition model"][i],
      graph: "Energy profile",
      formula: raw`E_{peak}=E_R+E_a,\quad\Delta H=E_P-E_R`,
      fields: [
        ["Reaction coordinate", 0, 1, 0.01, 0.5],
        ["Eₐ (kJ/mol)", 30, 100, 1, 60],
        ["Eᵣ (kJ/mol)", 25, 50, 1, 30],
        ["Energy released (kJ/mol)", 1, 24, 1, 10],
        ...(i ? [["Barrier change (kJ/mol)", 1, 25, 1, 20] as Field] : []),
      ],
      y: "Potential E (kJ/mol)",
      curve: profile,
      other: i
        ? (x, e, r, d, c) => profile(x, e + (i === 1 ? -c : c), r, d)
        : undefined,
      legend: i === 1 ? "Catalysed" : "Higher barrier",
      observe: [
        "Illustrative gas-phase H₂ + I₂ → 2HI. The peak is the transition state.",
        "A lower barrier gives a faster route without changing the endpoints.",
        "Illustrative higher barrier. Inhibitors can also act by other mechanisms.",
      ][i],
      explain: (_, e, r, d, c) =>
        `Reactants ${r}, peak ${r + e}, products ${r - d}, ΔH = −${d} kJ/mol.${i ? ` Modified Eₐ = ${e + (i === 1 ? -c : c)} kJ/mol.` : ""}`,
    }),
  ),
];

const Widget = dynamic(() => import("./widget"));
export const chemicalKineticsFormulas: FormulaItem[] = experiments.map(
  (item) => ({
    slug: item.slug,
    title: item.title,
    formula: item.formula,
    category: item.graph,
    description: item.observe,
    component: () => createElement(Widget, { slug: item.slug }),
  }),
);
