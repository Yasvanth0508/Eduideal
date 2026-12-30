import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Magnetism and Matter"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="M = magnetic moment · m = pole strength · 2l = magnetic length · δ = angle of dip · R, H, V = total, horizontal, vertical field of the earth · in material formulas: H = magnetising intensity, I = magnetisation, χ = susceptibility"
      pdf={PDF_FILE}
      perPage={[6, 6]}
      print={print}
    />
  );
}
