import type { FormulaItem } from "../chemistry/chemical-kinetics/formulas";
import { chargesFormulas } from "./electric-charges-and-fields/formulas";
import { currentElectricityFormulas } from "./current-electricity/formulas";
import { potentialFormulas } from "./electrostatic-potential-and-capacitance/formulas";
import { movingChargesFormulas } from "./moving-charges-and-magnetism/formulas";
import { magnetismFormulas } from "./magnetism-and-matter/formulas";
import { inductionFormulas } from "./electromagnetic-induction/formulas";
import { alternatingFormulas } from "./alternating-current/formulas";
import { wavesFormulas } from "./electromagnetic-waves/formulas";
import { rayOpticsFormulas } from "./ray-optics-and-optical-instruments/formulas";
import { waveOpticsFormulas } from "./wave-optics/formulas";
import { dualNatureFormulas } from "./dual-nature-of-radiation-and-matter/formulas";
import { nucleiFormulas } from "./nuclei/formulas";
import { semiconductorFormulas } from "./semiconductor-electronics/formulas";
import { atomsFormulas } from "./atoms/formulas";

/** Calculators of every chapter, by chapter slug and by chapter id. */
export const physicsFormulas: Record<string, FormulaItem[]> = {
  "electric-charges-and-fields": chargesFormulas,
  "phys-c01": chargesFormulas,
  "current-electricity": currentElectricityFormulas,
  "phys-c03": currentElectricityFormulas,
  "electrostatic-potential-and-capacitance": potentialFormulas,
  "phys-c02": potentialFormulas,
  "moving-charges-and-magnetism": movingChargesFormulas,
  "phys-c04": movingChargesFormulas,
  "magnetism-and-matter": magnetismFormulas,
  "phys-c05": magnetismFormulas,
  "electromagnetic-induction": inductionFormulas,
  "phys-c06": inductionFormulas,
  "alternating-current": alternatingFormulas,
  "phys-c07": alternatingFormulas,
  "electromagnetic-waves": wavesFormulas,
  "phys-c08": wavesFormulas,
  "ray-optics-and-optical-instruments": rayOpticsFormulas,
  "phys-c09": rayOpticsFormulas,
  "wave-optics": waveOpticsFormulas,
  "phys-c10": waveOpticsFormulas,
  "dual-nature-of-radiation-and-matter": dualNatureFormulas,
  "phys-c11": dualNatureFormulas,
  nuclei: nucleiFormulas,
  "phys-c13": nucleiFormulas,
  "semiconductor-electronics": semiconductorFormulas,
  "phys-c14": semiconductorFormulas,
  atoms: atomsFormulas,
  "phys-c12": atomsFormulas,
};
