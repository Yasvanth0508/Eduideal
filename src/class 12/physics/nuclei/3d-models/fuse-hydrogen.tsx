"use client";

import React from "react";
import * as THREE from "three";
import { num, smooth, Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import { burst, comet, NUC, story, straight, swarm } from "../../shared/nuclei";

const BARRIER = 400;
/** Height of the electric hill and of the deep hole in its middle. */
const RIM = 0.52;
const hill = (r: number) =>
  r < RIM
    ? 2.35 - 2.15 * (1 - smooth(r, 0.14, RIM))
    : 0.1 + 2.25 * (RIM / r) ** 1.25 * (1 - 0.65 * smooth(r, 2.4, 3.6));

const lab: Lab = {
  title: "Fuse Two Hydrogen Nuclei",
  badge: "²H + ³H → ⁴He + n",
  night: "ember",
  view: { position: [0.6, 3.2, 9], target: [0, 2.1, 0] },
  controls: [
    {
      id: "e",
      label: "Energy of the proton",
      unit: "keV",
      min: 50,
      max: 600,
      step: 10,
      initial: 200,
      modes: ["hill"],
    },
  ],
  readouts: (v, mode) =>
    mode === "hill"
      ? [
          ["Height of the hill", "about 400 keV"],
          ["Matching temperature", `${num((v.e * 7.73e6) / 1e9, 1)} × 10⁹ K`],
          [
            "The protons",
            v.e >= BARRIER ? "touch and fuse" : "are thrown back",
          ],
        ]
      : [
          ["Mass numbers", "2 + 3 = 4 + 1"],
          ["Energy of the neutron", "14.1 MeV"],
          ["Energy of the helium", "3.5 MeV"],
        ],
  modes: [
    {
      id: "fuse",
      label: "Fusion",
      steps: [
        {
          title: "Two kinds of hydrogen",
          text: "Deuterium has 1 neutron, tritium has 2. Both are positive and repel each other, so they must be very fast.",
          equation: "²₁H + ³₁H",
        },
        {
          title: "They touch",
          text: "As soon as they are only a few femtometres apart, the strong nuclear force grips. All five nucleons fall together.",
        },
        {
          title: "Helium is born",
          text: "Four nucleons form the very stable helium nucleus. The fifth one, a neutron, flies away with most of the energy.",
          equation: "→ ⁴₂He + ¹₀n + 17.6 MeV",
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
        [NUC.energy, "Energy"],
      ],
      takeaway:
        "In fusion light nuclei join to form a heavier nucleus and release energy.",
    },
    {
      id: "hill",
      label: "Over the hill",
      view: { position: [2.6, 4.5, 8.4], target: [0, 1.45, 0] },
      steps: [
        {
          title: "The electric hill",
          text: "For a proton the other proton is like a volcano: the electric repulsion is the slope. With too little energy it rolls back.",
          set: { e: 200 },
        },
        {
          title: "Into the crater",
          text: "With enough energy it reaches the edge. There the nuclear force begins, and the proton falls into the deep crater. This is fusion.",
          equation: "Barrier ≈ 400 keV",
          set: { e: 450 },
        },
        {
          title: "Why it must be hot",
          text: "Temperature means fast particles. That is why fusion needs many millions of kelvin.",
          equation: "(3/2) k T = K",
          set: { e: 400 },
        },
      ],
      legend: [
        ["#F2994A", "Electric repulsion"],
        ["#3EE787", "Nuclear attraction"],
        [NUC.proton, "Protons"],
      ],
      takeaway:
        "Nuclei must overcome their electric repulsion before the nuclear force can join them.",
    },
  ],
  build(kit, mode) {
    if (mode === "hill") {
      const profile = (from: number, to: number, steps: number) =>
        Array.from({ length: steps + 1 }, (_, i) => {
          const r = from + ((to - from) * i) / steps;
          return new THREE.Vector2(Math.max(0.001, r), hill(r));
        });
      const bands: [number, number, number, string][] = [
        [0.001, 0.34, 4, "#2FBF71"],
        [0.34, RIM, 3, "#8BD450"],
        [RIM, 0.75, 2, "#E2574C"],
        [0.75, 1.2, 3, "#F2794A"],
        [1.2, 2, 3, "#F2994A"],
        [2, 3.5, 4, "#E8B45C"],
      ];
      for (const [from, to, steps, color] of bands)
        kit.mesh(
          new THREE.LatheGeometry(profile(from, to, steps), 34),
          kit.material(color, { side: THREE.DoubleSide, roughness: 0.6 }),
        ).userData.lift = -0.5;
      const centre = kit.ion("+", NUC.proton, 0.24);
      centre.position.set(0, 0.45, 0);
      const ball = kit.ion("+", NUC.proton, 0.24);
      ball.userData.lift = 0.6;
      const glow = kit.halo("#FF9D9D", 1.2, [0, 0, 0], ball);
      glow.userData.lift = -0.3;
      const flash = burst(kit, NUC.energy, 2, 18);
      kit.label("Electric repulsion", [2.6, 1.35, 1.4], { tone: "#F2994A" });
      kit.label("Nuclear force", [0, 3.1, 0], { tone: NUC.glue });
      const word = kit.label("", [-2.2, 3.55, 0]);
      return ({ t, v }) => {
        const s = wrap(t * 0.17) * 5.9;
        const wins = v.e >= BARRIER;
        // Distance at which the kinetic energy is used up.
        let stop = RIM;
        if (!wins) {
          const top = 0.35 + (v.e / BARRIER) * 1.9;
          stop = 3.3;
          while (stop > RIM + 0.05 && hill(stop) < top) stop -= 0.02;
        }
        let r: number;
        if (s < 2.4) r = 3.4 - (3.4 - stop) * (1 - (1 - s / 2.4) ** 1.7);
        else if (wins) r = Math.max(0.03, stop * (1 - smooth(s, 2.4, 3)));
        else r = stop + (3.4 - stop) * Math.min(1, ((s - 2.4) / 2.4) ** 1.7);
        const angle = 0.6;
        ball.position.set(
          -Math.cos(angle) * r,
          hill(r) + 0.24,
          Math.sin(angle) * r,
        );
        if (wins && s > 3) ball.position.set(-0.2, 0.7, 0.16);
        flash([0, 1.2, 0], wins ? (s - 2.85) / 1.8 : 0);
        word(
          s < 2.4
            ? `${num(v.e, 0)} keV: rolling up`
            : wins
              ? "Into the crater: fusion!"
              : "Not enough energy: it rolls back",
        );
      };
    }

    const ball = 0.3;
    const balls = swarm(kit, 5, ball);
    // p n | p n n
    [true, false, true, false, false].forEach((proton, i) =>
      balls.paint(i, proton ? NUC.proton : NUC.neutron),
    );
    const d = 0.29;
    const two: V3[] = [
      [-d, 0, 0],
      [d, 0, 0],
    ];
    const three: V3[] = [
      [0, 0.33, 0],
      [-0.29, -0.17, 0],
      [0.29, -0.17, 0],
    ];
    const four: V3[] = [
      [0.29, 0.2, 0.2],
      [-0.29, -0.2, 0.2],
      [-0.29, 0.2, -0.2],
      [0.29, -0.2, -0.2],
    ];
    const O: V3 = [0, 2.2, 0];
    const lights = ["#FF9D7A", "#FF9D7A", NUC.energy].map((color) => {
      const light = kit.halo(color, 2.4);
      light.userData.lift = -1.5;
      return light;
    });
    const flash = burst(kit, NUC.energy, 2.5, 24);
    const neutron = comet(kit, NUC.neutron, { ball: ball * 0.98, tail: 9 });
    const tags = [0, 1, 2, 3].map(() => kit.group([0, 0, 0]));
    kit.label("²₁H deuterium", [0, 0.85, 0], { parent: tags[0] });
    kit.label("³₁H tritium", [0, 0.95, 0], { parent: tags[1] });
    kit.label("⁴₂He, 3.5 MeV", [0, 0.95, 0], {
      parent: tags[2],
      tone: NUC.energy,
    });
    kit.label("¹₀n, 14.1 MeV", [0, 0.65, 0], {
      parent: tags[3],
      tone: NUC.neutron,
    });
    const play = story([0, 2.6, 4.6, 8.4], 1, 1.5);
    return ({ t, dt, step }) => {
      const s = play(step, dt);
      const near = smooth(s, 0, 2.9) ** 0.8;
      const gap = 3.1 * (1 - near) + 0.72 * (1 - smooth(s, 2.7, 3.4));
      const spin = t * 0.9;
      const [c, w] = [Math.cos(spin), Math.sin(spin)];
      const melt = smooth(s, 2.8, 3.5);
      const heat = melt * (1 - smooth(s, 4.8, 5.4));
      const go = Math.max(0, s - 4.7);
      const helium: V3 = [O[0] - go * 0.36, O[1] - go * 0.12, 0];
      const turned = (p: V3): V3 => [
        p[0] * c + p[2] * w,
        p[1],
        p[2] * c - p[0] * w,
      ];
      const put = (i: number, from: V3, side: number, to: V3) => {
        const a = turned(from);
        const b = turned(to);
        const start: V3 = [O[0] + side * gap + a[0], O[1] + a[1], a[2]];
        const goal: V3 = [helium[0] + b[0], helium[1] + b[1], b[2]];
        const q = 0.05 * heat;
        balls.put(
          i,
          start[0] + (goal[0] - start[0]) * melt + Math.sin(t * 21 + i * 2) * q,
          start[1] + (goal[1] - start[1]) * melt + Math.sin(t * 24 + i * 3) * q,
          start[2] + (goal[2] - start[2]) * melt,
        );
      };
      put(0, two[0], -1, four[0]);
      put(1, two[1], -1, four[1]);
      put(2, three[0], 1, four[2]);
      put(3, three[1], 1, four[3]);
      put(4, three[2], 1, [0.1, 0.62, 0.1]);
      if (go > 0) balls.put(4, 0, 0, 0, 0);
      const from: V3 = [O[0] + 0.1, O[1] + 0.6, 0.1];
      const to: V3 = [4.3, 3.7, 0.9];
      neutron(straight(from, to), go / 3, go > 0);
      flash([O[0], O[1] + 0.2, 0.3], (s - 4.6) / 1.6);
      lights[0].position.set(O[0] - gap, O[1], 0);
      lights[1].position.set(O[0] + gap, O[1], 0);
      lights[2].position.set(...helium);
      lights[0].material.opacity = lights[1].material.opacity =
        0.5 * (1 - melt);
      lights[2].material.opacity = 0.8 * melt;
      lights[2].scale.setScalar(2.4 + 0.9 * heat);
      tags[0].position.set(O[0] - gap, O[1], 0);
      tags[1].position.set(O[0] + gap, O[1], 0);
      tags[2].position.set(...helium);
      const u = Math.min(1, go / 3);
      tags[3].position.set(
        from[0] + (to[0] - from[0]) * u,
        from[1] + (to[1] - from[1]) * u,
        0.8,
      );
      tags[0].visible = tags[1].visible = s < 2.4;
      tags[2].visible = go > 0.5;
      tags[3].visible = go > 0.5 && u < 0.97;
    };
  },
};

export default function FuseHydrogen() {
  return <Stage lab={lab} />;
}
