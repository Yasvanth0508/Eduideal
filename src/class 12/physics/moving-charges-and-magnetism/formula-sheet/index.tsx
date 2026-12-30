import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Moving Charges and Magnetism"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="B = magnetic field · μ₀ = 4π × 10⁻⁷ T m/A · N = turns, n = turns per metre · θ = angle with B · m = magnetic moment, pole strength or mass · G = galvanometer resistance · S = shunt · K = torsional constant"
      pdf={PDF_FILE}
      perPage={[6, 4, 4]}
      print={print}
    />
  );
}
