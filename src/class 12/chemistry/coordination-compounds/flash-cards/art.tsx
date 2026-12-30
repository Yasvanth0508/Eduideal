import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import {
  Steps, Swap, Bars, Tubes, Tree, Versus, Splitting, Complex,
  shapeToken,
} from "@/components/flash-cards/deck/scenes";

/* Drawings of the cards of Coordination Compounds. */

export const SaltOrComplex = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "Mohr’s salt", before: "#D9F2FF", after: "#B9E8C8", word: "all ions" }, { label: "complex", before: "#D9F2FF", after: "#2F6BFF", word: "stays whole" }]} tag="in water" />
);
export const Sphere = ({ on }: Props) => (
  <Complex on={on} metal="Co" ligand="NH₃" shape="octahedral" tag="CN = 6" />
);
export const Denticity = ({ on }: Props) => (
  <Tree on={on} root="ligands" items={["1: NH₃", "2: en, ox", "6: EDTA"]} tag="number of bonds" />
);
export const TwoEnds = ({ on }: Props) => (
  <Versus on={on} a={["M–NO₂", "through N"]} b={["M–ONO", "through O"]} sign="or" tag="ambidentate" />
);
export const SilverTest = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "6 NH₃", size: 1, value: "3 AgCl" }, { label: "5 NH₃", size: 0.67, value: "2 AgCl" }, { label: "4 NH₃", size: 0.34, value: "1 AgCl" }]} tag="CoCl₃ + ammonia" />
);
export const CountElectrons = ({ on }: Props) => (
  <Steps on={on} items={["Fe²⁺: 26 − 2 = 24", "24 + 12 = 36"]} over={["6 ligands × 2 e⁻"]} />
);
export const NameOrder = ({ on }: Props) => (
  <Steps on={on} items={["ligands (A to Z)", "metal", "(oxidation state)"]} over={["then", "then"]} />
);
export const SwapInside = ({ on }: Props) => (
  <Swap on={on} core="Co" out="Br" into="SO₄" tag="ionisation isomers" />
);
export const CisTrans = ({ on }: Props) => (
  <Complex on={on} metal="Pt" ligand={["N", "N", "Cl", "Cl"]} shape="square" tag="cis: same side" />
);
export const FourShapes = ({ on }: Props) => (
  <Tree on={on} root="hybridisation" items={["sp³", "dsp²", "d²sp³", "sp³d²"]} tag="4, 4, 6 and 6 ligands" />
);
export const StrongWeak = ({ on }: Props) => (
  <Versus on={on} a={["CN⁻", "strong: pairs e⁻"]} b={["F⁻", "weak: no pairing"]} sign="vs" tag="inner or outer orbital" />
);
export const OctaSplit = ({ on }: Props) => (
  <Splitting on={on} low="t₂g" high="eg" electrons={[1, 1, 1, 0, 0]} tag="octahedral field" />
);
export const ComplexColour = ({ on }: Props) => (
  <Tubes on={on} tubes={[{ label: "with water", before: "#F4F8FB", after: "#9B5DE5", word: "violet" }, { label: "no ligands", before: "#9B5DE5", after: "#F4F8FB", word: "no colour" }]} tag="Ti³⁺: one d electron" />
);
export const Carbonyl = ({ on }: Props) => (
  <Complex on={on} metal="Ni" ligand="CO" shape="tetrahedral" tag="[Ni(CO)₄]" />
);
export const UsefulComplexes = ({ on }: Props) => (
  <Tree on={on} root="complexes" items={["Fe: blood", "Mg: leaves", "Co: B₁₂", "Pt: cancer"]} tag="metal in the centre" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 4 21 13V26L12 34 3 26V13Z",
);
