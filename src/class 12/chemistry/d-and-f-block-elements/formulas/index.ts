import React from "react";
import dynamic from "next/dynamic";
import type { FormulaItem } from "../../chemical-kinetics/formulas";

export type { FormulaItem };

const d = (fn: () => Promise<{ default: React.ComponentType }>) =>
  dynamic(fn);

export const dAndFBlockElementsFormulas: FormulaItem[] = [
  {
    slug: "electrode-potential-cycle",
    title: "Standard Electrode Potential Cycle",
    description:
      "Explore the atomisation, ionisation, and hydration enthalpy contributions to the metal-ion formation cycle.",
    formula: String.raw`\Delta_r H = \Delta_{\text{sub}}H + \mathrm{IE} + \Delta_{\text{hyd}}H`,
    category: "Electrode Potential & Redox",
    component: d(() => import("./electrode-potential-cycle")),
  },
  {
    slug: "melting-point-trend-explorer",
    title: "Transition Metals Property Explorer",
    description:
      "Animated melting-point trend across 3d, 4d, and 5d series with metallic bonding explorer.",
    formula: String.raw`\text{M.P. } (3d, 4d, 5d)`,
    category: "Physical Properties",
    component: d(() => import("./melting-point-trend-explorer")),
  },
  {
    slug: "atomisation-enthalpy-explorer",
    title: "Enthalpies of Atomisation Explorer",
    description:
      "Animated enthalpies of atomisation across 3d, 4d, and 5d series with metallic bonding explorer.",
    formula: String.raw`\Delta_a H^\circ\ (3d, 4d, 5d)`,
    category: "Physical Properties",
    component: d(() => import("./atomisation-enthalpy-explorer")),
  },
  {
    slug: "effective-nuclear-charge",
    title: "Effective Nuclear Charge",
    description:
      "Calculate the effective nuclear charge using the atomic number (Z) and shielding constant (σ).",
    formula: String.raw`Z_{\text{eff}} = Z - \sigma`,
    category: "Atomic & Ionic Radii",
    component: d(() => import("./effective-nuclear-charge")),
  },
  {
    slug: "spin-only-magnetic-moment",
    title: "Spin-Only Magnetic Moment",
    description:
      "Calculate the spin-only magnetic moment from unpaired electrons (n) and total spin (S).",
    formula: String.raw`\mu_s = \sqrt{n(n+2)}\ \mathrm{BM}`,
    category: "Magnetic Properties",
    component: d(() => import("./spin-only-magnetic-moment")),
  },
];

export default dAndFBlockElementsFormulas;
