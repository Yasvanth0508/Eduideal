"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth, wrap } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  columns,
  GOLD,
  L,
  mixed,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

/** Order of reactivity from the lesson. Heights show order only. */
const ORDER = [
  { name: "HCHO", color: "#C0222E" },
  { name: "CH₃CHO", color: "#E0662A" },
  { name: "C₂H₅CHO", color: "#E98A15" },
  { name: "CH₃COCH₃", color: "#5B8AC4" },
  { name: "CH₃COC₂H₅", color: "#64748B" },
];

export const lab = processLab({
  title: "Nucleophilic Addition to C=O",
  badge: "6.1, 6.2 · THE KEY REACTION",
  view: { position: [0.1, 3.1, 8.8], target: [0, 2.15, 0] },
  modes: [
    reaction({
      id: "mechanism",
      label: "Mechanism",
      final: 3,
      atoms: {
        A: a(
          "R",
          [
            at(-0.9, -1.05, 0.5),
            at(-0.75, -1.1, 0.5),
            at(-0.4, -1.1, 0.6),
            at(-0.4, -1.1, 0.6),
          ],
          { color: R, r: 0.42 },
        ),
        B: a(
          "R′",
          [
            at(-0.9, 0.75, -0.6),
            at(-0.6, 0.9, -0.6),
            at(-0.1, 1.15, -0.4),
            at(-0.1, 1.15, -0.4),
          ],
          { color: R, r: 0.42 },
        ),
        C: a("C", [at(-0.2, 0)], { r: 0.42 }),
        O: a("O", [at(1.2, 0), at(1.2, 0), at(1.15, -0.15), at(1.15, -0.15)], {
          r: 0.4,
          charge: "  - ",
        }),
        N: a("Nu", [at(-3, 0.2), at(-1.85, 0.05), at(-1.5, 0), at(-1.5, 0)], {
          color: GOLD,
          r: 0.42,
          charge: "--  ",
        }),
        H: a("H", [0, 0, at(2.9, 1.1), at(1.85, 0.5)], {
          r: 0.24,
          charge: "  + ",
        }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "2211"],
        ["N", "C", "0.11", NEW],
        ["O", "H", "0001", NEW],
      ],
      pairs: [
        ["N", [1, 0], "1100"],
        ["O", [0.4, -0.9], "0010"],
      ],
      steps: [
        {
          f: 0,
          title: "A nucleophile comes near",
          text: "It has a lone pair and looks for a positive place. The flat C=O group is open on both sides.",
          equation: "Nu⁻ + R–CO–R′",
        },
        {
          f: 1,
          title: "It attacks carbon",
          text: "The lone pair points at the slightly positive carbon.",
        },
        {
          f: 2,
          title: "A tetrahedral ion forms",
          text: "The π pair moves to oxygen. Carbon changes from flat sp² to tetrahedral sp³. This step is slow.",
          equation: "Alkoxide ion, C–O⁻",
        },
        {
          f: 3,
          title: "Oxygen takes H⁺",
          text: "The addition product is ready. This step is fast.",
          equation: "R–C(OH)(Nu)–R′",
        },
      ],
      legend: [
        [GOLD, "Nucleophile"],
        L.R,
        L.C,
        L.O,
        ["#FACC15", "Lone pair"],
        L.bond,
      ],
      takeaway:
        "First the nucleophile adds to carbon, then H⁺ adds to oxygen. HCN, NaHSO₃, RMgX and alcohols all follow this path.",
    }),
    mixed({
      id: "crowding",
      label: "Aldehyde or ketone?",
      final: 2,
      atoms: {
        ...Object.fromEntries(
          (
            [
              ["a", -2.55, "H", "H"],
              ["b", 0, "CH₃", "H"],
              ["c", 2.55, "CH₃", "CH₃"],
            ] as const
          ).flatMap(([id, x, left, right]) => {
            const group = (text: string, side: number) =>
              a(
                text,
                [at(x + side * 0.72, text === "H" ? 0.35 : 0.3, 0.45)],
                text === "H" ? { r: 0.24 } : { color: R, r: 0.48 },
              );
            return [
              [`${id}C`, a("C", [at(x, 0)], { r: 0.38 })],
              [`${id}O`, a("O", [at(x, -1.25)], { r: 0.34 })],
              [`${id}L`, group(left, -1)],
              [`${id}R`, group(right, 1)],
            ];
          }),
        ),
      },
      links: ["a", "b", "c"].flatMap((id): [string, string, string][] => [
        [`${id}C`, `${id}O`, "2"],
        [`${id}C`, `${id}L`, "1"],
        [`${id}C`, `${id}R`, "1"],
      ]),
      steps: [
        {
          f: 0,
          title: "Methanal, ethanal, propanone",
          text: "They have zero, one and two alkyl groups on the carbonyl carbon.",
        },
        {
          f: 1,
          title: "Alkyl groups block the way",
          text: "The gold nucleophile reaches methanal easily. In propanone two CH₃ groups stand in its path and push it back.",
          equation: "Steric effect",
        },
        {
          f: 2,
          title: "They also push electrons",
          text: "CH₃ groups give electrons to carbon, so carbon becomes less positive and attracts nucleophiles less.",
          equation: "HCHO > CH₃CHO > CH₃COCH₃",
        },
      ],
      legend: [[GOLD, "Nucleophile"], L.C, L.O, [R, "Alkyl group"], L.H],
      takeaway:
        "Aldehydes react faster than ketones for two reasons: less crowding and a more positive carbon.",
      labels: [
        ["Fast", at(-2.55, -1.85), [1, 2], NEW],
        ["Medium", at(0, -1.85), [1, 2], GOLD],
        ["Slow", at(2.55, -1.85), [1, 2], "#C0222E"],
      ],
      extra(kit, scene) {
        const runs = [
          { x: -2.55, low: 0.52, speed: 0.5 },
          { x: 0, low: 0.78, speed: 0.4 },
          { x: 2.55, low: 1.22, speed: 0.34 },
        ].map((run) => ({ ...run, ball: kit.ion("Nu", GOLD, 0.32, scene) }));
        return ({ t }, u) =>
          runs.forEach(({ x, low, speed, ball }) => {
            const s = wrap(t * speed);
            const near = u < 0.5 ? 0 : Math.sin(s * Math.PI);
            ball.position.set(x, 2.2 + 1.5 - (1.5 - low) * near, 0.3);
            grow(ball, 1);
          });
      },
    }),
    reaction({
      id: "order",
      label: "Order of reactivity",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.6, 9.8], target: [0, 1.9, 0] },
      steps: [
        {
          f: 0,
          title: "From fastest to slowest",
          text: "The bars show the order only, not measured values. More and larger alkyl groups make addition slower.",
        },
        {
          f: 1,
          title: "Special cases",
          text: "Benzaldehyde is less reactive than ethanal, because the ring shares electrons with C=O. Groups such as –NO₂ pull electrons away and make the carbon more reactive.",
        },
      ],
      legend: [
        ["#C0222E", "Most reactive"],
        ["#64748B", "Least reactive"],
      ],
      takeaway: "Methanal is the most reactive carbonyl compound.",
      extra(kit) {
        const show = columns(
          kit,
          ORDER.map(({ name, color }, i) => ({
            name,
            color,
            value: ["1st", "2nd", "3rd", "4th", "5th"][i],
            share: 0.94 - i * 0.18,
          })),
          { gap: 1.55, height: 2.9, radius: 0.36 },
        );
        return ({ t }) => show(smooth(t, 0, 1.3));
      },
    }),
  ],
});

export default function NucleophilicAddition() {
  return <Stage lab={lab} about={ABOUT["nucleophilic-addition"]} />;
}
