"use client";

import React from "react";
import { num, Stage, wrap, type Lab } from "../../shared/lab";
import {
  bar,
  beam,
  crystal,
  lensShape,
  rad,
  RAY,
  tag,
  type P,
} from "../../shared/optics";
import { dome } from "../../shared/ripples";

const Y = 2.1;
const HALF = 1.25;
const soft = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

/** Start and direction of the ray at height h, and how far ahead it is. */
function after(kind: string, h: number, f: number): { way: P; ahead: number } {
  if (kind === "prism") {
    const bend = rad(17);
    return {
      way: [Math.cos(bend), -Math.sin(bend)],
      ahead: h * Math.sin(bend),
    };
  }
  const long = Math.hypot(f, h);
  return kind === "convex"
    ? { way: [f / long, -h / long], ahead: long - f }
    : { way: [f / long, h / long], ahead: f - long };
}

const lab: Lab = {
  title: "The Lens That Delays Light",
  badge: "Plane → spherical",
  night: "lagoon",
  view: { position: [1.6, 3.4, 8.8], target: [0.1, 2, 0] },
  controls: [
    {
      id: "f",
      label: "Focal length",
      min: 1.8,
      max: 3.2,
      step: 0.1,
      initial: 2.4,
      modes: ["convex", "concave"],
      display: (value) => `${num(value * 10, 0)} cm`,
    },
  ],
  readouts: (_, mode) => [
    ["Wavefront before", "plane"],
    [
      "Wavefront after",
      mode === "prism"
        ? "plane, but tilted"
        : mode === "convex"
          ? "spherical, converging"
          : "spherical, diverging",
    ],
    [
      "Delayed most",
      mode === "convex"
        ? "the middle"
        : mode === "concave"
          ? "the edge"
          : "the lower end",
    ],
  ],
  modes: [
    {
      id: "convex",
      label: "Convex lens",
      steps: [
        {
          title: "Flat waves arrive",
          text: "Plane wavefronts come from the left, one behind the other. All rays are parallel.",
        },
        {
          title: "The middle is late",
          text: "Light is slower in glass. In the middle the glass is thickest, so the middle of the wavefront is delayed the most. The edge gets ahead and the wavefront becomes hollow.",
          equation: "Thick glass → long delay",
          view: { position: [0.6, 2.7, 6.2], target: [0.5, 2.05, 0] },
        },
        {
          title: "All meet at F",
          text: "The hollow wavefront shrinks to one point, the focus F. All parts arrive there at the same moment. Behind F the waves spread out again.",
          equation: "Plane → converging spherical wavefront",
        },
      ],
      legend: [
        [RAY.cyan, "Wavefronts"],
        [RAY.sun, "Rays, always at 90° to the wavefront"],
      ],
      takeaway:
        "A convex lens delays the middle of the wavefront. This turns a plane wavefront into a converging one.",
    },
    {
      id: "concave",
      label: "Concave lens",
      steps: [
        {
          title: "The edge is late",
          text: "This lens is thick at the edge. So the edge of the wavefront is delayed and the middle runs ahead.",
          equation: "Plane → diverging spherical wavefront",
        },
        {
          title: "Where do the waves come from?",
          text: "The wavefronts look like spheres round the focus F in front of the lens. The light seems to start there.",
        },
      ],
      legend: [
        [RAY.cyan, "Wavefronts"],
        [RAY.sun, "Rays of light"],
      ],
      takeaway:
        "A concave lens delays the edge of the wavefront, so the light spreads out.",
    },
    {
      id: "prism",
      label: "Prism",
      steps: [
        {
          title: "The lower end is late",
          text: "The prism is thicker at the bottom. The lower end of the wavefront needs more time, so the whole wavefront tilts. It stays plane.",
          equation: "Plane → plane, but tilted",
        },
      ],
      legend: [
        [RAY.cyan, "Wavefronts"],
        [RAY.sun, "Rays of light"],
      ],
      takeaway: "Light bends towards the thick part of the glass.",
    },
  ],
  build(kit, mode) {
    const flat = mode === "prism";
    if (flat) {
      crystal(
        kit,
        bar(
          [
            [-0.62, Y - 1.5],
            [0.42, Y - 1.5],
            [0.02, Y + 1.5],
            [-0.12, Y + 1.5],
          ],
          1.6,
        ),
      );
    } else {
      const c = mode === "convex" ? 0.42 : -0.42;
      crystal(kit, lensShape(c, -c, HALF + 0.12), [0, Y, 0], {
        opacity: 0.34,
        corner: 60,
      });
      kit.cylinder(0.05, 0.75, kit.metal("#64748B"), [0, 0.38, 0]);
      kit.cylinder(0.4, 0.08, kit.metal("#475569"), [0, 0.04, 0]);
    }
    const fronts = Array.from({ length: 11 }, () => dome(kit, RAY.cyan, HALF));
    const rays = [-1, -0.5, 0, 0.5, 1].map((h) => ({
      h: h * HALF,
      line: beam(kit, RAY.sun, { parts: 2, radius: 0.016, halo: 0.18 }),
    }));
    const glow = kit.halo("#FFFFFF", 0.8, [0, Y, 0]);
    const focus = tag(kit, "F", RAY.sun);
    kit.label("Plane wavefronts", [-2.7, Y + 1.65, 0], {
      tone: RAY.cyan,
      steps: [0, 2],
    });
    const name = tag(kit, "", RAY.cyan);
    const gap = 0.62;
    return ({ t, v }) => {
      const place =
        (s: number) =>
        (h: number): [number, number] => {
          const { way, ahead } = after(mode, h, v.f);
          // The edge gains its lead little by little inside the glass.
          const gone = s + ahead * soft((s + 0.45) / 0.8);
          return gone < 0 ? [gone, h] : [way[0] * gone, h + way[1] * gone];
        };
      fronts.forEach((front, n) => {
        const s = -3.5 + (n + wrap(t * 0.55)) * gap;
        front(place(s), Y, s < 3.2, !flat);
      });
      for (const { h, line } of rays) {
        const { way } = after(mode, h, v.f);
        line([
          [-3.7, Y + h],
          [0, Y + h],
          [way[0] * 3.6, Y + h + way[1] * 3.6],
        ]);
      }
      const at = mode === "convex" ? v.f : -v.f;
      glow.visible = mode === "convex";
      glow.position.x = at;
      glow.scale.setScalar(0.7 + 0.2 * Math.sin(t * 5.5 * 0.63));
      focus([at, Y - 0.42, 0], !flat);
      name(
        [2.3, Y + 1.65, 0],
        true,
        flat ? "Tilted plane wavefronts" : "Spherical wavefronts",
      );
    };
  },
};

export default function LensDelaysLight() {
  return <Stage lab={lab} />;
}
