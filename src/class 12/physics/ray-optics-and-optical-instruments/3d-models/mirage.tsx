"use client";

import React from "react";
import * as THREE from "three";
import {
  mixColor,
  num,
  smooth,
  Stage,
  type Kit,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  beam,
  bend,
  bounce,
  dashes,
  deg,
  eye,
  RAY,
  sparks,
  tag,
  towards,
  type P,
} from "../../shared/optics";
import { string } from "../../shared/waves";

const GROUND = 1.35;
const TREE = -3.05;
const EYE: P = [3.35, GROUND + 1.25];

/** Palm tree of height 1 that stands on the origin. */
function palm(kit: Kit, ghost: boolean) {
  const group = kit.group();
  const opacity = ghost ? 0.55 : 1;
  const bark = kit.material("#A9743F", { opacity });
  const leaf = kit.material("#2FB463", { opacity });
  for (let i = 0; i < 7; i++) {
    const x = 0.09 * Math.sin((i / 6) * 1.6);
    kit.cylinder(
      0.045 - i * 0.002,
      0.12,
      bark,
      [x, 0.06 + i * 0.112, 0],
      group,
      0.036,
    );
  }
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3;
    const points = Array.from({ length: 7 }, (_, k): V3 => {
      const u = k / 6;
      return [
        0.09 + Math.cos(a) * 0.38 * u,
        0.82 + 0.17 * Math.sin(u * 2.5) - 0.12 * u * u,
        Math.sin(a) * 0.3 * u,
      ];
    });
    const blade = string(kit, "#2FB463", 0.026, group);
    blade.mesh.material = leaf;
    blade.draw(points);
  }
  for (const [x, z] of [
    [0.05, 0.05],
    [0.13, 0.04],
  ])
    kit.mesh(
      new THREE.SphereGeometry(0.035, 12, 10),
      bark,
      [x, 0.79, z],
      group,
    );
  return group;
}

/** Curved path from a point of the tree to the eye, turned back above the ground. */
function curved(from: P, to: P) {
  const low = GROUND + 0.09;
  const soft = 0.16;
  const rise = (y: number) => Math.sqrt((y - low + soft) ** 2 - soft ** 2);
  const [a, b] = [rise(from[1]), rise(to[1])];
  const slope = (a + b) / (to[0] - from[0]);
  const turn = from[0] + a / slope;
  const y = (x: number) =>
    low - soft + Math.sqrt((slope * (x - turn)) ** 2 + soft ** 2);
  const points = Array.from({ length: 49 }, (_, i): P => {
    const x = from[0] + ((to[0] - from[0]) * i) / 48;
    return [x, y(x)];
  });
  const end =
    (slope ** 2 * (to[0] - turn)) / Math.hypot(slope * (to[0] - turn), soft);
  // The eye looks straight back along the last piece of the ray.
  return { points, seen: [from[0], to[1] - end * (to[0] - from[0])] as P };
}

const lab: Lab = {
  title: "Mirage on a Hot Road",
  badge: "TIR in hot air",
  night: true,
  view: { position: [0.2, 2.5, 9.6], target: [0, 1.55, 0] },
  controls: [
    {
      id: "h",
      label: "Heat of the ground",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 1,
      modes: ["road"],
      display: (value) =>
        value < 0.35 ? "cool" : value < 0.7 ? "warm" : "very hot",
    },
  ],
  readouts: (v, mode) =>
    mode === "road"
      ? [
          [
            "Air near the ground",
            v.h >= 0.7 ? "hot, optically rarer" : "like the air above",
          ],
          [
            "Seen by the person",
            v.h >= 0.7 ? "tree and inverted image" : "only the tree",
          ],
        ]
      : [
          ["Refractive index", "smaller in each lower layer"],
          ["Angle of incidence", "larger in each lower layer"],
        ],
  modes: [
    {
      id: "road",
      label: "The mirage",
      steps: [
        {
          title: "A cool morning",
          text: "The air has the same temperature everywhere. Light from the tree travels straight to the eye. The person sees only the tree.",
          set: { h: 0 },
        },
        {
          title: "A hot day",
          text: "The sun heats the road. The air just above it becomes very hot and optically rarer. The air higher up is cooler and denser.",
          set: { h: 1 },
        },
        {
          title: "The ray turns back",
          text: "Light that goes down from the tree bends more and more. Near the ground its angle becomes greater than the critical angle, and total internal reflection sends it up into the eye.",
          equation: "i > i_c → total internal reflection",
          set: { h: 1 },
        },
        {
          title: "An upside-down tree",
          text: "The eye follows the light straight back (dashed lines). It sees an inverted tree below the road, as if water reflected it. But there is no water.",
          set: { h: 1 },
        },
      ],
      legend: [
        [RAY.sun, "Light straight from the tree"],
        [RAY.orange, "Light turned back by hot air"],
        [RAY.image, "Where the eye sees it"],
      ],
      takeaway:
        "A mirage is not a dream. It is real light from the tree which hot air has turned back.",
    },
    {
      id: "layers",
      label: "Step by step",
      steps: [
        {
          title: "Many thin layers",
          text: "Think of the air as a pile of layers. The lowest layer is the hottest and has the smallest refractive index.",
        },
        {
          title: "Away from the normal",
          text: "The ray goes from a denser into a rarer layer each time. So it bends away from the normal at every boundary, and the angle of incidence grows.",
          equation: "i₁ < i₂ < i₃ < i₄",
        },
        {
          title: "Critical angle passed",
          text: "At one boundary the angle is greater than the critical angle. The ray is totally reflected and goes up again through the same layers.",
          equation: "Denser → rarer and i > i_c",
        },
      ],
      legend: [
        ["#F0603A", "Hot, rarer air"],
        ["#4C7FD9", "Cool, denser air"],
        [RAY.sun, "Path of the ray"],
      ],
      takeaway:
        "The differences between the layers are drawn much larger here than in real air.",
    },
  ],
  build(kit, mode) {
    if (mode === "layers") {
      const count = 5;
      const high = 0.42;
      const base = 0.95;
      const index = [1, 1.09, 1.19, 1.3, 1.42];
      for (let i = 0; i < count; i++) {
        const slab = kit.box(
          [7.6, high - 0.02, 1.5],
          kit.material(
            mixColor("#F0603A", "#4C7FD9", i / (count - 1)).getStyle(),
            {
              opacity: 0.36,
            },
          ),
          [0, base + (i + 0.5) * high, 0],
        );
        slab.userData.lift = -1;
      }
      kit.box([7.8, 0.14, 1.7], kit.material("#4B4F5C"), [0, base - 0.1, 0]);
      kit.label("Hot air, smallest μ", [2.6, base + high / 2, 0.75], {
        tone: "#F0603A",
      });
      kit.label("Cool air, largest μ", [0.1, base + high * 4.5, 0.75], {
        tone: "#4C7FD9",
      });
      // Start angle chosen so that the lowest boundary reflects totally.
      let p: P = [-2.7, base + high * count];
      let d: P = towards([0, 0], [Math.sin(0.8), -Math.cos(0.8)]);
      const points: P[] = [[p[0] - d[0] * 0.75, p[1] - d[1] * 0.75], p];
      const angles: { at: P; value: number }[] = [];
      let layer = count - 1;
      let falling = true;
      for (let k = 0; k < 14 && layer < count; k++) {
        const far = high / Math.abs(d[1]);
        p = [p[0] + d[0] * far, p[1] + d[1] * far];
        points.push(p);
        const next = falling ? layer - 1 : layer + 1;
        if (falling) angles.push({ at: p, value: deg(Math.acos(-d[1])) });
        if (next >= count) break;
        const through =
          next < 0 ? null : bend(d, [0, 1], index[layer], index[next]);
        if (through) {
          d = through;
          layer = next;
        } else {
          d = bounce(d, [0, 1]);
          falling = false;
        }
      }
      points.push([p[0] + d[0] * 0.75, p[1] + d[1] * 0.75]);
      const ray = beam(kit, RAY.sun, { parts: 14, radius: 0.028 });
      const run = sparks(kit, RAY.sun, 4, 0.34);
      const normals = angles.map(({ at, value }, i) => {
        dashes(kit, "#C5D2E8", { radius: 0.009 })(
          [at[0], at[1] - 0.24],
          [at[0], at[1] + 0.42],
        );
        const label = tag(
          kit,
          `${num(value, 0)}°`,
          i === angles.length - 1 ? RAY.red : undefined,
        );
        return { at, label };
      });
      const total = tag(kit, "Total internal reflection", RAY.red);
      const lowest = angles[angles.length - 1].at;
      let clock = 0;
      let before = -1;
      return ({ t, dt, step }) => {
        clock = step === before ? clock + dt : 0;
        before = step;
        const share =
          step === 0
            ? 0.13
            : step === 1
              ? 0.13 + 0.36 * smooth(clock, 0, 2.4)
              : Math.max(0.49, smooth(clock, -1.8, 2));
        ray(points, true, share);
        run(points, t * 0.16, true, share);
        normals.forEach(({ at, label }, i) =>
          label(
            [at[0] - 0.34, at[1] + 0.3],
            step > 0 && share > 0.2 + i * 0.06,
          ),
        );
        total([lowest[0], lowest[1] - 0.32, 0.8], step === 2);
      };
    }

    kit.box([8.4, 0.1, 1.5], kit.material("#565B6B", { roughness: 0.9 }), [
      0.1,
      GROUND - 0.06,
      0,
    ]).userData.lift = -3;
    for (let x = -3.2; x < 4; x += 1.1)
      kit.box([0.55, 0.02, 0.06], kit.material("#E8EDF5"), [
        x,
        GROUND,
        0,
      ]).userData.lift = -2.5;
    const haze = Array.from({ length: 4 }, (_, i) => {
      const material = kit.material(
        mixColor("#FF5A2A", "#FFB45A", i / 3).getStyle(),
        {
          opacity: 0.2,
        },
      );
      const slab = kit.box([8.2, 0.13, 1.4], material, [
        0.1,
        GROUND + 0.07 + i * 0.14,
        0,
      ]);
      slab.userData.lift = -2;
      return material;
    });
    const shimmer = Array.from({ length: 9 }, () =>
      string(kit, "#FFB98A", 0.012, undefined, 0.55),
    );
    const sun = kit.halo("#FFC64A", 2.6, [-0.4, 4.15, -1.5]);
    sun.userData.lift = -4;
    const tall = 1.95;
    const tree = palm(kit, false);
    tree.position.set(TREE, GROUND, 0);
    tree.scale.setScalar(tall);
    kit.label("Tree", [TREE, GROUND + tall + 0.35, 0]);
    const ghost = palm(kit, true);
    const person = kit.group([EYE[0] + 0.42, GROUND, 0]);
    kit.cylinder(
      0.17,
      0.72,
      kit.material("#3B82F6"),
      [0, 0.7, 0],
      person,
      0.12,
    );
    kit.cylinder(0.1, 0.36, kit.material("#1E293B"), [0, 0.18, 0], person);
    kit.mesh(
      new THREE.SphereGeometry(0.2, 20, 16),
      kit.material("#F5C9A0"),
      [0, 1.25, 0],
      person,
    );
    eye(kit, [EYE[0] + 0.23, EYE[1], 0.02], 0.09);
    kit.label("Person", [EYE[0] + 0.42, GROUND + 1.72, 0]);
    const crown: P = [TREE + 0.16, GROUND + tall * 0.9];
    const trunk: P = [TREE + 0.1, GROUND + tall * 0.5];
    const straight = beam(kit, RAY.sun, { parts: 1 });
    const flying = sparks(kit, RAY.sun, 3, 0.26);
    const paths = [crown, trunk].map((from) => {
      const { points, seen } = curved(from, EYE);
      return {
        points,
        seen,
        line: string(kit, RAY.orange, 0.026),
        run: sparks(kit, RAY.orange, 3, 0.28),
        back: dashes(kit, RAY.image, { count: 44 }),
      };
    });
    for (const { line } of paths)
      line.mesh.material = new THREE.MeshBasicMaterial({ color: "#FFB06A" });
    // The image tree is placed so that crown and trunk lie on the dashed lines.
    const depth = (paths[0].seen[1] - paths[1].seen[1]) / (tall * 0.4);
    const foot = paths[1].seen[1] - depth * tall * 0.5;
    ghost.position.set(TREE, foot, 0);
    ghost.scale.set(tall, tall * depth, tall);
    kit.label("Hot air", [0.6, GROUND + 0.28, 0.75], {
      tone: "#FF7A3D",
      steps: [1, 2],
    });
    const imageName = tag(kit, "Inverted image", RAY.image);
    let clock = 0;
    let before = -1;
    return ({ t, dt, v, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      haze.forEach(
        (material, i) => (material.opacity = 0.03 + v.h * (0.3 - i * 0.06)),
      );
      shimmer.forEach(({ draw }, i) => {
        const x = -3.4 + i * 0.85;
        draw(
          Array.from({ length: 12 }, (_, k): V3 => {
            const u = k / 11;
            return [
              x + 0.06 * Math.sin(u * 9 - t * 4 + i),
              GROUND + 0.05 + u * 0.55 * v.h,
              0.55,
            ];
          }),
          v.h > 0.5,
        );
      });
      straight([crown, EYE]);
      flying([crown, EYE], t * 0.3);
      const hot = v.h > 0.65;
      const share = step === 2 ? smooth(clock, 0, 2) : 1;
      paths.forEach(({ points, seen, line, run, back }, i) => {
        const shown = hot && step !== 1;
        const kept = Math.max(3, Math.round(points.length * share));
        line.draw(
          points.slice(0, kept).map(([x, y]): V3 => [x, y, 0]),
          shown,
        );
        run(points, t * 0.28 + i * 0.2, shown, share);
        back(EYE, seen, shown && step === 3);
      });
      ghost.visible = hot && step === 3;
      imageName(
        [TREE + 1.7, foot - depth * -0.2 + tall * depth * 0.72],
        ghost.visible,
      );
    };
  },
};

export default function Mirage() {
  return <Stage lab={lab} />;
}
