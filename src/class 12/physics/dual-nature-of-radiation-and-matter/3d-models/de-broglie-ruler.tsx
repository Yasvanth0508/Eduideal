"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  scientific,
  spread,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

const H = 6.63e-34;
const THINGS = [
  {
    name: "electron",
    mass: 9.11e-31,
    color: INK.electron,
    sign: "−",
    size: 0.2,
  },
  { name: "proton", mass: 1.67e-27, color: "#FF6B6B", sign: "+", size: 0.3 },
];
const UNIT = 4.2; // picture units per nanometre
const electron = (v: number) => (H / (9.11e-31 * v * 1e6)) * 1e9;
const lab: Lab = {
  title: "The Wavelength of Matter",
  badge: "λ = h/p",
  night: "neon",
  view: { position: [0.6, 3.3, 9.4], target: [0, 2, 0] },
  controls: [
    {
      id: "v",
      label: "Speed",
      min: 1,
      max: 15,
      step: 0.1,
      initial: 5.4,
      modes: ["electron", "mass"],
      display: (value) => `${num(value, 1)} × 10⁶ m/s`,
    },
    {
      id: "b",
      label: "Speed of the ball",
      unit: "m/s",
      min: 1,
      max: 40,
      step: 1,
      initial: 30,
      modes: ["ball"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "ball")
      return [
        ["Mass", "0.150 kg"],
        ["Momentum p = mv", `${num(0.15 * v.b, 2)} kg m/s`],
        ["Wavelength λ = h/p", `${scientific(H / (0.15 * v.b))} m`],
        ["Size of one atom", "about 10⁻¹⁰ m"],
      ];
    const p = 9.11e-31 * v.v * 1e6;
    return [
      ["Momentum of the electron", `${scientific(p)} kg m/s`],
      ["Wavelength of the electron", `${num(electron(v.v), 3)} nm`],
      ...(mode === "mass"
        ? ([
            [
              "Wavelength of the proton",
              `${scientific((H / (1.67e-27 * v.v * 1e6)) * 1e9)} nm`,
            ],
          ] as [string, string][])
        : ([["Distance of the atoms", "about 0.25 nm"]] as [string, string][])),
    ];
  },
  modes: [
    {
      id: "electron",
      label: "Electron",
      steps: [
        {
          title: "An electron with its wave",
          text: "De Broglie said: every moving particle has a wave. For this electron the wavelength is 0.135 nm, similar to X-rays.",
          equation: "λ = h/(mv)",
          set: { v: 5.4 },
        },
        {
          title: "Compare it with atoms",
          text: "The row of atoms is our ruler. The wavelength is about as large as an atom. So a crystal can show the wave nature of electrons.",
          equation: "λ = 0.135 nm",
          set: { v: 5.4 },
        },
        {
          title: "Slow electron",
          text: "A slow electron has a small momentum and a long wave.",
          equation: "small p → large λ",
          set: { v: 1.5 },
        },
        {
          title: "Fast electron",
          text: "A fast electron has a large momentum and a short wave.",
          equation: "large p → small λ",
          set: { v: 14 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        ["#3CDDF2", "Matter wave"],
        ["#7C9CC8", "Atoms of a crystal"],
      ],
      takeaway: "The wavelength becomes shorter when the momentum grows.",
    },
    {
      id: "mass",
      label: "Electron and proton",
      steps: [
        {
          title: "Same speed, different mass",
          text: "The proton is about 1830 times as heavy as the electron. At the same speed its wavelength is 1830 times as short. In this picture its wave looks like a straight line.",
          equation: "λ ∝ 1/m",
          set: { v: 3 },
        },
        {
          title: "The charge does not matter",
          text: "One is negative and the other positive. For the wavelength only mass and speed count.",
          equation: "λ = h/(mv)",
          set: { v: 5.4 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        ["#FF6B6B", "Proton"],
        ["#3CDDF2", "Matter wave"],
      ],
      takeaway: "Heavier particles have shorter waves at the same speed.",
    },
    {
      id: "ball",
      label: "Cricket ball",
      steps: [
        {
          title: "A ball has a wave, too",
          text: "A ball of 150 g flies with 30 m/s. Its wavelength is about 10²⁴ times smaller than an atom. No instrument can measure this.",
          equation: "λ = 1.47 × 10⁻³⁴ m",
          set: { b: 30 },
        },
        {
          title: "Throw it slowly",
          text: "Even a very slow ball does not help. Its mass is far too large.",
          equation: "λ = 4.42 × 10⁻³³ m",
          set: { b: 1 },
        },
      ],
      legend: [["#C0222E", "Ball of 150 g"]],
      takeaway:
        "Matter waves can be noticed only for very light particles, such as electrons.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 3);
    if (mode === "ball") {
      const ball = kit.group();
      kit.mesh(
        new THREE.SphereGeometry(0.62, 34, 24),
        kit.material(INK.current, { clearcoat: 1 }),
        [0, 0, 0],
        ball,
      );
      for (const s of [-0.07, 0.07]) {
        const seam = kit.mesh(
          new THREE.TorusGeometry(0.618, 0.02, 6, 48),
          kit.material("#F8FAFC"),
          [0, 0, s],
          ball,
        );
        seam.userData.lift = 0.4;
      }
      const line = kit.cylinder(
        0.014,
        7.4,
        new THREE.MeshBasicMaterial({ color: "#3CDDF2" }),
        [0, 2.2, 0],
      );
      line.rotation.z = Math.PI / 2;
      line.userData.lift = -0.5;
      kit.label("Its wave: far too short to be seen", [0, 1.15, 0.4], {
        tone: "#3CDDF2",
      });
      let place = 0.3;
      return ({ dt, v }) => {
        place += dt * (0.02 + v.b * 0.009);
        ball.position.set(-3.6 + wrap(place) * 7.2, 2.2, 0);
        ball.rotation.z = -place * 14;
        ball.rotation.x = 0.5;
      };
    }
    const both = mode === "mass";
    const lanes = both ? [3.1, 1.35] : [2.75];
    const runners = lanes.map((y, k) => {
      const { name, color, sign, size, mass } = THINGS[k];
      const ball = kit.ion(
        sign,
        color,
        size,
        undefined,
        k ? "#ffffff" : "#713f12",
      );
      const wave = string(kit, "#3CDDF2", 0.035);
      wave.mesh.material = new THREE.MeshBasicMaterial({ color: "#3CDDF2" });
      if (both) kit.label(name, [-3.4, y + 0.75, 0], { tone: color });
      return { y, ball, wave, ratio: mass / 9.11e-31 };
    });
    const mark = kit.group();
    const write = kit.label("", [0, 0, 0], { parent: mark, tone: "#3CDDF2" });
    const ruler = kit.box(
      [1, 0.04, 0.04],
      new THREE.MeshBasicMaterial({ color: "#FFFFFF" }),
      [0, 0, 0],
    );
    ruler.userData.lift = 0.4;
    if (!both) {
      const step = 0.25 * UNIT;
      for (let i = -3; i <= 3; i++)
        for (const z of [-0.55, 0.55]) {
          const atom = kit.ion("", "#7C9CC8", 0.44);
          atom.position.set(i * step, 0.75, z + spread(i + 4, 1) * 0.02);
        }
      kit.label("Atoms, 0.25 nm apart", [2.6, 1.42, 0.6]);
    }
    let phase = 0;
    return ({ dt, v }) => {
      phase += dt * (0.05 + v.v * 0.02);
      const x = -3.2 + wrap(phase) * 6.4;
      const long = electron(v.v) * UNIT;
      runners.forEach(({ y, ball, wave, ratio }) => {
        ball.position.set(x, y, 0.1);
        const own = long / ratio;
        const POINTS = 260;
        wave.draw(
          Array.from({ length: POINTS + 1 }, (_, i): V3 => {
            const at = -3.7 + (i / POINTS) * 7.4;
            const high =
              own < 0.08 ? 0 : 0.42 * Math.exp(-(((at - x) / 2.2) ** 2));
            return [
              at,
              y + Math.sin(((at - x) / own) * Math.PI * 2 + Math.PI / 2) * high,
              0,
            ];
          }),
        );
      });
      const y = lanes[0];
      const left = Math.min(Math.max(x, -3.2), 3.2 - long);
      ruler.scale.x = long;
      ruler.position.set(left + long / 2, y + 0.62, 0.1);
      mark.position.set(left + long / 2, y + 0.92, 0.1);
      write(`λ = ${num(electron(v.v), 3)} nm`);
    };
  },
};

export default function DeBroglieRuler() {
  return <Stage lab={lab} />;
}
