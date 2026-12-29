"use client";

import React from "react";
import * as THREE from "three";
import { smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  ELEMENTS,
  follower,
  mix,
  NUC,
  nuclide,
  pack,
  swarm,
  symbolCard,
} from "../../shared/nuclei";

/** Stable neutron numbers of the first 20 elements. */
const STABLE = [
  [0, 1],
  [1, 2],
  [3, 4],
  [5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9, 10],
  [10],
  [10, 11, 12],
  [12],
  [12, 13, 14],
  [14],
  [14, 15, 16],
  [16],
  [16, 17, 18, 20],
  [18, 20],
  [18, 20, 22],
  [20, 22],
  [20, 22, 23, 24, 26, 28],
];
const MOST_P = 20;
const MOST_N = 28;
const BALL = 0.17;
const SHELL = [2, 10, 18, 20];
const steady = (v: Record<string, number>) =>
  STABLE[Math.round(v.z) - 1].includes(Math.round(v.n));

const lab: Lab = {
  title: "Build Your Own Nucleus",
  badge: "A = Z + N",
  night: "ember",
  view: { position: [0.6, 3.1, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "z",
      label: "Protons Z",
      min: 1,
      max: MOST_P,
      step: 1,
      initial: 6,
    },
    {
      id: "n",
      label: "Neutrons N",
      min: 0,
      max: MOST_N,
      step: 1,
      initial: 6,
    },
  ],
  readouts: (v) => [
    ["Mass number A = Z + N", `${v.z + v.n}`],
    ["Neutrons A − Z", `${v.n}`],
    ["Electrons of the neutral atom", `${v.z}`],
    ["This nucleus is", steady(v) ? "stable" : "unstable"],
  ],
  modes: [
    {
      id: "build",
      label: "Build",
      steps: [
        {
          title: "Protons choose the element",
          text: "Take protons from the left tray. Their number is the atomic number Z. Two protons always mean helium.",
          equation: "Z = number of protons",
          set: { z: 2, n: 2 },
        },
        {
          title: "Neutrons add mass",
          text: "Take neutrons from the right tray. They have no charge, but they count for the mass number A.",
          equation: "A = Z + N = 6 + 6 = 12",
          set: { z: 6, n: 6 },
        },
        {
          title: "Two neutrons more",
          text: "It is still carbon, because it still has 6 protons. But carbon-14 has too many neutrons. It trembles and will decay.",
          equation: "N = A − Z = 14 − 6 = 8",
          set: { z: 6, n: 8 },
        },
        {
          title: "A larger nucleus",
          text: "Calcium-40 has 20 protons and 20 neutrons. Now try to build your own stable nucleus.",
          set: { z: 20, n: 20 },
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
        [NUC.electron, "Electrons"],
      ],
      takeaway:
        "Z tells which element it is. A is the number of all nucleons. N = A − Z.",
    },
  ],
  build(kit) {
    const middle: V3 = [0, 2.1, 0];
    const total = MOST_P + MOST_N;
    const balls = swarm(kit, total, BALL);
    for (let i = 0; i < total; i++)
      balls.paint(i, i < MOST_P ? NUC.proton : NUC.neutron);
    const tray = kit.metal("#51617F");
    kit.box([1.75, 0.08, 1.5], tray, [-3.1, 0.5, 0]).userData.lift = -1;
    kit.box([1.75, 0.08, 1.5], tray, [3.1, 0.5, 0]).userData.lift = -1;
    kit.label("Protons", [-3.1, 0.18, 0.75], { tone: NUC.proton });
    kit.label("Neutrons", [3.1, 0.18, 0.75], { tone: NUC.neutron });
    const home = (i: number): V3 => {
      // The upper balls of each tray are taken first.
      const k = i < MOST_P ? MOST_P - 1 - i : MOST_P + MOST_N - 1 - i;
      return [
        (i < MOST_P ? -3.1 : 3.1) + ((k % 4) - 1.5) * 0.36,
        0.72 + Math.floor(k / 16) * 0.3,
        ((Math.floor(k / 4) % 4) - 1.5) * 0.34,
      ];
    };
    const flock = follower(total);
    for (let i = 0; i < total; i++) flock.now[i] = home(i);
    const glow = kit.halo(NUC.glue, 3, middle);
    glow.userData.lift = -3;
    const alarm = kit.halo(NUC.push, 3, middle);
    alarm.userData.lift = -3;
    const rings = [1.35, 1.75, 2.15, 2.5].map((radius, k) => {
      const ring = kit.mesh(
        new THREE.TorusGeometry(radius, 0.009, 5, 80),
        new THREE.MeshBasicMaterial({ color: "#5E7DB3" }),
        middle,
      );
      ring.rotation.set(1.32 + k * 0.05, 0.16 * (k - 1.5), 0);
      return ring;
    });
    const electrons = swarm(kit, MOST_P, 0.075);
    for (let i = 0; i < MOST_P; i++) electrons.paint(i, NUC.electron);
    const card = symbolCard(kit, [-3.1, 2.75, 0], 1.7);
    const word = kit.label("", [0, 4.35, 0]);
    const place = new THREE.Vector3();
    let calm = 1;
    let known = "";
    let goals: V3[] = [];
    return ({ t, dt, v }) => {
      const z = Math.round(v.z);
      const n = Math.round(v.n);
      const key = `${z}|${n}`;
      if (key !== known) {
        known = key;
        const spots = pack(z + n);
        const kinds = mix(z, z + n);
        let p = 0;
        let q = MOST_P;
        goals = Array.from({ length: total }, (_, i) => home(i));
        spots.forEach(([x, y, w], i) => {
          goals[kinds[i] ? p++ : q++] = [
            x * BALL,
            y * BALL + middle[1],
            w * BALL,
          ];
        });
      }
      const firm = steady({ z, n });
      calm += ((firm ? 1 : 0) - calm) * Math.min(1, dt * 3);
      const shiver = 0.008 + 0.05 * (1 - calm);
      goals.forEach((goal, i) => {
        const inside = i < MOST_P ? i < z : i - MOST_P < n;
        const p = flock.move(i, goal, Math.min(1, (dt || 0.016) * 4.5));
        const s = inside ? shiver : 0;
        balls.put(
          i,
          p[0] + Math.sin(t * 13 + i * 1.9) * s,
          p[1] + Math.sin(t * 15 + i * 2.7) * s,
          p[2] + Math.sin(t * 12 + i * 3.3) * s,
        );
      });
      const size = 1.5 + Math.cbrt(z + n) * 0.95;
      glow.scale.setScalar(size);
      alarm.scale.setScalar(size * (1 + 0.08 * Math.sin(t * 12)));
      glow.material.opacity = 0.6 * smooth(calm);
      alarm.material.opacity = 0.75 * (1 - smooth(calm));
      for (let i = 0; i < MOST_P; i++) {
        const k = SHELL.findIndex((last) => i < last);
        const first = k ? SHELL[k - 1] : 0;
        const mates = Math.min(z, SHELL[k]) - first;
        const a = ((i - first) / Math.max(1, mates)) * Math.PI * 2;
        place
          .set(
            Math.cos(a + t * (0.9 - k * 0.15)),
            Math.sin(a + t * (0.9 - k * 0.15)),
            0,
          )
          .multiplyScalar(1.35 + 0.4 * k - (k === 3 ? 0.05 : 0))
          .applyEuler(rings[k].rotation);
        electrons.put(i, place.x, place.y + middle[1], place.z, i < z ? 1 : 0);
      }
      rings.forEach((ring, k) => {
        ring.visible = z > (k ? SHELL[k - 1] : 0);
      });
      card(z, z + n, firm ? "stable" : "unstable", firm ? NUC.glue : NUC.push);
      word(
        firm
          ? `${nuclide(z, z + n)} is stable`
          : `${nuclide(z, z + n)} is not stable: ${ELEMENTS[z - 1]} needs ${STABLE[z - 1].join(" or ")} neutrons`,
      );
    };
  },
};

export default function BuildANucleus() {
  return <Stage lab={lab} />;
}
