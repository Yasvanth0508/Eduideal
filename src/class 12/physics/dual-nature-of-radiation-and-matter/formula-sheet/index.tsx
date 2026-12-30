import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Dual Nature of Radiation and Matter"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="h = 6.63 × 10⁻³⁴ J s · ν = frequency, ν₀ = threshold frequency · φ₀ = work function · V₀ = stopping potential · K = kinetic energy · N = photons per second · λ = wavelength · p = momentum"
      pdf={PDF_FILE}
      perPage={[6, 4]}
      print={print}
    />
  );
}
