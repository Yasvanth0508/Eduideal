"use client";

import React from "react";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { follower } from "../../biomolecules/3d-models/mol";
import { ABOUT } from "./about";
import { crowd, float, INK, roam, sample, type Kind } from "./parts";

export const lab: Lab = {
  title: ABOUT["homogeneous-hetrogeneous"].title,
  badge: "1.2 & 1.3 · MIXTURES",
  view: { position: [0.6, 3.6, 8.8], target: [0.3, 1.75, 0] },
  readouts: (_, mode) =>
    mode === "homo"
      ? [
          ["Phases", "1"],
          ["Composition", "The same everywhere"],
          ["Example", "Salt in water"],
        ]
      : [
          ["Phases", "2"],
          ["Composition", "Different in each layer"],
          ["Example", "Oil and water"],
        ],
  modes: [
    {
      id: "homo",
      label: "Homogeneous",
      steps: [
        {
          title: "Salt in water",
          text: "The salt has split into Na⁺ and Cl⁻ ions. They move between the water molecules, so you cannot see the salt any more.",
        },
        {
          title: "Take two samples",
          text: "One sample comes from the top, the other one from the bottom. Count the particles: both boxes hold the same mixture.",
        },
        {
          title: "One phase",
          text: "Every part looks the same and has the same properties. There is no border inside the glass.",
          equation: "Homogeneous = 1 phase",
        },
      ],
      legend: [
        [INK.water, "Water"],
        [INK.Na, "Sodium ion Na⁺"],
        [INK.Cl, "Chloride ion Cl⁻"],
      ],
      takeaway: "A solution is always a homogeneous mixture.",
    },
    {
      id: "hetero",
      label: "Heterogeneous",
      steps: [
        {
          title: "Oil on water",
          text: "Oil is lighter than water and does not mix with it. You see two layers with a clear border.",
        },
        {
          title: "Shake it",
          text: "Shaking makes drops of oil. But the drops are still oil inside: the oil does not dissolve.",
        },
        {
          title: "Two phases again",
          text: "After a short time the layers are back. A sample from the top is only oil, a sample from the bottom is only water.",
          equation: "Heterogeneous = 2 or more phases",
        },
      ],
      legend: [
        [INK.oil, "Oil"],
        [INK.water, "Water"],
      ],
      takeaway:
        "If you can find a border between the parts, the mixture is heterogeneous.",
    },
  ],
  build(kit, mode) {
    const homo = mode === "homo";
    const cup = kit.beaker(
      [-1.35, 0, 0],
      1.5,
      3.3,
      INK.water,
      homo ? 2.7 : 1.5,
    );
    const inside = cup.group;
    kit.shadow(2.5, 0, 2.6, 2);
    if (homo) {
      const water = crowd(kit, "water", 26, inside);
      const ions = [
        ...crowd(kit, "na", 8, inside),
        ...crowd(kit, "cl", 8, inside),
      ];
      const same: Kind[] = ["na", "water", "cl", "water", "water", "water"];
      const top = sample(
        kit,
        [2.5, 2.75, 0],
        same,
        "Sample from the top",
        "#0E7490",
        [1, 2],
      );
      const low = sample(
        kit,
        [2.5, 0.75, 0],
        same,
        "Sample from the bottom",
        "#0E7490",
        [1, 2],
      );
      const arrows = [
        kit.arrow([0.3, 2.3, 0.2], [1.6, 2.7, 0.1], "#0E7490", 0.03),
        kit.arrow([0.3, 0.8, 0.2], [1.6, 0.75, 0.1], "#0E7490", 0.03),
      ];
      kit.label("Salt water", [-1.35, 3.75, 0], { tone: INK.Na });
      kit.label("Same mixture", [2.5, 1.75, 0], {
        steps: [1, 2],
        tone: "#16A34A",
      });
      const room = { r: 1.25, low: 0.25, high: 2.5 };
      return ({ t, step }) => {
        float(water, t, room);
        arrows.forEach((arrow) => {
          arrow.visible = step > 0;
        });
        ions.forEach((ion, i) => {
          // Even places first, so the picture is really the same everywhere.
          const [x, , z] = roam(i + 60, t, room);
          ion.position.set(
            x,
            0.35 + ((i * 7) % 16) * 0.135 + 0.06 * Math.sin(t + i),
            z,
          );
        });
        top(t, step > 0);
        low(t, step > 0);
      };
    }
    const layer = kit.group([0, 1.5, 0], inside);
    kit.liquid(layer, 1.45, "#F2B705", 1.15, 0.36);
    const water = crowd(kit, "water", 20, inside);
    const oil = crowd(kit, "oil", 14, inside);
    const top = sample(
      kit,
      [2.5, 2.75, 0],
      ["oil", "oil", "oil", "oil"],
      "Top: only oil",
      INK.oil,
      [0, 2],
    );
    const low = sample(
      kit,
      [2.5, 0.75, 0],
      ["water", "water", "water", "water", "water", "water"],
      "Bottom: only water",
      "#0284C7",
      [0, 2],
    );
    const arrows = [
      kit.arrow([0.3, 2.3, 0.2], [1.6, 2.7, 0.1], INK.oil, 0.03),
      kit.arrow([0.3, 0.8, 0.2], [1.6, 0.75, 0.1], "#0284C7", 0.03),
    ];
    kit.label("Oil", [-2.6, 2.2, 0.9], { tone: INK.oil });
    kit.label("Water", [-2.6, 0.8, 0.9], { tone: "#0284C7" });
    kit.label("Border between 2 phases", [-1.35, 1.52, 1.5], {
      steps: [0, 2],
      tone: "#C0222E",
    });
    kit.label("Oil drops, not dissolved", [-1.35, 3.7, 0], { steps: [1] });
    const shake = follower(0, 1.6);
    return ({ t, dt, step }) => {
      const mixed = shake(step === 1 ? 1 : 0, dt);
      float(water, t, { r: 1.25, low: 0.2, high: 1.35 });
      oil.forEach((item, i) => {
        const calm = roam(i + 90, t, { r: 1.2, low: 1.7, high: 2.5 });
        const wild = roam(i + 90, t * 2.2, { r: 1.2, low: 0.25, high: 2.5 });
        item.position.set(
          calm[0],
          calm[1] + (wild[1] - calm[1]) * mixed,
          calm[2],
        );
        item.rotation.z = 0.3 * Math.sin(t + i * 2);
      });
      inside.rotation.z = mixed * 0.07 * Math.sin(t * 14);
      layer.scale.y = 1 - 0.12 * mixed * Math.abs(Math.sin(t * 7));
      arrows.forEach((arrow) => {
        arrow.visible = step !== 1;
      });
      top(t, step !== 1);
      low(t, step !== 1);
    };
  },
};

export default function HomogeneousHeterogeneous() {
  return <Stage lab={lab} about={ABOUT["homogeneous-hetrogeneous"]} />;
}
