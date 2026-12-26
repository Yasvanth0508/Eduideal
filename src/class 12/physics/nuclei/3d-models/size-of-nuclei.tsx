"use client";

import React from "react";
import * as THREE from "three";
import { num, plot, smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  depthLight,
  ELEMENTS,
  isotope,
  mix,
  NUC,
  pack,
  stableProtons,
  swarm,
} from "../../shared/nuclei";

const MOST = 238;
const radius = (a: number) => 1.2 * Math.cbrt(a);

const lab: Lab = {
  title: "The Growing Drop",
  badge: "R = R₀ A^(1/3)",
  night: true,
  view: { position: [0.6, 3.1, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "a",
      label: "Mass number A",
      min: 1,
      max: MOST,
      step: 1,
      initial: 27,
      modes: ["grow"],
    },
    {
      id: "m",
      label: "Join the 8 drops",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 0,
      modes: ["eight"],
      display: (value) =>
        value < 0.05 ? "8 small drops" : value > 0.95 ? "1 large drop" : "…",
    },
  ],
  readouts: (v, mode) =>
    mode === "grow"
      ? [
          ["Nucleus", `${isotope(Math.max(1, stableProtons(v.a)), v.a)}`],
          ["Cube root of A", num(Math.cbrt(v.a), 2)],
          ["Radius R", `${num(radius(v.a), 1)} fm`],
        ]
      : [
          ["Nucleons in a small drop", "27"],
          ["Nucleons in the large drop", "8 × 27 = 216"],
          ["Radius", "3.6 fm → 7.2 fm"],
        ],
  modes: [
    {
      id: "grow",
      label: "Add nucleons",
      steps: [
        {
          title: "Aluminium",
          text: "A nucleus is like a round drop of liquid. Aluminium has 27 nucleons, and the cube root of 27 is 3.",
          equation: "R = 1.2 fm × 3 = 3.6 fm",
          set: { a: 27 },
        },
        {
          title: "Copper",
          text: "More nucleons make the drop larger. But each layer needs more nucleons than the one below, so the radius grows more and more slowly.",
          equation: "R = 1.2 × 64^(1/3) = 4.8 fm",
          set: { a: 64 },
        },
        {
          title: "Uranium",
          text: "Uranium has nearly 9 times as many nucleons as aluminium. Its radius is only about 2 times larger.",
          equation: "R = 1.2 × 238^(1/3) = 7.4 fm",
          set: { a: 238 },
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
        [NUC.energy, "Radius"],
      ],
      takeaway:
        "The volume is proportional to A, the radius to the cube root of A.",
    },
    {
      id: "eight",
      label: "8 times the mass",
      steps: [
        {
          title: "Eight equal drops",
          text: "Here are eight nuclei with 27 nucleons each. Guess: how large will the drop be if they all join?",
          set: { m: 0 },
        },
        {
          title: "Only twice as wide",
          text: "The mass and the volume are 8 times larger, but the radius is only 2 times larger, because 2 × 2 × 2 = 8.",
          equation: "8^(1/3) = 2",
          set: { m: 1 },
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway: "8 times the nucleons give 2 times the radius.",
    },
  ],
  build(kit, mode) {
    if (mode === "eight") {
      const ball = 0.17;
      const small = pack(27);
      const large = pack(216);
      const kinds = mix(13, 27);
      const middle: V3 = [0, 2.15, 0];
      const balls = swarm(kit, 216, ball);
      const nuggets = Array.from({ length: 8 }, (_, d): V3 => [
        ((d % 4) - 1.5) * 1.75,
        d < 4 ? 1.02 : -1.02,
        0,
      ]);
      const taken = new Set<number>();
      // Every nucleon takes the nearest free place of the large drop.
      const pairs = Array.from({ length: 216 }, (_, i) => {
        const d = i % 8;
        const spot = small[26 - Math.floor(i / 8)];
        const from: V3 = [
          nuggets[d][0] + spot[0] * ball,
          nuggets[d][1] + spot[1] * ball,
          spot[2] * ball,
        ];
        let best = -1;
        let least = Infinity;
        large.forEach(([x, y, z], k) => {
          if (taken.has(k)) return;
          const far =
            (x * ball - from[0] * 0.45) ** 2 +
            (y * ball - from[1] * 0.45) ** 2 +
            (z * ball - from[2]) ** 2;
          if (far < least) [least, best] = [far, k];
        });
        taken.add(best);
        const proton = kinds[26 - Math.floor(i / 8)];
        balls.paint(i, proton ? NUC.proton : NUC.neutron);
        return { from, to: large[best].map((x) => x * ball) as V3 };
      });
      const rings = nuggets.map((at) => {
        const ring = kit.mesh(
          new THREE.TorusGeometry(0.66, 0.012, 5, 48),
          new THREE.MeshBasicMaterial({ color: NUC.energy }),
          [at[0], at[1] + middle[1], 0],
        );
        ring.userData.lift = 1;
        return ring;
      });
      const outer = kit.mesh(
        new THREE.TorusGeometry(1.24, 0.016, 5, 64),
        new THREE.MeshBasicMaterial({ color: NUC.energy }),
        middle,
      );
      outer.userData.lift = 2;
      const word = kit.label("", [0, 4.35, 0], { tone: NUC.energy });
      return ({ t, v }) => {
        const u = smooth(v.m);
        pairs.forEach(({ from, to }, i) => {
          const s = 0.012;
          balls.put(
            i,
            from[0] + (to[0] - from[0]) * u + Math.sin(t * 9 + i) * s,
            middle[1] +
              from[1] +
              (to[1] - from[1]) * u +
              Math.sin(t * 8 + i * 2) * s,
            from[2] + (to[2] - from[2]) * u,
          );
        });
        for (const ring of rings) ring.visible = v.m < 0.04;
        outer.visible = v.m > 0.96;
        word(
          v.m < 0.04
            ? "Radius of each drop: 3.6 fm"
            : v.m > 0.96
              ? "Radius of the large drop: 7.2 fm"
              : "joining …",
        );
      };
    }
    const ball = 0.172;
    const middle: V3 = [-1.9, 2.1, 0];
    const spots = pack(MOST);
    const kinds = mix(92, MOST);
    const balls = swarm(kit, MOST, ball);
    const glow = kit.halo("#FF9D7A", 3, middle);
    glow.userData.lift = -3;
    glow.material.opacity = 0.4;
    const ring = kit.mesh(
      new THREE.TorusGeometry(1, 0.012, 5, 72),
      new THREE.MeshBasicMaterial({ color: NUC.energy }),
      middle,
    );
    ring.userData.lift = 2;
    const name = kit.label("", [middle[0], 0.35, 0.8]);
    const graph = plot(
      kit,
      [1.05, 1.1, 0],
      2.7,
      2.1,
      ["Mass number A", "Radius R (fm)"],
      [0, 250],
      [0, 8],
    );
    graph.curve("#C0222E")((x) => radius(x));
    const dot = graph.dot("#2563EB");
    const size = Array.from({ length: MOST }, () => 0);
    let last = 0;
    return ({ t, dt, v }) => {
      const count = Math.round(v.a);
      const reach = Math.hypot(...spots[Math.max(0, count - 1)]);
      if (count !== last) {
        last = count;
        for (let i = 0; i < count; i++)
          balls.paint(
            i,
            kinds[i] || (count < 4 && i === 0) ? NUC.proton : NUC.neutron,
            count > 4 ? depthLight(spots[i], reach) : 1,
          );
      }
      const turn = t * 0.15;
      const [c, s] = [Math.cos(turn), Math.sin(turn)];
      spots.forEach(([x, y, z], i) => {
        size[i] +=
          ((i < count ? 1 : 0) - size[i]) * Math.min(1, (dt || 0.016) * 9);
        // New nucleons fall in from outside.
        const out = 1 + (1 - size[i]) * 1.5;
        const shiver = 0.012;
        balls.put(
          i,
          middle[0] +
            (x * c + z * s) * ball * out +
            Math.sin(t * 9 + i) * shiver,
          middle[1] + y * ball * out + Math.sin(t * 10 + i * 2) * shiver,
          middle[2] + (z * c - x * s) * ball * out,
          size[i],
        );
      });
      const r = (reach + 1) * ball;
      ring.scale.setScalar(r);
      glow.scale.setScalar(r * 4);
      const z = Math.max(1, Math.round(stableProtons(count)));
      name(`${ELEMENTS[z - 1]}: A = ${count}, R = ${num(radius(count), 1)} fm`);
      dot(v.a, radius(v.a));
    };
  },
};

export default function SizeOfNuclei() {
  return <Stage lab={lab} />;
}
