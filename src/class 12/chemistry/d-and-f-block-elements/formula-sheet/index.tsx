import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="d & f Block Elements"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="n = unpaired electrons (magnetism) or electrons moved (ΔG) · Ln = lanthanoid · X = halogen · [O] = nascent oxygen"
      pdf={PDF_FILE}
      perPage={[8, 8]}
      print={print}
    />
  );
}
