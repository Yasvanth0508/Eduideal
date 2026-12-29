"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { tag } from "../../shared/optics";
import { diode } from "../../shared/solid";
import { string } from "../../shared/waves";
import { capacitor, screen, sine, TONE, transformer } from "./bench";

/** Full wave pulses of a 50 Hz supply with a capacitor and a load. */
const pulses = (angle: number) => Math.abs(sine(angle));
function smoothed(angle: number, tau: number) {
  const now = pulses(angle);
  const last = 90 + 180 * Math.floor((angle - 90) / 180);
  if (last < 90 || tau <= 0) return now;
  const seconds = (angle - last) / 360 / 50;
  return Math.max(now, Math.exp(-seconds / tau));
}
const time = (micro: number, ohm: number) => micro * 1e-6 * ohm;
/** Lowest voltage between two pulses. */
function valley(tau: number) {
  let low = 1;
  for (let angle = 90; angle <= 270; angle += 3)
    low = Math.min(low, smoothed(angle, tau));
  return low;
}

const lab: Lab = {
  title: "Inside a Phone Charger",
  badge: "τ = R_L C",
  view: { position: [0.1, 3.1, 10.4], target: [0, 2, 0] },
  controls: [
    {
      id: "c",
      label: "Capacitor C",
      unit: "μF",
      min: 0,
      max: 1000,
      step: 20,
      initial: 0,
      modes: ["filter"],
    },
    {
      id: "r",
      label: "Load resistance",
      unit: "Ω",
      min: 20,
      max: 300,
      step: 10,
      initial: 100,
      modes: ["filter"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "chain")
      return [
        ["From the socket", "230 V AC, 50 Hz"],
        ["To the phone", "5 V DC"],
        ["Parts", "transformer, diodes, capacitor"],
      ];
    const tau = time(v.c, v.r);
    return [
      ["Time constant τ = R_L C", `${num(tau * 1000, 0)} ms`],
      ["Time between two pulses", "10 ms"],
      [
        "Voltage falls between pulses to",
        `${num(valley(tau) * 100, 0)}% of the peak`,
      ],
    ];
  },
  modes: [
    {
      id: "filter",
      label: "Smooth the pulses",
      steps: [
        {
          title: "Without a capacitor",
          text: "The rectifier sends pulses. Between them the voltage falls to zero. A radio or a phone cannot work with this.",
          set: { c: 0, r: 100 },
        },
        {
          title: "Add a capacitor",
          text: "The capacitor is parallel to the load. It is charged while the voltage rises. When the voltage falls, it gives its charge to the load and fills the gap.",
          equation: "Rising: charge.  Falling: discharge.",
          set: { c: 160, r: 100 },
        },
        {
          title: "A large capacitor",
          text: "With a long time constant the voltage falls only a little before the next pulse comes. The output is nearly steady DC.",
          equation: "τ = R_L C ≫ 10 ms",
          set: { c: 1000, r: 100 },
        },
        {
          title: "A hungry load",
          text: "A small load resistance takes much current. It empties the capacitor faster, and the ripple comes back.",
          equation: "Small R_L → small τ",
          set: { c: 300, r: 20 },
        },
      ],
      legend: [
        [TONE.output, "Output voltage"],
        ["#94A3B8", "Pulses without a capacitor"],
        [INK.positive, "Charge on the capacitor"],
      ],
      takeaway:
        "The capacitor is a small store of charge. It is filled at each peak and helps out in each gap.",
    },
    {
      id: "chain",
      label: "From socket to phone",
      steps: [
        {
          title: "1. Transformer",
          text: "The socket gives a high alternating voltage. The transformer makes it small. It is still AC.",
          equation: "230 V AC → low AC",
        },
        {
          title: "2. Rectifier",
          text: "The diodes let the current pass in one direction only. The wave becomes a row of positive pulses.",
          equation: "AC → pulsating DC",
        },
        {
          title: "3. Filter",
          text: "The capacitor fills the gaps between the pulses. The voltage is now almost constant.",
          equation: "Pulsating DC → steady DC",
        },
        {
          title: "4. The phone is charged",
          text: "Steady direct current flows into the battery. Real chargers also contain a small chip that keeps the voltage exactly at 5 V.",
          equation: "Steady DC → battery",
        },
      ],
      legend: [
        [TONE.input, "Alternating voltage"],
        ["#F59E0B", "Pulsating DC"],
        [TONE.output, "Steady DC"],
      ],
      takeaway:
        "Transformer, rectifier, filter: these three stages are in almost every power supply.",
    },
  ],
  build(kit, mode) {
    if (mode === "filter") {
      kit.shadow(-1.9, 0.3, 5.4, 2.6);
      const [high, low] = [3.2, 0.95];
      const box = kit.group([-3.55, 2.1, 0]);
      kit.box([1.1, 1.7, 0.9], kit.material("#E8EDF5"), [0, 0, 0], box);
      kit.box([1.16, 0.16, 0.96], kit.material("#C0222E"), [0, 0.78, 0], box);
      const mark = diode(kit, [0, -0.02, 0.52], { size: 0.85, parent: box });
      kit.label("Rectifier", [-3.55, 3.3, 0]);
      const wire = (points: V3[]) => kit.wire(points, "#475569", 0.045);
      wire([
        [-3, 2.6, 0],
        [-2.75, 2.6, 0],
        [-2.75, high, 0],
        [0.35, high, 0],
        [0.35, 2.62, 0],
      ]);
      wire([
        [-3, 1.6, 0],
        [-2.75, 1.6, 0],
        [-2.75, low, 0],
        [0.35, low, 0],
        [0.35, 1.6, 0],
      ]);
      const stem = [
        kit.cylinder(0.045, 0.85, kit.material("#475569"), [-1.35, 2.75, 0]),
        kit.cylinder(0.045, 0.95, kit.material("#475569"), [-1.35, 1.42, 0]),
      ];
      const fill = capacitor(kit, [-1.35, 2.1]);
      const lamp = kit.bulb([0.35, 1.78, 0]);
      kit.label("Load", [0.95, 2.1, 0]);
      const name = tag(kit, "Capacitor");
      const flow = tag(kit, "");
      const board = screen(
        kit,
        [1.55, 1.05, 0],
        [2.5, 2.35],
        "Output voltage",
        [-0.12, 1.1],
        TONE.output,
      );
      let angle = 0;
      return ({ dt, v }) => {
        angle = (angle + dt * 100) % 780;
        const now = Math.min(720, angle);
        const tau = time(v.c, v.r);
        const value = smoothed(now, tau);
        const pulse = pulses(now);
        board((x) => smoothed(x, tau), now, pulses);
        lamp.set(value ** 1.5 * clamp(0.55 + 25 / v.r, 0.5, 1));
        mark.set(value <= pulse + 0.002 ? pulse : 0);
        const has = v.c > 10;
        for (const part of stem) part.visible = has;
        fill(has ? value : -1);
        name([-1.35, 2.1 + 0.86, 0.6], has, `C = ${num(v.c, 0)} μF`);
        flow(
          [-1.35, 0.55, 0.4],
          has,
          value > pulse + 0.002 ? "gives its charge" : "is charged",
        );
      };
    }

    kit.shadow(0, 0, 9.6, 3);
    kit.box([8.6, 0.12, 2.1], kit.material("#DDE5EF"), [0, 0.3, 0]);
    // Stage 1: socket and transformer.
    const socket = kit.group([-3.95, 1.35, 0]);
    kit.box([0.62, 0.86, 0.3], kit.material("#F8FAFC"), [0, 0, 0], socket);
    for (const [x, y] of [
      [0, 0.18],
      [-0.13, -0.12],
      [0.13, -0.12],
    ]) {
      const pin = kit.cylinder(
        0.055,
        0.06,
        kit.material("#334155"),
        [x, y, 0.15],
        socket,
      );
      pin.rotation.x = Math.PI / 2;
    }
    transformer(kit, [-2.35, 1.2], 1.5);
    const part = diode(kit, [-0.15, 1.2, 0], { size: 1.5 });
    const fill = capacitor(kit, [1.65, 1.2], 0.45);
    const phone = kit.group([3.65, 1.42, 0]);
    phone.rotation.y = -0.25;
    kit.box([0.98, 1.95, 0.12], kit.material("#1E293B"), [0, 0, 0], phone);
    kit.box(
      [0.86, 1.74, 0.02],
      kit.material("#0F3D2E"),
      [0, 0, 0.07],
      phone,
    ).userData.lift = 0.1;
    const cells = Array.from({ length: 5 }, (_, i) => {
      const cell = kit.box(
        [0.5, 0.18, 0.02],
        new THREE.MeshBasicMaterial({ color: "#4ADE80" }),
        [0, -0.55 + i * 0.25, 0.09],
        phone,
      );
      cell.userData.lift = 0.2;
      return cell;
    });
    const wires: [number, number][] = [
      [-3.62, -3.1],
      [-1.55, -0.75],
      [0.45, 1.18],
      [2.12, 3.12],
    ];
    for (const [a, b] of wires)
      kit.wire(
        [
          [a, 1.2, 0],
          [(a + b) / 2, 1.2, 0],
          [b, 1.2, 0],
        ],
        "#475569",
        0.05,
      );
    // The form of the voltage floats above each section.
    const shapes: [number, number, string, (x: number) => number, string][] = [
      [-3.75, 0.62, TONE.input, sine, "230 V AC"],
      [-1.3, 0.34, TONE.input, sine, "low AC"],
      [0.75, 0.42, "#F59E0B", pulses, "pulsating DC"],
      [2.65, 0.42, TONE.output, (x) => smoothed(x + 360, 0.06), "steady DC"],
    ];
    const waves = shapes.map(([x, tall, color, f, text], i) => {
      const line = string(kit, color, 0.036);
      kit.box([1.5, 0.02, 0.02], kit.material("#94A3B8"), [
        x,
        3.35,
        0,
      ]).userData.lift = -0.3;
      const name = tag(kit, text, color);
      return { x, tall, f, line, name, i };
    });
    const spots = [-2.35, -0.15, 1.65, 3.65];
    const titles = ["Transformer", "Rectifier", "Filter", "Phone"].map((text) =>
      tag(kit, text),
    );
    const focus = kit.halo("#FBBF24", 2.6);
    focus.userData.lift = -2;
    const charges = kit.electrons(4);
    return ({ t, step }) => {
      waves.forEach(({ x, tall, f, line, name, i }) => {
        // A wave appears when its section is explained.
        const seen = i <= step + 1;
        line.draw(
          Array.from({ length: 61 }, (_, k): V3 => {
            const u = k / 60;
            return [
              x - 0.72 + 1.44 * u,
              3.35 + tall * f(((u * 720 - t * 130) % 720) + 720),
              0,
            ];
          }),
          seen,
        );
        name([x, 2.45, 0.1], seen);
      });
      titles.forEach((title, i) =>
        title(
          [spots[i], 0.05, 1.2],
          true,
          i === step
            ? `${["Transformer", "Rectifier", "Filter", "Phone"][i]} ◄`
            : ["Transformer", "Rectifier", "Filter", "Phone"][i],
        ),
      );
      focus.position.set(spots[step], 1.25, -0.4);
      focus.material.opacity = 0.55 + 0.15 * Math.sin(t * 3);
      part.set(step >= 1 ? pulses(t * 130) : 0.15);
      fill(step >= 2 ? 1 : 0.35);
      charges.forEach((ball, i) => {
        ball.visible = step === 3;
        ball.position.set(2.2 + 0.9 * wrap(t * 0.5 + i / 4), 1.2, 0.1);
      });
      const full = step === 3 ? wrap(t * 0.18) * 5.9 : 1;
      cells.forEach((cell, i) => (cell.visible = i < full));
    };
  },
};

export default function PhoneCharger() {
  return <Stage lab={lab} />;
}
