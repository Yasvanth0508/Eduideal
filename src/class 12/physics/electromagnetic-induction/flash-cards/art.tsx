import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Tree, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Pair, Coil, Arrows,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Electromagnetic Induction. */

export const MagneticFlux = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "0°", size: 1, value: "BA" }, { label: "60°", size: 0.5, value: "half" }, { label: "90°", size: 0.02, value: "0" }]} tag="angle with the area vector" />
);
export const FaradaySFirstLaw = ({ on }: Props) => (
  <Coil on={on} magnet tag="moving magnet, current" />
);
export const FaradaySSecondLaw = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "slow", size: 0.3 }, { label: "fast", size: 0.65 }, { label: "very fast", size: 1 }]} tag="emf for the same change" />
);
export const ThreeWaysToGetAnEMF = ({ on }: Props) => (
  <Tree on={on} root="φ = BA cos θ" items={["B", "A", "θ"]} tag="change any one" />
);
export const MotionalEMF = ({ on }: Props) => (
  <Arrows on={on} a="v" b="l" angle={90} tag="B is at 90° to both" />
);
export const LenzSLaw = ({ on }: Props) => (
  <Pair on={on} a="N" b="N" tag="coil pushes the magnet back" />
);
export const SelfInduction = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "rise" }]} x="t" y="I" tag="current grows slowly" />
);
export const InductanceOfASolenoid = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "N turns", size: 0.25, value: "L" }, { label: "2N turns", size: 1, value: "4L" }]} tag="L grows as N²" />
);
export const MutualInduction = ({ on }: Props) => (
  <Steps on={on} items={["coil 1: current changes", "coil 2: emf"]} over={["flux passes over"]} />
);
export const TwoCoaxialSolenoids = ({ on }: Props) => (
  <Coil on={on} core="inner coil inside" tag="they share the flux" />
);
export const RotatingRodAndCoil = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "sine" }]} middle x="t" y="ε" tag="alternating emf" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M5 5H19V11H15V15H19V21H15V25H19V34H5V25H9V21H5V15H9V11H5Z",
);
