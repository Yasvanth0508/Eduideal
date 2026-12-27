import type { FormulaItem } from "../chemistry/chemical-kinetics/formulas";
import { probabilityFormulas } from "./probability/formulas";
import { vectorFormulas } from "./vector-algebra/formulas";
import { equationFormulas } from "./differential-equations/formulas";
import { integrationFormulas } from "./integrals/formulas";
import { continuityFormulas } from "./continuity-and-differentiability/formulas";
import { determinantsFormulas } from "./determinants/formulas";
import { matricesFormulas } from "./matrices/formulas";
import { inverseFormulas } from "./inverse-trigonometric-functions/formulas";
import { relationsFormulas } from "./relations-and-functions/formulas";
import { derivativesFormulas } from "./application-of-derivatives/formulas";
import { integralsFormulas } from "./application-of-integrals/formulas";
import { geometryFormulas } from "./three-dimensional-geometry/formulas";
import { programmingFormulas } from "./linear-programming/formulas";

/** Calculators, by chapter slug and by chapter id. */
export const mathematicsFormulas: Record<string, FormulaItem[]> = {
  probability: probabilityFormulas,
  "math-c13": probabilityFormulas,
  "vector-algebra": vectorFormulas,
  "math-c10": vectorFormulas,
  "differential-equations": equationFormulas,
  "math-c09": equationFormulas,
  integrals: integrationFormulas,
  "math-c07": integrationFormulas,
  "continuity-and-differentiability": continuityFormulas,
  "math-c05": continuityFormulas,
  determinants: determinantsFormulas,
  "math-c04": determinantsFormulas,
  matrices: matricesFormulas,
  "math-c03": matricesFormulas,
  "inverse-trigonometric-functions": inverseFormulas,
  "math-c02": inverseFormulas,
  "relations-and-functions": relationsFormulas,
  "math-c01": relationsFormulas,
  "application-of-derivatives": derivativesFormulas,
  "math-c06": derivativesFormulas,
  "application-of-integrals": integralsFormulas,
  "math-c08": integralsFormulas,
  "three-dimensional-geometry": geometryFormulas,
  "math-c11": geometryFormulas,
  "linear-programming": programmingFormulas,
  "math-c12": programmingFormulas,
};
