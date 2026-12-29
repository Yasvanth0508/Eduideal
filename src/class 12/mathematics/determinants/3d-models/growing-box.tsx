"use client";

import React from "react";
import { Stage, type Lab } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { boxes } from "./controls";

const TONES = ["#FACC15", "#38BDF8", "#F472B6"];
export const lab: Lab = {
  title: "The Growing Box",
  badge: "|3A| = 27 |A|",
  sky: SKY,
  view: { position: [5.6, 5.4, 8.2], target: [0, 1.5, 0] },
  ...connect(boxes),
  modes: [
    {
      id: "cube",
      label: "Edges 3 times as long",
      steps: [
        {
          title: "One box",
          text: "The determinant of a 3 × 3 matrix is the volume of a box. Its three edges are the rows of the matrix. This yellow box has the volume |A| = 4.",
          set: { cube: 0 },
        },
        {
          title: "Edges 2 times as long",
          text: "2 boxes in each of the three directions.",
          equation: "|2A| = 2 · 2 · 2 · |A| = 8 |A|",
          set: { cube: 1 },
        },
        {
          title: "Edges 3 times as long",
          text: "3 boxes in each of the three directions. Count one layer: 9 boxes. There are 3 layers.",
          equation: "|3A| = 3 · 3 · 3 · |A| = 27 |A|",
          set: { cube: 2 },
        },
      ],
      legend: [
        [TONES[0], "the first box"],
        [TONES[1], "new boxes for 2A"],
        [TONES[2], "new boxes for 3A"],
      ],
      takeaway:
        "For a 3 × 3 matrix |kA| = k³ |A|. For a 2 × 2 matrix it is k² |A|.",
    },
  ],
  build(kit) {
    const s = 1;
    const at = (i: number) => (i - 1) * s;
    kit.shadow(0, 0, 6.4, 6.4);
    kit.box(
      [4.4, 0.12, 4.4],
      kit.material("#CBD5E1", { roughness: 0.8 }),
      [0, -0.06, 0],
    );
    const tones = TONES.map((tone) => kit.material(tone, { clearcoat: 1 }));
    const list = [0, 1, 2].flatMap((i) =>
      [0, 1, 2].flatMap((j) =>
        [0, 1, 2].map((k) => {
          const shell = Math.max(i, j, k);
          // The first box stands at the front corner on the left.
          const box = kit.box([0.94 * s, 0.94 * s, 0.94 * s], tones[shell], [
            at(i),
            at(j) + 1.5 * s,
            -at(k),
          ]);
          return {
            box,
            shell,
            home: [at(i), at(j) + 1.5 * s, -at(k)],
            order: (i + j + k) / 9,
          };
        }),
      ),
    );
    kit.label("|A| = 4", [-1, 0.5, 1.55], { tone: "#A16207" });
    const edge = kit.group([0, 3.5, 1]);
    const tell = kit.label("", [0, 0, 0], { parent: edge, tone: "#C0222E" });
    return ({ v }) => {
      const now = v.cube ?? 0;
      for (const { box, shell, home, order } of list) {
        const t =
          shell === 0
            ? 1
            : Math.min(
                1,
                Math.max(0, (now - (shell - 1) - order * 0.4) / 0.45),
              );
        const size = Math.max(0.001, t * t * (3 - 2 * t));
        box.visible = t > 0.01;
        box.scale.setScalar(size);
        box.position.y = home[1] + (1 - size) * 0.9;
      }
      const k = now > 1.85 ? 3 : now > 0.85 ? 2 : 1;
      edge.position.set(-1 + (k - 1) / 2, k + 0.35, 1);
      tell(`${k} × ${k} × ${k} = ${k ** 3} ${k === 1 ? "box" : "boxes"}`);
    };
  },
};
export default function GrowingBox() {
  return <Stage lab={lab} />;
}
export const Grow = pictureOf(lab, "cube");
