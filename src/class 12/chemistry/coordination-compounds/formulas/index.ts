import React from "react";
import dynamic from "next/dynamic";
import type { FormulaItem } from "../../chemical-kinetics/formulas";

export type { FormulaItem };

const d = (fn: () => Promise<{ default: React.ComponentType }>) => dynamic(fn);

export const coordinationCompoundsFormulas: FormulaItem[] = [
  {
    slug: "oxidation-state-coordination-number-ean",
    title: "Oxidation State, Coordination Number & EAN",
    description:
      "Use complex charge and ligand denticity to calculate oxidation state, coordination number, and effective atomic number.",
    formula: String.raw`\mathrm{EAN} = Z - \text{oxidation state} + 2(\mathrm{CN})`,
    category: "Complex Composition",
    component: d(() => import("./coordination-ean-calculator")),
  },
  {
    slug: "stepwise-stability-constant",
    title: "Stepwise Stability Constant",
    description:
      "Multiply stepwise formation constants to calculate cumulative and overall stability constants.",
    formula: String.raw`\beta_n = \prod_{i=1}^{n} K_i`,
    category: "Stability of Complexes",
    component: d(() => import("./stepwise-stability-constant")),
  },
];

export default coordinationCompoundsFormulas;
