import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Tree, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Pair, Circuit, Bridge,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Current Electricity. */

export const ElectricCurrent = ({ on }: Props) => (
  <Circuit on={on} parts={[{ kind: "lamp", label: "" }]} tag="charge flows round" />
);
export const OhmSLaw = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "line", label: "small R" }, { shape: "low", label: "large R" }]} x="V" y="I" tag="straight line" />
);
export const ResistanceAndResistivity = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "l", size: 0.25, value: "R" }, { label: "stretched to 2l", size: 1, value: "4R" }]} tag="longer and thinner" />
);
export const CurrentDensity = ({ on }: Props) => (
  <Versus on={on} a={["R", "stops"]} b={["G = 1/R", "lets pass"]} sign="↔" tag="opposites" />
);
export const ResistorsAndColourCode = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "red", size: 0.6, value: "2", colour: "#D61F2C" }, { label: "violet", size: 0.6, value: "7", colour: "#7C3AED" }, { label: "orange", size: 0.6, value: "000", colour: "#F97316" }]} tag="27 000 Ω" />
);
export const DriftVelocity = ({ on }: Props) => (
  <Pair on={on} a="e⁻" b="+" pull tag="electrons drift to +" />
);
export const Mobility = ({ on }: Props) => (
  <Tree on={on} root="carriers" items={["metal: e⁻", "solution: ions", "Si: e⁻, holes"]} tag="who carries the charge" />
);
export const TemperatureAndResistivity = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "line", label: "metal" }, { shape: "decay", label: "silicon" }]} x="T" y="ρ" tag="opposite behaviour" />
);
export const OhmicAndNonOhmic = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "line", label: "metal" }, { shape: "diode", label: "diode" }]} x="V" y="I" tag="a curve is non-ohmic" />
);
export const EMFAndInternalResistance = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "falling" }]} x="I" y="V" tag="more current, less V" />
);
export const SeriesAndParallel = ({ on }: Props) => (
  <Circuit on={on} parts={[{ kind: "R", label: "R₁" }, { kind: "R", label: "R₂" }]} tag="series: same current" />
);
export const KirchhoffSLaws = ({ on }: Props) => (
  <Steps on={on} items={["5 A in", "3 A + 2 A out"]} over={["junction"]} />
);
export const GroupsOfCells = ({ on }: Props) => (
  <Versus on={on} a={["series", "large R"]} b={["parallel", "small R"]} sign="&" tag="best use" />
);
export const HeatAndPower = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "parabola" }]} x="I" y="H" tag="H grows as I²" />
);
export const BulbsInSeriesAndParallel = ({ on }: Props) => (
  <Circuit on={on} parallel parts={[{ kind: "lamp", label: "100" }, { kind: "lamp", label: "40" }]} tag="parallel: 100 W wins" />
);
export const WheatstoneBridge = ({ on }: Props) => (
  <Bridge on={on} arms={["P", "Q", "R", "S"]} tag="P/Q = R/S" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M9 28Q3 22 3 14A9 9 0 0 1 21 14Q21 22 15 28V35H9Z",
);
