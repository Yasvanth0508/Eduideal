import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import {
  Steps, Swap, Bars, Tubes, Ring, Tree, Versus, Mirror,
  shapeToken,
} from "@/components/flash-cards/deck/scenes";

/* Drawings of the cards of Haloalkanes and Haloarenes. */

export const Kinds = ({ on }: Props) => (
  <Tree on={on} root="where is X" items={["alkyl", "allylic", "benzylic", "vinylic", "aryl"]} tag="sp³ first, then sp²" />
);
export const PolarBond = ({ on }: Props) => (
  <Versus on={on} a={["C–Cl", "sp³: 177 pm"]} b={["C–Cl", "sp²: 169 pm"]} sign=">" tag="shorter in haloarenes" />
);
export const OHout = ({ on }: Props) => (
  <Swap on={on} core="R" out="OH" into="Cl" tag="with SOCl₂" />
);
export const Addition = ({ on }: Props) => (
  <Steps on={on} items={["CH₃CH=CH₂", "CH₃CHBrCH₃"]} over={["HBr (Markovnikov)"]} />
);
export const Sandmeyer = ({ on }: Props) => (
  <Steps on={on} items={["C₆H₅NH₂", "C₆H₅N₂⁺Cl⁻", "C₆H₅Cl"]} over={["NaNO₂ + HCl, cold", "Cu₂Cl₂"]} />
);
export const BoilingBars = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "RF", size: 0.25 }, { label: "RCl", size: 0.5 }, { label: "RBr", size: 0.75 }, { label: "RI", size: 1, value: "highest" }]} tag="boiling point" />
);
export const Sn1Sn2 = ({ on }: Props) => (
  <Versus on={on} a={["SN2", "1 step"]} b={["SN1", "2 steps"]} sign="vs" tag="inversion or racemic" />
);
export const ChiralPair = ({ on }: Props) => (
  <Mirror on={on} groups={["Cl", "H", "Me", "Et"]} tag="2-chlorobutane" />
);
export const Eliminate = ({ on }: Props) => (
  <Steps on={on} items={["R–CH₂–CH₂–Br", "R–CH=CH₂"]} over={["alcoholic KOH, heat"]} />
);
export const Grignard = ({ on }: Props) => (
  <Steps on={on} items={["R–Br", "R–MgBr", "R–H"]} over={["Mg, dry ether", "water: destroys it"]} />
);
export const WhySlow = ({ on }: Props) => (
  <Tree on={on} root="C–Cl on a ring" items={["resonance", "sp² carbon", "no cation"]} tag="hard to replace" />
);
export const OrthoPara = ({ on }: Props) => (
  <Ring on={on} top="Cl" at={[1, 3, 5]} tag="ortho and para" />
);
export const DarkBottle = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "CHCl₃, dark", before: "#EAF6FF", after: "#EAF6FF", word: "safe" }, { label: "CHCl₃, light", before: "#EAF6FF", after: "#C9E265", word: "COCl₂" }]} tag="phosgene is toxic" />
);
export const OzoneCycle = ({ on }: Props) => (
  <Steps on={on} items={["Cl• + O₃", "ClO• + O₂", "Cl• again"]} over={["ozone is gone", "+ O"]} />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M8 4H16V12L21 30Q21 35 17 35H7Q3 35 3 30L8 12Z",
);
