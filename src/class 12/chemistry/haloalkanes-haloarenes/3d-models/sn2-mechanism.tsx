"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  board,
  cycle,
  hill,
  rule,
} from "../../chemical-kinetics/3d-models/parts";
import { bond } from "../../biomolecules/3d-models/mol";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { ligand } from "../../organic/3d-models/groups";
import {
  ATOM,
  H,
  HUE,
  L,
  ME,
  mixed,
  NEW,
  processLab,
  R,
  reaction,
  stand,
  umbrella,
} from "../../organic/3d-models/shapes";

/** NCERT relative rates for R–Br. */
const CROWD = [
  { name: "CH₃Br", kind: "Methyl", rate: "30" },
  { name: "1°", kind: "Ethyl", rate: "1" },
  { name: "2°", kind: "Isopropyl", rate: "0.02" },
  { name: "3°", kind: "tert-Butyl", rate: "≈ 0" },
];

export const lab = processLab({
  title: "SN2: One Step from the Back",
  badge: "6.1, 6.3 & 6.5 · INVERSION",
  view: { position: [0.7, 3.8, 8.7], target: [0, 2.05, 0] },
  readouts: ({ go }, mode) =>
    mode === "crowding"
      ? CROWD.map(({ kind, rate }) => [`${kind} bromide`, `Rate ${rate}`])
      : [
          ["Rate law", "k[RX][Nu⁻]"],
          [
            "Configuration",
            go > 75 && mode === "attack"
              ? "Inverted"
              : "Changes to the mirror form",
          ],
        ],
  modes: [
    mixed({
      id: "attack",
      label: "Backside attack",
      final: 2,
      ...umbrella({
        nu: ["OH", ATOM.O],
        groups: [H, ["C₂H₅", R, 0.42], ME],
        leaving: ["Br", HUE.Br],
      }),
      pairs: [["Nu", [1, 0], "100"]],
      steps: [
        {
          f: 0,
          title: "The nucleophile lines up behind",
          text: "Bromine blocks one side of the carbon. OH⁻ must come from the opposite side, straight behind the C–Br bond.",
          equation: "OH⁻ + R–Br",
        },
        {
          f: 1,
          title: "Transition state",
          text: "The new bond is half formed and the old one is half broken. The other three groups lie flat in one plane. This lasts only for an instant.",
          equation: "[HO ··· C ··· Br]⁻",
        },
        {
          f: 2,
          title: "Turned inside out",
          text: "Bromide has left. The three groups have flipped over like an umbrella in the wind. This is Walden inversion.",
          equation: "HO–R + Br⁻",
        },
        {
          f: 2,
          title: "Why the rate has two terms",
          text: "Both OH⁻ and R–Br take part in the only step. Doubling either one doubles the rate.",
          equation: "Rate = k[R–Br][OH⁻]",
        },
      ],
      labels: [
        ["Leaving group", ["X", 0, 0.68], [0], HUE.Br],
        ["Nucleophile", ["Nu", 0, 0.66], [0], ATOM.O],
        ["Flat for an instant", [0, 4.1, 0], [1]],
      ],
      legend: [L.C, L.O, L.Br, L.R, L.pair, L.bond],
      takeaway:
        "SN2 has one step, no carbocation and always inverts the configuration at the attacked carbon.",
    }),
    reaction({
      id: "crowding",
      label: "Crowding",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.2, 3.6, 10.6], target: [0, 1.85, 0] },
      steps: [
        {
          f: 0,
          title: "More groups, less room",
          text: "Each CH₃ group (green carbon) sits on the carbon under attack. Watch how close OH⁻ can come.",
        },
        {
          f: 1,
          title: "The order of reactivity",
          text: "OH⁻ reaches a methyl halide easily. Three CH₃ groups close the way completely, so 3° halides do not react by SN2.",
          equation: "CH₃X > 1° > 2° > 3°",
        },
      ],
      legend: [L.C, L.O, L.Br, L.R, L.H],
      takeaway:
        "Steric hindrance slows SN2. Polar aprotic solvents such as acetone help it.",
      extra(kit) {
        const scenes = CROWD.map(({ name, rate }, k) => {
          const x = (k - 1.5) * 2.55;
          stand(kit, x, `${name} · rate ${rate}`, k === 0, 1.05);
          const group = kit.group([x + 0.1, 1.85, 0]);
          group.rotation.y = -0.35;
          group.scale.setScalar(0.88);
          const spots: V3[] = [
            [-0.28, 0.62, 0],
            [-0.28, -0.35, 0.58],
            [-0.28, -0.35, -0.58],
          ];
          kit.ion("C", ATOM.C, 0.26, group);
          kit.ion("Br", HUE.Br, 0.3, group).position.x = 0.82;
          bond(kit, group).set([0, 0, 0], [0.82, 0, 0]);
          spots.forEach((spot, i) => {
            const alkyl = i < k;
            const part = alkyl
              ? ligand(kit, "CH₃", R, 0.36, group)
              : kit.ion("H", ATOM.H, 0.15, group, "#334155");
            part.position.set(...spot);
            bond(kit, group).set([0, 0, 0], spot);
          });
          const near = [-0.62, -0.78, -1.0, -1.25][k];
          return {
            nucleophile: ligand(kit, "OH", ATOM.O, 0.36, group),
            near,
            k,
          };
        });
        return ({ t }) =>
          scenes.forEach(({ nucleophile, near, k }) => {
            const u = cycle(t + k * 0.2, 2.6, 0.3);
            nucleophile.position.x =
              near - 0.6 * Math.abs(Math.cos(Math.PI * u));
          });
      },
    }),
    reaction({
      id: "energy",
      label: "Energy",
      final: 2,
      atoms: {},
      links: [],
      view: { position: [0.2, 2.9, 8.8], target: [0, 2.05, 0] },
      steps: [
        {
          f: 0,
          title: "One climb",
          text: "The ball shows where the reaction is. It starts at the energy of the reactants.",
        },
        {
          f: 1,
          title: "One peak",
          text: "The top of the hill is the transition state with five groups around carbon. It cannot be isolated.",
        },
        {
          f: 2,
          title: "Straight down to products",
          text: "There is no valley on the way, because SN2 has no intermediate.",
        },
      ],
      legend: [
        ["#3B4A5E", "Energy of the system"],
        ["#F0A020", "Position on the path"],
        [NEW, "Eₐ"],
      ],
      takeaway:
        "One hill means one step. A lower hill means a faster reaction.",
      extra(kit) {
        const axes = board(kit, [-2.5, 0.5, 0], 5, 3, [
          "Reaction path",
          "Energy",
        ]);
        const track = hill(kit, axes, 5, 0.021, "#3B4A5E", {
          start: 45,
          peak: 125,
          end: 22,
        });
        rule(kit, "#94A3B8", axes)([0, 0.945, 0], [3.1, 0.945, 0]);
        const up = kit.arrow([0, 0, 0], [0, 1.62, 0], NEW, 0.045);
        axes.add(up);
        up.position.set(2.5, 0.945, 0.12);
        kit.label("Eₐ", [2.85, 1.75, 0.1], { parent: axes, tone: NEW });
        kit.label("R–X + Nu⁻", [0.6, 0.66, 0.1], { parent: axes });
        kit.label("R–Nu + X⁻", [4.3, 0.22, 0.1], { parent: axes });
        kit.label("Transition state", [3.6, 2.8, 0.1], {
          parent: axes,
          tone: "#C0222E",
        });
        return (_, u) => track.roll(0.03 + (u / 2) * 0.94);
      },
    }),
  ],
});

export default function Sn2Mechanism() {
  return <Stage lab={lab} about={ABOUT["sn2-mechanism"]} />;
}
