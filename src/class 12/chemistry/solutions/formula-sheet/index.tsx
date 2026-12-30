import React from "react";
import { LabDoodle, NotebookDoodle } from "@/components/formula-sheet/icons";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { solutionsSheet } from "./data";
import { PDF_FILE } from "./pdf";

export default function SolutionsFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Solutions"
      boxes={solutionsSheet}
      Left={NotebookDoodle}
      Right={LabDoodle}
      letters="A, 1 = solvent · B, 2 = solute (in colligative properties) · ° = pure liquid"
      pdf={PDF_FILE}
      print={print}
    />
  );
}
