"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, type Lab } from "../../shared/lab";
import {
  axis,
  beam,
  crystal,
  lensMiddle,
  lensShape,
  RAY,
  sparks,
  tag,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 10 cm, so a power of 1 D is 0.1 per unit. */
const HALF = 1.1;
const Y = 2.05;
const show = (value: number) =>
  `${value > 0.01 ? "+" : value < -0.01 ? "−" : ""}${num(Math.abs(value), 1)} D`;

const lab: Lab = {
  title: "Team of Lenses",
  badge: "P = P₁ + P₂",
  night: true,
  view: { position: [-1.1, 3.1, 9.3], target: [0.1, 2, 0] },
  controls: [
    {
      id: "a",
      label: "Power of lens 1",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 3,
      modes: ["add"],
      display: show,
    },
    {
      id: "b",
      label: "Power of lens 2",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 0,
      modes: ["add"],
      display: show,
    },
    {
      id: "e",
      label: "Eye",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["glasses"],
      display: (value) =>
        value ? "sees far things badly" : "sees near things badly",
    },
    {
      id: "g",
      label: "Spectacle lens",
      min: -3,
      max: 3,
      step: 0.5,
      initial: 0,
      modes: ["glasses"],
      display: (value) => (value ? show(value) : "none"),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "glasses") {
      const fault = v.e > 0.5 ? 1.5 : -1.5;
      const rest = fault + v.g;
      return [
        ["Power of the eye", v.e > 0.5 ? "too strong" : "too weak"],
        ["Power added by the lens", show(v.g)],
        ["Picture on the retina", Math.abs(rest) < 0.1 ? "sharp" : "blurred"],
      ];
    }
    const p = v.a + v.b;
    const f = (value: number) =>
      Math.abs(value) < 0.05
        ? "infinity"
        : `${value > 0 ? "+" : "−"}${num(100 / Math.abs(value), 0)} cm`;
    return [
      ["f₁ and f₂", `${f(v.a)}, ${f(v.b)}`],
      ["P = P₁ + P₂", show(p)],
      ["Focal length together", f(p)],
    ];
  },
  modes: [
    {
      id: "add",
      label: "Add the powers",
      steps: [
        {
          title: "One convex lens",
          text: "A lens of +3 D brings parallel light together at 33 cm.",
          equation: "f = 1/P = 1/3 m",
          set: { a: 3, b: 0 },
        },
        {
          title: "A second one in contact",
          text: "Put a lens of +2 D directly behind it. The first lens bends the light and the second bends it more. The focus comes nearer, to 20 cm.",
          equation: "P = 3 D + 2 D = 5 D",
          set: { a: 3, b: 2 },
        },
        {
          title: "Convex and concave",
          text: "A concave lens spreads the light and works against the convex lens. The team is weaker, and the focus moves away.",
          equation: "P = 5 D + (−2 D) = 3 D",
          set: { a: 5, b: -2 },
        },
        {
          title: "They cancel",
          text: "Equal and opposite powers give zero. The light leaves parallel, as if there were only a flat glass plate.",
          equation: "P = 4 D + (−4 D) = 0",
          set: { a: 4, b: -4 },
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.glass, "Lens 1"],
        ["#B9A6F5", "Lens 2"],
        [RAY.green, "Common focus"],
      ],
      takeaway:
        "In contact the powers are added with their signs. Focal lengths are not added.",
    },
    {
      id: "glasses",
      label: "Spectacles",
      steps: [
        {
          title: "An eye that is too strong",
          text: "In this eye the light meets in front of the retina. Far things look blurred.",
          set: { e: 1, g: 0 },
        },
        {
          title: "Take power away",
          text: "A concave lens spreads the light a little before it enters the eye. The eye and the lens together have the right power, and the picture is sharp.",
          equation: "P_eye + (−1.5 D) = right power",
          set: { e: 1, g: -1.5 },
        },
        {
          title: "An eye that is too weak",
          text: "Here the light would meet behind the retina, and the picture is blurred.",
          set: { e: 0, g: 0 },
        },
        {
          title: "Add power",
          text: "A convex lens helps the weak eye. The number on the prescription is the power of this lens in dioptre.",
          equation: "P_eye + 1.5 D = right power",
          set: { e: 0, g: 1.5 },
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.green, "Sharp on the retina"],
        [RAY.red, "Blurred on the retina"],
      ],
      takeaway:
        "Spectacles are the most common lens team: the lens and the eye add their powers.",
    },
  ],
  build(kit, mode) {
    axis(kit, -4.3, 4.4, Y);
    const heights = [0.8, 0.5, 0.2, -0.2, -0.5, -0.8];
    const rays = heights.map(() => ({
      line: beam(kit, RAY.sun, { parts: 3, radius: 0.018 }),
      run: sparks(kit, RAY.sun, 2, 0.22),
    }));
    const star = kit.halo("#9DFFC8", 0.7);
    star.userData.lift = 0.6;

    if (mode === "glasses") {
      const globe = kit.mesh(
        new THREE.SphereGeometry(1.62, 40, 28),
        kit.material("#E8EEF8", { opacity: 0.2 }),
        [1.75, Y, 0],
      );
      globe.renderOrder = 5;
      const RETINA = 3.32;
      const cup = kit.mesh(
        new THREE.TorusGeometry(1.6, 0.045, 8, 40, 1.7),
        kit.material("#E2557A"),
        [1.75, Y, 0],
      );
      cup.rotation.z = -0.85;
      const front = kit.mesh(
        new THREE.TorusGeometry(1.6, 0.03, 8, 30, 1.1),
        new THREE.MeshBasicMaterial({ color: "#CFE3FF" }),
        [1.75, Y, 0],
      );
      front.rotation.z = Math.PI - 0.55;
      for (const side of [1, -1]) {
        const iris = kit.box([0.07, 0.62, 0.5], kit.material("#2F8F5B"), [
          0.62,
          Y + side * 1.05,
          0,
        ]);
        iris.rotation.z = side * 0.35;
      }
      crystal(kit, lensShape(0.62, -0.62, 0.72), [0.75, Y, 0], {
        opacity: 0.4,
      });
      kit.label("Eye lens", [0.75, Y - 1.05, 0.4]);
      kit.label("Retina", [3.45, Y + 1.25, 0], { tone: "#E2557A" });
      const helper = crystal(kit, lensShape(0.1, -0.1, 0.95), [-1.35, Y, 0], {
        opacity: 0.38,
        color: "#B9A6F5",
      });
      const frame = kit.mesh(
        new THREE.TorusGeometry(0.98, 0.05, 8, 48),
        kit.metal("#D9A441"),
        [-1.35, Y, 0],
      );
      frame.rotation.y = Math.PI / 2;
      const helperName = tag(kit, "", "#B9A6F5");
      const patch = kit.halo("#FF8A7A", 0.6, [RETINA, Y, 0.05]);
      patch.userData.lift = 0.7;
      const result = tag(kit, "");
      let built = "";
      return ({ t, v }) => {
        const key = v.g.toFixed(2);
        if (key !== built) {
          built = key;
          // Curves are drawn stronger than they are, so the shape can be seen.
          helper.reshape(lensShape(v.g * 0.17, -v.g * 0.17, 0.95));
        }
        const wears = Math.abs(v.g) > 0.06;
        helper.group.visible = frame.visible = wears;
        helperName(
          [-1.35, Y + 1.35],
          wears,
          v.g > 0 ? "Convex lens" : "Concave lens",
        );
        const fault = v.e * 3 - 1.5;
        const rest = fault + v.g;
        heights.forEach((height, i) => {
          const y = height * 0.72;
          const bent = -y * v.g * 0.045;
          const atLens = y + bent * 2.1;
          // The two bends together give the full power at the retina.
          const focus = 2.57 / (1 + rest * 0.16);
          const slope = -atLens / focus;
          const end = 3.3 - 0.75;
          const path: P[] = [
            [-4.2, Y + y],
            [-1.35, Y + y],
            [0.75, Y + atLens],
            [0.75 + end, Y + atLens + slope * end],
          ];
          rays[i].line(path);
          rays[i].run(path, t * 0.3 + i * 0.1);
        });
        const blur = Math.min(1, Math.abs(rest) / 1.5);
        const sharp = blur < 0.08;
        star.visible = sharp;
        star.position.set(RETINA, Y, 0.1);
        patch.visible = !sharp;
        patch.scale.set(0.3 + blur * 0.35, 0.35 + blur * 0.75, 1);
        result([3.35, Y - 0.75], true, sharp ? "Sharp" : "Blurred");
      };
    }

    const lenses = [RAY.glass, "#B9A6F5"].map((color) =>
      crystal(kit, lensShape(0.1, -0.1, HALF), [0, Y, 0], {
        color,
        opacity: 0.4,
      }),
    );
    kit.cylinder(0.05, 0.62, kit.metal("#64748B"), [0, 0.55, 0]);
    kit.cylinder(0.42, 0.1, kit.metal("#475569"), [0, 0.2, 0]);
    const names = [tag(kit, "", RAY.glass), tag(kit, "", "#B9A6F5")];
    const focusName = tag(kit, "", RAY.green);
    const built = ["", ""];
    return ({ t, v }) => {
      const powers = [v.a, v.b];
      const widths = powers.map((p) =>
        Math.abs(p) < 0.1 ? 0 : lensMiddle(p / 10, -p / 10, HALF),
      );
      // The outer edges decide how close the two lenses can come.
      const edges = powers.map((p, i) =>
        widths[i] ? widths[i] - (p / 10) * HALF ** 2 : 0,
      );
      const touch =
        (Math.max(widths[0], edges[0]) + Math.max(widths[1], edges[1])) / 2;
      const nested =
        powers[0] * powers[1] < 0 ? (widths[0] + widths[1]) / 2 : touch;
      const places = [-nested / 2, nested / 2];
      lenses.forEach((lens, i) => {
        const key = powers[i].toFixed(2);
        if (key !== built[i]) {
          built[i] = key;
          lens.reshape(lensShape(powers[i] / 10, -powers[i] / 10, HALF));
        }
        const other = widths[1 - i] > 0;
        const x = other ? places[i] : 0;
        lens.group.position.x = x;
        lens.group.visible = widths[i] > 0;
        names[i](
          [x + (other ? (i ? 0.75 : -0.75) : 0), Y + 1.45],
          widths[i] > 0,
          `P${i ? "₂" : "₁"} = ${show(powers[i])}`,
        );
      });
      const total = (powers[0] + powers[1]) / 10;
      heights.forEach((height, i) => {
        const slope = -height * total;
        const reach = Math.min(
          4.3,
          slope < 0 ? (Y + height - 0.1) / -slope : 9,
          slope > 0 ? (4.25 - Y - height) / slope : 9,
        );
        const path: P[] = [
          [-4.2, Y + height],
          [0, Y + height],
          [reach, Y + height + slope * reach],
        ];
        rays[i].line(path);
        rays[i].run(path, t * 0.28 + i * 0.09);
      });
      const at = total > 0.05 ? 1 / total : 99;
      star.visible = at < 4.3;
      star.position.set(Math.min(at, 9), Y, 0.05);
      star.scale.setScalar(0.65 + 0.1 * Math.sin(t * 5));
      focusName(
        [clamp(at, 0, 4.3), Y - 0.42],
        at < 4.3,
        `F: ${num(at * 10, 0)} cm`,
      );
    };
  },
};

export default function TeamOfLenses() {
  return <Stage lab={lab} />;
}
