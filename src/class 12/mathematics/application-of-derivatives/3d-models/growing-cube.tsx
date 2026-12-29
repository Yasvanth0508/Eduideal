"use client";

import React from "react";
import {
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import { cube, cubeRows } from "./controls";
import { SKY } from "../../shared/sky";

const FACES: [color: string, turn: V3][] = [
  ["#EF4444", [0, 0, 0]],
  ["#2563EB", [0, Math.PI / 2, 0]],
  ["#FACC15", [-Math.PI / 2, 0, 0]],
  ["#22C55E", [0, Math.PI, 0]],
  ["#A855F7", [0, -Math.PI / 2, 0]],
  ["#F97316", [Math.PI / 2, 0, 0]],
];
const SCALE = 0.235;

export const lab: Lab = {
  title: "The Growing Cube",
  badge: "V = x³,  S = 6x²",
  sky: SKY,
  view: { position: [4.6, 4.3, 7.6], target: [0, 1.5, 0] },
  controls: [
    { ...cube.edge, modes: ["edge"] },
    { ...cube.volume, modes: ["volume"] },
  ],
  readouts: (v, mode) =>
    mode === "edge" ? cubeRows.edge(v.x) : cubeRows.volume(v.w),
  modes: [
    {
      id: "edge",
      label: "The edge grows evenly",
      steps: [
        {
          title: "Three new layers",
          text: "When the edge grows a little, the cube gets a new layer on three faces: top, front and right. Each layer has the area x².",
          equation: "dV/dx = 3x²",
          set: { x: 5 },
        },
        {
          title: "A larger cube takes more",
          text: "The edge still grows 3 cm in each second. But the faces are larger now, so each layer holds much more.",
          equation: "dV/dt = 3 × 10² × 3 = 900 cm³/s",
          set: { x: 10 },
        },
      ],
      legend: [
        ["#FDE68A", "New layers"],
        ["#C0222E", "Edge x"],
      ],
      takeaway: "The rate of the volume is 3x² times the rate of the edge.",
    },
    {
      id: "volume",
      label: "The volume grows evenly",
      steps: [
        {
          title: "Small cube",
          text: "Now 8 cm³ are added in every second. On a small cube this makes a thick layer, so the surface grows fast.",
          equation: "dS/dt = 32/4 = 8 cm²/s",
          set: { w: 4 },
        },
        {
          title: "Large cube",
          text: "The same 8 cm³ are spread over large faces. The layer is thin, and the surface grows slowly.",
          equation: "dS/dt = 32/12 = 8/3 cm²/s",
          set: { w: 12 },
        },
      ],
      legend: [
        ["#FDE68A", "New layers"],
        ["#C0222E", "Edge x"],
      ],
      takeaway:
        "First find dx/dt from the volume, then use it for the surface.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 6);
    const body = kit.group([0, 0, 0]);
    kit.box(
      [1, 1, 1],
      kit.material("#F8FAFC", { roughness: 0.5 }),
      [0, 0, 0],
      body,
    );
    for (const [color, turn] of FACES) {
      const side = kit.group([0, 0, 0], body);
      side.rotation.set(...turn);
      kit.box(
        [0.9, 0.9, 0.02],
        kit.material(color, { roughness: 0.3, clearcoat: 1 }),
        [0, 0, 0.5],
        side,
      );
    }
    const film = () => kit.material("#FDE68A", { opacity: 0.42 });
    const layers = [0, 1, 2].map(() => kit.box([1, 1, 1], film(), [0, 0, 0]));
    const edge = vector(kit, "#C0222E", 0.045);
    const back = vector(kit, "#C0222E", 0.045);
    const tag = kit.group([0, 0, 0]);
    const name = kit.label("", [0, 0, 0], { parent: tag, tone: "#C0222E" });
    const mark = kit.group([0, 0, 0]);
    kit.label("new layer", [0, 0, 0], { parent: mark, tone: "#F59E0B" });
    return ({ t, v }) => {
      const x = mode === "edge" ? v.x : v.w;
      const s = x * SCALE;
      // Same edge rate gives equal layers, same volume rate gives thin ones on a large cube.
      const pulse = 0.5 - 0.5 * Math.cos(t * 2.2);
      const thick =
        (mode === "edge" ? 0.3 : Math.min(0.6, 16 / (x * x))) *
        (0.3 + 0.7 * pulse);
      body.scale.setScalar(s);
      body.position.set(0, s / 2 + 0.02, 0);
      const gap = 0.03;
      layers[0].scale.set(s, thick, s);
      layers[0].position.set(0, s + gap + thick / 2, 0);
      layers[1].scale.set(s, s, thick);
      layers[1].position.set(0, s / 2, s / 2 + gap + thick / 2);
      layers[2].scale.set(thick, s, s);
      layers[2].position.set(s / 2 + gap + thick / 2, s / 2, 0);
      const front = s / 2 + 0.72;
      edge([0, 0.06, front], [s / 2, 0.06, front]);
      back([0, 0.06, front], [-s / 2, 0.06, front]);
      name(`x = ${num(x, 1)} cm`);
      tag.position.set(0, 0.06, front + 0.42);
      mark.position.set(0, s + thick + 0.32, 0);
    };
  },
};
export default function GrowingCube() {
  return <Stage lab={lab} />;
}
export const CubeEdge = ({ value }: { value: number }) => (
  <Stage
    lab={lab}
    embed={{ mode: "edge", values: { x: value }, className: "h-full w-full" }}
  />
);
export const CubeVolume = ({ value }: { value: number }) => (
  <Stage
    lab={lab}
    embed={{ mode: "volume", values: { w: value }, className: "h-full w-full" }}
  />
);
