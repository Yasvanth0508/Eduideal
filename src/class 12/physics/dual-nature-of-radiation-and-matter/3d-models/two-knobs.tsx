"use client";

import React from "react";
import { INK, num, plot, Stage, type Lab } from "../../shared/lab";
import { collected, fastest, lightName, photoTube } from "../../shared/photons";

const PHI = 2.14;
const FREQ = [7, 8.5, 10];
const LIGHT = [1 / 3, 2 / 3, 1];
const pick = (list: number[], k: number) => {
  const at = Math.min(1.999, Math.max(0, k - 1));
  const i = Math.floor(at);
  return list[i] + (list[i + 1] - list[i]) * (at - i);
};
const state = (v: Record<string, number>, mode: string) => ({
  nu: mode === "frequency" ? pick(FREQ, v.k) : 8.5,
  share: mode === "intensity" ? pick(LIGHT, v.k) : 1,
});
const lab: Lab = {
  title: "Two Knobs: Intensity and Frequency",
  badge: "How many? How fast?",
  night: "neon",
  view: { position: [0.6, 3.1, 10.2], target: [0.1, 2.15, 0] },
  controls: [
    {
      id: "k",
      label: "Light number",
      min: 1,
      max: 3,
      step: 1,
      initial: 1,
      display: (value) =>
        ["1, lowest", "2, middle", "3, highest"][Math.round(value) - 1],
    },
    {
      id: "V",
      label: "Potential of plate A",
      unit: "V",
      min: -2.4,
      max: 5,
      step: 0.1,
      initial: 3,
    },
  ],
  readouts: (v, mode) => {
    const { nu, share } = state(v, mode);
    const top = fastest(nu, PHI);
    return [
      ["Light", `${lightName(nu)}, ${num(share * 100, 0)} %`],
      ["Photocurrent", `${num(share * 9 * collected(v.V, top), 1)} μA`],
      ["Saturation current", `${num(share * 9, 1)} μA`],
      ["Stopping potential V₀", `${num(top, 2)} V`],
    ];
  },
  modes: [
    {
      id: "intensity",
      label: "Change the intensity",
      steps: [
        {
          title: "Weak light",
          text: "The board shows the photocurrent for each potential of the plate A. Start with weak light.",
          set: { k: 1, V: 4 },
        },
        {
          title: "Three times as strong",
          text: "The frequency is the same, but there are more photons. More electrons come out, and the saturation current is three times as high.",
          equation: "saturation current ∝ intensity",
          set: { k: 3, V: 4 },
        },
        {
          title: "The same start",
          text: "Go to negative potentials. All three curves reach zero at the same point. Brighter light does not make faster electrons.",
          equation: "V₀ is independent of intensity",
          set: { k: 3, V: -1.4 },
        },
      ],
      legend: [
        ["#16A34A", "I₁, weak light"],
        ["#F0801A", "I₂"],
        ["#C0222E", "I₃, strong light"],
      ],
      takeaway:
        "More intensity: higher saturation current, same stopping potential.",
    },
    {
      id: "frequency",
      label: "Change the frequency",
      steps: [
        {
          title: "Lowest frequency",
          text: "The number of electrons is always the same now. Only the frequency changes.",
          set: { k: 1, V: 4 },
        },
        {
          title: "Highest frequency",
          text: "The current at the right side does not change. All curves reach the same saturation current.",
          equation: "same saturation current",
          set: { k: 3, V: 4 },
        },
        {
          title: "But faster electrons",
          text: "At this negative potential the electrons of the first light turn back. Those of the third light still arrive. Their stopping potential is larger.",
          equation: "V₀₃ > V₀₂ > V₀₁",
          set: { k: 3, V: -1.1 },
        },
      ],
      legend: [
        ["#16A34A", "ν₁, lowest frequency"],
        ["#F0801A", "ν₂"],
        ["#C0222E", "ν₃, highest frequency"],
      ],
      takeaway:
        "More frequency: larger stopping potential, same saturation current.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 2.6);
    const tube = photoTube(kit, [-2.15, 2.1, 0], {
      phi: PHI,
      count: 15,
      length: 2.6,
      radius: 0.8,
    });
    kit.cylinder(0.3, 1.1, kit.material("#43356E"), [-2.15, 0.62, 0]);
    kit.box([1.7, 0.12, 0.9], kit.material("#5B4A8A"), [-2.15, 0.08, 0]);
    kit.label("C", [-3.45, 1.05, 0.5]);
    kit.label("A", [-0.85, 1.05, 0.5]);
    const chart = plot(
      kit,
      [0.75, 0.85, -0.1],
      3.3,
      2.9,
      ["Potential of A (V)", "Photocurrent"],
      [-2.6, 5],
      [0, 10],
    );
    const tones = ["#16A34A", INK.velocity, INK.current];
    const live = chart.curve("#0EA5E9", 0.06);
    [0, 1, 2].forEach((i) => {
      const share = mode === "intensity" ? LIGHT[i] : 1;
      const cutoff = fastest(mode === "frequency" ? FREQ[i] : 8.5, PHI);
      chart.curve(tones[i], 0.034, 70)(
        (x) => share * 9 * collected(x, cutoff),
        i,
        5,
        -cutoff,
      );
      if (mode === "intensity") {
        const [x, y] = chart.place(4.4, share * 9 + 0.7);
        kit.label(["I₁", "I₂", "I₃"][i], [x, y, 0.1], {
          parent: chart.group,
          tone: tones[i],
        });
        return;
      }
      const [x, y] = chart.place(-cutoff, 0);
      kit.label(["V₀₁", "V₀₂", "V₀₃"][i], [-0.05, 2.35 - i * 0.55, 0.1], {
        to: [x, y, 0.1],
        parent: chart.group,
        tone: tones[i],
        steps: [2],
      });
    });
    if (mode === "intensity") {
      const [x, y] = chart.place(-fastest(8.5, PHI), 0);
      kit.label("−V₀", [x, y + 0.5, 0.1], { parent: chart.group, steps: [2] });
    }
    const dot = chart.dot("#0EA5E9", 0.12);
    let phase = 0;
    return ({ dt, v }) => {
      const { nu, share } = state(v, mode);
      const cutoff = fastest(nu, PHI);
      const f = (x: number) => share * 9 * collected(x, cutoff);
      phase += dt * 0.24;
      tube.update({ phase, nu, share, potential: v.V });
      live(
        f,
        `${share.toFixed(2)}|${nu.toFixed(2)}`,
        Math.max(v.V, -cutoff + 0.05),
        -cutoff,
      );
      dot(v.V, f(v.V));
    };
  },
};

export default function TwoKnobs() {
  return <Stage lab={lab} />;
}
