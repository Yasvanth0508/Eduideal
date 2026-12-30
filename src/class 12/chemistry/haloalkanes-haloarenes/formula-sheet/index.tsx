import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Haloalkanes and Haloarenes"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="R = alkyl group · X = halogen · Nu⁻ = nucleophile · o, p = ortho and para products · Δ = heat"
      pdf={PDF_FILE}
      perPage={[8, 8]}
      print={print}
    />
  );
}
