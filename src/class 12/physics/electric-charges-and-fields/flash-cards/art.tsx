import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Bars, Tree, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Pair, FieldLines, Turning, Arrows,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Electric Charges and Fields. */

export const ElectricCharge = ({ on }: Props) => (
  <Tree on={on} root="rub" items={["loses e⁻: +", "gains e⁻: –"]} tag="equal and opposite" />
);
export const LikeAndUnlikeCharges = ({ on }: Props) => (
  <Pair on={on} a="+" b="+" tag="like charges repel" />
);
export const ThreeWaysToCharge = ({ on }: Props) => (
  <Tree on={on} root="charging" items={["friction", "conduction", "induction"]} tag="rub, touch, bring near" />
);
export const PropertiesOfCharge = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "1e", size: 0.25 }, { label: "2e", size: 0.5 }, { label: "3e", size: 0.75 }, { label: "4e", size: 1 }]} tag="only whole steps" />
);
export const CoulombSLaw = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "square" }]} x="r" y="F" tag="double r, F becomes 1/4" />
);
export const ForceInAMedium = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "vacuum", size: 1, value: "F" }, { label: "water", size: 0.06, value: "F/80" }]} tag="K of water is 80" />
);
export const ElectricAndGravityForce = ({ on }: Props) => (
  <Versus on={on} a={["Fₑ", "strong"]} b={["Fg", "weak"]} sign="≫" tag="electron and proton" />
);
export const SuperpositionOfForces = ({ on }: Props) => (
  <Arrows on={on} a="F₁" b="F₂" sum="F" angle={70} tag="add them as vectors" />
);
export const ElectricField = ({ on }: Props) => (
  <FieldLines on={on} tag="+ charge: field goes out" />
);
export const ChargeDensity = ({ on }: Props) => (
  <Tree on={on} root="charge density" items={["λ line", "σ surface", "ρ volume"]} tag="C/m, C/m², C/m³" />
);
export const ElectricFieldLines = ({ on }: Props) => (
  <FieldLines on={on} name="–" inwards tag="– charge: lines come in" />
);
export const ElectricDipole = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "axis", size: 1, value: "2kp/r³" }, { label: "equator", size: 0.5, value: "kp/r³" }]} tag="same distance, far away" />
);
export const DipoleInAField = ({ on }: Props) => (
  <Turning on={on} tag="torque turns it into line" />
);
export const ElectricFluxAndGaussSLaw = ({ on }: Props) => (
  <FieldLines on={on} surface tag="lines out = q inside / ε₀" />
);
export const UsingGaussSLaw = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "shell" }]} x="r" y="E" tag="shell: zero inside" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M13 3 4 21H10L8 35 21 15H14L17 3Z",
);
