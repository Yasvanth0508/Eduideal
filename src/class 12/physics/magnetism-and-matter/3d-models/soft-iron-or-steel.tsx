"use client";

import React from "react";
import * as THREE from "three";
import { clamp, INK, plot, Stage, winding, type Lab } from "../../shared/lab";

const atanh = (x: number) => 0.5 * Math.log((1 + x) / (1 - x));
const KIND = {
  iron: {
    name: "Soft iron",
    top: 1.5,
    rest: 0.95,
    force: 70,
    color: "#0E9AA7",
  },
  steel: { name: "Steel", top: 1.1, rest: 0.85, force: 420, color: "#D9363E" },
};
const branch = (
  { top, rest, force }: (typeof KIND)["iron"],
  h: number,
  sign: 1 | -1,
) => top * Math.tanh(((h + sign * force) * atanh(rest / top)) / force);
const lab: Lab = {
  title: "Soft Iron or Steel?",
  badge: "Choose the right core",
  view: { position: [0.3, 3, 9.3], target: [0, 1.95, 0] },
  controls: [
    {
      id: "on",
      label: "Crane current",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "On" : "Off"),
      modes: ["iron", "steel"],
    },
    {
      id: "h",
      label: "Magnetising intensity H",
      unit: "A/m",
      min: -1000,
      max: 1000,
      step: 20,
      initial: 1000,
      modes: ["loops"],
    },
  ],
  readouts: (v, mode) =>
    mode === "loops"
      ? [
          ["Coercivity of soft iron", "about 70 A/m (small)"],
          ["Coercivity of steel", "about 420 A/m (large)"],
          ["Energy lost in each cycle", "small for soft iron, large for steel"],
        ]
      : [
          ["Core", KIND[mode as "iron"].name],
          [
            "Load",
            v.on > 0.5
              ? "held"
              : mode === "iron"
                ? "dropped at once"
                : "still hanging after switching off",
          ],
        ],
  modes: [
    {
      id: "loops",
      label: "Two loops",
      steps: [
        {
          title: "Tall and narrow",
          text: "The loop of soft iron is tall and thin. B is large, and a very small reverse H removes it.",
          set: { h: 1000 },
        },
        {
          title: "Short and wide",
          text: "The loop of steel is lower but wide. A large reverse H is needed to destroy its magnetism.",
          set: { h: -420 },
        },
        {
          title: "Compare the areas",
          text: "The area is the energy turned into heat in every cycle. In a transformer this happens 50 times each second, so the core must be soft iron.",
          set: { h: 0 },
        },
      ],
      legend: [
        [KIND.iron.color, "Soft iron"],
        [KIND.steel.color, "Steel"],
      ],
      takeaway:
        "Small loop area: little energy is lost. Large coercivity: the magnet lasts.",
    },
    {
      id: "iron",
      label: "Crane with soft iron",
      steps: [
        {
          title: "Current off",
          text: "The core is not magnetic and the scrap lies on the ground.",
          set: { on: 0 },
        },
        {
          title: "Current on",
          text: "Soft iron becomes a strong magnet at once and lifts the scrap.",
          set: { on: 1 },
        },
        {
          title: "Current off: it lets go",
          text: "Its coercivity is so small that the magnetism vanishes. The load drops where you want it.",
          set: { on: 0 },
        },
      ],
      legend: [
        ["#64748B", "Soft iron core"],
        [INK.copper, "Coil"],
        [INK.gold, "Scrap iron"],
      ],
      takeaway:
        "Electromagnets need soft iron: easy to magnetise and easy to switch off.",
    },
    {
      id: "steel",
      label: "Crane with steel",
      steps: [
        {
          title: "Current on",
          text: "The steel core lifts the scrap too.",
          set: { on: 1 },
        },
        {
          title: "Current off: it holds on",
          text: "Steel keeps its magnetism. The load does not fall, so this crane is useless.",
          set: { on: 0 },
        },
        {
          title: "Good for something else",
          text: "This is just what a permanent magnet needs: a compass needle, a loudspeaker or a door catch.",
        },
      ],
      legend: [
        ["#475569", "Steel core"],
        [INK.copper, "Coil"],
        [INK.gold, "Scrap iron"],
      ],
      takeaway:
        "Permanent magnets need steel or alnico: high retentivity and high coercivity.",
    },
  ],
  build(kit, mode) {
    if (mode === "loops") {
      kit.shadow(0, 0, 8.4, 2.4);
      const graph = plot(
        kit,
        [-3, 0.65, 0],
        6,
        3,
        ["H (A/m)", "B (T)"],
        [-1000, 1000],
        [-1.65, 1.65],
      );
      const dots = Object.values(KIND).map((kind) => {
        const shape = new THREE.Shape();
        const steps = 60;
        const points: THREE.Vector3[] = [];
        for (let k = 0; k <= steps; k++)
          points.push(
            new THREE.Vector3(
              ...graph.place(
                1000 - (2000 * k) / steps,
                branch(kind, 1000 - (2000 * k) / steps, 1),
              ),
            ),
          );
        for (let k = 0; k <= steps; k++)
          points.push(
            new THREE.Vector3(
              ...graph.place(
                -1000 + (2000 * k) / steps,
                branch(kind, -1000 + (2000 * k) / steps, -1),
              ),
            ),
          );
        points.push(points[0].clone());
        points.forEach(({ x, y }, k) =>
          k ? shape.lineTo(x, y) : shape.moveTo(x, y),
        );
        const fill = kit.mesh(
          new THREE.ShapeGeometry(shape),
          kit.material(kind.color, { opacity: 0.22, side: THREE.DoubleSide }),
          [0, 0, kind === KIND.iron ? 0.02 : -0.04],
          graph.group,
        );
        fill.renderOrder = 1;
        kit.mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(points),
            220,
            0.045,
            7,
            false,
          ),
          kit.material(kind.color, { roughness: 0.4 }),
          [0, 0, kind === KIND.iron ? 0.05 : 0],
          graph.group,
        );
        return { kind, dot: graph.dot(kind.color, 0.15) };
      });
      const [, ironTop] = graph.place(0, 1.5);
      kit.label("Soft iron", [4.35, ironTop + 0.18, 0.2], {
        parent: graph.group,
        tone: KIND.iron.color,
      });
      kit.label("Steel", [0.9, 1.1, 0.2], {
        parent: graph.group,
        tone: KIND.steel.color,
      });
      return ({ v }) =>
        dots.forEach(({ kind, dot }) => dot(v.h, branch(kind, v.h, 1)));
    }
    kit.shadow(0, 0, 6.4, 3);
    const steel = mode === "steel";
    kit.box([0.35, 4.1, 0.5], kit.material("#F0A020"), [-3.1, 2.05, 0]);
    kit.box([4.2, 0.3, 0.5], kit.material("#F0A020"), [-1.2, 4.02, 0]);
    const hook = kit.group();
    kit.cylinder(0.03, 0.9, kit.material(INK.dark), [0, 1.15, 0], hook);
    const core = kit.cylinder(
      0.42,
      1.3,
      kit.metal(steel ? "#475569" : "#94A3B8"),
      [0, 0.1, 0],
      hook,
    );
    core.renderOrder = 0;
    kit.cylinder(
      0.75,
      0.2,
      kit.metal(steel ? "#475569" : "#94A3B8"),
      [0, -0.58, 0],
      hook,
    );
    const coil = kit.mesh(
      winding(0.5, 0.85, 7, 0.055),
      kit.metal(INK.copper),
      [0, 0.12, 0],
      hook,
    );
    coil.rotation.z = Math.PI / 2;
    const scrap = Array.from({ length: 12 }, (_, i) => {
      const size = 0.24 + (i % 4) * 0.05;
      const paint = kit.metal(i % 3 ? INK.gold : "#CBD5E1");
      const mesh =
        i % 2
          ? kit.box([size * 1.5, size * 0.6, size], paint, [0, 0, 0])
          : kit.cylinder(size * 0.5, size * 1.2, paint, [0, 0, 0]);
      const ring = Math.floor(i / 4);
      const angle = (i % 4) * 1.57 + ring * 0.6;
      return {
        mesh,
        x: Math.cos(angle) * (0.18 + (i % 3) * 0.2),
        z: Math.sin(angle) * 0.35,
        y: -0.8 - ring * 0.24,
        spin: i,
      };
    });
    const word = kit.label("", [2.5, 2.6, 0], { tone: INK.gold });
    let held = 0;
    let lift = 0;
    let magnetic = false;
    return ({ dt, v }) => {
      const on = v.on > 0.5;
      if (on) magnetic = true;
      else if (!steel) magnetic = false;
      // First take hold near the ground, then lift.
      held = clamp(held + (magnetic ? dt * 1.3 : -dt * 2.6));
      lift +=
        ((magnetic && held > 0.95 ? 1 : magnetic ? 0 : 0.85) - lift) *
        Math.min(1, dt * 1.5);
      const y = 1.45 + lift * 1.15;
      hook.position.set(0.55, y, 0);
      scrap.forEach(({ mesh, x, z, y: down, spin }) => {
        const hang = y + down;
        const ground = 0.16 + (spin % 3) * 0.1;
        const h = held * held * (3 - 2 * held);
        mesh.position.set(
          0.55 + x * (1 + (1 - h) * 0.9),
          ground + (hang - ground) * h,
          z * (1 + (1 - h) * 0.6),
        );
        mesh.rotation.set(
          spin * 0.7 * (1 - h * 0.6),
          spin,
          spin * 0.4 * (1 - h * 0.6),
        );
      });
      word(
        on
          ? "Current on"
          : magnetic
            ? "Current off, still magnetic"
            : "Current off",
      );
    };
  },
};

export default function SoftIronOrSteel() {
  return <Stage lab={lab} />;
}
