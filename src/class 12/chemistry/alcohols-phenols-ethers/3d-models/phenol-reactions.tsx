"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  a,
  at,
  ATOM,
  hexagon,
  HEAT,
  hotplate,
  kekule,
  L,
  METAL,
  mixColor,
  mixed,
  NEW,
  parts,
  processLab,
  reaction,
  testTube,
} from "../../organic/3d-models/shapes";

const corner = hexagon(at(-1.2, 0.1), 0.92);
const seat = corner(0, 1.95);
const six = [
  at(-1.1, 1.35),
  at(-1.1, -1.35),
  at(-2.55, 0.05),
  at(0.35, -0.05),
  at(-1.75, 0.35, -1.25),
  at(-0.45, -0.35, 1.25),
];
const start = [
  at(-2.9, 1.6),
  at(-3, -1.3),
  at(-3.2, 0.2),
  at(1.4, 1.5),
  at(1.6, -0.9),
  at(0.8, -1.7),
];

export const lab = processLab({
  title: "Zinc, Oxidation and the FeCl₃ Test",
  badge: "8.2–8.4 · REACTIONS OF PHENOL",
  view: { position: [0.3, 3.2, 8.8], target: [0, 2.05, 0] },
  readouts: ({ go }, mode) =>
    mode === "ferric"
      ? [
          ["Colour with phenol", go > 60 ? "Violet" : "Pale yellow"],
          ["Colour with an alcohol", "No change"],
        ]
      : [["Product", mode === "zinc" ? "Benzene" : "Benzoquinone"]],
  modes: [
    mixed({
      id: "zinc",
      label: "Zinc dust",
      final: 2,
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          O: a("O", [seat, seat, at(2.45, -0.75)], { r: 0.33 }),
          H: a(
            "H",
            [at(seat[0] + 0.6, 0.6), at(seat[0] + 0.45, 0.8), corner(0, 1.7)],
            { r: 0.2 },
          ),
          Z: a("Zn", [at(2.6, -1), at(1.45, -0.35), at(1.75, -0.75)], {
            color: METAL.Zn,
            r: 0.42,
          }),
        },
        links: [
          ["r0", "O", "1.0"],
          ["O", "H", "1.0"],
          ["O", "Z", "0.2", NEW],
          ["r0", "H", "001", NEW],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Phenol over hot zinc",
          text: "Phenol vapour is passed over heated zinc dust.",
          equation: "C₆H₅OH + Zn",
        },
        {
          f: 1,
          title: "Zinc pulls on oxygen",
          text: "Zinc holds oxygen more strongly than the ring does.",
        },
        {
          f: 2,
          title: "Benzene",
          text: "Oxygen leaves with zinc. Hydrogen stays and takes its place on the ring.",
          equation: "C₆H₅OH + Zn → C₆H₆ + ZnO",
        },
      ],
      labels: [["Zinc oxide", at(2.1, -1.45), [2], METAL.Zn]],
      legend: [L.C, L.O, L.H, [METAL.Zn, "Zinc"], L.bond],
      takeaway: "Zinc dust removes the oxygen of phenol.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.2);
        kit.label("Heat", [1.75, 0.25, 0.5], { tone: HEAT });
        return () => heat(0.9);
      },
    }),
    mixed({
      id: "quinone",
      label: "Oxidation",
      final: 1,
      ...parts(kekule("r", corner, ["A", [1, 4]]), {
        atoms: {
          O: a("O", [seat], { r: 0.34 }),
          H: a("H", [at(seat[0] + 0.6, 0.6), at(2.85, 1.1)], { r: 0.2 }),
          k: a("H", [corner(3, 1.65), at(2.35, 1.1)], { r: 0.2 }),
          P: a("O", [at(-3.7, 1.4), corner(3, 1.95)], {
            color: "#E9A20B",
            r: 0.34,
          }),
          Q: a("O", [at(2.6, 1.6), at(2.6, 1.6)], {
            color: "#E9A20B",
            r: 0.32,
          }),
        },
        links: [
          ["r0", "O", "12"],
          ["O", "H", "10"],
          ["r3", "k", "10"],
          ["r3", "P", "02", NEW],
          ["Q", "H", "01"],
          ["Q", "k", "01"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Phenol and chromic acid",
          text: "Gold balls are oxygen from Na₂Cr₂O₇ with H₂SO₄.",
          equation: "C₆H₅OH + 2[O]",
        },
        {
          f: 1,
          title: "Benzoquinone",
          text: "A second oxygen enters at para and both become C=O. The ring now has only two C=C bonds, so it is no longer aromatic.",
          equation: "→ O=C₆H₄=O + H₂O",
        },
      ],
      labels: [["Water", ["Q", 0, 0.58], [1], ATOM.water]],
      legend: [L.C, L.O, ["#E9A20B", "Oxygen from the oxidant"], L.H, L.bond],
      takeaway:
        "Phenol slowly turns pink in air because it is oxidised in this way.",
    }),
    reaction({
      id: "ferric",
      label: "FeCl₃ test",
      final: 1,
      atoms: {
        F: a("Fe", [at(-1.1, 0)], { color: METAL.Fe, r: 0.48, charge: "+ " }),
        ...Object.fromEntries(
          six.map((place, i) => [
            `p${i}`,
            a("OPh", [start[i], place], { color: "#7C3AED", r: 0.42 }),
          ]),
        ),
      } as Record<"F" | "p0", ReturnType<typeof a>>,
      links: six.map((_, i): ["F", "p0", string, string] => [
        "F",
        `p${i}` as "p0",
        "01",
        "#A78BFA",
      ]),
      steps: [
        {
          f: 0,
          title: "Neutral ferric chloride",
          text: "Fe³⁺ ions are in solution and give a pale yellow colour. Phenol is added.",
          equation: "Fe³⁺ + 6C₆H₅OH",
        },
        {
          f: 1,
          title: "A violet complex",
          text: "Six phenoxide groups gather around one iron ion. The complex absorbs light and the solution turns violet.",
          equation: "[Fe(OC₆H₅)₆]³⁻",
        },
      ],
      legend: [
        [METAL.Fe, "Iron(III)"],
        ["#7C3AED", "Phenoxide, OPh"],
      ],
      takeaway: "Violet with FeCl₃ shows a phenol. Alcohols give no colour.",
      extra(kit) {
        const liquid = testTube(kit, 3, "#F6E3A1", 1.75);
        kit.label("Yellow", [3, 3.05, 0], { steps: [0], tone: "#D9A514" });
        kit.label("Violet", [3, 3.05, 0], { steps: [1], tone: "#7C3AED" });
        return (_, u) =>
          liquid.setColor(
            mixColor("#F0D67A", "#6D28D9", smooth(u, 0.45, 1)),
            0.55,
          );
      },
    }),
  ],
});

export default function PhenolReactions() {
  return <Stage lab={lab} about={ABOUT["phenol-reactions"]} />;
}
