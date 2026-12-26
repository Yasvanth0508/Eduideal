"use client";

import React from "react";
import * as THREE from "three";
import { clamp, INK, num, Stage, type Kit, type Lab } from "../../shared/lab";
import { RAY } from "../../shared/optics";
import { add, fall, plate, pool } from "../../shared/ripples";

const WALL = 1.05;
const POINTS = 17;
const SEA = 0.5;
const DOOR = 1.0;

function boat(kit: Kit, color: string) {
  const group = kit.group();
  const hull = kit.mesh(
    new THREE.CylinderGeometry(0.24, 0.13, 0.18, 26),
    kit.material(color, { clearcoat: 1 }),
    [0, 0.08, 0],
    group,
  );
  hull.scale.x = 1.7;
  const mast = kit.cylinder(
    0.018,
    0.62,
    kit.metal("#CBD5E1"),
    [0, 0.45, 0],
    group,
  );
  mast.userData.lift = 0.1;
  const sail = kit.mesh(
    new THREE.ShapeGeometry(
      new THREE.Shape([
        new THREE.Vector2(0.03, 0.22),
        new THREE.Vector2(0.4, 0.22),
        new THREE.Vector2(0.03, 0.78),
      ]),
    ),
    kit.material("#F8FAFC", { side: THREE.DoubleSide }),
    [0, 0, 0.02],
    group,
  );
  sail.userData.lift = 0.15;
  return group;
}
function person(kit: Kit, shirt: string) {
  const group = kit.group();
  kit.cylinder(0.17, 0.5, kit.material(shirt), [0, 0.28, 0], group, 0.11);
  const face = kit.mesh(
    new THREE.SphereGeometry(0.16, 20, 14),
    kit.material("#F0C6A0"),
    [0, 0.67, 0],
    group,
  );
  face.userData.lift = 0.05;
  return group;
}

const lab: Lab = {
  title: "Waves Go Round the Corner",
  badge: "Small opening → strong bending",
  night: "lagoon",
  view: { position: [0, 5.5, 7.2], target: [0, 0.35, 0.1] },
  controls: [
    {
      id: "g",
      label: "Width of the opening",
      min: 0.5,
      max: 6,
      step: 0.1,
      initial: 6,
      modes: ["harbour"],
      display: (value) => `${num(value, 1)} λ`,
    },
    {
      id: "l",
      label: "Wavelength",
      min: 0.18,
      max: 1.4,
      step: 0.02,
      initial: 1.2,
      modes: ["door"],
      display: (value) => `${num(value / DOOR, 2)} × door width`,
    },
  ],
  readouts: (v, mode) =>
    mode === "harbour"
      ? [
          ["Opening a", `${num(v.g, 1)} λ`],
          [
            "First dark direction",
            v.g > 1
              ? `${num((Math.asin(1 / v.g) * 180) / Math.PI, 0)}°`
              : "none, spreads everywhere",
          ],
          ["Bending", v.g < 1.5 ? "strong" : v.g < 3 ? "medium" : "weak"],
        ]
      : [
          ["Opening / wavelength", num(DOOR / v.l, 1)],
          [
            "Behind the corner",
            v.l > 0.8
              ? "the wave arrives"
              : v.l > 0.4
                ? "a weak wave"
                : "almost nothing",
          ],
        ],
  modes: [
    {
      id: "harbour",
      label: "Harbour gate",
      steps: [
        {
          title: "A wide gate",
          text: "Straight waves from the sea meet a wall with a wide opening. They pass almost straight on. The red boat behind the wall lies in calm water.",
          equation: "a ≫ λ → hardly any bending",
          set: { g: 6 },
        },
        {
          title: "Make it narrower",
          text: "Close the gate slowly. The waves spread more and more to the sides.",
          set: { g: 2 },
        },
        {
          title: "As narrow as a wavelength",
          text: "Now the opening is as small as the wavelength. It works like a single point source. Round waves fill the whole harbour and rock the red boat too. This bending is diffraction.",
          equation: "a ≤ λ → strong diffraction",
          set: { g: 0.8 },
        },
      ],
      legend: [
        ["#38BDF8", "Crests of the waves"],
        [RAY.red, "Boat in the shadow of the wall"],
        [RAY.sun, "Boat behind the opening"],
      ],
      takeaway:
        "The smaller the opening compared with the wavelength, the more the wave spreads.",
    },
    {
      id: "door",
      label: "Sound and light",
      steps: [
        {
          title: "Sound: long waves",
          text: "A friend calls through a door. The waves of the voice are about as long as the door is wide. They bend round the corner and you can hear the friend.",
          equation: "λ ≈ a → strong diffraction",
          set: { l: 1.2 },
        },
        {
          title: "Shorter waves",
          text: "Make the wavelength shorter. The wave goes straighter and less of it comes round the corner.",
          set: { l: 0.5 },
        },
        {
          title: "Light: very short waves",
          text: "The waves of light are a million times shorter than the door. So they go practically straight on. You hear your friend, but you cannot see him.",
          equation: "λ ≪ a → hardly any diffraction",
          set: { l: 0.18 },
        },
      ],
      legend: [
        [RAY.green, "Crests of the waves"],
        [INK.negative, "Friend who calls"],
        [RAY.orange, "You, behind the corner"],
      ],
      takeaway:
        "We notice diffraction only when the opening is about as small as the wavelength.",
    },
  ],
  build(kit, mode) {
    const sea = mode === "harbour";
    const field = pool(kit, {
      width: 6.8,
      depth: 5,
      cols: 180,
      tone: sea ? "#38BDF8" : RAY.green,
      deep: sea ? "#06264A" : "#05222B",
      relief: sea ? 0.8 : 0,
      calm: sea ? 0.42 : 0.2,
      gain: 0.95,
    });
    const wall = plate(
      kit,
      6.8,
      sea ? 0.42 : 1.1,
      WALL,
      sea ? "#A8A29E" : "#B79C6C",
    );
    const floats = sea
      ? [
          { item: boat(kit, "#E5484D"), x: 2.35, z: -0.35 },
          { item: boat(kit, "#FACC15"), x: 0, z: -1.5 },
        ]
      : [
          { item: person(kit, INK.negative), x: 0, z: 2.15 },
          { item: person(kit, "#F97316"), x: 2.3, z: -0.4 },
        ];
    for (const { item, x, z } of floats) item.position.set(x, 0.07, z);
    if (!sea) {
      kit.label("Friend", [0, 1.15, 2.15], { tone: INK.negative });
      kit.label("You", [2.3, 1.15, -0.4], { tone: "#F97316" });
    }
    return ({ t, v }) => {
      const wave = sea ? SEA : v.l;
      const open = sea ? v.g * SEA : DOOR;
      const half = open / 2;
      const source = 2.15;
      const key = `${wave.toFixed(2)}|${open.toFixed(2)}`;
      const strength = clamp(Math.sqrt(open / wave) * 0.95, 0.5, 1.6);
      field.solve(key, (x, z, out) => {
        if (z > WALL) {
          if (sea) add(out, 2.5 - z, 1 / wave, 0.85);
          else {
            const r = Math.hypot(x, z - source);
            add(out, r, 1 / wave, 1.1 * fall(r));
          }
          return;
        }
        // Huygens: every point of the opening sends out a wavelet.
        for (let i = 0; i < POINTS; i++) {
          const from = half * ((2 * i + 1) / POINTS - 1);
          const r = Math.hypot(x - from, z - WALL);
          const early = sea ? 2.5 - WALL : Math.hypot(from, source - WALL);
          const lean = 0.35 + (0.65 * (WALL - z)) / (r + 0.01);
          add(
            out,
            r,
            1 / wave,
            (strength * lean * 1.25) / POINTS / Math.sqrt(0.35 + 0.5 * r),
            early / wave,
          );
        }
      });
      const turns = (t * 0.42) / wave ** 0.6;
      field.paint(turns);
      wall([[-half, half]]);
      if (sea)
        floats.forEach(({ item, x, z }) => {
          const here = field.height(x, z, turns);
          item.position.y = 0.05 + 0.16 * here;
          item.rotation.z =
            0.35 * field.height(x + 0.12, z, turns) - 0.35 * here;
        });
    };
  },
};

export default function RoundTheCorner() {
  return <Stage lab={lab} />;
}
