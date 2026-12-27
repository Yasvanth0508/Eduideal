import type { FormulaItem } from "../chemistry/chemical-kinetics/formulas";
import { derivativesFormulas } from "./application-of-derivatives/formulas";

/** Calculators, by chapter slug and by chapter id. */
export const mathematicsFormulas: Record<string, FormulaItem[]> = {
  "application-of-derivatives": derivativesFormulas,
  "math-c06": derivativesFormulas,
};
