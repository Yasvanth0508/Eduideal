"use client";

import React from "react";
import { num, smooth, Stage, type Lab } from "../../shared/lab";
import {
  along,
  angle,
  bar,
  beam,
  crystal,
  dashes,
  deg,
  direction,
  pointer,
  rad,
  RAY,
  span,
  sparks,
  tag,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 5 cm. */
const refracted = (i: number, mu: number) =>
  deg(Math.asin(Math.sin(rad(i)) / mu));
const shift = (i: number, t: number, mu: number) => {
  const r = refracted(i, mu);
  return (t * Math.sin(rad(i - r))) / Math.cos(rad(r));
};
const MID = 2.15;

const lab: Lab = {
  title: "Through a Glass Slab",
  badge: "d = t sin(i − r)/cos r",
  night: true,
  view: { position: [1.1, 2.9, 8.8], target: [0.1, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence",
      unit: "°",
      min: 0,
      max: 75,
      step: 1,
      initial: 50,
    },
    {
      id: "t",
      label: "Thickness of the slab",
      unit: "cm",
      min: 3,
      max: 10,
      step: 0.5,
      initial: 8,
      modes: ["slab"],
    },
    {
      id: "m",
      label: "Refractive index",
      min: 1,
      max: 2.4,
      step: 0.05,
      initial: 1.5,
      modes: ["slab"],
      display: (value) => num(value, 2),
    },
    {
      id: "b",
      label: "Index of layer b",
      min: 1,
      max: 2.4,
      step: 0.05,
      initial: 1.35,
      modes: ["layers"],
      display: (value) => num(value, 2),
    },
    {
      id: "c",
      label: "Index of layer c",
      min: 1,
      max: 2.4,
      step: 0.05,
      initial: 1.8,
      modes: ["layers"],
      display: (value) => num(value, 2),
    },
  ],
  readouts: (v, mode) =>
    mode === "slab"
      ? [
          ["Angle in the glass r", `${num(refracted(v.i, v.m), 1)}°`],
          ["Angle of emergence e", `${num(v.i, 0)}°`],
          ["Lateral shift d", `${num(shift(v.i, v.t, v.m), 2)} cm`],
        ]
      : [
          ["r₁ in layer b", `${num(refracted(v.i, v.b), 1)}°`],
          ["r₂ in layer c", `${num(refracted(v.i, v.c), 1)}°`],
          ["Angle of emergence e", `${num(v.i, 0)}°`],
          [
            "ᵃμᵇ × ᵇμᶜ",
            `${num(v.b, 2)} × ${num(v.c / v.b, 2)} = ${num(v.c, 2)}`,
          ],
        ],
  modes: [
    {
      id: "slab",
      label: "One slab",
      steps: [
        {
          title: "Bent at the first face",
          text: "The ray enters the glass and bends towards the normal.",
          equation: "sin i / sin r = μ_g / μ_a",
          set: { i: 50, t: 8, m: 1.5 },
        },
        {
          title: "Bent back at the second face",
          text: "At the lower face the ray bends away from the normal by the same amount. The two faces are parallel, so the ray leaves with the angle with which it came.",
          equation: "∠i = ∠e",
          set: { i: 50, t: 8, m: 1.5 },
        },
        {
          title: "Shifted sideways",
          text: "The dashed line shows the path without glass. The emergent ray is parallel to it, but moved to the side. This distance is the lateral shift.",
          equation: "d = t sin(i − r)/cos r",
          set: { i: 50, t: 8, m: 1.5 },
        },
        {
          title: "Make the shift larger",
          text: "A thicker slab, a larger angle or a larger refractive index gives a larger shift.",
          set: { i: 70, t: 10, m: 1.8 },
        },
        {
          title: "No shift",
          text: "Along the normal the ray is not bent at all, so there is no shift. This is why you see straight through a window.",
          equation: "i = 0  →  d = 0",
          set: { i: 0, t: 8, m: 1.5 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.orange, "Ray in the glass"],
        [RAY.sun, "Emergent ray and shift"],
      ],
      takeaway:
        "A slab with parallel faces does not turn the light. It only moves the ray to the side.",
    },
    {
      id: "layers",
      label: "Compound slab",
      steps: [
        {
          title: "Two layers",
          text: "The ray passes from air into layer b, then into the denser layer c and out again. At each boundary Snell's law holds, and the ray bends a little more towards the normal.",
          equation: "μ_a sin i = μ_b sin r₁ = μ_c sin r₂",
          set: { i: 55, b: 1.35, c: 1.8 },
        },
        {
          title: "Still parallel",
          text: "The last medium is air, like the first one. So the emergent ray is again parallel to the incident ray, for any number of layers.",
          equation: "ᵃμᵇ × ᵇμᶜ × ᶜμᵃ = 1",
          set: { i: 55, b: 1.35, c: 1.8 },
        },
        {
          title: "Change layer b",
          text: "Change the first layer. The angle in layer c does not change at all. Only the first and the last medium count.",
          equation: "ᵃμᵇ × ᵇμᶜ = ᵃμᶜ",
          set: { i: 55, b: 2.2, c: 1.8 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.orange, "Ray in the layers"],
        [RAY.sun, "Emergent ray"],
      ],
      takeaway:
        "In parallel layers the product μ sin(angle) is the same everywhere.",
    },
  ],
  build(kit, mode) {
    const layers = mode === "layers";
    const block = (height: number, y: number): P[] => [
      [-2.7, y],
      [2.7, y],
      [2.7, y + height],
      [-2.7, y + height],
    ];
    const upper = crystal(kit, bar(block(1, 0), 1.5));
    const lower = crystal(kit, bar(block(1, 0), 1.5), [0, 0, 0], {
      color: "#A99BFF",
    });
    lower.group.visible = layers;
    const torch = pointer(kit, RAY.red);
    const inward = beam(kit, RAY.red, { parts: 1 });
    const inside = beam(kit, RAY.orange, { parts: 2 });
    const outward = beam(kit, RAY.sun, { parts: 1 });
    const run = sparks(kit, "#FFD9A8", 4, 0.26);
    const straight = dashes(kit, RAY.normal);
    const normals = [0, 1, 2].map(() =>
      dashes(kit, "#7F90AE", { radius: 0.009 }),
    );
    const arcs = [RAY.red, RAY.orange, RAY.sun].map((tone) => angle(kit, tone));
    const names = [RAY.red, RAY.orange, RAY.sun, RAY.orange].map((tone) =>
      tag(kit, "", tone),
    );
    const width = span(kit, RAY.sun);
    const widthName = tag(kit, "d", RAY.sun);
    const topName = tag(kit, "Glass");
    const lowName = tag(kit, "Layer c");
    let clock = 0;
    let before = -1;
    let built = -1;
    return ({ t, dt, v, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      const thick = layers ? 1.7 : v.t / 5;
      const key = Math.round(thick * 100);
      if (key !== built) {
        built = key;
        const half = layers ? thick / 2 : thick;
        upper.reshape(bar(block(half, MID + thick / 2 - half), 1.5));
        if (layers) lower.reshape(bar(block(half, MID - thick / 2), 1.5));
      }
      upper.material.opacity = layers
        ? 0.1 + 0.16 * (v.b - 0.8)
        : 0.12 + 0.16 * (v.m - 1);
      lower.material.opacity = 0.1 + 0.16 * (v.c - 0.8);
      const top = MID + thick / 2;
      const first = layers ? v.b : v.m;
      const last = layers ? v.c : v.m;
      const r1 = refracted(v.i, first);
      const r2 = refracted(v.i, last);
      const way = direction(-90 + v.i);
      const a: P = [-0.55, top];
      const start = along(a, way, -Math.min(2, 1.45 / Math.cos(rad(v.i))));
      const middle: P = [a[0] + (thick / 2) * Math.tan(rad(r1)), MID];
      const b: P = [
        middle[0] + (thick / 2) * Math.tan(rad(r2)),
        MID - thick / 2,
      ];
      const out = Math.min(2.2, (b[1] - 0.05) / Math.cos(rad(v.i)));
      const end = along(b, way, out);
      torch.aim(start, way);
      const grow = !layers && step === 0 ? smooth(clock, 0, 1.2) : 1;
      inward([start, a]);
      inside([a, middle, b], true, grow);
      const leaves = layers || step > 0;
      outward([b, end], leaves);
      run([start, a, middle, b, end], t * 0.3, true, leaves ? 1 : 0.62);
      const compare = layers ? step === 1 : step >= 2;
      // The path without glass, down to the level of the end of the ray.
      const free = along(a, way, (top - end[1]) / Math.cos(rad(v.i)));
      straight(a, free, compare);
      const foot = along(b, way, 0.55 * out);
      const offset = shift(v.i, thick, last);
      const across = direction(v.i);
      const mark = along(foot, across, layers ? 0 : offset);
      width(foot, mark, compare && !layers && offset > 0.08);
      widthName(
        [mark[0] + 0.55, mark[1] + 0.12],
        compare && !layers,
        offset > 0.03 ? `d = ${num(offset * 5, 1)} cm` : "d = 0",
      );
      normals[0]([a[0], top - 0.7], [a[0], top + 1]);
      normals[1]([b[0], b[1] - 0.8], [b[0], b[1] + 0.55], leaves);
      normals[2]([middle[0], MID - 0.4], [middle[0], MID + 0.4], layers);
      const marked = v.i > 6;
      arcs[0](a, 0.62, 90, 90 + v.i, marked);
      arcs[1](a, 0.5, -90, -90 + r1, marked);
      arcs[2](b, 0.55, -90, -90 + v.i, marked && leaves);
      names[0](along(a, direction(90 + v.i / 2), 0.92), marked, "i");
      names[1](
        along(a, direction(-90 + r1 / 2), 0.8),
        marked,
        layers ? "r₁" : "r",
      );
      names[3]([middle[0] + 0.1, MID - 0.62], marked && layers, "r₂");
      names[2](
        along(b, direction(-90 + v.i / 2), 0.85),
        marked && leaves,
        "e = i",
      );
      topName(
        [-2.1, top - (layers ? 0.4 : 0.35), 0.75],
        true,
        layers ? "Layer b" : "Glass slab",
      );
      lowName([-2.1, MID - 0.42, 0.75], layers);
    };
  },
};

export default function GlassSlab() {
  return <Stage lab={lab} />;
}
