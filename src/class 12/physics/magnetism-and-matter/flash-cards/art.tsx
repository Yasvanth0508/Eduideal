import React from "react";
import { type Props } from "@/components/flash-cards/deck/kit";
import { Steps, Bars, Versus, shapeToken } from "@/components/flash-cards/deck/scenes";
import {
  Pair, Turning, Coil, Arrows, Domains, Hysteresis,
} from "@/components/flash-cards/deck/physics-scenes";

/* Drawings of the cards of Magnetism and Matter. */

export const BarMagnet = ({ on }: Props) => (
  <Steps on={on} items={["one magnet", "two magnets"]} over={["cut it"]} />
);
export const MagneticDipoleMoment = ({ on }: Props) => (
  <Pair on={on} a="N" b="S" pull tag="unlike poles attract" />
);
export const MagneticFieldLines = ({ on }: Props) => (
  <Steps on={on} items={["N pole", "S pole", "N pole"]} over={["outside", "inside"]} />
);
export const FieldOfAMagnet = ({ on }: Props) => (
  <Bars on={on} bars={[{ label: "axis", size: 1, value: "2" }, { label: "equator", size: 0.5, value: "1" }]} tag="same distance" />
);
export const MagnetInAField = ({ on }: Props) => (
  <Turning on={on} a="S" b="N" field="B" tag="stable when along B" />
);
export const GaussSLawInMagnetism = ({ on }: Props) => (
  <Versus on={on} a={["in", "lines enter"]} b={["out", "lines leave"]} sign="=" tag="net flux is zero" />
);
export const EarthSMagnetism = ({ on }: Props) => (
  <Arrows on={on} a="H" b="V" sum="R" angle={90} tag="R is the total field" />
);
export const MagneticTerms = ({ on }: Props) => (
  <Coil on={on} core="iron core" tag="B becomes much larger" />
);
export const DiaAndPara = ({ on }: Props) => (
  <Domains on={on} state="weak" tag="para: slightly in line" />
);
export const Ferromagnetic = ({ on }: Props) => (
  <Domains on={on} state="strong" tag="domains line up" />
);
export const HysteresisCard = ({ on }: Props) => (
  <Hysteresis on={on} tag="B stays behind H" />
);
export const SoftIronAndSteel = ({ on }: Props) => (
  <Hysteresis on={on} wide={false} tag="soft iron: narrow loop" />
);

/** Object of the rack. It fills when the card is known. */
export const Token = shapeToken(
  "M4 4H10V20A2 2 0 0 0 14 20V4H20V22Q20 34 12 34 4 34 4 22Z",
);
