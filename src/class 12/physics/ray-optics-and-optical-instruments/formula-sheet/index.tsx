import React from "react";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { icons, Left, Right } from "./art";
import { boxes } from "./data";
import { PDF_FILE } from "./pdf";

export default function ChapterFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Ray Optics and Optical Instruments"
      subject="physics"
      boxes={boxes}
      icons={icons}
      Left={Left}
      Right={Right}
      letters="u, v = object and image distance · f = focal length · μ = refractive index · D = 25 cm · m, M = magnification · A = angle of the prism · δ = deviation · ω = dispersive power · o, e = objective, eyepiece · signs: measure from the pole, along the light is +"
      pdf={PDF_FILE}
      perPage={[6, 6, 4]}
      print={print}
    />
  );
}
