"use client";

import React from "react";
import * as THREE from "three";
import {
  column,
  INK,
  mixColor,
  noise,
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { E_TONE, string } from "../../shared/waves";

const lab: Lab = {
  title: "Water Molecules on the Dance Floor",
  badge: "2.45 GHz",
  view: { position: [0.6, 3.2, 9.1], target: [0, 2, 0] },
  controls: [
    {
      id: "p",
      label: "Power of the oven",
      unit: "%",
      min: 0,
      max: 100,
      step: 10,
      initial: 100,
    },
    {
      id: "d",
      label: "Dish",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["oven"],
      display: (value) => (value > 0.5 ? "metal" : "porcelain"),
    },
  ],
  readouts: (v, mode) =>
    mode === "inside"
      ? [
          ["Frequency", "2.45 GHz"],
          ["The field turns round", "4.9 thousand million times per second"],
          ["Wavelength c/ν", "12.2 cm"],
        ]
      : [
          [
            "Dish",
            v.d > 0.5
              ? "metal: reflects the waves"
              : "porcelain: lets the waves pass",
          ],
          ["Water in the food", "takes the energy"],
        ],
  modes: [
    {
      id: "inside",
      label: "Inside the food",
      steps: [
        {
          title: "Molecules with two ends",
          text: "A water molecule has a positive side at the hydrogen atoms and a negative side at the oxygen atom. The oven is still off.",
          set: { p: 0 },
        },
        {
          title: "The field turns them",
          text: "The electric field of the microwave pulls at both ends. As it changes its direction all the time, the molecules turn to and fro.",
          equation: "ν ≈ 2.45 GHz",
          set: { p: 60 },
        },
        {
          title: "Bumping into neighbours",
          text: "The turning molecules push the other molecules of the food. All of them move faster: the food gets hot wherever it contains water.",
          set: { p: 100 },
        },
      ],
      legend: [
        ["#D9363E", "Oxygen, negative side"],
        ["#F8FAFC", "Hydrogen, positive side"],
        ["#D6A25E", "Other molecules of the food"],
        [E_TONE, "Electric field of the microwave"],
      ],
      takeaway:
        "Microwaves give their energy to the water molecules. Dry things stay cool.",
    },
    {
      id: "oven",
      label: "Which dish?",
      steps: [
        {
          title: "Porcelain",
          text: "The magnetron sends waves into the oven. They pass through porcelain and are absorbed by the food.",
          set: { p: 100, d: 0 },
        },
        {
          title: "Metal",
          text: "Metal reflects the waves, so the food below the rim stays cold. Charges gather at the edges and jump over as sparks. This is dangerous!",
          set: { p: 100, d: 1 },
        },
      ],
      legend: [
        [E_TONE, "Microwaves"],
        [INK.heat, "Hot food"],
        [INK.gold, "Sparks"],
      ],
      takeaway: "Use porcelain or glass in a microwave oven, never metal.",
    },
  ],
  build(kit, mode) {
    if (mode === "oven") {
      kit.shadow(0, 0, 7.4, 3.4);
      const shell = kit.material("#94A3B8");
      kit.box([5.6, 0.14, 2.4], shell, [-0.3, 0.45, 0]);
      const roof = kit.box([5.6, 0.14, 2.4], shell, [-0.3, 3.85, 0]);
      roof.userData.lift = -0.4;
      kit.box([0.14, 3.3, 2.4], shell, [-3.05, 2.15, 0]);
      kit.box(
        [5.4, 3.3, 0.1],
        kit.material("#CBD5E1"),
        [-0.3, 2.15, -1.2],
      ).userData.lift = -3;
      kit.box([1.35, 3.54, 2.4], kit.material("#475569"), [3, 2.15, 0]);
      kit.label("Magnetron", [3, 4.2, 0]);
      const eye = kit.cylinder(0.3, 0.3, kit.metal(INK.copper), [2.2, 2.9, 0]);
      eye.rotation.z = Math.PI / 2;
      const table = kit.cylinder(
        1.25,
        0.07,
        kit.material("#DCEBF7", { opacity: 0.6 }),
        [-0.75, 0.75, 0],
      );
      const dish = kit.group([-0.75, 0.8, 0]);
      const glaze = kit.material("#F8FAFC", { side: THREE.DoubleSide });
      const profile = [
        [0.001, 0.05],
        [0.55, 0.05],
        [0.8, 0.3],
        [0.95, 0.62],
      ].map(([x, y]) => new THREE.Vector2(x, y));
      kit.mesh(new THREE.LatheGeometry(profile, 44), glaze, [0, 0, 0], dish);
      const soup = kit.material("#FCD34D");
      const top = kit.mesh(
        new THREE.CircleGeometry(0.86, 40),
        soup,
        [0, 0.5, 0],
        dish,
      );
      top.rotation.x = -Math.PI / 2;
      for (let i = 0; i < 7; i++) {
        const a = i * 0.9;
        const bit = kit.ion("", i % 2 ? "#22C55E" : "#F97316", 0.12, dish);
        bit.position.set(Math.cos(a) * 0.5, 0.52, Math.sin(a) * 0.5);
      }
      const waves = Array.from({ length: 4 }, (_, i) => ({
        go: string(kit, E_TONE, 0.035),
        back: string(kit, E_TONE, 0.035),
        x: -1.35 + i * 0.4,
      }));
      const steam = Array.from({ length: 7 }, () =>
        kit.ion("", "#E2E8F0", 0.09),
      );
      const sparks = Array.from({ length: 5 }, () =>
        string(kit, INK.gold, 0.028),
      );
      const heat = column(kit, [-3.75, 0.7, 0.4], 2.5, INK.heat, 0.2);
      kit.label("Food", [-3.7, 3.5, 0.4], { tone: INK.heat });
      const word = kit.label("", [-0.5, 0.12, 1.3], { tone: INK.heat });
      let warm = 0;
      return ({ dt, t, v }) => {
        const metal = v.d > 0.5;
        const power = v.p / 100;
        table.rotation.y = dish.rotation.y = t * 0.5;
        glaze.color.copy(mixColor("#F8FAFC", "#94A3B8", metal ? 1 : 0));
        const goal = power * (metal ? 0.12 : 1);
        warm += (goal - warm) * Math.min(1, dt * 0.55);
        soup.color.copy(mixColor("#FCD34D", "#F2590D", warm));
        heat(0.08 + warm * 0.9);
        waves.forEach(({ go, back, x }, i) => {
          // From the magnetron down to the food.
          const from: V3 = [2.05, 2.9, 0];
          const to: V3 = [x, 1.32, (i - 1.5) * 0.24];
          const line = (a: V3, b: V3, shift: number) =>
            Array.from({ length: 61 }, (_, k): V3 => {
              const u = k / 60;
              const s = Math.sin(u * 26 - shift) * 0.13;
              return [
                a[0] + (b[0] - a[0]) * u + s * 0.4,
                a[1] + (b[1] - a[1]) * u + s,
                a[2] + (b[2] - a[2]) * u,
              ];
            });
          go.draw(line(from, to, t * 8), power > 0.05);
          back.draw(
            line(
              [x - 0.1, 1.45, (i - 1.5) * 0.24],
              [-2.75 + i * 0.3, 3.55, (i - 1.5) * 0.3],
              t * 8,
            ),
            metal && power > 0.05,
          );
        });
        steam.forEach((puff, i) => {
          const u = (t * 0.4 + i / 7) % 1;
          puff.visible = warm > 0.35;
          puff.position.set(
            -0.75 + Math.sin(i * 2.2 + u * 5) * 0.4,
            1.45 + u * 1.5,
            Math.cos(i * 1.7) * 0.3,
          );
          puff.scale.setScalar(Math.max(0.01, (1 - u) * warm));
        });
        sparks.forEach((spark, i) => {
          const beat = Math.floor(t * 7) + i;
          const a = noise(beat, 3) * Math.PI * 2;
          const x = -0.75 + Math.cos(a) * 0.95;
          const z = Math.sin(a) * 0.95;
          spark.draw(
            Array.from({ length: 7 }, (_, k): V3 => [
              x +
                Math.cos(a) * k * 0.09 +
                (noise(beat * 7 + k, 5) - 0.5) * 0.16,
              1.42 + k * 0.09 + (noise(beat * 5 + k, 9) - 0.5) * 0.12,
              z,
            ]),
            metal && power > 0.05 && noise(beat, 17) > 0.45,
          );
        });
        word(
          metal
            ? "Metal: sparks and cold food"
            : warm > 0.5
              ? "Porcelain: food gets hot"
              : "",
        );
      };
    }
    kit.shadow(-0.8, 0, 6.4, 3);
    const field = [-3.3, -2.05, -0.8, 0.45, 1.7].map((x) => ({
      x,
      draw: vector(kit, E_TONE, 0.05),
    }));
    const cells = Array.from({ length: 24 }, (_, i) => ({
      x: -3.35 + (i % 6) * 1.02,
      y: 0.95 + Math.floor(i / 6) * 0.82,
      water: (i + Math.floor(i / 6)) % 2 === 0,
    }));
    const waters = cells
      .filter(({ water }) => water)
      .map(({ x, y }, i) => {
        const group = kit.group([x, y, 0]);
        kit.ion("O", "#D9363E", 0.22, group);
        for (const side of [-1, 1]) {
          const a = side * 0.91;
          const h = kit.ion("H", "#F1F5F9", 0.135, group, "#334155");
          h.position.set(Math.sin(a) * 0.27, Math.cos(a) * 0.27, 0.06);
        }
        return {
          group,
          x,
          y,
          start: noise(i, 4) * Math.PI * 2,
          angle: noise(i, 4) * Math.PI * 2,
        };
      });
    const others = cells
      .filter(({ water }) => !water)
      .map(({ x, y }, i) => {
        const group = kit.group([x, y, 0]);
        for (let k = 0; k < 3; k++)
          kit.mesh(
            new THREE.SphereGeometry(0.17, 16, 12),
            kit.material("#D6A25E"),
            [(k - 1) * 0.2, k % 2 ? 0.09 : -0.05, 0],
            group,
          );
        return { group, x, y, tilt: noise(i, 9) * 3 };
      });
    const heat = column(kit, [3.35, 0.7, 0], 2.7, INK.heat, 0.27);
    const tag = kit.label("", [3.35, 3.8, 0], { tone: INK.heat });
    const word = kit.label("", [-0.8, 4.25, 0], { tone: E_TONE });
    let phase = 0;
    let warm = 0;
    return ({ dt, t, v }) => {
      const power = v.p / 100;
      phase += dt * 3.1;
      const level = Math.sin(phase) * power;
      field.forEach(({ x, draw }) =>
        draw(
          [x + 0.12, 2.18 - level * 1.55, -0.55],
          [x + 0.12, 2.18 + level * 1.55, -0.55],
          Math.abs(level) > 0.06,
        ),
      );
      warm += (power - warm) * Math.min(1, dt * 0.45);
      const jiggle = 0.012 + warm * 0.075;
      waters.forEach((water, i) => {
        // The hydrogen side is positive, so it turns towards the field.
        const goal = level > 0 ? 0 : Math.PI;
        const gap = Math.atan2(
          Math.sin(goal - water.angle),
          Math.cos(goal - water.angle),
        );
        water.angle +=
          power > 0.03
            ? gap * Math.min(1, dt * (2 + Math.abs(level) * 5))
            : Math.sin(t * 0.8 + i) * 0.003;
        water.group.rotation.z =
          -water.angle + Math.sin(t * 9 + i * 2) * jiggle * 2;
        water.group.position.set(
          water.x + Math.sin(t * 13 + i * 1.9) * jiggle,
          water.y + Math.cos(t * 11 + i * 2.7) * jiggle,
          0,
        );
      });
      others.forEach((other, i) => {
        other.group.position.set(
          other.x + Math.sin(t * 12 + i * 2.3) * jiggle * 1.2,
          other.y + Math.cos(t * 14 + i) * jiggle * 1.2,
          0,
        );
        other.group.rotation.z = other.tilt + Math.sin(t * 8 + i) * jiggle * 4;
      });
      heat(0.1 + warm * 0.85);
      tag(`${num(20 + warm * 75, 0)} °C`);
      word(
        power < 0.03
          ? "Oven off"
          : level > 0
            ? "Field upwards: hydrogen side up"
            : "Field downwards: hydrogen side down",
      );
    };
  },
};

export default function MicrowaveOven() {
  return <Stage lab={lab} />;
}
