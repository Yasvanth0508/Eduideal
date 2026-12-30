import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Electric Charges and Fields"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="k = Coulomb's constant · ε₀ = permittivity of free space · K = dielectric constant · 2a = length of the dipole · λ, σ, ρ = charge per length, area, volume · θ = angle"
      pdf={PDF_FILE}
      perPage={[6, 6]}
      print={print}
    />
  );
}
