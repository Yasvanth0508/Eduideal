import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Tree, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Graph, Arrows, Optics, Surface, Slits,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Wave Optics. */

export const Wavefront = ({ on }: Props) => (
  <Tree on={on} root="wavefront" items={["spherical", "cylindrical", "plane"]} tag="point, line, far away" />
);
export const RaysAndLenses = ({ on }: Props) => (
  <Optics on={on} kind="convex" tag="rays meet at the image" />
);
export const HuygensPrinciple = ({ on }: Props) => (
  <Slits on={on} single tag="each point sends wavelets" />
);
export const ReflectionByWaves = ({ on }: Props) => (
  <Tree on={on} root="plane wave on" items={["plane", "concave", "convex"]} tag="plane, meets, spreads" />
);
export const RefractionByWaves = ({ on }: Props) => (
  <Surface on={on} top="fast" bottom="slow" tag="wavefront turns" />
);
export const CoherentSources = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "cosine", label: "wave 1" }, { shape: "sine", label: "wave 2" }]} middle x="t" y="y" tag="gap stays the same" />
);
export const Superposition = ({ on }: Props) => (
  <Arrows on={on} a="a" b="b" sum="R" angle={60} tag="add like vectors" />
);
export const Interference = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "cosine", label: "wave 1" }, { shape: "opposite", label: "wave 2" }]} middle x="t" y="y" tag="opposite: they cancel" />
);
export const DoubleSlitExperiment = ({ on }: Props) => (
  <Slits on={on} tag="equal bright bands" />
);
export const FringeWidthAndContrast = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "fringes" }]} x="x" y="I" tag="all peaks are equal" />
);
export const Diffraction = ({ on }: Props) => (
  <Graph on={on} curves={[{ shape: "single" }]} x="θ" y="I" tag="bright centre, weak sides" />
);
export const CentralMaximum = ({ on }: Props) => (
  <Slits on={on} single tag="wide middle band" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 4C18 13 21 18 21 24A9 9 0 0 1 3 24C3 18 6 13 12 4Z",
);
