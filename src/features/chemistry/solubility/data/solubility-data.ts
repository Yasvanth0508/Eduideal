export interface SoluteData {
  id: string;
  name: string;
  formula: string;
  formulaLatex: string;
  type: "ionic" | "polar-covalent" | "non-polar-aromatic";
  color: string;
  structureDescription: string;
}

export interface SolventData {
  id: string;
  name: string;
  formula: string;
  formulaLatex: string;
  polarity: "polar" | "non-polar";
  dielectricConstant: number;
  dipoleMoment: string;
  color: string;
}

export interface PairInteraction {
  isSoluble: boolean;
  solubilityCategory: "High Solubility" | "Practically Insoluble" | "Moderate Solubility";
  interactionType: string;
  scientificExplanation: string;
  molecularReason: string;
}

export const SOLUTE_OPTIONS: SoluteData[] = [
  {
    id: "nacl",
    name: "Sodium Chloride",
    formula: "NaCl",
    formulaLatex: "\\text{NaCl}",
    type: "ionic",
    color: "#6366F1",
    structureDescription: "Cubic crystal lattice composed of alternating Na⁺ and Cl⁻ ions held by electrostatic forces.",
  },
  {
    id: "glucose",
    name: "D-Glucose",
    formula: "C6H12O6",
    formulaLatex: "\\text{C}_6\\text{H}_{12}\\text{O}_6",
    type: "polar-covalent",
    color: "#D97706",
    structureDescription: "Six-carbon pyranose sugar ring carrying five polar hydroxyl (-OH) functional groups.",
  },
  {
    id: "naphthalene",
    name: "Naphthalene",
    formula: "C10H8",
    formulaLatex: "\\text{C}_{10}\\text{H}_8",
    type: "non-polar-aromatic",
    color: "#475569",
    structureDescription: "Planar fused bicyclic aromatic ring system consisting of two connected benzene rings.",
  },
  {
    id: "anthracene",
    name: "Anthracene",
    formula: "C14H10",
    formulaLatex: "\\text{C}_{14}\\text{H}_{10}",
    type: "non-polar-aromatic",
    color: "#0F766E",
    structureDescription: "Linear tricyclic aromatic hydrocarbon with three linearly fused benzene rings.",
  },
];

export const SOLVENT_OPTIONS: SolventData[] = [
  {
    id: "water",
    name: "Water",
    formula: "H2O",
    formulaLatex: "\\text{H}_2\\text{O}",
    polarity: "polar",
    dielectricConstant: 78.4,
    dipoleMoment: "1.85 D",
    color: "#0284C7",
  },
  {
    id: "benzene",
    name: "Benzene",
    formula: "C6H6",
    formulaLatex: "\\text{C}_6\\text{H}_6",
    polarity: "non-polar",
    dielectricConstant: 2.28,
    dipoleMoment: "0.00 D",
    color: "#78716C",
  },
];

export const INTERACTION_MATRIX: Record<string, PairInteraction> = {
  "nacl-water": {
    isSoluble: true,
    solubilityCategory: "High Solubility",
    interactionType: "Ion-Dipole Hydration",
    scientificExplanation:
      "Water molecules orient their negative oxygen poles toward Na⁺ and positive hydrogen poles toward Cl⁻. The combined hydration enthalpy overcomes the crystal lattice enthalpy, pulling ions freely into solution.",
    molecularReason:
      "Polar solvent dipoles effectively stabilize detached ions via electrostatic coordination shells.",
  },
  "nacl-benzene": {
    isSoluble: false,
    solubilityCategory: "Practically Insoluble",
    interactionType: "Extremely Weak Dispersion Forces",
    scientificExplanation:
      "Benzene molecules are non-polar (dipole moment = 0 D) and cannot provide sufficient solvation enthalpy to overcome the strong electrostatic attraction holding the NaCl ionic crystal lattice together.",
    molecularReason:
      "Incompatible intermolecular forces: High lattice energy cannot be compensated by weak van der Waals dispersion forces.",
  },
  "glucose-water": {
    isSoluble: true,
    solubilityCategory: "High Solubility",
    interactionType: "Intermolecular Hydrogen Bonding",
    scientificExplanation:
      "Each glucose molecule possesses five polar hydroxyl (-OH) groups. Water molecules form extensive hydrogen bonds with these hydroxyl substituents, thoroughly solvating the neutral sugar molecules.",
    molecularReason:
      "Strong solute-solvent hydrogen bonding thermodynamically drives dissolution without breaking covalent bonds.",
  },
  "glucose-benzene": {
    isSoluble: false,
    solubilityCategory: "Practically Insoluble",
    interactionType: "Hydrophilic-Aromatic Mismatch",
    scientificExplanation:
      "The multiple polar -OH groups in glucose cannot engage in hydrogen bonding with the non-polar benzene rings. Glucose remains held in its crystalline hydrogen-bonded network.",
    molecularReason:
      "Non-polar solvent cannot disrupt the dense network of solute-solute hydrogen bonds.",
  },
  "naphthalene-water": {
    isSoluble: false,
    solubilityCategory: "Practically Insoluble",
    interactionType: "Hydrophobic Effect",
    scientificExplanation:
      "Naphthalene consists of non-polar aromatic rings. Water molecules cannot form hydrogen bonds or dipole attractions with naphthalene. Water molecules prefer bonding with one another, excluding naphthalene.",
    molecularReason:
      "Water-water hydrogen bonding network is too strong to be disrupted by non-polar hydrocarbon solute.",
  },
  "naphthalene-benzene": {
    isSoluble: true,
    solubilityCategory: "High Solubility",
    interactionType: "London Dispersion & Pi-Stacking Forces",
    scientificExplanation:
      "Both naphthalene and benzene are non-polar aromatic hydrocarbons. Favorable intermolecular London dispersion forces and aromatic pi-pi interactions allow the molecules to mix spontaneously.",
    molecularReason:
      "Similar non-polar dispersion forces satisfy the 'like dissolves like' thermodynamic principle.",
  },
  "anthracene-water": {
    isSoluble: false,
    solubilityCategory: "Practically Insoluble",
    interactionType: "Hydrophobic Exclusion",
    scientificExplanation:
      "Anthracene's large planar tricyclic aromatic structure is completely non-polar and hydrophobic. It cannot form dipoles or hydrogen bonds with polar water molecules.",
    molecularReason:
      "Hydrophobic planar solute is excluded by polar hydrogen-bonded solvent.",
  },
  "anthracene-benzene": {
    isSoluble: true,
    solubilityCategory: "High Solubility",
    interactionType: "Pi-Electron Dispersion Interactions",
    scientificExplanation:
      "The delocalized aromatic pi systems of anthracene and benzene interact favorably through dispersion forces, allowing the crystal lattice of anthracene to dissolve smoothly in benzene.",
    molecularReason:
      "Homogeneous dispersion forces between aromatic solute and solvent facilitate complete miscibility.",
  },
};

export interface QuestionData {
  id: string;
  question: string;
  type: "mcq" | "true-false";
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const KNOWLEDGE_CHECK_QUESTIONS: QuestionData[] = [
  {
    id: "q01",
    question: "How is the solubility of a substance formally defined in NCERT Class 12 Chemistry?",
    type: "mcq",
    options: [
      "The total volume of solvent needed to dissolve any quantity of solute.",
      "The maximum amount of a substance that can be dissolved in a specified amount of solvent at a specified temperature.",
      "The minimum mass of solute required to start crystallisation at room temperature.",
      "The average rate at which solid solute dissolves in a solvent per minute.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "NCERT defines solubility as the maximum amount of a substance that can dissolve in a specified amount of solvent at a specified temperature and pressure.",
  },
  {
    id: "q02",
    question: "Why does sodium chloride (NaCl) dissolve readily in water but not in benzene?",
    type: "mcq",
    options: [
      "Water is non-polar and reacts chemically with sodium.",
      "NaCl is ionic/polar and water is polar; strong ion-dipole hydration forces overcome the crystal lattice energy, which non-polar benzene cannot provide.",
      "Benzene has a higher boiling point than water.",
      "Sodium chloride evaporates when added to benzene.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "According to 'like dissolves like', polar/ionic solutes dissolve in polar solvents. Water has high dielectric constant and dipole moment to solvate ions, whereas non-polar benzene cannot.",
  },
  {
    id: "q03",
    question: "Naphthalene and anthracene dissolve readily in benzene because both are non-polar substances with compatible dispersion forces.",
    type: "true-false",
    options: ["True", "False"],
    correctAnswerIndex: 0,
    explanation:
      "True. Naphthalene and anthracene are non-polar aromatic hydrocarbons and dissolve in non-polar solvents like benzene through favorable London dispersion interactions.",
  },
  {
    id: "q04",
    question: "What is the defining condition of dynamic equilibrium in a saturated solution?",
    type: "mcq",
    options: [
      "All dissolution and crystallisation processes completely cease.",
      "The rate of dissolution equals the rate of crystallisation, maintaining constant solute concentration.",
      "The mass of undissolved crystal drops to zero.",
      "Temperature spontaneously drops to absolute zero.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "In dynamic equilibrium, solute particles continue to dissolve and crystallise at exactly equal rates (Rate_dissolution = Rate_crystallisation), keeping solution concentration strictly constant.",
  },
  {
    id: "q05",
    question: "What distinguishes an unsaturated solution from a saturated solution at the same temperature?",
    type: "mcq",
    options: [
      "An unsaturated solution has exceeded its maximum solubility limit.",
      "An unsaturated solution contains more solvent than solute.",
      "An unsaturated solution can dissolve more solute at the specified temperature and pressure.",
      "An unsaturated solution always forms crystals at the bottom.",
    ],
    correctAnswerIndex: 2,
    explanation:
      "An unsaturated solution has not yet reached its saturation limit and can dissolve additional solute under the specified conditions.",
  },
  {
    id: "q06",
    question: "For a solid whose dissolution process is endothermic (Δ_sol H > 0), what happens to solubility as temperature increases?",
    type: "mcq",
    options: [
      "Solubility decreases because heat drives solute out of solution.",
      "Solubility increases because according to Le Chatelier's principle, adding heat shifts the equilibrium toward the forward endothermic direction.",
      "Solubility remains strictly unchanged regardless of temperature.",
      "The solution immediately boils and solid precipitates.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "Le Chatelier's principle states that an endothermic process (Δ_sol H > 0) absorbs heat; therefore, raising the temperature shifts the equilibrium forward, increasing solubility.",
  },
  {
    id: "q07",
    question: "If the dissolution of a solid in liquid is exothermic (Δ_sol H < 0), increasing temperature will generally:",
    type: "mcq",
    options: [
      "Increase the solubility.",
      "Decrease the solubility.",
      "Have zero effect on equilibrium.",
      "Convert the solid into a gas.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "For an exothermic dissolution (Δ_sol H < 0), heat is released. Increasing temperature shifts the equilibrium in the reverse direction to consume excess heat, reducing solubility.",
  },
  {
    id: "q08",
    question: "Why does pressure have practically negligible effect on the solubility of solids in liquids?",
    type: "mcq",
    options: [
      "Solids and liquids are highly compressible substances.",
      "Solids and liquids are highly incompressible and practically remain unaffected by changes in pressure.",
      "Solids instantly evaporate when pressure is applied.",
      "Pressure only affects nuclear reactions, not chemical solubility.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "NCERT Section 1.3 states: 'Solids and liquids are highly incompressible and practically remain unaffected by changes in pressure.' Pressure significantly influences gas solubility, not solid solubility.",
  },
  {
    id: "q09",
    question: "In a saturated solution in dynamic equilibrium with undissolved solute, the concentration of solute equals its solubility.",
    type: "true-false",
    options: ["True", "False"],
    correctAnswerIndex: 0,
    explanation:
      "True. The concentration of dissolved solute in a saturated solution in equilibrium with undissolved solid represents the maximum capacity (solubility) under those conditions.",
  },
  {
    id: "q10",
    question: "Which of the following solute-solvent pairs will NOT result in significant dissolution?",
    type: "mcq",
    options: [
      "Glucose in Water",
      "Sodium Chloride in Water",
      "Naphthalene in Water",
      "Naphthalene in Benzene",
    ],
    correctAnswerIndex: 2,
    explanation:
      "Naphthalene is a non-polar hydrocarbon and water is a highly polar solvent. Due to incompatible intermolecular forces, naphthalene does not dissolve in water.",
  },
];
