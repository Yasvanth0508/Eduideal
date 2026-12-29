"use client";

import React from "react";
import {
  ATOM,
  nucleus,
  onRing,
  ring,
  shine,
  spark,
  tail,
} from "../../shared/atom";
import { clamp, num, Stage, type Lab, type V3 } from "../../shared/lab";

/** Scene units for one Bohr radius, 0.529 Å. */
const A0 = 0.205;
const NAMES = ["", "H", "He⁺", "Li²⁺"];
const TONES = ["#FFD75E", "#3CDDF2", "#3EE787", "#FF9A3D"];
const lab: Lab = {
  title: "How Large Are the Orbits?",
  badge: "r = 0.529 n²/Z Å",
  night: "space",
  view: { position: [0.3, 5.6, 7.6], target: [0, 1.05, 0.1] },
  controls: [
    {
      id: "n",
      label: "Quantum number n",
      min: 1,
      max: 4,
      step: 1,
      initial: 1,
    },
    {
      id: "Z",
      label: "Protons in the nucleus Z",
      min: 1,
      max: 3,
      step: 1,
      initial: 1,
      display: (value) => `${value} (${NAMES[value]})`,
    },
  ],
  readouts: (v) => [
    ["n²", num(v.n ** 2, 0)],
    ["Radius", `${num((0.529 * v.n ** 2) / v.Z, 3)} Å`],
    ["Compared with hydrogen, n = 1", `${num(v.n ** 2 / v.Z, 2)} times`],
  ],
  modes: [
    {
      id: "radii",
      label: "Orbits to scale",
      steps: [
        {
          title: "The Bohr radius",
          text: "The smallest orbit of hydrogen has a radius of 0.529 Å. We use it as our measuring stick.",
          set: { n: 1, Z: 1 },
        },
        {
          title: "Four sticks",
          text: "For n = 2 the radius is not twice, but four times as large: 2² = 4 sticks.",
          set: { n: 2, Z: 1 },
        },
        {
          title: "Nine and sixteen",
          text: "Then 9 and 16 sticks. The orbits move further and further apart. All rings are drawn to scale.",
          equation: "r ∝ n²",
          set: { n: 4, Z: 1 },
        },
        {
          title: "A stronger nucleus",
          text: "Helium with only one electron has two protons. They pull twice as hard, and every orbit shrinks to one half.",
          equation: "r ∝ 1 / Z",
          view: { position: [0.2, 4.4, 5], target: [0, 1.05, 0.1] },
          set: { n: 4, Z: 2 },
        },
        {
          title: "Three protons",
          text: "In Li²⁺ all orbits have one third of the size.",
          view: { position: [0.2, 3.6, 3.7], target: [0, 1.05, 0.1] },
          set: { n: 4, Z: 3 },
        },
      ],
      legend: [
        ["#FFD75E", "Stick: 0.529 Å"],
        [ATOM.electron, "Electron"],
        [ATOM.proton, "Protons"],
        [ATOM.orbit, "Orbits n = 1 to 4"],
      ],
      takeaway:
        "The radii of hydrogen are in the ratio 1 : 4 : 9 : 16. More protons make all orbits smaller.",
    },
  ],
  build(kit) {
    const world = kit.group([0, 1, 0]);
    const cores = [
      nucleus(kit, 1, 0, 0.1, world, 6),
      nucleus(kit, 2, 2, 0.13, world, 5.4),
      nucleus(kit, 3, 4, 0.15, world, 5),
    ];
    const rings = [1, 2, 3, 4].map((n) => {
      const line = ring(kit, n * n * A0, TONES[n - 1], {
        parent: world,
        thick: 0.017,
        opacity: 0.9,
      });
      const holder = kit.group([0, 0, 0], world);
      kit.label(`n = ${n}`, [0, 0, 0], { parent: holder, tone: TONES[n - 1] });
      return { n, line, holder };
    });
    const glow = ring(kit, 1, "#ffffff", {
      parent: world,
      thick: 0.028,
      opacity: 0.28,
    });
    // Measuring sticks, laid end to end from the nucleus outwards.
    const ruler = kit.group([0, 0.02, 0], world);
    ruler.rotation.y = -0.42;
    const sticks = Array.from({ length: 16 }, (_, i) =>
      kit.box(
        [A0 * 0.9, 0.055, 0.1],
        kit.material(i % 2 ? "#F5B82E" : "#FFE08A"),
        [(i + 0.5) * A0, 0, 0],
        ruler,
      ),
    );
    const pointer = kit.group([0, 0, 0], ruler);
    const word = kit.label("", [0, 0.42, 0], {
      parent: pointer,
      tone: "#FFD75E",
    });
    kit.cylinder(0.012, 0.36, shine("#FFD75E"), [0, 0.18, 0], pointer);
    const electron = spark(kit, 0.09, world);
    const wake = tail(kit, ATOM.electron, 9, 0.28, world);
    let angle = 2;
    return ({ dt, v }) => {
      const near = Math.round(v.Z);
      cores.forEach((core, i) => (core.visible = i + 1 === near));
      rings.forEach(({ n, line, holder }) => {
        const r = (n * n * A0) / v.Z;
        line.scale.setScalar(1 / v.Z);
        const on = Math.abs(n - v.n) < 0.4;
        line.material.opacity = on ? 1 : 0.42;
        holder.visible = n > 1 || (v.Z < 1.5 && v.n > 1.4);
        holder.position.set(-r * 0.72, 0.02, r * 0.72 + 0.12);
      });
      const r = (v.n * v.n * A0) / v.Z;
      glow.scale.setScalar(r);
      const full = v.n ** 2 / v.Z;
      sticks.forEach((stick, i) => {
        const share = clamp(full - i, 0, 1);
        stick.visible = share > 0.04;
        stick.scale.x = Math.max(0.05, share);
        stick.position.x = (i + share / 2) * A0;
      });
      pointer.position.x = r;
      word(`${num(0.529 * full, 2)} Å`);
      angle += ((3.6 * v.Z ** 1.2) / v.n ** 1.7) * dt;
      const place = (back: number): V3 =>
        onRing(r, angle - (back * 0.9) / Math.sqrt(Math.max(0.35, r)));
      electron.position.set(...place(0));
      wake(place);
    };
  },
};

export default function BohrRadii() {
  return <Stage lab={lab} />;
}
