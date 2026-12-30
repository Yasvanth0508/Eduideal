import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Alcohols, Phenols and Ethers"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="R = alkyl group · X = halogen · Ph = C₆H₅ · n = moles · o, p = ortho and para products · Δ = heat · 1°, 2°, 3° = primary, secondary, tertiary"
      pdf={PDF_FILE}
      perPage={[8, 8]}
      print={print}
    />
  );
}
