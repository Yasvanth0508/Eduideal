import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Biomolecules"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="m = mass · p = glucose by mass (%) · R = specific rotation (°), or side group in amino acids · A = amylose (%) · B = amylopectin (%) · n = moles, or residues · b = peptide bonds · a, g = A–T and G–C pairs"
      pdf={PDF_FILE}
      perPage={[8, 8]}
      print={print}
    />
  );
}
