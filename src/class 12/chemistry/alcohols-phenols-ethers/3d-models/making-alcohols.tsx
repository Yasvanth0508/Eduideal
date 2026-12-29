"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  H,
  HUE,
  L,
  ME,
  METAL,
  mixed,
  NEW,
  processLab,
  reaction,
  umbrella,
} from "../../organic/3d-models/shapes";

const chain = {
  M: a("CH₃", [at(-2.3, 0.45)], { r: 0.42 }),
  C2: a("CH", [at(-0.9, 0)], { r: 0.4 }),
  C1: a("CH₂", [at(0.5, 0.45)], { r: 0.42 }),
};

export const lab = processLab({
  title: "Alcohols from Alkenes and Halides",
  badge: "3.1 & 3.3 · PREPARATION",
  view: { position: [0.1, 3, 8.8], target: [0, 2.1, 0] },
  readouts: (_, mode) => [
    [
      "Product",
      {
        acid: "Propan-2-ol",
        boron: "Propan-1-ol",
        mercury: "Propan-2-ol",
        halide: "Ethanol",
      }[mode] ?? "",
    ],
    [
      "–OH goes to",
      {
        acid: "Middle carbon (Markovnikov)",
        boron: "End carbon (anti-Markovnikov)",
        mercury: "Middle carbon, no rearrangement",
        halide: "The carbon that held X",
      }[mode] ?? "",
    ],
  ],
  modes: [
    reaction({
      id: "acid",
      label: "Acid and water",
      final: 3,
      atoms: {
        ...chain,
        C2: a("CH", [at(-0.9, 0)], { r: 0.4, charge: " +  " }),
        H: a("H", [at(1.75, 1.35), at(1.2, 1.3)], { r: 0.21 }),
        W: a(
          "H₂O",
          [at(2.6, 1.6), at(2.75, 1.35), at(2.4, -0.7), at(1.55, -1.25)],
          { r: 0.4, charge: "+  +" },
        ),
        O: a("O", [at(-3.3, -1.2), at(-2.6, -1.25), at(-0.9, -1.3)], {
          r: 0.31,
          charge: "  + ",
        }),
        x: a("H", [at(-3.85, -0.7), at(-3.15, -0.8), at(-1.55, -1.6)], {
          r: 0.19,
        }),
        y: a(
          "H",
          [at(-3.1, -1.85), at(-2.45, -1.9), at(-0.25, -1.55), at(0.75, -1.4)],
          { r: 0.19 },
        ),
      },
      links: [
        ["M", "C2", "1"],
        ["C2", "C1", "2111"],
        ["W", "H", "1000"],
        ["C1", "H", "0111", NEW],
        ["O", "x", "1"],
        ["O", "y", "1110"],
        ["C2", "O", "0011", NEW],
        ["W", "y", "0001"],
      ],
      glow: [["C2", "0100"]],
      steps: [
        {
          f: 0,
          title: "Propene in dilute acid",
          text: "The acid is present as H₃O⁺. The C=C electrons reach for its hydrogen.",
          equation: "CH₃–CH=CH₂ + H₃O⁺",
        },
        {
          f: 1,
          title: "Step 1 · a carbocation",
          text: "Hydrogen joins the end carbon. The positive charge stays on the middle carbon because a 2° carbocation is more stable.",
        },
        {
          f: 2,
          title: "Step 2 · water attacks",
          text: "A lone pair of water bonds to the positive carbon. Oxygen now carries the charge.",
        },
        {
          f: 3,
          title: "Step 3 · H⁺ is given back",
          text: "Another water molecule takes the extra hydrogen. The acid is made again, so it is only a catalyst.",
          equation: "CH₃–CH=CH₂ + H₂O → CH₃–CH(OH)–CH₃",
        },
      ],
      legend: [L.C, L.H, L.O, L.water, ["#C0222E", "Positive charge"], L.bond],
      takeaway:
        "Protonate, add water, lose H⁺. –OH ends on the more substituted carbon.",
    }),
    reaction({
      id: "boron",
      label: "Hydroboration",
      final: 3,
      atoms: {
        ...chain,
        H: a("H", [at(-0.45, 1.75), at(-0.75, 1.15), at(-0.9, 1.05)], {
          r: 0.21,
        }),
        B: a(
          "BH₂",
          [at(0.55, 1.95), at(0.6, 1.6), at(1.65, 1.15), at(2.9, 1.5)],
          { color: METAL.B, r: 0.42 },
        ),
        O: a("OH", [0, 0, at(2.6, -0.9), at(1.6, 1.15)], {
          color: ATOM.O,
          r: 0.38,
        }),
      },
      links: [
        ["M", "C2", "1"],
        ["C2", "C1", "2.11"],
        ["H", "B", "1.00"],
        ["C2", "H", "0.11", NEW],
        ["C1", "B", "0.10", NEW],
        ["C1", "O", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Propene meets BH₃",
          text: "Boron is short of electrons and wants the carbon with more room around it.",
          equation: "CH₃–CH=CH₂ + BH₃",
        },
        {
          f: 1,
          title: "Both add together",
          text: "Boron moves to the end carbon while hydrogen moves to the middle one, both on the same side. No carbocation forms.",
        },
        {
          f: 2,
          title: "An alkylborane",
          text: "Boron is now on the end carbon. Hydrogen peroxide and NaOH are added next.",
          equation: "Then H₂O₂ / OH⁻",
        },
        {
          f: 3,
          title: "–OH takes boron’s place",
          text: "Oxidation puts –OH exactly where boron was. The alcohol is primary.",
          equation: "CH₃–CH₂–CH₂–OH",
        },
      ],
      legend: [L.C, L.H, [METAL.B, "Boron"], L.O, L.bond],
      takeaway:
        "Hydroboration–oxidation gives the alcohol you would not get with acid and water.",
    }),
    reaction({
      id: "mercury",
      label: "Oxymercuration",
      final: 2,
      atoms: {
        ...chain,
        G: a("HgX", [at(1.2, 1.9), at(1.45, 1.35), at(2.95, 1.55)], {
          color: METAL.Ag,
          r: 0.44,
          charge: "+  ",
        }),
        O: a("OH", [at(-2.4, -1.25), at(-0.9, -1.35)], {
          color: ATOM.O,
          r: 0.38,
        }),
        H: a("H", [0, at(2.7, -0.5), at(1.2, 1.3)], { r: 0.21 }),
      },
      links: [
        ["M", "C2", "1"],
        ["C2", "C1", "211"],
        ["C1", "G", "010", NEW],
        ["C2", "O", "011", NEW],
        ["C1", "H", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Mercury acetate and water",
          text: "The mercury ion bonds to the double bond. No free carbocation is made, so the chain cannot rearrange.",
          equation: "Hg(OAc)₂, H₂O",
        },
        {
          f: 1,
          title: "–OH on the middle carbon",
          text: "Water attacks the more substituted carbon. Mercury sits on the end carbon.",
        },
        {
          f: 2,
          title: "NaBH₄ removes mercury",
          text: "Hydrogen takes the place of mercury and the alcohol is ready.",
          equation: "CH₃–CH(OH)–CH₃",
        },
      ],
      legend: [L.C, [METAL.Ag, "Mercury"], L.O, L.H, L.bond],
      takeaway:
        "Same product as Markovnikov’s rule predicts, but with no rearrangement.",
    }),
    mixed({
      id: "halide",
      label: "From R–X",
      final: 2,
      ...umbrella({
        nu: ["OH", ATOM.O],
        groups: [ME, H, H],
        leaving: ["Br", HUE.Br],
      }),
      pairs: [["Nu", [1, 0], "100"]],
      steps: [
        {
          f: 0,
          title: "Aqueous KOH",
          text: "Hydroxide ions face the carbon that holds bromine.",
          equation: "CH₃CH₂–Br + OH⁻",
        },
        {
          f: 1,
          title: "In from the back",
          text: "The new C–O bond forms as the C–Br bond breaks.",
        },
        {
          f: 2,
          title: "Ethanol",
          text: "Bromide has been replaced by –OH.",
          equation: "R–X + KOH(aq) → R–OH + KX",
        },
      ],
      legend: [L.C, L.O, L.Br, L.H, L.pair, L.bond],
      takeaway:
        "Use aqueous KOH for the alcohol. Hot alcoholic KOH gives an alkene instead.",
    }),
  ],
});

export default function MakingAlcohols() {
  return <Stage lab={lab} about={ABOUT["making-alcohols"]} />;
}
