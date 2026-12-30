import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Electromagnetic Waves"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="E₀, B₀ = peak fields · c = speed of light · k = wave number · μ, ε = permeability, permittivity · r = relative · u = energy per volume · U = energy · S = Poynting vector · P = power"
      pdf={PDF_FILE}
      perPage={[6, 6]}
      print={print}
    />
  );
}
