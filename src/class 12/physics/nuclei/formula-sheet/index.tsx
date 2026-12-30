import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Nuclei"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="Z = protons · N = neutrons · A = mass number · R₀ = 1.2 fm · u = atomic mass unit · mp, mn = mass of proton, neutron · M = mass of the nucleus · Q = energy released · Eb = binding energy"
      pdf={PDF_FILE}
      perPage={[6, 8]}
      print={print}
    />
  );
}
