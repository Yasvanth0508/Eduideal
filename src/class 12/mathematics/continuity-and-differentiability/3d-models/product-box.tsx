"use client";

import React from "react";
import { Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { boxes } from "./controls";

const TONES = ["#2563EB", "#F59E0B", "#DB2777"];
const [U, V, W] = [2.8, 2.2, 1.8];
const THIN = 0.28;
export const lab: Lab = {
  title: "The Growing Box",
  badge: "(uvw)′ = u′vw + uv′w + uvw′",
  sky: SKY,
  view: { position: [5, 4.4, 6.8], target: [0.2, 1.2, 0] },
  ...connect(boxes),
  modes: [
    {
      id: "grow",
      label: "Three edges grow",
      steps: [
        {
          title: "The box",
          text: "The box has the edges u, v and w. Its volume is u · v · w.",
          set: { grow: 0 },
        },
        {
          title: "u grows",
          text: "A thin blue slab is added on the right side. The other two edges stay.",
          equation: "u′ · v · w",
          set: { grow: 1 },
        },
        {
          title: "v grows",
          text: "An orange slab is added in front.",
          equation: "u · v′ · w",
          set: { grow: 2 },
        },
        {
          title: "w grows",
          text: "A pink slab is added on top. All three slabs together are the change of the volume.",
          equation: "u · v · w′",
          set: { grow: 3 },
        },
      ],
      legend: [
        [TONES[0], "u′ · v · w"],
        [TONES[1], "u · v′ · w"],
        [TONES[2], "u · v · w′"],
      ],
      takeaway:
        "Change one factor after the other, and add. This is the product rule.",
    },
  ],
  build(kit) {
    kit.shadow(0.2, 0.2, 6.6, 5.8);
    kit.box(
      [5.6, 0.1, 4.8],
      kit.material("#CBD5E1", { roughness: 0.8 }),
      [0.3, -0.05, 0.3],
    );
    kit.box([U, W, V], kit.material("#F1F5F9", { clearcoat: 1 }), [
      0,
      W / 2,
      0,
    ]);
    const slabs: { size: V3; home: V3; way: V3; name: string; label: V3 }[] = [
      {
        size: [THIN, W, V],
        home: [(U + THIN) / 2 + 0.03, W / 2, 0],
        way: [1.3, 0, 0],
        name: "u′ · v · w",
        label: [0.3, 0.2, 0.5],
      },
      {
        size: [U, W, THIN],
        home: [0, W / 2, (V + THIN) / 2 + 0.03],
        way: [0, 0, 1.3],
        name: "u · v′ · w",
        label: [-0.5, 0.1, 0.2],
      },
      {
        size: [U, THIN, V],
        home: [0, W + THIN / 2 + 0.03, 0],
        way: [0, 1.3, 0],
        name: "u · v · w′",
        label: [0, 0.4, 0],
      },
    ];
    const all = slabs.map(({ size, home, label }, i) => {
      const group = kit.group(home);
      kit.box(size, kit.material(TONES[i], { clearcoat: 1 }), [0, 0, 0], group);
      return {
        group,
        tell: kit.label("", label, { parent: group, tone: TONES[i] }),
      };
    });
    const edges = [
      kit.label("u", [-U * 0.2, 0.08, V / 2 + 0.35], { tone: TONES[0] }),
      kit.label("v", [U / 2 + 0.35, 0.08, 0], { tone: TONES[1] }),
      kit.label("w", [-U / 2 - 0.3, W / 2, V / 2], { tone: TONES[2] }),
    ];
    return ({ v }) => {
      const now = v.grow ?? 0;
      all.forEach(({ group, tell }, i) => {
        const t = Math.min(1, Math.max(0, now - i));
        const s = 1 - t * t * (3 - 2 * t);
        const { home, way, name } = slabs[i];
        group.visible = t > 0.02;
        group.position.set(
          home[0] + way[0] * s,
          home[1] + way[1] * s,
          home[2] + way[2] * s,
        );
        tell(t > 0.5 ? name : "");
      });
      edges.forEach((tell, i) => tell(now < 0.4 ? "uvw"[i] : ""));
    };
  },
};
export default function ProductBox() {
  return <Stage lab={lab} />;
}
export const Grow = pictureOf(lab, "grow");
