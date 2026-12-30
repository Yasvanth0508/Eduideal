import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Wave Optics"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="λ = wavelength · φ = phase difference · Δ = path difference · a, b = amplitudes · d = distance of the slits · D = distance of the screen · β = fringe width · in single slit: a = slit width · ω = width of slit or central band"
      pdf={PDF_FILE}
      perPage={[4, 4, 6]}
      print={print}
    />
  );
}
