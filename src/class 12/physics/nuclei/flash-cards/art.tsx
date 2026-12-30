import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Tree, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Reaction,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Nuclei. */

export const InsideTheNucleus = ({ on }: Props) => (
  <Reaction on={on} left={["p", "n"]} right={["A"]} energy={false} tag="A = protons + neutrons" />
);
export const IsotopesIsobarsIsotones = ({ on }: Props) => (
  <Tree on={on} root="same" items={["Z: isotopes", "A: isobars", "N: isotones"]} tag="which number is equal" />
);
export const MassAndSize = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "A = 27", size: 0.5, value: "3.6 fm" }, { label: "A = 216", size: 1, value: "7.2 fm" }]} tag="8 times A, double radius" />
);
export const NuclearDensity = ({ on }: Props) => (
  <Versus on={on} a={["small A", "2.3 × 10¹⁷"]} b={["large A", "2.3 × 10¹⁷"]} sign="=" tag="kg in one cubic metre" />
);
export const StabilityAndDecay = ({ on }: Props) => (
  <Tree on={on} root="decay" items={["α: He", "β: electron", "γ: photon"]} tag="what comes out" />
);
export const BindingEnergy = ({ on }: Props) => (
  <Reaction on={on} left={["p", "n"]} right={["²H"]} tag="2.2 MeV comes out" />
);
export const BindingEnergyCurve = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "binding" }]} x="A" y="E" tag="peak near iron, A = 56" />
);
export const MassDefectAndNuclearForce = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "well" }]} x="r" y="U" tag="lowest at 0.8 fm" />
);
export const FissionAndFusion = ({ on }: Props) => (
  <Reaction on={on} left={["U"]} right={["Ba", "Kr", "3 n"]} tag="fission: about 200 MeV" />
);
export const ChainReactionAndReactor = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "start", size: 0.1, value: "1" }, { label: "then", size: 0.28, value: "2" }, { label: "then ", size: 0.52, value: "4" }, { label: "then  ", size: 1, value: "8" }]} tag="uncontrolled growth" />
);
export const UsesOfAReactor = ({ on }: Props) => (
  <Steps on={on} items={["fission heat", "steam", "electricity"]} over={["heats water", "turns a turbine"]} />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 5C24 5 24 33 12 33 0 33 0 5 12 5Z",
);
