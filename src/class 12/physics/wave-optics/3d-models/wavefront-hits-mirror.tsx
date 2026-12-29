"use client";

import React from "react";
import { num, Stage, type Lab } from "../../shared/lab";
import { rad, RAY } from "../../shared/optics";
import { construction, REACH } from "./construction";

const lab: Lab = {
  title: "A Wavefront Hits a Mirror",
  badge: "BC = AD → i = r",
  night: "lagoon",
  view: { position: [0.7, 3.7, 8.3], target: [0, 2, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence",
      unit: "°",
      min: 10,
      max: 65,
      step: 1,
      initial: 40,
    },
  ],
  readouts: (v) => [
    ["Way of the late end BC", `${num(REACH * Math.sin(rad(v.i)), 2)} units`],
    ["Radius of the wavelet AD", `${num(REACH * Math.sin(rad(v.i)), 2)} units`],
    ["Angle of reflection r", `${num(v.i, 0)}°`],
  ],
  modes: [
    {
      id: "wave",
      label: "Watch it happen",
      steps: [
        {
          title: "One end is first",
          text: "The wavefront AB comes down at an angle. The end A touches the mirror first. The end B still has to travel to C.",
          set: { i: 40 },
        },
        {
          title: "The mirror sends wavelets",
          text: "Each point of the mirror becomes a new source at the moment when the wavefront touches it. A starts first, so its wavelet is the largest.",
          equation: "First touched → largest wavelet",
          set: { i: 40 },
        },
        {
          title: "The common tangent",
          text: "When B arrives at C, draw the line from C which touches all wavelets. This is the reflected wavefront CD. It leaves the mirror on the other side.",
          equation: "CD = reflected wavefront",
          set: { i: 55 },
        },
      ],
      legend: [
        [RAY.cyan, "Incident wavefront AB"],
        [RAY.orange, "Wavelets and reflected wavefront CD"],
        [RAY.sun, "Rays"],
      ],
      takeaway:
        "The reflected wavefront is the common tangent of all wavelets from the mirror.",
    },
    {
      id: "proof",
      label: "Proof of i = r",
      steps: [
        {
          title: "Same time, same speed",
          text: "While light goes from B to C, the wavelet from A grows to D. Both happen in the same medium and in the same time. So the red and the green line are equally long.",
          equation: "BC = AD = vt",
          set: { i: 40 },
        },
        {
          title: "Two equal triangles",
          text: "The triangles ABC and ADC share the side AC. Both have a right angle, at B and at D. With BC = AD they are equal, and so are their angles.",
          equation: "AC sin i = AC sin r → i = r",
          set: { i: 40 },
        },
        {
          title: "Try any angle",
          text: "Move the slider. The two triangles change together and always stay mirror images of each other.",
          set: { i: 60 },
        },
      ],
      legend: [
        [RAY.red, "BC, way of the late end"],
        [RAY.green, "AD, radius of the wavelet"],
        [RAY.violet, "AC, shared side"],
      ],
      takeaway: "Equal speed gives equal ways, and equal ways give i = r.",
    },
  ],
  build(kit, mode) {
    const level = 0.85;
    const glass = kit.box(
      [6.6, 0.16, 2],
      kit.material("#CFE3F7", { metalness: 0.9 }),
      [0, level - 0.1, 0],
    );
    glass.userData.lift = -4;
    const wood = kit.box([6.7, 0.2, 2.1], kit.material("#5B4634"), [
      0,
      level - 0.28,
      0,
    ]);
    wood.userData.lift = -5;
    kit.label("Mirror", [2.85, level - 0.32, 1.05]);
    const draw = construction(kit, level, true);
    return (frame) =>
      draw(frame, frame.v.i, 1, {
        still: mode === "proof",
        wavelets: mode === "proof" || frame.step > 0,
        sums: mode === "proof",
      });
  },
};

export default function WavefrontHitsMirror() {
  return <Stage lab={lab} />;
}
