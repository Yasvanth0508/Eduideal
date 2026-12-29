"use client";

import React from "react";
import { INK, num, plot, rod, Stage, type Lab } from "../../shared/lab";
import {
  fastest,
  lightColor,
  lightLabel,
  photonEnergy,
  threshold,
} from "../../shared/photons";

const A = { phi: 4.2, tone: "#2563EB" };
const B = { phi: 2.14, tone: "#C0222E" };
const lab: Lab = {
  title: "Parallel Lines of Two Metals",
  badge: "Slope = h/e",
  night: "neon",
  view: { position: [0.7, 2.9, 9.2], target: [0.1, 2.1, 0] },
  controls: [
    {
      id: "n",
      label: "Frequency of the light ν",
      min: 0,
      max: 15,
      step: 0.1,
      initial: 9,
      display: lightLabel,
    },
  ],
  readouts: (v, mode) => {
    const unit = mode === "voltage" ? "V" : "eV";
    const show = (phi: number) =>
      fastest(v.n, phi) > 0
        ? `${num(fastest(v.n, phi), 2)} ${unit}`
        : "no emission";
    const name =
      mode === "voltage" ? "Stopping potential" : "Maximum kinetic energy";
    return [
      [`${name}, metal B`, show(B.phi)],
      [`${name}, metal A`, show(A.phi)],
      [
        "Slope of both lines",
        mode === "voltage" ? "4.14 × 10⁻¹⁵ V s" : "6.63 × 10⁻³⁴ J s",
      ],
    ];
  },
  modes: [
    {
      id: "voltage",
      label: "Stopping potential",
      steps: [
        {
          title: "Below both thresholds",
          text: "The coloured strip shows the kind of light. With this light no metal emits electrons.",
          set: { n: 4 },
        },
        {
          title: "Metal B starts",
          text: "Above the threshold frequency ν₀ the stopping potential of metal B increases along a straight line.",
          equation: "V₀ = (h/e)ν − φ₀/e",
          set: { n: 8 },
        },
        {
          title: "Metal A follows",
          text: "Metal A has a larger work function and starts later. But its line rises just as steeply. Both lines are parallel.",
          equation: "slope = h/e",
          set: { n: 13 },
        },
        {
          title: "Follow the lines back",
          text: "The thin lines show where the straight lines come from. They meet the vertical axis at −φ₀/e. In this way the work function can be read from the graph.",
          equation: "cut = −φ₀/e",
          set: { n: 13 },
        },
      ],
      legend: [
        [B.tone, "Metal B, φ₀ = 2.14 eV"],
        [A.tone, "Metal A, φ₀′ = 4.2 eV"],
      ],
      takeaway: "The slope h/e is the same for every metal.",
    },
    {
      id: "energy",
      label: "Kinetic energy",
      steps: [
        {
          title: "Starts at ν₀",
          text: "Below the threshold frequency there are no electrons. At ν₀ their kinetic energy is zero. Then it increases along a straight line.",
          equation: "K_max = hν − φ₀",
          set: { n: 6 },
        },
        {
          title: "The slope is h",
          text: "Every extra bit of frequency gives the same extra energy to the electron, in every metal. The slope is Planck's constant.",
          equation: "slope = h",
          set: { n: 12 },
        },
        {
          title: "Read the work function",
          text: "Follow the line back to the energy axis. There you find the work function with a minus sign.",
          equation: "cut = −φ₀",
          set: { n: 12 },
        },
      ],
      legend: [
        [B.tone, "Metal B, φ₀ = 2.14 eV"],
        [A.tone, "Metal A, φ₀′ = 4.2 eV"],
      ],
      takeaway: "The kinetic energy grows linearly with the frequency.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.4);
    const last = mode === "voltage" ? 3 : 2;
    const chart = plot(
      kit,
      [-3.1, 0.5, 0],
      6.4,
      3.5,
      [
        "Frequency ν",
        mode === "voltage" ? "Stopping potential V₀" : "Kinetic energy K",
      ],
      [0, 15],
      [-4.6, 4.6],
    );
    // Strip of light along the frequency axis
    const PARTS = 45;
    for (let i = 0; i < PARTS; i++) {
      const nu = ((i + 0.5) / PARTS) * 15;
      const [x, y] = chart.place(nu, 0);
      kit.box(
        [6.4 / PARTS, 0.16, 0.05],
        kit.material(`#${lightColor(nu).getHexString()}`),
        [x, y, -0.02],
        chart.group,
      ).userData.lift = -0.2;
    }
    [B, A].forEach(({ phi, tone }, k) => {
      const f = (nu: number) => photonEnergy(nu) - phi;
      const start = threshold(phi);
      chart.curve(tone, 0.055)(f, "solid", 15, start);
      const guide = kit.group([0, 0, 0], chart.group);
      const from = chart.place(0, -phi);
      const to = chart.place(start, 0);
      const PIECES = 16;
      for (let i = 0; i < PIECES; i += 1) {
        const at = (u: number): [number, number, number] => [
          from[0] + (to[0] - from[0]) * u,
          from[1] + (to[1] - from[1]) * u,
          0.02,
        ];
        rod(kit, tone, 0.018, guide)(at(i / PIECES), at((i + 0.55) / PIECES));
      }
      kit.label(k ? "ν₀′" : "ν₀", [to[0], to[1] - 0.28, 0.1], {
        parent: chart.group,
        tone,
      });
      const cut =
        mode === "voltage" ? (k ? "−φ₀′/e" : "−φ₀/e") : k ? "−φ₀′" : "−φ₀";
      kit.label(cut, [from[0] + 0.62, from[1] - 0.06, 0.1], {
        parent: chart.group,
        tone,
        steps: [last],
      });
      const end = chart.place(k ? 14.2 : 13.2, f(k ? 14.2 : 13.2));
      kit.label(
        k ? "Metal A" : "Metal B",
        [end[0] + (k ? 0.25 : -0.75), end[1] + (k ? -0.4 : 0.2), 0.1],
        {
          parent: chart.group,
          tone,
        },
      );
    });
    const dots = [B, A].map(({ phi, tone }) => ({
      phi,
      dot: chart.dot(tone, 0.13),
    }));
    const pointer = rod(kit, INK.gold, 0.02, chart.group);
    return ({ v }) => {
      dots.forEach(({ phi, dot }) => dot(v.n, fastest(v.n, phi)));
      const [x, y] = chart.place(v.n, 0);
      const [, top] = chart.place(v.n, Math.max(0.3, fastest(v.n, B.phi)));
      pointer([x, y, 0.06], [x, top, 0.06]);
    };
  },
};

export default function ParallelLines() {
  return <Stage lab={lab} />;
}
