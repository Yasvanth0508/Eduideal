"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../shared/lab";
import { dashes, RAY, tag } from "../../shared/optics";
import { screen } from "../../shared/ripples";

const WIDE = 7;
const TURNS = 3;
const place = (degrees: number) => ((degrees / 360) * WIDE) / (2 * TURNS);
const light = (v: Record<string, number>, degrees: number) => {
  const b = 1 / v.r;
  return 1 + b * b + 2 * b * Math.cos((degrees * Math.PI) / 180);
};
const lab: Lab = {
  title: "Mountains of Light",
  badge: "I_max / I_min = (a + b)² / (a − b)²",
  night: "lagoon",
  view: { position: [1.8, 3.6, 8.6], target: [0, 1.95, 0] },
  controls: [
    {
      id: "p",
      label: "Phase difference at the light meter",
      unit: "°",
      min: -1080,
      max: 1080,
      step: 15,
      initial: 0,
    },
    {
      id: "r",
      label: "Ratio of the amplitudes a/b",
      min: 1,
      max: 4,
      step: 0.1,
      initial: 1,
      modes: ["unequal"],
      display: (value) => num(value, 1),
    },
  ],
  readouts: (v, mode) =>
    mode === "equal"
      ? [
          ["Phase difference", `${num(v.p / 180, 2)}π`],
          ["Path difference", `${num(v.p / 360, 2)} λ`],
          ["Intensity at the meter", `${num(light({ r: 1 }, v.p), 2)} I₀`],
        ]
      : [
          ["Slit widths ω₁/ω₂ = (a/b)²", num(v.r ** 2, 2)],
          ["I_max", `${num((1 + 1 / v.r) ** 2, 2)} a²`],
          ["I_min", `${num((1 - 1 / v.r) ** 2, 2)} a²`],
          [
            "I_max / I_min",
            v.r < 1.05 ? "∞, fully dark" : num(((v.r + 1) / (v.r - 1)) ** 2, 1),
          ],
        ],
  modes: [
    {
      id: "equal",
      label: "Equal slits",
      steps: [
        {
          title: "A row of equal mountains",
          text: "The height shows how bright the screen behind it is. All peaks have the same height and the same width. The highest value is four times the light of one slit.",
          equation: "I_max = 4I₀",
          set: { p: 0, r: 1 },
        },
        {
          title: "Down in the valley",
          text: "Move the light meter to 180°. The valley touches the ground: the light is completely gone.",
          equation: "φ = π → I = 0",
          set: { p: 180, r: 1 },
        },
        {
          title: "A quarter of a wavelength",
          text: "At a path difference of λ/4 the phase difference is 90°. The light has half of the greatest intensity.",
          equation: "I = 4I₀ cos²45° = 2I₀",
          set: { p: 90, r: 1 },
        },
      ],
      legend: [
        [RAY.sun, "Intensity"],
        [RAY.red, "Light meter"],
      ],
      takeaway:
        "With equal slits all maxima are equal and all minima are zero.",
    },
    {
      id: "unequal",
      label: "Unequal slits",
      steps: [
        {
          title: "One slit is wider",
          text: "The first slit is now four times as wide as the second. It sends four times the intensity, so its amplitude is twice as large.",
          equation: "ω₁/ω₂ = I₁/I₂ = a²/b²",
          set: { p: 180, r: 2 },
        },
        {
          title: "The valleys fill up",
          text: "The weak wave cannot cancel the strong wave completely. The dark fringes become grey. Here the peaks are nine times as bright as the valleys.",
          equation: "I_max/I_min = (3/1)² = 9",
          set: { p: 180, r: 2 },
        },
        {
          title: "Poor contrast",
          text: "With an amplitude ratio of 4 the fringes are hard to see. For clear fringes both amplitudes must be equal.",
          set: { p: 180, r: 4 },
        },
      ],
      legend: [
        [RAY.sun, "Intensity"],
        [RAY.red, "Light meter"],
        [RAY.cyan, "Widths of the two slits"],
      ],
      takeaway:
        "Equal amplitudes give the best contrast. Unequal ones leave some light in the dark fringes.",
    },
  ],
  build(kit, mode) {
    const COUNT = 96;
    const base = 0.35;
    const unit = 0.5;
    const slices = Array.from({ length: COUNT }, (_, i) => {
      const x = -WIDE / 2 + ((i + 0.5) * WIDE) / COUNT;
      const skin = kit.material(RAY.sun, { roughness: 0.4 });
      const bar = kit.box([WIDE / COUNT + 0.004, 1, 0.9], skin, [x, 0, 0]);
      return { x, bar, skin };
    });
    const floor = kit.box([WIDE + 0.3, 0.08, 1.3], kit.material("#0C4550"), [
      0,
      base - 0.05,
      0,
    ]);
    floor.userData.lift = -3;
    const fringes = screen(kit, [WIDE, 0.8], [0, 3.15, -0.9]);
    const names = ["−4π", "−2π", "0", "2π", "4π"];
    names.forEach((name, i) =>
      kit.label(name, [place((i - 2) * 360), base - 0.24, 0.7]),
    );
    const meter = kit.group();
    kit.mesh(
      new THREE.SphereGeometry(0.13, 20, 14),
      kit.material(RAY.red, { clearcoat: 1 }),
      [0, 0, 0],
      meter,
    ).userData.lift = 1;
    kit.halo(RAY.red, 0.6, [0, 0, 0], meter).userData.lift = 0.9;
    const drop = dashes(kit, RAY.red);
    const value = tag(kit, "", RAY.red);
    const slits = [0, 1].map((i) => {
      const bar = kit.box(
        [1, 0.42, 0.06],
        new THREE.MeshBasicMaterial({ color: RAY.cyan }),
        [i ? 1.1 : -0.4, 3.95, -0.9],
      );
      bar.visible = mode === "unequal";
      return bar;
    });
    if (mode === "unequal")
      kit.label("Slits", [-1.7, 3.95, -0.9], { tone: RAY.cyan });
    const dark = new THREE.Color("#1C5C63");
    const gold = new THREE.Color("#FFC93C");
    return ({ v }) => {
      const now = mode === "equal" ? { ...v, r: 1 } : v;
      slices.forEach(({ x, bar, skin }) => {
        const size = light(now, (x / place(360)) * 360);
        const h = Math.max(0.012, size * unit);
        bar.scale.y = h;
        bar.position.y = base + h / 2;
        skin.color.copy(dark).lerp(gold, Math.min(1, size / 3.2));
      });
      fringes.paint(
        (x) => light(now, (x / place(360)) * 360) / 4,
        now.r.toFixed(2),
      );
      const x = place(v.p);
      const size = light(now, v.p);
      const top: V3 = [x, base + size * unit + 0.13, 0.46];
      meter.position.set(...top);
      drop([x, base, 0.47], top, size > 0.4);
      value(
        [x, top[1] + 0.32, 0.46],
        true,
        mode === "equal" ? `${num(size, 2)} I₀` : `${num(size, 2)} a²`,
      );
      slits[0].scale.x = 0.7;
      slits[1].scale.x = 0.7 / v.r ** 2;
    };
  },
};

export default function FringeMountains() {
  return <Stage lab={lab} />;
}
