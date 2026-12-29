"use client";

import React from "react";
import * as THREE from "three";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { between, crowd, INK, molecule, roam } from "./parts";

const BLUE = "#1D6FE0";
/** Particles of the solute, and how many of them end in the crystal. */
const COUNT = 26;
export const lab: Lab = {
  title: ABOUT.crystallization.title,
  badge: "6.3 · CRYSTALLISATION",
  view: { position: [0.6, 3.3, 8.2], target: [0.25, 1.65, 0] },
  controls: [
    {
      id: "cool",
      label: "Temperature",
      unit: "°C",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
      display: (value) => String(Math.round(80 - value * 0.6)),
      modes: ["cooling"],
    },
    {
      id: "dry",
      label: "Water that has evaporated",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
      display: (value) => String(Math.round(value * 0.7)),
      modes: ["evaporation"],
    },
  ],
  readouts: ({ cool, dry }, mode) => {
    const go = mode === "cooling" ? cool : dry;
    return [
      [
        "Solution",
        go < 22 ? "Not yet full" : go < 40 ? "Just saturated" : "Saturated",
      ],
      ["Crystals", go < 32 ? "None" : go < 70 ? "Growing" : "Large and pure"],
    ];
  },
  modes: [
    {
      id: "cooling",
      label: "Cooling",
      steps: [
        {
          title: "Hot solution",
          text: "The water is hot. It holds a lot of copper sulphate, and all of it is dissolved.",
          set: { cool: 0 },
        },
        {
          title: "It cools down",
          text: "Cold water can hold less solid. The first small crystal grows on the thread. It is called a seed.",
          set: { cool: 48 },
        },
        {
          title: "The crystal grows",
          text: "More and more particles leave the water and take their place in the crystal. Other substances stay in the water, so the crystal is pure.",
          equation: "Temperature ↓ → solubility ↓",
          set: { cool: 100 },
        },
      ],
      legend: [
        [BLUE, "Copper sulphate"],
        [INK.water, "Water"],
        ["#F2590D", "Hot"],
      ],
      takeaway:
        "Slow cooling gives few large crystals, fast cooling many small ones.",
    },
    {
      id: "evaporation",
      label: "Evaporation",
      steps: [
        {
          title: "Dilute solution",
          text: "There is enough water for all particles. The dish stands in a warm place.",
          set: { dry: 0 },
        },
        {
          title: "Water leaves as vapour",
          text: "Only water molecules go into the air. The level falls and the particles come closer together.",
          set: { dry: 50 },
        },
        {
          title: "Crystals at the bottom",
          text: "The rest of the water cannot hold all particles. They form crystals. In this way we get salt from sea water.",
          equation: "Less solvent → crystals",
          set: { dry: 100 },
        },
      ],
      legend: [
        [BLUE, "Copper sulphate"],
        [INK.water, "Water"],
      ],
      takeaway:
        "Evaporation removes only the solvent, never the dissolved solid.",
    },
  ],
  build(kit, mode) {
    const cooling = mode === "cooling";
    const radius = cooling ? 1.75 : 2.15;
    const full = cooling ? 2.8 : 2.2;
    const { group: cup, liquid } = kit.beaker(
      [-0.5, 0, 0],
      radius,
      cooling ? 3.4 : 2.6,
      "#5AA7F0",
      full,
    );
    const crystal = kit.material(BLUE, { clearcoat: 1 });
    const gem = new THREE.OctahedronGeometry(1, 0);
    const seeds: { at: V3; size: V3; turn: number }[] = cooling
      ? [
          { at: [0, 1.25, 0], size: [0.5, 0.78, 0.42], turn: 0.4 },
          { at: [-0.36, 1.02, 0.12], size: [0.28, 0.46, 0.26], turn: 1.2 },
          { at: [0.36, 1.08, 0.1], size: [0.26, 0.42, 0.24], turn: 2.1 },
        ]
      : Array.from({ length: 9 }, (_, i) => ({
          at: [
            Math.cos(i * 2.4) * (i ? 0.45 + 0.13 * i : 0),
            0.2,
            Math.sin(i * 2.4) * (i ? 0.45 + 0.13 * i : 0),
          ] as V3,
          size: [0.26 + 0.08 * noise(i), 0.34 + 0.12 * noise(i, 2), 0.24] as V3,
          turn: i * 1.7,
        }));
    const gems = seeds.map(({ at, turn }) => {
      const stone = kit.mesh(gem, crystal, at, cup);
      stone.rotation.set(0.12, turn, 0.1);
      return stone;
    });
    if (cooling) {
      kit.cylinder(
        0.05,
        4.1,
        kit.material("#B45309"),
        [-0.5, 3.52, 0],
      ).rotation.z = Math.PI / 2;
      kit.cylinder(0.016, 2.2, kit.material("#64748B"), [0, 2.4, 0], cup);
    }
    const dots = Array.from({ length: COUNT }, (_, i) => {
      const dot = kit.mesh(
        new THREE.SphereGeometry(0.115, 16, 12),
        crystal,
        [0, 0, 0],
        cup,
      );
      return { dot, joins: i < COUNT * 0.72, start: 0.34 + (i / COUNT) * 0.6 };
    });
    const water = crowd(kit, "water", 16, cup);
    // Thermometer beside the glass, or vapour above the dish.
    let paintHeat = (_go: number, _t: number) => undefined as void;
    if (cooling) {
      const tube = kit.group([2.25, 0.15, 0]);
      kit.cylinder(
        0.16,
        2.8,
        kit.material("#EAF1F8", { opacity: 0.5 }),
        [0, 1.5, 0],
        tube,
      );
      const red = kit.material("#F2590D", { clearcoat: 1 });
      kit.mesh(new THREE.SphereGeometry(0.26, 20, 14), red, [0, 0.12, 0], tube);
      const column = kit.cylinder(0.075, 1, red, [0, 0, 0], tube);
      const label = kit.label("", [2.25, 3.35, 0], { tone: "#F2590D" });
      const [hot, cold] = [
        new THREE.Color("#F2590D"),
        new THREE.Color("#2563EB"),
      ];
      paintHeat = (go) => {
        const tall = 2.4 - go * 1.7;
        column.scale.y = tall;
        column.position.y = 0.2 + tall / 2;
        red.color.copy(hot).lerp(cold, go);
        label(`${Math.round(80 - go * 60)} °C`);
      };
    } else {
      const vapour = Array.from({ length: 9 }, () =>
        molecule(kit, "water", cup),
      );
      kit.label("Water vapour", [1.35, 3.5, 0], {
        steps: [1],
        tone: "#0284C7",
      });
      paintHeat = (go, t) =>
        vapour.forEach((item, i) => {
          const u = (((t * 0.16 + i / 9) % 1) + 1) % 1;
          item.visible = go > 0.03 && go < 0.98;
          item.position.set(
            (noise(i) - 0.5) * 2.6 + 0.2 * Math.sin(t + i),
            full * (1 - go * 0.62) + u * 2.2,
            (noise(i, 4) - 0.5) * 1.6,
          );
          item.rotation.z = t + i;
          item.scale.setScalar(Math.max(0.01, Math.min(1, u * 5, (1 - u) * 4)));
        });
    }
    kit.label("Dissolved copper sulphate", [-2.7, 2.5, 0.8], {
      steps: [0],
      tone: BLUE,
    });
    kit.label(
      cooling ? "Crystal on a thread" : "Crystals",
      cooling ? [-0.5, 0.2, 1.75] : [-0.5, -0.1, 2.2],
      {
        steps: [1, 2],
        tone: BLUE,
      },
    );
    return ({ t, v }) => {
      const go = (cooling ? (v.cool ?? 0) : (v.dry ?? 0)) / 100;
      const level = cooling ? full : full * (1 - go * 0.62);
      liquid.setLevel(level);
      paintHeat(go, t);
      const grown = smooth(go, 0.3, 1);
      gems.forEach((stone, i) => {
        const size = smooth(grown, i * 0.06, 0.6 + i * 0.05);
        stone.visible = size > 0.02;
        stone.scale.set(
          ...(seeds[i].size.map((s) => Math.max(0.01, s * size)) as V3),
        );
      });
      const room = {
        r: radius - 0.35,
        low: 0.4,
        high: Math.max(0.55, level - 0.2),
      };
      dots.forEach(({ dot, joins, start }, i) => {
        const swim = roam(i + 30, t, room, 1 + (cooling ? (1 - go) * 1.2 : 0));
        const goal = seeds[i % seeds.length].at;
        const u = joins ? smooth(go, start - 0.12, start) : 0;
        dot.position.set(...between(swim, goal, u));
        dot.visible = u < 0.97;
      });
      water.forEach((item, i) => {
        item.position.set(...roam(i + 90, t, room, 1 + (cooling ? 1 - go : 0)));
        item.rotation.set(i, t * 0.4 + i, 0);
        item.visible = cooling || i / 16 >= go * 0.62;
      });
    };
  },
};

export default function Crystallization() {
  return <Stage lab={lab} about={ABOUT.crystallization} />;
}
