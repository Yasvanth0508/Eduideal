"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  column,
  INK,
  num,
  Stage,
  winding,
  type Lab,
} from "../../shared/lab";
import { source } from "../../shared/ac";

const R = 8;
const L = 0.0013;
const C = 2e-5;
const hertz = (x: number) => 20 * 10 ** x;
const low = (f: number) => R / Math.hypot(R, 2 * Math.PI * f * L);
const high = (f: number) => R / Math.hypot(R, 1 / (2 * Math.PI * f * C));
const lab: Lab = {
  title: "Bass Here, Treble There",
  badge: "X_L = 2πfL, X_C = 1/2πfC",
  view: { position: [0.4, 3.2, 9.3], target: [0, 2, 0] },
  controls: [
    {
      id: "x",
      label: "Pitch of the sound",
      min: 0,
      max: 3,
      step: 0.05,
      initial: 0.4,
      display: (value) => `${num(hertz(value), 0)} Hz`,
    },
  ],
  readouts: ({ x }) => {
    const f = hertz(x);
    return [
      ["Reactance of the coil 2πfL", `${num(2 * Math.PI * f * L, 1)} Ω`],
      [
        "Reactance of the capacitor 1/2πfC",
        `${num(1 / (2 * Math.PI * f * C), 1)} Ω`,
      ],
      ["Resistance of each speaker", "8 Ω"],
    ];
  },
  modes: [
    {
      id: "speakers",
      label: "Two speakers",
      steps: [
        {
          title: "One box, two speakers",
          text: "The large speaker is joined through a coil, the small one through a capacitor. Play a deep tone: only the large one moves.",
          set: { x: 0.4 },
        },
        {
          title: "Why is the small one silent?",
          text: "At a low frequency the capacitor has a very large reactance. It nearly blocks the current.",
          equation: "X_C = 1 / 2πfC → large",
          set: { x: 0.6 },
        },
        {
          title: "Raise the pitch",
          text: "In the middle both reactances are equal and both speakers play.",
          equation: "X_L = X_C",
          set: { x: 1.7 },
        },
        {
          title: "A high tone",
          text: "Now the coil has the large reactance and holds the current back. Only the small speaker plays.",
          equation: "X_L = 2πfL → large",
          set: { x: 2.7 },
        },
      ],
      legend: [
        [INK.copper, "Coil: lets low frequencies pass"],
        ["#0E9AA7", "Capacitor: lets high frequencies pass"],
        [INK.current, "Current in each branch"],
      ],
      takeaway:
        "X_L grows with the frequency, X_C falls. Real loudspeaker boxes split bass and treble in this way.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.2, 2.8);
    source(kit, [-3.35, 2.05, 0], 0.5);
    kit.label("Music signal", [-3.35, 1.25, 0]);
    const rows = [
      { y: 3.05, big: true },
      { y: 1.05, big: false },
    ].map(({ y, big }) => {
      kit.wire(
        [
          [-3.35, 2.05 + (big ? 0.5 : -0.5), 0],
          [-3.35, y, 0],
          [big ? -1.75 : -1.2, y, 0],
        ],
        "#94A3B8",
        0.05,
      );
      kit.wire(
        [
          [big ? -0.15 : -0.7, y, 0],
          [1.5, y, 0],
        ],
        "#94A3B8",
        0.05,
      );
      if (big)
        kit.mesh(winding(0.34, 1.6, 8, 0.05), kit.metal(INK.copper), [
          -0.95,
          y,
          0,
        ]);
      else
        for (const x of [-1.2, -0.72])
          kit.box([0.1, 1, 0.9], kit.metal("#0E9AA7"), [x, y, 0]);
      const size = big ? 0.92 : 0.55;
      const frame = kit.cylinder(size, 0.4, kit.material("#334155"), [
        1.95,
        y,
        0,
      ]);
      frame.rotation.z = Math.PI / 2;
      const cone = kit.group([2.2, y, 0]);
      const skin = kit.mesh(
        new THREE.CylinderGeometry(size * 0.88, size * 0.3, 0.3, 32, 1, true),
        kit.material(big ? "#A16207" : "#0E9AA7", { side: THREE.DoubleSide }),
        [0, 0, 0],
        cone,
      );
      skin.rotation.z = -Math.PI / 2;
      const cap = kit.mesh(
        new THREE.SphereGeometry(size * 0.34, 18, 12),
        kit.material("#1F2937"),
        [-0.08, 0, 0],
        cone,
      );
      cap.scale.x = 0.5;
      const waves = Array.from({ length: 3 }, () => {
        const ring = kit.mesh(
          new THREE.TorusGeometry(1, 0.03, 6, 40),
          kit.material(big ? "#CA8A04" : "#0E9AA7", { opacity: 0.5 }),
          [0, y, 0],
        );
        ring.rotation.y = Math.PI / 2;
        return ring;
      });
      const dots = Array.from({ length: 12 }, () =>
        kit.ion("", INK.current, 0.085),
      );
      const show = column(kit, [0.65, y - 0.72, 0.7], 0.62, INK.current, 0.12);
      return { y, big, size, cone, waves, dots, show };
    });
    kit.label("Coil", [-0.95, 3.75, 0], { tone: INK.copper });
    kit.label("Capacitor", [-0.95, 0.25, 0.3], { tone: "#0E9AA7" });
    const tag = kit.label("", [-3.35, 2.9, 0], { tone: INK.voltage });
    let phase = 0;
    return ({ dt, t, v }) => {
      const f = hertz(v.x);
      // The picture swings slowly; a higher pitch only looks faster.
      phase += dt * (3 + v.x * 6);
      tag(`${num(f, 0)} Hz`);
      rows.forEach(({ y, big, size, cone, waves, dots, show }) => {
        const part = big ? low(f) : high(f);
        const swing = Math.sin(phase) * part;
        cone.position.x = 2.2 + swing * 0.16;
        waves.forEach((ring, i) => {
          const u = (t * (0.45 + v.x * 0.12) + i / 3) % 1;
          ring.visible = part > 0.3;
          ring.position.x = 2.5 + u * 1.5;
          ring.scale.setScalar(size * (0.5 + u * 0.75) * clamp(part + 0.15));
        });
        dots.forEach((dot, i) => {
          const home = -3.1 + ((i + 0.5) / 12) * 4.5;
          const inGap = !big && home > -1.35 && home < -0.55;
          dot.visible = !inGap;
          dot.position.set(
            home + swing * 0.24,
            y + (big && home > -1.75 && home < -0.15 ? 0.36 : 0),
            0.08,
          );
        });
        show(part);
      });
    };
  },
};

export default function FrequencyGate() {
  return <Stage lab={lab} />;
}
