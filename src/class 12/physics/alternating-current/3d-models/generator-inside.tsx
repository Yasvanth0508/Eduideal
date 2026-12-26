"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  plot,
  rod,
  smooth,
  Stage,
  vector,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { clock, clockControls, rad } from "../../shared/ac";
import { aroundBox } from "../../shared/coils";
import { POLE } from "../../shared/magnets";

const PARTS = [
  "Field magnet",
  "Armature ABCD",
  "Slip rings",
  "Brushes and load",
];
const H = 0.85;
const D = 0.72;
const lab: Lab = {
  title: "Open the Generator",
  badge: "Mechanical → electrical energy",
  view: { position: [2.4, 3.9, 9], target: [0, 1.95, 0] },
  controls: [
    {
      id: "s",
      label: "Put the parts together",
      min: 0,
      max: 4,
      step: 1,
      initial: 1,
      modes: ["parts"],
      display: (value) =>
        value < 0.5 ? "nothing yet" : PARTS[Math.min(3, Math.round(value) - 1)],
    },
    ...clockControls.map((control) => ({
      ...control,
      modes: ["work"],
      label: control.id === "u" ? "Angle θ of the coil" : control.label,
    })),
  ],
  readouts: (v, mode) =>
    mode === "parts"
      ? [["Field of the magnet", "about 1 to 2 T"]]
      : v.run > 0.5
        ? [["Emf", "ε = ε₀ sin ωt"]]
        : [
            ["Flux NBA cosθ", `${num(Math.cos(rad(v.u)) * 100, 0)} %`],
            ["Emf ε₀ sinθ", `${num(Math.sin(rad(v.u)) * 100, 0)} %`],
          ],
  modes: [
    {
      id: "parts",
      label: "The parts",
      steps: [
        {
          title: "Field magnet",
          text: "Two strong pole pieces N and S make a magnetic field between them.",
          set: { s: 1 },
        },
        {
          title: "Armature",
          text: "The rectangular coil ABCD has many turns of insulated wire on a laminated iron core. It can turn between the poles.",
          set: { s: 2 },
        },
        {
          title: "Slip rings",
          text: "The two ends of the coil are joined to two metal rings, R₁ and R₂. The rings turn with the coil.",
          set: { s: 3 },
        },
        {
          title: "Brushes and load",
          text: "Two fixed brushes B₁ and B₂ touch the rings. They lead the current from the turning coil to the lamp.",
          set: { s: 4 },
        },
      ],
      legend: [
        [INK.copper, "Armature coil"],
        [INK.gold, "Slip rings"],
        ["#334155", "Brushes"],
        ["#93C5FD", "Magnetic field"],
      ],
      takeaway: "Coil and rings turn, magnet and brushes stand still.",
    },
    {
      id: "work",
      label: "How it works",
      steps: [
        {
          title: "Coil across the field",
          text: "The plane of the coil is perpendicular to B. The flux is largest, but at this moment the sides move along the field lines: no emf.",
          equation: "θ = 0°, φ = NBA, ε = 0",
          set: { run: 0, u: 0 },
        },
        {
          title: "A quarter turn",
          text: "The sides AB and CD cut straight across the field in opposite directions. The current runs from A to B and from C to D: once round the coil.",
          equation: "θ = 90°, ε = ε₀",
          set: { run: 0, u: 90 },
        },
        {
          title: "Half a turn",
          text: "The flux is largest again, now through the back of the coil. The emf is zero and is about to change its sign.",
          set: { run: 0, u: 180 },
        },
        {
          title: "Three quarters",
          text: "AB and CD have changed places. The current in each side is reversed, and so is the current in the lamp.",
          equation: "θ = 270°, ε = −ε₀",
          set: { run: 0, u: 270 },
        },
        {
          title: "Turn it steadily",
          text: "One full turn gives one full wave.",
          equation: "ε = NBAω sin ωt",
          set: { run: 1 },
        },
      ],
      legend: [
        [INK.current, "Induced current"],
        [INK.velocity, "Motion of the sides"],
        [INK.voltage, "Emf"],
        [INK.gold, "Slip rings"],
      ],
      takeaway:
        "The slip rings keep the same end of the coil on the same brush. So the current outside alternates.",
    },
  ],
  build(kit, mode) {
    const work = mode === "work";
    const X = work ? -1.75 : -0.2;
    const Y = 2.75;
    kit.shadow(X, 0, 5, 3);
    const group = () => kit.group([X, Y, 0]);
    const magnet = group();
    for (const [side, name] of [
      [-1, "N"],
      [1, "S"],
    ] as const) {
      kit.box(
        [0.62, 1.9, 1.5],
        kit.material(POLE[name]),
        [side * 1.5, 0, 0],
        magnet,
      );
      kit.box(
        [0.3, 1.5, 1.1],
        kit.material(POLE[name]),
        [side * 1.12, 0, 0],
        magnet,
      );
      kit.text(name, 0.95, "#ffffff", [side * 1.5, 0.1, 1.02], magnet);
    }
    for (const y of [-0.6, 0, 0.6])
      for (const z of [-0.42, 0.42])
        vector(kit, "#93C5FD", 0.02, magnet)([-0.93, y, z], [0.95, y, z]);
    const armature = group();
    const sides: [V3, V3][] = [
      [
        [0, -H, -D],
        [0, H, -D],
      ],
      [
        [0, H, -D],
        [0, H, D],
      ],
      [
        [0, H, D],
        [0, -H, D],
      ],
      [
        [0, -H, D],
        [0, -H, 0.12],
      ],
      [
        [0, -H, -0.12],
        [0, -H, -D],
      ],
    ];
    for (const [a, b] of sides) rod(kit, INK.copper, 0.075, armature)(a, b);
    const iron = kit.cylinder(
      0.36,
      1.2,
      kit.material("#94A3B8", { opacity: 0.5 }),
      [0, 0, 0],
      armature,
    );
    iron.userData.lift = -0.6;
    kit.cylinder(0.05, 3.5, kit.metal("#64748B"), [0, -0.55, 0], armature);
    (
      [
        ["A", -H, -D],
        ["B", H, -D],
        ["C", H, D],
        ["D", -H, D],
      ] as const
    ).forEach(([name, y, z]) =>
      kit.text(
        name,
        0.42,
        INK.dark,
        [0, y + (y > 0 ? 0.24 : -0.24), z * 1.12],
        armature,
      ),
    );
    const rings = group();
    const ringTags = group();
    const lead = kit.material(INK.copper);
    [
      [-1.35, -0.12],
      [-1.75, 0.12],
    ].forEach(([y, z], k) => {
      const ring = kit.mesh(
        new THREE.TorusGeometry(0.27, 0.075, 9, 32),
        kit.metal(INK.gold),
        [0, y, 0],
        rings,
      );
      ring.rotation.x = Math.PI / 2;
      kit.cylinder(0.035, Math.abs(y + H), lead, [0, (y - H) / 2, z], rings);
      kit.label(k ? "R₂" : "R₁", [-0.75, y, 0.2], {
        parent: ringTags,
        tone: INK.gold,
      });
    });
    const outside = group();
    for (const y of [-1.35, -1.75])
      kit.box(
        [0.34, 0.16, 0.2],
        kit.material("#334155"),
        [0.52, y, 0],
        outside,
      );
    const LX = 2.35;
    const cables = [
      rod(kit, "#334155", 0.035, outside),
      rod(kit, "#334155", 0.035, outside),
      rod(kit, "#334155", 0.035, outside),
    ];
    cables[0]([0.68, -1.35, 0], [LX, -1.35, 0]);
    cables[1]([0.68, -1.75, 0], [LX + 0.45, -1.75, 0]);
    cables[2]([LX + 0.45, -1.75, 0], [LX + 0.45, -1.35, 0]);
    const lamp = kit.bulb([X + LX + 0.22, Y - 1.32, 0]);
    cables.push(rod(kit, "#334155", 0.035, outside));
    cables[3]([LX, -1.35, 0], [LX + 0.45, -1.35, 0]);
    const show = [magnet, armature, rings, outside];
    let turn = 0;
    if (!work) {
      const name = kit.label("", [X, 4.5, 0]);
      const size = [0, 0, 0, 0];
      return ({ dt, v }) => {
        const upto = Math.round(v.s);
        turn += dt * (upto >= 2 ? 0.55 : 0);
        show.forEach((part, k) => {
          size[k] += ((k < upto ? 1 : 0) - size[k]) * Math.min(1, dt * 4);
          part.visible = size[k] > 0.02;
          if (k === 2) ringTags.visible = size[k] > 0.8;
          // New parts slide in from above, below or the right.
          const off = 1 - smooth(size[k], 0, 1);
          part.position.set(
            X + (k === 3 ? off * 2.4 : 0),
            Y + (k === 0 ? 0 : k === 1 ? off * 1.9 : k === 2 ? -off * 1.2 : 0),
            k === 0 ? -off * 2 : 0,
          );
        });
        armature.rotation.y = rings.rotation.y = turn;
        lamp.group.visible = size[3] > 0.5;
        lamp.set(size[3] > 0.95 ? Math.sin(turn) ** 2 : 0);
        name(upto ? PARTS[Math.min(3, upto - 1)] : "");
      };
    }
    const balls = Array.from({ length: 14 }, () =>
      kit.ion("", INK.current, 0.095, armature),
    );
    const moves = [
      vector(kit, INK.velocity, 0.055),
      vector(kit, INK.velocity, 0.055),
    ];
    const load = vector(kit, INK.current, 0.05, outside);
    const word = kit.label("", [X + LX - 0.2, Y - 2.25, 0.2], {
      tone: INK.current,
    });
    const graph = plot(
      kit,
      [1.35, 1.85, 0],
      2.55,
      2.1,
      ["θ (°)", "Emf"],
      [0, 360],
      [-1.1, 1.1],
    );
    graph.curve(INK.voltage, 0.045)((x) => Math.sin(rad(x)), 1);
    const dot = graph.dot(INK.voltage, 0.13);
    const tick = clock(48);
    let phase = 0;
    return ({ dt, v }) => {
      const angle = tick(dt, v);
      const a = rad(angle);
      armature.rotation.y = rings.rotation.y = a;
      const e = Math.sin(a);
      phase = wrap(phase + e * dt * 0.22);
      // From the lower end of AB up, across to C and down to D: a right hand round the normal.
      balls.forEach((ball, i) => {
        const [y, z] = aroundBox(phase + i / 14, [-H, H], [-D, D]);
        ball.position.set(0.02, y, z);
      });
      ([-1, 1] as const).forEach((side, k) => {
        const x = X + Math.sin(a) * D * side;
        const z = Math.cos(a) * D * side;
        const vx = Math.cos(a) * side * 0.62;
        const vz = -Math.sin(a) * side * 0.62;
        moves[k]([x, Y + 0.15, z], [x + vx, Y + 0.15, z + vz]);
      });
      const from = e > 0 ? LX + 0.15 : 0.85;
      const to = e > 0 ? 0.85 : LX + 0.15;
      const middle = (from + to) / 2;
      const reach = (to - from) * 0.5 * Math.abs(e);
      load(
        [middle - reach, -1.12, 0.1],
        [middle + reach, -1.12, 0.1],
        Math.abs(e) > 0.1,
      );
      word(
        Math.abs(e) < 0.1
          ? "No current"
          : e > 0
            ? "Current one way"
            : "Current the other way",
      );
      lamp.set(e * e * 0.9);
      dot(angle, e);
    };
  },
};

export default function GeneratorInside() {
  return <Stage lab={lab} />;
}
