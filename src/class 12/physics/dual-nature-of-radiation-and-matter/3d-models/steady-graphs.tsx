"use client";

import React from "react";
import {
  INK,
  num,
  plot,
  spread,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  fastest,
  lamp,
  lightLabel,
  metalBlock,
  shots,
  threshold,
  type Shot,
} from "../../shared/photons";

const PHI = 2.14;
const legend: [string, string][] = [
  [INK.current, "Graph"],
  ["#0EA5E9", "Your light at this moment"],
  [INK.electron, "Photoelectron"],
];
const lab: Lab = {
  title: "What Changes and What Stays?",
  badge: "I ∝ intensity",
  night: "neon",
  view: { position: [0.6, 3.3, 10], target: [0.1, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Intensity of the light",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 30,
    },
    {
      id: "n",
      label: "Frequency of the light",
      min: 3,
      max: 10,
      step: 0.1,
      initial: 8,
      display: lightLabel,
    },
  ],
  readouts: (v) => {
    const top = fastest(v.n, PHI);
    return [
      ["Photocurrent", `${num(top > 0 ? v.i * 0.09 : 0, 1)} μA`],
      ["Stopping potential", top > 0 ? `${num(top, 2)} V` : "—"],
      ["Maximum kinetic energy", top > 0 ? `${num(top, 2)} eV` : "—"],
    ];
  },
  modes: [
    {
      id: "current",
      label: "Current and intensity",
      steps: [
        {
          title: "Weak light",
          text: "Few photons arrive in each second, so only a few electrons leave the metal.",
          set: { i: 25, n: 8 },
        },
        {
          title: "Strong light",
          text: "Four times the intensity: four times as many photons, electrons and current. The graph is a straight line through the origin.",
          equation: "I ∝ I₀",
          set: { i: 100, n: 8 },
        },
      ],
      legend,
      takeaway: "The photocurrent is directly proportional to the intensity.",
    },
    {
      id: "step",
      label: "Current and frequency",
      steps: [
        {
          title: "Below ν₀",
          text: "Red light has too low a frequency. The current is zero.",
          equation: "ν < ν₀ → I = 0",
          set: { i: 70, n: 4.4 },
        },
        {
          title: "Above ν₀",
          text: "The current jumps up at the threshold and then stays the same. The number of photons has not changed.",
          equation: "ν > ν₀ → I = constant",
          set: { i: 70, n: 7 },
        },
        {
          title: "Still higher",
          text: "The electrons become faster, but not more numerous. The current is still the same.",
          set: { i: 70, n: 9.5 },
        },
      ],
      legend,
      takeaway:
        "Above the threshold the photocurrent does not depend on the frequency.",
    },
    {
      id: "stopping",
      label: "V₀ and intensity",
      steps: [
        {
          title: "Change the intensity",
          text: "More electrons come out, but the fastest ones are not faster. The same potential stops them.",
          equation: "V₀ = constant",
          set: { i: 90, n: 8 },
        },
        {
          title: "Change the frequency",
          text: "Only another frequency moves the line up or down.",
          equation: "V₀ = (hν − φ₀)/e",
          set: { i: 50, n: 9.6 },
        },
      ],
      legend,
      takeaway: "The stopping potential does not depend on the intensity.",
    },
    {
      id: "energy",
      label: "K and intensity",
      steps: [
        {
          title: "Bright light",
          text: "Each electron gets the energy of one photon, never of two. So more photons do not make faster electrons.",
          equation: "K_max = constant",
          set: { i: 95, n: 8 },
        },
        {
          title: "Dim light",
          text: "Now there are only a few electrons. Look at their speed: it is the same as before.",
          set: { i: 15, n: 8 },
        },
      ],
      legend,
      takeaway: "The kinetic energy does not depend on the intensity.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 3);
    const TOP = 1.32;
    const block = metalBlock(
      kit,
      [-2.2, 0.82, 0],
      [2.8, 1, 1.4],
      "#D9C48F",
      10,
    );
    const from: V3 = [-3.55, 4, 0.5];
    const shine = lamp(kit, from, [-2.3, TOP, 0], { spot: 0.55, level: true });
    const fire = shots(
      kit,
      Array.from({ length: 20 }, (_, i): Shot => ({
        from,
        hit: [
          -2.3 + (spread(i, 0) - 0.5) * 1.2,
          TOP,
          (spread(i, 2) - 0.5) * 0.8,
        ],
      })),
      { size: 0.5 },
    );
    const across = mode === "step";
    const flatGraph = mode === "stopping" || mode === "energy";
    const chart = plot(
      kit,
      [0.75, 0.9, -0.1],
      3.3,
      2.8,
      [
        across ? "Frequency ν" : "Intensity",
        {
          current: "Photocurrent",
          step: "Photocurrent",
          stopping: "Stopping potential V₀",
          energy: "Kinetic energy K",
        }[mode]!,
      ],
      across ? [0, 10] : [0, 100],
      flatGraph ? [0, 2.6] : [0, 10],
    );
    const line = chart.curve(INK.current, 0.05);
    const dot = chart.dot("#0EA5E9", 0.14);
    if (across) {
      const [x, y] = chart.place(threshold(PHI), 0);
      kit.label("ν₀", [x, y + 0.3, 0.1], { parent: chart.group });
    }
    let phase = 0;
    return ({ dt, t, v }) => {
      phase += dt * 0.3;
      block.move(t);
      shine(v.n, v.i / 100);
      const energy = fastest(v.n, PHI);
      const reach = 0.5 + Math.sqrt(energy) * 1.55;
      fire({
        phase,
        nu: v.n,
        share: v.i / 100,
        leave: (i, s) =>
          energy <= 0
            ? null
            : [
                -2.3 + (spread(i, 0) - 0.5) * 1.2 + s * reach * 0.75,
                TOP + s * reach * 0.95,
                (spread(i, 2) - 0.5) * 0.8 + s * 0.6,
              ],
      });
      const f = (x: number) =>
        mode === "current"
          ? energy > 0
            ? x * 0.09
            : 0
          : across
            ? v.i * 0.09 * Math.min(1, Math.max(0, (x - threshold(PHI)) / 0.12))
            : energy;
      line(f, `${across ? v.i.toFixed(0) : ""}|${v.n.toFixed(1)}`);
      const x = across ? v.n : v.i;
      dot(x, f(x));
    };
  },
};

export default function SteadyGraphs() {
  return <Stage lab={lab} />;
}
