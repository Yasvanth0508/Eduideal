"use client";

import React from "react";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { benzene } from "../../electrochemistry/3d-models/reaction";
import { bond, dots, grow } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  ATOM,
  directed,
  hexagon,
  HUE,
  kekule,
  L,
  mixColor,
  mixed,
  NEW,
  parts,
  processLab,
  reaction,
  stand,
  type Atom,
} from "../../organic/3d-models/shapes";

const ring = hexagon(at(-0.6, -0.05), 0.9, 90);
const gains: Record<string, Atom> = {};
const swaps: [string, string, string, string?][] = [];
(
  [
    [1, at(-3.1, 1.75), at(-3.9, 1.75), at(-3.6, 0.75), at(-3.05, 0.75)],
    [5, at(1.35, 1.75), at(2.15, 1.75), at(2.3, 1.75), at(1.75, 1.75)],
    [3, at(-3.1, -1.35), at(-3.9, -1.35), at(-3.1, -1.6), at(-2.55, -1.6)],
  ] as const
).forEach(([k, near, far, gone, hydrogen]) => {
  gains[`E${k}`] = a("Br", [near, ring(k, 1.95)], { r: 0.34 });
  gains[`X${k}`] = a("Br", [far, gone], { r: 0.34 });
  gains[`h${k}`] = a("H", [ring(k, 1.62), hydrogen], { r: 0.15 });
  swaps.push(
    [`E${k}`, `X${k}`, "10"],
    [`r${k}`, `E${k}`, "01", NEW],
    [`r${k}`, `h${k}`, "10"],
    [`h${k}`, `X${k}`, "01"],
  );
});

export const lab = processLab({
  title: "Electrophiles on Phenol",
  badge: "8.1 · NITRATION AND BROMINATION",
  view: { position: [0.2, 3.3, 9.8], target: [0, 2.05, 0] },
  readouts: (_, mode) => [
    ["–OH group", "Activates ortho and para"],
    [
      "Product",
      {
        nitration: "o- and p-nitrophenol",
        bonds: "Separated by steam",
        bromine: "2,4,6-Tribromophenol",
      }[mode] ?? "",
    ],
  ],
  modes: [
    directed({
      id: "nitration",
      label: "Dilute HNO₃",
      group: ["OH", ATOM.O, 0.38],
      e: ["NO₂", "#C2410C", 0.4],
      x: ["NO₃", "#64748B", 0.4],
      ion: true,
      major: "ortho",
      reagent: "Dilute HNO₃, 298 K",
      product: "Two nitrophenols",
      texts: [
        "Oxygen feeds electrons into the ring. The gold carbons at ortho and para become rich in electrons.",
        "The ring bonds to NO₂⁺. Oxygen helps to hold the positive charge, so phenol reacts far faster than benzene.",
        "Hydrogen leaves. More of the ortho product is formed because there are two ortho places.",
      ],
      equation: "C₆H₅OH + HNO₃ → O₂N–C₆H₄–OH + H₂O",
      takeaway: "Conc. HNO₃ puts in three NO₂ groups and gives picric acid.",
    }),
    reaction({
      id: "bonds",
      label: "Separating them",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0, 3.4, 11.4], target: [-0.2, 1.9, 0] },
      steps: [
        {
          f: 0,
          title: "Ortho: a bond with itself",
          text: "In o-nitrophenol –OH and –NO₂ are neighbours. The hydrogen bond closes inside one molecule, so molecules do not hold each other. It leaves with steam.",
          equation: "Intramolecular hydrogen bond",
          view: { position: [-3.6, 3.2, 9], target: [-3.4, 2.25, 0] },
        },
        {
          f: 1,
          title: "Para: a bond with neighbours",
          text: "In p-nitrophenol the groups are far apart. Each molecule links to the next and forms a long chain, so it does not leave with steam.",
          equation: "Intermolecular hydrogen bond",
          view: { position: [1.6, 3, 8.4], target: [1.6, 1.8, 0] },
        },
      ],
      legend: [L.C, L.O, L.N, L.H, [ATOM.water, "Hydrogen bond"], L.ring],
      takeaway:
        "Steam distillation carries off o-nitrophenol and leaves p-nitrophenol behind.",
      extra(kit) {
        const build = (x: number, y: number, para: boolean, size = 0.55) => {
          const group = kit.group([x, y, 0]);
          benzene(kit, { at: [0, 0, 0], size }, group);
          const corner = hexagon([0, 0, 0], size);
          const put = (
            text: string,
            color: string,
            r: number,
            place: V3,
            from: V3,
          ) => {
            kit
              .ion(text, color, r, group, text === "H" ? "#334155" : "#ffffff")
              .position.set(...place);
            bond(kit, group, undefined, 0.05).set(from, place);
            return place;
          };
          const o = put(
            "O",
            ATOM.O,
            0.23,
            corner(para ? 3 : 1, 2.05),
            corner(para ? 3 : 1),
          );
          const h = put(
            "H",
            ATOM.H,
            0.14,
            para ? [o[0] - 0.32, o[1] + 0.3, 0] : [o[0] + 0.42, o[1] + 0.12, 0],
            o,
          );
          const n = put("N", ATOM.N, 0.23, corner(0, 2.05), corner(0));
          const q = put(
            "O",
            ATOM.O,
            0.21,
            [n[0] + (para ? 0.42 : 0.12), n[1] + (para ? 0.36 : 0.52), 0],
            n,
          );
          put("O", ATOM.O, 0.21, [n[0] + 0.42, n[1] - 0.36, 0], n);
          return { group, h, q, x, y };
        };
        stand(kit, -3.7, "o-Nitrophenol", true, 1.4);
        stand(kit, 1.6, "p-Nitrophenol", false, 2.5);
        const free = [build(-4, 1.35, false), build(-3.5, 3.25, false)];
        const inner = free.map(({ group }) =>
          dots(kit, 3, ATOM.water, group, 0.05),
        );
        const chain = [
          build(-0.05, 1.9, true, 0.45),
          build(3.3, 1.55, true, 0.45),
        ];
        const link = dots(kit, 4, ATOM.water, undefined, 0.055);
        return ({ t }) => {
          free.forEach(({ group, h, q, x, y }, i) => {
            group.position.set(
              x + Math.sin(t * 0.9 + i * 2) * 0.12,
              y +
                Math.cos(t * 0.8 + i) * 0.1 +
                (i ? Math.sin(t * 0.5) * 0.12 : 0),
              0,
            );
            inner[i](h, q);
          });
          chain.forEach(({ group, x, y }, i) =>
            group.position.set(
              x,
              y + Math.sin(t * 0.8) * 0.03 * (i ? -1 : 1),
              0,
            ),
          );
          const [one, two] = chain;
          link(
            [
              one.group.position.x + one.q[0],
              one.group.position.y + one.q[1],
              0,
            ],
            [
              two.group.position.x + two.h[0],
              two.group.position.y + two.h[1],
              0,
            ],
          );
        };
      },
    }),
    mixed({
      id: "bromine",
      label: "Bromine water",
      final: 1,
      ...parts(kekule("r", ring, ["A"]), {
        atoms: {
          G: a("OH", [ring(0, 1.95)], { color: ATOM.O, r: 0.38 }),
          h2: a("H", [ring(2, 1.62)], { r: 0.15 }),
          h4: a("H", [ring(4, 1.62)], { r: 0.15 }),
          ...gains,
        },
        links: [
          ["r0", "G", "1"],
          ["r2", "h2", "1"],
          ["r4", "h4", "1"],
          ...swaps,
        ],
      }),
      glow: [
        ["r1", "10"],
        ["r3", "10"],
        ["r5", "10"],
      ],
      steps: [
        {
          f: 0,
          title: "No catalyst needed",
          text: "Phenol is so active that bromine water reacts at both ortho places and at para, all marked in gold.",
          equation: "C₆H₅OH + 3Br₂",
        },
        {
          f: 1,
          title: "A white solid at once",
          text: "Three bromine atoms enter the ring. 2,4,6-Tribromophenol settles as a white precipitate and the brown colour fades.",
          equation: "→ 2,4,6-Tribromophenol↓ + 3HBr",
        },
      ],
      legend: [L.C, L.O, L.H, L.Br, ["#FFC21A", "Active places"], L.bond],
      takeaway:
        "In CS₂, a solvent that does not help the ionisation, only one bromine enters.",
      extra(kit) {
        const X = 3.2;
        const { liquid } = kit.beaker([X, 0, 0], 0.95, 1.7, "#F0A03C", 1.2);
        const white = kit.material("#F8FAFC", { roughness: 0.7 });
        const flakes = Array.from({ length: 13 }, (_, i) =>
          kit.box([0.2, 0.12, 0.2], white, [
            X + Math.cos(i * 2.4) * (0.15 + 0.045 * i),
            0.14 + (i % 3) * 0.1,
            Math.sin(i * 2.4) * (0.15 + 0.045 * i),
          ]),
        );
        kit.label("Bromine water", [X, 2.05, 0], { steps: [0], tone: HUE.Br });
        kit.label("White precipitate", [X, 2.05, 0], { steps: [1] });
        return (_, u) => {
          const made = smooth(u, 0.4, 1);
          liquid.setColor(mixColor("#F0A03C", "#DCEBF5", made), 0.34);
          flakes.forEach((flake) => grow(flake, made));
        };
      },
    }),
  ],
});

export default function PhenolSubstitution() {
  return <Stage lab={lab} />;
}
