"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  DOT,
  HEAT,
  L,
  lamp,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Chlorination by Free Radicals",
  badge: "3.4 · LIGHT STARTS A CHAIN",
  view: { position: [0.2, 3.2, 9.2], target: [0.1, 2.2, 0] },
  readouts: ({ go }) => [
    ["Stage", go < 38 ? "Initiation" : go < 88 ? "Propagation" : "Termination"],
    ["Free radicals now", go < 13 || go > 88 ? "0" : "2"],
  ],
  modes: [
    reaction({
      id: "chain",
      label: "The chain",
      final: 4,
      atoms: {
        Xa: a(
          "Cl",
          [at(-0.35, 1.35), at(-1.55, 1.05), at(-3.1, 1.15), at(-3.1, 1.15)],
          { r: 0.38 },
        ),
        Xb: a(
          "Cl",
          [
            at(0.4, 1.35),
            at(1.6, 1.35),
            at(2.2, 1.35),
            at(1.7, 1.3),
            at(1.6, 0.9),
          ],
          { r: 0.38 },
        ),
        R: a(
          "C₃H₇",
          [at(-2.6, -0.5), at(-2.6, -0.5), at(-1.3, -0.6), at(-0.9, -0.6)],
          { color: R, r: 0.46 },
        ),
        H: a("H", [at(-1.55, -0.5), at(-1.55, -0.5), at(-2.4, 1.15)], {
          r: 0.21,
        }),
        Xc: a("Cl", [0, 0, at(1.2, -0.6), at(0.25, -0.6)], { r: 0.38 }),
        Xd: a("Cl", [0, 0, at(1.95, -0.6), at(2.5, -0.35), at(2.35, 0.9)], {
          r: 0.38,
        }),
        ea: a("", [0, at(-1.55, 0.52), 0], { color: DOT, r: 0.09 }),
        eb: a("", [0, at(1.6, 1.88), at(2.2, 1.88), at(1.7, 1.83), 0], {
          color: DOT,
          r: 0.09,
        }),
        ec: a("", [0, 0, at(-0.7, -0.6), 0], { color: DOT, r: 0.09 }),
        ed: a("", [0, 0, 0, at(2.5, 0.18), 0], { color: DOT, r: 0.09 }),
      },
      links: [
        ["Xa", "Xb", "10000"],
        ["R", "H", "11000"],
        ["H", "Xa", "00111", NEW],
        ["Xc", "Xd", "00100"],
        ["R", "Xc", "00011", NEW],
        ["Xb", "Xd", "00001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Chlorine and an alkane",
          text: "Propane does not react with chlorine in the dark. Switch on the light to begin.",
          equation: "C₃H₈ + Cl₂",
        },
        {
          f: 1,
          title: "Initiation",
          text: "Light splits a chlorine molecule. Each atom keeps one electron of the bond, shown as a pink dot. These are free radicals.",
          equation: "Cl₂ → 2Cl•",
        },
        {
          f: 2,
          title: "Propagation, first part",
          text: "A chlorine radical pulls hydrogen from propane. HCl forms and the unpaired electron is now on carbon.",
          equation: "R–H + Cl• → R• + HCl",
        },
        {
          f: 3,
          title: "Propagation, second part",
          text: "The carbon radical takes chlorine from a new Cl₂ molecule. A fresh Cl• is released, so the chain runs again.",
          equation: "R• + Cl₂ → R–Cl + Cl•",
        },
        {
          f: 4,
          title: "Termination",
          text: "Two radicals meet and pair their electrons. No radical is left, so this chain stops.",
          equation: "Cl• + Cl• → Cl₂",
        },
      ],
      labels: [
        ["HCl", ["Xa", 0.35, 0.62], [2, 3, 4]],
        ["Secondary radical", ["R", 0, -0.72], [2], DOT],
        ["2-Chloropropane (main)", at(-0.4, -1.4), [3, 4], NEW],
      ],
      legend: [L.R, L.H, L.Cl, [DOT, "Unpaired electron"], L.bond],
      takeaway:
        "A secondary radical is more stable than a primary one, so 2-chloropropane is the main product. A mixture always forms.",
      extra(kit) {
        const shine = lamp(kit, [2.35, 4.5, -0.6], -0.75);
        kit.label("Light", [3.2, 4.35, -0.6], { tone: HEAT });
        return ({ t, step }) => shine(t, step > 0 && step < 4);
      },
    }),
  ],
});

export default function RadicalChlorination() {
  return <Stage lab={lab} about={ABOUT["radical-chlorination"]} />;
}
