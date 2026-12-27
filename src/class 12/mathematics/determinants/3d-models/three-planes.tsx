"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { flats } from "./controls";

const TONES = ["#2563EB", "#F97316", "#16A34A"];
/** Planes ax + by + cz = d */
const PLANES = {
  point: {
    list: [
      [1, -1, 1, 4],
      [2, 1, -3, 0],
      [1, 1, 1, 2],
    ],
    names: ["x − y + z = 4", "2x + y − 3z = 0", "x + y + z = 2"],
    size: 4.6,
  },
  gap: {
    list: [
      [3, -1, -2, 2],
      [0, 2, -1, -1],
      [3, -5, 0, 3],
    ],
    names: ["3x − y − 2z = 2", "2y − z = −1", "3x − 5y = 3"],
    size: 4.6,
  },
};
const vec = (list: number[]) => new THREE.Vector3(list[0], list[1], list[2]);
/** Point of the line p ∩ q that is nearest to the point (0, 0, 0). */
function crossing(p: number[], q: number[]) {
  const way = vec(p).cross(vec(q));
  const spot = vec(q)
    .cross(way)
    .multiplyScalar(p[3])
    .add(way.clone().cross(vec(p)).multiplyScalar(q[3]))
    .divideScalar(way.lengthSq());
  return { way: way.normalize(), spot };
}
export const lab: Lab = {
  title: "Three Planes",
  badge: "one point or no point",
  sky: SKY,
  view: { position: [4.6, 5.4, 9], target: [0, 1.9, 0] },
  ...connect(flats),
  modes: [
    {
      id: "point",
      label: "One solution",
      steps: [
        {
          title: "One equation, one plane",
          text: "All points that fit x − y + z = 4 form a flat plane.",
          set: { point: 1 },
        },
        {
          title: "Two planes",
          text: "Two planes cross in a straight line. The points of this line fit both equations.",
          set: { point: 2 },
        },
        {
          title: "Three planes",
          text: "The third plane cuts this line in one point.",
          equation: "|A| = 10 ≠ 0",
          set: { point: 3 },
        },
        {
          title: "The solution",
          text: "Only this point lies on all three planes.",
          equation: "x = 2, y = −1, z = 1",
          set: { point: 4 },
        },
      ],
      legend: TONES.map((tone, i) => [tone, PLANES.point.names[i]]),
      takeaway: "|A| ≠ 0 means: the planes meet in exactly one point.",
    },
    {
      id: "gap",
      label: "No solution",
      steps: [
        {
          title: "The first two planes",
          text: "They cross in a straight line, as before.",
          set: { gap: 2 },
        },
        {
          title: "The third plane",
          text: "It does not cut this line. It is parallel to it.",
          equation: "|A| = 0",
          set: { gap: 3 },
        },
        {
          title: "A tunnel",
          text: "Each two planes have a line in common, but the three lines are parallel. The planes form a tunnel.",
          equation: "(adj A) B ≠ O: no solution",
          set: { gap: 4 },
        },
      ],
      legend: TONES.map((tone, i) => [tone, PLANES.gap.names[i]]),
      takeaway:
        "No point lies on all three planes. The system is inconsistent.",
    },
  ],
  build(kit, mode) {
    const spec = PLANES[mode as keyof typeof PLANES] ?? PLANES.point;
    const { list, size } = spec;
    const lift = mode === "gap" ? 1.5 : 2.3;
    const pairs = [
      [0, 1],
      [1, 2],
      [0, 2],
    ].map(([i, j]) => crossing(list[i], list[j]));
    // The third plane lies flat. We look along the first line.
    const up = vec(list[2]).normalize();
    const middle = new THREE.Vector3();
    let scale = 1;
    let depth: THREE.Vector3;
    if (mode === "gap") {
      depth = pairs[0].way.clone();
      for (const { spot } of pairs) middle.add(spot);
      middle.divideScalar(3);
      const high = up.dot(pairs[0].spot) - list[2][3] / vec(list[2]).length();
      if (high < 0) up.negate();
      scale = 1.9 / Math.abs(high);
    } else {
      middle.set(2, -1, 1);
      depth = vec(list[1]).normalize().cross(up).normalize();
    }
    const right = up.clone().cross(depth).normalize();
    const turned = (d: THREE.Vector3) =>
      new THREE.Vector3(d.dot(right), d.dot(up), d.dot(depth));
    const put = (p: THREE.Vector3) => {
      const at = turned(p.clone().sub(middle)).multiplyScalar(scale);
      at.y += lift;
      return at;
    };
    kit.shadow(0, 0, 7, 7);
    const flat = list.map((plane, i) => {
      const normal = vec(plane);
      const far = (normal.dot(middle) - plane[3]) / normal.lengthSq();
      const foot = put(middle.clone().addScaledVector(normal, -far));
      const holder = kit.group(foot.toArray() as V3);
      const face = turned(normal).normalize();
      // One edge of every plane follows the depth.
      const side = new THREE.Vector3(0, 0, 1);
      if (Math.abs(face.z) > 0.8) side.set(1, 0, 0);
      const across = side.clone().cross(face).normalize();
      const along = face.clone().cross(across).normalize();
      holder.quaternion.setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(across, along, face),
      );
      kit.mesh(
        new THREE.PlaneGeometry(size, size),
        kit.material(TONES[i], { opacity: 0.5, side: THREE.DoubleSide }),
        [0, 0, 0],
        holder,
      );
      const rim = kit.material(TONES[i]);
      for (const s of [-1, 1]) {
        kit.box([size, 0.05, 0.05], rim, [0, (s * size) / 2, 0], holder);
        kit.box([0.05, size, 0.05], rim, [(s * size) / 2, 0, 0], holder);
      }
      return holder;
    });
    /** Lines where two planes cross. */
    const lines = pairs.map(({ way, spot }) => {
      const near = spot
        .clone()
        .addScaledVector(way, middle.clone().sub(spot).dot(way));
      const group = kit.group(put(near).toArray() as V3);
      group.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        turned(way).normalize(),
      );
      kit.cylinder(
        0.055,
        size * 0.98,
        kit.material("#0F172A"),
        [0, 0, 0],
        group,
      );
      return group;
    });
    const ball = kit.mesh(
      new THREE.SphereGeometry(0.2, 32, 22),
      kit.material("#C0222E", { clearcoat: 1 }),
      [0, lift, 0],
    );
    const point = kit.label(
      mode === "gap" ? "no common point" : "(2, −1, 1)",
      mode === "gap" ? [0, 1.45, 2.4] : [0, lift + 0.62, 0],
      { tone: "#C0222E" },
    );
    return ({ v }) => {
      const now = v[mode] ?? 0;
      flat.forEach((holder, i) => {
        const t = Math.min(1, Math.max(0, (now - i) / 0.8));
        holder.visible = t > 0.01;
        holder.scale.setScalar(Math.max(0.001, t * t * (3 - 2 * t)));
      });
      lines.forEach((line, i) => {
        line.visible = i === 0 ? now > 1.8 : now > 2.9;
      });
      const end = Math.min(1, Math.max(0, (now - 3) / 0.6));
      ball.visible = mode !== "gap" && end > 0;
      ball.scale.setScalar(Math.max(0.001, end));
      point(
        end > 0.5 ? (mode === "gap" ? "no common point" : "(2, −1, 1)") : "",
      );
    };
  },
};
export default function ThreePlanes() {
  return <Stage lab={lab} />;
}
export const Point = pictureOf(lab, "point");
export const Gap = pictureOf(lab, "gap");
