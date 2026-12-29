"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  noise,
  num,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

const COLOURS = [
  "#DC2626",
  "#F97316",
  "#EAB308",
  "#22C55E",
  "#2563EB",
  "#7C3AED",
];
const lab: Lab = {
  title: "Light That Marches in Step",
  badge: "Visible light: laser",
  view: { position: [0.7, 3.1, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "n",
      label: "Atoms ready to send light",
      unit: "%",
      min: 20,
      max: 100,
      step: 10,
      initial: 100,
      modes: ["inside"],
    },
  ],
  readouts: (v, mode) =>
    mode === "compare"
      ? [
          ["Lamp", "all colours, all directions"],
          ["Laser", "one colour, one direction, one phase"],
        ]
      : [
          ["Visible light", "about 400 nm to 800 nm"],
          ["Atoms ready", `${num(v.n, 0)} %`],
          ["Laser", v.n > 50 ? "light grows" : "light dies out"],
        ],
  modes: [
    {
      id: "compare",
      label: "Lamp and laser",
      steps: [
        {
          title: "An ordinary lamp",
          text: "Every atom sends out its own short wave, when it likes. The waves have many colours and run in all directions. Our eyes see white light.",
          set: {},
        },
        {
          title: "A laser",
          text: "In the lower tube all waves have the same colour, the same direction and the same phase. Crest runs beside crest.",
          set: {},
        },
        {
          title: "What is it good for?",
          text: "The beam stays narrow over a long distance. It reads discs and bar codes, carries data in glass fibres and cuts steel.",
          set: {},
        },
      ],
      legend: [
        [INK.gold, "Lamp: waves of all colours"],
        ["#DC2626", "Laser: equal waves in step"],
      ],
      takeaway:
        "Laser: Light Amplification by Stimulated Emission of Radiation.",
    },
    {
      id: "inside",
      label: "Inside a laser",
      steps: [
        {
          title: "Atoms with energy",
          text: "A pump gives energy to the atoms in the tube. The bright atoms are ready to send light.",
          set: { n: 100 },
        },
        {
          title: "One makes two",
          text: "A light wave passes a bright atom and stimulates it. The atom sends out an equal wave, exactly in step. Now there are two, then four, then eight.",
          equation: "stimulated emission",
          set: { n: 100 },
        },
        {
          title: "To and fro",
          text: "Two mirrors send the light through the tube again and again. The right mirror lets a small part out: this is the laser beam.",
          set: { n: 100 },
        },
        {
          title: "Too few bright atoms",
          text: "Atoms without energy swallow the light. Then the laser does not start.",
          set: { n: 20 },
        },
      ],
      legend: [
        ["#F87171", "Atom with energy"],
        ["#94A3B8", "Atom without energy"],
        ["#DC2626", "Light waves in step"],
        ["#CBD5E1", "Mirrors"],
      ],
      takeaway: "Each wave copies itself. This is how the light is amplified.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 2.6);
    if (mode === "compare") {
      const lamp = kit.bulb([-0.9, 2.75, 0]);
      lamp.group.scale.setScalar(1.1);
      kit.label("Lamp", [-3.3, 3.9, 0], { tone: INK.gold });
      const sparks = Array.from({ length: 15 }, (_, i) => ({
        a: noise(i, 3) * Math.PI * 2,
        start: noise(i, 7),
        length: 0.24 + (5 - (i % 6)) * 0.035,
        speed: 0.42 + noise(i, 11) * 0.12,
        line: string(kit, COLOURS[i % 6], 0.03),
      }));
      kit.box([1.7, 0.75, 0.9], kit.material("#334155"), [-3, 0.95, 0]);
      kit.cylinder(0.2, 0.2, kit.metal(INK.gold), [-2.1, 0.95, 0]).rotation.z =
        Math.PI / 2;
      kit.label("Laser", [-3.3, 1.75, 0], { tone: "#DC2626" });
      const beam = [-0.24, 0, 0.24].flatMap((z) =>
        [0.82, 1.08].map((y) => ({
          y,
          z,
          line: string(kit, "#DC2626", 0.028),
        })),
      );
      const spot = kit.ion("", "#F87171", 0.18);
      spot.position.set(3.62, 0.95, 0);
      kit.box([0.08, 1.5, 1.6], kit.material("#E2E8F0"), [3.75, 0.95, 0]);
      return ({ t }) => {
        lamp.set(0.75);
        sparks.forEach(({ a, start, length, speed, line }) => {
          const u = wrap(t * speed + start);
          const r = 0.45 + u * 2.7;
          const dx = Math.cos(a);
          const dy = Math.sin(a);
          const points: V3[] = [];
          for (let k = 0; k <= 34; k++) {
            const s = r + (k / 34) * 0.75;
            const side =
              Math.sin((s / length) * Math.PI * 2) *
              0.1 *
              Math.sin((Math.PI * k) / 34);
            const y = 3.2 + dy * s + dx * side;
            if (y < 1.85 || y > 4.35) break;
            points.push([-0.9 + dx * s * 1.05 - dy * side, y, 0.1]);
          }
          line.draw(points, points.length > 8);
        });
        beam.forEach(({ y, z, line }) =>
          line.draw(
            Array.from({ length: 151 }, (_, k): V3 => {
              const x = -1.95 + (k / 150) * 5.55;
              return [
                x,
                y + Math.sin(((x - t * 1.3) / 0.62) * Math.PI * 2) * 0.085,
                z,
              ];
            }),
          ),
        );
        spot.scale.setScalar(1 + Math.sin(t * 9) * 0.06);
      };
    }
    const [LEFT, RIGHT] = [-3.2, 1.9];
    const Y = 2.2;
    const tube = kit.cylinder(
      0.98,
      RIGHT - LEFT,
      kit.material("#DCEBF7", { opacity: 0.28 }),
      [(LEFT + RIGHT) / 2, Y, 0],
    );
    tube.rotation.z = Math.PI / 2;
    tube.userData.lift = 1.2;
    for (const [x, thick, name] of [
      [LEFT - 0.12, 0.16, "Mirror"],
      [RIGHT + 0.12, 0.1, "Half mirror"],
    ] as const) {
      const mirror = kit.cylinder(
        1.08,
        thick,
        kit.metal(x < 0 ? "#94A3B8" : "#CBD5E1"),
        [x, Y, 0],
      );
      mirror.rotation.z = Math.PI / 2;
      kit.label(name, [x, 0.75, 0.5]);
    }
    // Pump lamp wound round the tube
    for (let i = 0; i < 4; i++) {
      const ring = kit.mesh(
        new THREE.TorusGeometry(1.12, 0.05, 8, 48),
        kit.material("#A78BFA"),
        [LEFT + 0.75 + i * 1.2, Y, 0],
      );
      ring.rotation.y = Math.PI / 2;
    }
    kit.label("Pump", [-2.4, 3.75, 0], { tone: INK.voltage });
    const ROWS = [-0.6, -0.2, 0.2, 0.6];
    const atoms = Array.from({ length: 32 }, (_, i) => {
      const x = LEFT + 0.4 + (i % 8) * 0.62;
      const row = Math.floor(i / 8);
      const paint = kit.material("#94A3B8");
      const ball = kit.mesh(new THREE.SphereGeometry(0.115, 16, 12), paint, [
        x + (row % 2) * 0.2,
        Y + ROWS[row],
        row % 2 ? 0.18 : -0.18,
      ]);
      return {
        x: x + (row % 2) * 0.2,
        order: (i * 11) % 32,
        paint,
        ball,
        rest: 0,
      };
    });
    const waves = Array.from({ length: 8 }, () =>
      string(kit, "#DC2626", 0.026),
    );
    const beam = [-0.2, 0, 0.2].map((y) => ({
      y,
      line: string(kit, "#DC2626", 0.03),
    }));
    const lit = new THREE.Color("#F87171");
    const grey = new THREE.Color("#94A3B8");
    let way = 1;
    let x = LEFT;
    let strong = 0.13;
    return ({ dt, t, v }) => {
      const share = v.n / 100;
      const before = x;
      x += way * dt * 2.1;
      const gain = share > 0.5 ? (share - 0.42) * 1.15 : -0.55;
      strong = clamp(strong * Math.exp(gain * dt), 0.045, 1);
      if (x > RIGHT) way = -1;
      if (x < LEFT) {
        way = 1;
        // The next flash starts again from one wave, so the growth can be seen.
        if (strong > 0.96) strong = 0.13;
        if (strong < 0.06) strong = 0.13;
      }
      atoms.forEach((atom) => {
        const passed = (atom.x - before) * (atom.x - x) <= 0;
        const ready = atom.order < share * 32;
        if (passed && ready && noise(atom.order, Math.floor(t * 3)) < 0.55)
          atom.rest = 0.7;
        atom.rest = Math.max(0, atom.rest - dt);
        atom.paint.color
          .copy(grey)
          .lerp(lit, ready && atom.rest < 0.05 ? 1 : 0);
        atom.ball.scale.setScalar(
          ready && atom.rest < 0.05
            ? 1.15 + Math.sin(t * 8 + atom.order) * 0.08
            : 0.9,
        );
      });
      const count = Math.max(1, Math.round(strong * 8));
      waves.forEach((line, i) => {
        // The waves fill the tube from the middle outwards.
        const order = i % 2 ? (i + 1) / 2 : -i / 2;
        const here = Math.abs(order) * 2 - (order > 0 ? 1 : 0) < count;
        const a = clamp(x - 1.5, LEFT, RIGHT);
        const b = clamp(x + 1.5, LEFT, RIGHT);
        line.draw(
          Array.from({ length: 61 }, (_, k): V3 => {
            const px = a + ((b - a) * k) / 60;
            return [
              px,
              Y +
                order * 0.2 +
                Math.sin(((px - way * t * 2.1) / 0.5) * Math.PI * 2) * 0.065,
              0.3,
            ];
          }),
          here && b - a > 0.3,
        );
      });
      const out = clamp((strong - 0.3) * 1.5);
      beam.forEach(({ y, line }) =>
        line.draw(
          Array.from({ length: 51 }, (_, k): V3 => {
            const px = RIGHT + 0.2 + (k / 50) * 1.9;
            return [
              px,
              Y +
                y +
                Math.sin(((px - t * 2.1) / 0.5) * Math.PI * 2) * 0.075 * out,
              0,
            ];
          }),
          out > 0.05,
        ),
      );
    };
  },
};

export default function LaserInStep() {
  return <Stage lab={lab} />;
}
