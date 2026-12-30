import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Atoms"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="Z = atomic number · n = number of the orbit · r = radius · E = energy · K, U = kinetic, potential energy · θ = scattering angle · R = 1.097 × 10⁷ m⁻¹ · 1 Å = 10⁻¹⁰ m"
      pdf={PDF_FILE}
      perPage={[6, 4, 6]}
      print={print}
    />
  );
}
