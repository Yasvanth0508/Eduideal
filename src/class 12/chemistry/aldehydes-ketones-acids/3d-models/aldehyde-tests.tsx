"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import * as THREE from "three";
import { noise, smooth, wrap } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  ATOM,
  GOLD,
  L,
  METAL,
  mixColor,
  NEW,
  processLab,
  R,
  reaction,
  testTube,
} from "../../organic/3d-models/shapes";

const SILVER = "#AEB9C6";
const BRICK = "#B23A20";

export const lab = processLab({
  title: "Tollens' and Fehling's Tests",
  badge: "7.3–7.5 · ALDEHYDES ARE EASILY OXIDISED",
  view: { position: [0.1, 3.3, 9], target: [0, 1.95, 0] },
  modes: [
    reaction({
      id: "electrons",
      label: "What happens to the aldehyde",
      final: 2,
      view: { position: [0.1, 3.1, 8.9], target: [0, 2.15, 0] },
      atoms: {
        R: a("R", [at(-3.1, -0.3)], { color: R, r: 0.44 }),
        C: a("C", [at(-1.8, 0.1)], { r: 0.42 }),
        O: a("O", [at(-1.8, 1.45)], { r: 0.36 }),
        H: a("H", [at(-0.75, -0.6), at(-0.2, -1.55), at(0.35, -1.5)], {
          r: 0.24,
          color: GOLD,
        }),
        Q: a("O", [at(-0.9, -1.75), at(-0.65, -0.6), at(-0.65, -0.55)], {
          r: 0.36,
          color: "#1D9BD1",
          charge: "- -",
        }),
        q: a("H", [at(-1.5, -1.95), at(-1.2, -0.95), 0], { r: 0.2 }),
        S1: a("Ag", [at(1.9, 0.95), at(1.9, 0.95), at(1.65, -0.95)], {
          color: METAL.Ag,
          r: 0.46,
          charge: "++ ",
        }),
        S2: a("Ag", [at(1.9, -0.45), at(1.9, -0.45), at(2.6, -0.95)], {
          color: METAL.Ag,
          r: 0.46,
          charge: "++ ",
        }),
        N1: a("NH₃", [at(1, 1.6), at(1, 1.6), at(0.9, 1.6)], {
          color: ATOM.N,
          r: 0.32,
        }),
        N2: a("NH₃", [at(2.85, 0.6), at(2.85, 0.6), at(3.1, 1.2)], {
          color: ATOM.N,
          r: 0.32,
        }),
        N3: a("NH₃", [at(1, -0.95), at(1, -0.95), at(1.9, 0.55)], {
          color: ATOM.N,
          r: 0.32,
        }),
        N4: a("NH₃", [at(2.85, -0.85), at(2.85, -0.85), at(2.3, 1.75)], {
          color: ATOM.N,
          r: 0.32,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "2"],
        ["C", "H", "1.0"],
        ["C", "Q", "0.1", NEW],
        ["Q", "q", "110"],
        ["S1", "N1", "110"],
        ["S1", "N2", "110"],
        ["S2", "N3", "110"],
        ["S2", "N4", "110"],
        ["S1", "S2", "001"],
      ],
      glow: [["H", "1"]],
      steps: [
        {
          f: 0,
          title: "The weak point is C–H",
          text: "An aldehyde has a hydrogen on its carbonyl carbon, marked in gold. Two silver ions, each held by two ammonia molecules, wait nearby.",
          equation: "R–CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻",
        },
        {
          f: 1,
          title: "C–H changes to C–O",
          text: "Oxygen from alkali bonds to carbon. Two electrons are set free.",
        },
        {
          f: 2,
          title: "Silver takes the electrons",
          text: "Each Ag⁺ gains one electron and becomes silver metal. The aldehyde has become a carboxylate ion.",
          equation: "R–COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        [GOLD, "Hydrogen of –CHO"],
        ["#1D9BD1", "Oxygen added"],
        [METAL.Ag, "Silver"],
        ["#FACC15", "Electron"],
      ],
      takeaway:
        "Ketones have no hydrogen on the carbonyl carbon, so mild oxidising agents do not change them.",
      labels: [
        ["Both H go into water", at(-0.55, -1.98), [2], "#1D9BD1"],
        ["Silver metal", at(2.1, -1.75), [2], METAL.Ag],
      ],
      extra(kit, scene, balls) {
        const electrons = [0, 1].map(() =>
          kit.ion("−", "#FACC15", 0.17, scene, "#713f12"),
        );
        return ({ t }, u) =>
          electrons.forEach((ball, i) => {
            const go = smooth(u, 0.55, 1.6);
            ball.position.lerpVectors(
              balls.C.position,
              (i ? balls.S2 : balls.S1).position,
              0.2 + go * 0.65,
            );
            ball.position.y +=
              Math.sin(go * Math.PI) * 0.4 + 0.03 * Math.sin(t * 3 + i);
            ball.position.z += 0.5;
            grow(ball, smooth(u, 0.45, 0.7) * (1 - smooth(u, 1.6, 1.85)));
          });
      },
    }),
    reaction({
      id: "tollens",
      label: "Silver mirror",
      final: 1,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Warm with Tollens' reagent",
          text: "The left tube holds an aldehyde and the right tube a ketone. The reagent is clear and colourless.",
        },
        {
          f: 1,
          title: "Only the aldehyde makes a mirror",
          text: "Silver metal coats the inside of the left tube and shines like a mirror. The ketone tube stays clear.",
          equation: "Ag⁺ + e⁻ → Ag",
        },
      ],
      legend: [
        [SILVER, "Silver mirror"],
        ["#D8E9F6", "Clear solution"],
      ],
      takeaway:
        "All aldehydes give the silver mirror, aliphatic and aromatic. Ketones do not.",
      extra(kit) {
        for (const [x, name] of [
          [-1.6, "Aldehyde"],
          [1.6, "Ketone"],
        ] as const) {
          kit.beaker([x, 0.2, 0], 0.72, 3, "#BFDDF2", 2.1);
          kit.box([1.9, 0.2, 1.5], kit.material("#94A3B8"), [x, 0.1, 0]);
          kit.label(name, [x, 0.12, 1.1]);
          kit.label(x < 0 ? "Silver mirror" : "No change", [x, 3.65, 0], {
            steps: [1],
            tone: x < 0 ? NEW : "#64748B",
          });
        }
        const coat = Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const strip = kit.box(
            [0.365, 1, 0.03],
            kit.metal(i % 2 ? SILVER : "#C6CFDA"),
            [-1.6 + Math.sin(angle) * 0.66, 1.3, Math.cos(angle) * 0.66],
          );
          strip.rotation.y = angle;
          return strip;
        });
        const bits = Array.from({ length: 18 }, () =>
          kit.ion("", SILVER, 0.07),
        );
        return ({ t }, u) => {
          coat.forEach((strip, i) => {
            const grown = smooth(
              u,
              0.35 + (i % 4) * 0.07,
              0.85 + (i % 4) * 0.04,
            );
            strip.visible = grown > 0.02;
            strip.scale.y = Math.max(0.01, 2.05 * grown);
            strip.position.y = 0.28 + 1.03 * grown;
          });
          bits.forEach((bit, i) => {
            const s = wrap(t * 0.4 + noise(i));
            const angle = noise(i, 2) * 6.28;
            bit.position.set(
              -1.6 + Math.cos(angle) * 0.58 * s,
              0.5 + noise(i, 4) * 1.5,
              Math.sin(angle) * 0.58 * s,
            );
            grow(bit, u > 0.12 && u < 0.7 ? Math.min(1, (1 - s) * 5) : 0);
          });
        };
      },
    }),
    reaction({
      id: "fehling",
      label: "Fehling's test",
      final: 1,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Heat with Fehling's solution",
          text: "The deep blue solution contains Cu²⁺ ions held by tartrate. Three compounds are tested.",
        },
        {
          f: 1,
          title: "A brick-red solid in one tube",
          text: "Ethanal changes Cu²⁺ into red Cu₂O. Benzaldehyde and propanone leave the solution blue.",
          equation: "R–CHO + 2Cu²⁺ + 5OH⁻ → R–COO⁻ + Cu₂O↓ + 3H₂O",
        },
      ],
      legend: [
        ["#2A62D8", "Fehling's solution, Cu²⁺"],
        [BRICK, "Cu₂O, brick red"],
      ],
      takeaway:
        "Only aliphatic aldehydes give Fehling's test. Aromatic aldehydes and ketones do not.",
      extra(kit) {
        const runs = [
          { x: -2.3, name: "Ethanal", good: true },
          { x: 0, name: "Benzaldehyde", good: false },
          { x: 2.3, name: "Propanone", good: false },
        ].map(({ x, name, good }) => {
          const liquid = testTube(kit, x, "#2A62D8", 1.8);
          kit.label(name, [x, 0.12, 0.85]);
          kit.label(good ? "Red solid" : "Stays blue", [x, 3.05, 0], {
            steps: [1],
            tone: good ? BRICK : "#2A62D8",
          });
          const grains = Array.from({ length: good ? 30 : 0 }, (_, i) => {
            const angle = noise(i) * 6.28;
            const far = Math.sqrt(noise(i, 2)) * 0.29;
            return {
              ball: kit.ion("", BRICK, 0.09),
              x: x + Math.cos(angle) * far,
              y: 0.29 + (i % 6) * 0.1,
              z: Math.sin(angle) * far,
            };
          });
          return { liquid, grains, good };
        });
        const plain = new THREE.Color("#2A62D8");
        return (_, u) =>
          runs.forEach(({ liquid, grains, good }) => {
            liquid.setColor(
              good ? mixColor("#2A62D8", "#E7D9D3", smooth(u, 0.3, 1)) : plain,
              0.55,
            );
            grains.forEach(({ ball, x, y, z }, i) => {
              const fall = smooth(
                u,
                0.2 + (i % 9) * 0.04,
                0.7 + (i % 9) * 0.03,
              );
              ball.position.set(x, y + (1 - fall) * 1.2, z);
              grow(
                ball,
                smooth(u, 0.15 + (i % 9) * 0.04, 0.35 + (i % 9) * 0.04),
              );
            });
          });
      },
    }),
  ],
});

export default function AldehydeTests() {
  return <Stage lab={lab} about={ABOUT["aldehyde-tests"]} />;
}
