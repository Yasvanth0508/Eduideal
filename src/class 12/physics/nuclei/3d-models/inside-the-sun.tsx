"use client";

import React from "react";
import * as THREE from "three";
import {
  noise,
  smooth,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  burst,
  comet,
  NUC,
  photon,
  stepClock,
  straight,
  swarm,
} from "../../shared/nuclei";

const NEUTRINO = "#8FF0E2";
const O: V3 = [0, 2.2, 0];

const lab: Lab = {
  title: "The Fire inside the Sun",
  badge: "4 ¹H → ⁴He",
  night: "ember",
  view: { position: [0.6, 3, 9], target: [0, 2.1, 0] },
  readouts: (_, mode) =>
    mode === "cycle"
      ? [
          ["Fuel", "4 hydrogen nuclei"],
          ["Result", "1 helium nucleus"],
          ["Energy released", "26.7 MeV"],
        ]
      : [
          ["Temperature of the core", "1.5 × 10⁷ K"],
          ["Age of the sun", "5 × 10⁹ years"],
          ["Hydrogen is left for", "another 5 × 10⁹ years"],
        ],
  modes: [
    {
      id: "cycle",
      label: "Proton-proton cycle",
      steps: [
        {
          title: "1. Two protons join",
          text: "One of the protons changes into a neutron. The result is deuterium. A positron and a neutrino fly away.",
          equation: "¹H + ¹H → ²H + e⁺ + ν + 0.42 MeV",
        },
        {
          title: "2. The positron vanishes",
          text: "The positron meets an electron. Matter and antimatter destroy each other, and two gamma photons are left.",
          equation: "e⁺ + e⁻ → γ + γ + 1.02 MeV",
        },
        {
          title: "3. One more proton",
          text: "Deuterium catches another proton and becomes light helium-3.",
          equation: "²H + ¹H → ³He + γ + 5.49 MeV",
        },
        {
          title: "4. Helium-4 is ready",
          text: "The first three steps happen twice. Then two helium-3 nuclei meet. They form normal helium and give two protons back.",
          equation: "³He + ³He → ⁴He + ¹H + ¹H + 12.86 MeV",
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
        [NUC.positron, "Positron"],
        [NUC.electron, "Electron"],
        [NUC.gamma, "Gamma photons"],
        [NEUTRINO, "Neutrino"],
      ],
      takeaway:
        "Four hydrogen nuclei become one helium nucleus and release 26.7 MeV.",
    },
    {
      id: "sun",
      label: "Cut the sun open",
      view: { position: [2.4, 3.6, 8.6], target: [0, 2.2, 0] },
      steps: [
        {
          title: "Only the core burns",
          text: "In the core of the sun gravity presses the hydrogen together. Here it is hot and dense enough for fusion: watch the flashes.",
        },
        {
          title: "Energy wanders outwards",
          text: "The energy needs a very long time to get out through the thick layers. At the surface it leaves as sunlight.",
        },
      ],
      legend: [
        ["#FFF3C4", "Core: fusion"],
        ["#FFB52E", "Inner layers"],
        ["#FF7A1A", "Outer layers"],
      ],
      takeaway:
        "Fusion of hydrogen is the source of energy of the sun and the stars.",
    },
  ],
  build(kit, mode) {
    if (mode === "sun") {
      const layers: [radius: number, color: string][] = [
        [1.85, "#FF7A1A"],
        [1.42, "#FF9F1F"],
        [0.95, "#FFC53D"],
      ];
      const body = kit.group(O);
      // Three quarters of each ball are left; the front corner is cut out.
      layers.forEach(([r, color], i) => {
        const skin = kit.material(color, {
          roughness: 0.6,
          side: THREE.DoubleSide,
        });
        kit.mesh(
          new THREE.SphereGeometry(r, 30, 22, 0, Math.PI * 1.5),
          skin,
          [0, 0, 0],
          body,
        ).userData.lift = -1.2 + i * 0.12;
        for (const turn of [0, Math.PI / 2]) {
          const face = kit.mesh(
            new THREE.CircleGeometry(
              r,
              40,
              turn ? -Math.PI / 2 : Math.PI / 2,
              Math.PI,
            ),
            new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
            [0, 0, 0],
            body,
          );
          face.rotation.y = turn;
          // Each layer lies a hair in front of the one below.
          if (turn) face.position.x = -0.015 * i;
          else face.position.z = -0.015 * i;
          face.userData.lift = i * 0.5;
        }
      });
      // The open corner looks at the student.
      body.rotation.y = Math.PI - 0.62;
      const core = kit.halo("#FFF3C4", 1.7, [O[0], O[1], O[2] + 0.75]);
      core.userData.lift = 2.4;
      const crown = kit.halo("#FF8A2A", 6.6, O);
      crown.userData.lift = -5;
      crown.material.opacity = 0.75;
      const flashes = Array.from({ length: 9 }, (_, i) => {
        const light = kit.halo("#FFFFFF", 0.3);
        light.userData.lift = 3;
        return { light, i };
      });
      const travellers = Array.from({ length: 16 }, (_, i) => {
        const light = kit.halo("#FFE9A0", 0.2);
        light.userData.lift = 3;
        return { light, i };
      });
      kit.label("Core", [0.35, 1.5, 2], { tone: "#FFF3C4" });
      kit.label("Surface", [2.6, 3.5, 0], { tone: "#FF7A1A" });
      return ({ t, step }) => {
        core.scale.setScalar(1.6 + 0.12 * Math.sin(t * 5));
        crown.scale.setScalar(6.5 + 0.25 * Math.sin(t * 2));
        for (const { light, i } of flashes) {
          const beat = t * 0.9 + i * 0.37;
          const round = Math.floor(beat);
          const u = beat - round;
          const a = noise(round * 9 + i, 3) * Math.PI * 2;
          const r = 0.5 * Math.sqrt(noise(round * 7 + i, 5));
          light.position.set(
            O[0] + Math.cos(a) * r,
            O[1] + Math.sin(a) * r,
            0.95,
          );
          light.scale.setScalar(0.12 + 0.5 * Math.sin(Math.PI * u));
          light.material.opacity = Math.sin(Math.PI * u);
        }
        for (const { light, i } of travellers) {
          // Light goes in zigzag through the layers and straight outside.
          const u = wrap(t * 0.07 + i / 16);
          const r = 0.4 + u * 3.4;
          const a =
            i * 2.4 +
            (r < 1.8 ? 0.5 * Math.sin(t * 2.2 + i * 3) : 0.5 * Math.sin(i * 3));
          light.visible = step === 1 || r > 1.8;
          light.position.set(
            O[0] + Math.cos(a) * r,
            O[1] + Math.sin(a) * r * 0.9,
            Math.min(r, 1.9) + 0.15,
          );
          light.material.opacity = 1 - smooth(u, 0.75, 1);
        }
      };
    }

    const ball = 0.3;
    const balls = swarm(kit, 6, ball);
    const flash = burst(kit, NUC.energy, 1.9, 18);
    const glow = kit.halo("#FFB35C", 5.5, O);
    glow.userData.lift = -4;
    glow.material.opacity = 0.35;
    const positron = comet(kit, NUC.positron, { ball: 0.13, sign: "+" });
    const electron = comet(kit, NUC.electron, { ball: 0.13, sign: "−" });
    const neutrino = comet(kit, NEUTRINO, { ball: 0.06, tail: 6 });
    const rays = [photon(kit, NUC.gamma, 1.3), photon(kit, NUC.gamma, 1.3)];
    const before = [0, 1].map(() => kit.group([0, 0, 0]));
    const after = kit.group([O[0], O[1], 0]);
    const names = before.map((parent) =>
      kit.label("", [0, 0.85, 0], { parent }),
    );
    const result = kit.label("", [0, 1.05, 0], {
      parent: after,
      tone: NUC.energy,
    });
    const clock = stepClock();
    const place: Record<number, V3[]> = {
      1: [[0, 0, 0]],
      2: [
        [-0.28, 0, 0],
        [0.28, 0, 0],
      ],
      3: [
        [0, 0.32, 0],
        [-0.29, -0.17, 0],
        [0.29, -0.17, 0],
      ],
      4: [
        [0.27, 0.2, 0.2],
        [-0.27, -0.2, 0.2],
        [-0.27, 0.2, -0.2],
        [0.27, -0.2, -0.2],
      ],
    };
    /** Kinds of nucleons (true = proton) left, right and in the product. */
    const plans: [
      left: boolean[],
      right: boolean[],
      out: boolean[],
      loose: number,
    ][] = [
      [[true], [true], [true, false], 0],
      [[], [], [], 0],
      [[true, false], [true], [true, false, true], 0],
      [[true, false, true], [true, false, true], [true, false, true, false], 2],
    ];
    const texts = [
      ["¹H", "¹H", "²H, deuterium"],
      ["", "", "two gamma photons"],
      ["²H", "¹H", "³He"],
      ["³He", "³He", "⁴He + 2 protons"],
    ];
    return ({ t, dt, step }) => {
      const s = clock(step, dt) % 7;
      const [left, right, out, loose] = plans[step];
      const meet = smooth(s, 0.3, 2.4);
      const gap = 3.2 * (1 - meet) + 0.55 * (1 - smooth(s, 2.3, 2.7));
      const done = s > 2.6;
      const spin = t * 0.8;
      const [c, w] = [Math.cos(spin), Math.sin(spin)];
      const put = (i: number, middle: V3, p: V3) =>
        balls.put(
          i,
          middle[0] + p[0] * c + p[2] * w,
          middle[1] + p[1],
          middle[2] + p[2] * c - p[0] * w,
        );
      for (let i = 0; i < 6; i++) balls.put(i, 0, 0, 0, 0);
      const go = Math.max(0, s - 2.6);
      if (!done) {
        left.forEach((proton, i) => {
          balls.paint(i, proton ? NUC.proton : NUC.neutron);
          put(i, [O[0] - gap, O[1], 0], place[left.length][i]);
        });
        right.forEach((proton, i) => {
          const k = left.length + i;
          balls.paint(k, proton ? NUC.proton : NUC.neutron);
          put(k, [O[0] + gap, O[1], 0], place[right.length][i]);
        });
      } else {
        out.forEach((proton, i) => {
          balls.paint(i, proton ? NUC.proton : NUC.neutron);
          put(i, O, place[out.length][i]);
        });
        for (let i = 0; i < loose; i++) {
          const side = i ? 1 : -1;
          balls.paint(4 + i, NUC.proton);
          balls.put(
            4 + i,
            O[0] + side * (0.6 + go * 0.95),
            O[1] - 0.2 - side * go * 0.35,
            0.3,
            go < 3.6 ? 1 : 0,
          );
        }
      }
      before.forEach((group, i) => {
        group.position.set(O[0] + (i ? gap : -gap), O[1], 0);
        group.visible = s < 2 && texts[step][i] !== "";
        names[i](texts[step][i]);
      });
      after.visible = go > 0.4;
      result(texts[step][2]);
      flash(O, go / 1.3);
      glow.material.opacity = 0.3 + 0.35 * Math.exp(-go) * (done ? 1 : 0);
      // Particles that leave
      const first = step === 0;
      const second = step === 1;
      const start: V3 = [O[0], O[1], 0.2];
      if (second) {
        positron(straight([O[0] - 3.3, O[1] + 0.5, 0], O), s / 2.6, s < 2.6);
        electron(straight([O[0] + 3.3, O[1] - 0.5, 0], O), s / 2.6, s < 2.6);
      } else {
        positron(
          straight(start, [O[0] + 3.9, O[1] + 1.3, 0.8]),
          go / 3,
          first && done,
        );
        electron(straight(start, start), 0, false);
      }
      neutrino(
        straight(start, [O[0] - 4.2, O[1] + 1.5, -0.6]),
        go / 1.7,
        first && done,
      );
      rays[0](
        start,
        [O[0] + 4.2, O[1] + (second ? 0.3 : 1.4), 0.4],
        go / 2.2,
        second || step === 2,
      );
      rays[1](start, [O[0] - 4.2, O[1] - 0.3, 0.4], go / 2.2, second);
    };
  },
};

export default function InsideTheSun() {
  return <Stage lab={lab} />;
}
