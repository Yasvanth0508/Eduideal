"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  hexagon,
  HUE,
  kekule,
  L,
  METAL,
  mixed,
  parts,
  processLab,
  type Parts,
  type Tag,
} from "../../organic/3d-models/shapes";

interface Side {
  /** A single alkyl ball, or a whole benzene ring when missing. */
  ball?: Tag;
}
/** Two groups lose their halogens to the metal and join each other. */
const couple = (options: {
  id: string;
  label: string;
  sides: [Side, Side];
  halogen: Tag;
  metal: Tag;
  pairs: boolean;
  texts: [string, string, string];
  equation: string;
  product: string;
  takeaway: string;
}) => {
  const { sides, halogen, metal, pairs: ionic } = options;
  const build = (k: 0 | 1): Parts => {
    const way = k ? 1 : -1;
    const { ball } = sides[k];
    const reach = ball ? 0 : 0.8;
    const wide = ball ? 2.25 : 2.8;
    const centre = [wide, wide - 0.5, ball ? 0.72 : 1.55];
    const hub = centre.map((x) => at(way * x, 0.35));
    const halide = [
      at(way * (wide - 1.25 - reach), 0.35),
      at(way * 0.62, -0.75),
      at(way * 1.7, -1.35),
    ];
    const anchor = ball ? `m${k}` : `r${k}${k ? 3 : 0}`;
    const body = ball
      ? {
          atoms: {
            [anchor]: a(ball[0], hub, { color: ball[1], r: ball[2] ?? 0.46 }),
          },
          links: [] as Parts["links"],
        }
      : kekule(
          `r${k}`,
          hub.map((place) => hexagon(place, 0.8)),
          ["A"],
        );
    return parts(body, {
      atoms: {
        [`X${k}`]: a(halogen[0], halide, {
          color: halogen[1],
          r: 0.38,
          charge: ionic ? "  -" : undefined,
        }),
        [`M${k}`]: a(
          metal[0],
          [at(way * 0.75, -1.5), at(way * 1.35, -1.25), at(way * 2.6, -1.35)],
          {
            color: metal[1],
            r: 0.38,
            charge: ionic ? "  +" : undefined,
          },
        ),
      },
      links: [
        [anchor, `X${k}`, "1.0"],
        [`X${k}`, `M${k}`, ionic ? "0.0" : "0.1"],
      ],
    });
  };
  const first = sides[0].ball ? "m0" : "r00";
  const second = sides[1].ball ? "m1" : "r13";
  return mixed({
    id: options.id,
    label: options.label,
    final: 2,
    ...parts(build(0), build(1), {
      atoms: {},
      links: [[first, second, "001", GOLD]],
    }),
    steps: [
      { f: 0, title: "Two halides and a metal", text: options.texts[0] },
      { f: 1, title: "The metal takes the halogens", text: options.texts[1] },
      {
        f: 2,
        title: options.product,
        text: options.texts[2],
        equation: options.equation,
      },
    ],
    labels: [
      [
        "New C–C bond",
        at(sides[0].ball && !sides[1].ball ? 0.1 : 0, 1.2),
        [2],
        GOLD,
      ],
    ],
    legend: [
      ...(sides.some(({ ball }) => ball) ? [L.R] : []),
      ...(sides.some(({ ball }) => !ball) ? [L.C] : []),
      [halogen[1], halogen[0] === "I" ? "Iodine" : "Bromine"],
      [metal[1], metal[0] === "Cu" ? "Copper" : "Sodium"],
      [GOLD, "New C–C bond"],
    ],
    takeaway: options.takeaway,
  });
};
const sodium: Tag = ["Na", METAL.Na];
const bromine: Tag = ["Br", HUE.Br];
const ethyl: Side = { ball: ["C₂H₅", "#3E7D5A", 0.5] };

export const lab = processLab({
  title: "Joining Carbon Groups with a Metal",
  badge: "8.2 & 9.4 · WURTZ, FITTIG, ULLMANN",
  view: { position: [0.1, 3.1, 9], target: [0, 2.05, 0] },
  readouts: (_, mode) => [
    [
      "Joins",
      {
        wurtz: "Alkyl + alkyl",
        mixed: "Aryl + alkyl",
        fittig: "Aryl + aryl",
        ullmann: "Aryl + aryl",
      }[mode] ?? "",
    ],
    ["Metal", mode === "ullmann" ? "Copper, heated" : "Sodium in dry ether"],
  ],
  modes: [
    couple({
      id: "wurtz",
      label: "Wurtz",
      sides: [ethyl, ethyl],
      halogen: bromine,
      metal: sodium,
      pairs: true,
      texts: [
        "Two bromoethane molecules face each other. Two sodium atoms wait below, in dry ether.",
        "Each sodium gives an electron and pulls bromine away as bromide.",
        "The two ethyl groups join. The new chain has twice as many carbons.",
      ],
      equation: "2C₂H₅Br + 2Na → C₂H₅–C₂H₅ + 2NaBr",
      product: "Butane",
      takeaway:
        "Use two identical halides. Two different ones give a mixture of three alkanes.",
    }),
    couple({
      id: "mixed",
      label: "Wurtz–Fittig",
      sides: [{}, { ball: ["CH₃", ATOM.C, 0.44] }],
      halogen: bromine,
      metal: sodium,
      pairs: true,
      texts: [
        "Bromobenzene is on the left and bromomethane on the right.",
        "Sodium removes bromine from both.",
        "The ring and the CH₃ group join to give toluene.",
      ],
      equation: "C₆H₅Br + CH₃Br + 2Na → C₆H₅–CH₃ + 2NaBr",
      product: "Toluene",
      takeaway: "Wurtz–Fittig joins an aryl group with an alkyl group.",
    }),
    couple({
      id: "fittig",
      label: "Fittig",
      sides: [{}, {}],
      halogen: bromine,
      metal: sodium,
      pairs: true,
      texts: [
        "Two bromobenzene molecules are treated with sodium in dry ether.",
        "Sodium removes both bromine atoms.",
        "The two rings join directly and give biphenyl.",
      ],
      equation: "2C₆H₅Br + 2Na → C₆H₅–C₆H₅ + 2NaBr",
      product: "Biphenyl",
      takeaway: "Fittig joins two aryl groups.",
    }),
    couple({
      id: "ullmann",
      label: "Ullmann",
      sides: [{}, {}],
      halogen: ["I", HUE.I],
      metal: ["Cu", METAL.Cu],
      pairs: false,
      texts: [
        "Iodobenzene is heated with copper powder. Iodine is used because the C–I bond is the weakest.",
        "Copper takes iodine from both rings.",
        "Again biphenyl is formed, this time with copper(I) iodide.",
      ],
      equation: "2C₆H₅I + 2Cu → C₆H₅–C₆H₅ + 2CuI",
      product: "Biphenyl",
      takeaway: "Ullmann uses copper and heat instead of sodium.",
    }),
  ],
});

export default function WurtzCoupling() {
  return <Stage lab={lab} about={ABOUT["wurtz-coupling"]} />;
}
