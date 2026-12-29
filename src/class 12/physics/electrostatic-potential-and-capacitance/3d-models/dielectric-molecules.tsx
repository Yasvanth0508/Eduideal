"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  noise,
  num,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";

const field = {
  id: "e",
  label: "Applied field",
  unit: "×",
  min: 0,
  max: 1,
  step: 0.05,
  initial: 0,
};
const lab: Lab = {
  title: "Molecules in an Electric Field",
  badge: "Polar and non-polar",
  view: { position: [0.3, 3, 9], target: [0, 2.05, 0] },
  controls: [field],
  readouts: ({ e }, mode) => [
    [
      "Dipole moment of one molecule",
      mode === "polar"
        ? "always there"
        : e < 0.03
          ? "zero"
          : `induced: ${num(e, 2)}`,
    ],
    [
      "Total for the whole piece",
      e < 0.03 ? "zero" : `${num(e * 100, 0)} % of what is shown at full field`,
    ],
  ],
  modes: [
    {
      id: "nonpolar",
      label: "Non-polar",
      steps: [
        {
          title: "Both centres together",
          text: "In H₂, N₂, O₂, CO₂ and CH₄ the centre of the positive charge lies exactly on the centre of the negative charge. There is no dipole.",
          set: { e: 0 },
        },
        {
          title: "The field pulls them apart",
          text: "Positive centres shift along the field and negative clouds shift against it. Each molecule becomes a small dipole.",
          set: { e: 0.6 },
        },
        {
          title: "All in one direction",
          text: "These induced dipoles all point along the field, so the whole piece has a dipole moment.",
          set: { e: 1 },
        },
      ],
      legend: [
        [INK.positive, "Centre of positive charge"],
        [INK.negative, "Centre of negative charge"],
        [INK.voltage, "Dipole moment"],
        [INK.field, "Applied field"],
      ],
      takeaway:
        "A non-polar molecule has a dipole moment only while a field stretches it.",
    },
    {
      id: "polar",
      label: "Polar",
      steps: [
        {
          title: "Born as dipoles",
          text: "In H₂O, HCl and NH₃ the two centres are always apart. Heat turns the molecules in all directions, so the total is zero.",
          set: { e: 0 },
        },
        {
          title: "The field lines them up",
          text: "Each dipole feels a torque towards the field. Heat still shakes it.",
          set: { e: 0.5 },
        },
        {
          title: "Stronger field, better order",
          text: "More and more dipoles point along the field and the total grows.",
          set: { e: 1 },
        },
      ],
      legend: [
        [INK.positive, "Positive end"],
        [INK.negative, "Negative end"],
        [INK.field, "Applied field"],
      ],
      takeaway:
        "Polar molecules already have dipoles. The field only turns them into line.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.2, 2.4);
    kit.box(
      [5.9, 3, 1.1],
      kit.material("#BAE6FD", { opacity: 0.2 }),
      [0, 2.1, -0.1],
    );
    const polar = mode === "polar";
    const items = Array.from({ length: 15 }, (_, i) => {
      const group = kit.group([
        -2.3 + (i % 5) * 1.15,
        1.15 + Math.floor(i / 5) * 0.95,
        0,
      ]);
      const cloud = kit.mesh(
        new THREE.SphereGeometry(0.38, 24, 16),
        kit.material(polar ? "#E2E8F0" : "#93C5FD", { opacity: 0.42 }),
        [0, 0, 0],
        group,
      );
      const plus = kit.ion("+", INK.positive, 0.15, group);
      const minus = kit.ion("−", INK.negative, 0.15, group);
      return {
        group,
        cloud,
        plus,
        minus,
        start: noise(i, 5) * Math.PI * 2 - Math.PI,
      };
    });
    const arrows = [0, 1, 2].map(() => vector(kit, INK.field, 0.045));
    kit.label("Field E", [0, 4.15, 0], { tone: INK.field });
    const total = vector(kit, INK.voltage, 0.075);
    kit.label("Total dipole moment", [0, 0.12, 0.6], { tone: INK.voltage });
    return ({ t, v }) => {
      arrows.forEach((draw, i) => {
        const size = 0.2 + v.e * 2.8;
        draw(
          [-size, 3.8, -0.2 + i * 0.2],
          [size, 3.8, -0.2 + i * 0.2],
          v.e > 0.03 && i === 1,
        );
      });
      let sum = 0;
      items.forEach(({ group, cloud, plus, minus, start }, i) => {
        if (polar) {
          // More field leaves less room for the random angle.
          const open = 1 - clamp(v.e) * 0.88;
          group.rotation.z =
            start * open +
            Math.sin(t * 2.4 + i * 1.9) * 0.22 * (1 - v.e * 0.55);
          plus.position.x = 0.2;
          minus.position.x = -0.2;
          sum += Math.cos(group.rotation.z);
        } else {
          const gap = 0.02 + v.e * 0.2;
          plus.position.set(gap, 0, 0.12);
          minus.position.set(-gap, 0, 0.1);
          cloud.scale.set(1 + v.e * 0.22, 1 - v.e * 0.08, 1);
          sum += v.e;
        }
      });
      const share = polar
        ? v.e < 0.02
          ? 0
          : sum / items.length
        : sum / items.length;
      total([-share * 1.6, 0.42, 0.5], [share * 1.6, 0.42, 0.5]);
    };
  },
};

export default function DielectricMolecules() {
  return <Stage lab={lab} />;
}
