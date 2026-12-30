import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Circuit, Arrows,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Alternating Current. */

export const ACAndDC = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "sine" }]} middle x="t" y="ε" tag="50 cycles in 1 second" />
);
export const MeanValue = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "peak", size: 1, value: "I₀" }, { label: "mean", size: 0.637, value: "0.637 I₀" }]} tag="half a cycle" />
);
export const RMSValue = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "peak", size: 1, value: "I₀" }, { label: "rms", size: 0.707, value: "0.707 I₀" }, { label: "mean", size: 0.637, value: "0.637 I₀" }]} tag="peak, rms, mean" />
);
export const RLOrCAlone = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "sine", label: "voltage" }, { shape: "cosine", label: "I in C" }]} middle x="t" y="V, I" tag="C: current is ahead by 90°" />
);
export const Reactance = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "line", label: "X of L" }, { shape: "inverse", label: "X of C" }]} x="f" y="X" tag="they cross at resonance" />
);
export const LCRSeriesCircuit = ({ on }: Props) => (
  <Arrows on={on} a="R" b="X" sum="Z" angle={90} tag="impedance triangle" />
);
export const Resonance = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "sharp", label: "small R" }, { shape: "peak", label: "large R" }]} x="f" y="I" tag="peak at resonance" />
);
export const PowerInAC = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "R", size: 1, value: "cos φ = 1" }, { label: "L", size: 0.02, value: "0" }, { label: "C", size: 0.02, value: "0" }]} tag="power used" />
);
export const LCOscillations = ({ on }: Props) => (
  <Circuit on={on} source="none" parts={[{ kind: "L", label: "L" }, { kind: "C", label: "C" }]} tag="electric to magnetic and back" />
);
export const Transformer = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "primary", size: 0.35, value: "few turns" }, { label: "secondary", size: 1, value: "many turns" }]} tag="step up: more voltage" />
);
export const ACGenerator = ({ on }: Props) => (
  <Steps on={on} items={["turning coil", "flux changes", "AC output"]} over={["in a field", "slip rings"]} />
);
export const ChokeCoil = ({ on }: Props) => (
  <Versus on={on} a={["choke", "no heat"]} b={["resistor", "hot"]} sign="≠" tag="both reduce the current" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 3A9 9 0 0 1 21 12V26A9 9 0 0 1 3 26V12A9 9 0 0 1 12 3Z",
);
