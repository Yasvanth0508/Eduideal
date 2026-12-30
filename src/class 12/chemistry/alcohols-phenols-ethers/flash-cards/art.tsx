import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import {
  Steps, Swap, Bars, Tubes, Ring, Tree, Versus,
  shapeToken,
} from "@/components/flash-cards/deck/scenes";

/* Drawings of the cards of Alcohols, Phenols and Ethers. */

export const ThreeFamilies = ({ on }: Props) => (
  <Tree on={on} root="–O– family" items={["R–OH", "Ph–OH", "R–O–R"]} tag="alcohol, phenol, ether" />
);
export const NameEnds = ({ on }: Props) => (
  <Steps on={on} items={["CH₃CH₂OH", "ethan + ol"]} over={["drop -e, add -ol"]} />
);
export const HydrationWays = ({ on }: Props) => (
  <Versus on={on} a={["H₂O, H⁺", "propan-2-ol"]} b={["B₂H₆", "propan-1-ol"]} sign="or" tag="from propene" />
);
export const GrignardLadder = ({ on }: Props) => (
  <Steps on={on} items={["HCHO → 1°", "RCHO → 2°", "RCOR → 3°"]} over={["with RMgX", "with RMgX"]} />
);
export const Cumene = ({ on }: Props) => (
  <Steps on={on} items={["cumene", "hydroperoxide", "phenol + acetone"]} over={["O₂ from air", "H⁺ and water"]} />
);
export const BoilingAlcohol = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "propane", size: 0.6, value: "231 K" }, { label: "ether", size: 0.66, value: "248 K" }, { label: "ethanol", size: 1, value: "351 K" }]} tag="hydrogen bonds win" />
);
export const AcidScale = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "phenol", size: 0.55, value: "10" }, { label: "water", size: 0.92, value: "15.7" }, { label: "ethanol", size: 1, value: "15.9" }]} tag="low pKa = strong acid" />
);
export const Ester = ({ on }: Props) => (
  <Steps on={on} items={["acid + alcohol", "ester + water"]} over={["H⁺, both ways"]} />
);
export const Lucas = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "1°", before: "#E3F4FF", after: "#E3F4FF", word: "clear" }, { label: "2°", before: "#E3F4FF", after: "#D6DCE6", word: "5 min" }, { label: "3°", before: "#E3F4FF", after: "#B8C1CF", solid: "#FFFFFF", word: "at once" }]} tag="Lucas test: HCl + ZnCl₂" />
);
export const Oxidise = ({ on }: Props) => (
  <Steps on={on} items={["R–CH₂OH", "R–CHO", "R–COOH"]} over={["PCC", "K₂Cr₂O₇, H⁺"]} />
);
export const PhenolRing = ({ on }: Props) => (
  <Ring on={on} top="OH" at={[1, 3, 5]} enter="Br" tag="white solid with Br₂ water" />
);
export const KolbeReimer = ({ on }: Props) => (
  <Versus on={on} a={["CO₂", "Kolbe: acid"]} b={["CHCl₃", "R–T: aldehyde"]} sign="or" tag="joins at ortho" />
);
export const Ferment = ({ on }: Props) => (
  <Steps on={on} items={["sugar", "glucose + fructose", "ethanol + CO₂"]} over={["invertase", "zymase"]} />
);
export const TwoTemperatures = ({ on }: Props) => (
  <Versus on={on} a={["413 K", "ether"]} b={["443 K", "ethene"]} sign="or" tag="ethanol + H₂SO₄" />
);
export const CutEther = ({ on }: Props) => (
  <Swap on={on} core="CH₃" out="OEt" into="I" tag="HI takes the small group" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M9 3H15V13Q20 16 20 22V32Q20 35 17 35H7Q4 35 4 32V22Q4 16 9 13Z",
);
