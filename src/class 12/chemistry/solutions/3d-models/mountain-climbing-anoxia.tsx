"use client";

import React from "react";
import * as THREE from "three";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { crowd, INK, person, roam, vessel } from "./parts";

/** Air pressure in atm at a height in metres. */
const air = (height: number) => Math.exp(-height / 8000);
const oxygen = (height: number) => 0.21 * air(height);
const feels = (height: number) =>
  height < 2500
    ? "Normal"
    : height < 5200
      ? "Short of breath"
      : "Weak and confused: anoxia";
export const lab: Lab = {
  title: ABOUT["mountain-climbing-anoxia"].title,
  badge: "7.7 · HENRY’S LAW",
  view: { position: [0.5, 3.5, 9.8], target: [0.1, 2, 0] },
  controls: [
    {
      id: "height",
      label: "Altitude",
      unit: "m",
      min: 0,
      max: 8000,
      step: 100,
      initial: 0,
      display: (value) => String(Math.round(value / 100) * 100),
    },
  ],
  readouts: ({ height }) => [
    ["Air pressure", `${air(height).toFixed(2)} atm`],
    ["Pressure of O₂", `${oxygen(height).toFixed(2)} atm`],
    ["Climber", feels(height)],
  ],
  modes: [
    {
      id: "climb",
      label: "Climb",
      steps: [
        {
          title: "At sea level",
          text: "The air is dense. One box of air holds many oxygen molecules, and the blood takes up enough of them.",
          equation: "p(O₂) = 0.21 atm",
          set: { height: 0 },
        },
        {
          title: "At 4000 m",
          text: "The air is thinner. Still 21 % of it is oxygen, but in the same box there are fewer molecules of every gas.",
          equation: "p(O₂) ≈ 0.13 atm",
          set: { height: 4000 },
        },
        {
          title: "At 7500 m",
          text: "The pressure of oxygen is very low, so only a little oxygen dissolves in the blood. The climber gets weak and cannot think clearly. This is anoxia.",
          equation: "p(O₂) ↓ → x(O₂) ↓",
          set: { height: 7500 },
        },
      ],
      legend: [
        [INK.O, "Oxygen O₂"],
        [INK.N, "Nitrogen N₂"],
        ["#C81E2A", "Red blood cell"],
      ],
      takeaway:
        "The share of oxygen stays 21 %. Its partial pressure falls, because the whole air gets thinner.",
    },
  ],
  build(kit) {
    kit.shadow(-1.6, 0, 6.4, 4);
    const rock = kit.material("#7B8794", { roughness: 0.8 });
    const dark = kit.material("#65717F", { roughness: 0.8 });
    const snow = kit.material("#F8FAFC", { roughness: 0.5 });
    const cone = (
      radius: number,
      high: number,
      at: V3,
      material: THREE.Material,
      turn = 0,
    ) => {
      const hill = kit.mesh(new THREE.ConeGeometry(radius, high, 7), material, [
        at[0],
        at[1] + high / 2,
        at[2],
      ]);
      hill.rotation.y = turn;
      return hill;
    };
    cone(1.95, 3.9, [-1.7, 0, -0.5], rock, 0.3);
    cone(0.74, 1.46, [-1.7, 2.5, -0.5], snow, 0.3).userData.lift = 0.3;
    cone(1.2, 1.9, [-3.2, 0, -0.9], dark, 0.8);
    cone(0.44, 0.7, [-3.2, 1.24, -0.9], snow, 0.8).userData.lift = 0.3;
    const green = kit.material("#3E9B5B", { roughness: 0.8 });
    kit.cylinder(
      2.6,
      0.1,
      kit.material("#CDE8C9", { roughness: 0.9 }),
      [-1.7, 0.03, -0.2],
    );
    for (let i = 0; i < 5; i++) {
      const at: V3 = [-3.7 + i * 0.95, 0.08, 1.25 + 0.3 * noise(i)];
      kit.cylinder(0.04, 0.2, kit.material("#92400E"), [at[0], 0.16, at[2]]);
      kit.mesh(new THREE.ConeGeometry(0.17, 0.48, 9), green, [
        at[0],
        0.48,
        at[2],
      ]);
    }
    // Path from the foot to the top, on the front side of the mountain.
    const path = new THREE.CatmullRomCurve3(
      (
        [
          [0.35, 0.1, 1.15],
          [-0.55, 0.75, 1.0],
          [-1.55, 1.45, 0.78],
          [-1.1, 2.15, 0.42],
          [-1.75, 2.85, 0.12],
          [-1.68, 3.6, -0.2],
        ] as V3[]
      ).map((point) => new THREE.Vector3(...point)),
    );
    const trail = kit.mesh(
      new THREE.TubeGeometry(path, 60, 0.035, 6, false),
      kit.material("#FDE68A"),
      [0, 0, 0],
    );
    trail.userData.lift = 0.6;
    const climber = person(
      kit,
      [0, 0, 0],
      { suit: "#E11D48", cap: "#F59E0B" },
      0.6,
    );
    climber.group.traverse((part) => {
      part.userData.lift = 2;
    });
    const sign = kit.group();
    const height = kit.label("", [0, 0, 0], { parent: sign, tone: "#E11D48" });
    const stars = Array.from({ length: 4 }, () =>
      kit.ion("", "#FACC15", 0.045),
    );

    // The same box of air at every height.
    const box = kit.group([2.25, 3.05, 0]);
    const wall = kit.box(
      [2.5, 1.55, 1.2],
      kit.material("#DCEBF7", { opacity: 0.25 }),
      [0, 0, 0],
      box,
    );
    wall.renderOrder = 4;
    kit.box([2.6, 0.07, 1.3], kit.material("#64748B"), [0, -0.81, 0], box);
    kit.label("The same box of air", [2.25, 4.1, 0], { tone: INK.N });
    const o2 = crowd(kit, "o2", 5, box);
    const n2 = crowd(kit, "n2", 19, box);
    const inAir = { r: 1.05, low: -0.6, high: 0.62, square: true, depth: 0.4 };
    const blood = vessel(kit, [2.25, 1, 0], 2.7, 0.72);
    kit.label("Blood vessel, enlarged", [2.25, 1.92, 0], { tone: "#D9363E" });
    const dissolved = crowd(kit, "o2", 11, blood.group, 0.9);
    const inBlood = {
      r: 1.1,
      low: -0.48,
      high: 0.48,
      square: true,
      depth: 0.4,
    };
    const state = kit.label("", [2.25, -0.02, 0.5], { tone: "#C0222E" });
    const spot = new THREE.Vector3();
    let shown = 0;
    return ({ t, v }) => {
      const now = v.height ?? 0;
      const u = Math.min(1, now / 8000);
      const walking = Math.min(1, Math.abs(u - shown) * 60);
      shown = u;
      path.getPointAt(u, spot);
      const ill = smooth(now, 4800, 7500);
      climber.group.position.copy(spot);
      climber.group.rotation.set(
        0.1 * ill,
        0.2,
        ill * 0.32 * Math.sin(t * 1.3),
      );
      climber.legs.forEach((leg, i) => {
        leg.rotation.x = 0.6 * walking * Math.sin(t * 9 + i * Math.PI);
      });
      climber.arms.forEach((arm, i) => {
        arm.rotation.z = (i ? 1 : -1) * (0.25 + ill * 0.5);
      });
      climber.head.rotation.z = 0.35 * ill * Math.sin(t * 1.1);
      sign.position.set(spot.x, spot.y + 1.35, spot.z);
      height(`${(Math.round(now / 100) * 100).toLocaleString("en-US")} m`);
      stars.forEach((star, i) => {
        const angle = t * 2.4 + (i * Math.PI) / 2;
        star.visible = ill > 0.4;
        star.userData.lift = 3;
        star.position.set(
          spot.x + Math.cos(angle) * 0.24,
          spot.y + 1.05,
          spot.z + Math.sin(angle) * 0.24,
        );
      });
      const dense = air(now);
      const fill = (
        items: THREE.Object3D[],
        count: number,
        room: typeof inAir,
        salt: number,
        speed: number,
      ) =>
        items.forEach((item, i) => {
          const size = smooth(count, i, i + 0.8);
          item.visible = size > 0.02;
          item.scale.setScalar(Math.max(0.01, size));
          item.position.set(...roam(i + salt, t, room, speed));
          item.rotation.z = Math.sin(t + i) * 0.7;
        });
      fill(o2, dense * 5, inAir, 3, 2.4);
      fill(n2, dense * 19, inAir, 30, 2.4);
      blood.flow(t);
      fill(dissolved, dense * 11, inBlood, 60, 1);
      state(
        now < 2500
          ? "Enough O₂ in the blood"
          : now < 5200
            ? "Less O₂ in the blood"
            : "Very little O₂: anoxia",
      );
    };
  },
};

export default function MountainClimbingAnoxia() {
  return <Stage lab={lab} about={ABOUT["mountain-climbing-anoxia"]} />;
}
