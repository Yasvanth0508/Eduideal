"use client";

import React from "react";
import * as THREE from "three";
import {
  noise,
  num,
  Stage,
  vector,
  wrap,
  type Kit,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import { balloon, balloonRows } from "./controls";
import { SKY } from "../../shared/sky";

const ID = { pump: "r", skin: "s", bubble: "b", stretch: "x" } as const;
type ModeId = keyof typeof ID;
const TOP: V3 = [0.7, 2.75, 0];

function ball(kit: Kit, color: string) {
  const group = kit.group(TOP);
  kit.mesh(
    new THREE.SphereGeometry(1, 40, 28),
    kit.material(color, { roughness: 0.25, clearcoat: 1 }),
    [0, 0, 0],
    group,
  );
  const knot = kit.mesh(
    new THREE.ConeGeometry(0.13, 0.2, 16),
    kit.material(color),
    [0, 0, 0],
  );
  return (r: number) => {
    group.scale.setScalar(r);
    group.position.set(TOP[0], r + 0.62, TOP[2]);
    knot.position.set(TOP[0], 0.56, 0);
  };
}

export const lab: Lab = {
  title: "The Balloon",
  badge: "V = (4/3)πr³",
  sky: SKY,
  view: { position: [1.5, 3.4, 10], target: [-0.1, 2.15, 0] },
  controls: (Object.keys(ID) as ModeId[]).map((id) => ({
    ...balloon[id],
    modes: [id],
  })),
  readouts: (v, mode) => balloonRows[mode as ModeId](v[ID[mode as ModeId]]),
  modes: [
    {
      id: "pump",
      label: "Pump it up",
      steps: [
        {
          title: "Fast at first",
          text: "The pump gives 900 cm³ of gas in every second. The small balloon has little surface, so its radius grows fast.",
          equation: "dr/dt = 900/(4π × 5²) = 2.86 cm/s",
          set: { r: 5 },
        },
        {
          title: "Slow later",
          text: "The same gas is now spread over a large surface. The radius grows much more slowly.",
          equation: "dr/dt = 900/(4π × 15²) = 1/π cm/s",
          set: { r: 15 },
        },
      ],
      legend: [
        ["#EF4444", "Balloon"],
        ["#38BDF8", "Gas"],
        ["#C0222E", "Radius r"],
      ],
      takeaway:
        "Same gas per second, but slower and slower growth of the radius.",
    },
    {
      id: "skin",
      label: "Add one thin skin",
      steps: [
        {
          title: "The new volume is a skin",
          text: "When r grows a little, the new volume lies like a skin around the balloon. Its area is the surface of the sphere.",
          equation: "dV/dr = 4πr²",
          set: { s: 5 },
        },
        {
          title: "At r = 10 cm",
          text: "A larger balloon needs a larger skin for the same small step of the radius.",
          equation: "dV/dr = 4π × 10² = 400π cm³/cm",
          set: { s: 10 },
        },
      ],
      legend: [
        ["#A855F7", "Balloon"],
        ["#FACC15", "New skin"],
      ],
      takeaway: "The rate of the volume with respect to r is the surface area.",
    },
    {
      id: "bubble",
      label: "Air bubble",
      steps: [
        {
          title: "A small bubble",
          text: "A bubble rises in water. The radius grows ½ cm in each second.",
          equation: "dV/dt = 4πr² × ½ = 2πr²",
          set: { b: 0.5 },
        },
        {
          title: "At r = 1 cm",
          text: "Put r = 1 into the formula.",
          equation: "dV/dt = 2π × 1² = 2π cm³/s",
          set: { b: 1 },
        },
      ],
      legend: [
        ["#7DD3FC", "Bubble"],
        ["#C0222E", "Radius r"],
      ],
      takeaway: "Any sphere, large or small, uses the same formula.",
    },
    {
      id: "stretch",
      label: "Diameter with x",
      steps: [
        {
          title: "x controls the size",
          text: "The diameter is 3(2x + 1)/2. So the radius is half of it.",
          equation: "r = 3(2x + 1)/4",
          set: { x: 0.5 },
        },
        {
          title: "A larger x",
          text: "Move x and watch how fast the volume changes.",
          equation: "dV/dx = 27π(2x + 1)²/8",
          set: { x: 2 },
        },
      ],
      legend: [
        ["#22C55E", "Balloon"],
        ["#2563EB", "Diameter"],
      ],
      takeaway:
        "Take half of the diameter first. The volume formula needs the radius.",
    },
  ],
  build(kit, modeName) {
    const mode = modeName as ModeId;
    const arrow = vector(kit, "#C0222E", 0.045);
    const tag = kit.group([0, 0, 0]);
    const name = kit.label("", [0, 0, 0], { parent: tag, tone: "#C0222E" });
    const radius = (center: V3, r: number, text: string) => {
      // The arrow leaves the balloon in front, so that it can be seen.
      const front = center[2] + r + 0.06;
      arrow(
        [center[0], center[1], front],
        [center[0] + r, center[1], front],
        r > 0.1,
      );
      tag.position.set(center[0] + r / 2, center[1] + 0.34, front);
      name(text);
    };

    if (mode === "bubble") {
      const water = kit.box(
        [5.4, 4.6, 2.6],
        kit.material("#7CC4F5", { opacity: 0.3 }),
        [0, 2.35, 0],
      );
      water.renderOrder = 3;
      kit.box([5.6, 0.14, 2.8], kit.material("#0E7490"), [0, 0.03, 0]);
      [-1, 1].forEach((side, i) => {
        kit.mesh(
          new THREE.SphereGeometry(0.34, 16, 10),
          kit.material(["#F97316", "#22C55E"][i]),
          [side * 1.9, 0.2, 0.4],
        ).scale.y = 0.6;
        for (let k = 0; k < 3; k++)
          kit.cylinder(0.05, 1.1 + k * 0.3, kit.material("#16A34A"), [
            side * 2.2 + (k - 1) * 0.22,
            0.6 + k * 0.15,
            -0.6,
          ]);
      });
      const fish = ["#F97316", "#EC4899"].map((color) => {
        const group = kit.group([0, 0, 0]);
        kit
          .mesh(
            new THREE.SphereGeometry(0.26, 20, 14),
            kit.material(color, { clearcoat: 1 }),
            [0, 0, 0],
            group,
          )
          .scale.set(1.5, 0.9, 0.55);
        const tail = kit.mesh(
          new THREE.ConeGeometry(0.2, 0.34, 4),
          kit.material(color),
          [-0.5, 0, 0],
          group,
        );
        tail.rotation.z = -Math.PI / 2;
        kit.mesh(
          new THREE.SphereGeometry(0.045, 10, 8),
          kit.material("#0F172A"),
          [0.24, 0.07, 0.13],
          group,
        );
        return group;
      });
      const rise = kit.bubbles(16, "#ffffff", 0.07);
      const drop = kit.mesh(
        new THREE.SphereGeometry(1, 40, 28),
        kit.material("#BAE6FD", { opacity: 0.75, clearcoat: 1 }),
        [0, 0, 0],
      );
      const shine = kit.mesh(
        new THREE.SphereGeometry(0.16, 16, 12),
        kit.material("#ffffff"),
        [0, 0, 0],
      );
      return ({ t, v }) => {
        const r = v.b * 0.72;
        const at: V3 = [0, 2.3 + Math.sin(t) * 0.06, 0.2];
        drop.position.set(...at);
        drop.scale.setScalar(r);
        shine.position.set(at[0] - r * 0.42, at[1] + r * 0.5, at[2] + r * 0.66);
        shine.scale.setScalar(r);
        fish.forEach((one, i) => {
          const way = i ? -1 : 1;
          const u = wrap(t * 0.07 + i * 0.5);
          one.position.set(
            way * (-2.2 + 4.4 * u),
            1.1 + i * 2.5 + Math.sin(t * 2 + i) * 0.1,
            -0.7,
          );
          one.rotation.y = i ? Math.PI : 0;
        });
        rise(t, [1.9, 0.3, 0.2], 3.9, [0.6, 0.2, 0.6]);
        radius(at, r, `r = ${num(v.b, 2)} cm`);
      };
    }

    kit.shadow(TOP[0], 0, 4.4, 3);
    if (mode === "pump") {
      const put = ball(kit, "#EF4444");
      // Pump with a moving handle.
      const barrel = kit.group([-3.1, 0, 0]);
      kit.box([1.3, 0.14, 0.9], kit.material("#334155"), [0, 0.07, 0], barrel);
      kit.cylinder(
        0.32,
        1.9,
        kit.material("#2563EB", { clearcoat: 1 }),
        [0, 1.1, 0],
        barrel,
      );
      kit.cylinder(0.36, 0.16, kit.metal("#CBD5E1"), [0, 2.05, 0], barrel);
      const handle = kit.group([0, 0, 0], barrel);
      kit.cylinder(0.07, 1.5, kit.metal("#CBD5E1"), [0, 0.75, 0], handle);
      const grip = kit.cylinder(
        0.11,
        1.2,
        kit.material("#F59E0B"),
        [0, 1.5, 0],
        handle,
      );
      grip.rotation.z = Math.PI / 2;
      const hose = kit.path([
        [-2.8, 0.3, 0],
        [-1.6, 0.16, 0.5],
        [-0.3, 0.16, 0.3],
        [TOP[0], 0.2, 0],
        [TOP[0], 0.55, 0],
      ]);
      kit.mesh(
        new THREE.TubeGeometry(hose, 60, 0.08, 8),
        kit.material("#0F172A"),
      );
      kit.cylinder(0.2, 0.34, kit.metal("#94A3B8"), [TOP[0], 0.3, 0]);
      const gas = Array.from({ length: 9 }, () =>
        kit.mesh(
          new THREE.SphereGeometry(0.12, 14, 10),
          kit.material("#38BDF8", { clearcoat: 1 }),
        ),
      );
      const inside = Array.from({ length: 5 }, () =>
        kit.mesh(
          new THREE.SphereGeometry(0.07, 10, 8),
          kit.material("#38BDF8"),
        ),
      );
      return ({ t, v }) => {
        const r = v.r * 0.108;
        put(r);
        handle.position.y = 1.55 + 0.42 * Math.sin(t * 4);
        kit.travel(gas, hose, t * 0.35);
        inside.forEach((dot, i) => {
          const u = wrap(t * 0.5 + i / 5);
          dot.position.set(
            TOP[0] + (noise(i) - 0.5) * 0.3 * u,
            0.56 + u * 0.5,
            0.18,
          );
          dot.visible = u < 0.6;
        });
        radius([TOP[0], r + 0.62, 0], r, `r = ${num(v.r, 1)} cm`);
      };
    }
    if (mode === "skin") {
      const put = ball(kit, "#A855F7");
      // Two half shells open and close around the balloon.
      const shell = (from: number) =>
        kit.mesh(
          new THREE.SphereGeometry(1, 30, 24, from, Math.PI),
          kit.material("#FACC15", { opacity: 0.62, side: THREE.DoubleSide }),
        );
      const [a, b] = [shell(Math.PI / 2), shell(-Math.PI / 2)];
      return ({ t, v }) => {
        const r = v.s * 0.165;
        put(r);
        const open = (0.5 + 0.5 * Math.cos(t * 1.1)) * 1.1;
        const y = r + 0.62;
        for (const [half, side] of [
          [a, 1],
          [b, -1],
        ] as const) {
          half.scale.setScalar(r * 1.05);
          half.position.set(TOP[0] + side * open, y, 0);
        }
        radius([TOP[0], y, 0], r * 1.05, `r = ${num(v.s, 1)} cm`);
      };
    }
    const put = ball(kit, "#22C55E");
    const across = vector(kit, "#2563EB", 0.05);
    const back = vector(kit, "#2563EB", 0.05);
    const low = kit.group([0, 0, 0]);
    const width = kit.label("", [0, 0, 0], { parent: low, tone: "#2563EB" });
    return ({ v }) => {
      const size = 0.75 * (2 * v.x + 1);
      const r = size * 0.4;
      put(r);
      const front = r + 0.5;
      across([TOP[0], 0.25, front], [TOP[0] + r, 0.25, front]);
      back([TOP[0], 0.25, front], [TOP[0] - r, 0.25, front]);
      low.position.set(TOP[0], 0.1, front + 0.5);
      width(`diameter = ${num(2 * size, 2)}`);
      radius([TOP[0], r + 0.62, 0], r, `r = ${num(size, 2)}`);
    };
  },
};
export default function Balloon() {
  return <Stage lab={lab} />;
}
const embed = (mode: ModeId) =>
  function BalloonPicture({ value }: { value: number }) {
    return (
      <Stage
        lab={lab}
        embed={{
          mode,
          values: { [ID[mode]]: value },
          className: "h-full w-full",
        }}
      />
    );
  };
export const [Pump, Skin, Bubble, Stretch] = (
  ["pump", "skin", "bubble", "stretch"] as const
).map(embed);
