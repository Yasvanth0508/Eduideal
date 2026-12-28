"use client";

import React from "react";
import * as THREE from "three";
import { smooth, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { between, crowd, INK, molecule, person, roam } from "./parts";

/** Grams of NaCl that 100 g of water can hold at 298 K. */
const LIMIT = 36;
/** One pair of balls stands for this mass. */
const EACH = 4;
const PAIRS = 13;
export const lab: Lab = {
  title: ABOUT["saturated-unsaturated"].title,
  badge: "6.4 & 6.5 · SOLUBILITY",
  view: { position: [0.6, 3.6, 9.6], target: [0.35, 2.05, 0] },
  controls: [
    {
      id: "salt",
      label: "Salt added to 100 g of water",
      unit: "g",
      min: 0,
      max: 52,
      step: 1,
      initial: 12,
      display: (value) => String(Math.round(value)),
    },
  ],
  readouts: ({ salt }) => [
    ["Dissolved", `${Math.round(Math.min(salt, LIMIT))} g`],
    ["Solid at the bottom", `${Math.round(Math.max(0, salt - LIMIT))} g`],
    ["Solution", salt < LIMIT ? "Unsaturated" : "Saturated"],
  ],
  modes: [
    {
      id: "unsat",
      label: "Unsaturated",
      steps: [
        {
          title: "Only a little salt",
          text: "12 g of salt are in 100 g of water. All ions are dissolved, and there is a lot of free room.",
          set: { salt: 12 },
        },
        {
          title: "Add more: it still dissolves",
          text: "Now 28 g are in the water. Nothing stays at the bottom, so the solution is still unsaturated.",
          equation: "28 g < 36 g",
          set: { salt: 28 },
        },
        {
          title: "The limit",
          text: "At 298 K, 100 g of water can hold about 36 g of NaCl. This number is the solubility.",
          equation: "Solubility = 36 g per 100 g of water",
          set: { salt: 36 },
        },
      ],
      legend: [
        [INK.Na, "Na⁺ ion"],
        [INK.Cl, "Cl⁻ ion"],
        ["#16A34A", "Free room"],
      ],
      takeaway:
        "Unsaturated means: more solute can dissolve at this temperature.",
    },
    {
      id: "sat",
      label: "Saturated",
      steps: [
        {
          title: "The water is full",
          text: "36 g are dissolved. The solution has reached its limit.",
          set: { salt: 36 },
        },
        {
          title: "Extra salt stays solid",
          text: "Of 48 g only 36 g dissolve. The other 12 g lie at the bottom as crystals.",
          equation: "48 g − 36 g = 12 g solid",
          set: { salt: 48 },
        },
        {
          title: "Dynamic equilibrium",
          text: "Watch the arrows: ions leave the crystal and other ions come back at the same speed. So the amounts do not change.",
          equation: "Rate of dissolution = rate of crystallisation",
          set: { salt: 48 },
        },
      ],
      legend: [
        [INK.Na, "Na⁺ ion"],
        [INK.Cl, "Cl⁻ ion"],
        ["#E2E8F0", "Solid salt"],
        ["#F0801A", "Leaves the crystal"],
        ["#0284C7", "Comes back"],
      ],
      takeaway:
        "A solution with solid at the bottom that does not get less is saturated.",
    },
  ],
  build(kit, mode) {
    const cup = kit.beaker([-0.7, 0, 0], 1.85, 3.4, INK.water, 2.8).group;
    const water = crowd(kit, "water", 14, cup);
    const room = { r: 1.5, low: 0.75, high: 2.55 };
    const pairs = Array.from({ length: PAIRS }, (_, i) => {
      const k = i - LIMIT / EACH;
      const pile: V3 = [
        ((k % 2) - 0.5) * 0.85,
        0.28,
        (Math.floor(k / 2) - 0.5) * 0.5,
      ];
      return {
        na: molecule(kit, "na", cup),
        cl: molecule(kit, "cl", cup),
        pile,
      };
    });
    const heap = kit.group([0, 0.12, 0], cup);
    const white = kit.material("#F8FAFC", { roughness: 0.3 });
    const crystals = Array.from({ length: 9 }, (_, i) => {
      const cube = kit.box(
        [0.34, 0.3, 0.34],
        white,
        [
          ((i % 3) - 1) * 0.5,
          0.05 + (i % 2) * 0.05,
          (Math.floor(i / 3) - 1) * 0.42,
        ],
        heap,
      );
      cube.rotation.set(0.2 * i, i * 1.3, 0.15 * i);
      return cube;
    });
    // One ion that leaves, one that comes back.
    const leaving = molecule(kit, "na", cup);
    const coming = molecule(kit, "na", cup);
    const arrows = [
      kit.arrow([-1.35, 0.55, 1.3], [-1.35, 1.75, 1.3], "#F0801A", 0.05),
      kit.arrow([-0.05, 1.75, 1.3], [-0.05, 0.55, 1.3], "#0284C7", 0.05),
    ];
    if (mode === "sat") {
      kit.label("Leaves", [-1.35, 2, 1.3], { steps: [2], tone: "#F0801A" });
      kit.label("Comes back", [-0.05, 2, 1.3], { steps: [2], tone: "#0284C7" });
    }
    const state = kit.label("", [-0.7, 3.8, 0], { tone: "#16A34A" });
    const rest = kit.label("", [-0.7, -0.1, 1.85], { tone: "#64748B" });
    // Column that shows how full the water is.
    const high = 2.7;
    kit.cylinder(0.34, 0.1, kit.material("#64748B"), [2.3, 0.05, 0]);
    const fill = kit.cylinder(
      0.25,
      1,
      kit.material("#16A34A", { clearcoat: 1 }),
      [2.3, 0, 0],
    );
    kit.cylinder(0.3, high, kit.material("#DCEBF7", { opacity: 0.3 }), [
      2.3,
      0.1 + high / 2,
      0,
    ]);
    kit.box([0.86, 0.04, 0.5], kit.material("#C0222E"), [
      2.3,
      0.1 + high * 0.92,
      0,
    ]);
    kit.label("Limit: 36 g", [2.3, 0.1 + high + 0.3, 0], { tone: "#C0222E" });
    const amount = kit.label("", [2.3, -0.15, 0.4], { tone: "#16A34A" });
    const helper = person(
      kit,
      [3.5, 0, 0.35],
      { suit: "#F8FAFC", cap: "#3B2314" },
      1.05,
    );
    helper.group.rotation.y = -0.5;
    helper.arms[0].rotation.z = -1.1;
    // A spoon over the glass. Grains fall while salt is added.
    const spoon = kit.group([0.35, 3.72, 0.2]);
    const steel = kit.metal("#94A3B8");
    const handle = kit.cylinder(0.035, 1.3, steel, [0.75, 0.14, 0], spoon);
    handle.rotation.z = Math.PI / 2 - 0.18;
    const bowl = kit.mesh(
      new THREE.SphereGeometry(0.24, 18, 12),
      steel,
      [0, 0, 0],
      spoon,
    );
    bowl.scale.set(1.2, 0.4, 0.85);
    kit.mesh(
      new THREE.SphereGeometry(0.19, 16, 10),
      white,
      [0, 0.07, 0],
      spoon,
    ).scale.y = 0.5;
    const grains = Array.from({ length: 8 }, () =>
      kit.box([0.07, 0.07, 0.07], white, [0, 0, 0]),
    );
    let before = 0;
    let pouring = 0;
    return ({ t, dt, v, step }) => {
      const salt = v.salt ?? 0;
      pouring = Math.max(pouring - dt * 0.8, salt > before + 0.02 ? 1 : 0);
      before = salt;
      spoon.rotation.z = 0.35 * Math.min(1, pouring * 2);
      grains.forEach((grain, i) => {
        const u = wrap(t * 0.9 + i / 8);
        grain.visible = pouring > 0.05;
        grain.position.set(
          0.1 + 0.12 * Math.sin(i * 4),
          3.6 - u * 0.9,
          0.2 + 0.1 * Math.cos(i * 3),
        );
        grain.rotation.set(i, u * 5, 0);
      });
      const dissolved = Math.min(LIMIT, salt);
      water.forEach((item, i) => {
        item.position.set(...roam(i + 120, t, room));
        item.rotation.set(i, t * 0.4 + i, 0);
      });
      pairs.forEach(({ na, cl }, i) => {
        const here = smooth(dissolved, i * EACH, i * EACH + 3);
        [na, cl].forEach((ion, k) => {
          ion.visible = here > 0.02;
          const start: V3 = [2 - k * 0.2, 3.6, 0.3];
          ion.position.set(
            ...between(start, roam(i * 2 + k + 7, t, room), here),
          );
        });
      });
      const solid = Math.max(0, salt - LIMIT);
      crystals.forEach((cube, i) => {
        const size = smooth(solid, i * 1.5, i * 1.5 + 2.5);
        cube.visible = size > 0.02;
        cube.scale.setScalar(Math.max(0.01, size));
      });
      const moving = step === 2 && solid > 4;
      arrows.forEach((arrow) => {
        arrow.visible = moving;
      });
      leaving.visible = coming.visible = moving;
      const u = wrap(t * 0.28);
      leaving.position.set(-0.65, 0.45 + u * 1.25, 1.3);
      coming.position.set(0.65, 1.7 - u * 1.25, 1.3);
      const share = salt / LIMIT;
      const tall = Math.max(0.02, Math.min(1, share) * high * 0.92);
      fill.scale.y = tall;
      fill.position.y = 0.1 + tall / 2;
      amount(`${Math.round(dissolved)} g dissolved`);
      state(
        salt < LIMIT - 0.5
          ? "Unsaturated: more can dissolve"
          : "Saturated: no more can dissolve",
      );
      rest(solid > 1 ? `${Math.round(solid)} g stay solid` : "");
      helper.arms[0].rotation.x = 0.15 * Math.sin(t * 2);
      helper.head.rotation.y = 0.15 * Math.sin(t * 0.8);
    };
  },
};

export default function SaturatedUnsaturated() {
  return <Stage lab={lab} about={ABOUT["saturated-unsaturated"]} />;
}
