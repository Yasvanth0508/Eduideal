"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { smooth, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import {
  between,
  blob,
  boxes,
  D_BOX,
  shade,
} from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const WAYS: [number, number][] = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
];
const AMMONIA = ["#2F6FE0", 0.46] as const;
const place = (i: number, far: number): V3 =>
  at(WAYS[i][0] * far * 1.12, WAYS[i][1] * far * 0.95);

export const lab = processLab({
  title: "Formation of Complexes",
  badge: "7.4 · LONE PAIRS INTO EMPTY ORBITALS",
  view: { position: [0.1, 3.1, 9], target: [0, 2.15, 0] },
  modes: [
    reaction({
      id: "donate",
      label: "Copper and ammonia",
      final: 2,
      atoms: {
        Cu: a("Cu", [at(0, 0)], { color: "#5AA9E6", r: 0.52 }),
        ...Object.fromEntries(
          WAYS.map((_, i) => [
            `N${i}`,
            a(
              "NH₃",
              [
                place(i, i % 2 ? 3 : 1.85),
                place(i, i % 2 ? 1.75 : 1.7),
                place(i, 1.42),
              ],
              {
                color: AMMONIA[0],
                r: AMMONIA[1],
              },
            ),
          ]),
        ),
      } as Record<"Cu" | "N0" | "N1" | "N2" | "N3", ReturnType<typeof a>>,
      links: [
        ["Cu", "N0", "0.1", NEW],
        ["Cu", "N1", "0.1", NEW],
        ["Cu", "N2", "0.1", NEW],
        ["Cu", "N3", "0.1", NEW],
      ],
      pairs: [
        ["N0", [0, -1], "110"],
        ["N1", [-1, 0], "110"],
        ["N2", [0, 1], "110"],
        ["N3", [1, 0], "110"],
      ],
      steps: [
        {
          f: 0,
          title: "A metal ion and four ligands",
          text: "Pale blue Cu²⁺ is small and strongly charged. Each ammonia molecule carries a lone pair on nitrogen, shown in yellow.",
        },
        {
          f: 1,
          title: "Lone pairs point at the metal",
          text: "Cu²⁺ has empty orbitals of suitable energy. Each ligand turns its lone pair towards one of them.",
        },
        {
          f: 2,
          title: "Four coordinate bonds form",
          text: "Both electrons of each bond come from the ligand. The complex ion is deep blue.",
          equation: "Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺",
        },
      ],
      legend: [
        ["#5AA9E6", "Copper(II) ion"],
        [AMMONIA[0], "Ammonia ligand"],
        ["#FACC15", "Lone pair"],
        [NEW, "Coordinate bond"],
      ],
      takeaway: "A ligand donates a lone pair. The metal ion accepts it.",
      labels: [
        ["Cu²⁺", ["Cu", 0.75, -0.62], [0, 1], "#5AA9E6"],
        ["Deep blue complex", at(2.6, -1.5), [2], "#1E3FAE"],
      ],
      extra(_, __, balls) {
        const paint = (balls.Cu.children[0] as THREE.Mesh)
          .material as THREE.MeshMatcapMaterial;
        return (_frame, u) => {
          paint.color.copy(shade(["#5AA9E6", "#5AA9E6", "#1E3FAE"], u));
        };
      },
    }),
    reaction({
      id: "reasons",
      label: "Why d-block metals?",
      final: 2,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Small size",
          text: "Na⁺ on the left is large. Cr³⁺ on the right is much smaller, so ligands can come very close to it.",
          equation: "Na⁺ 102 pm, Cr³⁺ 62 pm",
        },
        {
          f: 1,
          title: "High charge density",
          text: "Three positive charges in a small space pull lone pairs strongly. The weak charge of Na⁺ lets its ligands drift away.",
          equation: "Charge ÷ size is large",
        },
        {
          f: 2,
          title: "Empty d orbitals",
          text: "Cr³⁺ has empty orbitals that can accept six lone pairs. The result is a stable complex. Na⁺ has no d orbitals of suitable energy.",
          equation: "Cr³⁺ + 6L → [CrL₆]³⁺",
        },
      ],
      legend: [
        ["#8B5CF6", "Sodium ion"],
        ["#5F9A8C", "Chromium(III) ion"],
        [ATOM.water, "Ligand"],
        [NEW, "Coordinate bond"],
      ],
      takeaway:
        "Small size, high charge and vacant d orbitals together let transition metals form complexes.",
      extra(kit) {
        const axes: V3[] = [
          [0, 1, 0],
          [0, -1, 0],
          [0.95, 0.12, 0.3],
          [-0.95, -0.12, -0.3],
          [-0.55, 0.05, 0.85],
          [0.55, -0.05, -0.85],
        ];
        const sides = [
          {
            x: -1.95,
            name: "Na⁺",
            color: "#8B5CF6",
            size: 0.68,
            strong: false,
          },
          { x: 1.95, name: "Cr³⁺", color: "#5F9A8C", size: 0.42, strong: true },
        ].map(({ x, name, color, size, strong }) => {
          const ion = blob(kit, name, color, size, [x, 2.2, 0]);
          const ligands = axes.map(() =>
            kit.ion("L", "#3A9BD9", 0.26, ion.group),
          );
          const sticks = axes.map(() => {
            const stick = kit.cylinder(
              0.055,
              1,
              kit.material(NEW),
              [0, 0, 0],
              ion.group,
            );
            stick.userData.lift = -0.4;
            return stick;
          });
          kit.label(strong ? "Held firmly" : "Held loosely", [x, 0.3, 0.6], {
            steps: [1, 2],
            tone: strong ? NEW : "#64748B",
          });
          return { ion, ligands, sticks, strong, size };
        });
        const up = new THREE.Vector3(0, 1, 0);
        const empty = kit.group([1.95, 4.22, 0]);
        boxes(kit, {
          at: [0, 0, 0],
          count: 6,
          size: 0.4,
          color: D_BOX,
          parent: empty,
        });
        kit.label("Empty orbitals", [-1.95, 0, 0.2], {
          parent: empty,
          tone: D_BOX,
        });
        const fill = Array.from({ length: 12 }, () =>
          kit.ion("", "#FACC15", 0.075, empty),
        );
        return ({ t }, u) => {
          empty.visible = u > 1.5;
          fill.forEach((ball, i) => {
            ball.position.set(
              (Math.floor(i / 2) - 2.5) * 0.44 + (i % 2 ? 0.08 : -0.08),
              0,
              0.12,
            );
          });
          sides.forEach(({ ion, ligands, sticks, strong, size }) => {
            ion.set(size);
            ion.group.rotation.set(0.5, 0.65 + 0.15 * Math.sin(t * 0.5), 0);
            const charge = smooth(u, 0.2, 1);
            ligands.forEach((ball, i) => {
              const wander = strong
                ? 0.02 * Math.sin(t * 2 + i)
                : (0.12 + 0.3 * charge) * wrap(t * 0.12 + i * 0.17);
              const far = strong
                ? between([1.5, 1.08, 1.08], u) + wander
                : 1.28 + wander;
              ball.position.set(
                axes[i][0] * far,
                axes[i][1] * far,
                axes[i][2] * far,
              );
              const stick = sticks[i];
              stick.visible = strong && u > 1.3;
              stick.position.copy(ball.position).multiplyScalar(0.5);
              stick.scale.y = far;
              stick.quaternion.setFromUnitVectors(
                up,
                ball.position.clone().normalize(),
              );
            });
          });
        };
      },
    }),
  ],
});

export default function ComplexFormation() {
  return <Stage lab={lab} about={ABOUT["complex-formation"]} />;
}
