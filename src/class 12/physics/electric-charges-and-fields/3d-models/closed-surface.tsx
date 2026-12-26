"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  arrowCloud,
  CH,
  charged,
  directions,
  fieldAt,
  fieldLines,
  follow,
  plus,
  size,
  times,
} from "../../shared/charges";
import { swarm } from "../../shared/nuclei";

const O: V3 = [0, 2.15, 0];
const LINES = 24;
/** Radius of the closed surface in a direction. `b` bends the sphere. */
const reach = ([x, y, z]: V3, b: number, r: number) => {
  const a = Math.atan2(z, x);
  return (
    r *
    (1 +
      b *
        (0.3 * Math.sin(3 * a + 0.6) * Math.sqrt(Math.max(0, 1 - y * y)) +
          0.24 * Math.sin(4 * y + 1.1) +
          0.12 * Math.cos(2 * a)))
  );
};

const lab: Lab = {
  title: "The Closed Surface",
  badge: "φ = q / ε₀",
  night: "storm",
  view: { position: [0.7, 3.6, 8.5], target: [0, 2.1, 0] },
  controls: [
    {
      id: "b",
      label: "Bend the surface",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 0,
      display: (value) =>
        value < 0.05 ? "sphere" : value > 0.7 ? "potato" : "dented",
      modes: ["inside"],
    },
    {
      id: "r",
      label: "Size of the surface",
      min: 0.7,
      max: 1.6,
      step: 0.05,
      initial: 1.1,
      modes: ["inside", "proof"],
    },
    {
      id: "x",
      label: "Move the charge",
      min: 0,
      max: 2.8,
      step: 0.1,
      initial: 2.6,
      modes: ["outside"],
    },
  ],
  readouts: (v, mode) =>
    mode === "inside"
      ? [
          ["Lines that go out", String(LINES)],
          ["Total flux", "q/ε₀, always the same"],
        ]
      : mode === "outside"
        ? [["Total flux", v.x < 1.3 ? "q/ε₀" : "zero"]]
        : [
            ["Area 4πr²", `${num((v.r / 0.8) ** 2, 2)} × A₀`],
            ["Field E", `${num((0.8 / v.r) ** 2, 2)} × E₀`],
            ["Area × field", "1 × E₀A₀"],
          ],
  modes: [
    {
      id: "inside",
      label: "Charge inside",
      steps: [
        {
          title: "A sphere round a charge",
          text: "24 lines start at the charge. Each one passes through the sphere exactly once, from the inside to the outside.",
          set: { b: 0, r: 1.1 },
        },
        {
          title: "A larger sphere",
          text: "The same 24 lines pass through the larger sphere. The size does not matter.",
          set: { b: 0, r: 1.6 },
        },
        {
          title: "Any shape",
          text: "Bend the surface as you like. All 24 lines still have to go out. The flux depends only on the charge inside.",
          equation: "φ = q / ε₀",
          set: { b: 1, r: 1.25 },
        },
      ],
      legend: [
        [CH.plus, "Charge q"],
        [CH.total, "Lines leave the surface"],
        [CH.surface, "Closed surface"],
      ],
      takeaway: "The total flux is q/ε₀ for every shape and size.",
    },
    {
      id: "outside",
      label: "Charge outside",
      steps: [
        {
          title: "Outside",
          text: "Now the charge stands beside the surface. Every line that enters also leaves again. In and out cancel.",
          equation: "φ = 0",
          set: { x: 2.6 },
        },
        {
          title: "Move it inside",
          text: "As soon as the charge is inside, no line enters any more. All lines only leave.",
          equation: "φ = q / ε₀",
          set: { x: 0.3 },
        },
      ],
      legend: [
        [CH.plus, "Line enters"],
        [CH.total, "Line leaves"],
      ],
      takeaway: "Charges outside give no total flux.",
    },
    {
      id: "proof",
      label: "The proof",
      steps: [
        {
          title: "E and dS are parallel",
          text: "On a sphere round the charge the field is the same everywhere. It stands at right angles on the surface.",
          equation: "φ = E × 4πr²",
          set: { r: 0.8 },
        },
        {
          title: "Make r larger",
          text: "At twice the radius the area is 4 times larger, but the field is 4 times weaker. The product does not change.",
          equation: "(1/4πε₀) q/r² × 4πr² = q/ε₀",
          set: { r: 1.6 },
        },
      ],
      legend: [
        [CH.surface, "Gaussian surface"],
        [CH.field, "Field E on the surface"],
      ],
      takeaway:
        "Area grows as r² and the field falls as 1/r². The radius cancels.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 3.4);
    const ball = charged(kit, 0.28);
    ball.set(4);
    ball.group.position.set(...O);
    const skin = kit.material("#C79BFF", { opacity: 0.2 });
    const shell = kit.mesh(new THREE.SphereGeometry(1, 44, 30), skin, O);
    shell.userData.silhouette = true;
    shell.userData.lift = 2.6;
    const rest = shell.geometry.getAttribute("position").array.slice();
    const wires = new THREE.LineSegments(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({
        color: "#E8D9FF",
        transparent: true,
        opacity: 0.5,
      }),
    );
    wires.position.set(...O);
    kit.root.add(wires);
    let shaped = "";
    const shape = (b: number, r: number) => {
      const key = `${b.toFixed(2)}|${r.toFixed(2)}`;
      if (key === shaped) return;
      shaped = key;
      const geometry = new THREE.SphereGeometry(1, 44, 30);
      const spots = geometry.getAttribute("position");
      for (let i = 0; i < spots.count; i++) {
        const way: V3 = [rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]];
        spots.setXYZ(i, ...times(way, reach(way, b, r)));
      }
      geometry.computeVertexNormals();
      shell.geometry.dispose();
      shell.geometry = geometry;
      // Circles of latitude and longitude show the shape.
      const points: number[] = [];
      const place = (la: number, lo: number): V3 => {
        const way: V3 = [
          Math.cos(la) * Math.cos(lo),
          Math.sin(la),
          Math.cos(la) * Math.sin(lo),
        ];
        return times(way, reach(way, b, r));
      };
      for (let k = 0; k < 40; k++) {
        const [u, w] = [(k / 40) * Math.PI * 2, ((k + 1) / 40) * Math.PI * 2];
        for (const la of [-0.9, -0.45, 0, 0.45, 0.9])
          points.push(...place(la, u), ...place(la, w));
        for (const lo of [0, 0.79, 1.57, 2.36])
          points.push(...place(u, lo), ...place(w, lo));
      }
      wires.geometry.dispose();
      wires.geometry = new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(points, 3),
      );
    };
    const ways = directions(LINES);
    if (mode === "proof") {
      const many = directions(46);
      const cloud = arrowCloud(kit, many.length, undefined, 0.022);
      kit.label("Gaussian surface", [2.3, 3.7, 0], { tone: CH.surface });
      return ({ t, v }) => {
        shape(0, v.r);
        many.forEach((way, i) => {
          const share = (0.8 / v.r) ** 2;
          cloud(
            i,
            plus(O, times(way, v.r)),
            way,
            1.25 * share * (1 + 0.05 * Math.sin(t * 4 + i)),
            share,
          );
        });
      };
    }
    const lines = fieldLines(kit, LINES, { heads: 3 });
    const marks = swarm(kit, LINES * 2, 0.085);
    if (mode === "inside") {
      const word = kit.label("", [0, 4.4, 0], { tone: CH.total });
      lines.draw("inside", () =>
        ways.map((way) =>
          Array.from({ length: 12 }, (_, k) =>
            plus(O, times(way, 0.3 + (k / 11) * 2.35)),
          ),
        ),
      );
      return ({ t, v }) => {
        shape(v.b, v.r);
        lines.flow(t * 0.16);
        ways.forEach((way, i) => {
          marks.paint(i, CH.total);
          const at = plus(O, times(way, reach(way, v.b, v.r)));
          marks.put(i, ...at, 1 + 0.3 * Math.sin(t * 4 + i));
          marks.put(i + LINES, 0, 0, 0, 0);
        });
        word(`${LINES} lines go out`);
      };
    }
    const R = 1.25;
    const centre: V3 = [-0.7, O[1], 0];
    shape(0, R);
    shell.position.set(...centre);
    wires.position.set(...centre);
    const word = kit.label("", [-0.7, 4.3, 0]);
    let hits: { at: V3; out: boolean }[] = [];
    return ({ t, v }) => {
      const at: V3 = [centre[0] + v.x, O[1], 0];
      ball.group.position.set(...at);
      const inside = v.x < R;
      lines.draw(v.x.toFixed(2), () => {
        hits = [];
        const list = directions(LINES).map((way) => {
          // More lines towards the surface, so the effect is easy to see.
          const lean: V3 = inside
            ? way
            : [way[0] * 0.75 - 0.75, way[1] * 0.75, way[2] * 0.75];
          const length = size(lean) || 1;
          return follow(
            (p) => fieldAt([{ q: 1, at }], p),
            plus(at, times(lean, 0.3 / length)),
            1,
            (p) =>
              Math.abs(p[0]) > 3.8 ||
              p[1] < 0.1 ||
              p[1] > 4.4 ||
              Math.abs(p[2]) > 2.4,
            0.06,
            130,
          );
        });
        for (const path of list)
          for (let k = 1; k < path.length; k++) {
            const far = (p: V3) => size(plus(p, times(centre, -1))) - R;
            const [a, b] = [far(path[k - 1]), far(path[k])];
            if (a * b < 0) hits.push({ at: path[k], out: b > 0 });
          }
        return list;
      });
      lines.flow(t * 0.16);
      for (let i = 0; i < LINES * 2; i++) {
        const hit = hits[i];
        if (!hit) {
          marks.put(i, 0, 0, 0, 0);
          continue;
        }
        marks.paint(i, hit.out ? CH.total : CH.plus);
        marks.put(i, ...hit.at, 1 + 0.25 * Math.sin(t * 4 + i));
      }
      const out = hits.filter((hit) => hit.out).length;
      const into = hits.length - out;
      word(`in: ${into}   out: ${out}`);
      skin.opacity = 0.16 + 0.06 * smooth(clamp(inside ? 1 : 0));
    };
  },
};

export default function ClosedSurface() {
  return <Stage lab={lab} />;
}
