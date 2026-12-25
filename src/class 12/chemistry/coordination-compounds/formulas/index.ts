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
  {
    slug: "octahedral-cfse",
    title: "Octahedral Crystal Field Stabilization Energy",
    description:
      "Calculate octahedral CFSE from d-electron count, spin state, and splitting energy.",
    formula: String.raw`\mathrm{CFSE}_{o} = [-0.4n(t_{2g}) + 0.6n(e_g)]\Delta_o`,
    category: "Crystal Field Theory",
    component: d(() => import("./octahedral-cfse")),
  },
  {
    slug: "tetrahedral-cfse",
    title: "Tetrahedral Crystal Field Stabilization Energy",
    description:
      "Calculate tetrahedral CFSE from d-electron count and tetrahedral splitting energy.",
    formula: String.raw`\mathrm{CFSE}_{t} = [0.4n(t_2) - 0.6n(e)]\Delta_t`,
    category: "Crystal Field Theory",
    component: d(() => import("./tetrahedral-cfse")),
  },
  {
    slug: "spin-only-magnetic-moment",
    title: "Spin-Only Magnetic Moment",
    description:
      "Calculate spin-only magnetic moment from the number of unpaired electrons.",
    formula: String.raw`\mu = \sqrt{n(n+2)}\ \mathrm{BM}`,
    category: "Magnetic Properties",
    component: d(
      () => import("../../d-and-f-block-elements/formulas/spin-only-magnetic-moment")
    ),
  },
];

export default coordinationCompoundsFormulas;
