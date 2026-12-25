"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  flames,
  flow,
  Helix,
  INK,
  noise,
  spread,
  num,
  Stage,
  winding,
  wrap,
  type Lab,
} from "../../shared/lab";

const lab: Lab = {
  title: "Inside Two Resistors",
  badge: "Wire-wound and carbon",
  view: { position: [0.8, 3, 8.8], target: [0, 2, 0] },
  controls: [
    {
      id: "n",
      label: "Turns of wire",
      min: 4,
      max: 14,
      step: 1,
      initial: 6,
      modes: ["wire"],
    },
    {
      id: "t",
      label: "Temperature",
      unit: "°C",
      min: 20,
      max: 220,
      step: 10,
      initial: 20,
      modes: ["wire"],
    },
    {
      id: "c",
      label: "Carbon in the mixture",
      unit: "%",
      min: 20,
      max: 90,
      step: 5,
      initial: 40,
      modes: ["carbon"],
    },
  ],
  readouts: (v, mode) =>
    mode === "wire"
      ? [
          ["Manganin wire", `${num(v.n * 5 * (1 + 2e-5 * (v.t - 20)), 2)} Ω`],
          [
            "Same coil made of copper",
            `rises by ${num(0.39 * (v.t - 20), 0)} %`,
          ],
        ]
      : [
          ["Carbon", `${num(v.c, 0)} %`],
          ["Resistance", v.c < 35 ? "very high" : v.c < 65 ? "medium" : "low"],
        ],
  modes: [
    {
      id: "wire",
      label: "Wire-wound",
      steps: [
        {
          title: "A long wire in a small space",
          text: "A thin alloy wire is wound on a ceramic rod. The electrons must travel round every turn.",
          set: { n: 6, t: 20 },
        },
        {
          title: "More turns, more resistance",
          text: "Twice the turns means twice the length of wire, so the resistance doubles.",
          equation: "R ∝ l",
          set: { n: 12 },
        },
        {
          title: "Warm it up",
          text: "The wire is manganin, constantan or nichrome. Heating changes its resistance very little, so its value can be trusted.",
          set: { t: 220 },
        },
      ],
      legend: [
        ["#B9A27A", "Alloy wire"],
        ["#E8EDF3", "Ceramic rod"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "Wire-wound resistors use alloys because their resistivity hardly changes with temperature.",
    },
    {
      id: "carbon",
      label: "Carbon",
      steps: [
        {
          title: "Carbon grains in a binder",
          text: "Dark carbon grains conduct. The clay-like binder does not. Electrons hop from grain to grain.",
          set: { c: 40 },
        },
        {
          title: "More carbon, less resistance",
          text: "More grains touch each other, so there are more paths and the resistance falls.",
          set: { c: 90 },
        },
        {
          title: "Small and cheap",
          text: "Only the mixture changes, never the size. That is why carbon resistors are compact and cheap. Coloured bands tell their value.",
          set: { c: 60 },
        },
      ],
      legend: [
        ["#2B3038", "Carbon grain"],
        ["#E3C9A0", "Binder and coating"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "Carbon resistors are compact and cheap. Their value is marked by the colour code.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.2);
    for (const side of [-1, 1]) {
      kit.cylinder(0.09, 1.1, kit.metal("#CBD5E1"), [
        side * 3.1,
        2.1,
        0,
      ]).rotation.z = Math.PI / 2;
      kit.cylinder(0.86, 0.22, kit.metal("#94A3B8"), [
        side * 2.55,
        2.1,
        0,
      ]).rotation.z = Math.PI / 2;
    }
    if (mode === "wire") {
      kit.cylinder(
        0.6,
        4.9,
        kit.material("#E8EDF3", { roughness: 0.8 }),
        [0, 2.1, 0],
      ).rotation.z = Math.PI / 2;
      const alloy = kit.material("#B9A27A", { metalness: 0.6 });
      const coil = kit.mesh(new THREE.BufferGeometry(), alloy, [0, 2.1, 0]);
      const turns = kit.label("", [0, 3.45, 0], { tone: "#B9A27A" });
      const balls = Array.from({ length: 16 }, () => kit.electron());
      const fire = flames(kit, [0, 0.45, 0], 5, 0.8);
      let path = new Helix(0.76, 4.8, 6);
      let shown = 0;
      let phase = 0;
      return ({ dt, t, v }) => {
        const n = Math.round(v.n);
        if (n !== shown) {
          shown = n;
          coil.geometry.dispose();
          coil.geometry = winding(0.68, 4.8, n, 0.07);
          path = new Helix(0.76, 4.8, n);
          turns(`${n} turns → ${num(n * 5)} Ω`);
        }
        phase += (dt * 0.55) / n;
        balls.forEach((ball, i) => {
          path.getPoint(wrap(phase + i / balls.length), ball.position);
          ball.position.y += 2.1;
        });
        fire(clamp((v.t - 40) / 180), t);
      };
    }
    const shell = kit.cylinder(
      0.84,
      4.9,
      kit.material("#E3C9A0", { opacity: 0.3 }),
      [0, 2.1, 0],
    );
    shell.rotation.z = Math.PI / 2;
    const grain = new THREE.SphereGeometry(0.17, 12, 9);
    const dark = kit.material("#2B3038", { roughness: 0.4 });
    const grains = Array.from({ length: 74 }, (_, i) => {
      const angle = spread(i, 0) * Math.PI * 2;
      const reach = Math.sqrt(spread(i, 1)) * 0.64;
      return kit.mesh(grain, dark, [
        -2.25 + (4.5 * ((i * 29) % 74)) / 73,
        2.1 + Math.cos(angle) * reach,
        Math.sin(angle) * reach,
      ]);
    });
    const paths = [0, 1, 2].map((k) =>
      flow(
        kit,
        kit.path(
          Array.from({ length: 11 }, (_, i) => [
            -2.4 + i * 0.48,
            2.1 + (noise(i, k + 7) - 0.5) * 0.95,
            0.55 + (noise(i, k + 11) - 0.5) * 0.5,
          ]),
        ),
        5,
      ),
    );
    kit.label("Carbon grains", [-1.3, 3.4, 0], {
      to: [-1.1, 2.6, 0.3],
      tone: "#2B3038",
    });
    kit.label("Binder", [1.4, 3.4, 0], {
      to: [1.4, 2.7, 0.3],
      tone: "#D6B27A",
    });
    return ({ dt, v }) => {
      grains.forEach((ball, i) => (ball.visible = i < v.c * 0.82));
      paths.forEach((run, k) =>
        run(dt, 0.05 + v.c * 0.0025, v.c > 25 + k * 22),
      );
    };
  },
};

export default function InsideResistors() {
  return <Stage lab={lab} />;
}
