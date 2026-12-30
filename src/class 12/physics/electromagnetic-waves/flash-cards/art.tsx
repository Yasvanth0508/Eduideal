import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Tree, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Plates, Arrows, EmWave, Spectrum,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Electromagnetic Waves. */

export const DisplacementCurrent = ({ on }: Props) => (
  <Plates on={on} tag="field grows, current flows" />
);
export const MaxwellSEquations = ({ on }: Props) => (
  <Steps on={on} items={["changing E", "changing B", "changing E"]} over={["Maxwell", "Faraday"]} />
);
export const ElectromagneticWave = ({ on }: Props) => (
  <EmWave on={on} tag="E, B and c at 90°" />
);
export const SpeedOfTheWave = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "vacuum", size: 1, value: "c" }, { label: "water", size: 0.75, value: "0.75 c" }, { label: "glass", size: 0.66, value: "0.67 c" }]} tag="slower in a medium" />
);
export const PropertiesOfEMWaves = ({ on }: Props) => (
  <Tree on={on} root="charge" items={["rest: E", "steady: E, B", "shaking: wave"]} tag="only a shaking charge" />
);
export const EnergyAndIntensity = ({ on }: Props) => (
  <Versus on={on} a={["u of E", "half"]} b={["u of B", "half"]} sign="=" tag="equal energy" />
);
export const MomentumOfLight = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "black", size: 0.5, value: "U/c" }, { label: "mirror", size: 1, value: "2U/c" }]} tag="momentum given" />
);
export const ElectromagneticSpectrum = ({ on }: Props) => (
  <Spectrum on={on} names={["radio", "micro", "IR", "visible", "UV", "X-ray", "gamma"]} tag="energy grows this way →" />
);
export const UsesLongWaves = ({ on }: Props) => (
  <Tree on={on} root="long waves" items={["radio", "micro", "infrared", "visible"]} tag="talk, cook, heat, see" />
);
export const UsesShortWaves = ({ on }: Props) => (
  <Tree on={on} root="short waves" items={["UV", "X-ray", "gamma"]} tag="clean, look inside, cure" />
);
export const MicrowaveOven = ({ on }: Props) => (
  <Steps on={on} items={["microwaves", "water turns", "food is hot"]} over={["2.45 GHz", "hits other molecules"]} />
);
export const PoyntingVector = ({ on }: Props) => (
  <Arrows on={on} a="E" b="B" angle={90} tag="S comes out at 90°" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M10 14A4 4 0 1 1 14 14L20 35H15L12 24 9 35H4Z",
);
