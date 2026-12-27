"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Kit, type Lab } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { along } from "../../shared/tex-function";
import { roads } from "./controls";

interface Road {
  pieces: { f: string; from: number; to: number }[];
  x: [number, number];
  y: [number, number];
}
const ROADS: Record<keyof typeof roads, Road> = {
  cliff: {
    pieces: [
      { f: "2x+3", from: -1.6, to: 2 },
      { f: "2x-3", from: 2, to: 5 },
    ],
    x: [-1.6, 5],
    y: [-2.4, 11],
  },
  hole: {
    pieces: [
      { f: "x-5", from: -9, to: -5.12 },
      { f: "x-5", from: -4.88, to: 3 },
    ],
    x: [-9, 3],
    y: [-17, 2],
  },
  ramp: {
    pieces: [
      { f: "5", from: -1, to: 2 },
      { f: "21", from: 10, to: 13 },
    ],
    x: [-1, 13],
    y: [-4, 30],
  },
};
const [LONG, HIGH, DEEP] = [9.4, 3.6, 1.7];
/** A small car. The place is where the wheels touch the road. */
function car(kit: Kit) {
  const group = kit.group();
  const red = kit.material("#C0222E", { clearcoat: 1 });
  kit.box([0.95, 0.2, 0.5], red, [0, 0.24, 0], group);
  kit.box(
    [0.5, 0.2, 0.44],
    kit.material("#BFDBFE", { clearcoat: 1 }),
    [-0.04, 0.43, 0],
    group,
  );
  kit.box([0.5, 0.03, 0.46], red, [-0.04, 0.54, 0], group);
  const wheels = [-0.3, 0.3].flatMap((x) =>
    [-0.26, 0.26].map((z) => {
      const wheel = kit.group([x, 0.13, z], group);
      const tyre = kit.cylinder(
        0.13,
        0.09,
        kit.material("#1E293B"),
        [0, 0, 0],
        wheel,
      );
      tyre.rotation.x = Math.PI / 2;
      kit.box([0.2, 0.05, 0.1], kit.metal("#CBD5E1"), [0, 0, 0], wheel);
      return wheel;
    }),
  );
  return { group, wheels };
}
export const lab: Lab = {
  title: "The Broken Road",
  badge: "continuous = no gap",
  sky: SKY,
  view: { position: [1.6, 5.4, 11.8], target: [0.1, 1.5, 0] },
  ...connect(roads),
  modes: [
    {
      id: "cliff",
      label: "Cliff",
      steps: [
        {
          title: "From the left",
          text: "The road 2x + 3 comes to the height 7 at x = 2.",
          equation: "left limit = 7",
          set: { cliff: 1.6 },
        },
        {
          title: "From the right",
          text: "The road 2x − 3 begins at the height 1.",
          equation: "right limit = 1",
          set: { cliff: 2.6 },
        },
        {
          title: "Not continuous",
          text: "7 and 1 are different. The car would fall down.",
          equation: "7 ≠ 1",
          set: { cliff: 4 },
        },
      ],
      legend: [
        ["#2563EB", "left limit"],
        ["#7C3AED", "right limit"],
      ],
      takeaway:
        "Continuous means: left limit, right limit and value are equal.",
    },
    {
      id: "hole",
      label: "Hole",
      steps: [
        {
          title: "One stone is missing",
          text: "(x² − 25)/(x + 5) is the straight road x − 5. Only at x = −5 there is no value.",
          set: { hole: -7 },
        },
        {
          title: "Both sides fit",
          text: "Left and right the road comes to the height −10.",
          equation: "left limit = right limit = −10",
          set: { hole: -4 },
        },
        {
          title: "Still continuous",
          text: "−5 does not belong to the domain. So the function is continuous at every place of its domain.",
          set: { hole: 1 },
        },
      ],
      legend: [["#C0222E", "the missing place"]],
      takeaway: "We check continuity only at places of the domain.",
    },
    {
      id: "ramp",
      label: "Ramp",
      steps: [
        {
          title: "Two flat roads",
          text: "The left road has the height 5, the right road has the height 21. Between them is the ramp ax + b.",
          set: { ramp: 0.5 },
        },
        {
          title: "Tilt the ramp",
          text: "The ramp begins at the height 5. Its end must reach 21.",
          equation: "2a + b = 5",
          set: { ramp: 1.4 },
        },
        {
          title: "Closed",
          text: "With a = 2 and b = 1 the ramp fits on both sides.",
          equation: "10 · 2 + 1 = 21",
          set: { ramp: 2 },
        },
      ],
      legend: [["#F59E0B", "the ramp ax + b"]],
      takeaway: "Each place where two roads meet gives one equation.",
    },
  ],
  build(kit, mode) {
    const spec = ROADS[mode as keyof typeof ROADS] ?? ROADS.cliff;
    const { x: X, y: Y } = spec;
    const px = (x: number) => ((x - X[0]) / (X[1] - X[0]) - 0.5) * LONG;
    const py = (y: number) => ((y - Y[0]) / (Y[1] - Y[0])) * HIGH;
    kit.shadow(0, 0, LONG + 2.4, 4.6);
    const grass = kit.material("#6FB24F", { roughness: 0.9 });
    const street = kit.material("#475569", { roughness: 0.8 });
    const line = kit.material("#FDE68A");
    const slab = (
      points: [number, number][],
      thick: number,
      deep: number,
      material: THREE.Material,
      lift = 0,
    ) => {
      const shape = new THREE.Shape();
      points.forEach(([x, y], i) =>
        i ? shape.lineTo(x, y + lift) : shape.moveTo(x, y + lift),
      );
      [...points]
        .reverse()
        .forEach(([x, y]) => shape.lineTo(x, thick ? y + lift - thick : 0));
      shape.closePath();
      kit.mesh(
        new THREE.ExtrudeGeometry(shape, { depth: deep, bevelEnabled: false }),
        material,
        [0, 0, -deep / 2],
      );
    };
    for (const { f, from, to } of spec.pieces) {
      const at = along(f);
      const points = Array.from({ length: 25 }, (_, i): [number, number] => {
        const x = from + ((to - from) * i) / 24;
        return [px(x), py(at(x))];
      });
      slab(points, 0, DEEP, grass);
      slab(points, 0.05, 1.05, street, 0.06);
      slab(points, 0.02, 0.05, line, 0.075);
    }
    const { group, wheels } = car(kit);
    const flag = (
      x: number,
      y: number,
      text: string,
      tone: string,
      dx: number,
    ) => {
      const place = kit.group([px(x) + dx, py(y), 0.9]);
      kit.cylinder(0.03, 0.9, kit.metal("#94A3B8"), [0, 0.45, 0], place);
      kit.label(text, [0, 1.05, 0], { parent: place, tone });
    };
    const height = (v: number) => {
      const piece = spec.pieces.find(
        (p) => v >= p.from - 0.13 && v <= p.to + 0.13,
      )!;
      return along(piece.f)(v);
    };
    const drive = (v: number) => {
      const s = (X[1] - X[0]) / 300;
      const [a, b] = [Math.max(X[0], v - s), Math.min(X[1], v + s)];
      const slope = Math.atan2(py(height(b)) - py(height(a)), px(b) - px(a));
      group.position.set(px(v), py(height(v)) + 0.07, 0.24);
      group.rotation.z = Math.abs(slope) > 0.9 ? 0 : slope;
      for (const wheel of wheels) wheel.rotation.z = -px(v) / 0.13;
    };
    if (mode === "ramp") {
      const ramp = kit.group([px(2), py(5), 0]);
      const plank = kit.box(
        [1, 0.1, 1.25],
        kit.material("#F59E0B", { clearcoat: 1 }),
        [0.5, 0.01, 0],
        ramp,
      );
      const dash = kit.box([1, 0.02, 0.05], line, [0.5, 0.075, 0], ramp);
      const post = kit.cylinder(0.05, 1, kit.metal("#94A3B8"), [0, 0, 0]);
      const tell = kit.group();
      const words = kit.label("", [0, 0.55, 0.9], {
        parent: tell,
        tone: "#B45309",
      });
      flag(0.2, 5, "height 5", "#2563EB", 0);
      flag(12, 21, "height 21", "#7C3AED", 0);
      return ({ v }) => {
        const a = Math.abs((v.ramp ?? 0) - 2) < 0.04 ? 2 : (v.ramp ?? 0);
        const end = 8 * a + 5;
        const [dx, dy] = [px(10) - px(2), py(end) - py(5)];
        const long = Math.hypot(dx, dy);
        plank.scale.x = long;
        plank.position.x = long / 2;
        dash.scale.x = long;
        dash.position.x = long / 2;
        ramp.rotation.z = Math.atan2(dy, dx);
        const mid = (py(5) + py(end)) / 2;
        post.position.set((px(2) + px(10)) / 2, mid / 2, 0);
        post.scale.y = mid;
        tell.position.set(px(10), py(end), 0);
        words(
          a === 2
            ? "21: closed ✓"
            : `end of the ramp: ${(8 * a + 5).toFixed(1)}`,
        );
        group.position.set(px(0.6), py(5) + 0.07, 0.24);
      };
    }
    if (mode === "hole") {
      const ring = kit.mesh(
        new THREE.TorusGeometry(0.36, 0.05, 10, 36),
        kit.material("#C0222E", { clearcoat: 1 }),
        [px(-5), py(-10) + 0.1, 0],
      );
      ring.rotation.x = Math.PI / 2;
      kit.label("x = −5 is missing", [px(-5), py(-10) + 1.3, 0], {
        tone: "#C0222E",
      });
    } else {
      kit.box(
        [0.07, py(7) - py(1), 0.07],
        kit.material("#C0222E", { clearcoat: 1 }),
        [px(2), (py(7) + py(1)) / 2, 0.9],
      );
      flag(2, 7, "left limit 7", "#2563EB", -0.5);
      flag(2, 1, "right limit 1", "#7C3AED", 0.85);
    }
    return ({ v }) => drive(v[mode] ?? X[0]);
  },
};
export default function BrokenRoad() {
  return <Stage lab={lab} />;
}
export const Cliff = pictureOf(lab, "cliff");
export const Hole = pictureOf(lab, "hole");
export const Ramp = pictureOf(lab, "ramp");
