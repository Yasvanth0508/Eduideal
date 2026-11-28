import React from "react";
import dynamic from "next/dynamic";
import type { FormulaItem } from "../../chemical-kinetics/formulas";

const d = (fn: () => Promise<{ default: React.ComponentType }>) =>
  dynamic(fn);

export const dAndFBlockElementsFormulas: FormulaItem[] = [
  {
    slug: "spin-only-magnetic-moment",
    title: "Spin-only magnetic moment",
    category: "Magnetic Properties",
    component: d(() => import("./spin-only-magnetic-moment")),
  },
  {
    slug: "maximum-oxidation-state-rule",
    title: "Maximum oxidation state rule",
    category: "Oxidation States",
    component: d(() => import("./maximum-oxidation-state-rule")),
  },
  {
    slug: "cell-emf-gibbs-and-equilibrium",
    title: "Cell EMF, ΔG° and equilibrium constant",
    category: "Redox & Electrode Potentials",
    component: d(() => import("./cell-emf-gibbs-and-equilibrium")),
  },
  {
    slug: "oxidising-power-vs-ph",
    title: "Oxidising power vs pH",
    category: "Redox & Electrode Potentials",
    component: d(() => import("./oxidising-power-vs-ph")),
  },
  {
    slug: "titration-equation",
    title: "Titration equation",
    category: "Volumetric Analysis",
    component: d(() => import("./titration-equation")),
  },
  {
    slug: "colour-from-crystal-field-splitting",
    title: "Colour from crystal field splitting",
    category: "Colour & Bonding",
    component: d(() => import("./colour-from-crystal-field-splitting")),
  },
  {
    slug: "born-haber-energy-balance",
    title: "Born–Haber energy balance",
    category: "Redox & Electrode Potentials",
    component: d(() => import("./born-haber-energy-balance")),
  },
  {
    slug: "effective-nuclear-charge-and-contraction",
    title: "Effective nuclear charge and contraction",
    category: "Periodic Trends",
    component: d(() => import("./effective-nuclear-charge-and-contraction")),
  },
  {
    slug: "oxidation-number-calculator",
    title: "Oxidation number calculator",
    category: "Oxidation States",
    component: d(() => import("./oxidation-number-calculator")),
  },
];

export default dAndFBlockElementsFormulas;
