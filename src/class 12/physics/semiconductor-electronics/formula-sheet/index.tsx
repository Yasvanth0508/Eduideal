import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Semiconductor Electronics"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="σ = conductivity · Eg = energy gap · ne, nh = electrons, holes per m³ · VB = barrier voltage · d = width of the depletion region · Vm = peak voltage · f = frequency · η = efficiency · RL = load"
      pdf={PDF_FILE}
      perPage={[6, 6]}
      print={print}
    />
  );
}
