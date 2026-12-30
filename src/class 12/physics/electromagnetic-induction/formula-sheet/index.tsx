import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Electromagnetic Induction"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="φ = magnetic flux · ε = induced emf · N = turns · L = self inductance · M = mutual inductance · ω = angular velocity · l = length · A = area"
      pdf={PDF_FILE}
      perPage={[6, 4]}
      print={print}
    />
  );
}
