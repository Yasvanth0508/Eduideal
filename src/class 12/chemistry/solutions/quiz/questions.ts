import type { QuizQuestion } from "@/features/quiz/quiz-round";
import { ASSERTION_OPTIONS, colligativeQuestions } from "../practice-arena/colligative-properties";

// CBSE 2024-2026 MCQs from the whole Solutions chapter, checked against the marking schemes.
const t = String.raw;

/** The practice arena MCQs are part of the pool. Key: question id, value: concept. */
const ARENA_CONCEPTS: Record<string, string> = {
  "mcq-lowest-freezing-point": "compare-freezing-points",
  "mcq-kf-expression": "kf-expression",
  "mcq-nacl-boiling-point": "boiling-freezing-calculation",
  "mcq-match-columns": "colligative-formulas",
  "mcq-association-molar-mass": "association",
  "mcq-mango-pickle": "osmosis",
  "mcq-pressure-cooker": "pressure-cooker",
  "mcq-isotonic": "isotonic",
  "mcq-relative-lowering": "relative-lowering",
  "mcq-vant-hoff-hydrate": "vant-hoff-value",
};

const arenaQuestions: QuizQuestion[] = colligativeQuestions.flatMap((item) =>
  item.options && item.correct
    ? [
        {
          id: item.id,
          concept: ARENA_CONCEPTS[item.id] ?? item.id,
          year: item.year,
          question: item.question,
          options: item.options,
          correct: item.correct,
          reason: item.answer.join(" "),
        },
      ]
    : []
);

const chapterQuestions: QuizQuestion[] = [
  // Concentration
  {
    id: "quiz-mole-fraction-2-molal",
    concept: "mole-fraction",
    year: 2026,
    question: ["The mole fraction of a solute in 2·0 molal aqueous solution is :"],
    options: ["1·87", "0·347", "0·0347", "0·00347"],
    correct: "C",
    reason: t`1 kg of water is $\dfrac{1000}{18} = 55.5$ mol, so $x = \dfrac{2}{2 + 55.5} = 0.0347$.`,
  },

  // Henry's law
  {
    id: "quiz-kh-temperature",
    concept: "gas-solubility-temperature",
    year: 2026,
    question: [t`The value of Henry’s law constant ($K_H$) _______.`],
    options: [
      "increases with an increase in temperature",
      "remains constant with an increase in temperature",
      "decreases with an increase in temperature",
      "first increases, then decreases with an increase in temperature",
    ],
    correct: "A",
    reason: t`Gases become less soluble as temperature rises. A lower solubility means a higher $K_H$.`,
  },
  {
    id: "quiz-gas-solubility-decreases",
    concept: "gas-solubility-temperature",
    year: 2025,
    question: ["Solubility of gases in liquid decreases with increase in"],
    options: ["pressure", "volume", "number of solute particles", "temperature"],
    correct: "D",
    reason: "Dissolving a gas gives out heat, so a higher temperature makes the gas escape.",
  },
  {
    id: "quiz-ar-kh-temperature",
    concept: "gas-solubility-temperature",
    year: 2025,
    question: [
      t`Assertion (A) : Henry’s law constant ($K_H$) decreases with increase in temperature.`,
      "Reason (R) : As the temperature increases, solubility of gases in liquids decreases.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "D",
    reason: t`$K_H$ increases with temperature, so the Assertion is false. The Reason is true.`,
  },
  {
    id: "quiz-ar-aquatic-species",
    concept: "gas-solubility-temperature",
    year: 2025,
    question: [
      "Assertion (A) : Aquatic species are more comfortable in cold water than in warm water.",
      "Reason (R) : Solubility of oxygen gas in water decreases with increase in temperature.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "A",
    reason: "Cold water holds more dissolved oxygen, which is why aquatic species prefer it.",
  },
  {
    id: "quiz-kh-solubility",
    concept: "henry-constant-solubility",
    year: 2025,
    question: [t`The value of Henry’s constant $K_H$ is :`],
    options: [
      "greater for gases with higher solubility",
      "greater for gases with lower solubility",
      "constant for all gases",
      "not related to the solubility of gases",
    ],
    correct: "B",
    reason: t`From $p = K_H\,x$, at the same pressure a higher $K_H$ gives a smaller $x$.`,
  },
  {
    id: "quiz-kh-order",
    concept: "henry-constant-solubility",
    year: 2025,
    question: [
      t`The value of $K_H$ for Ar(g), $\mathrm{CO_2}$(g), HCHO(g) and $\mathrm{CH_4}$(g), are 40·38, 1·69, 1·84 × $10^{-5}$ and 0·418 kbar respectively at 298 K. When these gases are arranged in decreasing order of solubility, the correct order is :`,
    ],
    options: [
      t`HCHO > $\mathrm{CH_4}$ > $\mathrm{CO_2}$ > Ar`,
      t`HCHO > $\mathrm{CO_2}$ > $\mathrm{CH_4}$ > Ar`,
      t`Ar > $\mathrm{CO_2}$ > $\mathrm{CH_4}$ > HCHO`,
      t`$\mathrm{CH_4}$ > $\mathrm{CO_2}$ > Ar > HCHO`,
    ],
    correct: "A",
    reason: t`The lower the $K_H$, the more soluble the gas. HCHO has the lowest $K_H$ and Ar has the highest.`,
  },

  // Vapour pressure and Raoult's law
  {
    id: "quiz-sudden-pressure-decrease",
    concept: "liquid-vapour-equilibrium",
    year: 2026,
    question: [
      "When a liquid and its vapour are at equilibrium and the pressure is suddenly decreased :",
    ],
    options: [
      "vapour pressure of the solution increases",
      "heating occurs",
      "cooling occurs",
      "equilibrium remains unaffected",
    ],
    correct: "C",
    reason: "More liquid evaporates. Evaporation takes heat from the liquid, so it cools.",
  },
  {
    id: "quiz-total-pressure-40-torr",
    concept: "raoult-calculation",
    year: 2026,
    question: [
      "1 mole of liquid A and 2 moles of liquid B make a solution having a total vapour pressure 40 torr. The vapour pressure of pure A and pure B are 30 torr and 45 torr respectively. The above solution :",
    ],
    options: [
      "is an ideal solution.",
      "shows negative deviation from Raoult’s Law.",
      "shows positive deviation from Raoult’s Law.",
      "is a maximum boiling azeotrope.",
    ],
    correct: "A",
    reason: t`Raoult’s law gives $30 \times \frac{1}{3} + 45 \times \frac{2}{3} = 40$ torr. This equals the actual pressure, so the solution is ideal.`,
  },

  // Ideal and non-ideal solutions
  {
    id: "quiz-ar-ideal-definition",
    concept: "ideal-mixing",
    year: 2024,
    question: [
      t`Assertion (A) : $\Delta_{mix}H$ and $\Delta_{mix}V$ are zero for an ideal solution.`,
      "Reason (R) : The solution which obeys Raoult’s law over the entire range of concentration is called an ideal solution.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "B",
    reason:
      "Both are true. The values are zero because the A–B interactions equal the A–A and B–B interactions, and the Reason does not say this.",
  },
  {
    id: "quiz-ar-non-ideal",
    concept: "ideal-mixing",
    year: 2024,
    question: [
      t`Assertion (A) : $\Delta_{mix}H$ and $\Delta_{mix}V$ are zero for non-ideal solutions.`,
      "Reason (R) : Solute-solvent interactions are not same as pure solute-solute and pure solvent-solvent interactions in non-ideal solutions.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "D",
    reason:
      "These values are zero only for ideal solutions, so the Assertion is false. The Reason is true.",
  },
  {
    id: "quiz-ar-ideal-enthalpy",
    concept: "ideal-mixing",
    year: 2024,
    question: [
      t`Assertion (A) : $\Delta_{mix}H$ for an ideal solution is not equal to zero.`,
      "Reason (R) : A – B interactions in an ideal solution are same as between A – A and B – B interactions.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "D",
    reason: t`$\Delta_{mix}H = 0$ for an ideal solution, so the Assertion is false. The Reason is true.`,
  },
  {
    id: "quiz-ar-ideal-volume",
    concept: "ideal-mixing",
    year: 2026,
    question: [
      t`Assertion (A) : The volume of an ideal solution is equal to the sum of the volumes of the two components, i.e., $\Delta_{mix}V = 0$.`,
      "Reason (R) : The intermolecular forces of attraction between the solute-solvent molecules are weaker than those between the solute-solute and solvent-solvent molecules.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "C",
    reason: "In an ideal solution these forces are equal, not weaker. So the Reason is false.",
  },
  {
    id: "quiz-acetone-ethanol",
    concept: "deviation",
    year: 2025,
    question: ["A solution of acetone in ethanol :"],
    options: [
      "obeys Raoult’s law.",
      "forms an ideal solution.",
      "shows a positive deviation from Raoult’s law.",
      "shows a negative deviation from Raoult’s law.",
    ],
    correct: "C",
    reason:
      "Acetone breaks some hydrogen bonds between ethanol molecules, so molecules escape more easily.",
  },
  {
    id: "quiz-ar-chloroform-acetone",
    concept: "deviation",
    year: 2024,
    question: [
      "Assertion (A) : Chloroform and acetone mixture shows negative deviation from Raoult’s law.",
      "Reason (R) : In chloroform and acetone mixture, A – A or B – B type intermolecular interactions are weaker than A – B type interactions.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "A",
    reason:
      "Chloroform and acetone form hydrogen bonds with each other. The stronger A–B attraction lowers the vapour pressure.",
  },
  {
    id: "quiz-maximum-boiling-azeotrope",
    concept: "azeotrope-type",
    year: 2024,
    question: ["The system that forms maximum boiling azeotrope is :"],
    options: [
      t`$\mathrm{CS_2}$ and acetone`,
      "Benzene and toluene",
      "Ethanol and acetone",
      "Chloroform and acetone",
    ],
    correct: "D",
    reason:
      "Maximum boiling azeotropes come from negative deviation. Chloroform and acetone show it.",
  },
  {
    id: "quiz-azeotrope-higher",
    concept: "azeotrope-type",
    year: 2025,
    question: [
      "An azeotropic mixture of two liquids has a boiling point higher than that of either of the two liquids when it",
    ],
    options: [
      "obeys Raoult’s law.",
      "shows positive deviation from Raoult’s law.",
      "shows negative deviation from Raoult’s law.",
      "obeys Henry’s law.",
    ],
    correct: "C",
    reason: "Negative deviation lowers the vapour pressure, so the mixture boils at a higher temperature.",
  },
  {
    id: "quiz-azeotrope-lower",
    concept: "azeotrope-type",
    year: 2024,
    question: [
      "An azeotropic solution of two liquids has boiling point lower than either of them when it :",
    ],
    options: [
      "is saturated",
      "shows positive deviation from Raoult’s law",
      "shows negative deviation from Raoult’s law",
      "shows no deviation from Raoult’s law",
    ],
    correct: "B",
    reason: "Positive deviation raises the vapour pressure, so the mixture boils at a lower temperature.",
  },
  {
    id: "quiz-water-ethanol-azeotrope",
    concept: "azeotrope-type",
    year: 2026,
    question: [
      "The boiling point of an azeotropic mixture of water and ethanol is less than that of pure water and ethanol. The mixture shows :",
    ],
    options: [
      "positive deviation from Raoult’s Law.",
      "negative deviation from Raoult’s Law.",
      "no deviation from Raoult’s Law.",
      "that the solution is an ideal solution.",
    ],
    correct: "A",
    reason: "A lower boiling point means a higher vapour pressure than expected: positive deviation.",
  },
  {
    id: "quiz-water-nitric-acid-azeotrope",
    concept: "azeotrope-type",
    year: 2026,
    question: [
      "The boiling point of an azeotropic mixture of water and nitric acid is more than that of pure water and nitric acid. The mixture shows :",
    ],
    options: [
      "no deviation from Raoult’s law",
      "that solution is an ideal solution",
      "positive deviation from Raoult’s law",
      "negative deviation from Raoult’s law",
    ],
    correct: "D",
    reason: "A higher boiling point means a lower vapour pressure than expected: negative deviation.",
  },
  {
    id: "quiz-ar-azeotrope-distillation",
    concept: "azeotrope-separation",
    year: 2026,
    question: [
      "Assertion (A) : It is not possible to separate the components of an azeotrope by fractional distillation.",
      "Reason (R) : Components of an azeotrope have the same composition in liquid and vapour phase and boil at a constant temperature.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "A",
    reason: "The vapour has the same composition as the liquid, so distillation cannot separate them.",
  },
  {
    id: "quiz-ar-azeotrope-easily-separated",
    concept: "azeotrope-separation",
    year: 2026,
    question: [
      "Assertion (A) : Components of azeotropes are easily separated by fractional distillation.",
      "Reason (R) : Components of an azeotrope have same composition in liquid and vapour phase.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "D",
    reason:
      "The same composition in both phases makes separation impossible by distillation. The Assertion is false.",
  },
  {
    id: "quiz-ar-azeotrope-minimum",
    concept: "azeotrope-separation",
    year: 2026,
    question: [
      "Assertion (A) : It is not possible to separate the components of an azeotrope by fractional distillation.",
      "Reason (R) : Minimum boiling azeotrope is formed by the solutions showing large positive deviation from Raoult’s law.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "B",
    reason:
      "Both are true. The real reason is that the liquid and the vapour have the same composition.",
  },

  // Colligative properties
  {
    id: "quiz-protein-molar-mass",
    concept: "macromolecule-molar-mass",
    year: 2026,
    question: [
      "Which of the following colligative properties can preferably determine the molar mass of proteins ?",
    ],
    options: [
      "Relative lowering of vapour pressure",
      "Osmotic pressure",
      "Elevation of boiling point",
      "Depression of freezing point",
    ],
    correct: "B",
    reason:
      "Osmotic pressure is measured at around room temperature and is large even for very dilute solutions.",
  },
  {
    id: "quiz-polymer-molar-mass",
    concept: "macromolecule-molar-mass",
    year: 2025,
    question: [
      "The colligative property preferred for the determination of molar mass of polymers is :",
    ],
    options: [
      "Depression in freezing point",
      "Osmotic pressure",
      "Relative lowering in vapour pressure",
      "Elevation in boiling point",
    ],
    correct: "B",
    reason: "Osmotic pressure is large enough to measure even for very dilute polymer solutions.",
  },
  {
    id: "quiz-highest-freezing-point",
    concept: "compare-freezing-points",
    year: 2025,
    question: ["Which of the following aqueous solutions will have the highest freezing point ?"],
    options: [
      "1·0 M KCl",
      t`1·0 M $\mathrm{Na_2SO_4}$`,
      "1·0 M Glucose",
      t`1·0 M $\mathrm{AlCl_3}$`,
    ],
    correct: "C",
    reason:
      "Glucose does not dissociate, so it has the fewest particles and the smallest depression.",
  },
  {
    id: "quiz-lowest-freezing-point-percent",
    concept: "compare-freezing-points",
    year: 2025,
    question: ["Which of the following solution in water will have the lowest freezing point ?"],
    options: ["1% KCl", "1% glucose", "1% urea", t`1% $\mathrm{CaCl_2}$`],
    correct: "D",
    reason: t`Compare $\dfrac{i}{M}$. For $\mathrm{CaCl_2}$ it is $\dfrac{3}{111} = 0.0270$, just above KCl at $\dfrac{2}{74.5} = 0.0268$.`,
  },
  {
    id: "quiz-highest-osmotic-pressure",
    concept: "compare-osmotic-pressures",
    year: 2026,
    question: ["Which of the following solutions will have the highest osmotic pressure ?"],
    options: ["0.1 M KCl", t`0.1 M $\mathrm{CaCl_2}$`, "0.1 M Glucose", "0.1 M Urea"],
    correct: "B",
    reason: t`$\pi = i\,CRT$. The concentrations are equal and $\mathrm{CaCl_2}$ has the highest $i$, which is 3.`,
  },
  {
    id: "quiz-highest-osmotic-pressure-percent",
    concept: "compare-osmotic-pressures",
    year: 2025,
    question: [
      "Which of the following aqueous solutions will have the highest osmotic pressure ?",
    ],
    options: ["1% KCl", "1% glucose", "1% urea", t`1% $\mathrm{CaCl_2}$`],
    correct: "D",
    reason: t`Compare $\dfrac{i}{M}$. For $\mathrm{CaCl_2}$ it is $\dfrac{3}{111} = 0.0270$, just above KCl at $\dfrac{2}{74.5} = 0.0268$.`,
  },
  {
    id: "quiz-kcl-freezing-point",
    concept: "boiling-freezing-calculation",
    year: 2025,
    question: [
      t`The freezing point of one molal KCl solution, assuming KCl to be completely dissociated in water, is : ($K_f$ for water = 1·86 K kg $\mathrm{mol^{-1}}$)`,
    ],
    options: ["– 3·72°C", "+ 3·72°C", "– 1·86°C", "+ 2·72°C"],
    correct: "A",
    reason: t`$i = 2$, so $\Delta T_f = 2 \times 1.86 \times 1 = 3.72$ K. The freezing point is –3.72 °C.`,
  },
  {
    id: "quiz-ar-ethylene-glycol",
    concept: "antifreeze",
    year: 2024,
    question: [
      "Assertion (A) : Addition of ethylene glycol to water lowers its freezing point.",
      "Reason (R) : Ethylene glycol is insoluble in water due to lack of its ability to form hydrogen bonds with water molecules.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "C",
    reason:
      "Ethylene glycol forms hydrogen bonds with water and dissolves in it. So the Reason is false.",
  },
  {
    id: "quiz-ar-glucose-boiling-point",
    concept: "boiling-point-reason",
    year: 2025,
    question: [
      "Assertion (A) : When glucose is added to water, an elevation in boiling point is observed.",
      "Reason (R) : The lowering of vapour pressure causes elevation in the boiling point.",
    ],
    options: ASSERTION_OPTIONS,
    correct: "A",
    reason:
      "Glucose lowers the vapour pressure, so more heating is needed to reach atmospheric pressure.",
  },

  // Van't Hoff factor
  {
    id: "quiz-monovalent-electrolyte",
    concept: "vant-hoff-value",
    year: 2026,
    question: [
      "For an electrolyte consisting of a monovalent cation and a monovalent anion undergoing dissociation in water, the van’t Hoff factor (i) is :",
    ],
    options: ["less than 1", "equal to 1", "greater than 1", "greater than 2"],
    correct: "C",
    reason: t`One formula unit gives two ions, so $i$ is more than 1 and at most 2.`,
  },
  {
    id: "quiz-kcl-k2so4-factors",
    concept: "vant-hoff-value",
    year: 2024,
    question: [
      t`Van’t Hoff factor values for KCl and $\mathrm{K_2SO_4}$ respectively are :`,
    ],
    options: ["1 and 2", "2 and 3", "2 and 2", "2 and 4"],
    correct: "B",
    reason: t`KCl gives 2 ions. $\mathrm{K_2SO_4}$ gives $\mathrm{2K^+ + SO_4^{2-}}$, which is 3 ions.`,
  },
  {
    id: "quiz-calcium-chloride-hydrate",
    concept: "vant-hoff-value",
    year: 2025,
    question: [
      t`A compound $\mathrm{CaCl_2 \cdot 6H_2O}$ undergoes complete dissociation in water. The Van’t Hoff factor (i) is :`,
    ],
    options: ["9", "6", "4", "3"],
    correct: "D",
    reason: t`It gives $\mathrm{Ca^{2+} + 2Cl^-}$, which is 3 ions. The water of crystallisation is not counted.`,
  },
];

export const solutionsQuizPool: QuizQuestion[] = [...arenaQuestions, ...chapterQuestions];
