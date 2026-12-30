import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Aldehydes, Ketones and Carboxylic Acids"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="R = alkyl or aryl group · X = halogen · m = meta product · Δ = heat · [O] = oxidising agent · ; = then, in the next step"
      pdf={PDF_FILE}
      perPage={[8, 8]}
      print={print}
    />
  );
}
