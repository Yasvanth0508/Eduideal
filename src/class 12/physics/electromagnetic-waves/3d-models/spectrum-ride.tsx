"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

/** log₁₀ of the wavelength in metres, from long to short. */
const BANDS = [
  {
    name: "Radio waves",
    from: 2.8,
    to: -0.5,
    color: "#C0222E",
    size: "as long as a house or a street",
  },
  {
    name: "Microwaves",
    from: -0.5,
    to: -3,
    color: "#F0801A",
    size: "as wide as a hand or a pea",
  },
  {
    name: "Infrared rays",
    from: -3,
    to: -6.1,
    color: "#B45309",
    size: "like the point of a needle",
  },
  {
    name: "Visible light",
    from: -6.1,
    to: -6.4,
    color: "#22C55E",
    size: "like a small bacterium",
  },
  {
    name: "Ultraviolet rays",
    from: -6.4,
    to: -8.2,
    color: "#7C3AED",
    size: "like a virus",
  },
  {
    name: "X-rays",
    from: -8.2,
    to: -10.5,
    color: "#2563EB",
    size: "like an atom",
  },
  {
    name: "Gamma rays",
    from: -10.5,
    to: -14.2,
    color: "#0E9AA7",
    size: "like the nucleus of an atom",
  },
];
const LEFT = -3.7;
const WIDE = 7.4;
/** The visible part is drawn wider than it is, or nobody would find it. */
const WIDTHS = [1.25, 1.1, 1.1, 0.75, 1, 1.05, 1.15];
const EDGES = WIDTHS.reduce<number[]>(
  (list, w) => [...list, list[list.length - 1] + w],
  [0],
);
const band = (u: number) =>
  clamp(EDGES.findIndex((edge) => edge > u) - 1, 0, 6);
const place = (u: number) => LEFT + (u / 7.4) * WIDE;
const power = (u: number) => {
  const i = band(u);
  const f = (u - EDGES[i]) / WIDTHS[i];
  return BANDS[i].from + (BANDS[i].to - BANDS[i].from) * f;
};
const ten = (value: number) => {
  const e = Math.floor(value);
  const sup = String(Math.abs(e))
    .split("")
    .map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)])
    .join("");
  return `${num(10 ** (value - e), 1)} × 10${e < 0 ? "⁻" : ""}${sup}`;
};
const lab: Lab = {
  title: "Ride Through the Spectrum",
  badge: "ν = c / λ",
  view: { position: [0.3, 3.3, 9.4], target: [0, 2, 0] },
  controls: [
    {
      id: "u",
      label: "From long waves to short waves",
      min: 0,
      max: 7.35,
      step: 0.05,
      initial: 0.4,
      display: (value) => BANDS[band(value)].name,
    },
  ],
  readouts: ({ u }) => {
    const p = power(u);
    return [
      [
        "Wavelength",
        p > -0.5 ? `${num(10 ** p, p > 1 ? 0 : 1)} m` : `${ten(p)} m`,
      ],
      ["Frequency c/λ", `${ten(Math.log10(3e8) - p)} Hz`],
      ["The wave is", BANDS[band(u)].size],
    ];
  },
  modes: [
    {
      id: "ride",
      label: "Seven kinds of waves",
      steps: [
        {
          title: "Radio waves",
          text: "The longest waves. Moving electrons in an antenna send them out. They carry radio, television and phone calls.",
          set: { u: 0.4 },
        },
        {
          title: "Microwaves",
          text: "A few centimetres long. Klystron and magnetron valves make them for radar and for the oven.",
          set: { u: 1.8 },
        },
        {
          title: "Infrared rays",
          text: "Every warm body sends them out. We feel them as heat.",
          set: { u: 2.9 },
        },
        {
          title: "Visible light",
          text: "A very narrow band, from red to violet. It is all that our eyes can see.",
          equation: "about 400 nm to 800 nm",
          set: { u: 3.8 },
        },
        {
          title: "Ultraviolet rays",
          text: "The sun sends them. They kill germs, and they burn the skin.",
          set: { u: 4.7 },
        },
        {
          title: "X-rays",
          text: "About as short as an atom is wide. They pass through flesh but not through bones.",
          set: { u: 5.7 },
        },
        {
          title: "Gamma rays",
          text: "The shortest waves of all. They come from the nucleus of radioactive atoms.",
          equation: "short λ → high ν",
          set: { u: 6.8 },
        },
      ],
      legend: BANDS.map(({ name, color }) => [color, name] as [string, string]),
      takeaway:
        "All of them are the same kind of wave with the same speed. Only the wavelength is different.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.8, 2.6);
    BANDS.forEach(({ color }, i) => {
      const x = place((EDGES[i] + EDGES[i + 1]) / 2);
      const wide = (WIDTHS[i] / 7.4) * WIDE;
      if (i === 3) {
        const colours = [
          "#DC2626",
          "#F97316",
          "#FACC15",
          "#22C55E",
          "#2563EB",
          "#7C3AED",
        ];
        colours.forEach((tone, k) =>
          kit.box([wide / 6, 0.34, 0.9], kit.material(tone), [
            x - wide / 2 + ((k + 0.5) * wide) / 6,
            0.62,
            0,
          ]),
        );
      } else
        kit.box(
          [wide - 0.03, 0.34, 0.9],
          kit.material(color, { opacity: 0.85 }),
          [x, 0.62, 0],
        );
    });
    kit.label("long waves", [-2.75, 0.12, 0.7]);
    kit.label("short waves", [2.7, 0.12, 0.7]);
    const pointer = kit.mesh(
      new THREE.ConeGeometry(0.15, 0.36, 18),
      kit.material(INK.dark),
      [0, 1.02, 0],
    );
    pointer.rotation.x = Math.PI;
    const wave = string(kit, "#C0222E", 0.055);
    const tag = kit.label("", [0, 4.3, 0]);
    // One small scene for each kind of wave.
    const icons = BANDS.map(() => kit.group([2.75, 2.45, 0]));
    const dark = kit.material("#475569");
    // Radio mast
    for (const s of [-1, 1])
      rod(kit, "#64748B", 0.045, icons[0])([s * 0.4, -0.9, 0], [0, 0.85, 0]);
    for (const y of [-0.5, 0, 0.4])
      rod(
        kit,
        "#64748B",
        0.03,
        icons[0],
      )([-0.4 + (y + 0.9) * 0.23, y, 0], [0.4 - (y + 0.9) * 0.23, y, 0]);
    kit.ion("", INK.current, 0.12, icons[0]).position.set(0, 0.95, 0);
    // Oven
    kit.box([1.45, 0.95, 0.7], kit.material("#64748B"), [0, 0, 0], icons[1]);
    kit.box(
      [0.92, 0.68, 0.04],
      new THREE.MeshBasicMaterial({ color: "#1F2937" }),
      [-0.18, 0, 0.37],
      icons[1],
    );
    for (let i = 0; i < 3; i++)
      kit
        .ion("", INK.gold, 0.06, icons[1])
        .position.set(0.52, 0.25 - i * 0.22, 0.38);
    // Warm hand-size heater
    for (let i = 0; i < 4; i++)
      rod(
        kit,
        INK.heat,
        0.08,
        icons[2],
      )([-0.6, -0.45 + i * 0.3, 0], [0.6, -0.45 + i * 0.3, 0]);
    kit.box([1.5, 1.4, 0.08], dark, [0, 0, -0.18], icons[2]);
    // Eye
    const white = kit.mesh(
      new THREE.SphereGeometry(0.72, 28, 20),
      kit.material("#F8FAFC"),
      [0, 0, 0],
      icons[3],
    );
    white.scale.set(1.15, 0.72, 0.6);
    const iris = kit.mesh(
      new THREE.SphereGeometry(0.34, 24, 16),
      kit.material("#16A34A"),
      [0, 0, 0.28],
      icons[3],
    );
    iris.scale.z = 0.5;
    kit.mesh(
      new THREE.SphereGeometry(0.17, 20, 14),
      kit.material("#111827"),
      [0, 0, 0.42],
      icons[3],
    ).scale.z = 0.4;
    // Sun
    kit.mesh(
      new THREE.SphereGeometry(0.5, 28, 20),
      new THREE.MeshBasicMaterial({ color: "#FBBF24" }),
      [0, 0, 0],
      icons[4],
    );
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      rod(
        kit,
        "#F59E0B",
        0.045,
        icons[4],
      )(
        [Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0],
        [Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0],
      );
    }
    // Bone
    rod(kit, "#F1F5F9", 0.12, icons[5])([-0.5, -0.4, 0], [0.5, 0.4, 0]);
    for (const s of [-1, 1])
      for (const d of [-0.12, 0.12])
        kit.mesh(
          new THREE.SphereGeometry(0.17, 18, 12),
          kit.material("#F1F5F9"),
          [s * 0.56 - d, s * 0.45 + d, 0],
          icons[5],
        );
    // Nucleus
    for (let i = 0; i < 14; i++) {
      const y = 1 - (2 * (i + 0.5)) / 14;
      const a = i * 2.4;
      const r = Math.sqrt(1 - y * y);
      kit.mesh(
        new THREE.SphereGeometry(0.19, 16, 12),
        kit.material(i % 2 ? INK.positive : "#94A3B8"),
        [Math.cos(a) * r * 0.34, y * 0.34, Math.sin(a) * r * 0.34],
        icons[6],
      );
    }
    const sizes = BANDS.map(() => 0);
    const go = vector(kit, INK.dark, 0.035);
    go([0.9, 1.6, 0], [1.6, 1.6, 0]);
    let phase = 0;
    let at = 0.4;
    const paint = new THREE.Color();
    return ({ dt, t, v }) => {
      at += (v.u - at) * Math.min(1, dt * 6);
      const i = band(at);
      phase += dt * 1.1;
      // The drawn wavelength runs from 4 units down to 0.16 units.
      const shown = 4 * Math.pow(0.04, at / 7.35);
      const tone =
        i === 3
          ? ["#DC2626", "#F97316", "#EAB308", "#22C55E", "#2563EB", "#7C3AED"][
              clamp(Math.floor(((at - EDGES[3]) / WIDTHS[3]) * 6), 0, 5)
            ]
          : BANDS[i].color;
      wave.material.color.lerp(paint.set(tone), Math.min(1, dt * 8));
      wave.draw(
        Array.from({ length: 301 }, (_, k): V3 => {
          const x = -3.7 + (k / 300) * 5.3;
          return [
            x,
            2.5 +
              Math.sin(((x - phase) / shown) * Math.PI * 2) *
                0.62 *
                Math.min(1, (k / 300) * 8, (1 - k / 300) * 8),
            0,
          ];
        }),
      );
      pointer.position.x = place(at);
      pointer.position.y = 1.02 + Math.sin(t * 4) * 0.04;
      icons.forEach((icon, k) => {
        sizes[k] += ((k === i ? 1 : 0) - sizes[k]) * Math.min(1, dt * 7);
        icon.visible = sizes[k] > 0.03;
        icon.scale.setScalar(Math.max(0.01, sizes[k]));
        icon.rotation.y = Math.sin(t * 0.7) * 0.35;
      });
      tag(BANDS[i].name);
    };
  },
};

export default function SpectrumRide() {
  return <Stage lab={lab} />;
}
