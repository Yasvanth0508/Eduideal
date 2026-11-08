export type ConcentrationUnitKey =
  | "mass-percent"
  | "volume-percent"
  | "mass-by-volume"
  | "ppm"
  | "mole-fraction"
  | "molarity"
  | "molality";

export interface ConcentrationFormulaInfo {
  key: ConcentrationUnitKey;
  name: string;
  symbol: string;
  definition: string;
  formulaLatex: string;
  unit: string;
  temperatureDependent: boolean;
  variables: {
    symbol: string;
    description: string;
    unit: string;
  }[];
  textbookExample: {
    title: string;
    context: string;
    given: string;
    calculation: string;
    answer: string;
    presetInputs: Record<string, number | string>;
  };
}

export interface LabExperiment {
  id: string;
  title: string;
  subtitle: string;
  concentrationTarget: string;
  objective: string;
  apparatus: string[];
  reagents: { name: string; formula: string; amount: string }[];
  steps: {
    instruction: string;
    apparatusHighlight: string;
    actionLabel: string;
  }[];
  verificationFormula: string;
  expectedResult: number;
  resultUnit: string;
  pedagogicalTakeaway: string;
}

export interface SelectionChallengeProblem {
  id: string;
  scenario: string;
  givenData: { label: string; value: string }[];
  targetPrompt: string;
  options: {
    id: string;
    unitName: string;
    formulaLatex: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  solutionSteps: string[];
  finalAnswer: string;
  hint: string;
}

export interface NumericalPracticeQuestion {
  id: string;
  unitKey: ConcentrationUnitKey;
  difficulty: "easy" | "medium" | "advanced";
  question: string;
  given: string;
  formulaHint: string;
  expectedAnswer: number;
  tolerance: number; // e.g. 0.05
  unit: string;
  stepByStepSolution: string[];
}

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
