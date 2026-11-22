import React from "react";
import dynamic from "next/dynamic";

export interface FormulaItem {
  slug: string;
  title: string;
  description?: string;
  formula?: string;
  category?: string;
  component: React.ComponentType;
}

const d = (fn: () => Promise<{ default: React.ComponentType }>) =>
  dynamic(fn);

export const chemicalKineticsFormulas: FormulaItem[] = [
  {
    slug: "average-rate",
    title: "Average Rate of Reaction",
    description: "Rate of change in concentration over a time interval.",
    formula: String.raw`r_{\text{avg}} = -\frac{\Delta[R]}{\Delta t}`,
    category: "Reaction Rates",
    component: d(() => import("./average-rate")),
  },
  {
    slug: "instantaneous-rate",
    title: "Instantaneous Rate",
    description: "Rate at a single moment in time, as Δt → 0.",
    formula: String.raw`r_{\text{inst}} = -\frac{d[R]}{dt}`,
    category: "Reaction Rates",
    component: d(() => import("./instantaneous-rate")),
  },
  {
    slug: "stoichiometric-rate",
    title: "Rate and Stoichiometry",
    description: "Divide each species rate by its coefficient.",
    formula: String.raw`\text{Rate} = -\frac{1}{\alpha}\frac{d[A]}{dt} = +\frac{1}{\gamma}\frac{d[C]}{dt}`,
    category: "Reaction Rates",
    component: d(() => import("./stoichiometric-rate")),
  },
  {
    slug: "rate-law",
    title: "Rate Law",
    description: "Rate = k[A]ˣ[B]ʸ. Adjust the order and concentrations.",
    formula: String.raw`\text{Rate} = k[A]^{x}[B]^{y}`,
    category: "Rate Law",
    component: d(() => import("./rate-law")),
  },
  {
    slug: "overall-order",
    title: "Overall Order",
    description: "n = x + y: sum of powers in the rate law.",
    formula: String.raw`n = x + y`,
    category: "Rate Law",
    component: d(() => import("./overall-order")),
  },
  {
    slug: "unit-of-k",
    title: "Unit of Rate Constant k",
    description: "k = (mol L⁻¹)^(1−n) s⁻¹. The unit tells you the order.",
    formula: String.raw`k = (\mathrm{mol\,L^{-1}})^{1-n}\,\mathrm{s^{-1}}`,
    category: "Rate Law",
    component: d(() => import("./unit-of-k")),
  },
  {
    slug: "rate-factor",
    title: "Rate Factor on Changing Concentration",
    description: "Rate₂/Rate₁ = fⁿ.",
    formula: String.raw`\frac{\text{Rate}_2}{\text{Rate}_1} = f^{\,n}`,
    category: "Rate Law",
    component: d(() => import("./rate-factor")),
  },
  {
    slug: "initial-rates-method",
    title: "Method of Initial Rates",
    description: "Deduce m, n and k from a table of initial rates.",
    formula: String.raw`\frac{R_2}{R_1} = \left(\frac{[A]_2}{[A]_1}\right)^m\left(\frac{[B]_2}{[B]_1}\right)^n`,
    category: "Rate Law",
    component: d(() => import("./initial-rates-method")),
  },
  {
    slug: "zero-order-integrated",
    title: "Zero-Order Integrated Equation",
    description: "[R] = [R]₀ − kt. Rate is independent of concentration.",
    formula: String.raw`[R] = [R]_0 - kt`,
    category: "Integrated Equations",
    component: d(() => import("./zero-order-integrated")),
  },
  {
    slug: "zero-order-half-life",
    title: "Zero-Order Half-Life",
    description: "t½ = [R]₀/2k. Proportional to initial concentration.",
    formula: String.raw`t_{1/2} = \frac{[R]_0}{2k}`,
    category: "Integrated Equations",
    component: d(() => import("./zero-order-half-life")),
  },
  {
    slug: "first-order-integrated",
    title: "First-Order Integrated Equation",
    description: "ln[R] = ln[R]₀ − kt. The ln plot is a straight line.",
    formula: String.raw`\ln[R] = \ln[R]_0 - kt`,
    category: "Integrated Equations",
    component: d(() => import("./first-order-integrated")),
  },
  {
    slug: "first-order-rate-constant",
    title: "First-Order Rate Constant",
    description: "k = (2.303/t) log(a/(a−x)). Find k from data.",
    formula: String.raw`k = \frac{2.303}{t}\log\frac{a}{a-x}`,
    category: "Integrated Equations",
    component: d(() => import("./first-order-rate-constant")),
  },
  {
    slug: "first-order-half-life",
    title: "First-Order Half-Life",
    description: "t½ = 0.693/k. Independent of initial concentration.",
    formula: String.raw`t_{1/2} = \frac{0.693}{k}`,
    category: "Integrated Equations",
    component: d(() => import("./first-order-half-life")),
  },
  {
    slug: "fraction-left",
    title: "Fraction Left After n Half-Lives",
    description: "[R]/[R]₀ = (½)ⁿ with n = t/t½.",
    formula: String.raw`\frac{[R]}{[R]_0} = \left(\frac{1}{2}\right)^{n}`,
    category: "Integrated Equations",
    component: d(() => import("./fraction-left")),
  },
  {
    slug: "time-for-fraction",
    title: "Time for a Given Fraction",
    description: "t = (2.303/k) log(1/(1−f)).",
    formula: String.raw`t = \frac{2.303}{k}\log\frac{1}{1-f}`,
    category: "Integrated Equations",
    component: d(() => import("./time-for-fraction")),
  },
  {
    slug: "gas-phase-pressure",
    title: "Gas-Phase Reactions from Pressure",
    description: "pA = 2P₀ − Pₜ. Use pressure in place of concentration.",
    formula: String.raw`p_A = 2P_0 - P_t`,
    category: "Integrated Equations",
    component: d(() => import("./gas-phase-pressure")),
  },
  {
    slug: "radioactive-decay",
    title: "Radioactive Decay & Carbon Dating",
    description: "t = (2.303/k) log(A₀/A). Activity replaces concentration.",
    formula: String.raw`t = \frac{2.303}{k}\log\frac{A_0}{A}`,
    category: "Integrated Equations",
    component: d(() => import("./radioactive-decay")),
  },
  {
    slug: "arrhenius-equation",
    title: "Arrhenius Equation",
    description: "k = A·e^(−Ea/RT).",
    formula: String.raw`k = A\,e^{-E_a/RT}`,
    category: "Arrhenius",
    component: d(() => import("./arrhenius-equation")),
  },
  {
    slug: "arrhenius-log-form",
    title: "Arrhenius Equation: Log Form",
    description: "log k = log A − Ea/(2.303RT). Straight-line form.",
    formula: String.raw`\log k = \log A - \frac{E_a}{2.303RT}`,
    category: "Arrhenius",
    component: d(() => import("./arrhenius-log-form")),
  },
  {
    slug: "slope-of-arrhenius-plot",
    title: "Slope of Arrhenius Plot",
    description: "slope = −Ea/(2.303R). Read Ea from the graph.",
    formula: String.raw`\text{slope} = -\frac{E_a}{2.303R}`,
    category: "Arrhenius",
    component: d(() => import("./slope-of-arrhenius-plot")),
  },
  {
    slug: "two-temperature-arrhenius",
    title: "Two-Temperature Arrhenius",
    description: "log(k₂/k₁) = (Ea/2.303R)[(T₂−T₁)/(T₁T₂)].",
    formula: String.raw`\log\frac{k_2}{k_1} = \frac{E_a}{2.303R}\cdot\frac{T_2-T_1}{T_1T_2}`,
    category: "Arrhenius",
    component: d(() => import("./two-temperature-arrhenius")),
  },
  {
    slug: "maxwell-boltzmann",
    title: "Maxwell–Boltzmann Distribution",
    description: "NE/NT = e^(−Ea/RT). Fraction of molecules with enough energy.",
    formula: String.raw`\frac{N_E}{N_T} = e^{-E_a/RT}`,
    category: "Arrhenius",
    component: d(() => import("./maxwell-boltzmann")),
  },
  {
    slug: "threshold-activation-energy",
    title: "Threshold and Activation Energy",
    description: "E_threshold = Ea + E_avg(reactants).",
    formula: String.raw`E_{\text{threshold}} = E_a + E_{\text{avg}}`,
    category: "Collision Theory",
    component: d(() => import("./threshold-activation-energy")),
  },
  {
    slug: "collision-theory-rate",
    title: "Collision Theory Rate",
    description: "Rate = P·Z_AB·e^(−Ea/RT). Energy and orientation both required.",
    formula: String.raw`\text{Rate} = P\,Z_{AB}\,e^{-E_a/RT}`,
    category: "Collision Theory",
    component: d(() => import("./collision-theory-rate")),
  },
  {
    slug: "free-energy-catalyst",
    title: "Free Energy and Catalyst",
    description: "ΔG = ΔH − TΔS. A catalyst changes Ea, not ΔG.",
    formula: String.raw`\Delta G = \Delta H - T\,\Delta S`,
    category: "Collision Theory",
    component: d(() => import("./free-energy-catalyst")),
  },
];

export default chemicalKineticsFormulas;