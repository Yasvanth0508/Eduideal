"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import type { Kit } from "../../electrochemistry/3d-models/kit";
import { boxes } from "../../inorganic/3d-models/orbitals";
import { DIRS } from "../../inorganic/3d-models/complex";
import { processLab, reaction } from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const LOW = "#2F6FE0";
const HIGH = "#C0222E";
/** Petal of an orbital that points along a direction. */
function petal(
  kit: Kit,
  parent: THREE.Object3D,
  dir: V3,
  color: string,
  size: number,
  opacity = 0.78,
) {
  const way = new THREE.Vector3(...dir).normalize();
  const mesh = kit.mesh(
    new THREE.SphereGeometry(1, 16, 12),
    kit.material(color, { opacity }),
    [0, 0, 0],
    parent,
  );
  mesh.position.copy(way).multiplyScalar(size * 0.62);
  mesh.scale.set(size * 0.2, size * 0.45, size * 0.2);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), way);
  return mesh;
}
/** Our upright axis is the z axis of the chemistry books. */
const ORBITALS: { set: 0 | 1; dirs: V3[]; ring?: boolean }[] = [
  {
    set: 0,
    dirs: [
      [1, 0, 1],
      [1, 0, -1],
      [-1, 0, 1],
      [-1, 0, -1],
    ],
  },
  {
    set: 0,
    dirs: [
      [0, 1, 1],
      [0, 1, -1],
      [0, -1, 1],
      [0, -1, -1],
    ],
  },
  {
    set: 0,
    dirs: [
      [1, 1, 0],
      [1, -1, 0],
      [-1, 1, 0],
      [-1, -1, 0],
    ],
  },
  {
    set: 1,
    dirs: [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
    ],
  },
  {
    set: 1,
    dirs: [
      [0, 1, 0],
      [0, -1, 0],
    ],
    ring: true,
  },
];
const AXES = DIRS.octa;
const CORNERS: V3[] = [
  [1, 1, 1],
  [-1, -1, 1],
  [-1, 1, -1],
  [1, -1, -1],
];
const BETWEEN: V3[] = [
  [1, 1, 0],
  [-1, -1, 0],
  [-1, 1, 0],
  [1, -1, 0],
  [0, 1, 1],
  [0, -1, 1],
  [0, 1, -1],
  [0, -1, -1],
];

/** Ligands come close and the five equal orbitals split into two sets. */
const field = (tetra: boolean) =>
  function build(kit: Kit) {
    const ion = kit.group([-2.05, 2.25, 0]);
    kit.ion("", "#64748B", 0.16, ion);
    const reds = AXES.map((dir) => petal(kit, ion, dir as V3, HIGH, 1));
    const blues = BETWEEN.map((dir) => petal(kit, ion, dir, LOW, 0.92, 0.62));
    const places = tetra
      ? CORNERS.map(([x, y, z]): V3 => [x * 0.62, y * 0.62, z * 0.62])
      : (AXES as V3[]);
    const ligands = places.map(() => kit.ion("L", "#0D9488", 0.26, ion));
    if (tetra) {
      const c = 1.02;
      for (const x of [-c, c])
        for (const y of [-c, c]) {
          bond(kit, ion, "#B6C2D0", 0.018).set([x, y, -c], [x, y, c]);
          bond(kit, ion, "#B6C2D0", 0.018).set([x, -c, y], [x, c, y]);
          bond(kit, ion, "#B6C2D0", 0.018).set([-c, x, y], [c, x, y]);
        }
    }
    const size = 0.5;
    const blue = kit.group();
    const red = kit.group();
    boxes(kit, { at: [1.35, 0, 0], count: 3, size, color: LOW, parent: blue });
    boxes(kit, { at: [2.75, 0, 0], count: 2, size, color: HIGH, parent: red });
    const [upName, downName] = tetra
      ? ["t₂ · +0.4 Δt", "e · −0.6 Δt"]
      : ["eg · +0.6 Δo", "t₂g · −0.4 Δo"];
    kit.label("Five equal orbitals", [2, 3.05, 0.2], { steps: [0, 1] });
    kit.label(upName, [tetra ? 1.35 : 2.6, 0.5, 0.2], {
      steps: [2],
      parent: tetra ? blue : red,
      tone: tetra ? LOW : HIGH,
    });
    kit.label(downName, [tetra ? 2.55 : 1.5, -0.5, 0.2], {
      steps: [2],
      parent: tetra ? red : blue,
      tone: tetra ? HIGH : LOW,
    });
    const middle = 2.3;
    const line = kit.box([3.2, 0.03, 0.03], kit.material("#94A3B8"), [
      2,
      middle,
      -0.1,
    ]);
    const gap = tetra ? 1.05 : 2.3;
    return ({ t }: { t: number }, u: number) => {
      const near = smooth(u, 0.15, 1);
      ion.rotation.set(0.36, 0.5 + Math.sin(t * 0.45) * 0.2, 0);
      ligands.forEach((ball, i) => {
        const far = 1.85 - near * 0.42 + 0.02 * Math.sin(t * 2 + i);
        const [x, y, z] = places[i];
        ball.position.set(
          x * far * (tetra ? 1.15 : 1),
          y * far * (tetra ? 1.15 : 1),
          z * far * (tetra ? 1.15 : 1),
        );
      });
      const push = near * (0.07 + 0.05 * Math.sin(t * 4));
      const squeeze = (list: THREE.Object3D[], long: number, amount: number) =>
        list.forEach((mesh) =>
          mesh.scale.set(
            long * 0.2 + amount * 0.7,
            long * 0.45 - amount,
            long * 0.2 + amount * 0.7,
          ),
        );
      squeeze(reds, 1, tetra ? 0 : push);
      squeeze(blues, 0.92, tetra ? push * 0.6 : 0);
      const split = smooth(u, 1.1, 2);
      const lift = near * (1 - split) * 0.35;
      const up = gap * (tetra ? 0.4 : 0.6) * split;
      const down = gap * (tetra ? 0.6 : 0.4) * split;
      (tetra ? blue : red).position.y = middle + lift + up;
      (tetra ? red : blue).position.y = middle + lift - down;
      line.position.y = middle + lift;
      line.visible = split > 0.2;
    };
  };

export const lab = processLab({
  title: "Crystal Field Splitting",
  badge: "10.1–10.3, 10.7 · d ORBITALS AND LIGANDS",
  view: { position: [0.1, 3.2, 9.2], target: [0, 2.15, 0] },
  modes: [
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "orbitals",
      label: "Five d orbitals",
      steps: [
        {
          f: 0,
          title: "Five orbitals, equal energy",
          text: "In a free gaseous ion all five d orbitals have the same energy. They are called degenerate.",
        },
        {
          f: 1,
          title: "t₂g set: between the axes",
          text: "The three blue orbitals have their lobes between the x, y and z axes.",
          equation: "d_xy, d_yz, d_zx",
        },
        {
          f: 2,
          title: "e_g set: along the axes",
          text: "The two red orbitals point straight along the axes.",
          equation: "dx²−y² and dz²",
        },
      ],
      legend: [
        [LOW, "t₂g orbitals"],
        [HIGH, "e_g orbitals"],
        ["#94A3B8", "Axes"],
      ],
      takeaway:
        "Where an orbital points decides how strongly it feels the ligands.",
      extra(kit) {
        const items = ORBITALS.map(({ set, dirs, ring }, i) => {
          const x = (i - 2) * 1.62;
          const group = kit.group([x, 2.3, 0]);
          const color = set ? HIGH : LOW;
          for (const dir of [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1],
          ] as V3[])
            bond(kit, group, "#94A3B8", 0.014).set(
              dir.map((v) => -v * 0.95) as V3,
              dir.map((v) => v * 0.95) as V3,
            );
          dirs.forEach((dir) =>
            petal(kit, group, dir, color, ring ? 0.98 : 0.8),
          );
          if (ring) {
            const torus = kit.mesh(
              new THREE.TorusGeometry(0.27, 0.09, 10, 28),
              kit.material(color, { opacity: 0.85 }),
              [0, 0, 0],
              group,
            );
            torus.rotation.x = Math.PI / 2;
          }
          kit.text(["dxy", "dyz", "dzx", "dx²−y²", "dz²"][i], 1.1, color, [
            x,
            0.75,
            0.4,
          ]);
          return { group, set };
        });
        return ({ t }, u) =>
          items.forEach(({ group, set }) => {
            const chosen = u < 0.5 || (u < 1.5 ? set === 0 : set === 1);
            group.rotation.set(0.45, 0.5 + Math.sin(t * 0.5) * 0.35, 0);
            group.scale.setScalar(chosen ? 1 : 0.62);
          });
      },
    }),
    reaction({
      ...none,
      final: 2,
      id: "octahedral",
      label: "Octahedral field",
      steps: [
        {
          f: 0,
          title: "Ligands are still far away",
          text: "The five d orbitals have equal energy.",
        },
        {
          f: 1,
          title: "Six ligands come along the axes",
          text: "They repel all d electrons, so every orbital rises a little. The red lobes face the ligands and are pushed the most.",
        },
        {
          f: 2,
          title: "The orbitals split",
          text: "The two red e_g orbitals go up. The three blue t₂g orbitals, which point between the ligands, go down.",
          equation: "Gap = Δo",
        },
      ],
      legend: [
        [HIGH, "e_g orbitals"],
        [LOW, "t₂g orbitals"],
        ["#0D9488", "Ligand"],
      ],
      takeaway:
        "Two orbitals rise by 0.6 Δo and three fall by 0.4 Δo, so the average energy does not change.",
      extra: field(false),
    }),
    reaction({
      ...none,
      final: 2,
      id: "tetrahedral",
      label: "Tetrahedral field",
      steps: [
        {
          f: 0,
          title: "Four ligands at the corners of a cube",
          text: "They take alternate corners, so none of them lies on an axis.",
        },
        {
          f: 1,
          title: "Now the blue lobes are closer",
          text: "Blue orbitals point nearer to the ligands than red ones. No orbital faces a ligand directly.",
        },
        {
          f: 2,
          title: "The order is reversed",
          text: "The three blue t₂ orbitals go up and the two red e orbitals go down. The gap is small.",
          equation: "Δt = 4/9 Δo",
        },
      ],
      legend: [
        [LOW, "t₂ orbitals"],
        [HIGH, "e orbitals"],
        ["#0D9488", "Ligand"],
      ],
      takeaway:
        "Δt is too small to force pairing, so tetrahedral complexes are almost always high spin.",
      extra: field(true),
    }),
  ],
});

export default function CrystalField() {
  return <Stage lab={lab} about={ABOUT["crystal-field"]} />;
}
