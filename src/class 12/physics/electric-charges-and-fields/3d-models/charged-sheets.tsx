"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import { arrowCloud, CH } from "../../shared/charges";
import { swarm } from "../../shared/nuclei";

const Y = 2.15;
const DOTS = 48;

const lab: Lab = {
  title: "Charged Sheets",
  badge: "E = σ / 2ε₀",
  night: "storm",
  view: { position: [3, 3.7, 8.1], target: [0, 2.1, 0] },
  controls: [
    {
      id: "s",
      label: "Surface charge density σ",
      unit: "nC/m²",
      min: 2,
      max: 10,
      step: 1,
      initial: 6,
      modes: ["one"],
    },
    {
      id: "d",
      label: "Distance of the ends from the sheet",
      min: 0.5,
      max: 2,
      step: 0.1,
      initial: 1,
      modes: ["one"],
    },
    {
      id: "a",
      label: "σ₁ of the left sheet",
      unit: "nC/m²",
      min: -8,
      max: 8,
      step: 1,
      initial: 6,
      modes: ["two"],
    },
    {
      id: "b",
      label: "σ₂ of the right sheet",
      unit: "nC/m²",
      min: -8,
      max: 8,
      step: 1,
      initial: 3,
      modes: ["two"],
    },
  ],
  readouts: (v, mode) => {
    const unit = 1e-9 / (2 * 8.854e-12);
    return mode === "one"
      ? [["Field on both sides", `${num(v.s * unit, 0)} N/C`]]
      : [
          ["Region I", `${num(-(v.a + v.b) * unit, 0)} N/C`],
          ["Region II, between", `${num((v.a - v.b) * unit, 0)} N/C`],
          ["Region III", `${num((v.a + v.b) * unit, 0)} N/C`],
        ];
  },
  modes: [
    {
      id: "one",
      label: "One sheet",
      steps: [
        {
          title: "A large charged sheet",
          text: "The field stands at right angles on the sheet and points away on both sides. Its strength is the same everywhere.",
          set: { s: 6, d: 1 },
        },
        {
          title: "Push a cylinder through",
          text: "The lines run along the curved side, so it has no flux. They pass straight through the two ends.",
          equation: "φ = EA + EA = 2EA",
          set: { s: 6, d: 1 },
        },
        {
          title: "Charge inside",
          text: "Only the green charges on the area A lie inside the cylinder.",
          equation: "2EA = σA / ε₀ → E = σ / 2ε₀",
          set: { s: 6, d: 1 },
        },
        {
          title: "Move the ends away",
          text: "Make the cylinder longer. The charge inside does not change, so the field does not change either. It does not depend on the distance.",
          set: { s: 6, d: 2 },
        },
      ],
      legend: [
        [CH.plus, "Charge on the sheet"],
        [CH.surface, "Gaussian cylinder"],
        [CH.field, "Electric field"],
      ],
      takeaway: "The field of a large sheet is the same at every distance.",
    },
    {
      id: "two",
      label: "Two sheets",
      steps: [
        {
          title: "Two positive sheets",
          text: "Each sheet makes its own field on both sides: orange from the left sheet, purple from the right one. In between they work against each other.",
          equation: "E(II) = (σ₁ − σ₂) / 2ε₀",
          set: { a: 6, b: 3 },
        },
        {
          title: "Equal sheets",
          text: "With equal densities the field between the sheets is zero.",
          set: { a: 5, b: 5 },
        },
        {
          title: "Plus and minus",
          text: "With +σ and −σ the fields add up between the sheets and cancel outside. This is a parallel plate capacitor.",
          equation: "E(II) = σ / ε₀, outside 0",
          set: { a: 5, b: -5 },
        },
      ],
      legend: [
        [CH.force, "Field of the left sheet"],
        [CH.surface, "Field of the right sheet"],
        [CH.total, "Total field"],
      ],
      takeaway:
        "Opposite sheets: field σ/ε₀ between them and no field outside.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.6, 3.2);
    const sheet = (x: number) => {
      const paint = kit.material("#C9D6E6", {
        opacity: 0.3,
        side: THREE.DoubleSide,
      });
      const plane = kit.box([0.05, 3.5, 3.3], paint, [x, Y, 0]);
      plane.userData.silhouette = true;
      const dots = swarm(kit, DOTS, 0.085);
      return (sigma: number, lit?: (y: number, z: number) => boolean) => {
        const n = Math.round((Math.abs(sigma) / 10) * DOTS);
        for (let i = 0; i < DOTS; i++) {
          // Evenly spread seats for every number of charges.
          const u = (i * 0.7548777 + 0.5) % 1;
          const w = (i * 0.5698403 + 0.5) % 1;
          const [y, z] = [(u - 0.5) * 3.2, (w - 0.5) * 3];
          dots.paint(
            i,
            lit?.(y, z) ? CH.total : sigma < 0 ? CH.minus : CH.plus,
          );
          dots.put(i, x + 0.04, Y + y, z, i < n ? 1 : 0);
        }
      };
    };
    if (mode === "two") {
      const X = 1.2;
      const left = sheet(-X);
      const right = sheet(X);
      const spots = [-2.5, 0, 2.5];
      const arrows = spots.map(() =>
        [CH.force, CH.surface, CH.total].map((color, k) =>
          vector(kit, color, k === 2 ? 0.075 : 0.045),
        ),
      );
      const zero = spots.map((x) => {
        const group = kit.group([x, Y - 0.62, 1.85]);
        const write = kit.label("", [0, 0, 0], {
          parent: group,
          tone: CH.total,
        });
        return write;
      });
      ["I", "II", "III"].forEach((name, i) =>
        kit.label(name, [spots[i], 4.25, 0]),
      );
      kit.label("σ₁", [-X, 4.2, 0]);
      kit.label("σ₂", [X, 4.2, 0]);
      return ({ v }) => {
        left(v.a);
        right(v.b);
        const k = 0.115;
        spots.forEach((x, i) => {
          const one = v.a * k * (i === 0 ? -1 : 1);
          const two = v.b * k * (i === 2 ? 1 : -1);
          const sum = one + two;
          const line = (
            draw: ReturnType<typeof vector>,
            e: number,
            y: number,
          ) =>
            draw(
              [x - e / 2, y, 1.85],
              [x + e / 2, y, 1.85],
              Math.abs(e) > 0.05,
            );
          line(arrows[i][0], one, Y + 0.72);
          line(arrows[i][1], two, Y + 0.38);
          line(arrows[i][2], clamp(sum, -1.7, 1.7), Y - 0.15);
          zero[i](Math.abs(sum) < 0.05 ? "E = 0" : "");
        });
      };
    }
    const draw = sheet(0);
    const R = 0.72;
    const body = kit.mesh(
      new THREE.CylinderGeometry(R, R, 1, 44, 1, true),
      kit.material("#C79BFF", { opacity: 0.24, side: THREE.DoubleSide }),
      [0, Y, 0],
    );
    body.rotation.z = Math.PI / 2;
    body.userData.lift = 1.8;
    const ends = [-1, 1].map((side) => {
      const group = kit.group([side, Y, 0]);
      const disc = kit.mesh(
        new THREE.CircleGeometry(R, 40),
        kit.material("#C79BFF", { opacity: 0.4, side: THREE.DoubleSide }),
        [0, 0, 0],
        group,
      );
      disc.rotation.y = Math.PI / 2;
      const edge = kit.mesh(
        new THREE.TorusGeometry(R, 0.02, 6, 48),
        new THREE.MeshBasicMaterial({ color: "#E8D9FF" }),
        [0, 0, 0],
        group,
      );
      edge.rotation.y = Math.PI / 2;
      return { group, side };
    });
    const COLS = 5;
    const ROWS = 5;
    const DEEP = 3;
    const cloud = arrowCloud(kit, COLS * ROWS * DEEP * 2, undefined, 0.018);
    const name = kit.label("", [0, 4.35, 0]);
    return ({ t, v, step }) => {
      const shown = step > 0;
      body.visible = shown;
      body.scale.y = v.d * 2;
      ends.forEach(({ group, side }) => {
        group.visible = shown;
        group.position.x = side * v.d;
      });
      draw(v.s, (y, z) => step >= 2 && Math.hypot(y, z) < R);
      const length = clamp(v.s * 0.062, 0.12, 0.62);
      for (let i = 0; i < COLS * ROWS * DEEP * 2; i++) {
        const side = i % 2 ? 1 : -1;
        const k = Math.floor(i / 2);
        const col = k % COLS;
        const row = Math.floor(k / COLS) % ROWS;
        const deep = Math.floor(k / (COLS * ROWS));
        const run = ((t * 0.25 + (row + deep) * 0.17) % 1) * 0.1;
        const at: V3 = [
          side * (0.28 + col * 0.72 + run),
          Y + (row - 2) * 0.7,
          (deep - 1) * 1.05,
        ];
        cloud(i, at, [side, 0, 0], length, 0.35 + v.s * 0.06);
      }
      name(step === 3 ? "Same field near and far" : "σ is the same everywhere");
    };
  },
};

export default function ChargedSheets() {
  return <Stage lab={lab} />;
}
