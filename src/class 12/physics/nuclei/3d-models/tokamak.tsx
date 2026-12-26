"use client";

import React from "react";
import * as THREE from "three";
import {
  mixColor,
  noise,
  num,
  smooth,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { NUC, swarm } from "../../shared/nuclei";
import { string } from "../../shared/waves";

const BIG = 2.15;
const SMALL = 0.62;
const Y = 2;

const lab: Lab = {
  title: "A Star in a Magnetic Cage",
  badge: "Plasma at 10⁸ K",
  night: "ember",
  view: { position: [1.2, 5.6, 7.9], target: [0, 1.85, 0] },
  controls: [
    {
      id: "k",
      label: "Temperature",
      unit: "million K",
      min: 1,
      max: 150,
      step: 1,
      initial: 100,
    },
    {
      id: "b",
      label: "Magnetic field",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => (value > 0.5 ? "on" : "off"),
    },
  ],
  readouts: (v) => [
    ["Core of the sun", "15 million K"],
    [
      "Plasma",
      v.b > 0.5 ? "floats inside the ring" : "touches the wall and cools",
    ],
    [
      "Fusion",
      v.b < 0.5
        ? "stops"
        : v.k < 60
          ? "almost none"
          : v.k < 95
            ? "begins"
            : "strong",
    ],
  ],
  modes: [
    {
      id: "ring",
      label: "Fusion reactor",
      steps: [
        {
          title: "Plasma",
          text: "At very high temperature the atoms lose their electrons. The gas becomes a plasma: a mixture of positive ions and electrons.",
          set: { k: 30, b: 1 },
        },
        {
          title: "The magnetic cage",
          text: "No wall can stand 100 million kelvin. But charged particles must spiral around magnetic field lines. Strong coils keep the ring of plasma away from the walls.",
          set: { k: 60, b: 1 },
        },
        {
          title: "Fusion",
          text: "At about 10⁸ K the ions are fast enough to fuse. Each flash is one new helium nucleus.",
          equation: "²H + ³H → ⁴He + n + 17.6 MeV",
          set: { k: 120, b: 1 },
        },
        {
          title: "Switch off the field",
          text: "Without the magnetic field the plasma flies to the wall. It cools at once and fusion stops. So this kind of reactor cannot explode.",
          set: { k: 120, b: 0 },
        },
      ],
      legend: [
        ["#FF8AD8", "Plasma"],
        ["#D98A4E", "Magnetic coils"],
        [NUC.energy, "Fusion"],
      ],
      takeaway:
        "In controlled fusion a magnetic field holds the hot plasma. India works on such devices too.",
    },
  ],
  build(kit) {
    // The front of the steel chamber is cut away.
    const wall = kit.mesh(
      new THREE.TorusGeometry(BIG, 0.98, 12, 40, Math.PI * 1.12),
      kit.material("#9DB4D6", { opacity: 0.16 }),
      [0, Y, 0],
    );
    wall.rotation.set(-Math.PI / 2, 0, -0.06 * Math.PI);
    wall.userData.lift = -1.5;
    kit.cylinder(0.42, 3.1, kit.metal("#6F82A3"), [0, 1.65, 0]);
    for (let i = 0; i < 6; i++) {
      const ring = kit.mesh(
        new THREE.TorusGeometry(0.45, 0.05, 6, 34),
        kit.metal("#D98A4E"),
        [0, 0.5 + i * 0.46, 0],
      );
      ring.rotation.x = Math.PI / 2;
    }
    const copper = kit.metal("#D98A4E");
    const COILS = 14;
    for (let i = 0; i < COILS; i++) {
      const a = (i / COILS) * Math.PI * 2 + 0.22;
      const coil = kit.group([Math.cos(a) * BIG, Y, Math.sin(a) * BIG]);
      coil.rotation.y = -a;
      const ring = kit.mesh(
        new THREE.TorusGeometry(1.13, 0.075, 8, 40),
        copper,
        [0, 0, 0],
        coil,
      );
      ring.scale.set(1, 1.18, 1);
    }
    kit.cylinder(3.35, 0.16, kit.metal("#46587A"), [0, 0.2, 0]).userData.lift =
      -4;
    kit.label("Magnetic coils", [2.3, 3.75, 0.6], { tone: "#D98A4E" });
    const tag = kit.label("", [0, 0.2, 3.5], { tone: "#FF8AD8" });

    /** Point on the plasma ring: angle round the ring, angle round the tube. */
    const at = (a: number, b: number, r: number): V3 => [
      Math.cos(a) * (BIG + Math.cos(b) * r),
      Y + Math.sin(b) * r,
      Math.sin(a) * (BIG + Math.cos(b) * r),
    ];
    const fog = Array.from({ length: 30 }, (_, i) => {
      const light = kit.halo("#FF8AD8", 1.9);
      light.userData.lift = -0.2;
      return { light, a: (i / 30) * Math.PI * 2 };
    });
    const whites = Array.from({ length: 30 }, (_, i) => {
      const light = kit.halo("#FFE3F6", 0.9);
      light.userData.lift = -0.1;
      return { light, a: ((i + 0.5) / 30) * Math.PI * 2 };
    });
    const threads = Array.from({ length: 5 }, () => {
      const line = string(kit, "#FFC2EC", 0.02);
      line.mesh.material = new THREE.MeshBasicMaterial({
        color: "#FFD3F1",
        transparent: true,
        opacity: 0.8,
      });
      return line;
    });
    const count = 90;
    const ions = swarm(kit, count, 0.05);
    for (let i = 0; i < count; i++)
      ions.paint(
        i,
        i % 3 === 2 ? NUC.electron : i % 3 ? "#FF9CA0" : NUC.proton,
      );
    const flashes = Array.from({ length: 12 }, () => {
      const light = kit.halo(NUC.energy, 0.6);
      light.userData.lift = 0.8;
      return light;
    });
    let hold = 1;
    let warm = 0.6;
    let phase = 0;
    return ({ t, dt, v }) => {
      const on = v.b > 0.5;
      hold += ((on ? 1 : 0) - hold) * Math.min(1, dt * 2.4);
      const goal = (v.k / 150) * (on ? 1 : 0.06);
      warm += (goal - warm) * Math.min(1, (dt || 0.016) * 1.8);
      phase += dt * (0.25 + warm * 1.1);
      const loose = 1 - hold;
      const tone = mixColor("#7A5BFF", "#FF7AD0", smooth(warm, 0.05, 0.6));
      const bright = 0.12 + 0.55 * smooth(warm, 0, 0.7);
      for (const { light, a } of fog) {
        light.position.set(...at(a, 0, 0));
        light.material.color.copy(tone);
        light.material.opacity = bright * (0.35 + 0.65 * hold);
        light.scale.setScalar(
          1.75 + 0.8 * loose + 0.06 * Math.sin(t * 9 + a * 5),
        );
      }
      for (const { light, a } of whites) {
        light.position.set(...at(a, 0, 0));
        light.material.opacity = 0.7 * smooth(warm, 0.3, 0.8) * hold;
      }
      threads.forEach((line, k) => {
        const shift = (k / 5) * Math.PI * 2;
        line.draw(
          Array.from({ length: 91 }, (_, i) => {
            const a = (i / 90) * Math.PI * 2;
            return at(a, a * 3 + shift - phase * 2.4, SMALL * 0.72);
          }),
          hold > 0.6,
        );
      });
      for (let i = 0; i < count; i++) {
        const r = SMALL * (0.25 + 0.75 * noise(i, 3));
        const a =
          noise(i, 1) * Math.PI * 2 + phase * (i % 3 === 2 ? -1.1 : 0.8);
        const b = a * 3 + noise(i, 2) * Math.PI * 2 + Math.sin(t * 6 + i) * 0.4;
        // Free particles fly to the wall and stay there.
        ions.put(i, ...at(a, b, r + (0.96 - r) * loose));
      }
      const power = hold * smooth(warm, 0.35, 0.8);
      flashes.forEach((light, i) => {
        const beat = t * 1.2 + (i / 12) * 5;
        const round = Math.floor(beat);
        const u = wrap(beat);
        const a = noise(round * 13 + i, 7) * Math.PI * 2;
        light.visible = i / 12 < power;
        light.position.set(...at(a, noise(round + i, 9) * 6, 0.3));
        light.scale.setScalar(0.3 + 1.1 * Math.sin(Math.PI * u));
        light.material.opacity = Math.sin(Math.PI * u);
      });
      tag(
        on
          ? `Plasma: ${num(v.k, 0)} million K`
          : "The plasma touches the wall and cools",
      );
    };
  },
};

export default function Tokamak() {
  return <Stage lab={lab} />;
}
