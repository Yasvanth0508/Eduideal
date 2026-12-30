import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Coordination Compounds"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="M = metal · L = ligand · Z = atomic number · CN = coordination number · n = unpaired electrons · P = pairing energy · en = ethane-1,2-diamine"
      pdf={PDF_FILE}
      perPage={[8, 8]}
      print={print}
    />
  );
}
