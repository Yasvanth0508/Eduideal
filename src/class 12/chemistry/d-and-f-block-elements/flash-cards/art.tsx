import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import {
  Steps, Bars, Tubes, Tree, Versus,
  shapeToken,
} from "@/components/flash-cards/deck/scenes";

/* Drawings of the cards of the d and f block. */

export const Families = ({ on }: Props) => (
  <Tree on={on} root="d and f block" items={["3d", "4d", "5d", "4f", "5f"]} tag="Zn, Cd, Hg: d¹⁰" />
);
export const MeltingBars = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "Ti", size: 0.75 }, { label: "Cr", size: 1, value: "peak" }, { label: "Mn", size: 0.55, value: "dip" }, { label: "Cu", size: 0.6 }, { label: "Zn", size: 0.3 }]} tag="more unpaired e⁻, harder" />
);
export const ShrinkingAtoms = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "Sc", size: 1, value: "big" }, { label: "Cr", size: 0.7 }, { label: "Fe", size: 0.62 }, { label: "Ni", size: 0.62 }, { label: "Zn", size: 0.74 }]} tag="falls, flat, then rises" />
);
export const ManyStates = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "Sc", size: 0.4, value: "+3" }, { label: "Cr", size: 0.82, value: "+6" }, { label: "Mn", size: 1, value: "+7" }, { label: "Cu", size: 0.32, value: "+2" }, { label: "Zn", size: 0.32, value: "+2" }]} tag="highest state" />
);
export const LoseElectron = ({ on }: Props) => (
  <Steps on={on} items={["Cr: 3d⁵ 4s¹", "Cr⁺: 3d⁵"]} over={["1 electron out: easy"]} />
);
export const CopperIsLazy = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "Zn + acid", before: "#D9F2FF", after: "#BDE7FF", solid: "#FFFFFF", word: "H₂ ↑" }, { label: "Cu + acid", before: "#D9F2FF", after: "#D9F2FF", word: "nothing" }]} tag="E° of Cu is +0.34 V" />
);
export const HalfFilled = ({ on }: Props) => (
  <Versus on={on} a={["Mn³⁺", "3d⁴, unstable"]} b={["Mn²⁺", "3d⁵, stable"]} sign="→" tag="half-filled wins" />
);
export const SpinMagnet = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "0", size: 0.05, value: "0" }, { label: "1", size: 0.3, value: "1.73" }, { label: "3", size: 0.65, value: "3.87" }, { label: "5", size: 1, value: "5.92" }]} tag="unpaired e⁻ → μ (BM)" />
);
export const ColourfulIons = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "Sc³⁺", before: "#F4F8FB", after: "#F4F8FB", word: "d⁰" }, { label: "Ti³⁺", before: "#F4F8FB", after: "#9B5DE5", word: "d¹" }, { label: "Cu²⁺", before: "#F4F8FB", after: "#38A3F1", word: "d⁹" }, { label: "Zn²⁺", before: "#F4F8FB", after: "#F4F8FB", word: "d¹⁰" }]} tag="d–d jumps give colour" />
);
export const CatalystSteps = ({ on }: Props) => (
  <Steps on={on} items={["SO₂ + V₂O₅", "SO₃ + V₂O₄", "V₂O₅ again"]} over={["gives oxygen", "takes O₂ back"]} />
);
export const TrappedAtoms = ({ on }: Props) => (
  <Tree on={on} root="metal + small atom" items={["harder", "high M.P.", "conducts"]} tag="TiH₁.₇, Fe₃H" />
);
export const OxideScale = ({ on }: Props) => (
  <Steps on={on} items={["MnO: basic", "MnO₂: amphoteric", "Mn₂O₇: acidic"]} over={["state goes up", "state goes up"]} />
);
export const PurpleSteps = ({ on }: Props) => (
  <Steps on={on} items={["MnO₂ (black)", "K₂MnO₄ (green)", "KMnO₄ (purple)"]} over={["KOH + O₂, heat", "electrolysis or Cl₂"]} />
);
export const OrangeSteps = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "in alkali", before: "#FFD23F", after: "#FFD23F", word: "CrO₄²⁻" }, { label: "in acid", before: "#FFD23F", after: "#F97316", word: "Cr₂O₇²⁻" }]} tag="yellow ⇌ orange" />
);
export const Contraction = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "Ce", size: 1 }, { label: "Nd", size: 0.86 }, { label: "Gd", size: 0.74 }, { label: "Er", size: 0.62 }, { label: "Lu", size: 0.52 }]} tag="4f shields poorly" />
);
export const TwoFamilies = ({ on }: Props) => (
  <Versus on={on} a={["4f", "+3, stable"]} b={["5f", "+3 to +7"]} sign="≠" tag="lanthanoid, actinoid" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 4 20 14 17 32H7L4 14Z",
);
