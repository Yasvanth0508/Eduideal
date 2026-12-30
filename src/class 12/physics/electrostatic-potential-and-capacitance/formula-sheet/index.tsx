import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Electrostatic Potential and Capacitance"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="k = 1/4πε₀ · V = potential · p = dipole moment · U = potential energy · C = capacitance · K = dielectric constant · t = thickness of the slab · χ = susceptibility · P = polarisation"
      pdf={PDF_FILE}
      perPage={[4, 4, 6]}
      print={print}
    />
  );
}
