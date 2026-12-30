import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Alternating Current"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="ε₀, I₀ = peak values · ω = angular frequency · X = reactance · Z = impedance · φ = phase difference · Q = quality factor · P = primary, S = secondary · N = turns · η = efficiency"
      pdf={PDF_FILE}
      perPage={[6, 4, 6]}
      print={print}
    />
  );
}
