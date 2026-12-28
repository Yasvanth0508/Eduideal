"use client";

import React from "react";
import * as THREE from "three";
import {
  noise,
  smooth,
  wrap,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { crowd, INK, molecule, person, roam, vessel } from "./parts";

/** N₂ in the breathing gas: normal air and the mixture with helium. */
const SHARE = { air: 0.78, helium: 0.562 };
const atm = (depth: number) => 1 + depth / 10;
const share = (mode: string) => (mode === "helium" ? SHARE.helium : SHARE.air);
const steps = (texts: [string, string, string]) => [
  {
    title: "At the surface: 1 atm",
    text: texts[0],
    equation: "P = 1 atm",
    set: { depth: 0 },
  },
  {
    title: "40 m deep: 5 atm",
    text: texts[1],
    equation: "P ↑ → x(N₂) ↑",
    set: { depth: 40 },
  },
  { title: "Up too fast", text: texts[2], set: { depth: 0 } },
];
export const lab: Lab = {
  title: ABOUT["scuba-divers"].title,
  badge: "7.7 · HENRY’S LAW",
  view: { position: [0, 3.3, 10.8], target: [-0.2, 2.05, 0] },
  controls: [
    {
      id: "depth",
      label: "Depth",
      unit: "m",
      min: 0,
      max: 40,
      step: 1,
      initial: 0,
      display: (value) => String(Math.round(value)),
    },
  ],
  readouts: ({ depth }, mode) => [
    ["Total pressure", `${atm(depth).toFixed(1)} atm`],
    ["Pressure of N₂", `${(atm(depth) * share(mode)).toFixed(1)} atm`],
    ["N₂ in the tank", mode === "helium" ? "56.2 %" : "78 %"],
  ],
  modes: [
    {
      id: "air",
      label: "Normal air",
      steps: steps([
        "The diver breathes compressed air: 78 % nitrogen and 21 % oxygen. Only a little nitrogen is dissolved in the blood.",
        "Every 10 m of water add about 1 atm. The higher pressure pushes much more nitrogen into the blood.",
        "The pressure falls suddenly. The blood cannot hold the nitrogen any more. Bubbles form and block small vessels: this hurts and is dangerous.",
      ]),
      legend: [
        [INK.N, "Nitrogen N₂"],
        [INK.O, "Oxygen O₂"],
        ["#C81E2A", "Red blood cell"],
        ["#ffffff", "Gas bubble"],
      ],
      takeaway:
        "Divers must come up slowly, so the nitrogen can leave through the lungs.",
    },
    {
      id: "helium",
      label: "Air with helium",
      steps: steps([
        "This tank holds 11.7 % helium, 56.2 % nitrogen and 32.1 % oxygen.",
        "There is less nitrogen in the mixture, so less nitrogen dissolves in the blood.",
        "Fewer bubbles form on the way up. The dive is safer.",
      ]),
      legend: [
        [INK.N, "Nitrogen N₂"],
        [INK.He, "Helium He"],
        [INK.O, "Oxygen O₂"],
        ["#ffffff", "Gas bubble"],
      ],
      takeaway:
        "Helium replaces a part of the nitrogen, because it dissolves less in blood.",
    },
  ],
  build(kit, mode) {
    const mix = mode === "helium";
    // The sea with a scale of depth.
    const sea = kit.group([-2.35, 0, 0]);
    kit.shadow(-2.35, 0, 4, 3);
    const water = kit.box(
      [2.7, 3.7, 1.7],
      kit.material("#2E9BE0", { opacity: 0.3 }),
      [0, 1.95, 0],
      sea,
    );
    water.renderOrder = 4;
    kit.box([2.8, 0.14, 1.8], kit.material("#E8CF9A"), [0, 0.07, 0], sea);
    kit.box(
      [2.7, 0.05, 1.7],
      kit.material("#9AD4F7", { opacity: 0.7 }),
      [0, 3.8, 0],
      sea,
    );
    for (const [i, depth] of [0, 10, 20, 30, 40].entries()) {
      const y = 3.6 - (depth / 40) * 2.95;
      kit.box(
        [0.16, 0.03, 0.03],
        kit.material("#0F172A"),
        [-1.28, y, 0.88],
        sea,
      );
      if (i % 2 === 0)
        kit.label(`${depth} m`, [-1.62, y, 0.88], {
          parent: sea,
          tone: "#0284C7",
        });
    }
    const coral = kit.material("#E2574C");
    for (let i = 0; i < 5; i++) {
      const stem = kit.cylinder(
        0.05,
        0.3 + 0.2 * noise(i),
        coral,
        [-1 + i * 0.5, 0.28, -0.5],
        sea,
        0.09,
      );
      stem.rotation.z = (noise(i, 2) - 0.5) * 0.7;
    }
    const diver = person(
      kit,
      [0, 0, 0],
      { suit: "#1E293B", cap: "#0F172A" },
      0.78,
    );
    sea.add(diver.group);
    const mask = kit.box(
      [0.3, 0.13, 0.08],
      kit.material("#7DD3FC", { clearcoat: 1 }),
      [0, 0.02, 0.19],
      diver.head,
    );
    mask.userData.lift = 0.2;
    const tank = kit.cylinder(
      0.15,
      0.62,
      kit.material(mix ? INK.He : "#FACC15", { clearcoat: 1 }),
      [0, 0.92, -0.32],
      diver.group,
    );
    tank.userData.lift = -0.1;
    for (const leg of diver.legs)
      kit.box(
        [0.16, 0.05, 0.4],
        kit.material("#0EA5E9"),
        [0, -0.56, 0.12],
        leg,
      );
    const breath = kit.bubbles(7, "#FFFFFF", 0.07);

    // One blood vessel, much larger than in reality.
    const blood = vessel(kit, [2, 1.95, 0], 3.7, 1.12);
    kit.label("Blood vessel, enlarged", [2, 3.35, 0], { tone: "#D9363E" });
    const line = kit.arrow(
      [-1.75, 2.05, 0.9],
      [0.05, 2.05, 0.6],
      "#94A3B8",
      0.025,
    );
    line.userData.lift = 1;
    const nitrogen = crowd(kit, "n2", 26, blood.group, 0.95);
    const oxygen = crowd(kit, "o2", 5, blood.group, 0.9);
    const helium = crowd(kit, "he", mix ? 3 : 0, blood.group);
    const room = { r: 1.6, low: -0.82, high: 0.82, square: true, depth: 0.62 };
    const skin = kit.material("#F8FCFF", { opacity: 0.55, clearcoat: 1 });
    const pops = Array.from({ length: 8 }, (_, i) => {
      const ball = kit.mesh(
        new THREE.SphereGeometry(0.27, 22, 14),
        skin,
        [0, 0, 0],
        blood.group,
      );
      ball.renderOrder = 5;
      molecule(kit, "n2", ball, 0.8);
      return {
        ball,
        place: roam(i + 70, 0, { ...room, r: 1.35, low: -0.55, high: 0.55 }),
      };
    });
    const state = kit.label("", [2, 0.42, 0.9], { tone: "#C0222E" });
    const gauge = kit.label("", [-2.35, 4.2, 0], { tone: "#0284C7" });
    /** Nitrogen that is still in the blood. It leaves only slowly. */
    let stored = share(mode);
    let shown = 0;
    return ({ t, dt, v, step }) => {
      // The third step always starts with the nitrogen of a deep dive.
      if (step === 2 && shown !== 2)
        stored = Math.max(stored, atm(40) * share(mode));
      shown = step;
      const depth = v.depth ?? 0;
      const press = atm(depth) * share(mode);
      stored +=
        (press - stored) * (1 - Math.exp(-dt * (press > stored ? 1.6 : 0.02)));
      const extra = Math.max(0, stored - press - 0.35);
      const y = 2.55 - (depth / 40) * 2.35;
      diver.group.position.set(
        0.1 + 0.12 * Math.sin(t * 0.7),
        y + 0.05 * Math.sin(t * 1.4),
        0.1,
      );
      diver.group.rotation.set(0.12, 0.35 + 0.15 * Math.sin(t * 0.5), 0);
      diver.legs.forEach((leg, i) => {
        leg.rotation.x = 0.35 * Math.sin(t * 3 + i * Math.PI);
      });
      diver.arms.forEach((arm, i) => {
        arm.rotation.z = (i ? 1 : -1) * (0.55 + 0.15 * Math.sin(t * 1.5));
      });
      breath(
        t,
        [-2.1, y + 1.2, 0.3] as V3,
        Math.max(0.2, 2.5 - y + 0.1),
        [0.3, 0.1, 0.2],
        true,
        0.5,
      );
      blood.flow(t);
      const inBubbles = Math.min(1, extra / 3.2);
      const seen = (stored / 3.9) * 24 * (1 - 0.6 * inBubbles);
      nitrogen.forEach((item, i) => {
        const size = smooth(seen, i, i + 1);
        item.visible = size > 0.02;
        item.scale.setScalar(Math.max(0.01, size * 0.95));
        item.position.set(...roam(i, t, room));
        item.rotation.z = 0.5 * Math.sin(t + i);
      });
      oxygen.forEach((item, i) => {
        item.position.set(...roam(i + 40, t, room));
        item.rotation.z = 0.5 * Math.sin(t * 1.2 + i);
      });
      helium.forEach((item, i) => item.position.set(...roam(i + 50, t, room)));
      pops.forEach(({ ball, place }, i) => {
        const size = smooth(inBubbles * 9.5, i, i + 1);
        ball.visible = size > 0.02;
        ball.scale.setScalar(
          Math.max(
            0.01,
            size * (0.8 + 0.4 * noise(i)) + 0.04 * Math.sin(t * 3 + i),
          ),
        );
        ball.position.set(
          place[0] + 0.1 * Math.sin(t + i),
          place[1] + 0.08 * wrap(t * 0.2 + i),
          place[2],
        );
      });
      gauge(`${Math.round(depth)} m · ${atm(depth).toFixed(1)} atm`);
      state(
        extra > 0.4
          ? mix
            ? "Few N₂ bubbles"
            : "N₂ bubbles: the bends"
          : press > 2.2
            ? mix
              ? "Less N₂ dissolved than with air"
              : "Much N₂ dissolved"
            : "Little N₂ dissolved",
      );
    };
  },
};

export default function ScubaDivers() {
  return <Stage lab={lab} about={ABOUT["scuba-divers"]} />;
}
