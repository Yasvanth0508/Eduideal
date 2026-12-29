"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, vector, wrap, type Lab, type V3 } from "../../shared/lab";
import { RAY, tag } from "../../shared/optics";
import { string } from "../../shared/waves";

const LEFT = -3.6;
const RIGHT = 3.6;
const ROWS = [3.55, 2.3, 0.85];
const LONG = 2.4;
const lab: Lab = {
  title: "Waves Add Up",
  badge: "y = y₁ + y₂",
  night: "lagoon",
  view: { position: [1.4, 3.1, 8.8], target: [0, 2.05, 0] },
  controls: [
    {
      id: "p",
      label: "Phase difference",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 0,
      modes: ["waves"],
    },
    {
      id: "s",
      label: "Second pulse",
      min: -1,
      max: 1,
      step: 2,
      initial: 1,
      modes: ["pulses"],
      display: (value) => (value > 0 ? "upwards" : "downwards"),
    },
  ],
  readouts: (v, mode) =>
    mode === "waves"
      ? [
          ["Amplitudes a and b", "1 and 1"],
          [
            "Amplitude of the sum",
            num(Math.abs(2 * Math.cos((v.p * Math.PI) / 360)), 2),
          ],
        ]
      : [
          ["At the meeting point", v.s > 0 ? "1 + 1 = 2" : "1 − 1 = 0"],
          ["After the meeting", "both pulses unchanged"],
        ],
  modes: [
    {
      id: "waves",
      label: "Two waves",
      steps: [
        {
          title: "Add the heights",
          text: "Two waves pass the same place. At every point the heights simply add. Look at the arrows: the blue and the orange arrow together give the white one.",
          equation: "y = y₁ + y₂",
          set: { p: 0 },
        },
        {
          title: "A little out of step",
          text: "The second wave is now 90° behind. The sum is again a sine wave with the same wavelength, but it is lower and lies between the two.",
          equation: "y = R sin(ωt + θ)",
          set: { p: 90 },
        },
        {
          title: "Exactly opposite",
          text: "At 180° each crest meets a trough. The heights cancel at every point and at every moment.",
          equation: "R = a − b = 0",
          set: { p: 180 },
        },
      ],
      legend: [
        [RAY.blue, "First wave y₁"],
        [RAY.orange, "Second wave y₂"],
        [RAY.white, "Sum y"],
      ],
      takeaway:
        "The displacement of the resulting wave is the sum of the single displacements.",
    },
    {
      id: "pulses",
      label: "Two pulses",
      steps: [
        {
          title: "Two pulses on one rope",
          text: "Two pulses run towards each other. When they meet, their heights add and for a moment the rope is twice as high.",
          equation: "1 + 1 = 2",
          set: { s: 1 },
        },
        {
          title: "Up and down",
          text: "Now one pulse points down. When they meet, the rope is flat for a moment. Then both pulses go on as if nothing had happened.",
          equation: "1 − 1 = 0",
          set: { s: -1 },
        },
      ],
      legend: [
        [RAY.blue, "First pulse"],
        [RAY.orange, "Second pulse"],
        [RAY.white, "Real shape of the rope"],
      ],
      takeaway:
        "Waves pass through each other. They add only while they are at the same place.",
    },
  ],
  build(kit, mode) {
    const tones = [RAY.blue, RAY.orange, RAY.white];
    const ropes = tones.map((tone, i) =>
      string(kit, tone, i === 2 ? 0.06 : 0.042),
    );
    const beads = tones.map((tone) =>
      Array.from({ length: 19 }, () =>
        kit.mesh(
          new THREE.SphereGeometry(0.075, 16, 12),
          kit.material(tone, { clearcoat: 1 }),
        ),
      ),
    );
    const dot = tones.map((tone) => vector(kit, tone, 0.035));
    ROWS.forEach((y, i) => {
      const base = kit.box(
        [RIGHT - LEFT, 0.015, 0.015],
        kit.material("#5D6F95"),
        [0, y, -0.05],
      );
      base.userData.lift = -2;
      for (const x of [LEFT, RIGHT])
        kit.mesh(new THREE.SphereGeometry(0.09, 16, 12), kit.metal("#94A3B8"), [
          x,
          y,
          0,
        ]);
      kit.label(["y₁", "y₂", "y₁ + y₂"][i], [LEFT + 0.3, y + 0.62, 0], {
        tone: tones[i],
      });
    });
    const marker = kit.box(
      [0.5, 4.3, 0.02],
      kit.material("#9DB7E8", { opacity: 0.12 }),
      [0, 2.15, -0.1],
    );
    marker.userData.lift = -5;
    const result = tag(kit, "", RAY.white);
    const high = 0.46;
    return ({ t, v }) => {
      const time = wrap(t / 6.5);
      const bump = (x: number, at: number) =>
        Math.exp(-(((x - at) / 0.42) ** 2));
      const first = (x: number) =>
        mode === "waves"
          ? Math.sin(((x - LEFT) / LONG - t * 0.35) * Math.PI * 2)
          : bump(x, -4.2 + 8.4 * time);
      const second = (x: number) =>
        mode === "waves"
          ? Math.sin(((x - LEFT) / LONG - t * 0.35 + v.p / 360) * Math.PI * 2)
          : v.s * bump(x, 4.2 - 8.4 * time);
      const all = [first, second, (x: number) => first(x) + second(x)];
      all.forEach((f, i) => {
        const at = (x: number): V3 => [x, ROWS[i] + f(x) * high, 0];
        ropes[i].draw(
          Array.from({ length: 81 }, (_, k) =>
            at(LEFT + ((RIGHT - LEFT) * k) / 80),
          ),
        );
        beads[i].forEach((bead, k) =>
          bead.position.set(...at(LEFT + ((RIGHT - LEFT) * (k + 0.5)) / 19)),
        );
        dot[i]([0, ROWS[i], 0.12], [0, ROWS[i] + f(0) * high, 0.12]);
      });
      const [a, b] = [first(0), second(0)];
      result(
        [0.95, 0.15, 0.1],
        true,
        `${num(a, 1)} ${b < 0 ? "−" : "+"} ${num(Math.abs(b), 1)} = ${num(a + b, 1)}`,
      );
    };
  },
};

export default function WavesAddUp() {
  return <Stage lab={lab} />;
}
