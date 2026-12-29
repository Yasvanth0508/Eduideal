"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, Stage, vector, wrap, type Lab } from "../../shared/lab";

const LENGTH = 7.4;
const TURNS = 26;
const TUBE = 0.42;
const RING = LENGTH / (2 * Math.PI);
/** Centre line of the coil. bend 0 is straight, 1 is a closed ring. */
const line = (
  s: number,
  bend: number,
): [x: number, y: number, angle: number] => {
  if (bend < 0.01) return [s * LENGTH, 0, 0];
  const radius = LENGTH / (2 * Math.PI * bend);
  const angle = 2 * Math.PI * bend * s;
  const mean = Math.sin(Math.PI * bend) / (Math.PI * bend);
  return [radius * Math.sin(angle), radius * (mean - Math.cos(angle)), angle];
};
class Coil extends THREE.Curve<THREE.Vector3> {
  constructor(readonly bend: number) {
    super();
  }
  getPoint(u: number, target = new THREE.Vector3()) {
    const [x, y, angle] = line(u - 0.5, this.bend);
    const turn = u * TURNS * Math.PI * 2;
    const out = Math.cos(turn) * TUBE;
    return target.set(
      x + Math.sin(angle) * out,
      y - Math.cos(angle) * out,
      Math.sin(turn) * TUBE,
    );
  }
}

const lab: Lab = {
  title: "Bend a Solenoid into a Toroid",
  badge: "B = μ₀ n i",
  view: { position: [1.2, 3, 8.8], target: [0, 2.05, 0] },
  controls: [
    {
      id: "b",
      label: "Bend the coil",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
      modes: ["bend"],
    },
    {
      id: "p",
      label: "Distance from the centre O",
      min: 0,
      max: 2.2,
      step: 0.05,
      initial: 0,
      display: (value) =>
        value < RING - TUBE
          ? "in the empty middle"
          : value < RING + TUBE
            ? "inside the winding"
            : "outside the toroid",
      modes: ["probe"],
    },
  ],
  readouts: (v, mode) => {
    const inside = Math.abs(v.p - RING) < TUBE;
    return mode === "bend"
      ? [
          ["Turns per metre n", "1000"],
          ["Field inside with 2 A", "2.51 mT"],
          ["Ends where the field leaks", v.b > 97 ? "none" : "two"],
        ]
      : [
          [
            "Path of radius r encloses",
            v.p < RING - TUBE
              ? "no current"
              : inside
                ? "N wires, all the same way"
                : "N wires in and N wires out",
          ],
          ["Net current", inside ? "N i" : "0"],
          [
            "Field at the probe",
            inside ? `${num((2.51 * RING) / v.p, 2)} mT` : "0",
          ],
        ];
  },
  modes: [
    {
      id: "bend",
      label: "From coil to ring",
      steps: [
        {
          title: "A long solenoid",
          text: "The field is strong inside, but it leaks out at the two ends.",
          set: { b: 0 },
        },
        {
          title: "Bend it",
          text: "Bring the ends towards each other. The field lines inside follow the bend.",
          set: { b: 60 },
        },
        {
          title: "Join the ends",
          text: "Now there are no ends at all. Every field line closes inside the ring. This endless solenoid is a toroid.",
          equation: "B = μ₀ n i",
          set: { b: 100 },
        },
      ],
      legend: [
        [INK.copper, "Winding"],
        [INK.magnetic, "Field inside"],
      ],
      takeaway: "A toroid is a solenoid without ends.",
    },
    {
      id: "probe",
      label: "Where is the field?",
      steps: [
        {
          title: "In the empty middle",
          text: "A circular path here encloses no current, so the field is zero.",
          equation: "∮ B · dl = 0",
          set: { p: 0.3 },
        },
        {
          title: "Inside the winding",
          text: "The path encloses all N turns once.",
          equation: "B × 2πr = μ₀ N i, with N = 2πr n",
          set: { p: 1.18 },
        },
        {
          title: "Outside",
          text: "Every turn passes through the path twice, once in each direction. The net current is zero and so is the field.",
          set: { p: 2 },
        },
      ],
      legend: [
        [INK.copper, "Winding"],
        ["#16A34A", "Probe and its path"],
        [INK.magnetic, "Field"],
      ],
      takeaway: "The field of a toroid stays inside the winding.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7.8, 2.6);
    const stage = kit.group([0, 2.1, 0]);
    const paint = kit.metal(INK.copper);
    const mesh = kit.mesh(new THREE.BufferGeometry(), paint, [0, 0, 0], stage);
    const arrows = Array.from({ length: 9 }, () =>
      vector(kit, INK.magnetic, 0.05, stage),
    );
    const charges = Array.from({ length: 16 }, () =>
      kit.ion("", "#FCA5A5", 0.08, stage),
    );
    const probe = kit.ion("", "#16A34A", 0.14, stage);
    const path = kit.mesh(
      new THREE.TorusGeometry(1, 0.018, 6, 64),
      kit.material("#16A34A"),
      [0, 0, 0],
      stage,
    );
    const local = vector(kit, INK.magnetic, 0.07, stage);
    const centre = kit.ion("", INK.dark, 0.06, stage);
    kit.label("O", [0, -0.28, 0], { parent: centre });
    probe.visible = path.visible = centre.visible = mode === "probe";
    let shown = -1;
    let coil = new Coil(0);
    let phase = 0;
    let flowing = 0;
    return ({ dt, v }) => {
      const bend = mode === "bend" ? v.b / 100 : 1;
      if (Math.abs(bend - shown) > 0.004) {
        shown = bend;
        coil = new Coil(bend);
        mesh.geometry.dispose();
        mesh.geometry = new THREE.TubeGeometry(
          coil,
          TURNS * 22,
          0.042,
          6,
          false,
        );
      }
      phase = wrap(phase + dt * 0.05);
      flowing = wrap(flowing + dt * 0.012);
      charges.forEach((ball, k) =>
        coil.getPoint(wrap(flowing + k / charges.length), ball.position),
      );
      arrows.forEach((draw, k) => {
        const s = wrap(phase + k / arrows.length) - 0.5;
        const [x, y, angle] = line(s, bend);
        const half = 0.27;
        draw(
          [x - Math.cos(angle) * half, y - Math.sin(angle) * half, 0],
          [x + Math.cos(angle) * half, y + Math.sin(angle) * half, 0],
        );
      });
      if (mode === "probe") {
        const r = Math.max(0.02, v.p);
        path.scale.set(r, r, 1);
        probe.position.set(r, 0, 0.1);
        const inside = Math.abs(r - RING) < TUBE;
        local([r, 0, 0.2], [r, 0.95, 0.2], inside);
      }
    };
  },
};

export default function ToroidBend() {
  return <Stage lab={lab} />;
}
