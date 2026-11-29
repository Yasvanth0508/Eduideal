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
];

export default solutionsFormulas;
