"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { fieldRing } from "../../shared/magnets";
import { E_TONE } from "../../shared/waves";

const lab: Lab = {
  title: "The Missing Current",
  badge: "I_D = ε₀ dφ/dt",
  view: { position: [2.4, 3.3, 8.8], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Charging current I",
      unit: "A",
      min: 0,
      max: 2,
      step: 0.1,
      initial: 1,
    },
    {
      id: "s",
      label: "Shape of the surface",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
      modes: ["surface"],
      display: (value) =>
        value < 20 ? "flat disc" : value > 80 ? "box into the gap" : "bulging",
    },
  ],
  readouts: (v, mode) => {
    const inside = mode === "surface" && v.s > 60;
    return [
      ["Conduction current in the wire", `${num(v.i, 1)} A`],
      ["Displacement current in the gap", `${num(v.i, 1)} A`],
      ...(mode === "surface"
        ? ([
            [
              "Current through the surface",
              inside
                ? `I = 0, I_D = ${num(v.i, 1)} A`
                : `I = ${num(v.i, 1)} A, I_D = 0`,
            ],
          ] as [string, string][])
        : ([
            [
              "Change of electric flux dφ/dt",
              `${num(v.i / 8.854e-12 / 1e11, 2)} × 10¹¹ V m/s`,
            ],
          ] as [string, string][])),
    ];
  },
  modes: [
    {
      id: "gap",
      label: "Look into the gap",
      steps: [
        {
          title: "A current with a hole",
          text: "A capacitor is being charged. In the wires electrons flow, but none of them crosses the gap between the plates.",
          set: { i: 1 },
        },
        {
          title: "Yet there is a magnetic field",
          text: "Rings of magnetic field stand round the wire and also round the empty gap. What makes the field there?",
          set: { i: 1 },
        },
        {
          title: "The growing electric field",
          text: "Charge gathers on the plates and the electric field grows. This change acts like a current: the displacement current. It is as large as the current in the wire.",
          equation: "I_D = ε₀ dφ/dt = I",
          set: { i: 1.8 },
        },
        {
          title: "No change, no displacement current",
          text: "Stop charging. The electric field stays, but it is steady. The rings disappear everywhere.",
          equation: "dφ/dt = 0 → I_D = 0",
          set: { i: 0 },
        },
      ],
      legend: [
        [INK.electron, "Electrons"],
        [INK.current, "Conduction current I"],
        [INK.heat, "Displacement current I_D"],
        [E_TONE, "Electric field"],
        [INK.magnetic, "Magnetic field"],
      ],
      takeaway:
        "A changing electric field makes a magnetic field, just as a current does.",
    },
    {
      id: "surface",
      label: "Maxwell's puzzle",
      steps: [
        {
          title: "A flat surface",
          text: "Choose the green loop and a flat surface across it. The wire goes through it, so the law of Ampere gives a magnetic field.",
          equation: "∮B·dl = μ₀ I",
          set: { s: 0, i: 1 },
        },
        {
          title: "The same loop, another surface",
          text: "Now pull the surface into the gap like a box. It has the same loop as its edge, but no wire goes through it. The old law would give zero field: a contradiction!",
          equation: "I = 0 ?",
          set: { s: 100 },
        },
        {
          title: "Maxwell's solution",
          text: "Something does pass through the box: a changing electric flux. With the displacement current both surfaces give the same answer.",
          equation: "∮B·dl = μ₀ (I + I_D)",
          set: { s: 100, i: 1.8 },
        },
      ],
      legend: [
        ["#16A34A", "Loop"],
        ["#86EFAC", "Surface that ends at the loop"],
        [INK.current, "Conduction current"],
        [INK.heat, "Displacement current"],
      ],
      takeaway:
        "The Ampere-Maxwell law gives the same field for every surface.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.2, 2.8);
    const Y = 2.15;
    const HALF = 0.62;
    const R = 0.95;
    for (const side of [-1, 1]) {
      const wire = kit.cylinder(0.075, 3.1, kit.metal(INK.copper), [
        side * (HALF + 1.55),
        Y,
        0,
      ]);
      wire.rotation.z = Math.PI / 2;
      const plate = kit.cylinder(R, 0.09, kit.metal("#94A3B8"), [
        side * HALF,
        Y,
        0,
      ]);
      plate.rotation.z = Math.PI / 2;
    }
    const electrons = Array.from({ length: 16 }, () => kit.electron());
    const spots = Array.from({ length: 19 }, (_, i) => {
      const ring = i === 0 ? 0 : i < 7 ? 1 : 2;
      const count = ring === 0 ? 1 : ring === 1 ? 6 : 12;
      const a = ((ring === 2 ? i - 7 : i - 1) / count) * Math.PI * 2;
      return {
        y: Math.sin(a) * ring * 0.36,
        z: Math.cos(a) * ring * 0.36,
        order: (i * 8) % 19,
      };
    });
    const charges = [-1, 1].map((side) =>
      spots.map(({ y, z, order }) => {
        const ball =
          side < 0 ? kit.ion("+", INK.positive, 0.09) : kit.electron();
        ball.position.set(side * (HALF - 0.12), Y + y, z);
        return { ball, order };
      }),
    );
    const field = spots
      .slice(0, 7)
      .map(({ y, z }) => ({ y, z, draw: vector(kit, E_TONE, 0.032) }));
    const flows = [-2.35, 2.35].map((x) => ({
      x,
      draw: vector(kit, INK.current, 0.07),
    }));
    const shift = [-0.62, 0.62].map((z) => ({
      z,
      draw: vector(kit, INK.heat, 0.06),
    }));
    const rings = [-2.6, -1.75, 0, 1.75, 2.6].map((x) => {
      const holder = kit.group([x, Y, 0]);
      holder.rotation.z = -Math.PI / 2;
      return {
        x,
        ring: fieldRing(
          kit,
          [0, 0, 0],
          x === 0 ? 1.25 : 0.62,
          INK.magnetic,
          holder,
          0.03,
        ),
      };
    });
    const surface = mode === "surface";
    const names = surface
      ? null
      : [
          kit.label("Conduction current I", [-2.35, 3.45, 0], {
            tone: INK.current,
          }),
          kit.label("", [0, 3.9, 0], { tone: INK.heat }),
        ];
    let skin: { side: THREE.Mesh; base: THREE.Mesh } | null = null;
    if (surface) {
      const loop = kit.mesh(
        new THREE.TorusGeometry(1.35, 0.055, 9, 60),
        kit.material("#16A34A"),
        [-1.35, Y, 0],
      );
      loop.rotation.y = Math.PI / 2;
      const paint = kit.material("#86EFAC", {
        opacity: 0.34,
        side: THREE.DoubleSide,
      });
      const side = kit.mesh(
        new THREE.CylinderGeometry(1.33, 1.33, 1, 44, 1, true),
        paint,
        [0, Y, 0],
      );
      side.rotation.z = Math.PI / 2;
      const base = kit.mesh(new THREE.CircleGeometry(1.33, 44), paint, [
        0,
        Y,
        0,
      ]);
      base.rotation.y = Math.PI / 2;
      side.userData.lift = 0.6;
      skin = { side, base };
      kit.label("Loop", [-1.35, 3.8, 0], { tone: "#16A34A" });
    }
    const word = surface
      ? kit.label("", [0.6, 0.45, 0.5], { tone: INK.heat })
      : null;
    let phase = 0;
    let q = 0.15;
    let emptying = false;
    return ({ dt, v }) => {
      // Charge up slowly, then empty the plates quickly and start again.
      if (q >= 1) emptying = true;
      if (q <= 0.08) emptying = false;
      q = clamp(emptying ? q - dt * 2.2 : q + v.i * dt * 0.13, 0.06, 1);
      const on = v.i > 0.05 && !emptying;
      const current = on ? v.i : 0;
      const way = 1;
      phase = wrap(phase - current * dt * 0.07);
      electrons.forEach((ball, i) => {
        // Eight electrons in each wire; they reach the plate but never cross.
        const u = wrap(phase + (i % 8) / 8);
        const right = i >= 8;
        ball.position.set(
          right ? HALF + 0.1 + u * 3 : -HALF - 3.1 + u * 3,
          Y,
          0.09,
        );
        ball.scale.setScalar(Math.max(0.01, Math.min(1, u * 9, (1 - u) * 9)));
      });
      charges.forEach((list) =>
        list.forEach(
          ({ ball, order }) => (ball.visible = q * 19 > order + 0.5),
        ),
      );
      const reach = 0.12 + q * 0.32;
      field.forEach(({ y, z, draw }) =>
        draw([-reach, Y + y, z], [reach, Y + y, z], q > 0.08),
      );
      flows.forEach(({ x, draw }) => {
        const size = 0.25 + v.i * 0.3;
        draw([x - way * size, Y + 0.95, 0], [x + way * size, Y + 0.95, 0], on);
      });
      shift.forEach(({ z, draw }) => {
        const size = 0.12 + v.i * 0.17;
        draw([-way * size, Y + 0.05, z], [way * size, Y + 0.05, z], on);
      });
      rings.forEach(({ x, ring }) => {
        ring.turn(way);
        ring.group.visible = on && !(surface && Math.abs(x) < 2);
        ring.group.scale.setScalar(0.85 + v.i * 0.1);
      });
      names?.[1](
        emptying
          ? "Empty the plates and start again"
          : on
            ? "Displacement current"
            : "Field steady: no current",
      );
      if (skin) {
        const s = clamp(v.s / 100);
        const deep = 0.02 + s * 1.35;
        skin.side.scale.y = deep;
        skin.side.position.x = -1.35 + deep / 2;
        skin.base.position.x = -1.35 + deep;
        word?.(
          s > 0.6
            ? "Only changing flux passes"
            : s < 0.3
              ? "The wire passes through: I"
              : "",
        );
      }
    };
  },
};

export default function MissingCurrent() {
  return <Stage lab={lab} />;
}
