"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { add, bond, dots, grow } from "../../biomolecules/3d-models/mol";
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import {
  ATOM,
  L,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

interface Liquid {
  name: string;
  point: number;
  /** Balls of one molecule: text, colour, radius, place. */
  balls: [string, string, number, V3][];
  donor: boolean;
}
const LIGHT: Liquid[] = [
  {
    name: "Ethanol",
    point: 351,
    donor: true,
    balls: [
      ["C₂H₅", R, 0.36, [-0.6, -0.12, 0]],
      ["O", ATOM.O, 0.27, [0, 0, 0]],
      ["H", ATOM.H, 0.15, [0.08, 0.46, 0]],
    ],
  },
  {
    name: "Methoxymethane",
    point: 248,
    donor: false,
    balls: [
      ["CH₃", R, 0.32, [-0.55, -0.16, 0]],
      ["O", ATOM.O, 0.27, [0, 0.08, 0]],
      ["CH₃", R, 0.32, [0.55, -0.16, 0]],
    ],
  },
  {
    name: "Propane",
    point: 231,
    donor: false,
    balls: [
      ["CH₃", ATOM.C, 0.32, [-0.55, -0.16, 0]],
      ["CH₂", ATOM.C, 0.32, [0, 0.08, 0]],
      ["CH₃", ATOM.C, 0.32, [0.55, -0.16, 0]],
    ],
  },
];
const HEAVY: Liquid[] = [
  {
    name: "Butan-1-ol",
    point: 390,
    donor: true,
    balls: [
      ["C₄H₉", R, 0.42, [-0.68, -0.12, 0]],
      ["O", ATOM.O, 0.27, [0, 0, 0]],
      ["H", ATOM.H, 0.15, [0.08, 0.46, 0]],
    ],
  },
  {
    name: "Ethoxyethane",
    point: 308,
    donor: false,
    balls: [
      ["C₂H₅", R, 0.36, [-0.62, -0.16, 0]],
      ["O", ATOM.O, 0.27, [0, 0.08, 0]],
      ["C₂H₅", R, 0.36, [0.62, -0.16, 0]],
    ],
  },
];

const compare = (
  id: string,
  label: string,
  liquids: Liquid[],
  texts: [string, string][],
  takeaway: string,
) =>
  reaction({
    id,
    label,
    final: 1,
    still: true,
    atoms: {},
    links: [],
    view: { position: [0.4, 3.5, 11.2], target: [0.3, 1.9, 0] },
    steps: texts.map(([title, text], i) => ({
      f: Math.min(i, 1),
      title,
      text,
    })),
    legend: [
      L.O,
      L.H,
      L.R,
      [ATOM.water, "Hydrogen bond"],
      ["#E98A15", "Boiling point"],
    ],
    takeaway,
    extra(kit) {
      const gap = liquids.length === 3 ? 3.2 : 4;
      const stands = liquids.map(({ name, point, balls, donor }, k) => {
        const x = (k - (liquids.length - 1) / 2) * gap - 0.35;
        kit.shadow(x, 0, 3, 2.4);
        kit.cylinder(1.15, 0.14, kit.material(donor ? "#DCEBFB" : "#E2E8F0"), [
          x,
          0.08,
          0,
        ]);
        kit.label(name, [x, 0.34, 1.12]);
        gauge(
          kit,
          [x + 1.55, 0, 0.2],
          2.8,
          "#E98A15",
          0.16,
        )((point - 190) / 220);
        kit.label(`${point} K`, [x + 1.55, 3.1, 0.2], { tone: "#E98A15" });
        const groups = [0.85, 2, 3.15].map((y, i) => {
          const place: V3 = [x + (i % 2 ? 0.12 : -0.1), y, 0];
          const group = kit.group(place);
          balls.forEach(([text, color, r, spot], n) => {
            kit
              .ion(text, color, r, group, text === "H" ? "#334155" : "#ffffff")
              .position.set(...spot);
            if (n) bond(kit, group).set(balls[n - 1][3], spot);
          });
          return { group, place };
        });
        return {
          groups,
          donor,
          x,
          lines: [0, 1].map(() => dots(kit, 3, ATOM.water, undefined, 0.05)),
        };
      });
      return ({ t }) =>
        stands.forEach(({ groups, donor, x, lines }) => {
          const loose = donor ? 0.035 : 0.19;
          groups.forEach(({ group, place }, i) =>
            group.position.set(
              place[0] + Math.sin(t * 1.3 + i * 2 + x) * loose,
              place[1] + Math.cos(t * 1.1 + i * 2.6 + x) * loose * 0.6,
              0,
            ),
          );
          lines.forEach((line, i) =>
            line(
              add(groups[i].group.position.toArray(), [0.08, 0.46, 0]),
              groups[i + 1].group.position,
              donor,
            ),
          );
        });
    },
  });

export const lab = processLab({
  title: "Hydrogen Bonds and Boiling Points",
  badge: "5.1, 5.2 & 10.2 · PHYSICAL PROPERTIES",
  view: { position: [0.2, 3.1, 8.8], target: [0.1, 2.05, 0] },
  controls: [
    {
      id: "carbon",
      label: "Carbon atoms in the chain",
      min: 1,
      max: 6,
      step: 1,
      initial: 1,
      display: (v) => v.toFixed(0),
      modes: ["water"],
    },
  ],
  readouts: (v, mode) =>
    mode === "water"
      ? [
          [
            "Solubility in water",
            v.carbon < 4
              ? "Mixes in any amount"
              : v.carbon < 5
                ? "Falling"
                : "Low",
          ],
        ]
      : (mode === "ether" ? HEAVY : LIGHT).map(({ name, point }) => [
          name,
          `${point} K`,
        ]),
  modes: [
    compare(
      "boiling",
      "Boiling point",
      LIGHT,
      [
        [
          "Three molecules of similar mass",
          "Ethanol, methoxymethane and propane weigh almost the same, yet ethanol boils at a much higher temperature.",
        ],
        [
          "Only ethanol holds hands",
          "The hydrogen on oxygen links to the next molecule. These dotted hydrogen bonds must be broken before ethanol can boil. The other two have no O–H bond.",
        ],
      ],
      "Alcohols and phenols boil much higher than ethers, alkanes and haloalkanes of similar mass.",
    ),
    reaction({
      id: "water",
      label: "In water",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Small alcohols mix with water",
          text: "–OH forms hydrogen bonds with water in both directions, so methanol, ethanol and propanol mix in any amount.",
          set: { carbon: 1 },
        },
        {
          f: 1,
          title: "A long chain keeps water away",
          text: "The carbon chain cannot hydrogen bond. As it grows, water is pushed aside and solubility falls. Try the slider.",
          set: { carbon: 6 },
        },
      ],
      legend: [L.O, L.H, L.R, [ATOM.water, "Hydrogen bond"]],
      takeaway:
        "–OH likes water, the carbon chain does not. The balance decides solubility.",
      extra(kit) {
        const O: V3 = [0.9, 2.05, 0];
        const h: V3 = [1.55, 2.6, 0];
        kit.ion("O", ATOM.O, 0.36).position.set(...O);
        kit.ion("H", ATOM.H, 0.2, undefined, "#334155").position.set(...h);
        bond(kit).set(O, h);
        const chain = Array.from({ length: 6 }, (_, i) => {
          const spot: V3 = [0.1 - i * 0.74, 2.05 + (i % 2 ? 0.28 : -0.14), 0];
          const ball = kit.ion("C", R, 0.3);
          ball.position.set(...spot);
          return { ball, stick: bond(kit), spot };
        });
        const water = (place: V3, tips: [V3, V3]) => {
          const group = kit.group(place);
          kit.ion("O", ATOM.O, 0.3, group);
          tips.forEach((tip) => {
            kit.ion("H", ATOM.H, 0.17, group, "#334155").position.set(...tip);
            bond(kit, group).set([0, 0, 0], tip);
          });
          return { group, place };
        };
        const waters = [
          water(
            [2.75, 3.3, 0],
            [
              [0.45, 0.35, 0],
              [0.5, -0.25, 0],
            ],
          ),
          water(
            [1.6, 0.7, 0],
            [
              [-0.32, 0.5, 0],
              [0.5, -0.1, 0],
            ],
          ),
          water(
            [-1.3, 3.65, 0],
            [
              [0.4, 0.28, 0],
              [-0.42, 0.25, 0],
            ],
          ),
          water(
            [-2, 0.75, 0],
            [
              [0.42, -0.25, 0],
              [-0.4, -0.25, 0],
            ],
          ),
        ];
        const lines = [0, 1].map(() =>
          dots(kit, 4, ATOM.water, undefined, 0.055),
        );
        kit.label("Hydrogen bonds", [2.95, 2.2, 0], {
          steps: [0],
          tone: ATOM.water,
        });
        kit.label("Water stays away", [-1.6, 1.35, 0.3], {
          steps: [1],
          tone: R,
        });
        kit.shadow(0, 0, 7.4, 2.6);
        return ({ t, v }) => {
          chain.forEach(({ ball, stick, spot }, i) => {
            const size = Math.min(1, Math.max(0, v.carbon - i));
            grow(ball, size);
            stick.set(i ? chain[i - 1].spot : O, spot, size > 0.5);
          });
          waters.forEach(({ group, place }, i) => {
            const push = i > 1 ? Math.max(0, v.carbon - 2) * 0.1 : 0;
            group.position.set(
              place[0] + Math.sin(t + i * 2) * 0.05,
              place[1] +
                Math.cos(t * 1.2 + i) * 0.05 +
                (i === 2 ? push : i === 3 ? -push * 0.5 : 0),
              0,
            );
          });
          lines[0](h, waters[0].group.position);
          lines[1](add(waters[1].group.position.toArray(), [-0.32, 0.5, 0]), O);
        };
      },
    }),
    compare(
      "ether",
      "Alcohol and ether",
      HEAVY,
      [
        [
          "Two isomers of C₄H₁₀O",
          "Butan-1-ol and ethoxyethane have the same formula and the same mass.",
        ],
        [
          "82 K apart",
          "The alcohol has O–H and forms hydrogen bonds with itself. An ether molecule has no O–H to give, so its molecules separate easily. It can still accept a hydrogen bond from water.",
        ],
      ],
      "Ethers boil near alkanes of the same mass, but dissolve in water about as well as the isomeric alcohols.",
    ),
  ],
});

export default function HydrogenBonds() {
  return <Stage lab={lab} about={ABOUT["hydrogen-bonds"]} />;
}
