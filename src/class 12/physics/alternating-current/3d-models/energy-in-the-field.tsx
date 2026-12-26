"use client";

import React from "react";
import { INK, num, plot, Stage, vector, type Lab } from "../../shared/lab";
import { currentCoil } from "../../shared/coils";

const lab: Lab = {
  title: "Fill the Coil with Energy",
  badge: "U = ½ L I²",
  view: { position: [0.6, 3.1, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Current I",
      unit: "A",
      min: 0,
      max: 4,
      step: 0.1,
      initial: 1,
    },
    {
      id: "l",
      label: "Self inductance L",
      unit: "H",
      min: 0.5,
      max: 2,
      step: 0.1,
      initial: 1,
    },
  ],
  readouts: (v) => [
    ["Flux linked φ = LI", `${num(v.l * v.i, 2)} Wb`],
    ["Energy ½LI²", `${num(0.5 * v.l * v.i ** 2, 2)} J`],
  ],
  modes: [
    {
      id: "fill",
      label: "Strip by strip",
      steps: [
        {
          title: "Raise the current a little",
          text: "A growing current meets a back emf. The source must do work against it. Each small step dI costs one thin strip of energy.",
          equation: "dw = L I dI",
          set: { i: 1, l: 1 },
        },
        {
          title: "Every next strip is taller",
          text: "The larger the current already is, the more work the next step needs.",
          set: { i: 2 },
        },
        {
          title: "The area is the energy",
          text: "All the strips together make a triangle: half of base times height.",
          equation: "U = ½ × I × LI = ½LI²",
          set: { i: 4 },
        },
        {
          title: "Half the current",
          text: "Only a quarter of the energy is left. The other cubes have gone back to the source.",
          equation: "U ∝ I²",
          set: { i: 2 },
        },
        {
          title: "A larger inductance",
          text: "The same current stores twice the energy when L is twice as large.",
          equation: "U ∝ L",
          set: { i: 2, l: 2 },
        },
      ],
      legend: [
        [INK.gold, "Energy, one cube = 0.5 J"],
        [INK.magnetic, "Magnetic field"],
        [INK.current, "Current"],
      ],
      takeaway:
        "The work done on the growing current is stored in the magnetic field of the coil.",
    },
  ],
  build(kit) {
    kit.shadow(-1.9, 0, 4.6, 2.6);
    const X = -1.9;
    const Y = 2.2;
    const coil = currentCoil(kit, [X, Y, 0], 0.98, 3, 8, { count: 26 });
    const field = [-0.62, -0.31, 0, 0.31, 0.62].map((y) => ({
      y,
      draw: vector(kit, INK.magnetic, 0.035),
    }));
    const cubes = Array.from({ length: 32 }, (_, i) => {
      const cube = kit.box(
        [0.2, 0.2, 0.2],
        kit.material(i % 2 ? INK.gold : "#F7C95C"),
        [X - 1.05 + (i % 8) * 0.3, Y - 0.45 + Math.floor(i / 8) * 0.3, 0.1],
      );
      cube.userData.lift = 0.3;
      return { cube, size: 0 };
    });
    const graph = plot(
      kit,
      [0.95, 0.9, 0],
      2.9,
      2.6,
      ["Current (A)", "Flux LI (Wb)"],
      [0, 4.2],
      [0, 8.4],
    );
    const line = graph.curve(INK.magnetic, 0.045);
    const strips = Array.from({ length: 40 }, (_, k) => {
      const mesh = kit.box(
        [(2.9 / 4.2) * 0.1 - 0.008, 1, 0.06],
        kit.material(k % 2 ? INK.gold : "#F7C95C"),
        [0, 0, 0],
        graph.group,
      );
      mesh.userData.lift = -0.4;
      return { from: k * 0.1, mesh };
    });
    const dot = graph.dot(INK.current, 0.13);
    const tag = kit.label("", [X, 3.75, 0], { tone: INK.gold });
    let shown = 0;
    return ({ dt, t, v }) => {
      shown += (v.i - shown) * Math.min(1, dt * 3);
      const energy = 0.5 * v.l * shown ** 2;
      coil.run(dt, shown * 0.035, shown > 0.05);
      field.forEach(({ y, draw }) => {
        const reach = 0.3 + (shown / 4) * 1.35;
        draw(
          [X - reach, Y + y, -0.25],
          [X + reach, Y + y, -0.25],
          shown > 0.08,
        );
      });
      cubes.forEach((item, i) => {
        const wanted = Math.min(1, Math.max(0, energy / 0.5 - i));
        item.size += (wanted - item.size) * Math.min(1, dt * 7);
        item.cube.visible = item.size > 0.03;
        item.cube.scale.setScalar(Math.max(0.01, item.size));
        item.cube.rotation.y = 0.4 + Math.sin(t * 0.8 + i) * 0.12;
      });
      line((x) => v.l * x, v.l.toFixed(2));
      strips.forEach(({ from, mesh }) => {
        const x = from + 0.05;
        const [px, py] = graph.place(x, v.l * x);
        mesh.visible = from < shown - 0.02;
        mesh.scale.y = Math.max(0.01, py);
        mesh.position.set(px, py / 2, -0.06);
      });
      dot(shown, v.l * shown);
      tag(`U = ${num(energy, 2)} J`);
    };
  },
};

export default function EnergyInTheField() {
  return <Stage lab={lab} />;
}
