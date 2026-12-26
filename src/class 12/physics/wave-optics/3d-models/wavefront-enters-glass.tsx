"use client";

import React from "react";
import { num, Stage, type Lab } from "../../shared/lab";
import { bar, crystal, deg, rad, RAY } from "../../shared/optics";
import { construction } from "./construction";

const ratio = (v: Record<string, number>, mode: string) =>
  mode === "rarer" ? v.m : 1 / v.m;
const lab: Lab = {
  title: "A Wavefront Enters Glass",
  badge: "sin i / sin r = v₁/v₂",
  night: "lagoon",
  view: { position: [0.7, 3.4, 8.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence",
      unit: "°",
      min: 10,
      max: 65,
      step: 1,
      initial: 45,
    },
    {
      id: "m",
      label: "Refractive index of the denser medium",
      min: 1.1,
      max: 2.42,
      step: 0.01,
      initial: 1.5,
      display: (value) => num(value, 2),
    },
  ],
  readouts: (v, mode) => {
    const k = ratio(v, mode);
    const s = Math.sin(rad(v.i)) * k;
    return [
      [
        "Speeds v₁ and v₂",
        mode === "rarer"
          ? `${num(3 / v.m, 2)} and 3 × 10⁸ m/s`
          : `3 and ${num(3 / v.m, 2)} × 10⁸ m/s`,
      ],
      ["v₁/v₂", num(1 / k, 2)],
      [
        "Angle of refraction r",
        s > 1 ? "none, total reflection" : `${num(deg(Math.asin(s)), 1)}°`,
      ],
    ];
  },
  modes: [
    {
      id: "denser",
      label: "Air to glass",
      steps: [
        {
          title: "A enters first",
          text: "The end A of the wavefront reaches the glass first. The end B is still in the air and runs on with the full speed v₁.",
          set: { i: 45, m: 1.5 },
        },
        {
          title: "Smaller wavelets",
          text: "Light is slower in glass. So the wavelet from A only reaches D while B travels to C. AD is shorter than BC.",
          equation: "BC = v₁t and AD = v₂t",
          set: { i: 45, m: 1.5 },
        },
        {
          title: "The wavefront turns",
          text: "The common tangent CD lies flatter than AB did. The ray, which is perpendicular to it, bends towards the normal.",
          equation: "Slower medium → smaller angle",
          set: { i: 45, m: 2.42 },
        },
      ],
      legend: [
        [RAY.cyan, "Incident wavefront AB"],
        [RAY.orange, "Wavelets and refracted wavefront CD"],
        [RAY.sun, "Rays"],
      ],
      takeaway: "Light bends because the wavelets in glass grow more slowly.",
    },
    {
      id: "proof",
      label: "Snell's law",
      steps: [
        {
          title: "Two ways, one time",
          text: "Red: the way BC in medium 1. Green: the way AD in medium 2. Both need the same time t.",
          equation: "BC/AD = v₁/v₂",
          set: { i: 45, m: 1.5 },
        },
        {
          title: "Use the shared side AC",
          text: "Both triangles have the side AC. So BC = AC sin i and AD = AC sin r. Divide them and AC goes away.",
          equation: "sin i / sin r = v₁/v₂ = μ₂/μ₁",
          set: { i: 45, m: 1.5 },
        },
        {
          title: "Change the angle",
          text: "Move both sliders. The angles change, but sin i / sin r always stays equal to the ratio of the speeds.",
          set: { i: 60, m: 1.33 },
        },
      ],
      legend: [
        [RAY.red, "BC, way in medium 1"],
        [RAY.green, "AD, way in medium 2"],
        [RAY.violet, "AC, shared side"],
      ],
      takeaway: "Snell's law is a law about speeds.",
    },
    {
      id: "rarer",
      label: "Glass to air",
      steps: [
        {
          title: "Larger wavelets",
          text: "Now the light comes from glass into air. It becomes faster, the wavelets are larger and the ray bends away from the normal.",
          equation: "v₂ > v₁ → r > i",
          set: { i: 30, m: 1.5 },
        },
        {
          title: "No tangent, no light",
          text: "At 50° the wavelets in air run faster than the wavefront. They swallow each other and no common tangent exists. All the light returns into the glass: total internal reflection.",
          equation: "i > critical angle",
          set: { i: 50, m: 1.5 },
        },
      ],
      legend: [
        [RAY.cyan, "Incident wavefront"],
        [RAY.orange, "Wavelets in air"],
        [RAY.green, "Reflected wavefront"],
      ],
      takeaway:
        "Beyond the critical angle the wavelets have no common tangent in the rarer medium.",
    },
  ],
  build(kit, mode) {
    const level = mode === "rarer" ? 2 : 1.85;
    const up = mode === "rarer";
    const [low, high] = up ? [level, 4.1] : [0.1, level];
    const glass = crystal(
      kit,
      bar(
        [
          [-3.6, low],
          [3.6, low],
          [3.6, high],
          [-3.6, high],
        ],
        1.7,
      ),
      [0, 0, 0],
      { lift: -3, opacity: 0.2 },
    );
    kit.label(up ? "Glass, v₁" : "Air, v₁", [-3, level + 0.35, 0.8]);
    kit.label(up ? "Air, v₂" : "Glass, v₂", [-3, level - 0.4, 0.8]);
    const draw = construction(kit, level, false);
    return (frame) => {
      glass.material.opacity = 0.08 + 0.09 * frame.v.m;
      draw(frame, frame.v.i, ratio(frame.v, mode), {
        still: mode === "proof",
        wavelets: mode !== "denser" || frame.step > 0,
        sums: mode === "proof",
      });
    };
  },
};

export default function WavefrontEntersGlass() {
  return <Stage lab={lab} />;
}
