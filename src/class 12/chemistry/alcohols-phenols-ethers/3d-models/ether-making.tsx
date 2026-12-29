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
  HEAT,
  hotplate,
  HUE,
  L,
  ME,
  METAL,
  mixed,
  NEW,
  parts,
  processLab,
  R,
  reaction,
  umbrella,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Making Ethers",
  badge: "10.1 · DEHYDRATION AND WILLIAMSON",
  view: { position: [0.2, 3.2, 9.7], target: [0, 2.1, 0] },
  readouts: (_, mode) => [
    [
      "Path",
      { dehydration: "SN2", williamson: "SN2", wrong: "Elimination" }[mode] ??
        "",
    ],
    [
      "Product",
      {
        dehydration: "Ethoxyethane",
        williamson: "2-Methoxy-2-methylpropane",
        wrong: "2-Methylpropene, no ether",
      }[mode] ?? "",
    ],
  ],
  modes: [
    mixed({
      id: "dehydration",
      label: "From ethanol",
      final: 3,
      ...(() => {
        const base = umbrella({
          nu: ["O", ATOM.O, 0.34],
          groups: [ME, H, H],
          leaving: ["OH₂", ATOM.water, 0.42],
          charges: ["  + ", "+   "],
        });
        base.atoms.X = {
          ...base.atoms.X,
          at: [at(1.4, 0), at(1.75, 0), at(2.9, 0.6), at(2.9, 0.6)],
        };
        return parts(base, {
          atoms: {
            E: a(
              "C₂H₅",
              [at(-3.45, 0.95), at(-2.6, 0.95), at(-2.2, 0.95), at(-2.2, 0.85)],
              { color: R, r: 0.46 },
            ),
            k: a(
              "H",
              [
                at(-3.1, -0.65),
                at(-1.95, -0.65),
                at(-1.75, -0.65),
                at(2.1, -0.75),
              ],
              { r: 0.2, charge: "   +" },
            ),
          },
          links: [
            ["Nu", "E", "1"],
            ["Nu", "k", "1110"],
          ],
        });
      })(),
      steps: [
        {
          f: 0,
          title: "One ethanol is protonated",
          text: "At 413 K conc. H₂SO₄ gives H⁺ to one ethanol molecule. Its –OH becomes –OH₂⁺, a good leaving group.",
          equation: "C₂H₅–OH₂⁺ + C₂H₅–OH",
        },
        {
          f: 1,
          title: "A second ethanol attacks",
          text: "The oxygen of the second molecule comes in from the back while water leaves from the front.",
        },
        {
          f: 2,
          title: "Water has gone",
          text: "Oxygen now holds two ethyl groups and one extra hydrogen.",
        },
        {
          f: 3,
          title: "Ether",
          text: "H⁺ is lost and the acid is free again.",
          equation: "2C₂H₅OH → C₂H₅–O–C₂H₅ + H₂O",
        },
      ],
      legend: [L.C, L.R, L.O, L.water, L.H, L.bond],
      takeaway:
        "413 K gives the ether, 443 K gives ethene. Only 1° alcohols work, because bulky ones eliminate instead.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.2);
        kit.label("413 K", [1.75, 0.25, 0.5], { tone: HEAT });
        return () => heat(0.7);
      },
    }),
    mixed({
      id: "williamson",
      label: "Williamson",
      final: 2,
      ...parts(
        umbrella({
          nu: ["O", ATOM.O, 0.36],
          groups: [H, H, H],
          leaving: ["Br", HUE.Br],
          x: 0.5,
        }),
        {
          atoms: {
            T: a("(CH₃)₃C", [at(-3.55, 0.1), at(-2.55, 0.1), at(-2.2, 0.1)], {
              color: R,
              r: 0.62,
            }),
            N: a("Na", [at(-2.6, -1.3), at(-0.4, -1.75), at(2.7, -0.95)], {
              r: 0.36,
              charge: "+",
            }),
          },
          links: [["T", "Nu", "1"]],
        },
      ),
      pairs: [["Nu", [1, 0], "100"]],
      steps: [
        {
          f: 0,
          title: "Alkoxide and a small halide",
          text: "Sodium tert-butoxide is bulky, but bromomethane is small and open to attack.",
          equation: "(CH₃)₃C–O⁻Na⁺ + CH₃–Br",
        },
        {
          f: 1,
          title: "Backside attack",
          text: "Oxygen pushes in from the back and bromide leaves from the front. This is SN2.",
        },
        {
          f: 2,
          title: "A mixed ether",
          text: "The new C–O bond joins the two halves. NaBr is left.",
          equation: "(CH₃)₃C–O–CH₃ + NaBr",
        },
      ],
      legend: [L.R, L.O, L.C, L.H, L.Br, [METAL.Na, "Sodium ion"], L.bond],
      takeaway:
        "Put the bulky group on the alkoxide and keep the halide methyl or primary.",
    }),
    reaction({
      id: "wrong",
      label: "The wrong pair",
      final: 2,
      atoms: {
        C: a("C", [at(0.9, 0)], { r: 0.38 }),
        X: a("Br", [at(2.25, 0.45), at(2.55, 0.6), at(3.2, 1.35)], {
          r: 0.4,
          charge: "  -",
        }),
        A: a("CH₃", [at(1.15, 1.4), at(1, 1.4), at(0.95, 1.4)], {
          color: R,
          r: 0.42,
        }),
        B: a("CH₃", [at(1.35, -1.25), at(1.5, -1.2), at(1.7, -1.1)], {
          color: R,
          r: 0.42,
        }),
        D: a("CH₂", [at(-0.4, -0.35)], { color: R, r: 0.42 }),
        H: a("H", [at(-1.25, 0.15), at(-1.5, 0.45), at(-2.05, 1.15)], {
          r: 0.21,
        }),
        O: a("O", [at(-2.6, 0.95), at(-2.3, 0.9), at(-2.65, 1.3)], {
          r: 0.34,
          charge: "-- ",
        }),
        E: a("C₂H₅", [at(-3.55, 0.35), at(-3.25, 0.3), at(-3.6, 0.75)], {
          color: "#B4532A",
          r: 0.46,
        }),
      },
      links: [
        ["C", "X", "1.0"],
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "D", "1.2"],
        ["D", "H", "1.0"],
        ["E", "O", "1"],
        ["O", "H", "0.1", NEW],
      ],
      glow: [["C", "100"]],
      steps: [
        {
          f: 0,
          title: "A 3° halide is blocked",
          text: "Now the bulky group is on the halide. Three groups guard the gold carbon and ethoxide cannot reach it.",
          equation: "C₂H₅O⁻ + (CH₃)₃C–Br",
        },
        {
          f: 1,
          title: "It takes hydrogen instead",
          text: "Ethoxide is also a strong base. It pulls hydrogen from a CH₃ group on the outside.",
        },
        {
          f: 2,
          title: "An alkene, not an ether",
          text: "A double bond forms and bromide leaves. No ether is made.",
          equation: "(CH₃)₂C=CH₂ + C₂H₅OH + Br⁻",
        },
      ],
      legend: [
        [GOLD, "Blocked carbon"],
        L.R,
        L.O,
        ["#B4532A", "Ethyl of ethoxide"],
        L.H,
        L.Br,
      ],
      takeaway: "A 3° halide with an alkoxide gives elimination.",
    }),
  ],
});

export default function EtherMaking() {
  return <Stage lab={lab} about={ABOUT["ether-making"]} />;
}
