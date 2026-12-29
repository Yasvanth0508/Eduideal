"use client";

import React from "react";
import * as THREE from "three";
import { noise, num, Stage, wrap, type Lab } from "../../shared/lab";
import {
  bar,
  beam,
  crystal,
  dashes,
  deg,
  rad,
  RAY,
  span,
  tag,
  type P,
} from "../../shared/optics";
import { string } from "../../shared/waves";

const WIDE = 0.95;

/**
 * Place of one point of a wavefront. `q` is its place across the beam and
 * `path` the way it would have gone in air since it passed the first corner.
 */
function front(path: number, q: number, i: number, mu: number): P {
  const r = Math.asin(Math.sin(i) / mu);
  const d: P = [Math.sin(i), -Math.cos(i)];
  const hit = q / Math.cos(i);
  const reached = q * Math.tan(i);
  if (path < reached)
    return [q * Math.cos(i) + d[0] * path, q * Math.sin(i) + d[1] * path];
  const inside = (path - reached) / mu;
  return [hit + Math.sin(r) * inside, -Math.cos(r) * inside];
}

const lab: Lab = {
  title: "Why Light Bends",
  badge: "μ = c/v",
  night: true,
  view: { position: [0, 3.4, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence",
      unit: "°",
      min: 0,
      max: 60,
      step: 1,
      initial: 45,
    },
    {
      id: "m",
      label: "Refractive index of the medium",
      min: 1,
      max: 2.42,
      step: 0.01,
      initial: 1.5,
      display: (value) => num(value, 2),
    },
  ],
  readouts: (v) => [
    ["Speed in the medium", `${num(3 / v.m, 2)} × 10⁸ m/s`],
    ["Wavelength (600 nm in air)", `${num(600 / v.m, 0)} nm`],
    ["Frequency", "unchanged, 5 × 10¹⁴ Hz"],
    [
      "Angle of refraction r",
      `${num(deg(Math.asin(Math.sin(rad(v.i)) / v.m)), 1)}°`,
    ],
  ],
  modes: [
    {
      id: "waves",
      label: "Waves of light",
      steps: [
        {
          title: "Straight in",
          text: "The bright bars are the crests of a light wave. In the glass the wave is slower, so the crests come closer together. All parts slow down at the same moment and the direction does not change.",
          equation: "v = c/μ",
          set: { i: 0, m: 1.5 },
        },
        {
          title: "At an angle",
          text: "Now one end of each crest reaches the glass first and slows down. The other end is still fast in the air. So the crest swings round and the ray bends towards the normal.",
          equation: "∠i > ∠r",
          set: { i: 45, m: 1.5 },
        },
        {
          title: "Count the crests",
          text: "No crest is lost at the surface. As many crests enter the glass each second as arrive. The frequency stays the same, but the wavelength becomes shorter.",
          equation: "λ_m = λ/μ",
          set: { i: 45, m: 1.5 },
        },
        {
          title: "A denser medium",
          text: "Diamond has μ = 2.42. Light is much slower here, the crests crowd together and the ray bends more.",
          equation: "Greater μ → smaller v → more bending",
          set: { i: 45, m: 2.42 },
        },
      ],
      legend: [
        [RAY.cyan, "Crests of the light wave"],
        [RAY.sun, "Direction of the light"],
        [RAY.glass, "Denser medium"],
      ],
      takeaway:
        "Light bends because its speed changes. Speed and wavelength change together, the frequency never does.",
    },
    {
      id: "march",
      label: "Marching team",
      view: { position: [0, 7.6, 6.2], target: [0, 0.2, 0.1] },
      steps: [
        {
          title: "From road to sand",
          text: "A team marches in rows, arm in arm. The road is easy to walk on. In the sand everybody becomes slow.",
          set: { i: 0, m: 1.7 },
        },
        {
          title: "One side is late",
          text: "The team arrives at an angle. The player who enters the sand first becomes slow, while the others still march fast. The row turns by itself. Light bends for the same reason.",
          equation: "Change of speed → change of direction",
          set: { i: 45, m: 1.7 },
        },
      ],
      legend: [
        [RAY.red, "First to reach the sand"],
        [RAY.cyan, "Last to reach the sand"],
        ["#D9B26B", "Sand: slow"],
      ],
      takeaway:
        "No force pulls the team sideways. The turn comes only from the change of speed.",
    },
  ],
  build(kit, mode) {
    const march = mode === "march";
    const Y = 2.05;
    const lead = beam(kit, RAY.sun, { parts: 2, radius: 0.024 });

    if (march) {
      const floor = (color: string, z: number, lift: number) => {
        const slab = kit.box(
          [8, 0.06, 2.9],
          kit.material(color, { roughness: 0.9 }),
          [0, -0.02, z],
        );
        slab.userData.lift = lift;
      };
      floor("#3A4660", -1.45, -9);
      floor("#C29A56", 1.45, -9);
      for (let i = 0; i < 60; i++) {
        const grain = kit.ion("", i % 2 ? "#E2BF7C" : "#A98243", 0.035);
        grain.position.set(
          -3.8 + noise(i) * 7.6,
          0.02,
          0.15 + noise(i, 1) * 2.6,
        );
      }
      kit.label("Road: fast", [-3, 0.2, -2.3]);
      kit.label("Sand: slow", [-3, 0.2, 2.2], { tone: "#D9B26B" });
      const rows = Array.from({ length: 6 }, () => {
        const players = Array.from({ length: 6 }, (_, k) => {
          const group = kit.group();
          const tone = new THREE.Color(RAY.red)
            .lerp(new THREE.Color(RAY.cyan), k / 5)
            .getStyle();
          const body = kit.cylinder(
            0.09,
            0.34,
            kit.material(tone),
            [0, 0.2, 0],
            group,
            0.06,
          );
          body.userData.lift = 0.2;
          kit.mesh(
            new THREE.SphereGeometry(0.1, 16, 12),
            kit.material("#F5C9A0"),
            [0, 0.46, 0],
            group,
          ).userData.lift = 0.25;
          return group;
        });
        return { players, line: string(kit, "#F8FAFC", 0.018) };
      });
      return ({ t, v }) => {
        const angle = rad(Math.max(0.01, v.i));
        const gap = 1.15;
        rows.forEach(({ players, line }, n) => {
          const path = (wrap(t * 0.11 + n / 6) - 0.5) * gap * 6 + 0.5;
          const spots = players.map((player, k) => {
            const q = WIDE * ((k / 5) * 2 - 1);
            const [x, y] = front(path, q, angle, v.m);
            const seen = Math.abs(y) < 2.75;
            player.visible = seen;
            player.position.set(
              x,
              0.05 * Math.abs(Math.sin(t * 6 + k + n)),
              -y,
            );
            return { seen, p: [x, 0.3, -y] as [number, number, number] };
          });
          line.draw(
            spots.map(({ p }) => p),
            spots.every(({ seen }) => seen),
          );
        });
        const start = front(-3.2, 0, angle, v.m);
        const end = front(3.4 * v.m, 0, angle, v.m);
        const fit = Math.min(1, 2.7 / Math.abs(end[1]));
        lead(
          [
            [start[0] * 0.85, 0.05, -start[1] * 0.85],
            [0, 0.05, 0],
            [end[0] * fit, 0.05, -end[1] * fit],
          ],
          true,
        );
      };
    }

    const glass = crystal(
      kit,
      bar(
        [
          [-3.7, 0.1],
          [3.7, 0.1],
          [3.7, Y],
          [-3.7, Y],
        ],
        1.5,
      ),
    );
    kit.label("Air", [-3.1, Y + 1.75, 0]);
    const medium = tag(kit, "Glass");
    const normal = dashes(kit, RAY.normal);
    const crests = Array.from({ length: 17 }, () =>
      string(kit, RAY.cyan, 0.03),
    );
    for (const { material } of crests) material.color.set("#7FF0FF");
    const long = span(kit, RAY.sun);
    const short = span(kit, RAY.sun);
    const longName = tag(kit, "λ", RAY.sun, [2]);
    const shortName = tag(kit, "shorter λ", RAY.sun, [2]);
    return ({ t, v, step }) => {
      const angle = rad(Math.max(0.01, v.i));
      const gap = 0.5;
      const start = front(-2.45 / Math.cos(angle) + 0.35, 0, angle, v.m);
      const r = Math.asin(Math.sin(angle) / v.m);
      const end: P = [Math.tan(r) * 1.9, -1.9];
      const lift = (p: P): P => [p[0], p[1] + Y];
      lead([lift(start), lift([0, 0]), lift(end)]);
      normal([0, Y - 1.5], [0, Y + 1.9]);
      crests.forEach((crest, n) => {
        const path = (n - 6 + wrap(t * 0.8)) * gap;
        const points = Array.from({ length: 25 }, (_, k) =>
          lift(front(path, WIDE * (k / 12 - 1), angle, v.m)),
        );
        const seen = points.every(([, y]) => y > 0.12 && y < 4.35);
        crest.draw(
          points.map(([x, y]): [number, number, number] => [x, y, 0]),
          seen,
        );
      });
      medium(
        [-3.1, 0.4],
        true,
        v.m > 2.3
          ? "Diamond"
          : v.m < 1.02
            ? "Air"
            : v.m < 1.4
              ? "Water"
              : "Glass",
      );
      glass.material.opacity = 0.1 + 0.2 * (v.m - 1);
      const count = mode === "waves" && step === 2;
      const over = [-0.7, -0.7 - gap].map((at) =>
        lift(front(at, 1.2, angle, v.m)),
      );
      const under = [2.2, 2.2 + gap].map((at) =>
        lift(front(at, -1.2, angle, v.m)),
      );
      long([over[0][0], over[0][1]], over[1], count);
      short(under[0], under[1], count);
      longName([over[0][0] + 0.4, over[0][1] + 0.35]);
      shortName([under[1][0] - 0.75, under[1][1]]);
    };
  },
};

export default function WhyLightBends() {
  return <Stage lab={lab} />;
}
