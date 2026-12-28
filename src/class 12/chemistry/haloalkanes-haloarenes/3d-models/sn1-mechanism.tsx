"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { board, climb, hill } from "../../chemical-kinetics/3d-models/parts";
import {
  a,
  around,
  at,
  ATOM,
  H,
  L,
  ME,
  mixed,
  NEW,
  parts,
  processLab,
  R,
  reaction,
  stand,
  type Tag,
} from "../../organic/3d-models/shapes";

/** Energy with a valley between two peaks, for a reaction with an intermediate. */
const twoPeaks = (u: number) =>
  u < 0.5
    ? climb(u * 2, { start: 40, peak: 122, end: 88 })
    : climb((u - 0.5) * 2, { start: 88, peak: 104, end: 24 });
const onePeak = (u: number) => climb(u, { start: 40, peak: 112, end: 24 });

/** Planar cation attacked from the left or from the right. */
const face = (id: string, x: number, side: -1 | 1) => {
  const groups: Tag[] = [H, ["C₂H₅", R, 0.38], ME];
  const slots = (lean: number) => around(x + lean, 0.9);
  const flat = slots(0);
  const bent = slots(-side * 0.38);
  const start = slots(-0.38);
  return {
    atoms: {
      [`${id}C`]: a("C", [at(x, 0)], { r: 0.32, charge: " + " }),
      [`${id}X`]: a("Br", [at(x + 1.2, 0), at(x + 1.45, 1.35), 0], {
        r: 0.36,
        charge: " - ",
      }),
      [`${id}O`]: a(
        "OH",
        [0, at(x + side * 1.35, -0.1), at(x + side * 1.15, 0)],
        {
          color: ATOM.O,
          r: 0.34,
          charge: " - ",
        },
      ),
      ...Object.fromEntries(
        groups.map(([text, color, r], i) => [
          `${id}${i}`,
          a(text, [start[i], flat[i], bent[i]], {
            color,
            r: (r ?? 0.3) * 0.92,
          }),
        ]),
      ),
    },
    links: [
      [`${id}C`, `${id}X`, "100"],
      [`${id}C`, `${id}O`, "0.1", NEW],
      ...[0, 1, 2].map((i): [string, string, string] => [
        `${id}C`,
        `${id}${i}`,
        "1",
      ]),
    ] as [string, string, string, string?][],
  };
};

export const lab = processLab({
  title: "SN1: First Leave, Then Join",
  badge: "6.4, 6.5 & 6.8 · CARBOCATION",
  view: { position: [0.5, 3.2, 8.8], target: [0, 2.05, 0] },
  readouts: ({ go }, mode) =>
    mode === "energy"
      ? [
          ["SN1", "Two steps, one intermediate"],
          ["SN2", "One step, no intermediate"],
        ]
      : [
          ["Rate law", "k[RX]"],
          [
            "Now",
            go < 25
              ? "Reactant"
              : go < 75
                ? "Carbocation"
                : mode === "faces"
                  ? "Racemic mixture"
                  : "Alcohol",
          ],
        ],
  modes: [
    reaction({
      id: "steps",
      label: "Two steps",
      final: 2,
      atoms: {
        C: a("C", [at(-0.4, 0)], { r: 0.38, charge: " + " }),
        A: a("CH₃", [at(-0.75, 1.25), at(-0.4, 1.35), at(-0.05, 1.25)], {
          color: R,
          r: 0.42,
        }),
        B: a(
          "CH₃",
          [at(-1.35, -0.65, 0.75), at(-1.3, -0.65, 0.6), at(-1, -0.65, 0.8)],
          { color: R, r: 0.42 },
        ),
        D: a(
          "CH₃",
          [at(-0.75, -0.7, -0.9), at(0.35, -0.75, -0.6), at(0.35, -0.7, -0.9)],
          { color: R, r: 0.42 },
        ),
        X: a("Br", [at(1.05, 0), at(2.7, 0.95), at(2.9, 1.05)], {
          r: 0.42,
          charge: " --",
        }),
        O: a("OH", [at(-3.4, -0.4), at(-2.9, 0), at(-1.85, 0.05)], {
          color: ATOM.O,
          r: 0.38,
          charge: "-- ",
        }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "D", "1"],
        ["C", "X", "100"],
        ["C", "O", "001", NEW],
      ],
      glow: [["C", "010"]],
      steps: [
        {
          f: 0,
          title: "A crowded 3° halide",
          text: "Three CH₃ groups leave no room for an attack from behind. The reaction has to find another way.",
          equation: "(CH₃)₃C–Br",
        },
        {
          f: 1,
          title: "Step 1 · slow",
          text: "Bromide leaves on its own. A flat carbocation remains, helped by its three CH₃ groups. A polar protic solvent surrounds both ions and keeps them apart.",
          equation: "(CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻",
        },
        {
          f: 2,
          title: "Step 2 · fast",
          text: "OH⁻ bonds to the positive carbon at once. This step is fast, so [OH⁻] does not change the rate.",
          equation: "(CH₃)₃C⁺ + OH⁻ → (CH₃)₃C–OH",
        },
      ],
      labels: [
        ["Flat 3° carbocation", ["C", 1.35, 0.32], [1], "#C0222E"],
        ["Waits its turn", ["O", 0, 0.65], [0], ATOM.O],
      ],
      legend: [L.C, L.R, L.Br, L.O, ["#C0222E", "Positive charge"], L.bond],
      takeaway:
        "Carbocation stability sets the speed: 3° > 2° > 1° > CH₃⁺. Allylic and benzylic halides are also fast.",
    }),
    mixed({
      id: "faces",
      label: "Two faces",
      final: 2,
      ...parts(face("l", -2.1, -1), face("r", 2, 1)),
      view: { position: [0.6, 3.8, 9.7], target: [0, 1.95, 0] },
      steps: [
        {
          f: 0,
          title: "Two identical molecules",
          text: "Both start with the same arrangement of four different groups around carbon.",
        },
        {
          f: 1,
          title: "Both become flat",
          text: "When bromide leaves, the carbocation is planar. Its left and right faces are now alike.",
        },
        {
          f: 2,
          title: "Attack from either side",
          text: "On the left OH⁻ came from behind and the configuration is inverted. On the right it came from the front and the configuration is kept.",
          equation: "Inversion + retention = racemisation",
        },
      ],
      legend: [L.C, L.H, L.R, L.Br, L.O, L.bond],
      takeaway:
        "SN1 at a chiral carbon gives both mirror forms. A 50 : 50 mixture is called racemic and is optically inactive.",
      extra(kit) {
        stand(kit, -2.1, "Inversion", false, 1.6);
        stand(kit, 2, "Retention", false, 1.6);
        return () => undefined;
      },
    }),
    reaction({
      id: "energy",
      label: "SN1 and SN2 energy",
      final: 2,
      atoms: {},
      links: [],
      view: { position: [0.2, 2.9, 8.8], target: [0, 2.05, 0] },
      steps: [
        {
          f: 0,
          title: "Two different roads",
          text: "The red road is SN1 and the grey road is SN2. Both lead from reactants to products.",
        },
        {
          f: 1,
          title: "A valley in the middle",
          text: "SN1 has two peaks. The valley between them is the carbocation, a real intermediate that lives for a short time.",
        },
        {
          f: 2,
          title: "The first peak decides",
          text: "The higher peak is the slow step. For SN1 this is the loss of the halide, so only [RX] is in the rate law.",
          equation: "SN1: k[RX] · SN2: k[RX][Nu⁻]",
        },
      ],
      legend: [
        ["#C0222E", "SN1"],
        ["#64748B", "SN2"],
        ["#F0A020", "Position on the path"],
      ],
      takeaway: "Two peaks and a valley mean two steps and an intermediate.",
      extra(kit) {
        const axes = board(kit, [-2.5, 0.5, 0], 5, 3, [
          "Reaction path",
          "Energy",
        ]);
        const levels = { start: 40, peak: 122, end: 24 };
        const slow = hill(
          kit,
          axes,
          5,
          0.021,
          "#C0222E",
          levels,
          twoPeaks,
          0.08,
        );
        const single = hill(kit, axes, 5, 0.021, "#94A3B8", levels, onePeak, 0);
        kit.label("Slow step", [1.25, 2.95, 0.1], {
          parent: axes,
          tone: "#C0222E",
        });
        kit.label("Carbocation", [2.45, 1.45, 0.15], {
          parent: axes,
          tone: "#C0222E",
        });
        kit.label("SN2", [3.35, 2.25, 0.1], { parent: axes, tone: "#64748B" });
        return (_, u) => {
          slow.roll(0.03 + (u / 2) * 0.94);
          single.roll(0.03 + (u / 2) * 0.94);
        };
      },
    }),
  ],
});

export default function Sn1Mechanism() {
  return <Stage lab={lab} about={ABOUT["sn1-mechanism"]} />;
}
