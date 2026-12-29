"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { Stage } from "../../electrochemistry/3d-models/stage";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { board, gauge, tube } from "../../chemical-kinetics/3d-models/parts";
import {
  between,
  blob,
  PROTON,
  S_BOX,
  SERIES,
  shell,
  D_BOX,
} from "../../inorganic/3d-models/orbitals";
import { processLab, reaction } from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
/** Metallic radii in picometres, Sc to Zn. */
const RADII = [164, 147, 135, 129, 137, 126, 125, 125, 128, 137];

export const lab = processLab({
  title: "Atomic and Ionic Size",
  badge: "3.1, 3.2, 3.4 · RADIUS",
  view: { position: [0.1, 3.4, 9.6], target: [0, 2.05, 0] },
  modes: [
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "trend",
      label: "Across the 3d series",
      steps: [
        {
          f: 0,
          title: "The atoms shrink at first",
          text: "From scandium to chromium the radius falls quickly. Each new proton pulls the outer electrons inward.",
        },
        {
          f: 1,
          title: "Then the size stays flat",
          text: "After a small rise at manganese, iron, cobalt and nickel are almost the same size. The extra pull is balanced by repulsion between the d electrons.",
        },
        {
          f: 2,
          title: "Finally the atoms grow again",
          text: "In copper and zinc the d level is full. Repulsion is greatest and pushes the outer electrons outward.",
        },
      ],
      legend: [
        ["#5673B8", "Metal atom"],
        ["#C0222E", "Radius graph"],
      ],
      takeaway:
        "Size falls, stays almost constant, then rises slightly. Differences are enlarged here so they are easy to see.",
      extra(kit) {
        const panel = board(kit, [-3.85, 0.75, -0.5], 7.7, 3, [
          "Atomic number →",
          "pm",
        ]);
        const spot = (i: number): V3 => [
          0.62 + i * 0.75,
          0.45 + ((RADII[i] - 120) / 48) * 2.3,
          0,
        ];
        tube(
          kit,
          RADII.map((_, i) => spot(i)),
          "#C0222E",
          0.035,
          panel,
        );
        const balls = SERIES.map(({ x, color }, i) => {
          const [px, py] = spot(i);
          const size = 0.2 + ((RADII[i] - 120) / 48) * 0.2;
          const { group, set } = blob(
            kit,
            x,
            color,
            size,
            [px, py, 0.35],
            panel,
          );
          kit.text(
            `${RADII[i]}`,
            0.72,
            "#334155",
            [px, py + size + 0.22, 0.5],
            panel,
          );
          return { group, set, size };
        });
        const zone = [
          [0, 1, 2, 3],
          [5, 6, 7],
          [8, 9],
        ];
        return ({ t }, u) => {
          const now = zone[Math.round(u)];
          balls.forEach(({ set, size }, i) =>
            set(size * (now.includes(i) ? 1.08 + 0.05 * Math.sin(t * 4) : 1)),
          );
        };
      },
    }),
    reaction({
      ...none,
      final: 3,
      id: "screening",
      label: "Pull against push",
      steps: [
        {
          f: 0,
          title: "Pull and push",
          text: "The nucleus pulls the yellow 4s electrons inward. The blue 3d electrons stand in between and push them outward. This push is called screening.",
          equation: "Z_eff = Z − σ",
        },
        {
          f: 1,
          title: "Sc to Cr: the pull wins",
          text: "Protons are added faster than the 3d electrons can screen them, so the 4s shell is drawn in.",
        },
        {
          f: 2,
          title: "Fe, Co, Ni: a balance",
          text: "More 3d electrons repel each other. The extra push cancels the extra pull, so the size hardly changes.",
        },
        {
          f: 3,
          title: "Zn: the push wins",
          text: "With ten 3d electrons the screening is greatest, so the 4s shell moves out a little.",
        },
      ],
      legend: [
        [PROTON, "Nucleus and its pull"],
        [D_BOX, "3d electrons and their push"],
        [S_BOX, "4s electrons"],
      ],
      takeaway:
        "Atomic size is decided by the balance between nuclear pull and screening by inner electrons.",
      extra(kit) {
        const center = kit.group([-1.2, 2.25, 0]);
        const names = [
          "Sc · 21 protons",
          "Cr · 24 protons",
          "Ni · 28 protons",
          "Zn · 30 protons",
        ];
        const core = blob(kit, "+", PROTON, 0.4, [0, 0, 0], center);
        const inner = shell(kit, D_BOX, 10, 0.1, center);
        const outer = shell(kit, S_BOX, 2, 0.14, center);
        names.forEach((name, i) =>
          kit.label(name, [-1.2, 0.18, 0.4], { steps: [i], tone: PROTON }),
        );
        kit.label("4s shell", [0.55, 3.95, 0], { tone: S_BOX });
        const pull = gauge(kit, [2.2, 0.35, 0], 2.9, PROTON, 0.3);
        const push = gauge(kit, [3.4, 0.35, 0], 2.9, D_BOX, 0.3);
        kit.label("Pull", [2.2, 0.12, 0.7], { tone: PROTON });
        kit.label("Push", [3.4, 0.12, 0.7], { tone: D_BOX });
        return ({ t }, u) => {
          core.set(between([0.34, 0.38, 0.42, 0.44], u));
          inner.set(0.95, between([1, 5, 8, 10], u), t, 0.1);
          outer.set(
            between([1.85, 1.42, 1.38, 1.55], u),
            between([2, 1, 2, 2], u),
            t,
            -0.07,
          );
          pull(between([0.4, 0.68, 0.84, 0.86], u));
          push(between([0.24, 0.5, 0.82, 0.94], u));
        };
      },
    }),
    reaction({
      ...none,
      final: 2,
      id: "ion",
      label: "Atom to ion",
      steps: [
        {
          f: 0,
          title: "A neutral iron atom",
          text: "26 protons hold 26 electrons. The two outer electrons are in the 4s shell.",
          equation: "Fe: 126 pm",
        },
        {
          f: 1,
          title: "Lose two electrons: Fe²⁺",
          text: "The whole 4s shell is gone. The same 26 protons now pull on only 24 electrons, so the ion is much smaller.",
          equation: "Fe²⁺: 77 pm",
        },
        {
          f: 2,
          title: "Lose one more: Fe³⁺",
          text: "26 protons pull on 23 electrons. Each electron feels a stronger pull and the ion shrinks again.",
          equation: "Fe³⁺: 65 pm",
        },
      ],
      legend: [
        [PROTON, "Nucleus, 26 protons"],
        [D_BOX, "3d electrons"],
        [S_BOX, "4s electrons"],
      ],
      takeaway:
        "A higher positive charge means a smaller ion. Ions are always smaller than their atoms.",
      extra(kit) {
        const center = kit.group([0, 2.35, 0]);
        blob(kit, "26+", PROTON, 0.42, [0, 0, 0], center);
        const cloud = kit.mesh(
          new THREE.SphereGeometry(1, 28, 20),
          kit.material("#8FB4E8", { opacity: 0.22 }),
          [0, 0, 0],
          center,
        );
        const inner = shell(kit, D_BOX, 6, 0.12, center);
        const outer = shell(kit, S_BOX, 2, 0.15, center);
        const gone = [0, 1, 2].map((i) => {
          const ball = kit.ion("−", i < 2 ? S_BOX : D_BOX, 0.16);
          return ball;
        });
        kit.label("26 electrons", [0, 0.28, 0.4], { steps: [0] });
        kit.label("24 electrons", [0, 0.28, 0.4], { steps: [1] });
        kit.label("23 electrons", [0, 0.28, 0.4], { steps: [2] });
        return ({ t }, u) => {
          const size = between([1.89, 1.15, 0.97], u);
          cloud.scale.setScalar(size);
          inner.set(between([0.95, 0.85, 0.72], u), between([6, 6, 5], u), t);
          outer.set(Math.max(size - 0.12, 0.9), 2, t, -0.07);
          outer.group.visible = u < 0.25;
          gone.forEach((ball, i) => {
            const go = Math.min(1, Math.max(0, i < 2 ? u : u - 1));
            ball.visible = go > 0.2;
            const side = i === 1 ? -1 : 1;
            ball.position.set(
              side * (1.2 + go * 2),
              2.35 + go * (i === 2 ? -1.1 : 1.1) + 0.06 * Math.sin(t * 2 + i),
              0.3,
            );
          });
        };
      },
    }),
  ],
});

export default function AtomicSize() {
  return <Stage lab={lab} about={ABOUT["atomic-size"]} />;
}
