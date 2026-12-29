"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, Stage, type Lab, type V3 } from "../../shared/lab";
import { dashes, span, tag } from "../../shared/optics";
import { string } from "../../shared/waves";

const LONG = 2.5;
const SIZE = 0.72;
const HIGH = [3.15, 1.15];
const FIRST = "#1D74D8";
const SECOND = "#E8590C";
const lab: Lab = {
  title: "Phase Wheels",
  badge: "Δ = λ/2π × φ",
  night: "lagoon",
  view: { position: [0.3, 2.9, 9], target: [0.1, 2.1, 0] },
  controls: [
    {
      id: "p",
      label: "Phase difference φ",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 0,
    },
  ],
  readouts: (v, mode) => [
    ["Phase difference φ", `${num(v.p / 180, 2)}π rad`],
    mode === "path"
      ? ["Path difference Δ", `${num(v.p / 360, 2)} λ`]
      : ["Time difference", `${num(v.p / 360, 2)} T`],
    [
      "The waves are",
      v.p % 360 < 1
        ? "in step"
        : Math.abs(v.p - 180) < 1
          ? "exactly opposite"
          : "partly in step",
    ],
  ],
  modes: [
    {
      id: "path",
      label: "Path difference",
      steps: [
        {
          title: "A wheel draws a wave",
          text: "A pin on a turning wheel goes up and down. Its height draws a wave: y = a sin ωt. The angle of the wheel is the phase ωt.",
          equation: "Phase = ωt",
          set: { p: 0 },
        },
        {
          title: "The second wheel is late",
          text: "The orange wheel is a quarter turn behind. This angle is the phase difference φ. Its wave lies a quarter of a wavelength behind the blue wave.",
          equation: "φ = 90° = π/2 → Δ = λ/4",
          set: { p: 90 },
        },
        {
          title: "Half a turn",
          text: "At 180° the blue wave has a crest where the orange wave has a trough.",
          equation: "φ = π → Δ = λ/2",
          set: { p: 180 },
        },
        {
          title: "A full turn",
          text: "After a full turn both wheels look the same again. The path difference is one whole wavelength.",
          equation: "φ = 2π → Δ = λ",
          set: { p: 360 },
        },
      ],
      legend: [
        [FIRST, "First wave"],
        [SECOND, "Second wave"],
        [INK.current, "Path difference Δ"],
      ],
      takeaway:
        "Phase difference tells how much of a full turn the second wave is behind.",
    },
    {
      id: "time",
      label: "Time difference",
      steps: [
        {
          title: "One turn takes the time T",
          text: "Now the paper shows time instead of distance. One full wave takes the time period T. The orange crest comes a little later than the blue crest.",
          equation: "T.D. = T/2π × φ",
          set: { p: 90 },
        },
        {
          title: "Half a period late",
          text: "A phase difference of 180° means a delay of half a time period.",
          equation: "φ = π → T.D. = T/2",
          set: { p: 180 },
        },
      ],
      legend: [
        [FIRST, "First wave"],
        [SECOND, "Second wave"],
        [INK.current, "Time difference"],
      ],
      takeaway: "2π, one wavelength λ and one period T belong together.",
    },
  ],
  build(kit, mode) {
    const x0 = -1.65;
    const x1 = 3.6;
    const rows = [FIRST, SECOND].map((color, i) => {
      const y = HIGH[i];
      const wheel = kit.group([-2.8, y, 0]);
      const disc = kit.cylinder(
        SIZE + 0.12,
        0.14,
        kit.material("#F8FAFC", { clearcoat: 1 }),
        [0, 0, -0.1],
        wheel,
      );
      disc.rotation.x = Math.PI / 2;
      const rim = kit.mesh(
        new THREE.TorusGeometry(SIZE + 0.12, 0.05, 8, 44),
        kit.material(color),
        [0, 0, 0],
        wheel,
      );
      rim.userData.lift = 0.05;
      const spoke = kit.cylinder(
        0.035,
        1,
        kit.material(color),
        [0, 0, 0.04],
        wheel,
      );
      spoke.userData.lift = 0.2;
      const hub = kit.mesh(
        new THREE.SphereGeometry(0.08, 16, 12),
        kit.metal("#64748B"),
        [0, 0, 0.05],
        wheel,
      );
      hub.userData.lift = 0.3;
      const pin = kit.mesh(
        new THREE.SphereGeometry(0.12, 18, 14),
        kit.material(color, { clearcoat: 1 }),
      );
      pin.userData.lift = 0.4;
      const pen = kit.mesh(
        new THREE.SphereGeometry(0.1, 18, 14),
        kit.material(color, { clearcoat: 1 }),
      );
      pen.userData.lift = 0.4;
      const paper = kit.box(
        [x1 - x0 + 0.2, 1.78, 0.05],
        kit.material("#EEF3F9", { roughness: 0.9 }),
        [(x0 + x1) / 2, y, -0.14],
      );
      paper.userData.lift = -6;
      const axis = kit.box([x1 - x0, 0.02, 0.02], kit.material("#94A3B8"), [
        (x0 + x1) / 2,
        y,
        -0.08,
      ]);
      axis.userData.lift = -3;
      return {
        y,
        spoke,
        pin,
        pen,
        wave: string(kit, color, 0.045),
        link: dashes(kit, color, { radius: 0.012 }),
      };
    });
    const gap = span(kit, INK.current);
    const name = tag(kit, "Δ", INK.current);
    const crest = [0, 1].map(() => dashes(kit, INK.current, { radius: 0.012 }));
    kit.label(mode === "path" ? "distance →" : "time →", [3.1, 0.12, 0]);
    return ({ t, v }) => {
      const turn = t * 0.28;
      const late = v.p / 360;
      rows.forEach(({ y, spoke, pin, pen, wave, link }, i) => {
        const at = turn - (i ? late : 0);
        const a = at * Math.PI * 2;
        const px = -2.8 + Math.cos(a) * SIZE;
        const py = y + Math.sin(a) * SIZE;
        pin.position.set(px, py, 0.1);
        spoke.rotation.z = a - Math.PI / 2;
        spoke.scale.y = SIZE;
        spoke.position.set(
          (Math.cos(a) * SIZE) / 2,
          (Math.sin(a) * SIZE) / 2,
          0.04,
        );
        pen.position.set(x0, py, 0.05);
        link([px, py, 0.05], [x0, py, 0.05]);
        wave.draw(
          Array.from({ length: 71 }, (_, k): V3 => {
            const x = x0 + ((x1 - x0) * k) / 70;
            return [
              x,
              y + SIZE * Math.sin(a - ((x - x0) / LONG) * Math.PI * 2),
              0,
            ];
          }),
        );
      });
      // First blue crest which leaves room for the late one behind it.
      const start = (((turn - 0.25) % 1) + 1) % 1;
      const n = start + 1 - late < 0 ? 2 : 1;
      const blue = x0 + (start + n - (start + n > 2.05 ? 1 : 0)) * LONG;
      const orange = blue - late * LONG;
      const show = late > 0.02 && orange > x0 - 0.02;
      const middle = (HIGH[0] + HIGH[1]) / 2;
      crest[0]([blue, HIGH[0] + SIZE, 0.08], [blue, middle - 0.1, 0.08], show);
      crest[1](
        [orange, middle + 0.1, 0.08],
        [orange, HIGH[1] + SIZE, 0.08],
        show,
      );
      gap([orange, middle, 0.1], [blue, middle, 0.1], show);
      name(
        [(blue + orange) / 2, middle + 0.26, 0.1],
        show,
        `${num(late, 2)} ${mode === "path" ? "λ" : "T"}`,
      );
    };
  },
};

export default function PhaseWheels() {
  return <Stage lab={lab} />;
}
