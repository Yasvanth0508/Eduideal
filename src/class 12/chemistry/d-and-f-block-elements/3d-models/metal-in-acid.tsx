"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { noise, smooth, wrap } from "../../electrochemistry/3d-models/kit";
import { waterShell } from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  HUE,
  METAL,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const SPARK = "#FACC15";
const PINK = "#E2557A";

export const lab = processLab({
  title: "Copper, Zinc and Their Ions",
  badge: "5.3, 5.4, 5.8 · E° IN ACTION",
  view: { position: [0.1, 3.2, 8.9], target: [0, 2.05, 0] },
  modes: [
    reaction({
      id: "acid",
      label: "Metals in acid",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.7, 9], target: [0, 1.75, 0] },
      steps: [
        {
          f: 0,
          title: "Dip both metals in dilute acid",
          text: "Zinc is on the left, copper on the right. Both beakers hold the same dilute sulphuric acid.",
        },
        {
          f: 1,
          title: "Only zinc fizzes",
          text: "Zinc has a negative E°, so it gives electrons to H⁺ and hydrogen gas escapes. The zinc slowly dissolves. Copper does nothing.",
          equation: "Zn + H₂SO₄ → ZnSO₄ + H₂↑",
        },
      ],
      legend: [
        [METAL.Zn, "Zinc, E° = −0.76 V"],
        [METAL.Cu, "Copper, E° = +0.34 V"],
        ["#FFFFFF", "Hydrogen bubbles"],
      ],
      takeaway:
        "Every 3d metal from Ti to Zn has a negative E° except copper, so only copper cannot displace hydrogen.",
      extra(kit) {
        const strips = [
          { x: -1.95, color: METAL.Zn, name: "Zinc: reacts" },
          { x: 1.95, color: METAL.Cu, name: "Copper: no reaction" },
        ].map(({ x, color, name }, i) => {
          kit.beaker([x, 0, 0], 1.3, 2.5, "#7CC4F5", 1.75);
          const strip = kit.box([0.62, 2.9, 0.16], kit.metal(color), [
            x,
            1.75,
            0,
          ]);
          kit.label(name, [x, 0.12, 1.75], { tone: i ? METAL.Cu : NEW });
          return strip;
        });
        const fizz = kit.bubbles(52, "#ffffff", 0.13);
        return ({ t }, u) => {
          const eaten = smooth(t, 2, 26) * smooth(u, 0.4, 1);
          strips[0].scale.x = 1 - 0.35 * eaten;
          fizz(t, [-1.95, 0.35, 0.18], 1.45, [0.9, 1, 0.5], u > 0.35, 0.5);
        };
      },
    }),
    reaction({
      id: "surface",
      label: "At the metal surface",
      final: 2,
      atoms: {
        Z: a("Zn", [at(-2.35, -1.2), at(-2.35, -1.0), at(-1.25, 0.55)], {
          color: METAL.Zn,
          r: 0.42,
        }),
        Ha: a("H", [at(-3.3, 1.2), at(-2.75, 0.05), at(-3, 1.15)], {
          r: 0.24,
          color: PINK,
          charge: "++ ",
        }),
        Hb: a("H", [at(-1.6, 1.5), at(-1.95, 0.05), at(-2.45, 1.15)], {
          r: 0.24,
          color: PINK,
          charge: "++ ",
        }),
        Hc: a("H", [at(1.1, 1.2), at(1.3, 0.05), at(1, 1.25)], {
          r: 0.24,
          color: PINK,
          charge: "+++",
        }),
        Hd: a("H", [at(2.9, 1.4), at(2.6, 0.05), at(2.95, 1.3)], {
          r: 0.24,
          color: PINK,
          charge: "+++",
        }),
      },
      links: [["Ha", "Hb", "001", NEW]],
      steps: [
        {
          f: 0,
          title: "H⁺ ions reach the metal",
          text: "Pink H⁺ ions from the acid move towards both metal surfaces. Each needs one electron.",
        },
        {
          f: 1,
          title: "Zinc hands over two electrons",
          text: "Zinc holds its outer electrons loosely and passes them on. Copper keeps its electrons.",
          equation: "Zn → Zn²⁺ + 2e⁻",
        },
        {
          f: 2,
          title: "Hydrogen gas and a zinc ion",
          text: "The two H atoms join as H₂ and bubble away. Zn²⁺ goes into the solution. At copper, H⁺ simply bounces off.",
          equation: "2H⁺ + 2e⁻ → H₂",
        },
      ],
      legend: [
        [METAL.Zn, "Zinc"],
        [METAL.Cu, "Copper"],
        [PINK, "Hydrogen"],
        [SPARK, "Electron"],
      ],
      takeaway:
        "A metal can displace hydrogen only if it loses electrons more easily than hydrogen does.",
      labels: [
        ["H₂", at(-2.72, 1.68), [2], NEW],
        ["Zn²⁺", ["Z", 0.65, 0.35], [2], METAL.Zn],
        ["Bounces off", at(2, 0.7), [2], "#C0222E"],
      ],
      extra(kit, scene, balls) {
        for (const [x, color] of [
          [-2.35, METAL.Zn],
          [1.75, METAL.Cu],
        ] as const)
          for (let i = 0; i < 8; i++) {
            if (x < 0 && i === 1) continue;
            kit
              .ion("", color, 0.42, scene)
              .position.set(
                x + ((i % 4) - 1) * 0.76 - 0.38 * (i > 3 ? 1 : 0),
                i > 3 ? 0.42 : 1.0,
                i > 3 ? 0.35 : 0,
              );
          }
        kit.label("Zinc", [-2.35, 0.1, 1.1], { tone: METAL.Zn });
        kit.label("Copper", [1.75, 0.1, 1.1], { tone: METAL.Cu });
        const hop = [0, 1].map(() =>
          kit.ion("−", SPARK, 0.14, scene, "#713f12"),
        );
        return (_, u) =>
          hop.forEach((ball, i) => {
            const go = smooth(u, 0.7, 1.4);
            ball.visible = u < 1.45;
            const to = (i ? balls.Hb : balls.Ha).position;
            const from = balls.Z.position;
            ball.position.lerpVectors(from, to, 0.25 + go * 0.65);
            ball.position.x += (i ? 0.2 : -0.2) * (1 - go);
            ball.position.z += 0.45;
          });
      },
    }),
    reaction({
      id: "iodide",
      label: "Cu²⁺ and iodide",
      final: 2,
      atoms: {
        Ca: a("Cu", [at(-1.5, 0.95), at(-1.35, 0.55), at(-1.9, 0.72)], {
          color: "#1D74D8",
          r: 0.38,
        }),
        Cb: a("Cu", [at(-1.5, -0.95), at(-1.35, -0.55), at(-1.9, -0.72)], {
          color: "#1D74D8",
          r: 0.38,
        }),
        I1: a("I", [at(-3.1, 0), at(-2.9, 0), at(-2.85, 0)], {
          color: HUE.I,
          r: 0.48,
          charge: "---",
        }),
        I2: a("I", [at(0.1, 0), at(-0.5, 0), at(-0.95, 0)], {
          color: HUE.I,
          r: 0.48,
          charge: "---",
        }),
        I3: a("I", [at(1.6, 1.1), at(0.7, 0.95), at(1.6, 0)], {
          color: HUE.I,
          r: 0.48,
          charge: "-- ",
        }),
        I4: a("I", [at(1.6, -1.1), at(0.7, -0.95), at(2.5, 0)], {
          color: HUE.I,
          r: 0.48,
          charge: "-- ",
        }),
      },
      links: [
        ["Ca", "I1", "001"],
        ["Cb", "I1", "001"],
        ["Ca", "I2", "001"],
        ["Cb", "I2", "001"],
        ["I3", "I4", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Copper(II) meets iodide",
          text: "Blue Cu²⁺ pulls electrons strongly. Iodide is large and gives one electron easily.",
        },
        {
          f: 1,
          title: "Two iodides give their electrons",
          text: "Each Cu²⁺ takes one electron and becomes Cu⁺.",
          equation: "2Cu²⁺ + 2e⁻ → 2Cu⁺",
        },
        {
          f: 2,
          title: "Two products",
          text: "White Cu₂I₂ settles out. The two iodine atoms that lost electrons join as I₂, which turns the mixture brown.",
          equation: "2Cu²⁺ + 4I⁻ → Cu₂I₂ + I₂",
        },
      ],
      legend: [
        ["#1D74D8", "Copper(II) ion"],
        [METAL.Cu, "Copper(I) ion"],
        [HUE.I, "Iodine"],
        [SPARK, "Electron"],
      ],
      takeaway: "Cu²⁺ is reduced and I⁻ is oxidised, so CuI₂ cannot be kept.",
      labels: [
        ["Cu²⁺", ["Ca", 0, 0.62], [0], "#1D74D8"],
        ["Cu⁺", ["Ca", 0, 0.62], [1, 2], METAL.Cu],
        ["Cu²⁺", ["Cb", 0, -0.62], [0], "#1D74D8"],
        ["Cu⁺", ["Cb", 0, -0.62], [1, 2], METAL.Cu],
        ["Cu₂I₂ · white solid", at(-1.9, -1.72), [2], METAL.Cu],
        ["I₂ · brown", at(2.05, -0.85), [2], HUE.I],
      ],
      extra(kit, scene, balls) {
        const blue = new THREE.Color("#1D74D8");
        const orange = new THREE.Color(METAL.Cu);
        const paints = [balls.Ca, balls.Cb].map(
          (ball) =>
            (ball.children[0] as THREE.Mesh)
              .material as THREE.MeshMatcapMaterial,
        );
        const hop = [0, 1].map(() =>
          kit.ion("−", SPARK, 0.14, scene, "#713f12"),
        );
        return (_, u) => {
          const go = smooth(u, 0.35, 1.1);
          paints.forEach((paint) =>
            paint.color.copy(blue).lerp(orange, smooth(u, 0.7, 1.2)),
          );
          hop.forEach((ball, i) => {
            const from = (i ? balls.I4 : balls.I3).position;
            const to = (i ? balls.Cb : balls.Ca).position;
            ball.position.lerpVectors(from, to, 0.2 + go * 0.7);
            ball.position.z += 0.5;
            ball.visible = u < 1.15;
          });
        };
      },
    }),
    reaction({
      id: "cuprous",
      label: "Cu⁺ in water",
      final: 2,
      atoms: {
        Ca: a("Cu", [at(-1.5, 0.1), at(-1.1, 0.1), at(-1.9, 0.1)], {
          color: METAL.Cu,
          r: 0.42,
        }),
        Cb: a("Cu", [at(1.5, 0.1), at(1.1, 0.1), at(2, -1.25)], {
          color: METAL.Cu,
          r: 0.42,
        }),
      },
      links: [],
      steps: [
        {
          f: 0,
          title: "Two copper(I) ions in water",
          text: "Cu⁺ has a full 3d¹⁰ level, yet it does not last long in water.",
          equation: "2Cu⁺(aq)",
        },
        {
          f: 1,
          title: "One gives, one takes",
          text: "One Cu⁺ passes an electron to the other.",
          equation: "Cu⁺ → Cu²⁺ + e⁻ and Cu⁺ + e⁻ → Cu",
        },
        {
          f: 2,
          title: "Water rewards Cu²⁺",
          text: "The small, highly charged Cu²⁺ is held strongly by water and releases a lot of energy. The other becomes copper metal and settles.",
          equation: "2Cu⁺ → Cu²⁺ + Cu(s)",
        },
      ],
      legend: [
        [METAL.Cu, "Cu⁺ and copper metal"],
        ["#1D74D8", "Cu²⁺"],
        [ATOM.water, "Water"],
        [SPARK, "Electron"],
      ],
      takeaway:
        "When one species is oxidised and reduced at the same time, it is called disproportionation.",
      labels: [
        ["Cu⁺", ["Ca", 0, 0.68], [0, 1], METAL.Cu],
        ["Cu⁺", ["Cb", 0, 0.68], [0, 1], METAL.Cu],
        ["Cu²⁺(aq)", ["Ca", 0, 1.45], [2], "#1D74D8"],
        ["Copper metal", ["Cb", 0, 0.72], [2], METAL.Cu],
      ],
      extra(kit, scene, balls) {
        const water = waterShell(kit, 6, ATOM.water, balls.Ca);
        const sticks = Array.from({ length: 5 }, (_, i) => {
          const ball = kit.ion("", METAL.Cu, 0.42, scene);
          ball.position.set(1.15 + i * 0.6, 0.42, i % 2 ? 0.35 : -0.35);
          return ball;
        });
        const blue = new THREE.Color("#1D74D8");
        const orange = new THREE.Color(METAL.Cu);
        const paint = (balls.Ca.children[0] as THREE.Mesh)
          .material as THREE.MeshMatcapMaterial;
        const hop = kit.ion("−", SPARK, 0.16, scene, "#713f12");
        const drift = Array.from({ length: 12 }, () =>
          kit.ion("", ATOM.water, 0.11, scene),
        );
        return ({ t }, u) => {
          paint.color.copy(orange).lerp(blue, smooth(u, 0.9, 1.5));
          water(smooth(u, 1.2, 1.95), 0.72, t);
          sticks.forEach((ball) => {
            ball.visible = true;
          });
          const go = smooth(u, 0.4, 1.25);
          hop.visible = u < 1.3;
          hop.position.lerpVectors(
            balls.Ca.position,
            balls.Cb.position,
            0.18 + go * 0.68,
          );
          hop.position.y += Math.sin(go * Math.PI) * 0.7;
          hop.position.z += 0.45;
          drift.forEach((ball, i) =>
            ball.position.set(
              -3.7 + (i / 12) * 7.4 + noise(i, 2) * 0.4,
              0.9 + wrap(noise(i, 7) + t * 0.03) * 2.7,
              -1.1,
            ),
          );
        };
      },
    }),
  ],
});

export default function MetalInAcid() {
  return <Stage lab={lab} about={ABOUT["metal-in-acid"]} />;
}
