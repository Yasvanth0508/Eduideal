"use client";

import React from "react";
import { smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  burst,
  comet,
  depthLight,
  isotope,
  mix,
  NUC,
  nuclide,
  pack,
  photon,
  story,
  straight,
  swarm,
} from "../../shared/nuclei";

type Pair = [z1: number, a1: number, z2: number, a2: number, free: number];
/** Fragments of uranium-236. The first pair is the one of the lesson. */
const PAIRS: Pair[] = [
  [56, 141, 36, 92, 3],
  [56, 144, 36, 89, 3],
  [51, 133, 41, 99, 4],
  [54, 140, 38, 94, 2],
];
const TOTAL = 236;
const BALL = 0.15;
const Y = 2.2;

const lab: Lab = {
  title: "Split a Uranium Nucleus",
  badge: "about 200 MeV",
  night: "ember",
  view: { position: [0.5, 3.2, 9], target: [0, 2.1, 0] },
  controls: [
    {
      id: "k",
      label: "Fragments",
      min: 0,
      max: PAIRS.length - 1,
      step: 1,
      initial: 0,
      display: (value) => {
        const [z1, a1, z2, a2] = PAIRS[Math.round(value)];
        return `${isotope(z1, a1)} + ${isotope(z2, a2)}`;
      },
    },
  ],
  readouts: (v) => {
    const [z1, a1, z2, a2, free] = PAIRS[Math.round(v.k)];
    return [
      ["Mass numbers", `235 + 1 = ${a1} + ${a2} + ${free}`],
      ["Protons", `92 = ${z1} + ${z2}`],
      ["Free neutrons", `${free}`],
    ];
  },
  modes: [
    {
      id: "split",
      label: "Fission",
      steps: [
        {
          title: "A slow neutron arrives",
          text: "A neutron has no charge, so nothing pushes it away. It enters the uranium-235 nucleus, which becomes uranium-236.",
          equation: "²³⁵₉₂U + ¹₀n → ²³⁶₉₂U",
          set: { k: 0 },
        },
        {
          title: "The drop swings",
          text: "The nucleus now has too much energy. Like a drop of water it stretches and swings, and a thin neck appears in the middle.",
          set: { k: 0 },
        },
        {
          title: "It breaks",
          text: "The repulsion of the protons drives the two parts away from each other. Two smaller nuclei and some free neutrons fly out with a great amount of energy.",
          equation: "→ ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energy",
          set: { k: 0 },
        },
        {
          title: "Other pairs",
          text: "The nucleus does not always break in the same way. Choose another pair with the slider. The sum of the nucleons is always 236.",
          equation: "→ ¹⁴⁰₅₄Xe + ⁹⁴₃₈Sr + 2 ¹₀n",
          set: { k: 3 },
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
        [NUC.energy, "Energy"],
        [NUC.gamma, "Gamma photons"],
      ],
      takeaway:
        "In fission a heavy nucleus breaks into two lighter nuclei, 2 to 4 neutrons and energy.",
    },
  ],
  build(kit) {
    const spots = pack(TOTAL);
    const reach = Math.hypot(...spots[TOTAL - 1]);
    const rows = spots
      .map(([x], i) => ({ x, i }))
      .sort((a, b) => a.x - b.x)
      .map(({ i }) => i);
    const balls = swarm(kit, TOTAL, BALL);
    /** Where each nucleon belongs: part 0 or 1 with its place, or a free neutron. */
    const plans = PAIRS.map(([z1, a1, z2, a2, free]) => {
      const plan: {
        part: number;
        place: V3;
        proton: boolean;
        light: number;
      }[] = Array.from({ length: TOTAL }, () => ({
        part: 2,
        place: [0, 0, 0],
        proton: false,
        light: 1,
      }));
      for (const [part, ids, z] of [
        [0, rows.slice(0, a1), z1],
        [1, rows.slice(TOTAL - a2), z2],
      ] as const) {
        const nest = pack(ids.length);
        const kinds = mix(z, ids.length);
        const size = Math.hypot(...nest[ids.length - 1]);
        // Give each nucleon a place on its own side, so that nothing crosses.
        const order = nest
          .map((p, k) => ({ p, k }))
          .sort((a, b) => a.p[1] - b.p[1]);
        const sorted = [...ids].sort((a, b) => spots[a][1] - spots[b][1]);
        sorted.forEach((i, k) => {
          const { p, k: from } = order[k];
          plan[i] = {
            part,
            place: p,
            proton: kinds[from],
            light: depthLight(p, size),
          };
        });
      }
      rows.slice(a1, a1 + free).forEach((i, k) => {
        plan[i] = { part: 2 + k, place: [0, 0, 0], proton: false, light: 1 };
      });
      return plan;
    });
    const shooter = comet(kit, NUC.neutron, { ball: BALL });
    const flash = burst(kit, NUC.energy, 2.4, 22);
    const waves = [0, 1, 2].map(() => photon(kit, NUC.gamma, 1));
    const glow = kit.halo("#FF9D7A", 6, [0, Y, 0]);
    glow.userData.lift = -4;
    const trails = [0, 1].map(() => {
      const light = kit.halo("#FFB08A", 3);
      light.userData.lift = -3;
      return light;
    });
    const parts = [0, 1].map(() => kit.group([0, 0, 0]));
    const names = parts.map((parent) =>
      kit.label("", [0, 1.35, 0], { parent }),
    );
    const word = kit.label("", [0, 4.4, 0]);
    const play = story([0, 2.4, 5.4, 9, 9], 1, 1.6);
    const run = story([0, 9], 1, 1.6);
    const FREE: V3[] = [
      [1.7, 1.75, 1.2],
      [-1.3, 1.9, 0.9],
      [0.5, -1.9, 1.3],
      [-1.7, -1.6, 1],
    ];
    let known = -1;
    return ({ t, dt, v, step }) => {
      const k = Math.round(v.k);
      const last = step === 3;
      const s = last ? run(0, dt) : play(step, dt);
      const pair = PAIRS[k];
      const plan = plans[k];
      if (k !== known) {
        known = k;
        plan.forEach(({ proton, light }, i) =>
          balls.paint(i, proton ? NUC.proton : NUC.neutron, light),
        );
        names[0](nuclide(pair[0], pair[1]));
        names[1](nuclide(pair[2], pair[3]));
      }
      const swing = smooth(s, 2.1, 2.6) * (1 - smooth(s, 4.6, 5.4));
      const long =
        0.16 * swing * Math.sin((s - 2.1) * 5.2) + 0.5 * smooth(s, 4, 5.4);
      const split = smooth(s, 4.7, 5.9);
      const fly = Math.max(0, s - 5.4);
      const out = 0.95 * split + fly * 0.42;
      const shiver = 0.01 + 0.03 * smooth(s, 2, 2.4) * (1 - smooth(s, 6.5, 8));
      // The lighter fragment is faster.
      const centres: V3[] = [
        [-out * 0.92 - 0.35 * split, 0, 0],
        [out * 1.3 + 0.35 * split, 0, 0],
      ];
      plan.forEach(({ part, place }, i) => {
        const [x, y, z] = spots[i];
        const neck =
          1 - 0.55 * smooth(s, 4, 5.3) * Math.exp(-((x * 0.42) ** 2));
        const thin = (1 - long * 0.42) * neck;
        const start: V3 = [
          x * BALL * (1 + long),
          y * BALL * thin,
          z * BALL * thin,
        ];
        let goal: V3;
        if (part < 2)
          goal = [
            centres[part][0] + place[0] * BALL,
            place[1] * BALL,
            place[2] * BALL,
          ];
        else {
          const way = FREE[part - 2];
          const far = split * 0.4 + fly * 0.62;
          goal = [way[0] * far, way[1] * far, way[2] * far];
        }
        balls.put(
          i,
          start[0] +
            (goal[0] - start[0]) * split +
            Math.sin(t * 13 + i * 1.7) * shiver,
          Y +
            start[1] +
            (goal[1] - start[1]) * split +
            Math.sin(t * 15 + i * 2.3) * shiver,
          start[2] + (goal[2] - start[2]) * split,
        );
      });
      shooter(
        straight([-4.4, Y, 0.2], [-reach * BALL * 0.6, Y, 0.2]),
        s / 2.1,
        s < 2.1,
      );
      flash([0, Y, 0.3], (s - 5) / 1.5);
      waves.forEach((wave, i) => {
        const a = [1.2, 4, 5.6][i];
        wave(
          [Math.cos(a) * 0.5, Y + Math.sin(a) * 0.5, 0.4],
          [Math.cos(a) * 4, Y + Math.sin(a) * 2.8, 0.8],
          (s - 5.1) / 2.2,
        );
      });
      glow.material.opacity = 0.45 * (1 - split);
      glow.scale.setScalar(5 + 1.2 * swing);
      parts.forEach((part, i) => {
        part.visible = split > 0.8;
        part.position.set(centres[i][0], Y, 0);
        trails[i].position.set(centres[i][0], Y, 0);
        trails[i].material.opacity = 0.6 * split;
      });
      word(
        s < 2.1
          ? "²³⁵₉₂U + ¹₀n"
          : s < 5
            ? "²³⁶₉₂U: it swings and stretches"
            : `${pair[4]} free neutrons and about 200 MeV`,
      );
    };
  },
};

export default function SplitUranium() {
  return <Stage lab={lab} />;
}
