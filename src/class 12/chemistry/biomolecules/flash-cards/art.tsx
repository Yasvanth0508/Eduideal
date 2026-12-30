import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import {
  Steps, Bars, Tree, Versus, Chain, Mirror, LockAndKey, Helix,
  shapeToken,
} from "@/components/flash-cards/deck/scenes";

/* Drawings of the cards of Biomolecules. */

export const Sugars = ({ on }: Props) => (
  <Tree on={on} root="sugars" items={["mono: 1", "di: 2", "poly: many"]} tag="units after hydrolysis" />
);
export const Proof = ({ on }: Props) => (
  <Steps on={on} items={["glucose", "gluconic acid", "saccharic acid"]} over={["Br₂ water", "HNO₃"]} />
);
export const RingForm = ({ on }: Props) => (
  <Steps on={on} items={["α ring", "open chain", "β ring"]} over={["opens", "closes"]} />
);
export const Two = ({ on }: Props) => (
  <Versus on={on} a={["sucrose", "non-reducing"]} b={["maltose", "reducing"]} sign="≠" tag="free C-1 reduces" />
);
export const Starch = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "amylose", size: 0.25, value: "15–20%" }, { label: "amylopectin", size: 1, value: "80–85%" }]} tag="parts of starch" />
);
export const Hands = ({ on }: Props) => (
  <Mirror on={on} groups={["COOH", "NH₂", "R", "H"]} tag="L and D forms" />
);
export const Zwitter = ({ on }: Props) => (
  <Versus on={on} a={["NH₃⁺", "took H⁺"]} b={["COO⁻", "gave H⁺"]} sign="&" tag="total charge is zero" />
);
export const Peptide = ({ on }: Props) => (
  <Chain on={on} beads={["Gly", "Ala", "Ser", "Val"]} tag="4 units, 3 peptide bonds" />
);
export const Levels = ({ on }: Props) => (
  <Steps on={on} items={["1°: sequence", "2°: helix", "3°: folded"]} over={["H-bonds", "folding"]} />
);
export const Enzyme = ({ on }: Props) => (
  <LockAndKey on={on} tag="one lock, one key" />
);
export const Fat = ({ on }: Props) => (
  <Tree on={on} root="fat-soluble" items={["A", "D", "E", "K"]} tag="stored in the liver" />
);
export const WaterVit = ({ on }: Props) => (
  <Tree on={on} root="water-soluble" items={["B group", "C"]} tag="excess leaves in urine" />
);
export const Nucleotide = ({ on }: Props) => (
  <Tree on={on} root="nucleotide" items={["sugar", "base", "phosphate"]} tag="one unit of DNA or RNA" />
);
export const Dna = ({ on }: Props) => (
  <Helix on={on} tag="A with T, G with C" />
);
export const Hormone = ({ on }: Props) => (
  <Tree on={on} root="hormones" items={["steroid", "peptide", "amine"]} tag="three kinds" />
);
export const Egg = ({ on }: Props) => (
  <Steps on={on} items={["egg white", "unfolded protein", "solid white"]} over={["heat", "sets, holds water"]} />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M8 3H16V10Q21 13 21 19 21 25 16 28V35H8V28Q3 25 3 19 3 13 8 10Z",
);
