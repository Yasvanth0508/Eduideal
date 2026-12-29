"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  H,
  HUE,
  L,
  ME,
  METAL,
  NEW,
  processLab,
  R,
  reaction,
  type Tag,
} from "../../organic/3d-models/shapes";

const add = (
  id: string,
  label: string,
  carbonyl: string,
  first: Tag,
  second: Tag,
  kind: string,
  product: string,
  count: string,
) =>
  reaction({
    id,
    label,
    final: 2,
    atoms: {
      C: a("C", [at(0.7, -0.15)], { r: 0.38 }),
      O: a("O", [at(0.7, 1.15)], { r: 0.33, charge: " - " }),
      A: a(first[0], [at(0.35, -1.3, 0.35)], { color: first[1], r: first[2] }),
      B: a(second[0], [at(1.9, -0.65)], { color: second[1], r: second[2] }),
      R: a("R", [at(-1.6, -0.2), at(-0.65, -0.3)], { color: R, r: 0.44 }),
      M: a("Mg", [at(-2.65, 0.6), at(-0.65, 1.55), at(2.15, 1.5)], {
        color: METAL.Mg,
        r: 0.42,
        charge: " + ",
      }),
      X: a("X", [at(-3.5, 1.3), at(-1.65, 1.95), at(3.1, 1.75)], {
        color: HUE.Br,
        r: 0.36,
      }),
      W: a("OH", [0, at(3.2, 0.35), at(2.55, 0.45)], {
        color: ATOM.water,
        r: 0.36,
      }),
      K: a("H", [0, at(2.55, 0.65), at(-0.05, 1.55)], { r: 0.21 }),
    },
    links: [
      ["C", "O", "211"],
      ["C", "A", "1"],
      ["C", "B", "1"],
      ["R", "M", "100"],
      ["M", "X", "1"],
      ["C", "R", "011", NEW],
      ["O", "M", "0.0"],
      ["W", "K", "110"],
      ["O", "K", "001", NEW],
      ["M", "W", "001"],
    ],
    glow: [["C", "1"]],
    steps: [
      {
        f: 0,
        title: `${carbonyl} and RMgX`,
        text: "The carbon next to magnesium is slightly negative. The gold carbon of C=O is slightly positive, so they attract each other.",
        equation: "In dry ether",
      },
      {
        f: 1,
        title: "R joins the gold carbon",
        text: "A new C–C bond forms and oxygen becomes negative, with MgX beside it. Only now is water added.",
      },
      {
        f: 2,
        title: kind,
        text: `Water gives hydrogen to oxygen. The gold carbon now holds ${count}, so the alcohol is ${kind.toLowerCase()}.`,
        equation: product,
      },
    ],
    labels: [
      ["δ⁺", ["C", 0.55, 0.35], [0]],
      ["δ⁻", ["R", -0.1, 0.72], [0]],
      ["New C–C bond", at(-0.95, -0.95), [1], NEW],
    ],
    legend: [
      [GOLD, "C=O carbon"],
      L.R,
      L.O,
      [METAL.Mg, "Magnesium"],
      L.H,
      L.bond,
    ],
    takeaway:
      "Methanal gives 1°, any other aldehyde gives 2°, a ketone gives 3°.",
  });

export const lab = processLab({
  title: "Building Alcohols with RMgX",
  badge: "3.2 · GRIGNARD ADDITION",
  view: { position: [0.3, 3, 8.8], target: [0, 2.1, 0] },
  readouts: (_, mode) => [
    [
      "Groups already on C=O",
      { methanal: "H and H", ethanal: "CH₃ and H", propanone: "CH₃ and CH₃" }[
        mode
      ] ?? "",
    ],
    [
      "Alcohol formed",
      { methanal: "1°", ethanal: "2°", propanone: "3°" }[mode] ?? "",
    ],
  ],
  modes: [
    add(
      "methanal",
      "Methanal → 1°",
      "Methanal",
      H,
      H,
      "Primary",
      "R–CH₂–OH",
      "one carbon group",
    ),
    add(
      "ethanal",
      "Ethanal → 2°",
      "Ethanal",
      ME,
      H,
      "Secondary",
      "R–CH(OH)–CH₃",
      "two carbon groups",
    ),
    add(
      "propanone",
      "Propanone → 3°",
      "Propanone",
      ME,
      ME,
      "Tertiary",
      "R–C(OH)(CH₃)₂",
      "three carbon groups",
    ),
  ],
});

export default function GrignardAlcohols() {
  return <Stage lab={lab} about={ABOUT["grignard-alcohols"]} />;
}
