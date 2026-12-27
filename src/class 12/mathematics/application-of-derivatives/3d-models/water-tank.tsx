"use client";

import React from "react";
import { num, Stage, type Lab } from "../../../physics/shared/lab";
import { tank } from "../2d-frames/miscellaneous";
import {
  connect,
  drum,
  gauge,
  measure,
  pictureOf,
} from "../../shared/model-parts";
import { SKY } from "../../shared/sky";

export const lab: Lab = {
  title: "The Cheapest Tank",
  badge: "C = 280 + 180(x + 4/x)",
  sky: SKY,
  view: { position: [3.6, 4.4, 8.6], target: [0.4, 1.2, 0] },
  ...connect({ tank }),
  modes: [
    {
      id: "tank",
      label: "Change the base",
      steps: [
        {
          title: "Long and thin",
          text: "The tank always holds 8 m³ and is 2 m deep. So the base always has the area 4 m². A long and thin tank needs a lot of wall.",
          equation: "xy = 4",
          set: { tank: 0.9 },
        },
        {
          title: "The cheapest tank",
          text: "With a square base of 2 m by 2 m the walls are shortest.",
          equation: "280 + 720 = ₹ 1000",
          set: { tank: 2 },
        },
      ],
      legend: [
        ["#94A3B8", "Base, ₹ 70 per m²"],
        ["#FB923C", "Sides, ₹ 45 per m²"],
        ["#38BDF8", "Water"],
      ],
      takeaway: "The base always costs ₹ 280. Only the sides change the price.",
    },
  ],
  build(kit) {
    const k = 0.72;
    const at = -0.7;
    kit.shadow(at, 0, 6, 5.4);
    kit
      .mesh(
        drum(),
        kit.material("#A7D59B", { roughness: 0.9 }),
        [0.5, -0.03, 0],
      )
      .scale.set(4.1, 0.05, 3.4);
    const wall = kit.material("#FB923C", { opacity: 0.55 });
    const rim = kit.material("#9A3412");
    const floor = kit.box([1, 0.06, 1], kit.material("#94A3B8"), [0, 0, 0]);
    const walls = [0, 1, 2, 3].map(() => kit.box([1, 1, 1], wall, [0, 0, 0]));
    const rims = [0, 1, 2, 3].map(() => kit.box([1, 1, 1], rim, [0, 0, 0]));
    const water = kit.box(
      [1, 1, 1],
      kit.material("#38BDF8", { opacity: 0.55, clearcoat: 1 }),
      [0, 0, 0],
    );
    const long = measure(kit, "#C0222E");
    const wide = measure(kit, "#2563EB");
    const deep = measure(kit, "#334155");
    const tube = gauge(
      kit,
      [3.2, 0, -0.6],
      "#7C3AED",
      "Cost ₹",
      1000 / 1300,
      2.7,
    );
    return ({ t, v }) => {
      const x = v.tank;
      const y = 4 / x;
      const [X, Y, H] = [x * k, y * k, 2 * k];
      floor.scale.set(X, 1, Y);
      floor.position.set(at, 0.05, 0);
      walls.forEach((one, i) => {
        const side = i % 2 ? -1 : 1;
        const across = i < 2;
        one.scale.set(across ? 0.05 : X, H, across ? Y : 0.05);
        one.position.set(
          at + (across ? (side * X) / 2 : 0),
          H / 2 + 0.06,
          across ? 0 : (side * Y) / 2,
        );
        const edge = rims[i];
        edge.scale.set(
          across ? 0.08 : X + 0.08,
          0.06,
          across ? Y + 0.08 : 0.08,
        );
        edge.position.set(one.position.x, H + 0.08, one.position.z);
      });
      const level = H * (0.86 + 0.012 * Math.sin(t * 2));
      water.scale.set(X * 0.97, level, Y * 0.97);
      water.position.set(at, level / 2 + 0.07, 0);
      long(
        [at - X / 2, 0.06, Y / 2 + 0.3],
        [at + X / 2, 0.06, Y / 2 + 0.3],
        `x = ${num(x)} m`,
        [0, 0, 0.4],
      );
      wide(
        [at + X / 2 + 0.3, 0.06, Y / 2],
        [at + X / 2 + 0.3, 0.06, -Y / 2],
        `y = ${num(y)} m`,
        [0.55, 0, 0.1],
      );
      deep(
        [at - X / 2 - 0.22, 0.06, Y / 2],
        [at - X / 2 - 0.22, H + 0.06, Y / 2],
        "2 m",
        [-0.32, 0, 0],
      );
      const cost = 280 + 180 * (x + y);
      tube(cost / 1300, num(cost, 0));
    };
  },
};
export default function WaterTank() {
  return <Stage lab={lab} />;
}
export const Picture = pictureOf(lab, "tank");
