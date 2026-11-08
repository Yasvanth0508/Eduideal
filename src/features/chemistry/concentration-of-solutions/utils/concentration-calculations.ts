/**
 * Scientific Calculation Engine for Concentration of Solutions
 * Class 12 CBSE Chemistry - Section 1.2
 *
 * Implements exact formulas, rigorous validation, dimensional analysis,
 * and step-by-step KaTeX mathematical formatting.
 */

export interface CalculationResult<T = number> {
  success: boolean;
  value?: T;
  formattedValue?: string;
  unit: string;
  steps: string[];
  error?: string;
}

// -------------------------------------------------------------
// 1. Mass Percentage (w/w)
// Formula: (Mass of component in solution / Total mass of solution) * 100
// -------------------------------------------------------------
export interface MassPercentageInput {
  soluteMassG: number;
  totalSolutionMassG: number;
}

export function calculateMassPercentage(input: MassPercentageInput): CalculationResult {
  const { soluteMassG, totalSolutionMassG } = input;

  if (isNaN(soluteMassG) || isNaN(totalSolutionMassG)) {
    return { success: false, unit: "% (w/w)", steps: [], error: "Please enter valid numerical masses." };
  }
  if (soluteMassG < 0 || totalSolutionMassG <= 0) {
    return { success: false, unit: "% (w/w)", steps: [], error: "Masses must be positive and total solution mass must be greater than zero." };
  }
  if (soluteMassG > totalSolutionMassG) {
    return {
      success: false,
      unit: "% (w/w)",
      steps: [],
      error: "Mass of solute cannot exceed total mass of solution (Solution = Solute + Solvent).",
    };
  }

  const percentage = (soluteMassG / totalSolutionMassG) * 100;
  const solventMassG = totalSolutionMassG - soluteMassG;

  const steps = [
    `\\text{Formula: } \\text{Mass } \\% (w/w) = \\frac{\\text{Mass of component in solution}}{\\text{Total mass of solution}} \\times 100`,
    `\\text{Given: } m_{\\text{solute}} = ${soluteMassG}\\text{ g}, \\quad m_{\\text{solution}} = ${totalSolutionMassG}\\text{ g} \\quad (m_{\\text{solvent}} = ${solventMassG.toFixed(2)}\\text{ g})`,
    `\\text{Substitution: } \\text{Mass } \\% = \\frac{${soluteMassG}}{${totalSolutionMassG}} \\times 100`,
    `\\text{Result: } \\mathbf{${percentage.toFixed(2)}\\%\\text{ (w/w)}}`,
  ];

  return {
    success: true,
    value: percentage,
    formattedValue: `${percentage.toFixed(2)}% (w/w)`,
    unit: "% (w/w)",
    steps,
  };
}

// -------------------------------------------------------------
// 2. Volume Percentage (v/v)
// Formula: (Volume of component / Total volume of solution) * 100
// -------------------------------------------------------------
export interface VolumePercentageInput {
  soluteVolumeMl: number;
  totalSolutionVolumeMl: number;
}

export function calculateVolumePercentage(input: VolumePercentageInput): CalculationResult {
  const { soluteVolumeMl, totalSolutionVolumeMl } = input;

  if (isNaN(soluteVolumeMl) || isNaN(totalSolutionVolumeMl)) {
    return { success: false, unit: "% (v/v)", steps: [], error: "Please enter valid numerical volumes." };
  }
  if (soluteVolumeMl < 0 || totalSolutionVolumeMl <= 0) {
    return { success: false, unit: "% (v/v)", steps: [], error: "Volumes must be positive and total solution volume must be greater than zero." };
  }
  if (soluteVolumeMl > totalSolutionVolumeMl) {
    return {
      success: false,
      unit: "% (v/v)",
      steps: [],
      error: "Volume of solute cannot exceed total solution volume.",
    };
  }

  const percentage = (soluteVolumeMl / totalSolutionVolumeMl) * 100;

  const steps = [
    `\\text{Formula: } \\text{Volume } \\% (v/v) = \\frac{\\text{Volume of component}}{\\text{Total volume of solution}} \\times 100`,
    `\\text{Given: } V_{\\text{solute}} = ${soluteVolumeMl}\\text{ mL}, \\quad V_{\\text{solution}} = ${totalSolutionVolumeMl}\\text{ mL}`,
    `\\text{Substitution: } \\text{Volume } \\% = \\frac{${soluteVolumeMl}}{${totalSolutionVolumeMl}} \\times 100`,
    `\\text{Result: } \\mathbf{${percentage.toFixed(2)}\\%\\text{ (v/v)}}`,
  ];

  return {
    success: true,
    value: percentage,
    formattedValue: `${percentage.toFixed(2)}% (v/v)`,
    unit: "% (v/v)",
    steps,
  };
}

// -------------------------------------------------------------
// 3. Mass by Volume Percentage (w/v)
// Formula: (Mass of solute in g / Volume of solution in mL) * 100
// -------------------------------------------------------------
export interface MassByVolumeInput {
  soluteMassG: number;
  solutionVolumeMl: number;
}

export function calculateMassByVolumePercentage(input: MassByVolumeInput): CalculationResult {
  const { soluteMassG, solutionVolumeMl } = input;

  if (isNaN(soluteMassG) || isNaN(solutionVolumeMl)) {
    return { success: false, unit: "% (w/v)", steps: [], error: "Please enter valid numerical values." };
  }
  if (soluteMassG < 0 || solutionVolumeMl <= 0) {
    return { success: false, unit: "% (w/v)", steps: [], error: "Mass and volume must be positive." };
  }

  const percentage = (soluteMassG / solutionVolumeMl) * 100;

  const steps = [
    `\\text{Formula: } \\text{Mass by volume } \\% (w/v) = \\frac{\\text{Mass of solute (g)}}{\\text{Volume of solution (mL)}} \\times 100`,
    `\\text{Given: } m_{\\text{solute}} = ${soluteMassG}\\text{ g}, \\quad V_{\\text{solution}} = ${solutionVolumeMl}\\text{ mL}`,
    `\\text{Substitution: } \\text{Mass by volume } \\% = \\frac{${soluteMassG}}{${solutionVolumeMl}} \\times 100`,
    `\\text{Result: } \\mathbf{${percentage.toFixed(2)}\\%\\text{ (w/v)}} \\quad (${percentage.toFixed(2)}\\text{ g solute per } 100\\text{ mL solution})`,
  ];

  return {
    success: true,
    value: percentage,
    formattedValue: `${percentage.toFixed(2)}% (w/v)`,
    unit: "% (w/v)",
    steps,
  };
}

// -------------------------------------------------------------
// 4. Parts Per Million (ppm)
// Formula: (Parts of component / Total parts of solution) * 10^6
// -------------------------------------------------------------
export interface PPMInput {
  componentQuantity: number;
  totalQuantity: number;
  mode: "mass" | "volume";
  unitName?: string;
}

export function calculatePPM(input: PPMInput): CalculationResult {
  const { componentQuantity, totalQuantity, mode, unitName = mode === "mass" ? "g" : "mL" } = input;

  if (isNaN(componentQuantity) || isNaN(totalQuantity)) {
    return { success: false, unit: "ppm", steps: [], error: "Please enter valid numerical quantities." };
  }
  if (componentQuantity < 0 || totalQuantity <= 0) {
    return { success: false, unit: "ppm", steps: [], error: "Quantities must be positive." };
  }
  if (componentQuantity > totalQuantity) {
    return { success: false, unit: "ppm", steps: [], error: "Component quantity cannot exceed total mixture quantity." };
  }

  const ppm = (componentQuantity / totalQuantity) * 1_000_000;

  const steps = [
    `\\text{Formula: } \\text{ppm} = \\frac{\\text{Quantity of component}}{\\text{Total quantity of solution}} \\times 10^6`,
    `\\text{Given: } q_{\\text{component}} = ${componentQuantity}\\text{ ${unitName}}, \\quad q_{\\text{total}} = ${totalQuantity}\\text{ ${unitName}}`,
    `\\text{Substitution: } \\text{ppm} = \\frac{${componentQuantity}}{${totalQuantity}} \\times 10^6`,
    `\\text{Result: } \\mathbf{${ppm >= 1 ? ppm.toFixed(2) : ppm.toExponential(3)}\\text{ ppm}}`,
  ];

  return {
    success: true,
    value: ppm,
    formattedValue: `${ppm >= 1 ? ppm.toFixed(2) : ppm.toExponential(3)} ppm`,
    unit: "ppm",
    steps,
  };
}

// -------------------------------------------------------------
// 5. Mole Fraction (x)
// Formula: x_i = n_i / sum(n_j)
// -------------------------------------------------------------
export interface MoleFractionComponent {
  name: string;
  moles: number;
}

export interface MoleFractionResult {
  components: {
    name: string;
    moles: number;
    fraction: number;
  }[];
  totalMoles: number;
  sumOfFractions: number;
}

export function calculateMoleFraction(components: MoleFractionComponent[]): CalculationResult<MoleFractionResult> {
  if (!components || components.length < 2) {
    return { success: false, unit: "dimensionless", steps: [], error: "A solution must have at least 2 components." };
  }

  let totalMoles = 0;
  for (const c of components) {
    if (isNaN(c.moles) || c.moles < 0) {
      return { success: false, unit: "dimensionless", steps: [], error: `Invalid mole value for ${c.name}. Moles must be >= 0.` };
    }
    totalMoles += c.moles;
  }

  if (totalMoles <= 0) {
    return { success: false, unit: "dimensionless", steps: [], error: "Total moles must be greater than zero." };
  }

  const results = components.map((c) => ({
    name: c.name,
    moles: c.moles,
    fraction: c.moles / totalMoles,
  }));

  const sumOfFractions = results.reduce((acc, curr) => acc + curr.fraction, 0);

  const steps = [
    `\\text{Formula: } x_i = \\frac{n_i}{\\sum n_j}`,
    `\\text{Total Moles: } n_{\\text{total}} = ${components.map((c) => `${c.moles}\\text{ mol (${c.name})}`).join(" + ")} = ${totalMoles.toFixed(3)}\\text{ mol}`,
    ...results.map(
      (r) =>
        `x_{\\text{${r.name}}} = \\frac{${r.moles}}{${totalMoles.toFixed(3)}} = \\mathbf{${r.fraction.toFixed(4)}}`
    ),
    `\\text{Verification: } \\sum x_i = ${results.map((r) => r.fraction.toFixed(4)).join(" + ")} = \\mathbf{${sumOfFractions.toFixed(4)} \\approx 1}`,
  ];

  return {
    success: true,
    value: {
      components: results,
      totalMoles,
      sumOfFractions,
    },
    formattedValue: results.map((r) => `${r.name}: ${r.fraction.toFixed(4)}`).join(", "),
    unit: "dimensionless",
    steps,
  };
}

// -------------------------------------------------------------
// 6. Molarity (M)
// Formula: M = Moles of solute / Volume of solution in litres
// -------------------------------------------------------------
export interface MolarityForwardInput {
  moles: number;
  volume: number;
  volumeUnit: "L" | "mL";
}

export function calculateMolarity(input: MolarityForwardInput): CalculationResult {
  const { moles, volume, volumeUnit } = input;

  if (isNaN(moles) || isNaN(volume)) {
    return { success: false, unit: "M (mol/L)", steps: [], error: "Please enter valid numerical values." };
  }
  if (moles < 0 || volume <= 0) {
    return { success: false, unit: "M (mol/L)", steps: [], error: "Moles must be >= 0 and volume must be > 0." };
  }

  const volumeInLitres = volumeUnit === "mL" ? volume / 1000 : volume;
  const molarity = moles / volumeInLitres;

  const steps = [
    `\\text{Formula: } \\text{Molarity } (M) = \\frac{\\text{Moles of solute (mol)}}{\\text{Volume of solution in litres (L)}}`,
    volumeUnit === "mL"
      ? `\\text{Volume conversion: } ${volume}\\text{ mL} = \\frac{${volume}}{1000}\\text{ L} = ${volumeInLitres}\\text{ L}`
      : `\\text{Given Volume: } V = ${volumeInLitres}\\text{ L}`,
    `\\text{Given Moles: } n = ${moles}\\text{ mol}`,
    `\\text{Substitution: } M = \\frac{${moles}}{${volumeInLitres}}`,
    `\\text{Result: } \\mathbf{${molarity.toFixed(4)}\\text{ M}} \\quad (${molarity.toFixed(4)}\\text{ mol L}^{-1})`,
  ];

  return {
    success: true,
    value: molarity,
    formattedValue: `${molarity.toFixed(4)} M`,
    unit: "M (mol L⁻¹)",
    steps,
  };
}

export function calculateMolesFromMolarity(molarity: number, volume: number, volumeUnit: "L" | "mL"): CalculationResult {
  if (isNaN(molarity) || isNaN(volume) || molarity < 0 || volume <= 0) {
    return { success: false, unit: "mol", steps: [], error: "Please enter valid positive values." };
  }
  const volumeInLitres = volumeUnit === "mL" ? volume / 1000 : volume;
  const moles = molarity * volumeInLitres;

  const steps = [
    `\\text{Formula: } n_{\\text{solute}} = M \\times V_{\\text{in litres}}`,
    volumeUnit === "mL" ? `\\text{Volume: } ${volume}\\text{ mL} = ${volumeInLitres}\\text{ L}` : `\\text{Volume: } ${volumeInLitres}\\text{ L}`,
    `\\text{Substitution: } n = ${molarity}\\text{ M} \\times ${volumeInLitres}\\text{ L}`,
    `\\text{Result: } \\mathbf{${moles.toFixed(4)}\\text{ mol}}`,
  ];

  return {
    success: true,
    value: moles,
    formattedValue: `${moles.toFixed(4)} mol`,
    unit: "mol",
    steps,
  };
}

export function calculateVolumeFromMolarity(moles: number, molarity: number): CalculationResult {
  if (isNaN(moles) || isNaN(molarity) || moles < 0 || molarity <= 0) {
    return { success: false, unit: "L", steps: [], error: "Please enter valid positive values." };
  }
  const volumeL = moles / molarity;
  const volumeMl = volumeL * 1000;

  const steps = [
    `\\text{Formula: } V_{\\text{solution}} = \\frac{n_{\\text{solute}}}{M}`,
    `\\text{Substitution: } V = \\frac{${moles}\\text{ mol}}{${molarity}\\text{ M}}`,
    `\\text{Result: } \\mathbf{${volumeL.toFixed(4)}\\text{ L}} \\quad (${volumeMl.toFixed(1)}\\text{ mL})`,
  ];

  return {
    success: true,
    value: volumeL,
    formattedValue: `${volumeL.toFixed(4)} L (${volumeMl.toFixed(1)} mL)`,
    unit: "L",
    steps,
  };
}

// -------------------------------------------------------------
// 7. Molality (m)
// Formula: m = Moles of solute / Mass of solvent in kg
// -------------------------------------------------------------
export interface MolalityForwardInput {
  moles: number;
  solventMass: number;
  massUnit: "kg" | "g";
}

export function calculateMolality(input: MolalityForwardInput): CalculationResult {
  const { moles, solventMass, massUnit } = input;

  if (isNaN(moles) || isNaN(solventMass)) {
    return { success: false, unit: "m (mol/kg)", steps: [], error: "Please enter valid numerical values." };
  }
  if (moles < 0 || solventMass <= 0) {
    return { success: false, unit: "m (mol/kg)", steps: [], error: "Moles must be >= 0 and solvent mass must be > 0." };
  }

  const massInKg = massUnit === "g" ? solventMass / 1000 : solventMass;
  const molality = moles / massInKg;

  const steps = [
    `\\text{Formula: } \\text{Molality } (m) = \\frac{\\text{Moles of solute (mol)}}{\\text{Mass of solvent in kilograms (kg)}}`,
    massUnit === "g"
      ? `\\text{Mass conversion: } ${solventMass}\\text{ g} = \\frac{${solventMass}}{1000}\\text{ kg} = ${massInKg}\\text{ kg}`
      : `\\text{Given Solvent Mass: } m_{\\text{solvent}} = ${massInKg}\\text{ kg}`,
    `\\text{Given Moles: } n = ${moles}\\text{ mol}`,
    `\\text{Substitution: } m = \\frac{${moles}}{${massInKg}}`,
    `\\text{Result: } \\mathbf{${molality.toFixed(4)}\\text{ m}} \\quad (${molality.toFixed(4)}\\text{ mol kg}^{-1})`,
  ];

  return {
    success: true,
    value: molality,
    formattedValue: `${molality.toFixed(4)} m`,
    unit: "m (mol kg⁻¹)",
    steps,
  };
}

export function calculateSolventMassFromMolality(moles: number, molality: number): CalculationResult {
  if (isNaN(moles) || isNaN(molality) || moles < 0 || molality <= 0) {
    return { success: false, unit: "kg", steps: [], error: "Please enter valid positive values." };
  }
  const massKg = moles / molality;
  const massG = massKg * 1000;

  const steps = [
    `\\text{Formula: } \\text{Mass of solvent (kg)} = \\frac{n_{\\text{solute}}}{m}`,
    `\\text{Substitution: } m_{\\text{solvent}} = \\frac{${moles}\\text{ mol}}{${molality}\\text{ m}}`,
    `\\text{Result: } \\mathbf{${massKg.toFixed(4)}\\text{ kg}} \\quad (${massG.toFixed(1)}\\text{ g})`,
  ];

  return {
    success: true,
    value: massKg,
    formattedValue: `${massKg.toFixed(4)} kg (${massG.toFixed(1)} g)`,
    unit: "kg",
    steps,
  };
}

// -------------------------------------------------------------
// Temperature Expansion Model for Solutions (Illustration)
// Thermal expansion of aqueous solution ~ 2.1 x 10^-4 / K
// V(T) = V_20 * (1 + beta * (T - 20))
// -------------------------------------------------------------
export function calculateTemperatureEffect(initialMolarity: number, initialMolality: number, tempC: number) {
  const beta = 0.00025; // Approximate volumetric thermal expansion coefficient for water/dilute solutions
  const deltaT = tempC - 20; // Referenced to 20°C standard lab temperature
  const volumeMultiplier = 1 + beta * deltaT;

  const dynamicMolarity = initialMolarity / volumeMultiplier;
  const dynamicMolality = initialMolality; // Strictly temperature-invariant

  return {
    tempC,
    volumeMultiplier,
    dynamicMolarity,
    dynamicMolality,
    molarityPercentChange: ((dynamicMolarity - initialMolarity) / initialMolarity) * 100,
  };
}
