"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  ATOM,
  directed,
  HUE,
  processLab,
  type Tag,
} from "../../organic/3d-models/shapes";

const group: Tag = ["OCH₃", "#C2410C", 0.46];
const make = (
  id: string,
  label: string,
  e: Tag,
  x: Tag,
  ion: boolean,
  reagent: string,
  minor: string,
  equation: string,
) =>
  directed({
    id,
    label,
    group,
    e,
    x,
    ion,
    reagent,
    product: "Para is the main product",
    texts: [
      "Oxygen of –OCH₃ shares a lone pair with the ring. The gold ortho and para carbons become rich in electrons.",
      "The ring bonds to the electrophile. Oxygen helps to carry the positive charge.",
      `Hydrogen leaves and two isomers are formed. ${minor}`,
    ],
    equation,
    takeaway:
      "–OCH₃ activates the ring and directs to ortho and para. Its size favours para.",
  });

export const lab = processLab({
  title: "Electrophiles on Anisole",
  badge: "10.3 · ORTHO AND PARA",
  view: { position: [0.1, 3.3, 10], target: [0, 2.05, 0] },
  readouts: (_, mode) => [
    [
      "Main product",
      {
        bromination: "p-Bromoanisole",
        methylation: "4-Methylanisole",
        acetylation: "4-Methoxyacetophenone",
        nitration: "4-Nitroanisole",
      }[mode] ?? "",
    ],
    ["Speed compared with benzene", "Faster"],
  ],
  modes: [
    make(
      "bromination",
      "Bromination",
      ["Br", HUE.Br],
      ["Br", HUE.Br],
      false,
      "Br₂ in ethanoic acid, no FeBr₃ needed",
      "p-Bromoanisole is about 90 % of the product.",
      "C₆H₅OCH₃ + Br₂ → BrC₆H₄OCH₃ + HBr",
    ),
    make(
      "methylation",
      "Alkylation",
      ["CH₃", ATOM.C, 0.38],
      ["AlCl₄", "#8493A8", 0.44],
      true,
      "CH₃Cl with anhydrous AlCl₃ in CS₂",
      "4-Methylanisole is the major one.",
      "C₆H₅OCH₃ + CH₃Cl → CH₃C₆H₄OCH₃ + HCl",
    ),
    make(
      "acetylation",
      "Acylation",
      ["COCH₃", "#7C3AED", 0.46],
      ["AlCl₄", "#8493A8", 0.44],
      true,
      "CH₃COCl with anhydrous AlCl₃",
      "4-Methoxyacetophenone is the major one.",
      "C₆H₅OCH₃ + CH₃COCl → CH₃COC₆H₄OCH₃ + HCl",
    ),
    make(
      "nitration",
      "Nitration",
      ["NO₂", ATOM.N, 0.4],
      ["HSO₄", HUE.S, 0.42],
      true,
      "Conc. HNO₃ with conc. H₂SO₄",
      "4-Nitroanisole is the major one.",
      "C₆H₅OCH₃ + HNO₃ → O₂NC₆H₄OCH₃ + H₂O",
    ),
  ],
});

export default function AnisoleSubstitution() {
  return <Stage lab={lab} about={ABOUT["anisole-substitution"]} />;
}
