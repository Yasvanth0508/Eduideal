"use client";

import React from "react";
import * as THREE from "three";
import {
  num,
  smooth,
  Stage,
  wrap,
  type Kit,
  type Lab,
  type V3,
} from "../../shared/lab";
import { add, fall, pool } from "../../shared/ripples";
import { string } from "../../shared/waves";

const LONG = 1.05;
const NEAR = 1.6;

/** Toy duck that floats on the water. */
function duck(kit: Kit, color: string) {
  const group = kit.group();
  const ball = (radius: number, tone: string, at: V3, lift: number) => {
    const part = kit.mesh(
      new THREE.SphereGeometry(radius, 20, 14),
      kit.material(tone, { clearcoat: 1 }),
      at,
      group,
    );
    part.userData.lift = lift;
    return part;
  };
  ball(0.17, color, [0, 0.08, 0], 0).scale.set(1.35, 0.8, 1);
  ball(0.115, color, [0.14, 0.25, 0], 0.1);
  ball(0.02, "#111827", [0.21, 0.29, 0.09], 0.25);
  const beak = kit.mesh(
    new THREE.ConeGeometry(0.045, 0.12, 12),
    kit.material("#F97316"),
    [0.29, 0.24, 0],
    group,
  );
  beak.rotation.z = -Math.PI / 2;
  beak.userData.lift = 0.12;
  const tail = kit.mesh(
    new THREE.ConeGeometry(0.07, 0.16, 12),
    kit.material(color),
    [-0.24, 0.17, 0],
    group,
  );
  tail.rotation.z = 0.9;
  return group;
}

const apart = (r: number) => Math.abs(r - NEAR) / LONG;
const lab: Lab = {
  title: "Ripples in a Quiet Pond",
  badge: "Same distance → same phase",
  night: "lagoon",
  view: { position: [0, 5.4, 7.4], target: [0, 0.35, 0.1] },
  controls: [
    {
      id: "r",
      label: "Distance of the red duck",
      min: 0.8,
      max: 3.1,
      step: 0.05,
      initial: 2.1,
      modes: ["phase"],
      display: (value) => `${num(value / LONG, 2)} λ`,
    },
  ],
  readouts: (v, mode) =>
    mode === "phase"
      ? [
          ["Path difference", `${num(apart(v.r), 2)} λ`],
          ["Phase difference", `${num(apart(v.r) * 360, 0)}°`],
        ]
      : [
          ["Distance from the drops", "the same for all ducks"],
          ["Phase difference", "0°"],
        ],
  modes: [
    {
      id: "ring",
      label: "One wavefront",
      steps: [
        {
          title: "A drop starts a wave",
          text: "Drops fall into the middle of a quiet pond. Each drop sends out a ring. The rings move away in all directions with the same speed.",
        },
        {
          title: "Four ducks on one ring",
          text: "The four ducks sit at the same distance from the middle. The wave reaches them at the same moment. Watch them: they go up together and down together.",
          equation: "Same distance → same phase",
        },
        {
          title: "This ring is a wavefront",
          text: "Join all points which move in step. This line is called a wavefront. For light it works in the same way, but in all directions of space.",
          equation: "Wavefront = points of equal phase",
          view: { position: [0, 7.6, 3.6], target: [0, 0.1, 0] },
        },
      ],
      legend: [
        ["#38BDF8", "Crest of the wave"],
        ["#C0222E", "One wavefront"],
        ["#FACC15", "Ducks which move in step"],
      ],
      takeaway: "A wavefront joins all points which vibrate in the same phase.",
    },
    {
      id: "phase",
      label: "Two rings",
      steps: [
        {
          title: "Half a wavelength apart",
          text: "The red duck is half a wavelength further out. When the yellow duck is up, the red duck is down. They are in opposite phase.",
          equation: "λ/2 → 180°",
          set: { r: NEAR + LONG / 2 },
        },
        {
          title: "One wavelength apart",
          text: "Now the red duck is one full wavelength further out. Both ducks are in step again, although they sit on different wavefronts.",
          equation: "λ → 360°, in step again",
          set: { r: NEAR + LONG },
        },
      ],
      legend: [
        ["#FACC15", "First duck"],
        ["#D9363E", "Second duck"],
      ],
      takeaway:
        "Two neighbouring wavefronts in the same phase are one wavelength apart.",
    },
  ],
  build(kit, mode) {
    const water = pool(kit, {
      width: 7,
      depth: 4.9,
      tone: "#38BDF8",
      deep: "#0B4F8A",
      rim: "#C9B48F",
      gain: 0.9,
      relief: 1.5,
      calm: 0.5,
    });
    water.solve("one", (x, z, wave) => {
      const r = Math.hypot(x, z);
      add(wave, r, 1 / LONG, fall(r));
    });
    // Pebbles round the pond.
    for (let i = 0; i < 46; i++) {
      const long = i < 30;
      const k = long ? i % 15 : (i - 30) % 8;
      const side = (long ? i < 15 : i < 38) ? 1 : -1;
      const stone = kit.mesh(
        new THREE.SphereGeometry(0.17 + 0.07 * ((i * 7) % 5) * 0.4, 14, 10),
        kit.material(["#CBD5E1", "#B8A98C", "#94A3B8", "#D6CDB8"][i % 4], {
          roughness: 0.9,
        }),
        long
          ? [-3.6 + k * 0.515, 0.08, side * 2.68]
          : [side * 3.74, 0.08, -2.2 + k * 0.62],
      );
      stone.userData.lift = -6;
    }
    const drop = kit.mesh(
      new THREE.SphereGeometry(0.075, 16, 12),
      kit.material("#7DD3FC", { clearcoat: 1 }),
    );
    const pipe = kit.cylinder(0.07, 0.4, kit.metal("#94A3B8"), [0, 2.55, 0]);
    pipe.userData.lift = 0.2;
    const bend = kit.cylinder(
      0.07,
      3.0,
      kit.metal("#94A3B8"),
      [-1.45, 2.72, 0],
    );
    bend.rotation.z = Math.PI / 2;
    kit.cylinder(0.07, 2.75, kit.metal("#94A3B8"), [-2.92, 1.37, 0]);
    const places = mode === "ring" ? [0.5, 2.2, 3.7, 5.6] : [0.35, 2.75];
    const ducks = places.map((_, i) =>
      duck(kit, mode === "phase" && i ? "#E5484D" : "#FACC15"),
    );
    const rings = (mode === "ring" ? ["#C0222E"] : ["#CA8A04", "#C0222E"]).map(
      (color) => string(kit, color, 0.03),
    );
    kit.label("Wavefront", [0, 0.25, NEAR + 0.32], {
      tone: "#C0222E",
      steps: mode === "ring" ? [2] : [],
    });
    return ({ t, v, step }) => {
      const turns = t * 0.55;
      const reach = turns * LONG;
      water.paint(turns, reach);
      // A drop meets the water whenever a new crest starts.
      const late = wrap(turns);
      drop.position.y = 2.35 - 2.25 * late ** 2;
      drop.visible = late < 0.985;
      const far = (i: number) => (mode === "phase" && i ? v.r : NEAR);
      ducks.forEach((toy, i) => {
        const a = places[i];
        const x = Math.cos(a) * far(i);
        const z = Math.sin(a) * far(i);
        toy.position.set(x, 0.08 + 0.2 * water.height(x, z, turns, reach), z);
        toy.rotation.y = -a;
      });
      rings.forEach((ring, i) =>
        ring.draw(
          Array.from({ length: 57 }, (_, k): V3 => {
            const a = (k / 56) * Math.PI * 2;
            const r = far(i);
            return [
              Math.cos(a) * r,
              0.1 + 0.2 * water.height(r, 0, turns, reach),
              Math.sin(a) * r,
            ];
          }),
          (mode === "phase" || step > 0) && smooth(reach, 0, 3) > 0,
        ),
      );
    };
  },
};

export default function StoneInAPond() {
  return <Stage lab={lab} />;
}
