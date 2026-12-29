"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  Stage,
  type Kit,
  type Lab,
  type V3,
} from "../../shared/lab";
import { rad } from "../../shared/optics";
import { string } from "../../shared/waves";

const NOISE = "#E8590C";
const ANTI = "#1D74D8";
const loud = (v: Record<string, number>) =>
  Math.sqrt(Math.max(0, 1 + v.s ** 2 + 2 * v.s * Math.cos(rad(v.p))));

function head(kit: Kit) {
  const skin = kit.material("#F0C6A0", { roughness: 0.6 });
  const dark = kit.material("#1F2937", { clearcoat: 1 });
  const part = (
    radius: number,
    material: THREE.Material,
    at: V3,
    size: V3,
    lift = 0,
  ) => {
    const ball = kit.mesh(
      new THREE.SphereGeometry(radius, 26, 18),
      material,
      at,
    );
    ball.scale.set(...size);
    ball.userData.lift = lift;
    return ball;
  };
  const X = 2.55;
  kit.cylinder(0.3, 0.8, skin, [X, 0.95, 0], undefined, 0.26);
  part(1, kit.material("#2F6FE0"), [X, 0.12, 0], [1.15, 0.55, 0.65], -0.6);
  part(0.86, skin, [X, 2.05, 0], [0.88, 1.08, 0.92]);
  part(
    0.9,
    kit.material("#4A2F1F", { roughness: 0.9 }),
    [X, 2.42, -0.12],
    [0.92, 0.82, 0.9],
    -0.35,
  );
  for (const side of [-1, 1])
    part(0.07, dark, [X + side * 0.27, 2.12, 0.76], [1, 1.3, 1], 0.3);
  part(0.1, skin, [X, 1.95, 0.84], [0.8, 1, 1], 0.32);
  const smile = kit.mesh(
    new THREE.TorusGeometry(0.2, 0.026, 6, 20, Math.PI),
    kit.material("#B4443C"),
    [X, 1.72, 0.76],
  );
  smile.userData.lift = 0.3;
  const band = kit.mesh(
    new THREE.TorusGeometry(0.98, 0.075, 8, 32, Math.PI),
    dark,
    [X, 2.1, 0],
  );
  band.scale.y = 1.12;
  band.userData.lift = 0.5;
  for (const side of [-1, 1]) {
    const cup = kit.cylinder(0.36, 0.3, dark, [X + side * 0.93, 2.02, 0]);
    cup.rotation.z = Math.PI / 2;
    cup.userData.lift = 0.6;
    const ring = kit.cylinder(0.3, 0.06, kit.material(INK.current), [
      X + side * 1.1,
      2.02,
      0,
    ]);
    ring.rotation.z = Math.PI / 2;
    ring.userData.lift = side < 0 ? 0.7 : 0.4;
  }
  return smile;
}

const lab: Lab = {
  title: "Headphones That Make Silence",
  badge: "Sound + sound = silence",
  night: "lagoon",
  view: { position: [-0.6, 3, 8.8], target: [0.1, 2, 0] },
  controls: [
    {
      id: "p",
      label: "Phase of the second sound",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 180,
    },
    {
      id: "s",
      label: "Strength of the second sound",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 1,
      display: (value) => `${Math.round(value * 100)}%`,
    },
  ],
  readouts: (v) => [
    ["Amplitude in the ear", `${Math.round(loud(v) * 100)}% of the noise`],
    ["Intensity in the ear", `${Math.round(loud(v) ** 2 * 100)}% of the noise`],
    [
      "Interference",
      loud(v) < 0.25
        ? "destructive"
        : loud(v) > 1.75
          ? "constructive"
          : "in between",
    ],
  ],
  modes: [
    {
      id: "cancel",
      label: "Destructive",
      steps: [
        {
          title: "Only the noise",
          text: "The engine of an aeroplane makes a loud, steady noise. It enters the ear with its full strength.",
          set: { p: 180, s: 0 },
        },
        {
          title: "The opposite sound",
          text: "A tiny microphone hears the noise. The headphones play the same sound turned upside down. Each crest of the noise meets a trough. In the ear it becomes quiet.",
          equation: "Crest + trough = 0",
          set: { p: 180, s: 1 },
        },
        {
          title: "Not quite right",
          text: "If the second sound is a little late or too weak, some noise is left. Good headphones must calculate very fast.",
          equation: "I = I₁ + I₂ + 2√(I₁I₂) cos φ",
          set: { p: 140, s: 0.8 },
        },
      ],
      legend: [
        [NOISE, "Noise from outside"],
        [ANTI, "Sound of the headphones"],
        [INK.voltage, "What the ear hears"],
      ],
      takeaway:
        "In destructive interference two waves of equal strength and opposite phase cancel each other.",
    },
    {
      id: "add",
      label: "Constructive",
      steps: [
        {
          title: "Turn the phase",
          text: "Now both sounds are in step. Crest meets crest. The amplitude is doubled and the intensity is four times as large.",
          equation: "Crest + crest: I = 4I₀",
          set: { p: 0, s: 1 },
        },
      ],
      legend: [
        [NOISE, "First sound"],
        [ANTI, "Second sound"],
        [INK.voltage, "What the ear hears"],
      ],
      takeaway:
        "In constructive interference two waves in step help each other.",
    },
  ],
  build(kit) {
    const smile = head(kit);
    const plane = kit.group([-2.3, 3.62, -0.5]);
    const white = kit.material("#F8FAFC", { clearcoat: 1 });
    const body = kit.mesh(
      new THREE.SphereGeometry(0.3, 24, 16),
      white,
      [0, 0, 0],
      plane,
    );
    body.scale.set(2.9, 0.8, 0.8);
    const wing = kit.box(
      [0.45, 0.05, 1.9],
      kit.material("#CBD5E1"),
      [0, -0.05, 0.2],
      plane,
    );
    wing.rotation.y = 0.3;
    kit.box(
      [0.2, 0.36, 0.05],
      kit.material(INK.current),
      [-0.72, 0.28, 0],
      plane,
    ).rotation.z = 0.35;
    for (let i = 0; i < 5; i++)
      kit.mesh(
        new THREE.SphereGeometry(0.045, 12, 10),
        kit.material("#334155"),
        [-0.35 + i * 0.2, 0.06, 0.23],
        plane,
      ).userData.lift = 0.4;
    kit.label("Noise", [-3.05, 3.1, 0], { tone: NOISE });
    kit.label("Headphones: opposite sound", [-2.2, 1.98, 0], { tone: ANTI });
    kit.label("In the ear", [-2.9, 0.95, 0], { tone: INK.voltage });
    const waves = [
      { y: 2.72, tone: NOISE },
      { y: 1.62, tone: ANTI },
      { y: 0.5, tone: INK.voltage },
    ].map(({ y, tone }) => ({ y, line: string(kit, tone, 0.05) }));
    const from = -3.4;
    const to = 1.3;
    return ({ t, v }) => {
      const first = (x: number) => Math.sin((x * 1.15 - t * 0.9) * Math.PI * 2);
      const second = (x: number) =>
        v.s * Math.sin((x * 1.15 - t * 0.9) * Math.PI * 2 + rad(v.p));
      [first, second, (x: number) => first(x) + second(x)].forEach((f, i) => {
        const { y, line } = waves[i];
        line.draw(
          Array.from({ length: 91 }, (_, k): V3 => {
            const x = from + ((to - from) * k) / 90;
            return [x, y + 0.2 * f(x), 0.1];
          }),
        );
      });
      plane.position.y = 3.62 + 0.05 * Math.sin(t * 1.4);
      // Happy in silence, unhappy in noise.
      const calm = clamp(1.1 - loud(v)) * 2 - 1;
      smile.scale.y = calm > 0 ? -Math.max(0.15, calm) : Math.max(0.15, -calm);
      smile.position.y = calm > 0 ? 1.72 : 1.6;
    };
  },
};

export default function QuietHeadphones() {
  return <Stage lab={lab} />;
}
