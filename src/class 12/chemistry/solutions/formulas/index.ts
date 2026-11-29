import React from "react";
import dynamic from "next/dynamic";
import type { FormulaItem } from "../../chemical-kinetics/formulas";

export type { FormulaItem };

const d = (fn: () => Promise<{ default: React.ComponentType }>) =>
  dynamic(fn);

export const solutionsFormulas: FormulaItem[] = [
  {
    slug: "concentration-calculator",
    title: "Concentration Calculator",
    description:
      "Interactive solver for all 16 concentration equations: wt/wt %, V/V %, wt/V %, mole fraction, PPM, PPB, molarity, dilution, molality, normality, and equivalent mass.",
    formula: String.raw`M = \frac{n}{V},\quad m = \frac{n}{W_{\text{kg}}},\quad X_A = \frac{n_A}{n_A + n_B}`,
    category: "Concentration Terms",
    component: d(() => import("./concentration-calculator")),
  },
  {
    slug: "henrys-law",
    title: "Henry's Law",
    description:
      "Calculate gas pressure (p), Henry's constant (Kₕ), or mole fraction (x) and explore the interactive p vs x graph.",
    formula: String.raw`p = K_H \cdot x`,
    category: "Solubility of Gases",
    component: d(() => import("./henrys-law")),
  },
  {
    slug: "raoults-law",
    title: "Raoult's Law",
    description:
      "Calculate partial vapour pressures (Pₐ, Pᵦ), total pressure, mole fractions, relative lowering, and explore the ideal composition graph.",
    formula: String.raw`P_A = X_A P_A^\circ,\quad P_{\text{total}} = P_A + P_B`,
    category: "Vapour Pressure",
    component: d(() => import("./raoults-law")),
  },
  {
    slug: "ideal-non-ideal-solutions",
    title: "Ideal & Non-Ideal Solutions",
    description:
      "Compare ideal Raoult's law behaviour against positive and negative deviations with draggable partial-pressure curves.",
    formula: String.raw`P_A \gtrless P_A^\circ X_A,\quad \Delta H_{\text{mix}} \gtrless 0`,
    category: "Vapour Pressure",
    component: d(() => import("./ideal-non-ideal-solutions")),
  },
  {
    slug: "relative-lowering-vapour-pressure",
    title: "Relative Lowering of Vapour Pressure",
    description:
      "Solve both the vapour-pressure form and mole-based form for Xᵦ, P⁰, P, nₐ, or nᵦ with automatic rearrangement.",
    formula: String.raw`\frac{P^\circ - P}{P^\circ} = X_B = \frac{n_B}{n_A + n_B}`,
    category: "Colligative Properties",
    component: d(() => import("./relative-lowering-vapour-pressure")),
  },
  {
    slug: "elevation-in-boiling-point",
    title: "Elevation in Boiling Point",
    description:
      "Calculate ΔT_b, molal elevation constant (K_b), molality, solute molar mass (M₂), and explore the vapour pressure vs temperature graph.",
    formula: String.raw`\Delta T_b = K_b m = \frac{K_b \times W_2 \times 1000}{M_2 \times W_1}`,
    category: "Colligative Properties",
    component: d(() => import("./elevation-in-boiling-point")),
  },
  {
    slug: "osmotic-pressure",
    title: "Osmotic Pressure",
    description:
      "Solve π = CRT, π = nRT/V, molar mass M = wRT/(πV), and electrolyte π = iCRT with automatic rearrangement.",
    formula: String.raw`\pi = CRT = \frac{nRT}{V},\quad \pi = iCRT`,
    category: "Colligative Properties",
    component: d(() => import("./osmotic-pressure")),
  },
  {
    slug: "depression-in-freezing-point",
    title: "Depression in Freezing Point",
    description:
      "Calculate ΔTf, cryoscopic constant (Kf), molality, solute molar mass (M₂), van’t Hoff factor (i), and solution freezing point.",
    formula: String.raw`\Delta T_f = K_f m = \frac{K_f \times w_2 \times 1000}{M_2 \times w_1}`,
    category: "Colligative Properties",
    component: d(() => import("./depression-in-freezing-point")),
  },
  {
    slug: "vant-hoff-factor",
    title: "Van’t Hoff Factor (i)",
    description:
      "Calculate van’t Hoff factor (i) from moles after/before dissociation, observed vs calculated colligative properties, or normal vs observed molar mass.",
    formula: String.raw`i = \frac{\text{Observed property}}{\text{Calculated property}} = \frac{\text{Normal molar mass}}{\text{Observed molar mass}}`,
    category: "Abnormal Molar Mass",
    component: d(() => import("./vant-hoff-factor")),
  },
];

export default solutionsFormulas;
