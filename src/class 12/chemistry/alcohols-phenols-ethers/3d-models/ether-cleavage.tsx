"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  hexagon,
  HEAT,
  hotplate,
  HUE,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const ring = { at: at(-2.4, 0), size: 0.86 };
const edge = hexagon(ring.at, ring.size);
export const lab = processLab({
  title: "Breaking Ethers with HI",
  badge: "10.3 · C–O BOND BREAKS",
  view: { position: [0.1, 3.1, 8.8], target: [0, 2.1, 0] },
  readouts: (_, mode) => [
    [
      "Iodine goes to",
      {
        sn2: "The smaller group, CH₃",
        sn1: "The 3° group",
        anisole: "CH₃, never the ring",
      }[mode] ?? "",
    ],
    ["Path", { sn2: "SN2", sn1: "SN1", anisole: "SN2 on CH₃" }[mode] ?? ""],
  ],
  modes: [
    reaction({
      id: "sn2",
      label: "1° groups",
      final: 3,
      atoms: {
        M: a(
          "CH₃",
          [at(-1.45, -0.3), at(-1.45, -0.3), at(-1.6, -0.2), at(-2.05, 0.1)],
          { color: ATOM.C, r: 0.42 },
        ),
        O: a("O", [at(0, 0.3), at(0, 0.3), at(0.35, 0.3), at(1.1, 0.4)], {
          r: 0.35,
          charge: " +  ",
        }),
        E: a(
          "C₂H₅",
          [at(1.45, -0.3), at(1.45, -0.3), at(1.75, -0.2), at(2.5, -0.1)],
          { color: R, r: 0.48 },
        ),
        H: a(
          "H",
          [at(0.35, 1.9), at(0, 1.05), at(0.35, 1.05), at(0.95, 1.15)],
          { r: 0.21 },
        ),
        X: a(
          "I",
          [at(1.25, 1.95), at(-3.4, -0.9), at(-2.95, -0.55), at(-3.3, -0.2)],
          { r: 0.45, charge: " -- " },
        ),
      },
      links: [
        ["M", "O", "11.0"],
        ["O", "E", "1"],
        ["H", "X", "1000"],
        ["O", "H", "0111", NEW],
        ["X", "M", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "An ether and HI",
          text: "Methoxyethane is heated with concentrated HI. C–O bonds are strong, so harsh conditions are needed.",
          equation: "CH₃–O–C₂H₅ + HI",
        },
        {
          f: 1,
          title: "Oxygen takes H⁺",
          text: "The positive oxygen pulls on both C–O bonds and weakens them. Iodide is now free.",
        },
        {
          f: 2,
          title: "Iodide picks the smaller side",
          text: "CH₃ is less crowded than C₂H₅, so I⁻ attacks there from the back.",
        },
        {
          f: 3,
          title: "Iodomethane and ethanol",
          text: "The CH₃–O bond breaks. With more HI the ethanol also turns into iodoethane.",
          equation: "CH₃–I + C₂H₅–OH",
        },
      ],
      legend: [L.C, L.R, L.O, L.H, [HUE.I, "Iodine"], L.bond],
      takeaway:
        "Reactivity: HI > HBr > HCl. The smaller alkyl group leaves as the iodide.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.2);
        kit.label("Heat", [1.7, 0.25, 0.5], { tone: HEAT });
        return () => heat(0.8);
      },
    }),
    reaction({
      id: "sn1",
      label: "3° group",
      final: 3,
      atoms: {
        C: a("C", [at(-1, 0), at(-1, 0), at(-1.3, 0), at(-1.3, 0)], {
          r: 0.38,
          charge: "  + ",
        }),
        a1: a(
          "CH₃",
          [at(-1.3, 1.3), at(-1.3, 1.3), at(-1.3, 1.4), at(-1.55, 1.3)],
          { color: R, r: 0.4 },
        ),
        a2: a(
          "CH₃",
          [at(-2.3, -0.35), at(-2.3, -0.35), at(-2.5, -0.65), at(-2.6, -0.35)],
          { color: R, r: 0.4 },
        ),
        a3: a(
          "CH₃",
          [
            at(-0.95, -1.35),
            at(-0.95, -1.35),
            at(-0.15, -0.75),
            at(-1.2, -1.35),
          ],
          { color: R, r: 0.4 },
        ),
        O: a("O", [at(0.35, 0.35), at(0.35, 0.35), at(2, 0.9), at(2.4, 1.1)], {
          r: 0.35,
          charge: " +  ",
        }),
        M: a(
          "CH₃",
          [at(1.7, -0.15), at(1.7, -0.15), at(3.1, 0.35), at(3.4, 0.55)],
          { r: 0.42 },
        ),
        H: a("H", [at(1.55, 1.7), at(0.45, 1.15), at(1.6, 1.6), at(2, 1.8)], {
          r: 0.21,
        }),
        X: a(
          "I",
          [at(2.45, 1.75), at(2.6, -1.15), at(1.5, -1), at(0.1, 0.15)],
          { r: 0.45, charge: " -- " },
        ),
      },
      links: [
        ["C", "a1", "1"],
        ["C", "a2", "1"],
        ["C", "a3", "1"],
        ["C", "O", "1100"],
        ["O", "M", "1"],
        ["H", "X", "1000"],
        ["O", "H", "0111", NEW],
        ["C", "X", "0001", NEW],
      ],
      glow: [["C", "0010"]],
      steps: [
        {
          f: 0,
          title: "One group is tertiary",
          text: "2-Methoxy-2-methylpropane has a tert-butyl group on one side of oxygen.",
          equation: "(CH₃)₃C–O–CH₃ + HI",
        },
        {
          f: 1,
          title: "Oxygen takes H⁺",
          text: "The first step is the same as before.",
        },
        {
          f: 2,
          title: "The bond breaks by itself",
          text: "Methanol leaves and a 3° carbocation remains. It is stable enough to form, so this is SN1.",
        },
        {
          f: 3,
          title: "Iodide joins the 3° carbon",
          text: "This time iodine ends on the large group and CH₃ leaves with oxygen.",
          equation: "(CH₃)₃C–I + CH₃OH",
        },
      ],
      labels: [["Methanol", ["O", 0.6, -0.95], [2, 3]]],
      legend: [L.C, L.R, L.O, L.H, [HUE.I, "Iodine"], L.bond],
      takeaway:
        "With a 3° group the path changes to SN1 and the 3° iodide is formed.",
    }),
    reaction({
      id: "anisole",
      label: "Anisole",
      final: 2,
      rings: [ring],
      atoms: {
        r: a("", [edge(0)], { r: 0.18 }),
        O: a("O", [edge(0, 2)], { r: 0.35, charge: " + " }),
        M: a("CH₃", [at(0.85, -0.45), at(0.85, -0.45), at(1.75, -0.6)], {
          r: 0.42,
        }),
        H: a("H", [at(1.4, 1.35), at(-0.35, 0.95), at(-0.25, 0.75)], {
          r: 0.21,
        }),
        X: a("I", [at(2.3, 1.45), at(2.5, -0.85), at(3, -0.75)], {
          r: 0.45,
          charge: " - ",
        }),
      },
      links: [
        ["r", "O", "1"],
        ["O", "M", "110"],
        ["H", "X", "100"],
        ["O", "H", "011", NEW],
        ["M", "X", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Two different C–O bonds",
          text: "In anisole oxygen is bonded to the ring on one side and to CH₃ on the other.",
          equation: "C₆H₅–O–CH₃ + HI",
        },
        {
          f: 1,
          title: "Only one can break",
          text: "The ring–oxygen bond is partly double and the ring blocks the back side. Iodide attacks CH₃ instead.",
        },
        {
          f: 2,
          title: "Phenol and iodomethane",
          text: "Oxygen stays on the ring. Phenol does not react further with HI.",
          equation: "C₆H₅–OH + CH₃–I",
        },
      ],
      labels: [["Strong bond", at(-1.1, -0.55), [1], NEW]],
      legend: [L.ring, L.O, L.C, L.H, [HUE.I, "Iodine"], L.bond],
      takeaway: "Aryl alkyl ethers always give a phenol and an alkyl halide.",
    }),
  ],
});

export default function EtherCleavage() {
  return <Stage lab={lab} about={ABOUT["ether-cleavage"]} />;
}
