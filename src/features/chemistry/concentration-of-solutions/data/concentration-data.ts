import {
  ConcentrationFormulaInfo,
  LabExperiment,
  NumericalPracticeQuestion,
  QuizQuestion,
  SelectionChallengeProblem,
} from "../types";

export const CONCENTRATION_FORMULAS: ConcentrationFormulaInfo[] = [
  {
    key: "mass-percent",
    name: "Mass Percentage (w/w)",
    symbol: "% (w/w)",
    definition:
      "The mass of a component divided by the total mass of the solution, multiplied by 100. Commonly used in industrial chemical applications.",
    formulaLatex:
      "\\text{Mass } \\% (w/w) = \\frac{\\text{Mass of component in solution}}{\\text{Total mass of solution}} \\times 100",
    unit: "% (w/w)",
    temperatureDependent: false,
    variables: [
      { symbol: "m_{\\text{solute}}", description: "Mass of dissolved solute", unit: "g" },
      { symbol: "m_{\\text{solution}}", description: "Total mass of solution (Solute + Solvent)", unit: "g" },
    ],
    textbookExample: {
      title: "10% Glucose by Mass (NCERT Section 1.2.i)",
      context:
        "A solution is described as 10% glucose in water by mass. This means 10 g of glucose is dissolved in 90 g of water, resulting in 100 g of solution.",
      given: "Solute (glucose) = 10 g, Solvent (water) = 90 g -> Solution = 100 g",
      calculation: "\\frac{10}{100} \\times 100 = 10\\%",
      answer: "10% (w/w)",
      presetInputs: { soluteMass: 10, totalMass: 100 },
    },
  },
  {
    key: "volume-percent",
    name: "Volume Percentage (v/v)",
    symbol: "% (v/v)",
    definition:
      "The volume of the component divided by the total volume of the solution, multiplied by 100. Commonly used for liquid-liquid solutions.",
    formulaLatex:
      "\\text{Volume } \\% (v/v) = \\frac{\\text{Volume of the component}}{\\text{Total volume of solution}} \\times 100",
    unit: "% (v/v)",
    temperatureDependent: true,
    variables: [
      { symbol: "V_{\\text{solute}}", description: "Volume of solute component", unit: "mL" },
      { symbol: "V_{\\text{solution}}", description: "Measured final volume of solution", unit: "mL" },
    ],
    textbookExample: {
      title: "35% Ethylene Glycol Antifreeze (NCERT Section 1.2.ii)",
      context:
        "A 35% (v/v) solution of ethylene glycol is used in automobiles as an engine coolant/antifreeze. It depresses the freezing point of water to 255.4 K (-17.6°C).",
      given: "Solute (ethylene glycol) = 35 mL, Total solution = 100 mL",
      calculation: "\\frac{35}{100} \\times 100 = 35\\%",
      answer: "35% (v/v)",
      presetInputs: { soluteVolume: 35, totalVolume: 100 },
    },
  },
  {
    key: "mass-by-volume",
    name: "Mass by Volume Percentage (w/v)",
    symbol: "% (w/v)",
    definition:
      "The mass of solute in grams dissolved in 100 mL of the final solution. Widely used in medicine, pharmaceutical formulations, and clinical diagnostics.",
    formulaLatex:
      "\\text{Mass by volume } \\% (w/v) = \\frac{\\text{Mass of solute in grams}}{\\text{Volume of solution in mL}} \\times 100",
    unit: "% (w/v)",
    temperatureDependent: true,
    variables: [
      { symbol: "m_{\\text{solute}}", description: "Mass of solid solute in grams", unit: "g" },
      { symbol: "V_{\\text{solution}}", description: "Total volume of prepared solution", unit: "mL" },
    ],
    textbookExample: {
      title: "5% Intravenous Glucose Dextrose (NCERT Section 1.2.iii)",
      context:
        "A standard 5% (w/v) dextrose IV infusion contains 5 g of medical-grade glucose dissolved to make exactly 100 mL of isotonic sterile solution.",
      given: "Solute = 5 g, Total volume = 100 mL",
      calculation: "\\frac{5}{100} \\times 100 = 5\\%",
      answer: "5% (w/v)",
      presetInputs: { soluteMass: 5, solutionVolume: 100 },
    },
  },
  {
    key: "ppm",
    name: "Parts Per Million (ppm)",
    symbol: "ppm",
    definition:
      "When a solute is present in trace quantities, concentration is expressed as the number of parts of the component per million (10⁶) parts of the total solution.",
    formulaLatex:
      "\\text{ppm} = \\frac{\\text{Number of parts of component}}{\\text{Total number of parts of all components}} \\times 10^6",
    unit: "ppm",
    temperatureDependent: false, // on a mass basis
    variables: [
      { symbol: "q_{\\text{component}}", description: "Parts or mass of trace component", unit: "g or mL" },
      { symbol: "q_{\\text{total}}", description: "Total parts or mass of entire sample", unit: "g or mL" },
    ],
    textbookExample: {
      title: "Dissolved Oxygen in Seawater (NCERT Section 1.2.iv)",
      context:
        "One litre of seawater weighs 1030 g and contains approximately 6 × 10⁻³ g of dissolved oxygen (O₂).",
      given: "m(O₂) = 0.006 g, m(seawater) = 1030 g",
      calculation: "\\frac{6 \\times 10^{-3}}{1030} \\times 10^6 \\approx 5.83\\text{ ppm}",
      answer: "5.83 ppm (or 5.83 g per 10⁶ g)",
      presetInputs: { componentQty: 0.006, totalQty: 1030 },
    },
  },
  {
    key: "mole-fraction",
    name: "Mole Fraction (x)",
    symbol: "x",
    definition:
      "The ratio of the number of moles of a given component to the total number of moles of all components present in the solution. Sum of all mole fractions is unity (Σxᵢ = 1).",
    formulaLatex:
      "x_i = \\frac{n_i}{\\sum n_j} = \\frac{n_i}{n_1 + n_2 + \\dots + n_k}",
    unit: "dimensionless",
    temperatureDependent: false,
    variables: [
      { symbol: "n_i", description: "Number of moles of target component i", unit: "mol" },
      { symbol: "\\sum n_j", description: "Sum of moles of all solution components", unit: "mol" },
    ],
    textbookExample: {
      title: "Binary Ethanol-Water Mixture (NCERT Section 1.2.v)",
      context:
        "In a binary mixture containing 2.0 mol of component A and 3.0 mol of component B, total moles = 5.0 mol.",
      given: "nA = 2.0 mol, nB = 3.0 mol -> n_total = 5.0 mol",
      calculation: "xA = 2/5 = 0.40, \\quad xB = 3/5 = 0.60, \\quad xA + xB = 1.00",
      answer: "xA = 0.40, xB = 0.60",
      presetInputs: { molesA: 2, molesB: 3 },
    },
  },
  {
    key: "molarity",
    name: "Molarity (M)",
    symbol: "M",
    definition:
      "The number of moles of solute dissolved in one litre (or 1 dm³) of solution. Molarity is temperature-dependent because volume expands with temperature.",
    formulaLatex:
      "M = \\frac{\\text{Moles of solute (mol)}}{\\text{Volume of solution in litres (L)}}",
    unit: "mol L⁻¹ (M)",
    temperatureDependent: true,
    variables: [
      { symbol: "n_{\\text{solute}}", description: "Moles of dissolved solute (mass / molar mass)", unit: "mol" },
      { symbol: "V_{\\text{solution}}", description: "Volume of solution in litres", unit: "L" },
    ],
    textbookExample: {
      title: "0.25 M Sodium Hydroxide Solution (NCERT Section 1.2.vi)",
      context:
        "A 0.25 mol L⁻¹ (or 0.25 M) solution of NaOH means that 0.25 mol of NaOH (0.25 × 40 g = 10 g) is dissolved in enough water to make 1.0 L of solution.",
      given: "n(NaOH) = 0.25 mol, V = 1.0 L",
      calculation: "\\frac{0.25}{1.0} = 0.25\\text{ M}",
      answer: "0.25 M (mol L⁻¹)",
      presetInputs: { moles: 0.25, volume: 1.0 },
    },
  },
  {
    key: "molality",
    name: "Molality (m)",
    symbol: "m",
    definition:
      "The number of moles of solute per kilogram (kg) of the solvent. Molality is independent of temperature because mass does not change with temperature.",
    formulaLatex:
      "m = \\frac{\\text{Moles of solute (mol)}}{\\text{Mass of solvent in kilograms (kg)}}",
    unit: "mol kg⁻¹ (m)",
    temperatureDependent: false,
    variables: [
      { symbol: "n_{\\text{solute}}", description: "Moles of dissolved solute", unit: "mol" },
      { symbol: "m_{\\text{solvent}}", description: "Mass of pure solvent in kilograms", unit: "kg" },
    ],
    textbookExample: {
      title: "1.00 m Potassium Chloride Solution (NCERT Section 1.2.vii)",
      context:
        "A 1.00 mol kg⁻¹ (or 1.00 m) solution of KCl means that 1.0 mol of KCl (74.5 g) is dissolved in 1.0 kg (1000 g) of pure water.",
      given: "n(KCl) = 1.0 mol, m(water) = 1.0 kg",
      calculation: "\\frac{1.0}{1.0} = 1.00\\text{ m}",
      answer: "1.00 m (mol kg⁻¹)",
      presetInputs: { moles: 1.0, solventMass: 1.0 },
    },
  },
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "exp-1",
    title: "Experiment 1: Prepare 10% Glucose by Mass",
    subtitle: "Mass Percentage (w/w) Determination",
    concentrationTarget: "10% (w/w) Glucose Solution",
    objective:
      "Synthesize a precise 10% w/w glucose solution by weighing solute and solvent on an analytical balance.",
    apparatus: ["Digital Balance", "Weighing Boat", "250 mL Glass Beaker", "Glass Stirring Rod"],
    reagents: [
      { name: "D-Glucose", formula: "C₆H₁₂O₆", amount: "10.00 g" },
      { name: "Distilled Water", formula: "H₂O", amount: "90.00 g" },
    ],
    steps: [
      {
        instruction: "Place a clean weighing boat on the digital balance and tare to 0.00 g. Weigh exactly 10.00 g of anhydrous D-glucose crystals.",
        apparatusHighlight: "Digital Balance",
        actionLabel: "Weigh 10.0 g Glucose",
      },
      {
        instruction: "Transfer the 10.00 g glucose into a clean dry 250 mL beaker. Add exactly 90.00 g (90.0 mL at 20°C) of distilled water.",
        apparatusHighlight: "250 mL Glass Beaker",
        actionLabel: "Add 90.0 g Distilled Water",
      },
      {
        instruction: "Stir thoroughly using a glass rod until all glucose crystals dissolve completely into a clear homogeneous liquid. Total mass = 100.0 g.",
        apparatusHighlight: "Glass Stirring Rod",
        actionLabel: "Stir Until Dissolved",
      },
    ],
    verificationFormula: "\\frac{10.0\\text{ g}}{10.0\\text{ g} + 90.0\\text{ g}} \\times 100",
    expectedResult: 10,
    resultUnit: "% (w/w)",
    pedagogicalTakeaway:
      "Notice that the denominator is 100 g (solute + solvent), not 90 g. A 10% w/w solution contains 10 g solute per 100 g of total solution.",
  },
  {
    id: "exp-2",
    title: "Experiment 2: Prepare 10% Ethanol by Volume",
    subtitle: "Volume Percentage (v/v) Formulation",
    concentrationTarget: "10% (v/v) Ethanol Solution",
    objective:
      "Prepare a 10% v/v solution by accurately pipetting absolute ethanol and diluting to 100 mL in a volumetric flask.",
    apparatus: ["10 mL Volumetric Pipette", "Pipette Bulb", "100 mL Volumetric Flask", "Wash Bottle"],
    reagents: [
      { name: "Ethanol (Absolute)", formula: "C₂H₅OH", amount: "10.0 mL" },
      { name: "Distilled Water", formula: "H₂O", amount: "q.s. to 100 mL mark" },
    ],
    steps: [
      {
        instruction: "Using a calibrated 10 mL volumetric pipette and suction bulb, draw exactly 10.0 mL of absolute ethanol so the bottom of the meniscus touches the graduation line.",
        apparatusHighlight: "10 mL Volumetric Pipette",
        actionLabel: "Pipette 10.0 mL Ethanol",
      },
      {
        instruction: "Transfer the 10.0 mL ethanol into a dry 100 mL volumetric flask.",
        apparatusHighlight: "100 mL Volumetric Flask",
        actionLabel: "Transfer to Flask",
      },
      {
        instruction: "Add distilled water slowly until the solution reaches approximately 90 mL. Swirl gently. Then use a wash bottle to bring the meniscus precisely to the 100 mL calibration line.",
        apparatusHighlight: "Wash Bottle",
        actionLabel: "Dilute to 100 mL Mark",
      },
    ],
    verificationFormula: "\\frac{10.0\\text{ mL}}{100.0\\text{ mL}} \\times 100",
    expectedResult: 10,
    resultUnit: "% (v/v)",
    pedagogicalTakeaway:
      "Crucial scientific point: When ethanol and water mix, hydrogen bonding causes volume contraction (10 mL ethanol + 90 mL water yields ~98.5 mL). Therefore, solvent is added to reach the 100 mL mark, ensuring true 10% v/v.",
  },
  {
    id: "exp-3",
    title: "Experiment 3: Prepare 5% Glucose (w/v)",
    subtitle: "Mass by Volume Percentage in Clinical Solutions",
    concentrationTarget: "5% (w/v) Medical Glucose",
    objective:
      "Prepare standard 5% w/v medical dextrose solution commonly administered as IV fluid.",
    apparatus: ["Analytical Balance", "100 mL Volumetric Flask", "Glass Funnel", "Wash Bottle"],
    reagents: [
      { name: "Medical D-Glucose", formula: "C₆H₁₂O₆", amount: "5.00 g" },
      { name: "Sterile Distilled Water", formula: "H₂O", amount: "q.s. to 100 mL" },
    ],
    steps: [
      {
        instruction: "Weigh out 5.00 g of pharmaceutical-grade D-glucose on the analytical balance.",
        apparatusHighlight: "Analytical Balance",
        actionLabel: "Weigh 5.0 g Glucose",
      },
      {
        instruction: "Using a dry powder funnel, transfer the 5.00 g glucose into a 100 mL volumetric flask. Rinse the funnel neck into the flask with distilled water.",
        apparatusHighlight: "Glass Funnel",
        actionLabel: "Transfer via Funnel",
      },
      {
        instruction: "Add water, dissolve by swirling, and make up the final volume to exactly 100 mL at 20°C.",
        apparatusHighlight: "100 mL Volumetric Flask",
        actionLabel: "Make Up to 100 mL",
      },
    ],
    verificationFormula: "\\frac{5.0\\text{ g}}{100.0\\text{ mL}} \\times 100",
    expectedResult: 5,
    resultUnit: "% (w/v)",
    pedagogicalTakeaway:
      "Mass by volume expresses grams of solute dissolved in 100 mL of solution. 5% w/v represents 5 g glucose in 100 mL.",
  },
  {
    id: "exp-4",
    title: "Experiment 4: Dissolved Oxygen in Seawater (PPM)",
    subtitle: "Parts Per Million Environmental Trace Analysis",
    concentrationTarget: "5.83 ppm O₂ in Seawater",
    objective:
      "Verify the trace oxygen concentration in a 1-litre ocean water sample based on NCERT data.",
    apparatus: ["Seawater Sampling Bottle", "Digital Balance", "DO Micro-Titration Kit"],
    reagents: [
      { name: "Seawater Sample", formula: "Aqueous Saline", amount: "1030.0 g (1.0 L)" },
      { name: "Dissolved Oxygen", formula: "O₂", amount: "0.006 g (6 mg)" },
    ],
    steps: [
      {
        instruction: "Collect 1.0 L of marine seawater. Place on balance: measured mass = 1030 g (due to dissolved salts, density = 1.03 g/mL).",
        apparatusHighlight: "Seawater Sampling Bottle",
        actionLabel: "Weigh 1.0 L Seawater (1030 g)",
      },
      {
        instruction: "Perform Winkler iodometric micro-titration to determine dissolved oxygen content: measured O₂ = 6.0 × 10⁻³ g (6 mg).",
        apparatusHighlight: "DO Micro-Titration Kit",
        actionLabel: "Quantify Trace O₂ (6 mg)",
      },
      {
        instruction: "Calculate parts per million: ppm = (0.006 g / 1030 g) × 10⁶ = 5.825 ppm.",
        apparatusHighlight: "Digital Balance",
        actionLabel: "Calculate PPM Ratio",
      },
    ],
    verificationFormula: "\\frac{0.006\\text{ g}}{1030\\text{ g}} \\times 10^6",
    expectedResult: 5.83,
    resultUnit: "ppm",
    pedagogicalTakeaway:
      "When solute is present in milligram or microgram trace amounts, percentages become awkwardly small (0.00058%). PPM provides an intuitive scale (5.83 ppm).",
  },
  {
    id: "exp-5",
    title: "Experiment 5: Binary Mole Fraction Mixture",
    subtitle: "Mole Fraction (x) and Unity Law",
    concentrationTarget: "xA = 0.40, xB = 0.60 (Sum = 1.00)",
    objective:
      "Mix discrete molar quantities of two components and verify that the sum of mole fractions equals exactly unity.",
    apparatus: ["Molar Graduated Flask A", "Molar Graduated Flask B", "Mixing Vessel"],
    reagents: [
      { name: "Component A (Ethanol)", formula: "C₂H₅OH", amount: "2.0 mol (92.14 g)" },
      { name: "Component B (Water)", formula: "H₂O", amount: "3.0 mol (54.05 g)" },
    ],
    steps: [
      {
        instruction: "Measure 2.0 mol of Component A (92.14 g ethanol).",
        apparatusHighlight: "Molar Graduated Flask A",
        actionLabel: "Measure 2.0 mol A",
      },
      {
        instruction: "Measure 3.0 mol of Component B (54.05 g water).",
        apparatusHighlight: "Molar Graduated Flask B",
        actionLabel: "Measure 3.0 mol B",
      },
      {
        instruction: "Combine in mixing vessel. Total moles = 2.0 + 3.0 = 5.0 mol. Compute xA = 2/5 = 0.40, xB = 3/5 = 0.60. Verify xA + xB = 1.00.",
        apparatusHighlight: "Mixing Vessel",
        actionLabel: "Combine & Verify Unity",
      },
    ],
    verificationFormula: "\\frac{2.0}{5.0} = 0.40, \\quad \\frac{3.0}{5.0} = 0.60",
    expectedResult: 1.0,
    resultUnit: "unity (Σx = 1)",
    pedagogicalTakeaway:
      "Mole fraction is a pure dimensionless number. Regardless of the number of components, the sum of all mole fractions must always equal 1.",
  },
  {
    id: "exp-6",
    title: "Experiment 6: Prepare 0.25 M NaOH Solution",
    subtitle: "Molarity (M) Standard Volumetric Preparation",
    concentrationTarget: "0.25 M (mol L⁻¹) NaOH",
    objective:
      "Prepare 1.0 L of 0.25 M sodium hydroxide solution using solid analytical pellets.",
    apparatus: ["Analytical Balance", "Watch Glass", "1000 mL Volumetric Flask", "Wash Bottle"],
    reagents: [
      { name: "Sodium Hydroxide Pellets", formula: "NaOH (M = 40 g/mol)", amount: "10.00 g (0.25 mol)" },
      { name: "Distilled Water", formula: "H₂O", amount: "q.s. to 1000 mL" },
    ],
    steps: [
      {
        instruction: "Calculate required mass: mass = moles × molar mass = 0.25 mol × 40.0 g/mol = 10.00 g. Weigh 10.00 g NaOH on a watch glass.",
        apparatusHighlight: "Watch Glass",
        actionLabel: "Weigh 10.0 g NaOH Pellets",
      },
      {
        instruction: "Dissolve pellets in ~200 mL of distilled water in a beaker (dissolution is exothermic). Allow the solution to cool to 20°C standard temperature.",
        apparatusHighlight: "Analytical Balance",
        actionLabel: "Dissolve in Water & Cool",
      },
      {
        instruction: "Transfer quantitatively into a 1000 mL volumetric flask. Dilute carefully with distilled water until the meniscus touches the 1000 mL mark.",
        apparatusHighlight: "1000 mL Volumetric Flask",
        actionLabel: "Dilute to 1000 mL Mark",
      },
    ],
    verificationFormula: "\\frac{0.25\\text{ mol}}{1.00\\text{ L}} = 0.25\\text{ M}",
    expectedResult: 0.25,
    resultUnit: "M (mol/L)",
    pedagogicalTakeaway:
      "Molarity is defined with respect to 1 litre of final solution, NOT 1 litre of solvent. The solute occupies volume too.",
  },
  {
    id: "exp-7",
    title: "Experiment 7: Prepare 1.00 m KCl Solution",
    subtitle: "Molality (m) Solvent Mass Preparation",
    concentrationTarget: "1.00 m (mol kg⁻¹) KCl in Water",
    objective:
      "Synthesize a 1.00 m potassium chloride solution by dissolving 1.00 mol KCl in exactly 1.00 kg of pure solvent.",
    apparatus: ["Precision Digital Balance", "Weighing Boat", "2000 mL Beaker", "Glass Stirring Rod"],
    reagents: [
      { name: "Potassium Chloride", formula: "KCl (M = 74.5 g/mol)", amount: "74.5 g (1.00 mol)" },
      { name: "Distilled Water", formula: "H₂O", amount: "1000.0 g (1.00 kg)" },
    ],
    steps: [
      {
        instruction: "Weigh exactly 74.55 g of analytical grade KCl (1.00 mol) into a weighing boat.",
        apparatusHighlight: "Precision Digital Balance",
        actionLabel: "Weigh 74.5 g KCl (1 mol)",
      },
      {
        instruction: "Tear a large beaker and add exactly 1000.0 g (1.00 kg) of distilled water measured on the balance.",
        apparatusHighlight: "2000 mL Beaker",
        actionLabel: "Weigh 1000 g Pure Water",
      },
      {
        instruction: "Add the KCl to the water and stir until completely dissolved. Molality = 1.0 mol / 1.0 kg = 1.00 m.",
        apparatusHighlight: "Glass Stirring Rod",
        actionLabel: "Dissolve Completely",
      },
    ],
    verificationFormula: "\\frac{1.00\\text{ mol}}{1.00\\text{ kg}} = 1.00\\text{ m}",
    expectedResult: 1.0,
    resultUnit: "m (mol/kg)",
    pedagogicalTakeaway:
      "Unlike molarity, molality uses the mass of solvent in the denominator, not the total solution volume. Because mass is temperature-independent, molality does not change with temperature.",
  },
];

export const SELECTION_CHALLENGES: SelectionChallengeProblem[] = [
  {
    id: "chal-1",
    scenario:
      "A clinical nurse prepares a saline solution by dissolving 0.90 g of sodium chloride (NaCl) in sterile water to make a total volume of 100.0 mL for IV administration. Which concentration unit is universally used for this pharmaceutical formulation?",
    givenData: [
      { label: "Solute Mass (m)", value: "0.90 g" },
      { label: "Final Solution Volume (V)", value: "100.0 mL" },
    ],
    targetPrompt: "Choose the standard concentration unit and calculate its value:",
    options: [
      {
        id: "opt-1",
        unitName: "Mass by Volume Percentage (w/v)",
        formulaLatex: "\\text{Mass by volume } \\% = \\frac{\\text{Mass of solute (g)}}{\\text{Volume of solution (mL)}} \\times 100",
        isCorrect: true,
        explanation: "Correct! Mass by volume percentage (w/v) represents grams of solute per 100 mL of solution, the standard clinical metric.",
      },
      {
        id: "opt-2",
        unitName: "Mass Percentage (w/w)",
        formulaLatex: "\\text{Mass } \\% = \\frac{\\text{Mass of solute}}{\\text{Total mass of solution}} \\times 100",
        isCorrect: false,
        explanation: "Incorrect. The solution volume is given (100 mL), not the total mass of the solution.",
      },
      {
        id: "opt-3",
        unitName: "Molarity (M)",
        formulaLatex: "M = \\frac{\\text{Moles of solute}}{\\text{Volume in Litres}}",
        isCorrect: false,
        explanation: "Incorrect. While Molarity could be calculated, pharmaceuticals standardly express IV saline in % w/v (0.9% w/v normal saline).",
      },
    ],
    solutionSteps: [
      "\\text{Formula: } \\% (w/v) = \\frac{m_{\\text{solute (g)}}}{V_{\\text{solution (mL)}}} \\times 100",
      "\\text{Substitution: } \\% (w/v) = \\frac{0.90}{100.0} \\times 100 = 0.90\\%",
      "\\text{Answer: } 0.90\\%\\text{ (w/v) normal saline}",
    ],
    finalAnswer: "0.90% (w/v)",
    hint: "Notice that we are given grams of solid solute and millilitres of final liquid solution.",
  },
  {
    id: "chal-2",
    scenario:
      "An environmental scientist tests tap water and discovers 0.0015 g of toxic lead ions (Pb²⁺) present in a 500 g water sample. Expressing this in percentage yields 0.0003%, which is awkward to read. Which unit is specifically designed for trace concentrations?",
    givenData: [
      { label: "Pollutant Mass", value: "0.0015 g (1.5 mg)" },
      { label: "Sample Water Mass", value: "500 g" },
    ],
    targetPrompt: "Select the most appropriate concentration unit:",
    options: [
      {
        id: "opt-1",
        unitName: "Parts Per Million (ppm)",
        formulaLatex: "\\text{ppm} = \\frac{\\text{Mass of component}}{\\text{Total mass of solution}} \\times 10^6",
        isCorrect: true,
        explanation: "Correct! Parts per million (ppm) is specifically used when solute is present in trace quantities.",
      },
      {
        id: "opt-2",
        unitName: "Molality (m)",
        formulaLatex: "m = \\frac{\\text{Moles of solute}}{\\text{Mass of solvent (kg)}}",
        isCorrect: false,
        explanation: "Incorrect. Molality requires molar mass and moles, whereas environmental trace contaminants are universally reported in ppm or μg/mL.",
      },
      {
        id: "opt-3",
        unitName: "Volume Percentage (v/v)",
        formulaLatex: "\\text{Volume } \\% = \\frac{\\text{Volume of solute}}{\\text{Total volume}} \\times 100",
        isCorrect: false,
        explanation: "Incorrect. The lead ions are measured in grams, not volume.",
      },
    ],
    solutionSteps: [
      "\\text{Formula: } \\text{ppm} = \\frac{0.0015\\text{ g}}{500\\text{ g}} \\times 10^6",
      "\\text{Calculation: } \\frac{0.0015}{500} \\times 1,000,000 = 3.0\\text{ ppm}",
      "\\text{Answer: } 3.0\\text{ ppm}",
    ],
    finalAnswer: "3.0 ppm",
    hint: "Trace amounts (< 0.01%) are conveniently scaled by 10⁶.",
  },
  {
    id: "chal-3",
    scenario:
      "A physical chemist conducts boiling point elevation experiments over a temperature range of 20°C to 100°C. Which concentration term should be chosen to ensure the concentration does NOT change as temperature rises?",
    givenData: [
      { label: "Experimental Range", value: "20°C to 100°C" },
      { label: "Requirement", value: "Temperature-invariant concentration metric" },
    ],
    targetPrompt: "Which concentration term must be used?",
    options: [
      {
        id: "opt-1",
        unitName: "Molality (m)",
        formulaLatex: "m = \\frac{\\text{Moles of solute}}{\\text{Mass of solvent in kg}}",
        isCorrect: true,
        explanation: "Correct! Molality is based purely on mass (moles/kg solvent). Since mass is independent of temperature, molality is invariant across temperature changes.",
      },
      {
        id: "opt-2",
        unitName: "Molarity (M)",
        formulaLatex: "M = \\frac{\\text{Moles of solute}}{\\text{Volume of solution in litres}}",
        isCorrect: false,
        explanation: "Incorrect! Volume expands with temperature, causing Molarity to decrease as temperature increases.",
      },
      {
        id: "opt-3",
        unitName: "Mass by Volume % (w/v)",
        formulaLatex: "\\% (w/v) = \\frac{\\text{Mass of solute}}{\\text{Volume in mL}} \\times 100",
        isCorrect: false,
        explanation: "Incorrect! The denominator is volume, which changes with thermal expansion.",
      },
    ],
    solutionSteps: [
      "\\text{Rule: Volume depends on temperature due to thermal expansion } (\\Delta V = V_0 \\beta \\Delta T).",
      "\\text{Mass is temperature independent.}",
      "\\text{Therefore, Molality } (m = \\frac{n}{m_{\\text{solvent}}}) \\text{ is strictly independent of temperature.}",
    ],
    finalAnswer: "Molality (m)",
    hint: "Look for the concentration unit whose denominator contains mass rather than volume.",
  },
];

export const PRACTICE_QUESTIONS: NumericalPracticeQuestion[] = [
  // 1. Mass %
  {
    id: "num-1",
    unitKey: "mass-percent",
    difficulty: "easy",
    question: "Calculate the mass percentage of benzene in a solution prepared by dissolving 22 g of benzene in 122 g of carbon tetrachloride (NCERT Example).",
    given: "Mass of benzene = 22 g, Mass of CCl₄ = 122 g",
    formulaHint: "Total mass of solution = 22 g + 122 g = 144 g",
    expectedAnswer: 15.28,
    tolerance: 0.1,
    unit: "% (w/w)",
    stepByStepSolution: [
      "\\text{Total mass of solution} = m_{\\text{benzene}} + m_{\\text{CCl}_4} = 22\\text{ g} + 122\\text{ g} = 144\\text{ g}",
      "\\text{Mass } \\% = \\frac{22}{144} \\times 100 = 15.277\\%",
      "\\mathbf{15.28\\%\\text{ (w/w)}}",
    ],
  },
  {
    id: "num-2",
    unitKey: "mass-percent",
    difficulty: "medium",
    question: "Commercial bleaching solution contains 3.62% by mass of sodium hypochlorite in water. How many grams of sodium hypochlorite are present in 250 g of this commercial solution?",
    given: "Mass % = 3.62%, Total solution mass = 250 g",
    formulaHint: "Solute mass = (Mass % × Total mass) / 100",
    expectedAnswer: 9.05,
    tolerance: 0.05,
    unit: "g",
    stepByStepSolution: [
      "m_{\\text{solute}} = \\frac{\\text{Mass } \\% \\times m_{\\text{solution}}}{100}",
      "m_{\\text{solute}} = \\frac{3.62 \\times 250}{100} = 9.05\\text{ g}",
      "\\mathbf{9.05\\text{ g of NaOCl}}",
    ],
  },
  {
    id: "num-3",
    unitKey: "mass-percent",
    difficulty: "advanced",
    question: "A solution is prepared by mixing 300 g of a 25% (w/w) solution and 400 g of a 40% (w/w) solution. Calculate the mass percentage of the solute in the resulting combined mixture.",
    given: "Solution 1: 300 g at 25%; Solution 2: 400 g at 40%",
    formulaHint: "Find total solute mass and total solution mass, then compute percentage.",
    expectedAnswer: 33.57,
    tolerance: 0.1,
    unit: "% (w/w)",
    stepByStepSolution: [
      "\\text{Solute from Sol 1: } 300 \\times 0.25 = 75\\text{ g}",
      "\\text{Solute from Sol 2: } 400 \\times 0.40 = 160\\text{ g}",
      "\\text{Total solute: } 75 + 160 = 235\\text{ g}",
      "\\text{Total solution mass: } 300 + 400 = 700\\text{ g}",
      "\\text{Mass } \\% = \\frac{235}{700} \\times 100 = 33.571\\%",
      "\\mathbf{33.57\\%\\text{ (w/w)}}",
    ],
  },

  // 2. Volume %
  {
    id: "num-4",
    unitKey: "volume-percent",
    difficulty: "easy",
    question: "A chemist adds 25 mL of ethanol to enough water to make 250 mL of solution. Calculate the volume percentage of ethanol.",
    given: "Volume of ethanol = 25 mL, Volume of solution = 250 mL",
    formulaHint: "Volume % = (Volume of solute / Volume of solution) × 100",
    expectedAnswer: 10.0,
    tolerance: 0.1,
    unit: "% (v/v)",
    stepByStepSolution: [
      "\\text{Volume } \\% = \\frac{25\\text{ mL}}{250\\text{ mL}} \\times 100 = 10\\%",
      "\\mathbf{10.0\\%\\text{ (v/v)}}",
    ],
  },
  {
    id: "num-5",
    unitKey: "volume-percent",
    difficulty: "medium",
    question: "How many mL of pure ethylene glycol antifreeze are required to formulate 4.5 litres of a 35% (v/v) coolant solution?",
    given: "Target % = 35% (v/v), Total volume = 4.5 L = 4500 mL",
    formulaHint: "Solute volume = (Volume % × Total volume) / 100",
    expectedAnswer: 1575.0,
    tolerance: 1.0,
    unit: "mL",
    stepByStepSolution: [
      "V_{\\text{solution}} = 4.5\\text{ L} = 4500\\text{ mL}",
      "V_{\\text{glycol}} = \\frac{35 \\times 4500}{100} = 1575\\text{ mL}",
      "\\mathbf{1575\\text{ mL (or 1.575 L)}}",
    ],
  },

  // 3. Mass by Volume %
  {
    id: "num-6",
    unitKey: "mass-by-volume",
    difficulty: "easy",
    question: "A pharmaceutical technician dissolves 12 g of potassium iodide (KI) in sufficient water to produce 300 mL of solution. Find the mass by volume percentage.",
    given: "Mass = 12 g, Volume = 300 mL",
    formulaHint: "Mass by volume % = (Mass in g / Volume in mL) × 100",
    expectedAnswer: 4.0,
    tolerance: 0.1,
    unit: "% (w/v)",
    stepByStepSolution: [
      "\\text{Mass by volume } \\% = \\frac{12\\text{ g}}{300\\text{ mL}} \\times 100 = 4.0\\%",
      "\\mathbf{4.0\\%\\text{ (w/v)}}",
    ],
  },

  // 4. PPM
  {
    id: "num-7",
    unitKey: "ppm",
    difficulty: "easy",
    question: "A 500 g sample of river water contains 2.5 × 10⁻³ g of dissolved chlorine. Express the concentration of chlorine in parts per million (ppm).",
    given: "Mass of Cl₂ = 0.0025 g, Total mass = 500 g",
    formulaHint: "ppm = (solute mass / sample mass) × 10⁶",
    expectedAnswer: 5.0,
    tolerance: 0.05,
    unit: "ppm",
    stepByStepSolution: [
      "\\text{ppm} = \\frac{0.0025}{500} \\times 10^6 = 5.0\\text{ ppm}",
      "\\mathbf{5.0\\text{ ppm}}",
    ],
  },

  // 5. Mole Fraction
  {
    id: "num-8",
    unitKey: "mole-fraction",
    difficulty: "medium",
    question: "Calculate the mole fraction of ethylene glycol (C₂H₆O₂, molar mass = 62 g/mol) in a solution containing 20% of C₂H₆O₂ by mass (NCERT Example 1.1).",
    given: "Assume 100 g solution: 20 g glycol and 80 g water (molar mass = 18 g/mol)",
    formulaHint: "Find moles of glycol and water, then x_glycol = n_glycol / (n_glycol + n_water)",
    expectedAnswer: 0.068,
    tolerance: 0.002,
    unit: "dimensionless",
    stepByStepSolution: [
      "n_{\\text{glycol}} = \\frac{20\\text{ g}}{62\\text{ g/mol}} = 0.322\\text{ mol}",
      "n_{\\text{water}} = \\frac{80\\text{ g}}{18\\text{ g/mol}} = 4.444\\text{ mol}",
      "n_{\\text{total}} = 0.322 + 4.444 = 4.766\\text{ mol}",
      "x_{\\text{glycol}} = \\frac{0.322}{4.766} = 0.06756 \\approx 0.068",
      "\\mathbf{0.068}",
    ],
  },

  // 6. Molarity
  {
    id: "num-9",
    unitKey: "molarity",
    difficulty: "medium",
    question: "Calculate the molarity of a solution containing 5 g of NaOH (molar mass = 40 g/mol) dissolved in 450 mL of solution (NCERT Example 1.2).",
    given: "Mass NaOH = 5 g, Molar mass = 40 g/mol, Volume = 450 mL",
    formulaHint: "Moles = 5 / 40 = 0.125 mol; Volume = 0.450 L",
    expectedAnswer: 0.278,
    tolerance: 0.005,
    unit: "M",
    stepByStepSolution: [
      "n_{\\text{NaOH}} = \\frac{5}{40} = 0.125\\text{ mol}",
      "V = \\frac{450}{1000} = 0.450\\text{ L}",
      "M = \\frac{0.125}{0.450} = 0.2777\\text{ mol L}^{-1}",
      "\\mathbf{0.278\\text{ M}}",
    ],
  },

  // 7. Molality
  {
    id: "num-10",
    unitKey: "molality",
    difficulty: "advanced",
    question: "Calculate the molality of 2.5 g of ethanoic acid (CH₃COOH, molar mass = 60 g/mol) dissolved in 75 g of benzene (NCERT Example 1.3).",
    given: "Mass ethanoic acid = 2.5 g, Molar mass = 60 g/mol, Mass benzene = 75 g",
    formulaHint: "Moles = 2.5 / 60 = 0.0417 mol; Benzene mass = 75 / 1000 = 0.075 kg",
    expectedAnswer: 0.556,
    tolerance: 0.005,
    unit: "m",
    stepByStepSolution: [
      "n_{\\text{solute}} = \\frac{2.5\\text{ g}}{60\\text{ g/mol}} = 0.04167\\text{ mol}",
      "m_{\\text{solvent}} = \\frac{75\\text{ g}}{1000} = 0.075\\text{ kg}",
      "m = \\frac{0.04167}{0.075} = 0.5556\\text{ mol kg}^{-1}",
      "\\mathbf{0.556\\text{ m}}",
    ],
  },
];

export const ASSESSMENT_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    category: "Qualitative Description",
    question: "Why are qualitative descriptions like 'dilute' and 'concentrated' considered insufficient in quantitative chemical analysis?",
    options: [
      "They are only applicable to solid solutions",
      "They are purely relative and do not provide an exact numerical measure of concentration",
      "They can only be used when the solvent is water",
      "They change depending on the color of the solute",
    ],
    correctIndex: 1,
    explanation:
      "Qualitative terms such as 'dilute' (small solute amount) and 'concentrated' (large solute amount) are relative and subjective, adding confusion when exact numerical measurements are required.",
  },
  {
    id: "q2",
    category: "Mass Percentage",
    question: "A commercial bleaching solution contains 3.62% by mass of sodium hypochlorite in water. This explicitly means:",
    options: [
      "3.62 g of sodium hypochlorite dissolved in 100 g of water",
      "3.62 g of sodium hypochlorite dissolved in 96.38 g of water to form 100 g of solution",
      "3.62 mL of sodium hypochlorite dissolved in 100 mL of water",
      "3.62 moles of sodium hypochlorite in 1 litre of water",
    ],
    correctIndex: 1,
    explanation:
      "In mass percentage (w/w), 3.62% means 3.62 g of solute in 100 g of total solution, which means 100 g - 3.62 g = 96.38 g of water solvent.",
  },
  {
    id: "q3",
    category: "Volume Percentage",
    question: "A 35% (v/v) solution of ethylene glycol is used in automobiles as an engine coolant/antifreeze. At this concentration, it lowers the freezing point of water to:",
    options: [
      "273.15 K (0°C)",
      "255.4 K (-17.6°C)",
      "243.2 K (-30.0°C)",
      "263.15 K (-10.0°C)",
    ],
    correctIndex: 1,
    explanation:
      "According to NCERT Section 1.2(ii), a 35% (v/v) solution of ethylene glycol lowers the freezing point of water to 255.4 K (-17.6°C).",
  },
  {
    id: "q4",
    category: "Mass by Volume Percentage",
    question: "Mass by volume percentage (w/v) is most commonly used in which industry?",
    options: [
      "Heavy metallurgical alloys and mining",
      "Medicine and pharmacy",
      "Petroleum refining and distillation",
      "Automobile tire manufacturing",
    ],
    correctIndex: 1,
    explanation:
      "NCERT Section 1.2(iii) notes that mass by volume percentage (w/v) expresses grams of solute per 100 mL of solution and is universally used in medicine and pharmacy.",
  },
  {
    id: "q5",
    category: "Parts Per Million (ppm)",
    question: "One litre of seawater weighs 1030 g and contains 6 × 10⁻³ g of dissolved oxygen. The concentration in ppm is approximately:",
    options: [
      "0.58 ppm",
      "5.83 ppm",
      "58.3 ppm",
      "583 ppm",
    ],
    correctIndex: 1,
    explanation:
      "ppm = (6 × 10⁻³ g / 1030 g) × 10⁶ = 5.825 ppm ≈ 5.83 ppm (or 5.8 g per 10⁶ g).",
  },
  {
    id: "q6",
    category: "Mole Fraction",
    question: "In any solution containing 'i' components, the sum of all mole fractions (Σxᵢ) is always equal to:",
    options: [
      "0",
      "100",
      "Unity (1)",
      "The total mass of the solution",
    ],
    correctIndex: 2,
    explanation:
      "By definition of fractions of a whole, x₁ + x₂ + ... + xᵢ = Σnᵢ / Σnᵢ = 1 (unity).",
  },
  {
    id: "q7",
    category: "Molarity Definition",
    question: "Molarity (M) is defined as:",
    options: [
      "Number of moles of solute dissolved in 1 kg of solvent",
      "Number of moles of solute dissolved in 1 litre (1 dm³) of solution",
      "Number of grams of solute dissolved in 1 litre of solvent",
      "Ratio of moles of solute to total moles of all components",
    ],
    correctIndex: 1,
    explanation:
      "Molarity (M) = Moles of solute / Volume of solution in litres (or cubic decimetres).",
  },
  {
    id: "q8",
    category: "Molality Definition",
    question: "A 1.00 m (mol kg⁻¹) aqueous solution of KCl means:",
    options: [
      "1 mol of KCl dissolved in 1000 mL of solution",
      "1 mol of KCl (74.5 g) dissolved in 1 kg of water solvent",
      "74.5 g of KCl dissolved in 1 kg of total solution",
      "1 mol of KCl in 100 g of water",
    ],
    correctIndex: 1,
    explanation:
      "Molality (m) is defined as moles of solute per kilogram of solvent. 1.00 m KCl = 1 mol (74.5 g) KCl dissolved in 1 kg of water.",
  },
  {
    id: "q9",
    category: "Temperature Dependence",
    question: "Which of the following concentration terms is DEPENDENT on temperature?",
    options: [
      "Mass percentage (w/w)",
      "Mole fraction (x)",
      "Molality (m)",
      "Molarity (M)",
    ],
    correctIndex: 3,
    explanation:
      "Molarity depends on the volume of the solution, and volume changes with temperature due to thermal expansion. Mass-based units (mass %, ppm, mole fraction, molality) are independent of temperature because mass does not change with temperature.",
  },
  {
    id: "q10",
    category: "Scientific Reasoning",
    question: "Why is molality preferred over molarity in reporting experimental colligative properties and high-temperature physical chemistry?",
    options: [
      "Molality is easier to calculate on a calculator",
      "Molality does not change with temperature fluctuations because it is based on solvent mass",
      "Molality is always numerically larger than molarity",
      "Molality can only be used for gaseous solutions",
    ],
    correctIndex: 1,
    explanation:
      "Because mass does not expand or contract with temperature, molality remains constant over any temperature range, making it ideal for boiling point elevation and freezing point depression studies.",
  },
];
