"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import { beam, RAY, span, tag } from "../../shared/optics";
import { string } from "../../shared/waves";

const Y = 2.1;
const lab: Lab = {
  title: "Sphere, Cylinder, Plane",
  badge: "Source → shape of the wavefront",
  night: "lagoon",
  view: { position: [2.4, 3.5, 8.6], target: [0, 2, 0] },
  controls: [
    {
      id: "far",
      label: "Distance of the lamp",
      min: 1,
      max: 40,
      step: 0.5,
      initial: 1,
      modes: ["plane"],
      display: (value) => `${num(value, 1)} m`,
    },
  ],
  readouts: (v, mode) =>
    mode === "plane"
      ? [
          [
            "Bulge of a 1 m wide piece",
            `${num(1000 * (v.far - Math.sqrt(v.far ** 2 - 0.25)), 1)} mm`,
          ],
          [
            "Shape",
            v.far > 25 ? "plane" : v.far > 6 ? "nearly plane" : "curved",
          ],
        ]
      : [
          ["Source", mode === "sphere" ? "point" : "line"],
          ["Wavefront", mode === "sphere" ? "spherical" : "cylindrical"],
        ],
  modes: [
    {
      id: "sphere",
      label: "Point source",
      steps: [
        {
          title: "Light goes in all directions",
          text: "A tiny lamp S sends light in every direction with the same speed. After a moment the light has reached all points at the same distance. These points form a sphere.",
          equation: "Point source → spherical wavefront",
        },
        {
          title: "One wavelength apart",
          text: "The next crest follows one wavelength λ behind. So we see spheres inside each other, like the skins of an onion.",
          equation: "Distance between crests = λ",
          view: { position: [0.6, 2.6, 7.4], target: [0, 2.05, 0] },
        },
        {
          title: "Rays cut the sphere at 90°",
          text: "The rays run straight out from S. Each ray is perpendicular to every wavefront.",
          equation: "Ray ⊥ wavefront",
        },
      ],
      legend: [
        [RAY.cyan, "Wavefronts"],
        [RAY.sun, "Rays of light"],
      ],
      takeaway: "A point source makes spherical wavefronts.",
    },
    {
      id: "cylinder",
      label: "Line source",
      steps: [
        {
          title: "A glowing line",
          text: "A tube light or a lit slit is a long line. All points at the same distance from this line lie on a cylinder.",
          equation: "Line source → cylindrical wavefront",
        },
        {
          title: "Rays leave sideways",
          text: "The rays start at the line and spread outward, perpendicular to the wavefront.",
          view: { position: [0.5, 6.2, 6.4], target: [0, 1.9, 0] },
        },
      ],
      legend: [
        [RAY.cyan, "Wavefronts"],
        [RAY.sun, "Rays of light"],
      ],
      takeaway: "A slit or a tube light makes cylindrical wavefronts.",
    },
    {
      id: "plane",
      label: "Far source",
      steps: [
        {
          title: "Near the lamp",
          text: "We look at a small piece of the wavefront. Close to the lamp this piece is clearly curved.",
          set: { far: 1 },
        },
        {
          title: "Walk away",
          text: "Move the lamp away. The spheres which arrive are larger now, so our small piece becomes flatter.",
          set: { far: 5 },
        },
        {
          title: "Very far away",
          text: "From a great distance the piece looks flat. It is a plane wavefront and its rays are parallel. The light of a star arrives like this.",
          equation: "Source far away → plane wavefront",
          set: { far: 40 },
        },
      ],
      legend: [
        [RAY.cyan, "Small pieces of the wavefront"],
        [RAY.sun, "Rays of light"],
      ],
      takeaway:
        "A small piece of a very large sphere is flat, just as the ground looks flat on the round Earth.",
    },
  ],
  build(kit, mode) {
    if (mode === "plane") {
      const wide = 1.25;
      const sheets = Array.from({ length: 5 }, () =>
        Array.from({ length: 8 }, () => string(kit, RAY.cyan, 0.022)),
      );
      const rays = Array.from({ length: 5 }, () =>
        beam(kit, RAY.sun, { parts: 1, radius: 0.016 }),
      );
      const lamp = kit.group([-3, Y, 0]);
      kit.halo(RAY.sun, 1.5, [0, 0, 0], lamp);
      kit.mesh(
        new THREE.SphereGeometry(0.13, 18, 12),
        new THREE.MeshBasicMaterial({ color: "#FFF3C4" }),
        [0, 0, 0],
        lamp,
      );
      const where = tag(kit, "Lamp", RAY.sun);
      return ({ t, v }) => {
        // One metre is as long as the first distance on the bench.
        const middle = 0.4;
        const source = middle - 2.4 * v.far;
        const reach = (x: number) => x - source;
        const point = (x: number, h: number, z: number): V3 => {
          const r = reach(x);
          return [
            source + Math.sqrt(Math.max(0.01, r * r - h * h - z * z)),
            Y + h,
            z,
          ];
        };
        sheets.forEach((lines, n) => {
          const x = -1.5 + ((n + wrap(t * 0.35)) / 5) * 5;
          lines.forEach(({ draw, material }, k) => {
            material.color.set(k === 0 || k === 4 ? "#A5F3FC" : RAY.cyan);
            const fixed = wide * (((k % 4) * 2) / 3 - 1);
            const size = clamp(reach(x) / 2.7, 0.3, 1);
            draw(
              Array.from({ length: 15 }, (_, i) => {
                const free = size * wide * ((2 * i) / 14 - 1);
                return k < 4
                  ? point(x, size * fixed, free)
                  : point(x, free, size * fixed);
              }),
            );
          });
        });
        rays.forEach((ray, i) => {
          const h = i ? (i % 2 ? 1 : -1) * (i < 3 ? 1.1 : 0.55) : 0;
          const slope = h / reach(3.4);
          const from = Math.max(source, -3.9);
          ray([
            [from, Y + slope * (from - source), 0],
            [3.6, Y + slope * (3.6 - source), 0],
          ]);
        });
        lamp.visible = source > -4.2;
        lamp.position.x = source;
        where(
          [Math.max(-3.3, source), Y - 0.55, 0],
          true,
          source > -4.2 ? "Lamp" : `← Lamp, ${num(v.far, 0)} m away`,
        );
      };
    }

    const round = mode === "sphere";
    const core = new THREE.MeshBasicMaterial({ color: "#FFF6D5" });
    if (round) {
      kit.mesh(new THREE.SphereGeometry(0.1, 18, 12), core, [0, Y, 0]);
      kit.halo(RAY.sun, 1.3, [0, Y, 0]);
      kit.label("S", [0, Y - 0.35, 0.1], { tone: RAY.sun });
    } else {
      kit.cylinder(0.06, 3, core, [0, Y, 0]);
      for (let i = 0; i < 7; i++)
        kit.halo(RAY.sun, 0.75, [0, Y - 1.35 + i * 0.45, 0]);
      for (const y of [-1.6, 1.6])
        kit.cylinder(0.11, 0.2, kit.metal("#94A3B8"), [0, Y + y, 0]);
      kit.label("Line source", [0, Y + 1.95, 0], { tone: RAY.sun });
    }
    const shells = Array.from({ length: 4 }, () => {
      const skin = kit.material(RAY.cyan, { opacity: 0.2 });
      const body = round
        ? kit.mesh(new THREE.SphereGeometry(1, 32, 22), skin, [0, Y, 0])
        : kit.mesh(new THREE.CylinderGeometry(1, 1, 2.6, 36, 1, true), skin, [
            0,
            Y,
            0,
          ]);
      body.renderOrder = 3;
      const hoops = [0, 1].map(() => string(kit, "#A5F3FC", 0.018));
      return { skin, body, hoops };
    });
    const ways: V3[] = round
      ? [
          [1, 0, 0],
          [-1, 0, 0],
          [0, 1, 0],
          [0, -1, 0],
          [0.7, 0.7, 0],
          [-0.7, 0.7, 0],
          [0.7, -0.7, 0],
          [-0.7, -0.7, 0],
          [0, 0, 1],
          [0.6, 0.35, 0.7],
          [-0.6, 0.35, 0.7],
        ]
      : Array.from({ length: 12 }, (_, i): V3 => {
          const a = (i / 12) * Math.PI * 2 + 0.2;
          return [Math.cos(a), i % 2 ? 0.8 : -0.8, Math.sin(a)];
        });
    const rays = ways.map(() =>
      beam(kit, RAY.sun, { parts: 1, radius: 0.017 }),
    );
    const gap = span(kit, RAY.white);
    const name = tag(kit, "λ", RAY.white, [1]);
    return ({ t, step }) => {
      shells.forEach(({ skin, body, hoops }, n) => {
        const u = ((n + wrap(t * 0.28)) / 4) * 1.0;
        const r = 0.12 + u * 1.85;
        body.scale.set(r, round ? r : 1, r);
        const fade = clamp((1 - u) * 5) * clamp(u * 8);
        skin.opacity = 0.24 * fade;
        hoops.forEach(({ draw }, k) =>
          draw(
            Array.from({ length: 45 }, (_, i): V3 => {
              const a = (i / 44) * Math.PI * 2;
              if (!round)
                return [Math.cos(a) * r, Y + (k ? 1.3 : -1.3), Math.sin(a) * r];
              return k
                ? [Math.cos(a) * r, Y, Math.sin(a) * r]
                : [Math.cos(a) * r, Y + Math.sin(a) * r, 0];
            }),
            fade > 0.25,
          ),
        );
      });
      rays.forEach((ray, i) => {
        const [x, y, z] = ways[i];
        const far = round ? 2.15 : 2.3;
        ray(
          round
            ? [
                [x * 0.14, Y + y * 0.14, z * 0.14],
                [x * far, Y + y * far, z * far],
              ]
            : [
                [x * 0.1, Y + y, z * 0.1],
                [x * far, Y + y, z * far],
              ],
          !(round && step === 1),
        );
      });
      const near = 0.12 + ((1 + wrap(t * 0.28)) / 4) * 1.85;
      const show = round && step === 1;
      gap([near, Y, 0.05], [near + 1.85 / 4, Y, 0.05], show);
      name([near + 0.23, Y + 0.28, 0.05], show);
    };
  },
};

export default function ThreeWavefronts() {
  return <Stage lab={lab} />;
}
