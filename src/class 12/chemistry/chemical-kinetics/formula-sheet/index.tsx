import React from "react";
import {
  EnergyHillDoodle,
  StopwatchDoodle,
} from "@/components/formula-sheet/icons";
import { FormulaSheet } from "@/components/formula-sheet/sheet";
import { kineticsSheet } from "./data";
import { PDF_FILE } from "./pdf";

export default function KineticsFormulaSheet({ print }: { print?: boolean }) {
  return (
    <FormulaSheet
      title="Chemical Kinetics"
      boxes={kineticsSheet}
      Left={StopwatchDoodle}
      Right={EnergyHillDoodle}
      letters="k = rate constant (K in the lesson) · [R]₀, a = start · [R], a − x = left at time t · T in kelvin · 2.303 = ln 10"
      pdf={PDF_FILE}
      perPage={[10, 8]}
      print={print}
    />
  );
}
