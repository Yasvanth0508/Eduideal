"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { smooth } from "../../electrochemistry/3d-models/kit";
import { between } from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  HUE,
  NEW,
  processLab,
  reaction,
  stand,
  TETRA,
} from "../../organic/3d-models/shapes";

const MN = "#A2788F";
const PURPLE = "#8E2390";
const V = "#4C79A6";
const oxygens = (scale: number): V3[] =>
  TETRA.map(([x, y, z]) => at(x * scale, y * scale - 0.3, z * scale));

export const lab = processLab({
  title: "Ionic to Covalent: Fajans' Rule",
  badge: "3.6, 5.7 · OXIDATION STATE AND BONDING",
  view: { position: [0.1, 3.2, 8.9], target: [0, 2.1, 0] },
  modes: [
    reaction({
      id: "ionic",
      label: "MnCl₂: electrons given",
      final: 2,
      atoms: {
        Mn: a("Mn", [at(0, 0)], { color: MN, r: 0.62 }),
        A: a("Cl", [at(-2.7, 0), at(-2.7, 0), at(-1.42, 0)], {
          color: HUE.Cl,
          r: 0.55,
          charge: " --",
        }),
        B: a("Cl", [at(2.7, 0), at(2.7, 0), at(1.42, 0)], {
          color: HUE.Cl,
          r: 0.55,
          charge: " --",
        }),
      },
      links: [],
      steps: [
        {
          f: 0,
          title: "Manganese has two outer electrons",
          text: "The yellow 4s electrons are far from the nucleus and loosely held. Each chlorine needs one more electron.",
        },
        {
          f: 1,
          title: "The electrons are given away",
          text: "One electron jumps to each chlorine atom. Now there are separate charged ions.",
          equation: "Mn → Mn²⁺ + 2e⁻",
        },
        {
          f: 2,
          title: "Opposite charges attract",
          text: "The ions are held together by attraction only. No electron pair is shared, so MnCl₂ is ionic.",
          equation: "MnCl₂, Mn in +2 state",
        },
      ],
      legend: [
        [MN, "Manganese"],
        [HUE.Cl, "Chlorine"],
        ["#FACC15", "Electron"],
      ],
      takeaway:
        "Low oxidation state: electrons are given away, so the compound is more ionic.",
      labels: [
        ["Mn²⁺", ["Mn", 0, 0.9], [1, 2], MN],
        ["Cl⁻", ["A", 0, 0.85], [1, 2], HUE.Cl],
        ["Cl⁻", ["B", 0, 0.85], [1, 2], HUE.Cl],
      ],
      extra(kit, scene, balls) {
        const jump = [-1, 1].map(() =>
          kit.ion("−", "#FACC15", 0.16, scene, "#713f12"),
        );
        return ({ t }, u) =>
          jump.forEach((ball, i) => {
            const side = i ? 1 : -1;
            const go = smooth(u, 0.05, 0.95);
            const from = new THREE.Vector3(
              side * 0.74,
              2.2 + 0.2 * Math.sin(t * 2),
              0.35,
            );
            const to = (i ? balls.B : balls.A).position.clone();
            to.x -= side * 0.62;
            to.z += 0.3;
            ball.position.lerpVectors(from, to, go);
            ball.position.y += Math.sin(go * Math.PI) * 0.8;
          });
      },
    }),
    reaction({
      id: "covalent",
      label: "MnO₄⁻: electrons shared",
      final: 2,
      atoms: {
        Mn: a("Mn", [at(0, -0.3)], { color: PURPLE, r: 0.4 }),
        ...Object.fromEntries(
          TETRA.map((_, i) => [
            `O${i}`,
            a("O", [oxygens(1.45)[i], oxygens(1.22)[i], oxygens(1.22)[i]], {
              color: ATOM.O,
              r: 0.42,
              charge: i === 1 ? "  -" : undefined,
            }),
          ]),
        ),
      } as Record<"Mn" | "O0" | "O1" | "O2" | "O3", ReturnType<typeof a>>,
      links: [
        ["Mn", "O0", "022", NEW],
        ["Mn", "O1", "011", NEW],
        ["Mn", "O2", "022", NEW],
        ["Mn", "O3", "022", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Now seven electrons are needed",
          text: "To reach +7, manganese must also use its five 3d electrons. These are close to the nucleus and held firmly.",
        },
        {
          f: 1,
          title: "They cannot be given away",
          text: "So manganese shares them. Each green stick is an electron pair shared between Mn and O.",
        },
        {
          f: 2,
          title: "A covalent ion",
          text: "The result is a tetrahedral permanganate ion. KMnO₄ contains K⁺ and this covalent MnO₄⁻.",
          equation: "MnO₄⁻, Mn in +7 state",
        },
      ],
      legend: [
        [PURPLE, "Manganese, +7"],
        [ATOM.O, "Oxygen"],
        [NEW, "Shared pair"],
        ["#FACC15", "Shared electrons"],
      ],
      takeaway:
        "High oxidation state: d electrons are shared, so the bonds are more covalent. Cr(+6) in K₂Cr₂O₇ behaves the same way.",
      extra(kit, scene, balls) {
        const names = ["O0", "O1", "O2", "O3"] as const;
        const shared = names.map(() =>
          [0, 1].map(() => kit.ion("", "#FACC15", 0.1, scene)),
        );
        return ({ t }, u) => {
          names.forEach((name, i) =>
            shared[i].forEach((ball, k) => {
              const place = between([k ? 0.75 : 0.2, 0.5, 0.5], u);
              ball.position.lerpVectors(
                balls.Mn.position,
                balls[name].position,
                place + (k - 0.5) * 0.12 + 0.02 * Math.sin(t * 4 + i),
              );
              ball.position.z += 0.16;
            }),
          );
        };
      },
    }),
    reaction({
      id: "fluorine",
      label: "Why fluorine?",
      final: 1,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Five halogens around vanadium",
          text: "On the left the halogen is fluorine, which is small. On the right it is iodine, which is large.",
        },
        {
          f: 1,
          title: "Fluorine fits and holds tightly",
          text: "Small F atoms come close and form very strong bonds, so vanadium can stay in the +5 state. Large iodine atoms crowd each other and bond weakly, so VI₅ does not form.",
          equation: "VF₅ exists, VI₅ does not",
        },
      ],
      legend: [
        [V, "Vanadium"],
        [HUE.F, "Fluorine"],
        [HUE.I, "Iodine"],
        [NEW, "Strong bond"],
      ],
      takeaway:
        "The highest oxidation states appear with fluorine or oxygen: VF₅, CrF₆, CoF₃ and Mn₂O₇.",
      extra(kit) {
        const spots: V3[] = [
          [0, 1, 0],
          [0, -1, 0],
          [0.87, 0, 0.5],
          [-0.87, 0, 0.5],
          [0, 0.05, -1],
        ];
        const sides = [
          { x: -2, text: "F", color: HUE.F, r: 0.3, far: 1.0, good: true },
          { x: 2, text: "I", color: HUE.I, r: 0.62, far: 1.25, good: false },
        ].map(({ x, text, color, r, far, good }) => {
          stand(kit, x, good ? "VF₅ · stable" : "VI₅ · not formed", good, 1.4);
          const group = kit.group([x, 2.35, 0]);
          kit.ion("V", V, 0.36, group);
          const balls = spots.map(() => kit.ion(text, color, r, group));
          const sticks = good
            ? spots.map((spot) => {
                const stick = kit.cylinder(
                  0.07,
                  1,
                  kit.material(NEW),
                  [0, 0, 0],
                  group,
                );
                stick.userData.lift = -0.4;
                stick.quaternion.setFromUnitVectors(
                  new THREE.Vector3(0, 1, 0),
                  new THREE.Vector3(...spot).normalize(),
                );
                return stick;
              })
            : [];
          return { group, balls, sticks, far, good };
        });
        return ({ t }, u) =>
          sides.forEach(({ group, balls, sticks, far, good }) => {
            group.rotation.y = 0.35 + Math.sin(t * 0.5) * 0.25;
            const push = good ? 0 : 0.14 * Math.max(0, Math.sin(t * 2.2)) * u;
            const reach = far + (1 - u) * 0.45 + push;
            balls.forEach((ball, i) => {
              ball.position.set(
                spots[i][0] * reach,
                spots[i][1] * reach,
                spots[i][2] * reach,
              );
            });
            sticks.forEach((stick, i) => {
              stick.visible = u > 0.75;
              stick.scale.y = reach;
              stick.position.set(
                (spots[i][0] * reach) / 2,
                (spots[i][1] * reach) / 2,
                (spots[i][2] * reach) / 2,
              );
            });
          });
      },
    }),
  ],
});

export default function IonicToCovalent() {
  return <Stage lab={lab} about={ABOUT["ionic-to-covalent"]} />;
}
