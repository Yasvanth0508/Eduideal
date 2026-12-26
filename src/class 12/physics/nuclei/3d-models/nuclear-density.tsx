"use client";

import React from "react";
import * as THREE from "three";
import { noise, num, smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  balance,
  depthLight,
  isotope,
  mix,
  NUC,
  pack,
  stableProtons,
  swarm,
} from "../../shared/nuclei";
import { crystal } from "../../shared/optics";

/** The Great Pyramid has a mass of about 6 million tonnes. */
const PYRAMID = 6e9;
const DENSITY = 2.3e17;
const mass = (mm: number) => DENSITY * (mm * 1e-3) ** 3;
const tonnes = (kg: number) =>
  kg >= 1e9
    ? `${num(kg / 1e9, 1)} million tonnes`
    : `${Math.round(kg / 1e3).toLocaleString("en")} tonnes`;

const lab: Lab = {
  title: "The Densest Matter on Earth",
  badge: "ρ = 2.3 × 10¹⁷ kg/m³",
  night: true,
  view: { position: [0.6, 3.2, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "a",
      label: "Mass number of the left nucleus",
      min: 27,
      max: 238,
      step: 1,
      initial: 56,
      modes: ["sample"],
    },
    {
      id: "s",
      label: "Edge of the cube",
      unit: "mm",
      min: 1,
      max: 10,
      step: 0.5,
      initial: 10,
      modes: ["cube"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "cube")
      return [
        ["Mass of the cube", tonnes(mass(v.s))],
        ["Great Pyramids of the same mass", num(mass(v.s) / PYRAMID, 1)],
        ["The same cube of water", `${num(v.s ** 3 / 1000, 2)} g`],
      ];
    if (mode === "star")
      return [
        ["Width of a neutron star", "about 20 km"],
        ["Its mass", "more than our sun"],
      ];
    return [
      ["Volume of the left nucleus", `${num(7.24 * v.a, 0)} fm³`],
      ["Nucleons in 1 fm³, left", "0.14"],
      ["Nucleons in 1 fm³, right", "0.14"],
    ];
  },
  modes: [
    {
      id: "sample",
      label: "Compare two nuclei",
      steps: [
        {
          title: "Take equal samples",
          text: "The iron nucleus is small, the gold nucleus is large. But the same small box holds about the same number of nucleons in both.",
          set: { a: 56 },
        },
        {
          title: "A cancels",
          text: "More nucleons mean more mass, but also more volume. So the mass number A disappears from the formula.",
          equation: "ρ = 3m / (4πR₀³)",
          set: { a: 150 },
        },
      ],
      legend: [
        [NUC.energy, "Nucleons in the sample box"],
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway: "The density is the same for all nuclei.",
    },
    {
      id: "cube",
      label: "One small cube",
      steps: [
        {
          title: "1 cm³ of nuclear matter",
          text: "Fill a cube of 1 cm with nothing but nuclei. It has a mass of 230 million tonnes, as much as 38 Great Pyramids!",
          equation: "m = ρV = 2.3 × 10¹⁷ × 10⁻⁶ kg",
          set: { s: 10 },
        },
        {
          title: "A grain of 3 mm",
          text: "Even a cube of 3 mm is as heavy as one Great Pyramid.",
          set: { s: 3 },
        },
      ],
      legend: [
        ["#FF8A5C", "Nuclear matter"],
        ["#E3C07A", "Great Pyramids"],
      ],
      takeaway: "Ordinary matter is light because its atoms are almost empty.",
    },
    {
      id: "star",
      label: "Neutron star",
      steps: [
        {
          title: "A nucleus as large as a city",
          text: "When a large star dies, its core can fall together until all nuclei touch. The result is a neutron star: heavier than the sun, but only about 20 km wide.",
          equation: "Density like a nucleus",
        },
      ],
      legend: [
        ["#9CC8FF", "Neutron star"],
        ["#FFD98A", "City at night, 20 km wide"],
      ],
      takeaway: "A neutron star resembles one giant nucleus.",
    },
  ],
  build(kit, mode) {
    if (mode === "star") {
      const O: V3 = [0, 2.95, -0.3];
      const star = kit.mesh(
        new THREE.SphereGeometry(1.2, 40, 28),
        kit.material("#BFDDFF", { roughness: 0.3, clearcoat: 1 }),
        O,
      );
      const glow = kit.halo("#7FB4FF", 6.4, O);
      glow.userData.lift = -3;
      const rays = [-1, 1].map((side) => {
        const cone = kit.mesh(
          new THREE.ConeGeometry(0.42, 2.4, 20, 1, true),
          kit.material("#A9D0FF", { opacity: 0.3 }),
        );
        cone.userData.lift = side;
        return { cone, side };
      });
      const lights = ["#FFD98A", "#FFC163", "#9FB8E8"].map((color) =>
        kit.material(color),
      );
      const dark = kit.material("#31456E");
      for (let i = 0; i < 70; i++) {
        const r = Math.sqrt(noise(i, 2)) * 2.9;
        const a = i * 2.4;
        const high = 0.08 + 0.42 * noise(i, 7) * (1 - r / 3.6);
        const [x, z] = [Math.cos(a) * r, Math.sin(a) * r * 0.8];
        kit.box([0.17, high, 0.17], i % 3 ? dark : lights[i % 9 ? 0 : 2], [
          x,
          0.05 + high / 2,
          z,
        ]);
        if (i % 4 === 0)
          kit.box([0.1, 0.03, 0.02], lights[1], [
            x,
            0.05 + high * 0.7,
            z + 0.09,
          ]);
      }
      kit.label("Neutron star", [2, 3.9, 0], { tone: "#9CC8FF" });
      kit.label("20 km", [0, 0.1, 2.75], { tone: "#FFD98A" });
      const dust = swarm(kit, 26, 0.035);
      for (let i = 0; i < 26; i++) dust.paint(i, "#CFE4FF");
      const way = new THREE.Vector3();
      const up = new THREE.Vector3(0, 1, 0);
      return ({ t }) => {
        glow.scale.setScalar(6.2 + 0.4 * Math.sin(t * 6));
        star.rotation.y = t * 2;
        for (const { cone, side } of rays) {
          way
            .set(
              Math.sin(0.5) * Math.cos(t * 1.8),
              Math.cos(0.5),
              Math.sin(0.5) * Math.sin(t * 1.8),
            )
            .multiplyScalar(-side);
          cone.quaternion.setFromUnitVectors(up, way);
          cone.position.set(
            O[0] - way.x * 2.3,
            O[1] - way.y * 2.3,
            O[2] - way.z * 2.3,
          );
        }
        for (let i = 0; i < 26; i++) {
          const a = i * 2.4 + t * (0.4 + noise(i, 4) * 0.5);
          const r = 1.7 + noise(i, 9) * 1.4;
          dust.put(
            i,
            O[0] + Math.cos(a) * r,
            O[1] + Math.sin(a) * r * 0.22,
            O[2] + Math.sin(a) * r,
          );
        }
      };
    }
    if (mode === "cube") {
      const scale = balance(kit, [0, 0, 0], 2.2, 3.35);
      const cube = kit.group([0, 0, 0], scale.left);
      const hot = kit.material("#FF8A5C", { roughness: 0.3, clearcoat: 1 });
      const box = kit.box([0.62, 0.62, 0.62], hot, [0, 0.31, 0], cube);
      box.userData.lift = 0.5;
      cube.position.y = -1.22;
      const heat = kit.halo("#FF7A3D", 2.2, [0, 0.3, 0], cube);
      heat.userData.lift = -1;
      kit.label("Nuclear matter", [0, -1.62, 0.5], {
        parent: scale.left,
        tone: "#FF8A5C",
      });
      const sand = kit.material("#E3C07A");
      const shape = new THREE.ConeGeometry(0.25, 0.3, 4);
      shape.rotateY(Math.PI / 4);
      const pyramids = Array.from({ length: 38 }, (_, i) => {
        // Layers of a square pile, 16 + 9 + 9 + 4.
        const sizes = [4, 4, 2, 2];
        let k = i;
        let layer = 0;
        while (k >= sizes[layer] ** 2) k -= sizes[layer++] ** 2;
        const n = sizes[layer];
        return kit.mesh(
          shape,
          sand,
          [
            ((k % n) - (n - 1) / 2) * 0.36,
            -1.04 + layer * 0.29,
            (Math.floor(k / n) - (n - 1) / 2) * 0.36,
          ],
          scale.right,
        );
      });
      const name = kit.label("", [0, -1.62, 0.5], {
        parent: scale.right,
        tone: "#E3C07A",
      });
      const word = kit.label("", [0, 4.2, 0]);
      return ({ t, dt, v }) => {
        const count = mass(v.s) / PYRAMID;
        cube.scale.setScalar(Math.max(0.12, v.s / 10));
        heat.material.opacity = 0.75 + 0.2 * Math.sin(t * 4);
        pyramids.forEach((one, i) => {
          const share = Math.min(1, Math.max(0, count - i));
          one.visible = share > 0.04;
          one.scale.setScalar(Math.max(0.01, Math.cbrt(share)));
        });
        name(`${num(count, 1)} × Great Pyramid`);
        word(`Cube of ${num(v.s, 1)} mm: ${tonnes(mass(v.s))}`);
        scale.set(Math.sin(t * 0.8) * 0.06, dt || 0.016);
      };
    }
    const ball = 0.165;
    const box = 0.72;
    const spots = pack(238);
    const drops = [-2, 2].map((x) => ({
      x,
      balls: swarm(kit, 238, ball),
      size: Array.from({ length: 238 }, () => 0),
    }));
    for (const { x } of drops)
      crystal(kit, new THREE.BoxGeometry(box, box, box), [x, 2.2, 1.35], {
        color: NUC.energy,
        edge: "#FFE9A8",
        opacity: 0.1,
        lift: 2.5,
      });
    const names = drops.map(({ x }) => kit.label("", [x, 0.42, 0.8]));
    const words = drops.map(({ x }) =>
      kit.label("", [x, 4.15, 0], { tone: NUC.energy }),
    );
    kit.label("same volume", [0, 2.2, 1.35], { tone: NUC.energy });
    const kinds = mix(95, 238);
    let known = 0;
    return ({ t, dt, v }) => {
      const counts = [Math.round(v.a), 197];
      const fresh = counts[0] !== known;
      known = counts[0];
      drops.forEach(({ x, balls, size }, d) => {
        const count = counts[d];
        const reach = Math.hypot(...spots[count - 1]);
        // The box is moved to the front skin of each drop, one layer deep.
        let inside = 0;
        spots.forEach(([a, b, c], i) => {
          size[i] +=
            ((i < count ? 1 : 0) - size[i]) * Math.min(1, (dt || 0.016) * 8);
          const sample =
            i < count &&
            Math.abs(a * ball) < box / 2 &&
            Math.abs(b * ball) < box / 2 &&
            Math.abs(c * ball) < box / 2;
          if (sample) inside++;
          if (fresh)
            balls.paint(
              i,
              sample ? NUC.energy : kinds[i] ? NUC.proton : NUC.neutron,
              sample ? 1 : depthLight(spots[i], reach) * 0.9,
            );
          // Every few seconds the sample comes out to the front.
          const pull = sample
            ? smooth(Math.sin(t * 0.7) * 2.2 + 0.6) * 1.35
            : 0;
          balls.put(
            i,
            x + a * ball,
            2.2 + b * ball + Math.sin(t * 9 + i) * 0.01,
            c * ball + pull,
            size[i],
          );
        });
        const z = Math.round(stableProtons(count));
        names[d](isotope(z, count));
        words[d](`${inside} nucleons in the box`);
      });
    };
  },
};

export default function NuclearDensity() {
  return <Stage lab={lab} />;
}
