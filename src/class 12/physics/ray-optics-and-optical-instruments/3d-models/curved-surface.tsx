"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, type Lab } from "../../shared/lab";
import {
  along,
  angle,
  axis,
  beam,
  bend,
  crystal,
  dashes,
  deg,
  mark,
  RAY,
  sag,
  sparks,
  tag,
  toCircle,
  towards,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 30 cm. */
const UNIT = 30;
const POLE = -0.55;
const Y = 2.05;
const TOP = 1.15;
const BACK = 4;
const imageOf = (u: number, r: number, mu: number) =>
  mu / ((mu - 1) / r + 1 / u);

const lab: Lab = {
  title: "Refraction at a Curved Surface",
  badge: "μ₂/v − μ₁/u = (μ₂ − μ₁)/R",
  night: true,
  view: { position: [0.3, 3.1, 9.4], target: [0.1, 2, 0] },
  controls: [
    {
      id: "u",
      label: "Distance of the lamp",
      unit: "cm",
      min: 20,
      max: 110,
      step: 1,
      initial: 100,
    },
    {
      id: "r",
      label: "Radius of the surface",
      unit: "cm",
      min: 20,
      max: 60,
      step: 1,
      initial: 20,
      modes: ["image"],
    },
    {
      id: "m",
      label: "Refractive index of the glass",
      min: 1.3,
      max: 2,
      step: 0.05,
      initial: 1.5,
      modes: ["image"],
      display: (value) => num(value, 2),
    },
  ],
  readouts: (v, mode) => {
    const r = mode === "image" ? v.r : 40;
    const mu = mode === "image" ? v.m : 1.5;
    const at = imageOf(-v.u, r, mu);
    const far = Math.abs(at) > 900;
    return [
      ["u", `−${num(v.u, 0)} cm`],
      ["R", `+${num(r, 0)} cm`],
      [
        "v",
        far
          ? "very far away"
          : `${at > 0 ? "+" : "−"}${num(Math.abs(at), 0)} cm`,
      ],
      [
        "Image",
        far
          ? "at infinity"
          : at > 0
            ? "real, in the glass"
            : "virtual, in front",
      ],
    ];
  },
  modes: [
    {
      id: "image",
      label: "Where is the image?",
      steps: [
        {
          title: "The example of the lesson",
          text: "A lamp stands 100 cm in front of a round glass surface with R = 20 cm. The rays bend towards the normals and meet 100 cm inside the glass.",
          equation: "1.5/v = 0.5/20 − 1/100  →  v = 100 cm",
          set: { u: 100, r: 20, m: 1.5 },
        },
        {
          title: "A flatter surface",
          text: "With a larger radius the surface bends the rays less. They meet farther away.",
          set: { u: 100, r: 23, m: 1.5 },
        },
        {
          title: "Lamp near the surface",
          text: "Now the rays spread out so strongly that the glass cannot bring them together. Extended backwards they meet in front of the surface: a virtual image.",
          equation: "v negative → virtual image",
          set: { u: 25, r: 20, m: 1.5 },
        },
      ],
      legend: [
        [RAY.sun, "Rays from the lamp"],
        [RAY.violet, "Centre of curvature C"],
        [RAY.image, "Extended rays"],
      ],
      takeaway:
        "One round surface can already make an image. A lens has two such surfaces.",
    },
    {
      id: "angles",
      label: "See the angles",
      steps: [
        {
          title: "The normal goes to C",
          text: "The normal at the point N is the line to the centre of curvature C. The angle i lies between the ray and the normal in air, the angle r in the glass.",
          equation: "μ₁ sin i = μ₂ sin r",
          set: { u: 110 },
        },
        {
          title: "Exterior angles",
          text: "In the triangle N-O-C the angle i is the sum of the angles at O and C. In the triangle N-I-C the angle r is the difference of the angles at C and I. This gives the formula.",
          equation: "i = ∠NOM + ∠NCM,  r = ∠NCM − ∠NIM",
          set: { u: 110 },
        },
      ],
      legend: [
        [RAY.sun, "Ray of light"],
        [RAY.normal, "Normal through C"],
        [RAY.red, "Angle i"],
        [RAY.green, "Angle r"],
      ],
      takeaway:
        "For rays near the axis the angles are small, and Snell's law becomes μ₁ i = μ₂ r.",
    },
  ],
  build(kit, mode) {
    const close = mode === "angles";
    axis(kit, -4.4, 4.4, Y);
    const glass = crystal(kit, new THREE.BoxGeometry(1, 1, 1), [0, 0, 0], {
      opacity: 0.24,
      corner: 40,
    });
    const shape = (radius: number) => {
      const half = Math.min(TOP, radius * 0.96);
      const points = [new THREE.Vector2(0, 0)];
      for (let i = 1; i <= 12; i++) {
        const y = (half * i) / 12;
        points.push(new THREE.Vector2(y, sag(1 / radius, y)));
      }
      points.push(new THREE.Vector2(half, BACK - POLE));
      points.push(new THREE.Vector2(0, BACK - POLE));
      return new THREE.LatheGeometry(points, 36).rotateZ(-Math.PI / 2);
    };
    glass.group.position.set(POLE, Y, 0);
    const lamp = kit.group();
    kit.mesh(
      new THREE.SphereGeometry(0.11, 16, 12),
      new THREE.MeshBasicMaterial({ color: "#FFF3B8" }),
      [0, 0, 0],
      lamp,
    );
    kit.halo(RAY.sun, 1.1, [0, 0, 0], lamp);
    kit.cylinder(
      0.04,
      Y - 0.15,
      kit.metal("#64748B"),
      [0, -(Y + 0.1) / 2, -0.05],
      lamp,
    );
    const lampName = tag(kit, close ? "Lamp O" : "Lamp");
    const star = kit.halo("#FFFFFF", 0.8);
    star.userData.lift = 0.5;
    const imageName = tag(kit, close ? "Image I" : "Image", RAY.image);
    const pole = mark(kit, close ? "M" : "Pole");
    const centre = mark(kit, "C", RAY.violet);
    kit.label("Air", [-3.9, 3.7, 0]);
    kit.label("Glass", [3.3, 3.55, 0]);
    const heights = close ? [0.88] : [0.3, 0.16, -0.16, -0.3];
    const rays = heights.map((height) => ({
      height,
      line: beam(kit, RAY.sun, { parts: 2 }),
      run: sparks(kit, RAY.sun, 3, 0.24),
      extended: dashes(kit, RAY.image),
    }));
    const normal = dashes(kit, RAY.normal, { count: 44 });
    const arcs = [angle(kit, RAY.red, 0.022), angle(kit, RAY.green, 0.022)];
    const iName = tag(kit, "i", RAY.red);
    const rName = tag(kit, "r", RAY.green);
    const nName = tag(kit, "N");
    const corner = [
      angle(kit, RAY.sun, 0.018),
      angle(kit, RAY.violet, 0.018),
      angle(kit, RAY.image, 0.018),
    ];
    let built = -1;
    return ({ t, v, step }) => {
      const radius = (close ? 46 : v.r) / UNIT;
      const mu = close ? 1.5 : v.m;
      const u = close ? -3.1 : -v.u / UNIT;
      const key = Math.round(radius * 200);
      if (key !== built) {
        built = key;
        glass.reshape(shape(radius));
      }
      const from: P = [POLE + u, Y];
      const c: P = [POLE + radius, Y];
      lamp.position.set(from[0], Y, 0);
      lampName([from[0], Y + 0.45]);
      pole(POLE, Y);
      centre(c[0], Y);
      const goal = imageOf(u, radius, mu);
      rays.forEach(({ height, line, run, extended }, i) => {
        const y = clamp(height, -radius * 0.55, radius * 0.55);
        const aim: P = [POLE + sag(1 / radius, y), Y + y];
        const way = towards(from, aim);
        const hits = toCircle(from, way, c, radius);
        const hit = along(from, way, hits[0] ?? 1);
        const n = towards(c, hit);
        const d = bend(way, n, 1, mu) ?? way;
        const level = Math.abs(d[1]) > 1e-3 ? (Y - hit[1]) / d[1] : 99;
        const end = along(hit, d, (BACK - hit[0]) / d[0]);
        line([from, hit, end]);
        run([from, hit, end], t * 0.25 + i * 0.13);
        const virtual = level < 0 && !close;
        extended(hit, along(hit, d, Math.max(level, -4.2)), virtual);
        if (i) return;
        const at: P = close ? along(hit, d, level) : [POLE + goal, Y];
        const shown = Math.abs(at[0]) < BACK && Number.isFinite(goal);
        star.visible = shown;
        star.position.set(clamp(at[0], -4.4, 4.4), Y, 0.05);
        star.scale.setScalar(0.7 + 0.1 * Math.sin(t * 5));
        imageName([at[0], Y - 0.42], shown);
        if (!close) return;
        const far = along(c, n, radius + 0.95);
        normal(c, far);
        nName([hit[0] + 0.02, hit[1] + 0.3]);
        const out = deg(Math.atan2(n[1], n[0]));
        const back = deg(Math.atan2(-way[1], -way[0])) + 360;
        const inward = out + 180;
        const ahead = deg(Math.atan2(d[1], d[0])) + 360;
        arcs[0](
          hit,
          0.62,
          out,
          back > 180 ? (back > 360 ? back - 360 : back) : back,
        );
        arcs[1](hit, 0.75, Math.min(inward, ahead), Math.max(inward, ahead));
        iName(
          along(
            hit,
            towards(
              [0, 0],
              [
                Math.cos(((out + back) * Math.PI) / 360),
                Math.sin(((out + back) * Math.PI) / 360),
              ],
            ),
            0.92,
          ),
        );
        rName(
          along(
            hit,
            towards(
              [0, 0],
              [
                Math.cos(((inward + ahead) * Math.PI) / 360),
                Math.sin(((inward + ahead) * Math.PI) / 360),
              ],
            ),
            1.08,
          ),
        );
        const both = step === 1;
        corner[0](from, 0.8, 0, deg(Math.atan2(way[1], way[0])), both);
        corner[1](c, 0.5, out, 180, both);
        corner[2](at, 0.9, ahead - 180, 180, both);
      });
    };
  },
};

export default function CurvedSurface() {
  return <Stage lab={lab} />;
}
