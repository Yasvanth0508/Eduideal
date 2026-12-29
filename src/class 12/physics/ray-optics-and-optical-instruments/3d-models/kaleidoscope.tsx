"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab } from "../../shared/lab";
import { candle, direction, rad, RAY, tag } from "../../shared/optics";

/** Directions of all images of an object at `at` degrees between two mirrors. */
function images(theta: number, at: number) {
  const found: number[] = [];
  const norm = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;
  for (const first of [0, 1]) {
    let angle = at;
    for (let k = 0; k < 14; k++) {
      const second = (k + first) % 2 === 1;
      const front = second
        ? Math.sin(rad(theta - angle))
        : Math.sin(rad(angle));
      if (front <= 1e-3) break;
      angle = norm(second ? 2 * theta - angle : -angle);
      if (!found.some((other) => Math.abs(norm(other - angle)) < 0.7))
        found.push(angle);
    }
  }
  return found;
}

const lab: Lab = {
  title: "Mirrors at an Angle",
  badge: "n = 360°/θ − 1",
  night: true,
  view: { position: [0, 7, 6.6], target: [0, 0.3, -0.1] },
  controls: [
    {
      id: "a",
      label: "Angle between the mirrors",
      unit: "°",
      min: 30,
      max: 120,
      step: 1,
      initial: 90,
    },
    {
      id: "p",
      label: "Place of the object",
      min: 0.2,
      max: 0.8,
      step: 0.05,
      initial: 0.5,
      modes: ["count"],
      display: (value) =>
        Math.abs(value - 0.5) < 0.01 ? "on the bisector" : "off the bisector",
    },
  ],
  readouts: (v, mode) => {
    const share = 360 / v.a;
    const whole = Math.abs(share - Math.round(share)) < 0.01;
    const list: [string, string][] = [
      ["360°/θ", num(share, 2)],
      [
        "This number is",
        whole ? (Math.round(share) % 2 ? "odd" : "even") : "not a whole number",
      ],
    ];
    if (mode === "count")
      list.push(["Images", String(images(v.a, v.a * v.p).length)]);
    return list;
  },
  modes: [
    {
      id: "count",
      label: "Count the images",
      steps: [
        {
          title: "Right angle",
          text: "Two mirrors meet at 90° and a candle stands between them. Each mirror shows one image. The third image, in the corner, is made by both mirrors together.",
          equation: "n = 360°/90° − 1 = 3",
          set: { a: 90, p: 0.5 },
        },
        {
          title: "Close the mirrors to 60°",
          text: "Now light can bounce more often. The images stand on a circle round the hinge, together with the candle.",
          equation: "n = 360°/60° − 1 = 5",
          set: { a: 60, p: 0.5 },
        },
        {
          title: "Smaller still: 45°",
          text: "A smaller angle gives more images. Between parallel mirrors the number of images would be endless.",
          equation: "n = 360°/45° − 1 = 7",
          set: { a: 45, p: 0.5 },
        },
        {
          title: "Odd case, on the bisector",
          text: "For 72° the number 360°/72° = 5 is odd. If the candle stands exactly in the middle, there are 4 images.",
          equation: "n = 360°/θ − 1 = 4",
          set: { a: 72, p: 0.5 },
        },
        {
          title: "Odd case, off the bisector",
          text: "Move the candle to one side. One image splits in two and we count 5 images.",
          equation: "n = 360°/θ = 5",
          set: { a: 72, p: 0.3 },
        },
      ],
      legend: [
        ["#FFB02E", "Object"],
        [RAY.image, "Images"],
      ],
      takeaway:
        "If 360°/θ is even, n = 360°/θ − 1. If it is odd, the place of the object decides.",
    },
    {
      id: "gems",
      label: "Kaleidoscope",
      steps: [
        {
          title: "A toy made of mirrors",
          text: "Coloured glass pieces lie between two mirrors at 60°. The mirrors repeat them all round and make a star with six parts.",
          equation: "5 images + 1 object = 6 parts",
          set: { a: 60 },
        },
        {
          title: "Turn it to 45°",
          text: "Eight equal parts now form the pattern. When the pieces move, the whole pattern moves with them.",
          equation: "7 images + 1 object = 8 parts",
          set: { a: 45 },
        },
        {
          title: "Twelve parts",
          text: "At 30° the pattern has twelve parts. No two patterns are the same, because the pieces never lie in the same way again.",
          equation: "11 images + 1 object = 12 parts",
          set: { a: 30 },
        },
      ],
      legend: [
        [RAY.red, "Pieces of coloured glass"],
        [RAY.image, "Mirrors"],
      ],
      takeaway:
        "A kaleidoscope is only a few pieces of glass and mirrors. The images do the rest.",
    },
  ],
  build(kit, mode) {
    const LONG = 2.9;
    // Directions are measured on the floor, with the bisector towards the viewer.
    const spot = (a: number, theta: number, r: number) => {
      const [x, z] = direction(a - theta / 2 + 90);
      return [x * r, z * r] as const;
    };
    const mirrors = [0, 1].map(() => {
      const hinge = kit.group([0, 0, 0]);
      const pane = kit.box(
        [LONG, 1.15, 0.05],
        kit.material("#A9D3F7", { opacity: 0.34 }),
        [LONG / 2, 0.6, 0],
        hinge,
      );
      pane.renderOrder = 5;
      kit.box(
        [LONG, 0.06, 0.09],
        kit.metal("#C99A4B"),
        [LONG / 2, 1.2, 0],
        hinge,
      );
      kit.box(
        [LONG, 0.06, 0.09],
        kit.metal("#C99A4B"),
        [LONG / 2, 0.03, 0],
        hinge,
      );
      return hinge;
    });
    kit.cylinder(0.07, 1.35, kit.metal("#E2B25F"), [0, 0.65, 0]);
    const ring = kit.mesh(
      new THREE.TorusGeometry(1.75, 0.012, 6, 72),
      new THREE.MeshBasicMaterial({ color: "#5E7CB5" }),
      [0, 0.02, 0],
    );
    ring.rotation.x = Math.PI / 2;
    ring.visible = mode === "count";
    const angleName = tag(kit, "");
    const place = (theta: number) =>
      mirrors.forEach((hinge, i) => {
        const [x, z] = spot(i * theta, theta, 1);
        hinge.rotation.y = -Math.atan2(z, x);
      });

    if (mode === "count") {
      const flame = candle(kit);
      const ghosts = Array.from({ length: 12 }, () => {
        const ghost = candle(kit, true);
        ghost.fade(0.9);
        return { ghost, number: tag(kit, "") };
      });
      return ({ t, v }) => {
        place(v.a);
        const at = v.a * v.p;
        const [x, z] = spot(at, v.a, 1.75);
        flame.set(x, 0, 1.05, true, t);
        flame.group.position.z = z;
        const list = images(v.a, at).sort((a, b) => a - b);
        ghosts.forEach(({ ghost, number }, i) => {
          const seen = i < list.length;
          const [gx, gz] = seen ? spot(list[i], v.a, 1.75) : [0, 0];
          ghost.set(gx, 0, 1.05, seen, t);
          ghost.group.position.z = gz;
          number([gx * 1.24, 0.35, gz * 1.24], seen, String(i + 1));
        });
        angleName([0, 0.12, 0.62], true, `θ = ${num(v.a, 0)}°`);
      };
    }

    const kinds = [
      { r: 0.95, u: 0.3, size: 0.17, tone: RAY.red, shape: "ball" },
      { r: 1.5, u: 0.65, size: 0.2, tone: RAY.cyan, shape: "gem" },
      { r: 1.95, u: 0.35, size: 0.16, tone: RAY.yellow, shape: "cone" },
      { r: 2.35, u: 0.7, size: 0.2, tone: RAY.violet, shape: "gem" },
      { r: 0.55, u: 0.5, size: 0.12, tone: RAY.green, shape: "ball" },
      { r: 2.6, u: 0.22, size: 0.13, tone: "#FF7AC6", shape: "ball" },
    ];
    const pieces = kinds.map(({ size, tone, shape }) => {
      const geometry =
        shape === "ball"
          ? new THREE.SphereGeometry(size, 18, 14)
          : shape === "gem"
            ? new THREE.OctahedronGeometry(size * 1.25)
            : new THREE.ConeGeometry(size, size * 2.4, 14);
      const solid = kit.material(tone, { clearcoat: 1 });
      const pale = kit.material(tone, { opacity: 0.8 });
      return Array.from({ length: 12 }, (_, i) =>
        kit.mesh(geometry, i ? pale : solid),
      );
    });
    return ({ t, v }) => {
      place(v.a);
      kinds.forEach(({ r, u, size }, k) => {
        const at = v.a * (u + 0.2 * Math.sin(t * 0.5 + k * 1.9));
        const far = r + 0.16 * Math.sin(t * 0.37 + k);
        const all = [at, ...images(v.a, at)];
        pieces[k].forEach((piece, i) => {
          piece.visible = i < all.length;
          if (!piece.visible) return;
          const [x, z] = spot(all[i], v.a, far);
          piece.position.set(x, size + 0.06, z);
          piece.rotation.y = -rad(all[i]) + t * 0.6 * (i % 2 ? -1 : 1);
        });
      });
      angleName([0, 0.1, 3.05], true, `θ = ${num(v.a, 0)}°`);
    };
  },
};

export default function Kaleidoscope() {
  return <Stage lab={lab} />;
}
