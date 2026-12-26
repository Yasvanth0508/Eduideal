"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  along,
  angle,
  beam,
  bend,
  crystal,
  dashes,
  deg,
  direction,
  rad,
  RAY,
  sparks,
  tag,
  type P,
} from "../../shared/optics";

const MEDIA = [
  { name: "Water", index: 1.33, tone: "#3E9BE8" },
  { name: "Glass", index: 1.52, tone: "#8CC8F8" },
  { name: "Diamond", index: 2.42, tone: "#C9D7FF" },
];
const medium = (value: number) => MEDIA[Math.min(2, Math.round(value))];
const critical = (index: number) => deg(Math.asin(1 / index));
const VIOLET = 1.533;
const RED = 1.515;
const SURFACE = 2.75;

const lab: Lab = {
  title: "Trapped Light",
  badge: "sin i_c = 1/μ",
  night: true,
  view: { position: [0.7, 3.5, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence",
      unit: "°",
      min: 0,
      max: 75,
      step: 1,
      initial: 30,
      modes: ["ray"],
    },
    {
      id: "m",
      label: "Denser medium",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
      modes: ["ray", "window"],
      display: (value) => `${medium(value).name}, μ = ${medium(value).index}`,
    },
    {
      id: "c",
      label: "Angle of incidence",
      unit: "°",
      min: 39,
      max: 43,
      step: 0.1,
      initial: 40,
      modes: ["colour"],
      display: (value) => num(value, 1),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "colour")
      return [
        ["Critical angle, violet", `${num(critical(VIOLET), 1)}°`],
        ["Critical angle, red", `${num(critical(RED), 1)}°`],
        ["Violet", v.c > critical(VIOLET) ? "totally reflected" : "comes out"],
        ["Red", v.c > critical(RED) ? "totally reflected" : "comes out"],
      ];
    const { index } = medium(v.m);
    const limit = critical(index);
    if (mode === "window")
      return [
        ["Critical angle", `${num(limit, 1)}°`],
        ["Light comes out", "only inside the bright circle"],
      ];
    return [
      ["Critical angle i_c", `${num(limit, 1)}°`],
      [
        "Angle of refraction r",
        v.i < limit
          ? `${num(deg(Math.asin(Math.sin(rad(v.i)) * index)), 0)}°`
          : "no refracted ray",
      ],
      ["Result", v.i < limit ? "light comes out" : "total internal reflection"],
    ];
  },
  modes: [
    {
      id: "ray",
      label: "Critical angle",
      steps: [
        {
          title: "Small angle",
          text: "A lamp under water sends a ray to the surface. The ray comes out and bends away from the normal. A little light is also reflected back.",
          equation: "i < i_c",
          set: { i: 25, m: 0 },
        },
        {
          title: "Critical angle",
          text: "Increase i. At 48.75° in water the refracted ray just touches the surface: r is 90°. This angle of incidence is the critical angle.",
          equation: "sin i_c = 1/μ",
          set: { i: 48.7, m: 0 },
        },
        {
          title: "Total internal reflection",
          text: "Beyond the critical angle no light can leave the water. The surface works like a perfect mirror.",
          equation: "i > i_c",
          set: { i: 60, m: 0 },
        },
        {
          title: "In diamond",
          text: "The larger the refractive index, the smaller the critical angle. In diamond it is only 24.4°, so light is trapped very easily.",
          equation: "i_c = sin⁻¹(1/2.42) = 24.4°",
          set: { i: 30, m: 2 },
        },
      ],
      legend: [
        [RAY.sun, "Ray from the lamp"],
        [RAY.orange, "Refracted ray"],
        [RAY.cyan, "Reflected ray"],
      ],
      takeaway:
        "TIR needs two things: light goes from a denser to a rarer medium, and i is greater than the critical angle.",
    },
    {
      id: "window",
      label: "Window of light",
      view: { position: [1.2, 4.7, 9.4], target: [0, 1.9, 0] },
      steps: [
        {
          title: "A bright circle",
          text: "The lamp shines in all directions. Only the light inside a cone with the critical angle can leave. It comes out through a bright circle in the surface.",
          equation: "Half angle of the cone = i_c",
          set: { m: 0 },
        },
        {
          title: "The view of a fish",
          text: "The same circle works in the other direction. A fish sees the whole world above the water squeezed into this round window. Outside the circle it sees the bottom, reflected.",
          set: { m: 0 },
          view: { position: [1.6, 7, 6.9], target: [0, 1.9, 0] },
        },
        {
          title: "A denser medium",
          text: "In a denser medium the critical angle is smaller, so the window becomes smaller too.",
          set: { m: 2 },
        },
      ],
      legend: [
        [RAY.sun, "Light that comes out"],
        [RAY.cyan, "Light that stays inside"],
      ],
      takeaway: "The radius of the bright circle is depth × tan i_c.",
    },
    {
      id: "colour",
      label: "Red and violet",
      steps: [
        {
          title: "Both come out",
          text: "Red and violet light meet the surface of a glass block at the same angle. At 40° both colours can still leave the glass.",
          set: { c: 40 },
        },
        {
          title: "Violet is trapped first",
          text: "At 41° violet light is already totally reflected, while red light still comes out. Violet has the larger refractive index, so its critical angle is smaller.",
          equation: "C_V < C_R",
          set: { c: 41 },
        },
        {
          title: "Both are trapped",
          text: "Beyond 41.3° red light is totally reflected too.",
          set: { c: 42.5 },
        },
      ],
      legend: [
        [RAY.red, "Red light"],
        [RAY.violet, "Violet light"],
      ],
      takeaway:
        "The critical angle is largest for red and smallest for violet light. It also grows when the medium becomes hot.",
    },
  ],
  build(kit, mode) {
    const wide = 6.4;
    const thick = mode === "window" ? 4.4 : 2.2;
    const body = crystal(
      kit,
      new THREE.BoxGeometry(wide, SURFACE - 0.1, thick),
      [0, (SURFACE + 0.1) / 2, 0],
      { color: MEDIA[mode === "colour" ? 1 : 0].tone, opacity: 0.26 },
    );
    const skin = kit.mesh(
      new THREE.PlaneGeometry(wide, thick),
      kit.material("#BFE4FF", { opacity: 0.32, side: THREE.DoubleSide }),
      [0, SURFACE, 0],
    );
    skin.rotation.x = -Math.PI / 2;
    const name = tag(kit, "Water");
    kit.label("Air", [-2.8, SURFACE + 0.6, 1.1]);

    if (mode === "window") {
      const lamp: P = [0, 1.35];
      const deep = SURFACE - lamp[1];
      kit.mesh(
        new THREE.SphereGeometry(0.13, 18, 14),
        new THREE.MeshBasicMaterial({ color: "#FFF3B8" }),
        [...lamp, 0],
      );
      kit.halo("#FFD75E", 1.5, [...lamp, 0]);
      kit.cylinder(0.05, 1.2, kit.metal("#64748B"), [0, 0.7, 0]);
      const disc = kit.mesh(
        new THREE.CircleGeometry(1, 48),
        new THREE.MeshBasicMaterial({
          color: "#FFE28A",
          transparent: true,
          opacity: 0.4,
          side: THREE.DoubleSide,
        }),
        [0, SURFACE + 0.01, 0],
      );
      disc.rotation.x = -Math.PI / 2;
      disc.userData.lift = 0.1;
      const edge = kit.mesh(
        new THREE.TorusGeometry(1, 0.016, 6, 72),
        new THREE.MeshBasicMaterial({ color: "#FFF0B0" }),
        [0, SURFACE + 0.02, 0],
      );
      edge.rotation.x = Math.PI / 2;
      const ringName = tag(kit, "Bright circle", RAY.sun);
      const rays = Array.from({ length: 20 }, (_, i) => {
        const outer = i >= 10;
        return {
          round: rad((i % 10) * 36 + (outer ? 18 : 0)),
          outer,
          line: beam(kit, outer ? RAY.cyan : RAY.sun, {
            parts: 2,
            radius: 0.015,
          }),
          run: sparks(kit, outer ? RAY.cyan : RAY.sun, 1, 0.24),
        };
      });
      return ({ t, v }) => {
        const { index, tone, name: called } = medium(v.m);
        const limit = critical(index);
        body.material.color.set(tone);
        name([2.5, 0.45, 1.1], true, called);
        const radius = deep * Math.tan(rad(limit));
        disc.scale.setScalar(radius);
        edge.scale.setScalar(radius);
        ringName([radius * 0.75, SURFACE + 0.95, 0]);
        rays.forEach(({ round, outer, line, run }, i) => {
          const a = outer
            ? Math.min(66, limit + 9)
            : limit * (i % 2 ? 0.86 : 0.48);
          const d: P = [Math.sin(rad(a)), Math.cos(rad(a))];
          const out = bend(d, [0, 1], index, 1);
          const hit = deep * Math.tan(rad(a));
          const reach = outer ? 1.3 : 1.35;
          const next: P = outer || !out ? [d[0], -d[1]] : out;
          const place = (r: number, y: number): V3 => [
            Math.cos(round) * r,
            y,
            Math.sin(round) * r,
          ];
          const path = [
            place(0, lamp[1]),
            place(hit, SURFACE),
            place(hit + next[0] * reach, SURFACE + next[1] * reach),
          ];
          // Rays that would leave the tank at the side are not drawn.
          const fits =
            Math.abs(Math.cos(round) * (hit + next[0])) < 3.2 &&
            (!outer || Math.abs(Math.sin(round) * hit) < 2.1);
          line(path, fits);
          run(path, t * 0.3 + i * 0.13, fits);
        });
      };
    }

    const normal = dashes(kit, RAY.normal);
    normal([0, SURFACE - 1.5], [0, SURFACE + 1.4]);
    kit.label("Normal", [0.05, SURFACE + 1.62, 0]);
    const point: P = [0, SURFACE];

    if (mode === "colour") {
      const lines = [RAY.red, RAY.violet].map((tone, k) => ({
        index: k ? VIOLET : RED,
        z: k ? -0.22 : 0.22,
        inward: beam(kit, tone, { parts: 1, radius: 0.026 }),
        outward: beam(kit, tone, { parts: 1, radius: 0.026 }),
        run: sparks(kit, tone, 3, 0.3),
        label: tag(kit, "", tone),
      }));
      name([2.5, 0.45, 1.1], true, "Glass");
      return ({ t, v }) => {
        lines.forEach(({ index, z, inward, outward, run, label }, k) => {
          const d = direction(90 - v.c);
          const from = along(point, d, -2.9);
          const next = bend(d, [0, 1], index, 1);
          const end = along(point, next ?? [d[0], -d[1]], 2.75);
          const deepen = ([x, y]: P): V3 => [
            x,
            y + (next && y > SURFACE - 0.01 ? 0.02 : 0),
            z,
          ];
          const path = [deepen(from), deepen(point), deepen(end)];
          inward([path[0], path[1]]);
          outward([path[1], path[2]]);
          run(path, t * 0.35);
          label(
            [
              end[0] * 0.92,
              end[1] + (next ? (k ? -0.32 : 0.36) : k ? -0.3 : -0.62),
              z,
            ],
            true,
            `${k ? "Violet" : "Red"}: ${next ? "comes out" : "trapped"}`,
          );
        });
      };
    }

    const torch = kit.group();
    const tube = kit.cylinder(
      0.15,
      0.6,
      kit.metal("#475569"),
      [-0.34, 0, 0],
      torch,
      0.11,
    );
    tube.rotation.z = Math.PI / 2;
    kit.halo(RAY.sun, 0.7, [0, 0, 0], torch);
    const inward = beam(kit, RAY.sun, { parts: 1, radius: 0.026 });
    const outward = beam(kit, RAY.orange, { parts: 1, radius: 0.024 });
    const back = beam(kit, RAY.cyan, { parts: 1, radius: 0.024 });
    const run = sparks(kit, RAY.sun, 4, 0.3);
    const arcs = [angle(kit, RAY.sun), angle(kit, RAY.orange)];
    const iName = tag(kit, "", RAY.sun);
    const rName = tag(kit, "", RAY.orange);
    const result = tag(kit, "");
    return ({ t, v }) => {
      const { index, tone, name: called } = medium(v.m);
      const limit = critical(index);
      body.material.color.set(tone);
      name([2.5, 0.45, 1.1], true, called);
      const d = direction(90 - v.i);
      const start = along(point, d, -2.35);
      torch.position.set(start[0], start[1], 0);
      torch.rotation.z = Math.atan2(d[1], d[0]);
      const passes = v.i < limit + 0.06;
      const r = passes
        ? deg(Math.asin(Math.min(1, Math.sin(rad(v.i)) * index)))
        : 90;
      const up = direction(90 - r);
      const end: P = [
        up[0] * 2.7,
        SURFACE + 0.02 + up[1] * (r > 80 ? 2.7 : 1.5),
      ];
      if (r <= 80) end[0] = up[0] * 1.5;
      const down = along(point, [d[0], -d[1]], 2.45);
      inward([start, point]);
      outward([point, end], passes);
      // A part of the light is always reflected. Beyond the limit it is all of it.
      const share = passes ? 0.1 + 0.4 * (v.i / limit) ** 6 : 1;
      back.tint(passes ? "#2C7C93" : RAY.cyan, 0.08 + 0.3 * share);
      back([point, down], v.i > 2);
      run([start, point, passes ? end : down], t * 0.35);
      arcs[0](point, 0.7, -90 - v.i, -90, v.i > 4);
      arcs[1](point, 0.6, 90 - r, 90, passes && r > 4);
      iName(
        along(point, direction(-90 - v.i / 2), 1.05),
        v.i > 4,
        `i = ${num(v.i, 0)}°`,
      );
      rName(
        along(point, direction(90 - r / 2), 1),
        passes && r > 4,
        `r = ${num(r, 0)}°`,
      );
      result(
        [2.3, SURFACE + 1.15],
        true,
        passes
          ? r > 85
            ? "Critical angle"
            : "Light comes out"
          : "Total internal reflection",
      );
    };
  },
};

export default function TrappedLight() {
  return <Stage lab={lab} />;
}
