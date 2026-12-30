import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Current Electricity"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="ρ = resistivity · σ = conductivity · Vd = drift velocity · τ = relaxation time · μ = mobility · E = emf · r = internal resistance · n cells in a row, m rows · α = temperature coefficient"
      pdf={PDF_FILE}
      perPage={[6, 4, 6]}
      print={print}
    />
  );
}
