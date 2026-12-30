import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Bars, Tree, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Reaction, Bands, Junction,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Semiconductor Electronics. */

export const MetalsSemiconductorsInsulators = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "metal", size: 1, value: "high" }, { label: "semi", size: 0.45, value: "medium" }, { label: "insulator", size: 0.03, value: "low" }]} tag="conductivity" />
);
export const EnergyBands = ({ on }: Props) => (
  <Bands on={on} solids={[{ name: "", gap: 74, note: "energy gap", bands: ["conduction band", "valence band"] }]} tag="jump up to conduct" />
);
export const BandsOfTheThreeSolids = ({ on }: Props) => (
  <Bands on={on} solids={[{ name: "metal", gap: -10, note: "" }, { name: "semi", gap: 32, note: "small" }, { name: "insulator", gap: 78, note: "large" }]} tag="the gap decides" />
);
export const IntrinsicSemiconductor = ({ on }: Props) => (
  <Reaction on={on} left={["Si–Si"]} right={["e⁻", "h⁺"]} energy={false} tag="a broken bond gives a pair" />
);
export const Doping = ({ on }: Props) => (
  <Tree on={on} root="pure silicon" items={["+ P, As: n-type", "+ B, Al: p-type"]} tag="the added atom decides" />
);
export const NTypeAndPType = ({ on }: Props) => (
  <Versus on={on} a={["n", "electrons"]} b={["p", "holes"]} sign="&" tag="majority carriers" />
);
export const PNJunction = ({ on }: Props) => (
  <Junction on={on} bias="none" tag="white: depletion region" />
);
export const ForwardBias = ({ on }: Props) => (
  <Junction on={on} bias="forward" tag="narrow layer, large current" />
);
export const ReverseBias = ({ on }: Props) => (
  <Junction on={on} bias="reverse" tag="wide layer, tiny current" />
);
export const VICurveOfADiode = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "diode" }]} x="V" y="I" tag="steep after the knee" />
);
export const HalfWaveRectifier = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "half" }]} x="t" y="V" tag="gaps between the pulses" />
);
export const FullWaveRectifier = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "humps" }]} x="t" y="V" tag="no gaps, twice the output" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M5 5H19V33H5Z",
);
