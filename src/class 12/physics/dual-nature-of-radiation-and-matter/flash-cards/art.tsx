import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Tree, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Slits, Photo,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Dual Nature of Radiation and Matter. */

export const ElectronEmission = ({ on }: Props) => (
  <Tree on={on} root="energy from" items={["heat", "light", "field", "fast e⁻"]} tag="four ways out" />
);
export const WorkFunction = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "Cs", size: 0.38, value: "2.14" }, { label: "Na", size: 0.49, value: "2.75" }, { label: "Pt", size: 1, value: "5.65" }]} tag="work function in eV" />
);
export const HertzSDiscovery = ({ on }: Props) => (
  <Photo on={on} tag="light frees electrons" />
);
export const HallwachsAndLenard = ({ on }: Props) => (
  <Versus on={on} a={["before", "neutral"]} b={["after UV", "positive"]} sign="→" tag="zinc loses electrons" />
);
export const TheExperiment = ({ on }: Props) => (
  <Steps on={on} items={["light on C", "electrons fly to A", "meter shows I"]} over={["frees e⁻", "+ plate"]} />
);
export const LawsOfPhotoelectricEmission = ({ on }: Props) => (
  <Versus on={on} a={["intensity", "how many"]} b={["frequency", "how fast"]} sign="≠" tag="two different jobs" />
);
export const EinsteinSEquation = ({ on }: Props) => (
  <Tree on={on} root="photon hν" items={["φ₀: get out", "K: move"]} tag="energy is shared" />
);
export const CurrentAndVoltageGraph = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "stopping", label: "bright" }, { shape: "stoppingLow", label: "dim" }]} x="V" y="I" tag="same stopping potential" />
);
export const StoppingPotentialGraph = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "start", label: "metal B" }, { shape: "later", label: "metal A" }]} x="ν" y="V₀" tag="parallel lines, slope h/e" />
);
export const Photon = ({ on }: Props) => (
  <Photo on={on} tag="one photon, one electron" />
);
export const DeBroglieWaves = ({ on }: Props) => (
  <Slits on={on} tag="electrons act like waves" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M13 3 4 21H10L8 35 21 15H14L17 3Z",
);
