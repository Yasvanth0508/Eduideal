"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, wrap, type Lab } from "../../shared/lab";
import { beam, dashes, dish, RAY, tag, type P } from "../../shared/optics";
import { dome } from "../../shared/ripples";

const Y = 2.1;
const HALF = 1.3;
const lab: Lab = {
  title: "Mirrors That Shape Waves",
  badge: "Plane → plane or spherical",
  night: "lagoon",
  view: { position: [-2.2, 3.4, 8.6], target: [0, 2, 0] },
  controls: [
    {
      id: "f",
      label: "Focal length",
      min: 1.5,
      max: 3,
      step: 0.1,
      initial: 2,
      modes: ["concave", "convex"],
      display: (value) => `${num(value * 10, 0)} cm`,
    },
  ],
  readouts: (_, mode) => [
    ["Incident wavefront", "plane"],
    [
      "Reflected wavefront",
      mode === "plane"
        ? "plane"
        : mode === "concave"
          ? "spherical, converging"
          : "spherical, diverging",
    ],
  ],
  modes: [
    {
      id: "plane",
      label: "Plane mirror",
      steps: [
        {
          title: "Plane stays plane",
          text: "The blue wavefronts run to the right. All parts touch the flat mirror at the same moment, so all parts return together. The reflected wavefronts are plane again.",
          equation: "Plane → plane",
        },
      ],
      legend: [
        [RAY.cyan, "Incident wavefronts"],
        [RAY.orange, "Reflected wavefronts"],
      ],
      takeaway: "A plane mirror only turns the wavefront round.",
    },
    {
      id: "concave",
      label: "Concave mirror",
      steps: [
        {
          title: "The edge comes back first",
          text: "The edge of the concave mirror stands further forward. So the edge of the wavefront is reflected first and the middle comes later.",
        },
        {
          title: "Rolled up to a point",
          text: "The reflected wavefront is hollow. It shrinks to the focus F in front of the mirror. All parts arrive together, so the light there is very strong.",
          equation: "Plane → converging spherical",
        },
      ],
      legend: [
        [RAY.cyan, "Incident wavefronts"],
        [RAY.orange, "Reflected wavefronts"],
        [RAY.sun, "Rays"],
      ],
      takeaway:
        "A concave mirror makes a spherical wavefront which converges to F.",
    },
    {
      id: "convex",
      label: "Convex mirror",
      steps: [
        {
          title: "The middle comes back first",
          text: "Here the middle of the mirror stands forward. The middle of the wavefront is reflected first and runs ahead.",
        },
        {
          title: "As if from behind",
          text: "The reflected wavefronts are spheres round a point F behind the mirror. The light seems to come from there, although no light is behind the mirror.",
          equation: "Plane → diverging spherical",
        },
      ],
      legend: [
        [RAY.cyan, "Incident wavefronts"],
        [RAY.orange, "Reflected wavefronts"],
        [RAY.sun, "Rays"],
      ],
      takeaway:
        "A convex mirror makes a spherical wavefront which diverges from F.",
    },
  ],
  build(kit, mode) {
    const flat = mode === "plane";
    const bow = mode === "concave" ? -1 : 1;
    const stand = mode === "convex" ? 0.8 : 1.5;
    let glass = kit.group();
    let made = 0;
    const coming = Array.from({ length: 7 }, () =>
      dome(kit, RAY.cyan, HALF, 0.022),
    );
    const going = Array.from({ length: 8 }, () => dome(kit, RAY.orange, HALF));
    const rays = [-1, -0.5, 0.5, 1].map((h) => ({
      h: h * HALF,
      line: beam(kit, RAY.sun, { parts: 2, radius: 0.016, halo: 0.18 }),
      ghost: dashes(kit, RAY.image),
    }));
    if (flat) {
      const silver = kit.material("#DCEBFA", { metalness: 0.9 });
      kit.box([0.1, 3.3, 3], silver, [stand + 0.06, Y, 0]);
      kit.box([0.1, 3.4, 3.1], kit.material("#5B6B85"), [stand + 0.16, Y, 0]);
    }
    const glow = kit.halo("#FFFFFF", 0.9, [0, Y, 0]);
    const focus = tag(kit, "F", RAY.sun);
    kit.label("Incident", [-3, Y + 1.7, 0], { tone: RAY.cyan });
    kit.label("Reflected", [-1.9, Y - 1.75, 0], { tone: RAY.orange });
    return ({ t, v }) => {
      if (!flat && Math.abs(made - v.f) > 0.04) {
        // Only a new focal length needs a new piece of glass.
        made = v.f;
        glass.traverse((part) => {
          if (part instanceof THREE.Mesh) part.geometry.dispose();
        });
        glass.removeFromParent();
        glass = dish(kit, bow * 2 * v.f, HALF + 0.12, [stand, Y, 0]);
      }
      const face = (h: number) => (flat ? 0 : (bow * h * h) / (4 * v.f));
      /** Direction in which the light leaves the mirror at the height h. */
      const way = (h: number): P => {
        if (flat) return [-1, 0];
        const dx = bow * v.f - face(h);
        const long = Math.hypot(dx, h) || 1;
        return bow < 0 ? [dx / long, -h / long] : [-dx / long, h / long];
      };
      const gap = flat ? 0.72 : 0.95;
      const run = wrap(t * 0.5);
      coming.forEach((front, n) => {
        const s = -4.6 + (n + run) * gap;
        front(
          (h) => [stand + Math.min(s, face(h)), h],
          Y,
          s < (flat ? 0.05 : -0.25),
          flat,
        );
      });
      going.forEach((front, n) => {
        const s = (n + wrap(run - 4.6 / gap)) * gap - gap;
        front(
          (h) => {
            const gone = s - face(h);
            const [x, y] = way(h);
            return gone < 0
              ? [stand + s, h]
              : [stand + face(h) + x * gone, h + y * gone];
          },
          Y,
          s > (flat ? 0 : -0.2) && s < (bow > 0 ? 2.7 : 4.2),
        );
      });
      rays.forEach(({ h, line, ghost }) => {
        const [x, y] = way(h);
        const hit: P = [stand + face(h), Y + h];
        line([[-3.6, Y + h], hit, [hit[0] + x * 3.7, hit[1] + y * 3.7]], !flat);
        ghost(hit, [stand + v.f, Y], mode === "convex");
      });
      const at = stand + bow * v.f;
      glow.visible = mode === "concave";
      glow.position.x = at;
      glow.scale.setScalar(0.75 + 0.2 * Math.sin(t * Math.PI));
      focus([at, Y - 0.4, 0], !flat);
    };
  },
};

export default function MirrorsShapeWaves() {
  return <Stage lab={lab} />;
}
