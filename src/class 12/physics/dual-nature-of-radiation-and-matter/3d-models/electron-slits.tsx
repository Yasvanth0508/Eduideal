"use client";

import React from "react";
import * as THREE from "three";
import { INK, noise, num, Stage, wrap, type Lab } from "../../shared/lab";

const MOST = 700;
/** Places of the hits, taken from the intensity of the pattern. */
function places(speed: number, balls: boolean) {
  const CELLS = 400;
  const sum = [0];
  for (let i = 0; i < CELLS; i++) {
    const z = ((i + 0.5) / CELLS - 0.5) * 3.4;
    const weight = balls
      ? Math.exp(-(((Math.abs(z) - 0.55) / 0.16) ** 2))
      : Math.cos((z * Math.PI * speed) / 0.95) ** 2 *
        Math.exp(-((z / 1.15) ** 2));
    sum.push(sum[i] + weight);
  }
  const total = sum[CELLS];
  return Array.from({ length: MOST }, (_, i) => {
    const goal = noise(i, 3) * total;
    let low = 0;
    let high = CELLS;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (sum[middle] > goal) high = middle;
      else low = middle;
    }
    const part = (goal - sum[low]) / (sum[high] - sum[low] || 1);
    return ((low + part) / CELLS - 0.5) * 3.4;
  });
}
const lab: Lab = {
  title: "Particle or Wave? Ask the Electron",
  badge: "Matter waves",
  night: "neon",
  view: { position: [-5, 4.4, 8.6], target: [0.1, 1.85, 0] },
  controls: [
    {
      id: "c",
      label: "Number of particles",
      min: 0,
      max: MOST,
      step: 10,
      initial: 20,
    },
    {
      id: "s",
      label: "Speed of the electrons",
      min: 0.6,
      max: 2,
      step: 0.1,
      initial: 1,
      modes: ["electrons"],
      display: (value) => `${num(value, 1)} ×`,
    },
  ],
  readouts: (v, mode) => [
    ["Hits on the screen", num(v.c, 0)],
    [
      "Pattern",
      mode === "balls"
        ? "two bands"
        : v.c < 80
          ? "seems random"
          : "many stripes",
    ],
    ...(mode === "balls"
      ? []
      : ([["Wavelength λ = h/(mv)", `${num(1 / v.s, 2)} ×`]] as [
          string,
          string,
        ][])),
  ],
  modes: [
    {
      id: "electrons",
      label: "Electrons",
      steps: [
        {
          title: "One by one",
          text: "Electrons fly one after the other through a wall with two slits. Each one makes a single dot on the screen. So it arrives like a particle.",
          set: { c: 20, s: 1 },
        },
        {
          title: "Many dots",
          text: "After many electrons stripes appear! In some places many electrons arrive, in others almost none. Only waves can make such a pattern.",
          equation: "electron = particle and wave",
          set: { c: 700, s: 1 },
        },
        {
          title: "Faster electrons",
          text: "Faster electrons have a shorter wavelength, so the stripes move closer together.",
          equation: "λ = h/(mv)",
          set: { c: 700, s: 1.8 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        ["#3CDDF2", "Matter wave"],
      ],
      takeaway:
        "A moving particle sometimes acts as a particle and sometimes as a wave.",
    },
    {
      id: "balls",
      label: "Balls",
      steps: [
        {
          title: "Throw small balls",
          text: "Balls fly through one slit or the other and make two bands on the screen. There are no stripes.",
          set: { c: 700 },
        },
        {
          title: "Why no wave?",
          text: "A ball has a matter wave, too. But the ball is so heavy that its wavelength is far too short to be noticed.",
          equation: "λ ≈ 10⁻³⁴ m",
          set: { c: 700 },
        },
      ],
      legend: [["#F0801A", "Ball"]],
      takeaway: "Large bodies behave only like particles in everyday life.",
    },
  ],
  build(kit, mode) {
    const balls = mode === "balls";
    const tone = balls ? "#F0801A" : INK.electron;
    kit.shadow(0, 0, 8, 4);
    const WALL = 0;
    const SCREEN = 2.9;
    const Y = 1.75;
    const gun = kit.cylinder(0.28, 1, kit.metal("#7A6BB0"), [-3.3, Y, 0]);
    gun.rotation.z = Math.PI / 2;
    const mouth = kit.cylinder(0.33, 0.14, kit.metal("#CBD5E1"), [-2.78, Y, 0]);
    mouth.rotation.z = Math.PI / 2;
    kit.cylinder(0.07, 1.5, kit.material("#5B4A8A"), [-3.3, 0.75, 0]);
    kit.label(balls ? "Ball thrower" : "Electron gun", [-3.2, 2.45, 0]);
    const stone = kit.material("#6A5AA0");
    for (const [z, wide] of [
      [-1.125, 0.95],
      [0, 0.7],
      [1.125, 0.95],
    ])
      kit.box([0.1, 2.6, wide], stone, [WALL, Y, z]).userData.lift = -0.2;
    for (const y of [0.4, 3.1])
      kit.box([0.1, 0.3, 3.2], stone, [WALL, y, 0]).userData.lift = -0.3;
    kit.label("Two slits", [WALL, 3.6, 0]);
    kit.box([0.08, 2.7, 3.6], kit.material("#1B0F33"), [
      SCREEN + 0.06,
      Y,
      0,
    ]).userData.lift = -3;
    kit.label("Screen", [SCREEN, 3.5, 0]);
    const dots = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.03, 6, 5),
      new THREE.MeshBasicMaterial({ color: tone }),
      MOST,
    );
    dots.frustumCulled = false;
    kit.root.add(dots);
    const matrix = new THREE.Matrix4();
    let shown = "";
    let spots: number[] = [];
    // Matter waves behind the slits
    const rings = balls
      ? []
      : Array.from({ length: 12 }, (_, i) => {
          const skin = new THREE.MeshBasicMaterial({
            color: "#3CDDF2",
            transparent: true,
            opacity: 0.4,
          });
          const ring = kit.mesh(
            new THREE.TorusGeometry(1, 0.012, 5, 30, Math.PI),
            skin,
            [WALL, Y, i % 2 ? 0.5 : -0.5],
          );
          ring.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
          return { ring, skin, start: Math.floor(i / 2) / 6 };
        });
    const flying = Array.from({ length: 4 }, () =>
      balls ? kit.ion("", tone, 0.13) : kit.electron(),
    );
    return ({ t, v }) => {
      const speed = Math.round((v.s ?? 1) * 20) / 20;
      const count = Math.round(v.c);
      const key = `${speed}|${count}`;
      if (key !== shown) {
        if (!shown.startsWith(`${speed}|`)) spots = places(speed, balls);
        shown = key;
        for (let i = 0; i < count; i++)
          dots.setMatrixAt(
            i,
            matrix.makeTranslation(
              SCREEN,
              Y + (noise(i, 7) - 0.5) * 2.3,
              spots[i],
            ),
          );
        dots.count = count;
        dots.visible = count > 0;
        dots.instanceMatrix.needsUpdate = true;
      }
      rings.forEach(({ ring, skin, start }) => {
        const u = wrap(t * 0.25 + start);
        ring.scale.setScalar(0.08 + u * 2.7);
        skin.opacity = 0.55 * (1 - u);
      });
      flying.forEach((ball, i) => {
        const u = wrap(t * 0.36 + i / 4);
        const turn = Math.floor(t * 0.36 + i / 4) * 4 + i;
        const slit = turn % 2 ? 0.5 : -0.5;
        const end = spots[turn % MOST] ?? 0;
        const x = -2.7 + u * (SCREEN + 2.7);
        const before = Math.min(1, u / 0.482);
        const after = Math.max(0, (u - 0.482) / 0.518);
        const goal = balls ? Math.abs(end) * Math.sign(slit) : end;
        // Between wall and screen the electron has no definite path.
        ball.visible = balls || u < 0.47 || u > 0.95;
        ball.position.set(x, Y, slit * before + (goal - slit) * after);
      });
    };
  },
};

export default function ElectronSlits() {
  return <Stage lab={lab} />;
}
