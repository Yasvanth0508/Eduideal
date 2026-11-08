export interface HenryConstantEntry {
  id: string;
  gasName: string;
  formula: string;
  temperatureK: number;
  temperatureC: number;
  kH_kbar: number; // in kbar
  kH_bar: number;  // in bar
  solubilityRank: "Extremely Low" | "Very Low" | "Low" | "Moderate" | "High" | "Extremely High";
  notes: string;
}

export const HENRY_LAW_CONSTANTS_TABLE: HenryConstantEntry[] = [
  {
    id: "he-293",
    gasName: "Helium",
    formula: "He",
    temperatureK: 293,
    temperatureC: 20,
    kH_kbar: 144.97,
    kH_bar: 144970,
    solubilityRank: "Extremely Low",
    notes: "Highest KH value in water; exceptionally low solubility makes it ideal for deep-sea diving gas mixtures.",
  },
  {
    id: "h2-293",
    gasName: "Hydrogen",
    formula: "H2",
    temperatureK: 293,
    temperatureC: 20,
    kH_kbar: 69.16,
    kH_bar: 69160,
    solubilityRank: "Very Low",
    notes: "Non-polar diatomic gas with minimal dipole-induced forces with water.",
  },
  {
    id: "n2-293",
    gasName: "Nitrogen",
    formula: "N2",
    temperatureK: 293,
    temperatureC: 20,
    kH_kbar: 76.48,
    kH_bar: 76480,
    solubilityRank: "Very Low",
    notes: "At 293 K, nitrogen has very low solubility in water and blood.",
  },
  {
    id: "n2-303",
    gasName: "Nitrogen",
    formula: "N2",
    temperatureK: 303,
    temperatureC: 30,
    kH_kbar: 88.84,
    kH_bar: 88840,
    solubilityRank: "Extremely Low",
    notes: "KH increases from 76.48 to 88.84 kbar as temperature rises by 10 K, proving solubility decreases with heat.",
  },
  {
    id: "o2-293",
    gasName: "Oxygen",
    formula: "O2",
    temperatureK: 293,
    temperatureC: 20,
    kH_kbar: 34.86,
    kH_bar: 34860,
    solubilityRank: "Low",
    notes: "Sustains aquatic life; more soluble than nitrogen because oxygen is more polarizable.",
  },
  {
    id: "o2-303",
    gasName: "Oxygen",
    formula: "O2",
    temperatureK: 303,
    temperatureC: 30,
    kH_kbar: 46.82,
    kH_bar: 46820,
    solubilityRank: "Low",
    notes: "KH rises from 34.86 to 46.82 kbar at 303 K. Explains why cold water holds more oxygen for aquatic life.",
  },
  {
    id: "ar-298",
    gasName: "Argon",
    formula: "Ar",
    temperatureK: 298,
    temperatureC: 25,
    kH_kbar: 40.3,
    kH_bar: 40300,
    solubilityRank: "Low",
    notes: "Noble gas with intermediate polarizability between helium and heavier homologues.",
  },
  {
    id: "co2-298",
    gasName: "Carbon Dioxide",
    formula: "CO2",
    temperatureK: 298,
    temperatureC: 25,
    kH_kbar: 1.67,
    kH_bar: 1670,
    solubilityRank: "Moderate",
    notes: "Moderately high solubility in water because it forms weak carbonic acid (H2CO3) in dynamic equilibrium.",
  },
  {
    id: "ch4-298",
    gasName: "Methane",
    formula: "CH4",
    temperatureK: 298,
    temperatureC: 25,
    kH_kbar: 0.413,
    kH_bar: 413,
    solubilityRank: "Moderate",
    notes: "Aliphatic non-polar hydrocarbon gas with measurable solubility under pressure.",
  },
  {
    id: "vc-298",
    gasName: "Vinyl Chloride",
    formula: "CH2=CHCl",
    temperatureK: 298,
    temperatureC: 25,
    kH_kbar: 0.611,
    kH_bar: 611,
    solubilityRank: "Moderate",
    notes: "Contains polar carbon-chlorine bond allowing stronger dipole-dipole interactions with water.",
  },
  {
    id: "hcho-298",
    gasName: "Formaldehyde",
    formula: "HCHO",
    temperatureK: 298,
    temperatureC: 25,
    kH_kbar: 0.0000183, // 1.83 x 10^-5
    kH_bar: 0.0183,
    solubilityRank: "Extremely High",
    notes: "Lowest KH value in the table; forms hydrogen bonds and hydrates to methylene glycol in water.",
  },
];

export interface ScubaMixtureComponent {
  gas: string;
  formula: string;
  percentage: number;
  color: string;
  role: string;
}

export const SCUBA_DIVING_MIXTURE: ScubaMixtureComponent[] = [
  {
    gas: "Helium",
    formula: "He",
    percentage: 11.7,
    color: "#6366F1",
    role: "Dilutes nitrogen to prevent the bends and nitrogen narcosis; has very high KH and minimal blood solubility.",
  },
  {
    gas: "Nitrogen",
    formula: "N2",
    percentage: 56.2,
    color: "#0284C7",
    role: "Inert atmospheric diluent, kept at reduced concentration compared to sea-level atmospheric air (78%).",
  },
  {
    gas: "Oxygen",
    formula: "O2",
    percentage: 32.1,
    color: "#C0222E",
    role: "Sustains metabolic cellular respiration while avoiding oxygen toxicity at high hydrostatic pressures.",
  },
];

export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: "CBSE Standard" | "Conceptual" | "Numerical Mastery";
  statement: string;
  given: {
    label: string;
    value: string;
  }[];
  formulaUsed: string;
  expectedAnswer: number;
  unit: string;
  tolerance: number;
  stepByStepSolution: string[];
  scientificTakeaway: string;
}

export const HENRY_PRACTICE_PROBLEMS: PracticeProblem[] = [
  {
    id: "num-01",
    title: "1. Calculating Partial Pressure from Mole Fraction",
    difficulty: "CBSE Standard",
    statement:
      "Henry's law constant for carbon dioxide (CO2) in water at 298 K is 1.67 kbar. Calculate the partial pressure of CO2 above the solution if the mole fraction of CO2 in water is 0.0024.",
    given: [
      { label: "Henry's Law Constant (KH)", value: "1.67 kbar = 1670 bar" },
      { label: "Mole Fraction of CO2 (x)", value: "0.0024 (dimensionless)" },
      { label: "Temperature (T)", value: "298 K" },
    ],
    formulaUsed: "p = K_{\\text{H}} \\times x",
    expectedAnswer: 4.01,
    unit: "bar",
    tolerance: 0.1,
    stepByStepSolution: [
      "Identify the given values: K_{\\text{H}} = 1.67\\text{ kbar} = 1670\\text{ bar}, and x = 0.0024.",
      "Apply Henry's law equation: p = K_{\\text{H}} \\times x.",
      "Substitute values: p = 1670\\text{ bar} \\times 0.0024 = 4.008\\text{ bar}.",
      "Rounding to two decimal places gives p \\approx 4.01\\text{ bar} (or 0.00401 kbar).",
    ],
    scientificTakeaway:
      "To maintain a mole fraction of 0.0024 in water, a partial pressure of approximately 4 bar must be maintained above the liquid (as in commercial carbonated beverage packaging).",
  },
  {
    id: "num-02",
    title: "2. Calculating Mole Fraction (Solubility) from Partial Pressure",
    difficulty: "CBSE Standard",
    statement:
      "At 293 K, the partial pressure of nitrogen (N2) over a water reservoir is 0.78 bar. Using Table 1.2, calculate the mole fraction of dissolved nitrogen in the water.",
    given: [
      { label: "Partial Pressure (p)", value: "0.78 bar" },
      { label: "Henry's Law Constant for N2 at 293 K", value: "76.48 kbar = 76,480 bar" },
    ],
    formulaUsed: "x = \\frac{p}{K_{\\text{H}}}",
    expectedAnswer: 0.0000102,
    unit: "mole fraction",
    tolerance: 0.000002,
    stepByStepSolution: [
      "Convert K_{\\text{H}} to consistent pressure units: 76.48\\text{ kbar} = 76{,}480\\text{ bar}.",
      "Rearrange Henry's law: x = \\frac{p}{K_{\\text{H}}}.",
      "Substitute: x = \\frac{0.78\\text{ bar}}{76{,}480\\text{ bar}} = 1.02 \\times 10^{-5}.",
      "Thus, x \\approx 0.0000102 (or 1.02 \\times 10^{-5}).",
    ],
    scientificTakeaway:
      "Due to nitrogen's high KH (76.48 kbar), only about 10 nitrogen molecules dissolve for every 1 million water molecules at room temperature.",
  },
  {
    id: "num-03",
    title: "3. Evaluating Henry's Law Constant from Experimental Data",
    difficulty: "Conceptual",
    statement:
      "An experiment at 293 K measures that when the partial pressure of a gas is 2.50 bar, its mole fraction in solution is 0.000050. Calculate the Henry's law constant KH in kbar.",
    given: [
      { label: "Partial Pressure (p)", value: "2.50 bar" },
      { label: "Mole Fraction (x)", value: "0.000050 (5.0 × 10^-5)" },
    ],
    formulaUsed: "K_{\\text{H}} = \\frac{p}{x}",
    expectedAnswer: 50.0,
    unit: "kbar",
    tolerance: 1.0,
    stepByStepSolution: [
      "Rearrange Henry's law for K_{\\text{H}}: K_{\\text{H}} = \\frac{p}{x}.",
      "Calculate in bar: K_{\\text{H}} = \\frac{2.50\\text{ bar}}{0.000050} = 50{,}000\\text{ bar}.",
      "Convert to kbar: 50{,}000\\text{ bar} \\div 1000 = 50.0\\text{ kbar}.",
    ],
    scientificTakeaway:
      "A high KH value of 50 kbar confirms that the gas has very low affinity and solubility in this particular solvent.",
  },
  {
    id: "num-04",
    title: "4. Comparing Solubility of Nitrogen vs Oxygen",
    difficulty: "Numerical Mastery",
    statement:
      "At 293 K, atmospheric air is composed of approximately 78% N2 and 21% O2. Under total atmospheric pressure of 1.0 bar, the partial pressures are p(N2) = 0.78 bar and p(O2) = 0.21 bar. Given KH(N2) = 76.48 kbar and KH(O2) = 34.86 kbar, calculate the ratio of dissolved oxygen to dissolved nitrogen (x_O2 / x_N2).",
    given: [
      { label: "p(N2) and KH(N2)", value: "0.78 bar, 76.48 kbar (76,480 bar)" },
      { label: "p(O2) and KH(O2)", value: "0.21 bar, 34.86 kbar (34,860 bar)" },
    ],
    formulaUsed: "\\frac{x_{\\text{O}_2}}{x_{\\text{N}_2}} = \\frac{p_{\\text{O}_2} / K_{\\text{H}(\\text{O}_2)}}{p_{\\text{N}_2} / K_{\\text{H}(\\text{N}_2)}}",
    expectedAnswer: 0.59,
    unit: "ratio",
    tolerance: 0.05,
    stepByStepSolution: [
      "Calculate dissolved O2 mole fraction: x_{\\text{O}_2} = \\frac{0.21}{34{,}860} = 6.024 \\times 10^{-6}.",
      "Calculate dissolved N2 mole fraction: x_{\\text{N}_2} = \\frac{0.78}{76{,}480} = 1.020 \\times 10^{-5}.",
      "Divide the two mole fractions: \\text{Ratio} = \\frac{6.024 \\times 10^{-6}}{1.020 \\times 10^{-5}} \\approx 0.59.",
    ],
    scientificTakeaway:
      "Even though air contains nearly 4 times more nitrogen than oxygen (78% vs 21%), dissolved oxygen is nearly 60% as abundant as dissolved nitrogen in water because oxygen has a substantially lower KH (higher solubility).",
  },
];

export interface HenryQuizQuestion {
  id: string;
  question: string;
  type: "mcq" | "true-false";
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const HENRY_LAW_QUIZ_QUESTIONS: HenryQuizQuestion[] = [
  {
    id: "hq-01",
    question: "What is the standard mathematical statement of Henry's Law in CBSE Class 12 Chemistry?",
    type: "mcq",
    options: [
      "p = KH / x",
      "p = KH × x",
      "x = KH × p^2",
      "KH = p × x",
    ],
    correctAnswerIndex: 1,
    explanation:
      "NCERT Equation 1.11 states: p = KH × x, where p is the partial pressure of the gas in vapour phase, x is the mole fraction in solution, and KH is the Henry's law constant.",
  },
  {
    id: "hq-02",
    question: "At a constant partial pressure, how does the Henry's law constant (KH) relate to gas solubility?",
    type: "mcq",
    options: [
      "Higher KH corresponds to higher gas solubility.",
      "Higher KH corresponds to lower gas solubility.",
      "KH has zero relationship with gas solubility.",
      "Solubility is directly proportional to KH squared.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "From x = p / KH, it is evident that for a given pressure, the higher the value of KH, the lower the solubility (mole fraction x) of the gas in the liquid.",
  },
  {
    id: "hq-03",
    question: "Why does the solubility of gases in liquids generally decrease as temperature increases?",
    type: "mcq",
    options: [
      "Gas dissolution is an endothermic process that consumes heat.",
      "Gas dissolution is an exothermic process (similar to condensation, Δ_sol H < 0), so by Le Chatelier's principle, heat shifts equilibrium in the backward direction.",
      "Water molecules expand and physically crush dissolved gas particles.",
      "Henry's law constant decreases exponentially with temperature.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "Dissolution of a gas releases heat (Δ_sol H < 0), behaving like condensation. Raising the temperature shifts the dynamic equilibrium toward gas evolution, decreasing solubility.",
  },
  {
    id: "hq-04",
    question: "Why do soft drink manufacturers seal carbonated bottles under high CO2 pressure?",
    type: "mcq",
    options: [
      "To prevent the plastic bottle from collapsing during shipping.",
      "To increase the partial pressure of CO2 above the liquid, thereby driving higher mole fractions of CO2 to dissolve in accordance with Henry's law.",
      "To convert carbon dioxide into liquid oxygen.",
      "To neutralize the acidic flavor of citric acid.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "According to Henry's law (p = KH × x), increasing the gas pressure above the liquid forces more CO2 to dissolve. When opened, pressure drops and excess dissolved gas fizzes out.",
  },
  {
    id: "hq-05",
    question: "What causes decompression sickness ('the bends') in scuba divers during rapid ascent?",
    type: "mcq",
    options: [
      "Excessive absorption of oxygen causing tissue burning.",
      "Rapid reduction in hydrostatic pressure causes dissolved nitrogen to suddenly come out of solution as gas bubbles in the blood, blocking capillaries.",
      "Sudden cooling of water causing bodily hypothermia.",
      "Helium gas precipitating as solid crystals in muscle tissue.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "At deep depths, high pressure dissolves high concentrations of N2 in blood. Rapid ascent reduces ambient pressure quickly, releasing dissolved nitrogen as micro-bubbles that obstruct blood flow.",
  },
  {
    id: "hq-06",
    question: "What is the composition of the air mixture used in scuba-diving cylinders to prevent nitrogen toxicity and the bends?",
    type: "mcq",
    options: [
      "100% pure compressed oxygen.",
      "11.7% Helium, 56.2% Nitrogen, 32.1% Oxygen.",
      "33.3% Helium, 33.3% Nitrogen, 33.3% Oxygen.",
      "50% Helium and 50% Oxygen only.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "NCERT Section 1.3.2 specifically cites: 11.7% helium, 56.2% nitrogen, and 32.1% oxygen. Helium has very low solubility (very high KH = 144.97 kbar) and dilutes toxic nitrogen effects.",
  },
  {
    id: "hq-07",
    question: "What is the primary scientific reason for climber anoxia at high mountain altitudes?",
    type: "mcq",
    options: [
      "The percentage of oxygen in dry air drops from 21% to less than 2%.",
      "Total atmospheric pressure decreases, causing the partial pressure of oxygen to drop, which reduces the driving force for oxygen dissolution in blood and tissues.",
      "Gravity is significantly weaker, allowing blood to float upwards.",
      "Cold air freezes all dissolved gases in arterial blood.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "Although the atmospheric percentage of O2 remains ~21%, total barometric pressure is much lower. Hence p(O2) = 0.21 × P_atm is reduced, starving blood and brain tissues of dissolved oxygen (anoxia).",
  },
  {
    id: "hq-08",
    question: "Why are aquatic species more comfortable and active in cold waters rather than in warm waters?",
    type: "mcq",
    options: [
      "Cold water has a higher viscosity, allowing fish to swim faster.",
      "Gas solubility increases as temperature decreases (KH is lower at lower T), ensuring a significantly higher concentration of dissolved oxygen in cold water.",
      "Predatory marine microbes only reproduce in warm water.",
      "Cold water contains dissolved sodium chloride in higher amounts.",
    ],
    correctAnswerIndex: 1,
    explanation:
      "Table 1.2 shows that KH for O2 increases from 34.86 kbar at 293 K to 46.82 kbar at 303 K. Thus, cold water dissolves more oxygen, creating a supportive habitat for aquatic respiration.",
  },
  {
    id: "hq-09",
    question: "In a plot of partial pressure of HCl versus mole fraction in cyclohexane at 293 K (Figure 1.2), what does the slope of the straight line represent?",
    type: "mcq",
    options: [
      "The universal gas constant (R)",
      "Henry's law constant (KH)",
      "The molar mass of cyclohexane",
      "The boiling point elevation constant (Kb)",
    ],
    correctAnswerIndex: 1,
    explanation:
      "Since p = KH × x, plotting p on the y-axis against x on the x-axis yields a straight line through the origin with slope m = KH.",
  },
  {
    id: "hq-10",
    question: "Comparing Formaldehyde (KH = 1.83 × 10^-5 kbar) and Helium (KH = 144.97 kbar) in water at room temperature, Formaldehyde is vastly more soluble.",
    type: "true-false",
    options: ["True", "False"],
    correctAnswerIndex: 0,
    explanation:
      "True. Formaldehyde has an extraordinarily small KH (1.83 × 10^-5 kbar), making it millions of times more soluble in water than helium (KH = 144.97 kbar) at the same partial pressure.",
  },
];
