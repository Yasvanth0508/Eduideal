"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, plot, Stage, vector, type Lab } from "../../shared/lab";

const VS = 100; // potential at the surface
const potential = (mode: string, x: number) =>
  x > 1 ? VS / x : mode === "metal" ? VS : (VS / 2) * (3 - x * x);
const field = (mode: string, x: number) =>
  x > 1 ? 1 / (x * x) : mode === "metal" ? 0 : x;
const probe = {
  id: "x",
  label: "Distance from the centre",
  unit: "× R",
  min: 0,
  max: 3,
  step: 0.05,
  initial: 2.5,
};

const lab: Lab = {
  title: "Inside Two Charged Spheres",
  badge: "V = kQ / r outside",
  view: { position: [0.3, 3, 9.3], target: [0, 1.95, 0] },
  controls: [probe],
  readouts: ({ x }, mode) => [
    ["Potential", `${num(potential(mode, x) / VS, 2)} × V_S`],
    ["Electric field", `${num(field(mode, x), 2)} × E_S`],
    ["Region", x < 0.98 ? "inside" : x > 1.02 ? "outside" : "on the surface"],
  ],
  modes: [
    {
      id: "metal",
      label: "Conducting sphere",
      steps: [
        {
          title: "Charge sits on the skin",
          text: "In a conductor the extra charges push each other to the surface. Walk in from outside with the green probe.",
          set: { x: 2.5 },
        },
        {
          title: "At the surface",
          text: "Outside, the sphere acts like a point charge at its centre. At the surface the potential reaches kQ/R.",
          equation: "V_S = kQ / R",
          set: { x: 1 },
        },
        {
          title: "Inside: no field",
          text: "The field is zero, so no work is needed to move the probe. The potential keeps its surface value.",
          equation: "V = kQ / R (constant)",
          set: { x: 0.4 },
        },
      ],
      legend: [
        [INK.positive, "Charge"],
        ["#16A34A", "Probe"],
        [INK.voltage, "Potential"],
        [INK.field, "Electric field"],
      ],
      takeaway:
        "Inside a charged conductor E is zero and V is constant, not zero.",
    },
    {
      id: "solid",
      label: "Insulating sphere",
      steps: [
        {
          title: "Charge fills the volume",
          text: "In an insulator the charges cannot move. Here they are spread evenly through the whole ball.",
          set: { x: 2.5 },
        },
        {
          title: "Outside: the same rule",
          text: "From outside nobody can tell the two spheres apart.",
          equation: "V = kQ / r",
          set: { x: 1.3 },
        },
        {
          title: "Inside: still climbing",
          text: "Inside, a field remains, so the potential keeps rising towards the centre.",
          equation: "V = (kQ / 2R)(3 − r²/R²)",
          set: { x: 0.5 },
        },
        {
          title: "Highest at the centre",
          text: "At the centre the field is zero and the potential is one and a half times the surface value.",
          equation: "V_C = 3 V_S / 2",
          set: { x: 0 },
        },
      ],
      legend: [
        [INK.positive, "Charge"],
        ["#16A34A", "Probe"],
        [INK.voltage, "Potential"],
        [INK.field, "Electric field"],
      ],
      takeaway:
        "In a uniformly charged insulating sphere V is highest at the centre: 1.5 times the surface value.",
    },
  ],
  build(kit, mode) {
    const R = 1;
    const X = -2.7;
    const Y = 2.35;
    kit.shadow(X, 0, 3, 2.2);
    kit.cylinder(0.09, Y - R, kit.material("#94A3B8"), [X, (Y - R) / 2, 0]);
    kit.cylinder(0.5, 0.1, kit.material(INK.dark), [X, 0.05, 0]);
    const metal = mode === "metal";
    const ball = kit.mesh(
      new THREE.SphereGeometry(R, 32, 22),
      kit.material(metal ? "#A9B7C6" : "#F2C6A0", { opacity: 0.4 }),
      [X, Y, 0],
    );
    ball.renderOrder = 1;
    const count = metal ? 26 : 34;
    for (let i = 0; i < count; i++) {
      // Golden spiral: evenly spaced points on a sphere.
      const up = 1 - (2 * (i + 0.5)) / count;
      const turn = i * 2.39996;
      const flat = Math.sqrt(1 - up * up);
      const reach = metal ? R : R * Math.cbrt(((i * 0.618 + 0.5) % 1) * 0.92);
      const dot = kit.ion("+", INK.positive, 0.095);
      dot.position.set(
        X + Math.cos(turn) * flat * reach,
        Y + up * reach,
        Math.sin(turn) * flat * reach,
      );
    }
    const walker = kit.ion("", "#16A34A", 0.16);
    const arrow = vector(kit, INK.field, 0.06);
    const line = kit.cylinder(0.018, 3, kit.material("#94A3B8"), [
      X + 1.5,
      Y,
      0.02,
    ]);
    line.rotation.z = Math.PI / 2;
    const graph = plot(
      kit,
      [0.85, 0.75, 0],
      3,
      2.75,
      ["Distance r / R", "Potential V"],
      [0, 3],
      [0, 160],
    );
    graph.curve(INK.voltage, 0.055)((x) => potential(mode, x));
    graph.curve(INK.field, 0.028)((x) => field(mode, x) * 90);
    const [edge] = graph.place(1, 0);
    kit.box(
      [0.03, 2.75, 0.03],
      kit.material("#CBD5E1"),
      [edge, 1.37, -0.05],
      graph.group,
    );
    kit.label("Surface", [edge, 0.22, 0.1], { parent: graph.group });
    const dot = graph.dot("#16A34A", 0.15);
    const tag = kit.label("", [0, 0.42, 0], {
      parent: walker,
      tone: INK.voltage,
    });
    return ({ v }) => {
      const x = X + v.x * R;
      walker.position.set(x, Y, 0.1);
      const e = field(mode, v.x);
      arrow([x, Y - 0.35, 0.3], [x + e * 1.1, Y - 0.35, 0.3], e > 0.05);
      dot(v.x, potential(mode, v.x));
      tag(`${num(potential(mode, v.x) / VS, 2)} V_S`.replace("V_S", "Vₛ"));
    };
  },
};

export default function ChargedSpheres() {
  return <Stage lab={lab} />;
}
