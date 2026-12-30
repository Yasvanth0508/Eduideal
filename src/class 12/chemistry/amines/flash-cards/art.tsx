import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import {
  Steps, Swap, Bars, Tubes, Ring, Tree, Versus,
  shapeToken,
} from "@/components/flash-cards/deck/scenes";

/* Drawings of the cards of Amines. */

export const Family = ({ on }: Props) => (
  <Tree on={on} root="NH₃" items={["RNH₂", "R₂NH", "R₃N"]} tag="1°, 2° and 3°" />
);
export const Names = ({ on }: Props) => (
  <Versus on={on} a={["-e", "ethane"]} b={["-amine", "ethanamine"]} sign="→" tag="change the ending" />
);
export const Reduce = ({ on }: Props) => (
  <Steps on={on} items={["C₆H₅NO₂", "C₆H₅NH₂"]} over={["Fe, HCl"]} />
);
export const Hofmann = ({ on }: Props) => (
  <Steps on={on} items={["CH₃CONH₂", "CH₃NH₂"]} over={["Br₂, NaOH: loses one C"]} />
);
export const Boil = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "3°", size: 0.35, value: "low" }, { label: "2°", size: 0.65 }, { label: "1°", size: 1, value: "high" }]} tag="boiling point" />
);
export const Salt = ({ on }: Props) => (
  <Steps on={on} items={["RNH₂", "RNH₃⁺", "RNH₂"]} over={["acid", "NaOH"]} />
);
export const Strength = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "NH₃", size: 0.25 }, { label: "3°", size: 0.45 }, { label: "1°", size: 0.7 }, { label: "2°", size: 1, value: "best" }]} tag="methylamines in water" />
);
export const Weak = ({ on }: Props) => (
  <Versus on={on} a={["NH₃", "free pair"]} b={["aniline", "shared pair"]} sign=">" tag="base strength" />
);
export const Acyl = ({ on }: Props) => (
  <Swap on={on} core="RNH" out="H" into="COR′" tag="an amide forms" />
);
export const Smell = ({ on }: Props) => (
  <Versus on={on} a={["1°", "foul smell"]} b={["2°, 3°", "no smell"]} sign="≠" tag="CHCl₃ + KOH + heat" />
);
export const Hinsberg = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "1°", before: "#EAF3FA", after: "#BFE3FF", word: "clear" }, { label: "2°", before: "#EAF3FA", after: "#EAF3FA", solid: "#FFFFFF", word: "solid" }]} tag="in alkali" />
);
export const RingBr = ({ on }: Props) => (
  <Ring on={on} top="NH₂" at={[1, 3, 5]} enter="Br" tag="white solid" />
);
export const Nitrate = ({ on }: Props) => (
  <Steps on={on} items={["aniline", "acetanilide", "p-nitroaniline"]} over={["protect", "nitrate, hydrolyse"]} />
);
export const Diazo = ({ on }: Props) => (
  <Swap on={on} core="Ar" out="N₂⁺" into="Cl" tag="N₂ gas escapes" />
);
export const Dye = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "phenol", before: "#EAF3FA", after: "#FB923C", word: "orange" }, { label: "aniline", before: "#EAF3FA", after: "#FDE047", word: "yellow" }]} tag="azo dyes" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 3 21 14 17 20 21 27V35H3V27L7 20 3 14Z",
);
