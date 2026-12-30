import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Pair, FieldLines, Turning, Plates, Circuit, Domains,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Electrostatic Potential and Capacitance. */

export const ElectricPotential = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "inverse", label: "V" }, { shape: "square", label: "E" }]} x="r" y="V, E" tag="E falls faster than V" />
);
export const PotentialOfADipole = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "axis", size: 1, value: "kp/r²" }, { label: "60°", size: 0.5, value: "half" }, { label: "equator", size: 0.02, value: "0" }]} tag="cos θ decides" />
);
export const ManyCharges = ({ on }: Props) => (
  <Steps on={on} items={["V₁ + V₂ + V₃", "total V"]} over={["add with signs"]} />
);
export const FieldFromPotential = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "falling" }]} x="r" y="V" tag="slope gives the field" />
);
export const PotentialOfSpheres = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "hill" }]} x="r" y="V" tag="constant inside a conductor" />
);
export const EquipotentialSurfaces = ({ on }: Props) => (
  <FieldLines on={on} surface tag="field is at 90° to it" />
);
export const EnergyOfCharges = ({ on }: Props) => (
  <Pair on={on} a="+" b="–" pull tag="unlike: U is negative" />
);
export const EnergyOfADipole = ({ on }: Props) => (
  <Turning on={on} tag="lowest energy at 0°" />
);
export const Capacitance = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "line", label: "large C" }, { shape: "low", label: "small C" }]} x="V" y="Q" tag="slope is C" />
);
export const ParallelPlateCapacitor = ({ on }: Props) => (
  <Plates on={on} tag="uniform field inside" />
);
export const DielectricSlab = ({ on }: Props) => (
  <Plates on={on} slab="K" tag="C becomes K times" />
);
export const SeriesAndParallel = ({ on }: Props) => (
  <Circuit on={on} parallel parts={[{ kind: "C", label: "C₁" }, { kind: "C", label: "C₂" }]} tag="parallel: C adds up" />
);
export const EnergyOfACapacitor = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "parabola" }]} x="V" y="U" tag="double V, 4 times U" />
);
export const ConductorsAndSharing = ({ on }: Props) => (
  <Steps on={on} items={["V₁ and V₂", "one common V"]} over={["join with a wire"]} />
);
export const Dielectrics = ({ on }: Props) => (
  <Domains on={on} state="strong" tag="dipoles line up with E" />
);
export const SolvingProblems = ({ on }: Props) => (
  <Pair on={on} a="q₁" b="–q₂" pull tag="V = 0 at one point between" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M3 4H9V34H3ZM15 4H21V34H15Z",
);
