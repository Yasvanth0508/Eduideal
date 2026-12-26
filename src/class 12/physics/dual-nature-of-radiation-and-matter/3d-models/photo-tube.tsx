"use client";

import React from "react";
import {
  cell,
  clamp,
  INK,
  num,
  Stage,
  zigzag,
  type Lab,
} from "../../shared/lab";
import {
  collected,
  fastest,
  lightLabel,
  photoTube,
} from "../../shared/photons";

const PHI = 2.14;
const current = (v: Record<string, number>) =>
  fastest(v.n, PHI) > 0
    ? (v.i / 100) * 8 * collected(v.V, fastest(v.n, PHI))
    : 0;
const legend: [string, string][] = [
  ["#D9B45B", "C: photosensitive plate (caesium)"],
  ["#B8C4D4", "A: collecting plate"],
  [INK.electron, "Photoelectron"],
];
const lab: Lab = {
  title: "The Photoelectric Tube",
  badge: "eV₀ = Kₘₐₓ",
  night: "neon",
  view: { position: [0.9, 3.7, 10.9], target: [0, 2.5, 0] },
  controls: [
    {
      id: "V",
      label: "Potential of plate A",
      unit: "V",
      min: -3,
      max: 6,
      step: 0.1,
      initial: 2,
    },
    {
      id: "i",
      label: "Intensity of the light",
      unit: "%",
      min: 0,
      max: 100,
      step: 10,
      initial: 100,
    },
    {
      id: "n",
      label: "Frequency of the light",
      min: 4,
      max: 10,
      step: 0.1,
      initial: 8,
      display: lightLabel,
    },
  ],
  readouts: (v) => [
    ["Photocurrent", `${num(current(v), 1)} μA`],
    [
      "Fastest electrons",
      fastest(v.n, PHI) > 0
        ? `${num(fastest(v.n, PHI), 2)} eV`
        : "none come out",
    ],
    [
      "Stopping potential V₀",
      fastest(v.n, PHI) > 0 ? `${num(fastest(v.n, PHI), 2)} V` : "—",
    ],
  ],
  modes: [
    {
      id: "parts",
      label: "The apparatus",
      steps: [
        {
          title: "Lamp and window",
          text: "Light of one frequency comes from the source S. It passes through a window of quartz, because ordinary glass would stop ultraviolet light.",
          set: { V: 2, i: 100, n: 8 },
        },
        {
          title: "Two plates in a vacuum",
          text: "The light falls on the photosensitive plate C, and electrons come out. The plate A collects them. There is no air in the tube, so nothing gets in their way.",
          set: { V: 2 },
        },
        {
          title: "Meters",
          text: "The microammeter shows the photocurrent. The voltmeter shows the potential difference between A and C.",
          set: { V: 2 },
        },
        {
          title: "Change the potential",
          text: "The sliding contact changes the voltage. The commutator exchanges plus and minus, so the plate A can also be negative.",
          set: { V: 5 },
        },
      ],
      legend,
      takeaway:
        "With this apparatus we can change intensity, frequency and potential one by one.",
    },
    {
      id: "collect",
      label: "A is positive",
      steps: [
        {
          title: "Small positive potential",
          text: "The plate A attracts the electrons, but slow electrons that start sideways may still miss it.",
          set: { V: 0.3, i: 100, n: 8 },
        },
        {
          title: "Saturation",
          text: "Now A collects every electron that leaves C. A higher potential cannot bring more. The current is saturated.",
          equation: "saturation current",
          set: { V: 5 },
        },
        {
          title: "Half the light",
          text: "With half the intensity there are half as many photons, half as many electrons, and half the current.",
          equation: "I ∝ intensity",
          set: { V: 5, i: 50 },
        },
      ],
      legend,
      takeaway: "The saturation current depends on the intensity of the light.",
    },
    {
      id: "stop",
      label: "A is negative",
      steps: [
        {
          title: "Reverse the battery",
          text: "Now A repels the electrons. The slow ones turn back. Only the fast ones still arrive.",
          set: { V: -0.6, i: 100, n: 8 },
        },
        {
          title: "The stopping potential",
          text: "Even the fastest electrons turn round just before A. The current is zero. This potential is the stopping potential.",
          equation: "eV₀ = K_max",
          set: { V: -1.2, n: 8 },
        },
        {
          title: "Higher frequency",
          text: "The electrons are faster now, and some arrive again. We need a larger negative potential to stop them.",
          equation: "larger ν → larger V₀",
          set: { V: -1.2, n: 9.6 },
        },
      ],
      legend,
      takeaway:
        "The stopping potential measures the energy of the fastest electrons.",
    },
    {
      id: "lenard",
      label: "Lenard: light on, light off",
      steps: [
        {
          title: "Light on",
          text: "As soon as the light falls on the plate C, a current flows through the empty tube.",
          set: { V: 3, i: 100, n: 8.5 },
        },
        {
          title: "Light off",
          text: "Without light no electrons come out. The current stops at once.",
          set: { i: 0 },
        },
        {
          title: "Different speeds",
          text: "Look at the electrons without any voltage. Some are fast and some are slow: they have a range of energies.",
          set: { V: 0, i: 100, n: 9 },
        },
      ],
      legend,
      takeaway:
        "Lenard: more intensity gives more electrons, more frequency gives faster electrons.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.6);
    const Y = 3.05;
    const tube = photoTube(kit, [0, Y, 0], { phi: PHI, count: 16 });
    const parts = mode === "parts";
    const near = (steps: number[]) => (parts ? steps : undefined);
    kit.label("C", [-1.72, Y - 0.72, 0.6], { tone: "#D9B45B" });
    kit.label("A", [1.72, Y - 0.72, 0.6], { tone: "#B8C4D4" });
    kit.label("Source S", [2.2, Y + 1.55, 0.5], { steps: near([0, 1]) });
    if (parts) {
      kit.label("Quartz window", [-1.25, Y + 1.3, 0.3], {
        to: [-0.5, Y + 0.85, 0.2],
        steps: [0],
      });
      kit.label("Evacuated glass tube", [0.2, Y - 0.66, 0.6], {
        steps: [0, 1],
      });
    }
    // Outer circuit: tube, commutator and microammeter in one loop.
    const wire = "#94A3B8";
    const X = 3.05;
    const LINE = 1.68;
    const LOW = 0.72;
    kit.wire(
      [
        [-2.45, Y, 0],
        [-X, Y, 0],
        [-X, LINE, 0],
        [-0.5, LINE, 0],
      ],
      wire,
    );
    kit.wire(
      [
        [2.45, Y, 0],
        [X, Y, 0],
        [X, LINE, 0],
        [2.55, LINE, 0],
      ],
      wire,
    );
    kit.wire(
      [
        [1.1, LINE, 0],
        [0.8, LINE, 0],
        [0.5, LINE, 0],
      ],
      wire,
    );
    kit.box([1.05, 0.4, 0.5], kit.material("#5B4A8A"), [0, LINE, 0]);
    const lever = kit.group([0, LINE + 0.21, 0.05]);
    kit.box([0.62, 0.07, 0.12], kit.metal("#E2E8F0"), [0, 0.05, 0.1], lever);
    kit.ion("", INK.positive, 0.08, lever).position.set(0.3, 0.12, 0.1);
    const micro = kit.meter([1.82, LINE + 0.02, 0]);
    // The battery feeds the resistance. The contact takes a part of its voltage.
    zigzag(kit, [0.95, LOW, 0], 1.9, "#E2B873");
    cell(kit, [0.95, 0.24, 0], { size: 0.62 });
    kit.wire(
      [
        [0, LOW, 0],
        [-0.08, 0.5, 0],
        [-0.08, 0.24, 0],
        [0.5, 0.24, 0],
      ],
      wire,
    );
    kit.wire(
      [
        [1.9, LOW, 0],
        [2.05, 0.5, 0],
        [2.05, 0.24, 0],
        [1.45, 0.24, 0],
      ],
      wire,
    );
    kit.wire(
      [
        [-0.35, LINE - 0.2, 0],
        [-0.35, LOW, 0],
        [0, LOW, 0],
      ],
      wire,
    );
    kit.wire(
      [
        [0.4, LINE - 0.2, 0],
        [0.4, 1.12, 0],
        [2, 1.12, 0],
      ],
      wire,
      0.035,
    );
    const contact = kit.group([0.95, 0.98, 0]);
    kit.cylinder(0.045, 0.3, kit.metal("#F1F5F9"), [0, 0, 0], contact, 0.09);
    // The voltmeter lies between the same two lines.
    const volt = kit.meter([-2, 0.68, 0]);
    kit.wire(
      [
        [-1.2, 0.48, 0],
        [-0.7, 0.48, 0],
        [-0.35, 0.48, 0],
        [-0.35, LOW, 0],
      ],
      wire,
      0.035,
    );
    kit.wire(
      [
        [-1.2, 0.9, -0.05],
        [-0.75, 0.9, -0.2],
        [-0.75, 1.12, -0.35],
        [0.4, 1.12, -0.35],
        [0.4, 1.12, 0],
      ],
      wire,
      0.035,
    );
    kit.label("Commutator", [-1.05, 1.98, 0.3], { steps: near([3]) });
    if (parts) {
      kit.label("Microammeter", [3.1, 1.05, 0.3], { steps: [2] });
      kit.label("Voltmeter", [-2.75, 0.08, 0.2], { steps: [2] });
    }
    kit.label("Sliding contact", [2.75, 0.98, 0.2], { steps: near([3]) });
    kit.label("Battery", [2.5, 0.2, 0.3], { steps: near([3]) });
    let phase = 0;
    return ({ dt, v }) => {
      phase += dt * 0.24;
      tube.update({ phase, nu: v.n, share: v.i / 100, potential: v.V });
      micro.set(`${num(current(v), 1)} μA`);
      volt.set(`${num(v.V, 1)} V`);
      lever.rotation.y = v.V < -0.05 ? 0.8 : -0.8;
      contact.position.x = 0.15 + clamp(Math.abs(v.V) / 6) * 1.6;
    };
  },
};

export default function PhotoTube() {
  return <Stage lab={lab} />;
}
