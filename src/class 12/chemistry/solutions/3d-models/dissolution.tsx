"use client";

import React from "react";
import * as THREE from "three";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { GO } from "../../electrochemistry/3d-models/reaction";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { between, crowd, INK, molecule, roam } from "./parts";

const COUNT = 12;
/** Water molecules that stand around one dissolved particle. */
const SHELL = 3;
const steps = (texts: [string, string, string, string], salt: boolean) => [
  {
    title: "A crystal falls into water",
    text: texts[0],
    set: { go: 0 },
  },
  {
    title: salt ? "Water pulls at the ions" : "Water pulls at the molecules",
    text: texts[1],
    set: { go: 38 },
  },
  {
    title: salt ? "Each ion gets a water shell" : "Whole molecules leave",
    text: texts[2],
    set: { go: 72 },
  },
  {
    title: "Everything is dissolved",
    text: texts[3],
    equation: salt ? "NaCl(s) → Na⁺(aq) + Cl⁻(aq)" : "C₆H₁₂O₆(s) → C₆H₁₂O₆(aq)",
    set: { go: 100 },
  },
];
export const lab: Lab = {
  title: ABOUT.dissolution.title,
  badge: "6.2 · DISSOLUTION",
  view: { position: [0.8, 3.4, 9.4], target: [0.45, 1.85, 0] },
  controls: [{ ...GO, label: "Time after adding the solid" }],
  readouts: ({ go }, mode) => {
    const free = Math.round((go / 100) * COUNT);
    return [
      [
        mode === "salt" ? "Ions in the crystal" : "Molecules in the crystal",
        String(COUNT - free),
      ],
      [
        mode === "salt" ? "Ions in the water" : "Molecules in the water",
        String(free),
      ],
      ["Concentration", go < 3 ? "0" : go > 97 ? "Highest" : "Rising"],
    ];
  },
  modes: [
    {
      id: "salt",
      label: "Salt (ions)",
      steps: steps(
        [
          "In the salt crystal Na⁺ and Cl⁻ ions hold each other in a strict order.",
          "Water is polar. Its oxygen end is slightly negative and pulls Na⁺. Its hydrogen end is slightly positive and pulls Cl⁻.",
          "Look closely: the red O atoms point to Na⁺, the white H atoms point to Cl⁻. This is hydration.",
          "The ions are spread evenly. If you add more salt, the concentration rises further.",
        ],
        true,
      ),
      legend: [
        [INK.Na, "Na⁺ ion"],
        [INK.Cl, "Cl⁻ ion"],
        [INK.O, "Oxygen of water (δ−)"],
        [INK.H, "Hydrogen of water (δ+)"],
      ],
      takeaway:
        "Water turns its O side to positive ions and its H side to negative ions.",
    },
    {
      id: "sugar",
      label: "Glucose (molecules)",
      steps: steps(
        [
          "In a sugar crystal whole glucose molecules lie close together.",
          "Water forms hydrogen bonds with the –OH groups of glucose and loosens the molecules.",
          "Every molecule stays whole. There are no charges, so this solution does not conduct electricity.",
          "The glucose molecules are spread evenly between the water molecules.",
        ],
        false,
      ),
      legend: [
        [INK.sugar, "Glucose molecule"],
        [INK.O, "Oxygen"],
        [INK.H, "Hydrogen"],
      ],
      takeaway:
        "Glucose is a non-electrolyte: it dissolves as whole molecules.",
    },
  ],
  build(kit, mode) {
    const salt = mode === "salt";
    const cup = kit.beaker([-1.35, 0, 0], 1.75, 3.4, INK.water, 2.85).group;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const [x, y, z] = [i % 3, Math.floor(i / 6), Math.floor((i % 6) / 3)];
      const gap = salt ? 0.4 : 0.6;
      const home: V3 = [
        (x - 1) * gap,
        0.3 + y * (salt ? 0.4 : 0.42),
        (z - 0.5) * gap,
      ];
      const positive = (x + y + z) % 2 === 0;
      const body = molecule(
        kit,
        salt ? (positive ? "na" : "cl") : "glucose",
        cup,
      );
      // The top layer leaves first.
      const start = 0.1 + ((COUNT - 1 - i) / COUNT) * 0.62;
      return { body, home, positive, start };
    });
    const waters = crowd(kit, "water", COUNT * SHELL, cup);
    const extra = crowd(kit, "water", 6, cup);
    const room = { r: 1.4, low: 0.55, high: 2.5 };
    const spread = particles.map((_, i): V3 => {
      // Places on two rings and three levels keep the shells apart.
      const angle = i * 2.4;
      const reach = i % 4 === 3 ? 0.3 : 1.08;
      return [
        Math.cos(angle) * reach,
        0.62 + (i % 3) * 0.86,
        Math.sin(angle) * reach,
      ];
    });
    const out = new THREE.Vector3();
    const arm = new THREE.Vector3(0, -1, 0);
    kit.label(
      salt ? "Salt crystal NaCl" : "Sugar crystal (glucose)",
      [-1.35, 0.95, 1.6],
      {
        steps: [0],
        tone: salt ? INK.Na : INK.sugar,
      },
    );
    /** Large picture of one particle with its water shell. */
    const zoom = (
      place: V3,
      kind: "na" | "cl" | "glucose",
      count: number,
      reach: number,
      name: string,
      tone: string,
    ) => {
      const group = kit.group(place);
      group.scale.setScalar(salt ? 1.36 : 1.75);
      const lens = kit.cylinder(
        0.72,
        0.04,
        kit.material("#EAF4FD", { opacity: 0.6 }),
        [0, 0, -0.3],
        group,
      );
      lens.rotation.x = Math.PI / 2;
      lens.userData.lift = -3;
      molecule(kit, kind, group);
      const shell = Array.from({ length: count }, (_, k) => {
        const water = molecule(kit, "water", group, 0.9);
        const angle = Math.PI / 2 + (k / count) * Math.PI * 2;
        const way = new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0);
        water.position.copy(way).multiplyScalar(reach);
        const inward = kind === "na" ? 1 : -1;
        water.quaternion.setFromUnitVectors(
          new THREE.Vector3(0, -1, 0),
          way.clone().multiplyScalar(inward),
        );
        const sign = kit.text("δ−", 0.2, "#ffffff", [0, 0.02, 0], water);
        sign.plane.position.z = 0.13;
        return { water, way };
      });
      kit.label(name, [0, 0.86, 0], { parent: group, tone, steps: [1, 2, 3] });
      return (t: number, visible: boolean) => {
        group.visible = visible;
        shell.forEach(({ water, way }, k) =>
          water.position
            .copy(way)
            .multiplyScalar(reach + 0.02 * Math.sin(t * 2.4 + k)),
        );
      };
    };
    const zooms = salt
      ? [
          zoom(
            [2.5, 3.05, 0],
            "na",
            5,
            0.4,
            "Na⁺: the O side (δ−) points to it",
            INK.Na,
          ),
          zoom(
            [2.5, 0.92, 0],
            "cl",
            5,
            0.45,
            "Cl⁻: the H side (δ+) points to it",
            INK.Cl,
          ),
        ]
      : [
          zoom(
            [2.5, 1.7, 0],
            "glucose",
            5,
            0.62,
            "Hydrogen bonds hold the water",
            INK.sugar,
          ),
        ];
    return ({ t, v }) => {
      const go = (v.go ?? 0) / 100;
      zooms.forEach((draw) => draw(t, go > 0.2));
      particles.forEach(({ body, home, positive, start }, i) => {
        const free = smooth(go, start, start + 0.26);
        const goal = spread[i];
        const swim: V3 = [
          goal[0] + 0.1 * Math.sin(t * 0.6 + i),
          goal[1] + 0.08 * Math.sin(t * 0.8 + i * 2),
          goal[2] + 0.1 * Math.cos(t * 0.5 + i),
        ];
        const at = between(home, swim, free);
        body.position.set(...at);
        if (!salt) body.rotation.set(free * (i + t * 0.2), free * i, 0);
        for (let k = 0; k < SHELL; k++) {
          const water = waters[i * SHELL + k];
          const near = smooth(go, start - 0.1, start + 0.12);
          const angle = (k / SHELL) * Math.PI * 2 + i + t * 0.12;
          out
            .set(
              Math.cos(angle) * 0.9,
              k % 2 ? 0.42 : -0.42,
              Math.sin(angle) * 0.9,
            )
            .normalize();
          const reach = salt ? (positive ? 0.36 : 0.42) : 0.55;
          const shell: V3 = [
            at[0] + out.x * reach,
            Math.max(0.2, at[1] + out.y * reach),
            at[2] + out.z * reach,
          ];
          water.position.set(...between(roam(i * 9 + k, t, room), shell, near));
          // O looks at the positive ion, H at the negative ion.
          const way = salt && positive ? 1 : -1;
          water.quaternion.setFromUnitVectors(arm, out.multiplyScalar(way));
        }
      });
      extra.forEach((water, i) => {
        water.position.set(...roam(i + 200, t, room));
        water.rotation.set(noise(i) * 6, t * 0.4 + i, 0);
      });
    };
  },
};

export default function Dissolution() {
  return <Stage lab={lab} about={ABOUT.dissolution} />;
}
