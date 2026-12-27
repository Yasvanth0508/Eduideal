import type { FormulaItem } from "../chemistry/chemical-kinetics/formulas";
import { derivativesFormulas } from "./application-of-derivatives/formulas";
import { integralsFormulas } from "./application-of-integrals/formulas";
import { geometryFormulas } from "./three-dimensional-geometry/formulas";
import { programmingFormulas } from "./linear-programming/formulas";

/** Calculators, by chapter slug and by chapter id. */
export const mathematicsFormulas: Record<string, FormulaItem[]> = {
  "application-of-derivatives": derivativesFormulas,
  "math-c06": derivativesFormulas,
  "application-of-integrals": integralsFormulas,
  "math-c08": integralsFormulas,
  "three-dimensional-geometry": geometryFormulas,
  "math-c11": geometryFormulas,
  "linear-programming": programmingFormulas,
  "math-c12": programmingFormulas,
};
