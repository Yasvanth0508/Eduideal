"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  mixColor,
  num,
  rod,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

/** Share of the rays that pass. Energetic rays pass more easily. */
const passes = (v: Record<string, number>) => {
  const e = v.e / 100;
  return {
    flesh: Math.exp(-0.9 * (1.25 - e)),
    bone: Math.exp(-3.4 * (1.25 - e)),
    metal: 0.01,
  };
};
const FINGERS: { points: [number, number][]; r: number }[] = [
  {
    points: [
      [-0.42, 0.1],
      [-0.52, 0.55],
      [-0.58, 0.88],
      [-0.62, 1.12],
    ],
    r: 0.1,
  },
  {
    points: [
      [-0.15, 0.15],
      [-0.18, 0.72],
      [-0.2, 1.1],
      [-0.21, 1.4],
    ],
    r: 0.11,
  },
  {
    points: [
      [0.12, 0.15],
      [0.14, 0.76],
      [0.16, 1.16],
      [0.17, 1.48],
    ],
    r: 0.11,
  },
  {
    points: [
      [0.38, 0.12],
      [0.44, 0.66],
      [0.49, 1.02],
      [0.52, 1.3],
    ],
    r: 0.105,
  },
  {
    points: [
      [0.42, -0.35],
      [0.78, -0.02],
      [0.98, 0.3],
    ],
    r: 0.12,
  },
];
const lab: Lab = {
  title: "Shadow of the Bones",
  badge: "X-rays",
  view: { position: [0.9, 4.2, 8.8], target: [0.1, 1.85, 0] },
  controls: [
    {
      id: "e",
      label: "Energy of the X-rays",
      unit: "%",
      min: 20,
      max: 100,
      step: 5,
      initial: 60,
    },
    {
      id: "b",
      label: "Finger",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "broken" : "healthy"),
      modes: ["hand"],
    },
  ],
  readouts: (v, mode) => {
    const p = passes(v);
    return [
      [
        mode === "hand" ? "Through flesh" : "Through cloth",
        `${num((mode === "hand" ? p.flesh : 0.92) * 100, 0)} %`,
      ],
      [
        mode === "hand" ? "Through bone" : "Through a book",
        `${num((mode === "hand" ? p.bone : Math.sqrt(p.bone)) * 100, 0)} %`,
      ],
      ["Through metal", "almost nothing"],
    ];
  },
  modes: [
    {
      id: "hand",
      label: "Look into a hand",
      steps: [
        {
          title: "Switch on the tube",
          text: "Fast electrons hit a metal target in the X-ray tube. X-rays start there and run through the hand to the film.",
          set: { e: 60, b: 0 },
        },
        {
          title: "Flesh lets them pass",
          text: "Many rays pass through the flesh and blacken the film. Bones contain calcium. They stop most of the rays, so the film stays bright behind them.",
          equation: "bone absorbs more than flesh",
          set: { e: 60, b: 0 },
        },
        {
          title: "A broken finger",
          text: "The dark line in the bright bone shows the doctor where it is broken.",
          set: { e: 60, b: 1 },
        },
        {
          title: "Rays with too much energy",
          text: "They pass through bone as well. The contrast gets lost and the picture is useless.",
          set: { e: 100, b: 1 },
        },
      ],
      legend: [
        ["#EDBB95", "Flesh"],
        ["#F8FAFC", "Bone"],
        ["#3B82F6", "X-rays"],
        ["#0F172A", "Film: dark where rays arrive"],
      ],
      takeaway:
        "An X-ray picture is a shadow picture. As X-rays harm living cells, doctors use as little as possible.",
    },
    {
      id: "bag",
      label: "Security check",
      steps: [
        {
          title: "A closed bag",
          text: "From outside you see only cloth. X-rays pass through it easily.",
          set: { e: 60 },
        },
        {
          title: "Metal stops them all",
          text: "The key and the scissors are bright on the screen, because no ray gets through. The book is only a little brighter than the cloth.",
          set: { e: 80 },
        },
      ],
      legend: [
        ["#2F6FE0", "Bag"],
        ["#94A3B8", "Metal things"],
        ["#A16207", "Book"],
      ],
      takeaway:
        "In the same way X-rays find cracks in bridges and hidden metal.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1.5, 0, 4.4, 3.2);
    const X = -1.55;
    const HAND = 1.95;
    // Tube with its target
    const glass = kit.cylinder(
      0.38,
      1.5,
      kit.material("#DCEBF7", { opacity: 0.4 }),
      [X, 4, 0],
    );
    glass.rotation.z = Math.PI / 2;
    glass.userData.lift = 1;
    kit.cylinder(0.11, 0.5, kit.metal(INK.copper), [
      X + 0.55,
      4,
      0,
    ]).rotation.z = Math.PI / 2;
    const target = kit.box([0.08, 0.36, 0.3], kit.metal("#94A3B8"), [
      X + 0.24,
      4,
      0,
    ]);
    target.rotation.z = 0.5;
    rod(kit, INK.gold, 0.05)([X - 0.62, 3.88, 0], [X - 0.62, 4.12, 0]);
    const shots = kit.electrons(5);
    kit.label("X-ray tube", [X + 1.45, 4.2, 0]);
    // Film below
    kit.box([2.7, 0.06, 2.7], kit.material("#1F2937"), [X, 0.24, 0]);
    kit.label("Film", [X - 1.75, 0.35, 0.8]);
    const rays = Array.from({ length: 11 }, (_, i) => ({
      x: ((i % 4) - 1.5) * 0.62,
      z: (Math.floor(i / 4) - 1) * 0.72,
      at: i / 11,
      line: string(kit, "#3B82F6", 0.022),
    }));
    // The finished picture, standing upright.
    const board = kit.group([2.2, 2.2, 0]);
    kit.box([2.7, 3.2, 0.12], kit.material("#334155"), [0, 0, -0.08], board);
    const sheet = new THREE.MeshBasicMaterial({ color: "#0F172A" });
    kit.box([2.5, 3, 0.02], sheet, [0, 0, 0], board).userData.lift = 0.3;
    kit.label("Picture on the film", [2.2, 4.1, 0]);
    const grey = (share: number) =>
      mixColor("#F8FAFC", "#0B1220", clamp(share));
    const flat = (
      tone: THREE.MeshBasicMaterial,
      points: V3[],
      r: number,
      lift: number,
    ) => {
      for (let i = 0; i + 1 < points.length; i++) {
        const [a, b] = [points[i], points[i + 1]];
        const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const bar = kit.box(
          [r * 2, long, 0.01],
          tone,
          [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.03 + lift * 0.01],
          board,
        );
        bar.rotation.z = -Math.atan2(b[0] - a[0], b[1] - a[1]);
        bar.userData.lift = lift;
      }
      for (const [x, y] of points) {
        const dot = kit.mesh(
          new THREE.CircleGeometry(r, 18),
          tone,
          [x, y, 0.036 + lift * 0.01],
          board,
        );
        dot.userData.lift = lift;
      }
    };
    const draw = (t: number, share: (x: number, z: number) => number) => {
      shots.forEach((ball, i) => {
        const u = (t * 1.4 + i / 5) % 1;
        ball.position.set(X - 0.55 + u * 0.72, 4 + ((i % 3) - 1) * 0.07, 0.05);
        ball.scale.setScalar(0.7);
      });
      rays.forEach(({ x, z, at, line }) => {
        const u = (t * 0.55 + at) % 1;
        const head = 3.75 - u * 3.9;
        const top = Math.min(3.75, head + 0.7);
        const stopped = share(x, z) < 0.42;
        const end = Math.max(stopped ? HAND : 0.3, head);
        line.draw(
          Array.from({ length: 31 }, (_, k): V3 => {
            const y = top + ((end - top) * k) / 30;
            // The rays spread out a little on their way down.
            const wide = 0.12 + ((3.75 - y) / 3.45) * 0.88;
            return [X + x * wide + Math.sin(y * 34) * 0.045, y, z * wide];
          }),
          top - end > 0.12,
        );
      });
    };
    if (mode === "hand") {
      const flesh = kit.material("#EDBB95", { opacity: 0.55 });
      const bone = kit.material("#F8FAFC");
      const palm = kit.mesh(new THREE.SphereGeometry(0.62, 26, 18), flesh, [
        X,
        HAND,
        0.25,
      ]);
      palm.scale.set(0.95, 0.3, 1.05);
      palm.userData.lift = 0.6;
      const broken: THREE.Object3D[] = [];
      const lay = (x: number, y: number): V3 => [X + x, HAND, 0.45 - y];
      FINGERS.forEach(({ points, r }, f) => {
        const skin = kit.mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(
              points.map(([x, y]) => new THREE.Vector3(...lay(x, y))),
            ),
            20,
            r * 1.35,
            10,
          ),
          flesh,
        );
        skin.userData.lift = 0.6;
        const [ex, ey] = points[points.length - 1];
        kit.mesh(
          new THREE.SphereGeometry(r * 1.35, 14, 10),
          flesh,
          lay(ex, ey),
        ).userData.lift = 0.6;
        for (let i = 0; i + 1 < points.length; i++) {
          const [ax, ay] = points[i];
          const [bx, by] = points[i + 1];
          const at = (u: number): V3 =>
            lay(ax + (bx - ax) * u, ay + (by - ay) * u);
          rod(kit, "#F8FAFC", r * 0.42)(at(0.08), at(0.92));
          for (const u of [0.08, 0.92])
            kit.mesh(new THREE.SphereGeometry(r * 0.56, 12, 10), bone, at(u));
          if (f === 2 && i === 1) {
            const crack = kit.box(
              [0.17, 0.17, 0.045],
              kit.material(INK.current),
              at(0.5),
            );
            crack.rotation.y = 0.5;
            broken.push(crack);
          }
        }
      });
      // Wrist
      kit.cylinder(0.3, 0.85, flesh, [X, HAND, 1.05]).rotation.x = Math.PI / 2;
      for (const x of [-0.12, 0.12])
        rod(kit, "#F8FAFC", 0.065)([X + x, HAND, 0.65], [X + x, HAND, 1.5]);
      const tones = {
        flesh: new THREE.MeshBasicMaterial(),
        bone: new THREE.MeshBasicMaterial(),
        gap: new THREE.MeshBasicMaterial(),
      };
      const S = 1.02;
      const on = (x: number, y: number): V3 => [x * S, y * S - 0.28, 0];
      flat(tones.flesh, [on(0, 0.12), on(0, -0.35)], 0.52, 0.5);
      flat(tones.flesh, [on(0, -0.35), on(0, -1.05)], 0.27, 0.5);
      FINGERS.forEach(({ points, r }) =>
        flat(
          tones.flesh,
          points.map(([x, y]) => on(x, y)),
          r * 1.35,
          0.5,
        ),
      );
      FINGERS.forEach(({ points, r }) => {
        for (let i = 0; i + 1 < points.length; i++) {
          const [ax, ay] = points[i];
          const [bx, by] = points[i + 1];
          flat(
            tones.bone,
            [
              on(ax + (bx - ax) * 0.1, ay + (by - ay) * 0.1),
              on(ax + (bx - ax) * 0.88, ay + (by - ay) * 0.88),
            ],
            r * 0.52,
            1,
          );
        }
        const [fx, fy] = points[0];
        flat(
          tones.bone,
          [on(fx * 0.92, fy - 0.08), on(fx * 0.5, -0.42)],
          r * 0.42,
          1,
        );
      });
      for (const x of [-0.11, 0.11])
        flat(tones.bone, [on(x, -0.55), on(x, -1.05)], 0.07, 1);
      const [ga, gb] = [FINGERS[2].points[1], FINGERS[2].points[2]];
      const gap = kit.box(
        [0.26, 0.055, 0.01],
        tones.gap,
        [((ga[0] + gb[0]) / 2) * S, ((ga[1] + gb[1]) / 2) * S - 0.28, 0.06],
        board,
      );
      gap.rotation.z = 0.5;
      gap.userData.lift = 1.6;
      return ({ t, v }) => {
        const p = passes(v);
        tones.flesh.color.copy(grey(p.flesh * 0.82));
        tones.bone.color.copy(grey(p.bone * 0.82));
        tones.gap.color.copy(grey(p.flesh * 0.8));
        gap.visible = v.b > 0.5;
        broken.forEach((crack) => (crack.visible = v.b > 0.5));
        draw(t, (x, z) =>
          Math.hypot(x, z - 0.2) < 0.55
            ? Math.abs(Math.sin(x * 11)) > 0.6
              ? p.bone
              : p.flesh
            : 1,
        );
      };
    }
    // Bag with things in it
    const cloth = kit.material("#2F6FE0", { opacity: 0.35 });
    const bag = kit.box([2.2, 0.75, 1.7], cloth, [X, HAND - 0.1, 0]);
    bag.userData.lift = 1;
    const handle = kit.mesh(
      new THREE.TorusGeometry(0.42, 0.05, 8, 30, Math.PI),
      kit.material("#1D4ED8"),
      [X, HAND - 0.1, 0.85],
    );
    handle.rotation.x = Math.PI / 2;
    const metal = kit.metal("#94A3B8");
    const Y = HAND - 0.12;
    kit.box([0.75, 0.16, 1.05], kit.material("#A16207"), [X - 0.6, Y, -0.05]);
    const ring = kit.mesh(new THREE.TorusGeometry(0.17, 0.045, 8, 26), metal, [
      X + 0.25,
      Y,
      -0.45,
    ]);
    ring.rotation.x = Math.PI / 2;
    rod(kit, "#94A3B8", 0.045)([X + 0.25, Y, -0.28], [X + 0.25, Y, 0.3]);
    for (const z of [0.12, 0.25])
      kit.box([0.17, 0.06, 0.06], metal, [X + 0.36, Y, z]);
    for (const s of [-1, 1]) {
      rod(
        kit,
        "#94A3B8",
        0.04,
      )([X + 0.78 + s * 0.13, Y, 0.5], [X + 0.78 - s * 0.16, Y, -0.55]);
      const grip = kit.mesh(new THREE.TorusGeometry(0.13, 0.04, 8, 24), metal, [
        X + 0.78 + s * 0.17,
        Y,
        0.62,
      ]);
      grip.rotation.x = Math.PI / 2;
    }
    const tones = {
      cloth: new THREE.MeshBasicMaterial(),
      book: new THREE.MeshBasicMaterial(),
      metal: new THREE.MeshBasicMaterial({ color: "#F8FAFC" }),
    };
    kit.box([2.2, 1.75, 0.01], tones.cloth, [0, 0, 0.03], board).userData.lift =
      0.5;
    kit.box(
      [0.75, 1.05, 0.01],
      tones.book,
      [-0.6, 0.05, 0.05],
      board,
    ).userData.lift = 0.9;
    const circle = (x: number, y: number, r: number) => {
      const shape = kit.mesh(
        new THREE.TorusGeometry(r, 0.045, 6, 28),
        tones.metal,
        [x, y, 0.07],
        board,
      );
      shape.userData.lift = 1.4;
    };
    circle(0.25, 0.45, 0.17);
    flat(
      tones.metal,
      [
        [0.25, 0.28, 0],
        [0.25, -0.3, 0],
      ],
      0.045,
      1.4,
    );
    for (const y of [-0.12, -0.25])
      flat(
        tones.metal,
        [
          [0.27, y, 0],
          [0.42, y, 0],
        ],
        0.035,
        1.4,
      );
    for (const s of [-1, 1]) {
      flat(
        tones.metal,
        [
          [0.78 + s * 0.13, -0.5, 0],
          [0.78 - s * 0.16, 0.55, 0],
        ],
        0.04,
        1.4,
      );
      circle(0.78 + s * 0.17, -0.62, 0.13);
    }
    return ({ t, v }) => {
      const p = passes(v);
      tones.cloth.color.copy(grey(0.78));
      tones.book.color.copy(grey(Math.sqrt(p.bone) * 0.82));
      draw(t, (x) => (x > 0.2 && x < 0.95 ? 0.01 : 0.9));
    };
  },
};

export default function XRayHand() {
  return <Stage lab={lab} />;
}
