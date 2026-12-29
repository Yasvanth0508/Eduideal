"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  hexagon,
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, L, NEW } from "./bits";

const ring = { at: at(-2.3, 0), size: 0.86 };
const corner = hexagon(ring.at, ring.size);
const N = corner(0, 2.05);
const by = (dx: number, dy: number) => at(N[0] + dx, dy);

export const lab = processLab({
  title: "Nitrobenzene to Aniline",
  badge: "3.1 · REDUCTION OF –NO₂",
  view: { position: [0.1, 3.1, 8.8], target: [0.05, 2.05, 0] },
  readouts: ({ go }, mode) =>
    mode === "palladium"
      ? [
          [
            "Group on the ring",
            go > 75 ? "–NH₂" : go > 25 ? "Changing" : "–NO₂",
          ],
          ["Water formed", go > 75 ? "2 molecules" : "0"],
        ]
      : [["HCl", go > 80 ? "Back again" : go > 30 ? "Used up" : "Ready"]],
  modes: [
    reaction({
      id: "palladium",
      label: "H₂ on palladium",
      final: 2,
      rings: [ring],
      atoms: {
        C: { text: "", r: 0.17, at: [corner(0)] },
        N: { text: "N", r: 0.34, at: [N] },
        O1: { text: "O", at: [by(0.72, 0.82), by(1.15, 1.1), at(2.75, 1.25)] },
        O2: {
          text: "O",
          at: [by(0.72, -0.82), by(1.15, -1.1), at(2.75, -0.55)],
        },
        Ha: { text: "H", at: [at(1.7, 1.55), at(1.35, 1.5), at(2.3, 0.8)] },
        Hb: { text: "H", at: [at(2.25, 1.55), at(1.35, 0.6), at(3.2, 0.8)] },
        Hc: { text: "H", at: [at(1.7, 0), by(0.85, 0.3), by(0.45, 0.72)] },
        Hd: { text: "H", at: [at(2.25, 0), by(0.85, -0.3), by(0.45, -0.72)] },
        He: { text: "H", at: [at(1.7, -1.5), at(1.35, -1.5), at(2.3, -1)] },
        Hf: { text: "H", at: [at(2.25, -1.5), at(1.35, -0.6), at(3.2, -1)] },
      },
      links: [
        ["C", "N", "1"],
        ["N", "O1", "2.0"],
        ["N", "O2", "1.0"],
        ["Ha", "Hb", "100"],
        ["Hc", "Hd", "100"],
        ["He", "Hf", "100"],
        ["O1", "Ha", "0.1", NEW],
        ["O1", "Hb", "0.1", NEW],
        ["O2", "He", "0.1", NEW],
        ["O2", "Hf", "0.1", NEW],
        ["N", "Hc", "0.1", NEW],
        ["N", "Hd", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Nitrobenzene meets hydrogen",
          text: "Nitrogen carries two oxygen atoms. Three H₂ molecules are ready above the palladium.",
        },
        {
          f: 1,
          title: "Hydrogen splits on the metal",
          text: "Palladium helps to split H₂ into atoms. Four of them pull the oxygen away and two move to nitrogen.",
        },
        {
          f: 2,
          title: "–NO₂ has become –NH₂",
          text: "Aniline is formed. The two oxygen atoms leave as two water molecules.",
          equation: "C₆H₅NO₂ + 3H₂ → C₆H₅NH₂ + 2H₂O",
        },
      ],
      labels: [
        ["Nitro group", ["N", 0.1, 1.55], [0], ATOM.O],
        ["Amino group", ["N", 0.1, 1.35], [2], ATOM.N],
        ["H₂O", ["O1", 0, 0.55], [2], ATOM.water],
        ["H₂O", ["O2", 0, 0.55], [2], ATOM.water],
      ],
      legend: [L.N, L.O, L.H, L.bond, ["#94A3B8", "Palladium"]],
      takeaway:
        "Reduction removes oxygen and adds hydrogen. The carbon ring does not change.",
      extra(kit) {
        const metal = kit.metal("#94A3B8");
        kit.box([3.4, 0.24, 1.5], metal, [1.7, 0.14, 0]);
        kit.label("Pd surface", [1.7, 0.16, 1], { tone: "#64748B" });
        return () => undefined;
      },
    }),
    reaction({
      id: "iron",
      label: "Fe and HCl",
      final: 3,
      atoms: {
        Fe: { text: "Fe", r: 0.48, color: "#8A6A55", at: [at(-1.1, 0)] },
        Cl1: {
          text: "Cl",
          r: 0.36,
          at: [at(-3.1, 0.85), at(-1.1, 1.05), at(-1.1, 1.05), at(2.1, 1.05)],
        },
        Cl2: {
          text: "Cl",
          r: 0.36,
          at: [
            at(-3.1, -0.85),
            at(-1.1, -1.05),
            at(-1.1, -1.05),
            at(2.1, -1.05),
          ],
        },
        H1: { text: "H", at: [at(-2.45, 0.85), at(-3.1, 0.25), 0, 0] },
        H2: { text: "H", at: [at(-2.45, -0.85), at(-3.1, -0.25), 0, 0] },
        O1: {
          text: "OH",
          r: 0.34,
          at: [0, at(2, 0.75), at(1.5, 0.75), at(-0.05, 0.62)],
        },
        O2: {
          text: "OH",
          r: 0.34,
          at: [0, at(2, -0.75), at(1.5, -0.75), at(-0.05, -0.62)],
        },
        H3: {
          text: "H",
          at: [0, at(2.6, 0.95), at(2.1, 0.95), at(2.75, 1.05)],
        },
        H4: {
          text: "H",
          at: [0, at(2.6, -0.55), at(2.1, -0.95), at(2.75, -1.05)],
        },
      },
      links: [
        ["Cl1", "H1", "1000"],
        ["Cl2", "H2", "1000"],
        ["Fe", "Cl1", "0110", NEW],
        ["Fe", "Cl2", "0110", NEW],
        ["H1", "H2", "0100", NEW],
        ["O1", "H3", "0110"],
        ["O2", "H4", "0110"],
        ["Fe", "O1", "0001", NEW],
        ["Fe", "O2", "0001", NEW],
        ["Cl1", "H3", "0001", NEW],
        ["Cl2", "H4", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Scrap iron and a little acid",
          text: "This is the preferred method. Iron reacts with hydrochloric acid to supply hydrogen for the reduction.",
        },
        {
          f: 1,
          title: "Hydrogen is released",
          text: "Iron takes the chlorine and hydrogen is set free. It reduces the nitro group as it forms.",
          equation: "Fe + 2HCl → FeCl₂ + H₂",
        },
        {
          f: 2,
          title: "Water reacts with FeCl₂",
          text: "The iron chloride meets water in the mixture.",
        },
        {
          f: 3,
          title: "HCl comes back",
          text: "The same acid is made again and goes to the start. Only a small amount of HCl is needed.",
          equation: "FeCl₂ + 2H₂O ⇌ Fe(OH)₂ + 2HCl",
        },
      ],
      labels: [
        ["HCl", at(-2.8, 1.55), [0]],
        ["H₂ for reduction", at(-3, -0.75), [1], NEW],
        ["FeCl₂", at(0, 0), [1, 2]],
        ["H₂O", at(2.2, 1.45), [1, 2], ATOM.water],
        ["HCl again", at(2.5, 0), [3], NEW],
      ],
      legend: [["#8A6A55", "Iron"], L.Cl, L.H, L.O, L.bond],
      takeaway:
        "HCl is regenerated, so only a catalytic amount starts the reaction.",
    }),
  ],
});

export default function NitroReduction() {
  return <Stage lab={lab} about={ABOUT["nitro-reduction"]} />;
}
