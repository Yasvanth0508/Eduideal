"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  plot,
  Stage,
  winding,
  type Lab,
} from "../../shared/lab";

const L = 2e-4; // H
const STATIONS = [
  { f: 700, name: "News", color: "#0E9AA7" },
  { f: 1000, name: "Music", color: "#7C3AED" },
  { f: 1300, name: "Cricket", color: "#E9A20B" },
];
const farad = (kHz: number) => 1 / ((2 * Math.PI * kHz * 1000) ** 2 * L);
/** Current compared with a circuit of 40 Ω at resonance. */
const answer = (kHz: number, tuned: number, ohm: number) => {
  const w = 2 * Math.PI * kHz * 1000;
  return 40 / Math.hypot(ohm, w * L - 1 / (w * farad(tuned)));
};
const lab: Lab = {
  title: "Catch a Station",
  badge: "f = 1 / 2π√(LC)",
  view: { position: [0.4, 3.1, 9.3], target: [0, 2, 0] },
  controls: [
    {
      id: "f",
      label: "Tuning knob: resonance frequency",
      unit: "kHz",
      min: 550,
      max: 1450,
      step: 10,
      initial: 850,
    },
    {
      id: "r",
      label: "Resistance R of the circuit",
      unit: "Ω",
      min: 40,
      max: 300,
      step: 10,
      initial: 40,
    },
  ],
  readouts: (v) => [
    ["Capacitance of the plates", `${num(farad(v.f) * 1e12, 0)} pF`],
    ["Quality factor Q", num((2 * Math.PI * v.f * 1000 * L) / v.r, 1)],
    ["Impedance at resonance Z = R", `${num(v.r, 0)} Ω`],
  ],
  modes: [
    {
      id: "tune",
      label: "Tune the radio",
      steps: [
        {
          title: "Many stations at once",
          text: "The antenna picks up all stations. The circuit of coil and capacitor answers strongly to only one frequency. Here it is tuned between two stations.",
          set: { f: 850, r: 40 },
        },
        {
          title: "Turn the knob to 1000 kHz",
          text: "The plates slide apart, C gets smaller and the peak moves up. At 1000 kHz X_L equals X_C, and the music station is loud.",
          equation: "X_L = X_C, Z = R",
          set: { f: 1000 },
        },
        {
          title: "The next station",
          text: "Less overlap of the plates, smaller C, higher frequency.",
          equation: "f = 1 / 2π√(LC)",
          set: { f: 1300 },
        },
        {
          title: "Back to the news",
          text: "More overlap, larger C, lower frequency.",
          set: { f: 700 },
        },
      ],
      legend: [
        [INK.current, "Current in the circuit"],
        ...STATIONS.map(
          ({ name, color, f }) =>
            [color, `${name}, ${f} kHz`] as [string, string],
        ),
      ],
      takeaway:
        "At resonance the impedance is smallest and the current is largest. That is how a radio picks one station.",
    },
    {
      id: "sharp",
      label: "Sharp or blunt",
      steps: [
        {
          title: "A small resistance",
          text: "The peak is high and narrow. You hear one station clearly.",
          equation: "Q = (1/R) √(L/C)",
          set: { f: 1000, r: 40 },
        },
        {
          title: "A large resistance",
          text: "The peak is low and wide. The neighbours come through as well and the stations mix.",
          equation: "large R → small Q",
          set: { r: 300 },
        },
        {
          title: "Something between",
          text: "The quality factor tells how sharp the resonance is.",
          set: { r: 120 },
        },
      ],
      legend: [
        [INK.current, "Current in the circuit"],
        ...STATIONS.map(
          ({ name, color, f }) =>
            [color, `${name}, ${f} kHz`] as [string, string],
        ),
      ],
      takeaway: "A high quality factor means a sharp resonance curve.",
    },
  ],
  build(kit) {
    kit.shadow(-2.35, 0, 3.8, 2.6);
    // Tuning capacitor: half discs that turn into fixed half discs.
    const X = -2.75;
    const Y = 2.95;
    const half = new THREE.CylinderGeometry(
      0.72,
      0.72,
      0.05,
      28,
      1,
      false,
      0,
      Math.PI,
    );
    const fixed = kit.group([X, Y, 0]);
    const moving = kit.group([X, Y, 0]);
    for (let i = 0; i < 5; i++) {
      const a = kit.mesh(
        half,
        kit.metal("#94A3B8"),
        [0, 0, -0.5 + i * 0.25],
        fixed,
      );
      a.rotation.x = Math.PI / 2;
      if (i > 3) continue;
      const b = kit.mesh(
        half,
        kit.metal(INK.gold),
        [0, 0, -0.375 + i * 0.25],
        moving,
      );
      b.rotation.x = Math.PI / 2;
    }
    const shaft = kit.cylinder(0.06, 1.9, kit.metal("#475569"), [X, Y, 0.1]);
    shaft.rotation.x = Math.PI / 2;
    kit.mesh(winding(0.34, 1.5, 9, 0.045), kit.metal(INK.copper), [X, 1.25, 0]);
    kit.wire(
      [
        [X - 0.8, Y, 0],
        [X - 1.05, Y, 0],
        [X - 1.05, 1.25, 0],
        [X - 0.75, 1.25, 0.34],
      ],
      "#94A3B8",
      0.04,
    );
    kit.wire(
      [
        [X + 0.8, Y, 0],
        [X + 1.05, Y, 0],
        [X + 1.05, 1.25, 0],
        [X + 0.75, 1.25, 0.34],
      ],
      "#94A3B8",
      0.04,
    );
    kit.label("Capacitor C", [X, 4.05, 0], { tone: INK.gold });
    kit.label("Coil L", [X, 0.55, 0.3], { tone: INK.copper });
    const dots = Array.from({ length: 8 }, () =>
      kit.ion("", INK.current, 0.085),
    );
    const graph = plot(
      kit,
      [-0.7, 1.75, 0],
      4.3,
      2.2,
      ["Frequency (kHz)", "Current"],
      [500, 1500],
      [0, 1.1],
    );
    const curve = graph.curve(INK.current, 0.045, 130);
    const lamps = STATIONS.map(({ f, name, color }) => {
      const x = -0.7 + ((f - 500) / 1000) * 4.3;
      const bar = kit.cylinder(0.11, 1, kit.material(color, { opacity: 0.8 }), [
        x,
        2,
        0.05,
      ]);
      kit.label(name, [x, 0.42, 0.3], { tone: color });
      const speaker = kit.mesh(
        new THREE.CylinderGeometry(0.34, 0.16, 0.22, 26),
        kit.material(color),
        [x, 0.86, 0.2],
      );
      speaker.rotation.x = Math.PI / 2;
      const waves = [0, 1].map(() =>
        kit.mesh(
          new THREE.TorusGeometry(1, 0.05, 6, 32),
          kit.material(color, { opacity: 0.55 }),
          [x, 0.86, 0.35],
        ),
      );
      return { f, x, bar, speaker, waves };
    });
    let phase = 0;
    return ({ dt, t, v }) => {
      // Overlap of the plates follows the capacitance.
      const overlap = clamp(
        (farad(v.f) - farad(1450)) / (farad(550) - farad(1450)),
        0.03,
        1,
      );
      moving.rotation.z = Math.PI * (1 - overlap);
      curve((x) => answer(x, v.f, v.r), `${v.f.toFixed(0)}|${v.r.toFixed(0)}`);
      phase += dt * 5;
      const loud = Math.max(...STATIONS.map(({ f }) => answer(f, v.f, v.r)));
      dots.forEach((dot, i) => {
        const side = i % 2 ? 1 : -1;
        const y = 1.45 + ((i >> 1) + 0.5) * 0.36;
        dot.position.set(
          X + side * 1.05,
          y + side * Math.sin(phase) * loud * 0.24,
          0.06,
        );
      });
      lamps.forEach(({ f, bar, speaker, waves }) => {
        const size = answer(f, v.f, v.r);
        const tall = Math.max(0.02, (size / 1.1) * 2.2);
        bar.scale.y = tall;
        bar.position.y = 1.75 + tall / 2;
        speaker.scale.setScalar(1 + size * 0.12 * Math.sin(t * 22));
        waves.forEach((ring, i) => {
          const u = (t * 0.8 + i / 2) % 1;
          ring.visible = size > 0.22;
          ring.scale.setScalar(0.3 + u * 0.55 * size);
        });
      });
    };
  },
};

export default function RadioTuner() {
  return <Stage lab={lab} />;
}
