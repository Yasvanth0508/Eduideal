import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Tree, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Optics, Surface, Prism, TwoLenses,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Ray Optics and Optical Instruments. */

export const LightRaysAndImages = ({ on }: Props) => (
  <Versus on={on} a={["real", "on a screen"]} b={["virtual", "not on a screen"]} sign="≠" tag="two kinds of images" />
);
export const ReflectionAndPlaneMirror = ({ on }: Props) => (
  <Versus on={on} a={["i", "comes in"]} b={["r", "goes out"]} sign="=" tag="same angle to the normal" />
);
export const SphericalMirrors = ({ on }: Props) => (
  <Optics on={on} kind="mirror" tag="concave mirror" />
);
export const MirrorFormula = ({ on }: Props) => (
  <Tree on={on} root="concave mirror" items={["beyond C: small", "at C: same", "at F: infinity", "inside F: virtual"]} tag="object place, image" />
);
export const UsesOfMirrors = ({ on }: Props) => (
  <Versus on={on} a={["concave", "large face"]} b={["convex", "wide view"]} sign="&" tag="each has its job" />
);
export const Refraction = ({ on }: Props) => (
  <Surface on={on} top="air" bottom="water" tag="bends to the normal" />
);
export const GlassSlab = ({ on }: Props) => (
  <Steps on={on} items={["air", "glass", "air"]} over={["to the normal", "away from it"]} />
);
export const RealAndApparentDepth = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "real", size: 1, value: "4 m" }, { label: "looks like", size: 0.75, value: "3 m" }]} tag="depth in water" />
);
export const TotalInternalReflection = ({ on }: Props) => (
  <Surface on={on} top="air" bottom="water" total tag="all light comes back" />
);
export const Lenses = ({ on }: Props) => (
  <Optics on={on} kind="convex" tag="convex lens: real image" />
);
export const LensMakerAndPower = ({ on }: Props) => (
  <Optics on={on} kind="concave" tag="concave lens: virtual image" />
);
export const PrismCard = ({ on }: Props) => (
  <Prism on={on} tag="violet bends the most" />
);
export const Dispersion = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "violet", size: 1, colour: "#8B5CF6" }, { label: "green", size: 0.78, colour: "#22C55E" }, { label: "red", size: 0.6, colour: "#EF4444" }]} tag="how much it bends" />
);
export const Microscopes = ({ on }: Props) => (
  <TwoLenses on={on} small="objective" large="eyepiece" tag="magnifies twice" />
);
export const Telescope = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "objective", size: 1, value: "long f" }, { label: "eyepiece", size: 0.2, value: "short f" }]} tag="long and short focal length" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M12 3Q22 19 12 35 2 19 12 3Z",
);
