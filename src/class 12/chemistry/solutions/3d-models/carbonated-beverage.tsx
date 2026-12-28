"use client";

import React from "react";
import * as THREE from "three";
import {
  noise,
  smooth,
  wrap,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { follower } from "../../biomolecules/3d-models/mol";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { crowd, INK, roam } from "./parts";

const DRINK = "#E08A3C";
/** CO₂ molecules in the bottle at 4 atm. */
const GAS = 10;
const LIQUID = 16;

const profile = [
  [0.02, 0],
  [0.92, 0],
  [1, 0.12],
  [1, 2.35],
  [0.86, 2.75],
  [0.42, 3.25],
  [0.34, 3.6],
  [0.34, 3.85],
].map(([x, y]) => new THREE.Vector2(x, y));

function bottle(kit: Kit) {
  const body = kit.group([-0.55, 0, 0]);
  kit.shadow(-0.55, 0, 3.2, 3);
  const glass = kit.mesh(
    new THREE.LatheGeometry(profile, 40),
    kit.material("#CFE6F5", { opacity: 0.14, side: THREE.DoubleSide }),
    [0, 0, 0],
    body,
  );
  glass.renderOrder = 4;
  const drink = kit.liquid(body, 0.95, DRINK, 2.3, 0.62);
  const band = kit.mesh(
    new THREE.CylinderGeometry(1.015, 1.015, 0.5, 40, 1, true),
    kit.material("#C0222E"),
    [0, 0.42, 0],
    body,
  );
  band.userData.lift = 0.2;
  const name = kit.text("SODA", 0.95, "#ffffff", [0, 0.42, 0], body);
  name.plane.position.z = 1.05;
  const cap = kit.group([0, 3.95, 0], body);
  kit.cylinder(
    0.42,
    0.3,
    kit.material("#C0222E", { clearcoat: 1 }),
    [0, 0, 0],
    cap,
  );
  return { body, cap, drink };
}

export const lab: Lab = {
  title: ABOUT["carbonated-beverage"].title,
  badge: "7.6 & 7.7 · HENRY’S LAW",
  view: { position: [0.7, 3.6, 10], target: [0.35, 2.4, 0] },
  controls: [
    {
      id: "open",
      label: "Time after opening",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
      display: (value) =>
        value < 3
          ? "closed"
          : value < 40
            ? "just opened"
            : value < 85
              ? "some minutes"
              : "flat",
      modes: ["bottle"],
    },
    {
      id: "press",
      label: "Pressure of the gas",
      unit: "atm",
      min: 1,
      max: 4,
      step: 0.1,
      initial: 1,
      display: (value) => value.toFixed(1),
      modes: ["piston"],
    },
  ],
  readouts: ({ open, press }, mode) =>
    mode === "piston"
      ? [
          ["Pressure p", `${press.toFixed(1)} atm`],
          ["Dissolved gas x", `${press.toFixed(1)} times as much`],
          ["p / x", "Always the same (K_H)"],
        ]
      : [
          ["CO₂ pressure", open < 3 ? "High (about 3–4 atm)" : "Low"],
          [
            "Dissolved CO₂",
            open < 3 ? "Much" : open < 85 ? "Getting less" : "Little",
          ],
          ["Cap", open < 3 ? "Closed" : "Open"],
        ],
  modes: [
    {
      id: "bottle",
      label: "Soda bottle",
      steps: [
        {
          title: "Closed: high pressure",
          text: "Above the drink there is CO₂ under high pressure. It keeps many CO₂ molecules inside the liquid.",
          equation: "p high → x high",
          set: { open: 0 },
        },
        {
          title: "Open it: psst!",
          text: "The gas rushes out and the pressure falls at once. Now the liquid holds more CO₂ than it can keep.",
          equation: "p falls",
          set: { open: 26 },
        },
        {
          title: "Bubbles rise",
          text: "The extra CO₂ leaves the drink as bubbles until a new balance is reached.",
          equation: "x = p / K_H falls",
          set: { open: 60 },
        },
        {
          title: "The drink is flat",
          text: "Only a little CO₂ is left. A warm drink goes flat even faster, because gases dissolve badly in warm liquids.",
          set: { open: 100 },
        },
      ],
      legend: [
        [INK.C, "CO₂ molecule"],
        [DRINK, "Drink"],
        ["#ffffff", "Gas bubble"],
      ],
      takeaway:
        "More gas pressure above a liquid means more dissolved gas in it.",
    },
    {
      id: "piston",
      label: "Henry’s law",
      steps: [
        {
          title: "Pressure 1 atm",
          text: "A few gas molecules are dissolved. As many leave the liquid as come in.",
          set: { press: 1 },
        },
        {
          title: "Pressure 2 atm",
          text: "The piston goes down. The gas is denser, so more molecules hit the surface and dissolve. Now there are twice as many.",
          equation: "2p → 2x",
          set: { press: 2 },
        },
        {
          title: "Pressure 4 atm",
          text: "Four times the pressure gives four times as much dissolved gas.",
          equation: "p = K_H · x",
          set: { press: 4 },
        },
      ],
      legend: [
        [INK.C, "CO₂ molecule"],
        [INK.water, "Water"],
        ["#64748B", "Piston"],
      ],
      takeaway: "A larger K_H means a lower solubility at the same pressure.",
    },
  ],
  build(kit, mode) {
    if (mode === "piston") {
      const x = -0.4;
      const radius = 1.45;
      const level = 1.7;
      const cup = kit.beaker([x, 0, 0], radius, 4.1, INK.water, level).group;
      const metal = kit.metal("#64748B");
      const piston = kit.group([0, 0, 0], cup);
      kit.cylinder(radius - 0.04, 0.2, metal, [0, 0, 0], piston);
      kit.cylinder(0.09, 1.7, metal, [0, 0.9, 0], piston);
      const weights = Array.from({ length: 4 }, (_, i) =>
        kit.box(
          [1.5, 0.26, 0.9],
          kit.material(i % 2 ? "#C0222E" : "#E2574C"),
          [0, 0.24 + i * 0.28, 0],
          piston,
        ),
      );
      const gas = crowd(kit, "co2", 9, cup);
      const inside = crowd(kit, "co2", 20, cup);
      const water = crowd(kit, "water", 12, cup);
      kit.label("Gas", [-2.35, 2.45, 0.7], { tone: INK.C });
      kit.label("Liquid", [-2.35, 0.9, 0.7], { tone: "#0284C7" });
      const pressure = kit.label("", [2.4, 3.2, 0], { tone: "#C0222E" });
      const count = kit.label("", [2.4, 0.2, 0.3], { tone: INK.C });
      const bars = [
        { x: 2.05, color: "#C0222E" },
        { x: 2.75, color: INK.C },
      ].map(({ x: at, color }) => {
        kit.cylinder(0.24, 0.06, metal, [at, 0.9, 0]);
        kit.text(color === INK.C ? "x" : "p", 0.55, color, [at, 0.72, 0.3]);
        return kit.cylinder(0.2, 1, kit.material(color, { clearcoat: 1 }), [
          at,
          1,
          0,
        ]);
      });
      return ({ t, v }) => {
        const press = v.press ?? 1;
        // Boyle: the same gas takes less room at a higher pressure.
        const room = 1.75 / press ** 0.72;
        piston.position.y = level + 0.2 + room;
        weights.forEach((weight, i) => {
          weight.visible = press > i + 0.55;
        });
        gas.forEach((item, i) => {
          item.position.set(
            ...roam(
              i,
              t,
              { r: radius - 0.3, low: level + 0.16, high: level + room - 0.06 },
              2.6,
            ),
          );
          item.rotation.set(0, i, t * 1.4 + i);
        });
        inside.forEach((item, i) => {
          const size = smooth(press * 5, i, i + 1);
          item.visible = size > 0.02;
          item.scale.setScalar(Math.max(0.01, size));
          item.position.set(
            ...roam(i + 40, t, {
              r: radius - 0.3,
              low: 0.25,
              high: level - 0.15,
            }),
          );
          item.rotation.set(0, i, t * 0.6 + i);
        });
        water.forEach((item, i) => {
          item.position.set(
            ...roam(i + 80, t, {
              r: radius - 0.25,
              low: 0.2,
              high: level - 0.12,
            }),
          );
          item.rotation.set(i, t * 0.4, 0);
        });
        bars.forEach((bar) => {
          const tall = press * 0.5;
          bar.scale.y = tall;
          bar.position.y = 0.93 + tall / 2;
        });
        pressure(`p = ${press.toFixed(1)} atm`);
        count(`Dissolved: ${Math.round(press * 5)} molecules`);
      };
    }
    const { body, cap, drink } = bottle(kit);
    const gas = crowd(kit, "co2", GAS, body, 0.78);
    const inside = crowd(kit, "co2", LIQUID, body, 0.8);
    const bubbles = kit.bubbles(16, "#FFFFFF", 0.1);
    // Pressure gauge.
    const dial = kit.group([2.35, 2.55, 0]);
    const face = kit.cylinder(
      0.85,
      0.16,
      kit.material("#F8FAFC"),
      [0, 0, 0],
      dial,
    );
    face.rotation.x = Math.PI / 2;
    const ring = kit.mesh(
      new THREE.TorusGeometry(0.87, 0.07, 10, 44),
      kit.metal("#64748B"),
      [0, 0, 0.05],
      dial,
    );
    ring.userData.lift = 0.2;
    const zone = kit.mesh(
      new THREE.TorusGeometry(0.62, 0.05, 8, 24, Math.PI * 0.36),
      kit.material("#C0222E"),
      [0, 0, 0.1],
      dial,
    );
    zone.rotation.z = -0.1;
    zone.userData.lift = 0.3;
    const needle = kit.group([0, 0, 0.14], dial);
    kit.box(
      [0.06, 0.62, 0.04],
      kit.material("#0F172A"),
      [0, 0.24, 0],
      needle,
    ).userData.lift = 0.5;
    kit.text("0", 0.42, "#334155", [-0.42, -0.34, 0.12], dial);
    kit.text("4 atm", 0.6, "#C0222E", [0.3, -0.38, 0.16], dial);
    kit.label("Pressure of CO₂", [2.35, 1.4, 0.2], { tone: "#C0222E" });
    kit.label("CO₂ gas", [-2.2, 3.3, 0.4], { tone: INK.C });
    kit.label("Dissolved CO₂", [-2.55, 1.7, 0.6], { tone: DRINK });
    kit.label("Gas escapes", [0.6, 4.75, 0], { steps: [1], tone: "#C0222E" });
    const pull = follower(0, 3);
    return ({ t, dt, v }) => {
      const open = (v.open ?? 0) / 100;
      const off = pull(open > 0.03 ? 1 : 0, dt);
      cap.position.set(off * 1.55, 3.95 - off * 3.72, off * 1.35);
      cap.rotation.z = off * Math.PI;
      const press = 1 - smooth(open, 0.03, 0.22) * 0.76;
      needle.rotation.z = 2.1 - press * 3.4;
      const kept = 1 - smooth(open, 0.12, 0.96) * 0.82;
      gas.forEach((item, i) => {
        const stay = i < 3;
        const at = roam(i, t, { r: 0.55, low: 2.5, high: 2.95 }, 2.6);
        if (!stay && open > 0.03) {
          const u = wrap(t * 0.32 + i / GAS);
          const rise = 3.1 + u * 2.1;
          item.position.set(
            (noise(i) - 0.5) * (0.3 + u * 1.4),
            rise,
            (noise(i, 2) - 0.5) * 0.4,
          );
          item.visible = open < 0.88;
          item.scale.setScalar(0.78 * Math.max(0.01, Math.min(1, (1 - u) * 3)));
        } else {
          item.position.set(...at);
          item.visible = true;
          item.scale.setScalar(0.78);
        }
        item.rotation.set(0, i, t * 1.5 + i);
      });
      inside.forEach((item, i) => {
        const size = smooth(kept * LIQUID, i, i + 1);
        item.visible = size > 0.02;
        item.scale.setScalar(Math.max(0.01, size * 0.8));
        item.position.set(
          ...roam(i + 20, t, { r: 0.75, low: 0.85, high: 2.1 }),
        );
        item.rotation.set(0, i, t * 0.6 + i);
      });
      bubbles(
        t,
        [-0.55, 0.4, 0] as V3,
        1.95,
        [1.4, 0.5, 1.1],
        open > 0.05 && open < 0.95,
        0.5,
      );
      drink.setLevel(2.3 - 0.08 * smooth(open, 0.1, 1));
    };
  },
};

export default function CarbonatedBeverage() {
  return <Stage lab={lab} about={ABOUT["carbonated-beverage"]} />;
}
