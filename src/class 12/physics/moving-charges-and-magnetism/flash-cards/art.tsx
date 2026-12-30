import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Pair, Turning, WireField, Coil, Orbit, Arrows,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Moving Charges and Magnetism. */

export const OerstedSExperiment = ({ on }: Props) => (
  <WireField on={on} tag="needle turns near a wire" />
);
export const MagneticFieldB = ({ on }: Props) => (
  <WireField on={on} tag="fingers curl along B" />
);
export const BiotSavartLaw = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "square" }]} x="r" y="dB" tag="double r, one fourth" />
);
export const StraightWire = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "inverse" }]} x="r" y="B" tag="B falls as 1/r" />
);
export const CurrentLoop = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "peak" }]} x="axis" y="B" tag="largest at the centre" />
);
export const AmpReSCircuitalLaw = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "ball", label: "solid" }, { shape: "shell", label: "hollow" }]} x="r" y="B" tag="largest at the surface" />
);
export const SolenoidAndToroid = ({ on }: Props) => (
  <Coil on={on} tag="uniform field inside" />
);
export const ForceOnAMovingCharge = ({ on }: Props) => (
  <Arrows on={on} a="v" b="B" angle={62} tag="F is at 90° to both" />
);
export const PathInAMagneticField = ({ on }: Props) => (
  <Orbit on={on} tag="force points to the centre" />
);
export const ForceOnAWire = ({ on }: Props) => (
  <Arrows on={on} a="i" b="B" angle={90} tag="F comes out at 90°" />
);
export const TwoParallelWires = ({ on }: Props) => (
  <Pair on={on} a="i₁" b="i₂" pull tag="same direction: attract" />
);
export const TorqueOnACoil = ({ on }: Props) => (
  <Turning on={on} a="S" b="N" field="B" tag="torque turns the coil" />
);
export const Galvanometer = ({ on }: Props) => (
  <Versus on={on} a={["shunt", "ammeter"]} b={["series R", "voltmeter"]} sign="&" tag="from one galvanometer" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M4 4H10V20A2 2 0 0 0 14 20V4H20V22Q20 34 12 34 4 34 4 22Z",
);
