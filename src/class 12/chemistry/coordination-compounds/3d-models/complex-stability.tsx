"use client";

import React from "react";
import { ligand } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond, mix } from "../../biomolecules/3d-models/mol";
import { ARM, arms, DIRS, LIG, M } from "../../inorganic/3d-models/complex";
import {
  a,
  at,
  columns,
  mixed,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const WAYS: [number, number][] = [
  [0, 1.2],
  [1.25, 0],
  [0, -1.2],
  [-1.25, 0],
];
const CX = -1.75;
const WAIT: V3[] = [
  at(-3.5, 1.55),
  at(0.2, 1.55),
  at(0.2, -1.5),
  at(-3.5, -1.5),
];
/** log K for the four steps, Cu2+ with ammonia. */
const LOGK = [4.0, 3.2, 2.7, 2.0];

export const lab = processLab({
  title: "Stability of Complexes",
  badge: "10.11, 3.2 · K AND β",
  view: { position: [0.1, 3.3, 9.4], target: [0, 2.1, 0] },
  readouts: (_, mode) =>
    mode === "steps"
      ? [
          ["log β = 4.0 + 3.2 + 2.7 + 2.0", "11.9"],
          ["β = K₁ × K₂ × K₃ × K₄", "about 8 × 10¹¹"],
        ]
      : [
          ["log β of [Ni(NH₃)₆]²⁺", "8.6"],
          ["log β of [Ni(en)₃]²⁺", "18.3"],
        ],
  modes: [
    mixed({
      id: "steps",
      label: "Stepwise formation",
      final: 4,
      atoms: {
        M: a("Cu", [at(CX, 0)], { color: M.Cu[1], r: 0.5 }),
        ...Object.fromEntries(
          WAYS.map(([x, y], i) => [
            `L${i}`,
            a(
              "NH₃",
              [0, 1, 2, 3, 4].map((f) => (f > i ? at(CX + x, y) : WAIT[i])),
              { color: LIG.NH3[1], r: 0.38 },
            ),
          ]),
        ),
      },
      links: WAYS.map((_, i): [string, string, string, string] => [
        "M",
        `L${i}`,
        [0, 1, 2, 3, 4].map((f) => (f > i ? "1" : "0")).join(""),
        NEW,
      ]),
      steps: [
        {
          f: 0,
          title: "Ligands join one at a time",
          text: "Four ammonia molecules wait around one Cu²⁺ ion.",
          equation: "Cu²⁺ + 4NH₃",
        },
        {
          f: 1,
          title: "First ligand: K₁ is the largest",
          text: "There is plenty of space, so the first bond forms most easily.",
          equation: "M + L ⇌ ML, log K₁ = 4.0",
        },
        {
          f: 2,
          title: "Second ligand",
          text: "One place is already taken, so the constant is smaller.",
          equation: "ML + L ⇌ ML₂, log K₂ = 3.2",
        },
        {
          f: 3,
          title: "Third ligand",
          text: "The metal is becoming crowded.",
          equation: "ML₂ + L ⇌ ML₃, log K₃ = 2.7",
        },
        {
          f: 4,
          title: "Fourth ligand",
          text: "K₄ is the smallest. Multiply all four to get the overall stability constant β.",
          equation: "ML₃ + L ⇌ ML₄, log K₄ = 2.0",
        },
      ],
      legend: [
        [M.Cu[1], "Copper(II) ion"],
        [LIG.NH3[1], "Ammonia"],
        ["#E98A15", "log K of each step"],
      ],
      takeaway:
        "K₁ > K₂ > K₃ > K₄. A large β means a stable complex. The instability constant is 1/β.",
      extra(kit) {
        const shows = LOGK.map((value, i) =>
          columns(
            kit,
            [
              {
                name: `K${"₁₂₃₄"[i]}`,
                value: value.toFixed(1),
                share: value / 4.6,
                color: "#E98A15",
              },
            ],
            {
              x: 1.35 + i * 0.78,
              gap: 0.8,
              height: 2.9,
              radius: 0.26,
            },
          ),
        );
        return (_, u) =>
          shows.forEach((show, i) => show(smooth(u, i + 0.2, i + 1)));
      },
    }),
    reaction({
      id: "chelate",
      label: "Chelate effect",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Single ligands can escape",
          text: "On the left, each ammonia has one bond. When that bond opens for a moment, the molecule drifts away.",
          equation: "[Ni(NH₃)₆]²⁺",
        },
        {
          f: 1,
          title: "A chelate ligand comes back",
          text: "On the right, when one end of en opens, the other end still holds. The free end returns to the metal.",
          equation: "[Ni(en)₃]²⁺",
        },
      ],
      legend: [
        [M.Ni[1], "Nickel(II) ion"],
        [LIG.NH3[1], "Ammonia"],
        [LIG.N[1], "Nitrogen of en"],
        [ARM, "Carbon arm"],
      ],
      takeaway:
        "Complexes with chelate rings are much more stable than similar complexes without rings.",
      extra(kit) {
        const make = (x: number) => {
          const group = kit.group([x, 2.3, 0]);
          kit.ion("Ni", M.Ni[1], 0.46, group);
          return group;
        };
        const plain = make(-2);
        const ring = make(2);
        const ammonia = DIRS.octa.map(() => ({
          ball: ligand(kit, "NH₃", LIG.NH3[1], 0.35, plain),
          stick: bond(kit, plain),
        }));
        const pairs: [number, number][] = [
          [0, 2],
          [4, 1],
          [3, 5],
        ];
        const ens = pairs.map(() => ({
          balls: [LIG.N, LIG.N].map(([text, color]) =>
            kit.ion(text, color, 0.27, ring),
          ),
          carbons: [0, 1].map(() => kit.ion("", ARM, 0.17, ring)),
          bonds: Array.from({ length: 5 }, (_, i) =>
            bond(kit, ring, i < 2 ? "#94A0AF" : ARM),
          ),
        }));
        kit.label("log β = 8.6", [-2, 0.3, 0.6], { tone: LIG.NH3[1] });
        kit.label("log β = 18.3", [2, 0.3, 0.6], { tone: NEW });
        const push = (dir: V3, far: number): V3 => [
          dir[0] * far,
          dir[1] * far,
          dir[2] * far,
        ];
        return ({ t }) => {
          for (const group of [plain, ring])
            group.rotation.set(0.42, 0.52 + Math.sin(t * 0.35) * 0.15, 0);
          const s = (t * 0.22) % 1;
          const leave = smooth(s, 0.15, 0.6) * (1 - smooth(s, 0.8, 1));
          ammonia.forEach(({ ball, stick }, i) => {
            const far = 1.25 + (i === 2 ? leave * 0.95 : 0);
            const place = push(DIRS.octa[i], far);
            if (i === 2) place[1] += leave * 0.9;
            ball.position.set(...place);
            stick.set([0, 0, 0], place, i !== 2 || leave < 0.15);
          });
          const open = smooth(s, 0.15, 0.4) * (1 - smooth(s, 0.5, 0.75));
          ens.forEach(({ balls, carbons, bonds }, k) => {
            const [p, q] = pairs[k];
            const swing = k === 0 ? open : 0;
            const first = push(DIRS.octa[p], 1.22);
            const home = push(DIRS.octa[q], 1.22);
            const second = mix(home, [1.75, 1.35, 0.2], swing);
            const [c1, c2] = arms(DIRS.octa[p], DIRS.octa[q], 1.72);
            const c2now = mix(c2, [1.15, 1.75, 0.1], swing);
            balls[0].position.set(...first);
            balls[1].position.set(...second);
            carbons[0].position.set(...c1);
            carbons[1].position.set(...c2now);
            bonds[0].set([0, 0, 0], first);
            bonds[1].set([0, 0, 0], second, swing < 0.15);
            bonds[2].set(first, c1);
            bonds[3].set(c1, c2now);
            bonds[4].set(c2now, second);
          });
        };
      },
    }),
  ],
});

export default function ComplexStability() {
  return <Stage lab={lab} about={ABOUT["complex-stability"]} />;
}
