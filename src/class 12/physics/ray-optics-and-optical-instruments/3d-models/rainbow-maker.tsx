"use client";

import React from "react";
import * as THREE from "three";
import { num, smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  along,
  bar,
  beam,
  bend,
  bounce,
  crystal,
  pointer,
  RAINBOW,
  RAY,
  sparks,
  throughBlock,
  toCircle,
  towards,
  type P,
} from "../../shared/optics";

/** Index of red, yellow and violet light. The spread is drawn four times larger. */
const GLASS = {
  crown: { name: "Crown glass", red: 1.515, mean: 1.517, violet: 1.533 },
  flint: { name: "Dense flint glass", red: 1.622, mean: 1.627, violet: 1.663 },
};
const STRETCH = 4;
const glassOf = (value: number) => (value > 0.5 ? GLASS.flint : GLASS.crown);
const SIDE = 2.1;
const HIGH = (SIDE * Math.sqrt(3)) / 2;
const upright = (x: number, y: number): P[] => [
  [x - SIDE / 2, y],
  [x + SIDE / 2, y],
  [x, y + HIGH],
];
const walls = (corners: P[]) =>
  corners.map((a, i) => ({ a, b: corners[(i + 1) % corners.length] }));

const lab: Lab = {
  title: "Rainbow Maker",
  badge: "μ = A + B/λ²",
  night: true,
  view: { position: [0.4, 2.8, 9.4], target: [0, 1.95, 0] },
  controls: [
    {
      id: "g",
      label: "Glass of the prism",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["split"],
      display: (value) => glassOf(value).name,
    },
  ],
  readouts: (v, mode) => {
    const g = glassOf(v.g);
    if (mode === "split")
      return [
        ["μ for violet and red", `${g.violet} and ${g.red}`],
        ["Dispersive power ω", num((g.violet - g.red) / (g.mean - 1), 3)],
        ["Bent most", "violet"],
      ];
    if (mode === "join")
      return [
        ["After prism 1", "seven colours"],
        ["After prism 2", "white again"],
      ];
    return [
      ["Red leaves the drop at", "about 42°"],
      ["Violet leaves the drop at", "about 40°"],
    ];
  },
  modes: [
    {
      id: "split",
      label: "Split white light",
      steps: [
        {
          title: "White light enters",
          text: "A narrow beam of white light falls on a glass prism. White light is a mixture of all colours.",
          set: { g: 0 },
        },
        {
          title: "Each colour bends differently",
          text: "Violet has the shortest wavelength and the largest refractive index, so it is slowed down and bent most. Red is bent least.",
          equation: "μ_V > μ_R",
          set: { g: 0 },
        },
        {
          title: "The spectrum",
          text: "The second face bends all colours again in the same sense and the fan opens. On the screen we see VIBGYOR. The spread is drawn four times larger than in a real prism.",
          equation: "θ = δ_V − δ_R = A(μ_V − μ_R)",
          set: { g: 0 },
        },
        {
          title: "Change the glass",
          text: "Dense flint glass spreads the colours much more than crown glass. Its dispersive power is larger.",
          equation: "ω = (μ_V − μ_R)/(μ − 1)",
          set: { g: 1 },
        },
      ],
      legend: [
        [RAY.white, "White light"],
        [RAY.red, "Red: least deviation"],
        [RAY.violet, "Violet: most deviation"],
      ],
      takeaway:
        "A prism does not colour the light. It only sorts the colours which are already in white light.",
    },
    {
      id: "join",
      label: "Join them again",
      steps: [
        {
          title: "Newton's second prism",
          text: "The first prism splits the white light. Then the colours meet a second equal prism that stands upside down.",
        },
        {
          title: "White again",
          text: "The second prism bends every colour back by the same amount. The colours travel on side by side and overlap: the light looks white again.",
          equation: "Colours together = white light",
        },
      ],
      legend: [
        [RAY.white, "White light"],
        [RAY.green, "Colours between the prisms"],
      ],
      takeaway:
        "Newton proved with two prisms that white light is a mixture of colours.",
    },
    {
      id: "drop",
      label: "Raindrop",
      steps: [
        {
          title: "Sunlight enters a drop",
          text: "A drop of rain works like a small prism. The light is refracted when it enters, and the colours separate.",
        },
        {
          title: "Reflected at the back",
          text: "At the back of the drop a part of the light is reflected. On its way out it is refracted a second time and the colours spread more.",
        },
        {
          title: "The rainbow",
          text: "Red comes out at about 42° to the sunlight and violet at about 40°. Millions of drops together paint the bow, with red on its outer side. The gap between the colours is drawn wider here.",
          equation: "Refraction → reflection → refraction",
          view: { position: [0.2, 2.7, 9.8], target: [0, 1.95, 0] },
        },
      ],
      legend: [
        [RAY.white, "Sunlight"],
        [RAY.red, "Red, 42°"],
        [RAY.violet, "Violet, 40°"],
      ],
      takeaway:
        "A rainbow is dispersion of sunlight in raindrops, with one reflection inside.",
    },
  ],
  build(kit, mode) {
    const colours = RAINBOW.map((tone) => ({
      line: beam(kit, tone, {
        radius: 0.019,
        parts: 5,
        heads: false,
        halo: 0.14,
      }),
      run: sparks(kit, tone, 1, 0.2),
    }));
    const white = beam(kit, RAY.white, { radius: 0.035, parts: 1, halo: 0.34 });

    if (mode === "drop") {
      const centre: P = [1.15, 2.75];
      const size = 1.25;
      const drop = crystal(
        kit,
        new THREE.SphereGeometry(size, 40, 28),
        [...centre, 0],
        {
          color: "#7CC4F5",
          opacity: 0.28,
        },
      );
      drop.body.userData.silhouette = false;
      kit.label("Raindrop", [centre[0] + 1.2, centre[1] + 1.15, 0]);
      kit.label("Sunlight", [-3.3, 4.12, 0]);
      const entry = centre[1] + size * 0.86;
      const paths = RAINBOW.map((_, i) => {
        // Real indices of water: 1.331 for red, 1.343 for violet.
        const index = 1.331 + (0.012 * i) / 6;
        const show = index + (i - 3) * 0.009;
        let p: P = [-4, entry];
        let d: P = [1, 0];
        const points: P[] = [];
        for (let k = 0; k < 3; k++) {
          const hits = toCircle(p, d, centre, size);
          p = along(p, d, k ? hits[1] : hits[0]);
          points.push(p);
          const normal = towards(centre, p);
          d =
            k === 1
              ? bounce(d, normal)
              : (bend(d, normal, k ? show : 1, k ? 1 : show) ?? d);
        }
        points.push(along(p, d, Math.min(4.6, (p[1] - 0.05) / Math.abs(d[1]))));
        return points;
      });
      const end = (i: number) => paths[i][paths[i].length - 1];
      kit.label("Red 42°", [end(0)[0] + 0.55, end(0)[1] + 0.25, 0], {
        tone: RAY.red,
        steps: [2],
      });
      kit.label("Violet 40°", [end(6)[0] - 0.5, end(6)[1] + 0.35, 0], {
        tone: RAY.violet,
        steps: [2],
      });
      return ({ t, step }) => {
        white([[-4.3, entry], paths[3][0]]);
        colours.forEach(({ line, run }, i) => {
          const share = step === 0 ? 0.36 : step === 1 ? 0.66 : 1;
          line(paths[i], true, share);
          run(paths[i], t * 0.25, true, share);
        });
      };
    }

    const base = mode === "join" ? 1.15 : 1.75;
    const first = upright(mode === "join" ? -1.35 : -0.75, base);
    crystal(kit, bar(first, 1.5));
    const start: P = mode === "join" ? [-4.2, 1.25] : [-3.9, 1.8];
    const aim: P = [first[0][0] + SIDE / 4 - 0.02, base + HIGH / 2 - 0.05];
    const way = towards(start, aim);
    const torch = pointer(kit, RAY.white);
    torch.aim(along(start, way, 0), way);
    kit.label("White light", [start[0] + 0.55, start[1] + 0.62, 0]);

    if (mode === "join") {
      const second: P[] = [
        [0.12, base + HIGH + 0.12],
        [0.12 + SIDE, base + HIGH + 0.12],
        [0.12 + SIDE / 2, base + 0.12],
      ];
      crystal(kit, bar(second, 1.5));
      kit.label("Prism 1", [-1.35, base - 0.3, 0]);
      kit.label("Prism 2", [1.2, base + HIGH + 0.42, 0]);
      const paths = RAINBOW.map((_, i) => {
        const index = 1.5 + (i - 3) * 0.013;
        const one = throughBlock(start, way, walls(first), index, { reach: 0 });
        const two = throughBlock(one.points[2], one.way, walls(second), index, {
          reach: 0,
        });
        return [...one.points.slice(1, 3), ...two.points.slice(1, 3)];
      });
      // All colours leave side by side and overlap in the wide white beam.
      const last = paths[3][3];
      const leaving = beam(kit, RAY.white, {
        radius: 0.05,
        parts: 1,
        halo: 0.4,
      });
      kit.label("White again", [3.1, last[1] - 0.35, 0], { steps: [1] });
      const run = sparks(kit, "#FFFFFF", 3, 0.34);
      return ({ t, step }) => {
        white([start, paths[3][0]]);
        colours.forEach(({ line, run: go }, i) => {
          line(paths[i]);
          go(paths[i], t * 0.4);
        });
        const end: V3 = [4.2, last[1] + (4.2 - last[0]) * (way[1] / way[0]), 0];
        leaving([last, end], true, step ? 1 : 0.35);
        run([last, end], t * 0.4, step > 0);
      };
    }

    const wall = 2.6;
    kit.box([0.08, 3.3, 1.7], kit.material("#93A1B8"), [wall + 0.06, 1.68, 0]);
    kit.label("Prism", [-0.75, base - 0.32, 0]);
    kit.label("Screen", [wall, 3.65, 0]);
    const redName = kit.group();
    kit.label("Red", [0.42, 0, 0.6], {
      parent: redName,
      tone: RAY.red,
      steps: [2, 3],
    });
    const violetName = kit.group();
    kit.label("Violet", [0.42, 0, 0.6], {
      parent: violetName,
      tone: RAY.violet,
      steps: [2, 3],
    });
    const patches = RAINBOW.map((tone) => {
      const patch = kit.box(
        [0.02, 1, 0.9],
        new THREE.MeshBasicMaterial({ color: tone }),
        [wall, 1, 0],
      );
      patch.userData.lift = 0.3;
      return patch;
    });
    let clock = 0;
    let before = -1;
    return ({ t, dt, v, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      const from = GLASS.crown;
      const to = GLASS.flint;
      const red = from.red + (to.red - from.red) * v.g;
      const violet = from.violet + (to.violet - from.violet) * v.g;
      const middle = (red + violet) / 2;
      const ends: P[] = [];
      let entry = aim;
      const share =
        step === 0
          ? 0
          : step === 1
            ? 0.22
            : Math.max(0.22, smooth(clock, 0, 1.3));
      colours.forEach(({ line, run }, i) => {
        const index = middle + ((violet - red) * STRETCH * (i - 3)) / 6 - 0.03;
        const path = throughBlock(start, way, walls(first), index, {
          reach: 0,
        });
        const out = path.points[2] ?? path.points[1];
        entry = path.points[1];
        const end = along(out, path.way, (wall - 0.02 - out[0]) / path.way[0]);
        ends.push(end);
        line([entry, out, end], step > 0, share);
        run([entry, out, end], t * 0.3, step > 0, share);
      });
      white([start, entry]);
      patches.forEach((patch, i) => {
        const here = ends[i][1];
        const size = Math.abs(
          ends[Math.min(6, i + 1)][1] - ends[Math.max(0, i - 1)][1],
        );
        patch.position.y = here;
        patch.scale.y = Math.max(0.05, size / (i % 6 ? 2 : 1));
        patch.visible = step >= 2 && share > 0.95;
      });
      redName.position.set(wall, ends[0][1] + 0.12, 0);
      violetName.position.set(wall, ends[6][1] - 0.12, 0);
    };
  },
};

export default function RainbowMaker() {
  return <Stage lab={lab} />;
}
