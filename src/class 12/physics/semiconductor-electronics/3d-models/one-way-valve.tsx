"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  smooth,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { tag } from "../../shared/optics";
import { diode } from "../../shared/solid";

const lab: Lab = {
  title: "The One-Way Street",
  badge: "▶|  p → n",
  view: { position: [0.2, 3, 8.9], target: [0, 2, 0] },
  controls: [
    {
      id: "p",
      label: "Push from left to right",
      min: -1,
      max: 1,
      step: 0.1,
      initial: 1,
      modes: ["valve"],
      display: (value) =>
        value > 0.05
          ? `forward, ${num(value * 2, 1)} V`
          : value < -0.05
            ? `reverse, ${num(-value * 2, 1)} V`
            : "none",
    },
  ],
  readouts: (v, mode) =>
    mode === "valve"
      ? [
          ["Water valve", v.p > 0.35 ? "open" : "closed"],
          ["Silicon diode", v.p > 0.35 ? "conducts" : "blocks"],
          ["Needed to open", "0.7 V in silicon"],
        ]
      : [
          ["Triangle", "p-side (anode)"],
          ["Bar", "n-side (cathode)"],
          ["Ring on the real diode", "marks the n-side"],
        ],
  modes: [
    {
      id: "valve",
      label: "Water and current",
      steps: [
        {
          title: "Forward: the flap opens",
          text: "The water pushes the flap open and flows through the pipe. In the same way a diode lets the current pass when the p-side is positive.",
          equation: "Forward bias → current",
          set: { p: 1 },
        },
        {
          title: "Reverse: the flap closes",
          text: "Now the water pushes from the other side. It presses the flap against its seat and closes the pipe. The diode blocks the current.",
          equation: "Reverse bias → no current",
          set: { p: -1 },
        },
        {
          title: "A weak push is not enough",
          text: "The flap has a spring. A very weak push cannot open it. The silicon diode also needs about 0.7 V before it conducts.",
          equation: "V < 0.7 V → almost no current",
          set: { p: 0.2 },
        },
      ],
      legend: [
        ["#38A3F0", "Water"],
        ["#C0222E", "Diode and current"],
      ],
      takeaway: "A diode is a valve for electric current: one direction only.",
    },
    {
      id: "symbol",
      label: "Part and symbol",
      steps: [
        {
          title: "The real part",
          text: "A small diode is only a few millimetres long. In the glass body lies a tiny p-n junction with two wires. A ring marks the n-side.",
        },
        {
          title: "Look inside",
          text: "The crystal has a p-side and an n-side. Metal contacts join them to the wires.",
          equation: "p-n junction + 2 contacts = diode",
        },
        {
          title: "The symbol",
          text: "The triangle stands for the p-side, the bar for the n-side. The triangle points in the direction of the forward current. The bar looks like a wall for the reverse current.",
          equation: "Current: p → n",
        },
      ],
      legend: [
        ["#F9B9C0", "p-side"],
        ["#A9CCFA", "n-side"],
        ["#C0222E", "Symbol"],
      ],
      takeaway:
        "Read the symbol like an arrow: the current can only follow the triangle.",
    },
  ],
  build(kit, mode) {
    if (mode === "symbol") {
      kit.shadow(0, 0.2, 8, 3);
      const y = 1.35;
      const lead = kit.metal("#CBD5E1");
      for (const side of [-1, 1]) {
        const wire = kit.cylinder(0.06, 2.4, lead, [side * 2.7, y, 0]);
        wire.rotation.z = Math.PI / 2;
      }
      const glass = kit.cylinder(
        0.62,
        2.7,
        kit.material("#F2A35E", { opacity: 0.36 }),
        [0, y, 0],
      );
      glass.rotation.z = Math.PI / 2;
      glass.renderOrder = 5;
      const ring = kit.cylinder(0.635, 0.3, kit.material("#1F2937"), [1, y, 0]);
      ring.rotation.z = Math.PI / 2;
      const inner = kit.group([0, y, 0]);
      const chip = (x: number, color: string) => {
        const part = kit.box(
          [0.34, 0.52, 0.52],
          kit.material(color),
          [x, 0, 0],
          inner,
        );
        part.userData.lift = -0.3;
      };
      chip(-0.17, "#F08A96");
      chip(0.17, "#6FA8F0");
      for (const side of [-1, 1]) {
        const contact = kit.cylinder(
          0.2,
          0.72,
          lead,
          [side * 0.68, 0, 0],
          inner,
        );
        contact.rotation.z = Math.PI / 2;
        contact.userData.lift = -0.3;
      }
      const names = [tag(kit, "p", "#D9363E"), tag(kit, "n", "#2563EB")];
      const ringName = tag(kit, "Ring: n-side");
      const mark = diode(kit, [0, 3.05, 0], { size: 1.9 });
      for (const side of [-1, 1]) {
        const wire = kit.cylinder(0.035, 1.7, kit.material("#334155"), [
          side * 1.42,
          3.05,
          0,
        ]);
        wire.rotation.z = Math.PI / 2;
      }
      const ends = [
        tag(kit, "p-side", "#D9363E"),
        tag(kit, "n-side", "#2563EB"),
      ];
      const arrow = vector(kit, INK.current, 0.05);
      const arrowName = tag(kit, "Forward current", INK.current);
      return ({ t, step }) => {
        glass.visible = true;
        (glass.material as THREE.MeshMatcapMaterial).opacity = step ? 0.2 : 0.5;
        names[0]([-0.17, y + 0.95, 0.4], step === 1, "p");
        names[1]([0.2, y + 0.95, 0.4], step === 1, "n");
        ringName([1, y - 0.95, 0.4], step === 0);
        mark.group.visible = true;
        mark.set(step === 2 ? 0.75 + 0.25 * Math.sin(t * 4) : 0.35);
        ends[0]([-1.75, 3.45, 0], step === 2);
        ends[1]([1.75, 3.45, 0], step === 2);
        arrow([-1.2, 4.05, 0], [1.2, 4.05, 0], step === 2);
        arrowName([0, 4.35, 0], step === 2);
      };
    }

    const top = 3.05;
    const radius = 0.62;
    const pipe = kit.cylinder(
      radius,
      7.4,
      kit.material("#BFE0F7", { opacity: 0.32 }),
      [0, top, 0],
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.renderOrder = 5;
    const steel = kit.metal("#8FA2BA");
    for (const x of [-3.7, 3.7]) {
      const rim = kit.mesh(
        new THREE.TorusGeometry(radius, 0.06, 8, 36),
        steel,
        [x, top, 0],
      );
      rim.rotation.y = Math.PI / 2;
    }
    // The seat lies on the left of the flap, so the flap can open to the right only.
    const seat = kit.mesh(
      new THREE.TorusGeometry(radius - 0.07, 0.1, 8, 36),
      steel,
      [-0.1, top, 0],
    );
    seat.rotation.y = Math.PI / 2;
    const hinge = kit.group([0.04, top + radius - 0.1, 0]);
    const flap = kit.cylinder(
      radius - 0.05,
      0.08,
      kit.material("#C0222E"),
      [0, -(radius - 0.1), 0],
      hinge,
    );
    flap.rotation.z = Math.PI / 2;
    flap.userData.lift = 0.2;
    kit.shadow(0, 0, 9, 3);
    const drops = Array.from({ length: 46 }, (_, i) => {
      const ball = kit.mesh(
        new THREE.SphereGeometry(0.085, 14, 10),
        kit.material(i % 3 ? "#38A3F0" : "#7CC4F5", { clearcoat: 1 }),
      );
      const angle = i * 2.4;
      const r = (radius - 0.14) * Math.sqrt(((i * 37) % 46) / 46);
      return {
        ball,
        y: Math.sin(angle) * r,
        z: Math.cos(angle) * r,
        u: ((i * 29) % 46) / 46,
      };
    });
    kit.label("Water valve", [-2.9, top + 0.98, 0], { tone: "#38A3F0" });
    const low = 1.05;
    kit.wire(
      [
        [-3.7, low, 0],
        [0, low, 0],
        [3.7, low, 0],
      ],
      "#475569",
      0.05,
    );
    const part = diode(kit, [0, low, 0], { size: 1.55 });
    kit.label("Diode", [-2.9, low + 0.55, 0], { tone: "#C0222E" });
    const charges = Array.from({ length: 12 }, () => {
      const ball = kit.ion("+", "#C0222E", 0.1);
      ball.userData.lift = 0.3;
      return ball;
    });
    const push = vector(kit, "#38A3F0", 0.07);
    const volts = [tag(kit, "", INK.positive), tag(kit, "", INK.negative)];
    const state = tag(kit, "");
    let moved = 0;
    let swing = 0;
    return ({ t, dt, v }) => {
      const open = smooth(v.p, 0.3, 0.6);
      swing += (open * 1.15 - swing) * Math.min(1, dt * 5);
      hinge.rotation.z = swing + (open > 0.1 ? 0.04 * Math.sin(t * 7) : 0);
      moved += dt * open * v.p * 0.24;
      drops.forEach(({ ball, y, z, u }, i) => {
        // Closed valve: the water stays on its side and only trembles.
        const place = wrap(u + moved);
        const shake = 0.015 * Math.sin(t * 6 + i);
        const x = -3.6 + 7.2 * place;
        const crowd = clamp(Math.abs(v.p)) * (1 - open);
        const squeezed =
          v.p < 0
            ? x + (x > 0 ? -0.12 : 0) * crowd
            : x + (x < 0 ? 0.12 : 0) * crowd;
        ball.position.set(
          Math.abs(squeezed) < 0.16 && open < 0.4
            ? squeezed + 0.3
            : squeezed + shake,
          top + y * 0.92,
          z,
        );
      });
      charges.forEach((ball, i) => {
        const place = wrap(i / 12 + moved);
        ball.position.set(-3.6 + 7.2 * place, low, 0.05);
        const near = Math.abs(ball.position.x) < 0.62;
        ball.visible = !near;
      });
      part.set(open);
      const long = 1.1 * v.p;
      push(
        [-long / 2 + (v.p > 0 ? -2.2 : 2.2), top - 1.02, 0.3],
        [long / 2 + (v.p > 0 ? -2.2 : 2.2), top - 1.02, 0.3],
        Math.abs(v.p) > 0.08,
      );
      const forward = v.p > 0;
      volts[0](
        [forward ? -3.35 : 3.35, low - 0.42, 0.2],
        Math.abs(v.p) > 0.05,
        "+",
      );
      volts[1](
        [forward ? 3.35 : -3.35, low - 0.42, 0.2],
        Math.abs(v.p) > 0.05,
        "−",
      );
      state(
        [0, low - 0.72, 0.3],
        true,
        open > 0.5 ? "open: current flows" : "closed: no current",
      );
    };
  },
};

export default function OneWayValve() {
  return <Stage lab={lab} />;
}
