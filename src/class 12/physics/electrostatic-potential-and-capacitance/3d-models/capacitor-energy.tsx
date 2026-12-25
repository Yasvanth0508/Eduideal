"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  plot,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";

const C = 2; // µF
const lab: Lab = {
  title: "Energy Hidden in the Field",
  badge: "U = ½ QV",
  view: { position: [0.4, 3.1, 9.3], target: [0, 1.95, 0] },
  controls: [
    {
      id: "q",
      label: "Charge moved so far",
      unit: "µC",
      min: 0,
      max: 20,
      step: 1,
      initial: 2,
      modes: ["charge"],
    },
    {
      id: "e",
      label: "Field strength",
      unit: "×",
      min: 1,
      max: 3,
      step: 1,
      initial: 1,
      modes: ["density"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "density") {
      const e = Math.round(v.e);
      return [
        ["Field E", `${e} × 10⁶ V/m`],
        ["Energy density ½ ε₀E²", `${num(4.427 * e * e, 1)} J/m³`],
      ];
    }
    return [
      ["Voltage now, Q / C", `${num(v.q / C, 1)} V`],
      ["Energy stored", `${num((v.q * v.q) / (2 * C), 0)} µJ`],
      ["Battery gave Q × V", `${num((v.q * v.q) / C, 0)} µJ`],
    ];
  },
  modes: [
    {
      id: "charge",
      label: "Charging",
      steps: [
        {
          title: "The first charge is easy",
          text: "Move a small charge from the lower to the upper plate. The voltage is still tiny, so little work is needed.",
          equation: "dW = V dq",
          set: { q: 2 },
        },
        {
          title: "Every next one is harder",
          text: "The voltage has grown, so the same small charge needs more work. Each strip in the graph is the work for one step.",
          set: { q: 10 },
        },
        {
          title: "Add the strips",
          text: "All strips together make a triangle. Its area is the stored energy.",
          equation: "U = ½ QV = ½ CV² = Q² / 2C",
          set: { q: 20 },
        },
        {
          title: "Double the charge, four times the energy",
          text: "Compare 10 µC and 20 µC: 25 µJ against 100 µJ.",
          set: { q: 10 },
        },
      ],
      legend: [
        [INK.positive, "Positive charge"],
        [INK.negative, "Negative charge"],
        [INK.gold, "Work for one step"],
      ],
      takeaway:
        "The stored energy is half of Q × V, because the voltage grows from zero while the capacitor charges.",
    },
    {
      id: "density",
      label: "Energy density",
      steps: [
        {
          title: "Energy fills the space",
          text: "The energy sits in the field between the plates. Each gold cube shows the same amount of energy.",
          equation: "u = ½ ε₀E²",
          set: { e: 1 },
        },
        {
          title: "Double the field",
          text: "Every litre of space now holds four times the energy.",
          set: { e: 2 },
        },
        {
          title: "Three times the field",
          text: "Nine times the energy. It depends on the square of E.",
          set: { e: 3 },
        },
      ],
      legend: [
        [INK.field, "Electric field"],
        [INK.gold, "Energy in the same space"],
      ],
      takeaway:
        "Wherever there is an electric field, energy is stored: ½ ε₀E² in each cubic metre.",
    },
  ],
  build(kit, mode) {
    if (mode === "density") {
      kit.shadow(0, 0, 7, 3.6);
      kit.box(
        [5, 0.12, 2.4],
        kit.material(INK.positive, { opacity: 0.8 }),
        [0, 3.75, 0],
      );
      kit.box(
        [5, 0.12, 2.4],
        kit.material(INK.negative, { opacity: 0.8 }),
        [0, 0.65, 0],
      );
      const lines = Array.from({ length: 9 }, () =>
        vector(kit, INK.field, 0.03),
      );
      const paint = kit.material(INK.gold, { roughness: 0.4 });
      const shape = new THREE.BoxGeometry(0.42, 0.42, 0.42);
      const cubes = Array.from({ length: 9 }, () => ({
        mesh: kit.mesh(shape, paint),
        grown: 0,
      }));
      kit.box(
        [1.75, 1.75, 1.2],
        kit.material("#FDE68A", { opacity: 0.28 }),
        [0, 2.2, 0.3],
      );
      kit.label("Same volume of space", [0, 3.28, 0.9], { tone: INK.gold });
      return ({ dt, t, v }) => {
        const e = Math.round(v.e);
        lines.forEach((draw, i) => {
          const each = 3 * e;
          const x = i < each ? (i - (each - 1) / 2) * (4.6 / each) : 0;
          draw([x, 3.62, -0.75], [x, 0.8, -0.75], i < each);
        });
        const wanted = e * e;
        cubes.forEach((cube, i) => {
          cube.grown +=
            ((i < wanted ? 1 : 0) - cube.grown) * Math.min(1, dt * 4);
          cube.mesh.visible = cube.grown > 0.03;
          cube.mesh.scale.setScalar(Math.max(0.01, cube.grown));
          cube.mesh.position.set(
            ((i % 3) - 1) * 0.54,
            2.2 + (Math.floor(i / 3) - 1) * 0.54 + Math.sin(t * 2 + i) * 0.02,
            0.35,
          );
        });
      };
    }
    kit.shadow(-2, 0, 4.4, 2.8);
    const X = -2.1;
    kit.box([3, 0.12, 1.5], kit.material(INK.positive, { opacity: 0.8 }), [
      X,
      3.1,
      0,
    ]);
    kit.box([3, 0.12, 1.5], kit.material(INK.negative, { opacity: 0.8 }), [
      X,
      1.25,
      0,
    ]);
    const plus = Array.from({ length: 20 }, () =>
      kit.ion("+", INK.positive, 0.11),
    );
    const minus = Array.from({ length: 20 }, () =>
      kit.ion("−", INK.negative, 0.11),
    );
    const carrier = kit.ion("+", INK.gold, 0.17);
    const lift = vector(kit, INK.force, 0.05);
    kit.label("Work done by the battery", [X, 0.55, 0.8], { tone: INK.force });
    const graph = plot(
      kit,
      [0.75, 0.75, 0],
      3.05,
      2.75,
      ["Charge (µC)", "Voltage (V)"],
      [0, 20],
      [0, 10],
    );
    graph.curve(INK.voltage, 0.04)((q) => q / C);
    const strips = Array.from({ length: 10 }, (_, i) => {
      const height = ((i * 2 + 1) / 20) * 2.75;
      const strip = kit.box(
        [0.29, height, 0.05],
        kit.material(INK.gold),
        [(i + 0.5) * 0.305, height / 2, -0.03],
        graph.group,
      );
      strip.userData.lift = -0.3;
      return strip;
    });
    const dot = graph.dot(INK.current, 0.13);
    return ({ t, v }) => {
      const shown = Math.round(v.q);
      plus.forEach((ball, i) => {
        const x = X + ((i % 10) - 4.5) * 0.29;
        const z = i < 10 ? 0.35 : -0.35;
        ball.visible = minus[i].visible = i < shown;
        ball.position.set(x, 3.2, z);
        minus[i].position.set(x, 1.15, z);
      });
      const u = clamp(((t * 0.4) % 1.2) / 1);
      carrier.position.set(X + 1.75, 1.3 + u * 1.75, 0.5);
      const need = 0.25 + (v.q / 20) * 1.2;
      lift([X + 2.05, 1.6, 0.5], [X + 2.05, 1.6 + need, 0.5]);
      strips.forEach((strip, i) => (strip.visible = i < Math.round(v.q / 2)));
      dot(v.q, v.q / C);
    };
  },
};

export default function CapacitorEnergy() {
  return <Stage lab={lab} />;
}
