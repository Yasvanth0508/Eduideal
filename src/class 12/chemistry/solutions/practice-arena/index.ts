import type { BoardQuestion } from "@/features/practice-arena/board-types";
import { colligativeQuestions } from "./colligative-properties";

/** Topics without an entry are shown as "Coming soon". */
export const solutionsBoardQuestions: Record<string, BoardQuestion[]> = {
  "colligative-properties-osmotic-pressure-and-abnormal-molar-mass": colligativeQuestions,
};
