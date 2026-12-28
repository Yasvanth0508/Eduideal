"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  ATOM,
  directed,
  HUE,
  processLab,
  type Tag,
} from "../../organic/3d-models/shapes";

const Cl: Tag = ["Cl", HUE.Cl, 0.38];
const opening =
  "Chlorine pulls electrons from the whole ring, so the reaction is slow. Its lone pair gives some back at ortho and para, marked in gold.";
const middle =
  "The ring carries a positive charge for a moment. Chlorine can share it only when the attack is at ortho or para.";
const make = (
  id: string,
  label: string,
  e: Tag,
  x: Tag,
  ion: boolean | "neutral",
  reagent: string,
  product: string,
  equation: string,
  final?: Tag,
) =>
  directed({
    id,
    label,
    group: Cl,
    e,
    x,
    ion,
    final,
    reagent,
    product: "Para is the main product",
    texts: [
      opening,
      middle,
      `Hydrogen leaves. ${product} The ortho place is crowded by chlorine, so para wins.`,
    ],
    equation,
    takeaway:
      "The −I effect makes the ring slower than benzene. Resonance decides where: ortho and para.",
  });

export const lab = processLab({
  title: "Electrophiles on Chlorobenzene",
  badge: "9.3 · SLOW, BUT ORTHO AND PARA",
  view: { position: [0.1, 3.3, 10], target: [0, 2.05, 0] },
  readouts: (_, mode) => [
    [
      "Electrophile",
      {
        chlorination: "Cl⁺ from Cl₂/FeCl₃",
        nitration: "NO₂⁺",
        sulphonation: "SO₃",
        alkylation: "CH₃⁺ from CH₃Cl/AlCl₃",
        acylation: "CH₃CO⁺ from CH₃COCl/AlCl₃",
      }[mode] ?? "",
    ],
    ["Speed compared with benzene", "Slower"],
  ],
  modes: [
    make(
      "chlorination",
      "Chlorination",
      ["Cl", "#0E9AA7", 0.36],
      ["Cl", "#0E9AA7", 0.36],
      false,
      "Cl₂ with anhydrous FeCl₃",
      "Dichlorobenzenes and HCl are formed.",
      "C₆H₅Cl + Cl₂ → C₆H₄Cl₂ + HCl",
    ),
    make(
      "nitration",
      "Nitration",
      ["NO₂", ATOM.O, 0.4],
      ["HSO₄", HUE.S, 0.42],
      true,
      "HNO₃ with conc. H₂SO₄",
      "Nitrochlorobenzenes are formed.",
      "C₆H₅Cl + HNO₃ → ClC₆H₄NO₂ + H₂O",
    ),
    make(
      "sulphonation",
      "Sulphonation",
      ["SO₃", HUE.S, 0.42],
      ["HSO₄", "#B08D2A", 0.42],
      "neutral",
      "Conc. H₂SO₄, heat",
      "Chlorobenzenesulphonic acids are formed.",
      "C₆H₅Cl + H₂SO₄ → ClC₆H₄SO₃H + H₂O",
      ["SO₃H", HUE.S, 0.44],
    ),
    make(
      "alkylation",
      "Alkylation",
      ["CH₃", ATOM.C, 0.38],
      ["AlCl₄", "#8493A8", 0.44],
      true,
      "CH₃Cl with anhydrous AlCl₃",
      "Chlorotoluenes are formed.",
      "C₆H₅Cl + CH₃Cl → ClC₆H₄CH₃ + HCl",
    ),
    make(
      "acylation",
      "Acylation",
      ["COCH₃", "#B4532A", 0.46],
      ["AlCl₄", "#8493A8", 0.44],
      true,
      "CH₃COCl with anhydrous AlCl₃",
      "Chloroacetophenones are formed.",
      "C₆H₅Cl + CH₃COCl → ClC₆H₄COCH₃ + HCl",
    ),
  ],
});

export default function ChlorobenzeneSubstitution() {
  return <Stage lab={lab} about={ABOUT["chlorobenzene-substitution"]} />;
}
