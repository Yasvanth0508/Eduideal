import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Bars, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Pair, SpectrumLines, Levels, Atom, Scattering,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Atoms. */

export const ThomsonSModel = ({ on }: Props) => (
  <Versus on={on} a={["Thomson", "spread out"]} b={["Rutherford", "tiny nucleus"]} sign="≠" tag="where is the + charge" />
);
export const AlphaScatteringExperiment = ({ on }: Props) => (
  <Scattering on={on} tag="most go straight" />
);
export const RutherfordSModel = ({ on }: Props) => (
  <Atom on={on} core="+Ze" shells={1} tag="like a tiny solar system" />
);
export const ClosestApproach = ({ on }: Props) => (
  <Pair on={on} a="α" b="+Ze" tag="both are positive: repel" />
);
export const ElectronOrbits = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "K", size: 0.5, value: "+K" }, { label: "U", size: 1, value: "–2K" }, { label: "E", size: 0.5, value: "–K" }]} tag="sizes of the energies" />
);
export const BohrSPostulates = ({ on }: Props) => (
  <Atom on={on} core="+" shells={3} tag="only fixed orbits" />
);
export const SpeedAndEnergy = ({ on }: Props) => (
  <Levels on={on} levels={["n=1  –13.6", "n=2  –3.4", "n=3  –1.5", "n=4  –0.85"]} from={2} to={0} out="12.1 eV" tag="levels in eV" />
);
export const LineSpectra = ({ on }: Props) => (
  <SpectrumLines on={on} tag="same places, bright or dark" />
);
export const SpectralSeries = ({ on }: Props) => (
  <Levels on={on} levels={["n=1 Lyman", "n=2 Balmer", "n=3 Paschen", "n=4 Brackett", "n=5 Pfund"]} from={4} to={1} tag="Balmer lands on n = 2" />
);
export const LimitsOfBohrSModel = ({ on }: Props) => (
  <Versus on={on} a={["1 e⁻", "works"]} b={["2+ e⁻", "fails"]} sign="≠" tag="H, He⁺, Li²⁺ only" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 5C24 5 24 33 12 33 0 33 0 5 12 5Z",
);
