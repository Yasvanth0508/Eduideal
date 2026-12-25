import type { FormulaItem } from "../chemistry/chemical-kinetics/formulas";
import { currentElectricityFormulas } from "./current-electricity/formulas";

/** Calculators of every chapter, by chapter slug and by chapter id. */
export const physicsFormulas: Record<string, FormulaItem[]> = {
  "current-electricity": currentElectricityFormulas,
  "phys-c03": currentElectricityFormulas,
};
