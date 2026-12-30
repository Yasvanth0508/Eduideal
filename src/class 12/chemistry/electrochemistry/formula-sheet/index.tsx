import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Electrochemistry"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="κ in S/cm · C in mol/L · Q = charge (Faraday) or reaction quotient (Nernst) · R = 8.314 · F = 96500 C/mol · T in kelvin"
      pdf={PDF_FILE}
      perPage={[8, 8]}
      print={print}
    />
  );
}
