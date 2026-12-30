import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import {
  Steps, Swap, Bars, Tubes, Ring, Tree, Versus, Attack,
  shapeToken,
} from "@/components/flash-cards/deck/scenes";

/* Drawings of the cards of Aldehydes, Ketones and Carboxylic Acids. */

export const Family = ({ on }: Props) => (
  <Tree on={on} root="C=O family" items={["–CHO", "–CO–", "–COOH"]} tag="aldehyde, ketone, acid" />
);
export const Endings = ({ on }: Props) => (
  <Versus on={on} a={["-al", "propanal"]} b={["-one", "propanone"]} sign="≠" tag="3 carbons each" />
);
export const Polar = ({ on }: Props) => (
  <Attack on={on} nu="Nu⁻" tag="C is hungry for electrons" />
);
export const Oxidise = ({ on }: Props) => (
  <Versus on={on} a={["1°", "→ aldehyde"]} b={["2°", "→ ketone"]} sign="&" tag="from alcohols" />
);
export const Rosenmund = ({ on }: Props) => (
  <Swap on={on} core="RCO" out="Cl" into="H" tag="H₂, Pd/BaSO₄" />
);
export const BoilBars = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "alkane", size: 0.35 }, { label: "ether", size: 0.45 }, { label: "carbonyl", size: 0.68 }, { label: "alcohol", size: 1, value: "highest" }]} tag="no H-bonds between them" />
);
export const Reactivity = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "HCHO", size: 1, value: "fast" }, { label: "RCHO", size: 0.65 }, { label: "RCOR", size: 0.3, value: "slow" }]} tag="less crowding, faster" />
);
export const Orange = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "with 2,4-DNP", before: "#FFF4D6", after: "#FFE0B0", solid: "#F97316", word: "orange" }]} tag="aldehyde or ketone" />
);
export const ToCH2 = ({ on }: Props) => (
  <Steps on={on} items={["R₂C=O", "R₂CH₂"]} over={["Clemmensen or W–K"]} />
);
export const SilverMirror = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "Tollens", before: "#EAF3FA", after: "#B8C4D0", word: "silver" }, { label: "Fehling", before: "#3B82F6", after: "#93C5FD", solid: "#B91C1C", word: "red" }]} tag="only aldehydes" />
);
export const Aldol = ({ on }: Props) => (
  <Steps on={on} items={["2 CH₃CHO", "aldol", "but-2-enal"]} over={["dilute NaOH", "heat, − H₂O"]} />
);
export const Cannizzaro = ({ on }: Props) => (
  <Tree on={on} root="2 HCHO + NaOH" items={["CH₃OH", "HCOONa"]} tag="one reduced, one oxidised" />
);
export const AcidNames = ({ on }: Props) => (
  <Versus on={on} a={["HCOOH", "methanoic"]} b={["CH₃COOH", "ethanoic"]} sign="&" tag="alkane – e + oic acid" />
);
export const DryIce = ({ on }: Props) => (
  <Steps on={on} items={["R–MgX", "R–COOMgX", "R–COOH"]} over={["CO₂ (dry ice)", "H₃O⁺"]} />
);
export const AcidBars = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "CH₃–", size: 0.3 }, { label: "H–", size: 0.45 }, { label: "ClCH₂–", size: 0.7 }, { label: "CF₃–", size: 1, value: "strong" }]} tag="acidity of X–COOH" />
);
export const MetaRing = ({ on }: Props) => (
  <Ring on={on} top="COOH" at={[2, 4]} tag="meta, and slow" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M8 5H16V12Q21 15 21 21V31Q21 35 17 35H7Q3 35 3 31V21Q3 15 8 12Z",
);
