import { TopicQuizQuestion } from "@/components/quiz";

export const VAPOUR_PRESSURE_QUIZ_QUESTIONS: TopicQuizQuestion[] = [
  {
    id: "vp-01",
    question: "According to Raoult's Law, for a solution of volatile liquids, the partial vapour pressure of each component in the solution is:",
    options: [
      "Inversely proportional to its mole fraction in solution",
      "Directly proportional to its mole fraction present in the solution",
      "Completely independent of the liquid phase composition",
      "Equal to atmospheric pressure divided by temperature",
    ],
    correctIndex: 1,
    explanation:
      "Raoult's Law states: for a solution of volatile liquids, the partial vapour pressure of each component in the solution is directly proportional to its mole fraction present in the solution (p_i = p_i^0 × x_i).",
    badge: "NCERT Class 12 • Eq 1.12",
  },
  {
    id: "vp-02",
    question: "For a binary solution of two volatile components 1 and 2, which equation represents the total vapour pressure P_total according to Dalton's and Raoult's laws?",
    options: [
      "P_total = p_1^0 + p_2^0",
      "P_total = x_1 · p_1^0 + x_2 · p_2^0",
      "P_total = (x_1 / p_1^0) + (x_2 / p_2^0)",
      "P_total = x_1 · x_2 · (p_1^0 + p_2^0)",
    ],
    correctIndex: 1,
    explanation:
      "According to Dalton's law of partial pressures, P_total = p_1 + p_2. Substituting Raoult's law gives P_total = x_1 · p_1^0 + x_2 · p_2^0 = p_1^0 + (p_2^0 - p_1^0) · x_2 (NCERT Equation 1.16).",
    badge: "NCERT Class 12 • Eq 1.16",
  },
  {
    id: "vp-03",
    question: "What happens to the vapour pressure of a liquid when a non-volatile solute (like glucose or urea) is dissolved in it?",
    options: [
      "The vapour pressure increases linearly",
      "The vapour pressure decreases because non-volatile solute particles occupy surface area and block solvent evaporation",
      "The vapour pressure remains unchanged because solute particles do not interact",
      "The vapour pressure immediately drops to zero",
    ],
    correctIndex: 1,
    explanation:
      "In a pure liquid, the entire surface is occupied by solvent molecules. When a non-volatile solute is added, solute particles occupy a fraction of the surface, reducing the escaping surface area for solvent molecules and lowering the vapour pressure.",
    badge: "NCERT Class 12 • Section 1.4.3",
  },
  {
    id: "vp-04",
    question: "Raoult's Law for a solution containing a non-volatile solute (component 2) in volatile solvent (component 1) is mathematically written as:",
    options: [
      "p_1 = x_1 × p_1^0",
      "p_1 = x_2 × p_1^0",
      "p_1 = p_1^0 / x_1",
      "p_1 = x_1 / (1 - x_2)",
    ],
    correctIndex: 0,
    explanation:
      "Since the solute is non-volatile (p_2 = 0), only the solvent contributes to vapour pressure. Therefore, according to Raoult's general form: p_1 = x_1 × p_1^0 (NCERT Equation 1.20).",
    badge: "NCERT Class 12 • Eq 1.20",
  },
  {
    id: "vp-05",
    question: "In an ideal binary solution of liquid A and liquid B, if liquid A has higher pure vapour pressure than B (p_A^0 > p_B^0), the vapour phase in equilibrium with the solution is:",
    options: [
      "Richer in the less volatile component B",
      "Richer in the more volatile component A (y_A > x_A)",
      "Equimolar in both components regardless of pure pressures",
      "Devoid of any component A",
    ],
    correctIndex: 1,
    explanation:
      "Because component A has a higher pure vapour pressure, it evaporates more readily than B. Consequently, the vapour phase is always richer in the more volatile component A (Konovalov's rule: y_A > x_A).",
    badge: "NCERT Class 12 • Section 1.4.2",
  },
  {
    id: "vp-06",
    question: "Which formula correctly gives the mole fraction of component 1 in the vapour phase (y_1)?",
    options: [
      "y_1 = p_1 / P_total",
      "y_1 = x_1 × P_total",
      "y_1 = P_total / p_1^0",
      "y_1 = p_1 × p_2",
    ],
    correctIndex: 0,
    explanation:
      "By Dalton's law of partial pressures applied to the vapour phase: p_1 = y_1 × P_total. Rearranging yields y_1 = p_1 / P_total (NCERT Equation 1.18).",
    badge: "NCERT Class 12 • Eq 1.18",
  },
  {
    id: "vp-07",
    question: "Lowering of vapour pressure produced by dissolving 1.0 mol of sucrose in 1 kg of water compared to dissolving 1.0 mol of urea in 1 kg of water is:",
    options: [
      "Higher for sucrose because sucrose molecules are larger",
      "Higher for urea because urea has a smaller molar mass",
      "Nearly identical because vapour pressure lowering depends only on the number of solute particles, not their chemical identity",
      "Zero for both substances",
    ],
    correctIndex: 2,
    explanation:
      "Vapour pressure lowering is a colligative property: it depends solely on the concentration (number of moles) of solute particles present in the solution, irrespective of whether they are sucrose, glucose, or urea.",
    badge: "NCERT Class 12 • Colligative Property",
  },
  {
    id: "vp-08",
    question: "Henry's Law can be considered as a special case of Raoult's Law in which:",
    options: [
      "The proportionality constant KH becomes equal to p_1^0 of the volatile solvent",
      "The total pressure approaches infinity",
      "Mole fraction x equals 1",
      "The liquid solvent ceases to evaporate",
    ],
    correctIndex: 0,
    explanation:
      "In Raoult's law: p_i = x_i · p_i^0. In Henry's law: p_i = x_i · KH. If the gas solute is volatile, Henry's law is identical in form to Raoult's law, with the pure vapour pressure p_i^0 replaced by Henry's constant KH.",
    badge: "NCERT Class 12 • Section 1.4.2",
  },
];
