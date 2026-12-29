"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab, type Mode } from "../../organic/3d-models/stage";
import {
  ATOM,
  FIVE,
  SIX,
  atom,
  bond,
  grow,
  halo,
  hexoseArms,
  mix,
  smooth,
  sugar,
} from "./mol";

const Y = 2.3;
const SIZE = 0.95;

const build = (
  id: string,
  label: string,
  text: {
    units: string;
    link: string;
    linkName: string;
    test: string;
    testTitle: string;
    split: string;
    splitEquation: string;
  },
  takeaway: string,
): Mode => ({
  id,
  label,
  steps: [
    { title: "Two single sugars", text: text.units, set: { join: 0 } },
    {
      title: "Join up, lose water",
      text: "An OH from each sugar comes together. One water molecule leaves and a single oxygen is left as the bridge.",
      equation: "2C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O",
      set: { join: 100 },
    },
    {
      title: "The glycosidic linkage",
      text: text.link,
      equation: text.linkName,
      set: { join: 100 },
      view: { position: [0.7, 3.5, 6.4], target: [0, 2.2, 0] },
    },
    { title: text.testTitle, text: text.test, set: { join: 100 } },
    {
      title: "Hydrolysis splits it again",
      text: text.split,
      equation: text.splitEquation,
      set: { join: 0 },
    },
  ],
  legend: [
    [ATOM.C, "Carbon"],
    [ATOM.O, "Oxygen or OH"],
    [ATOM.gold, "Bridge oxygen"],
    [ATOM.water, "Water"],
    ...(id === "sucrose"
      ? []
      : ([["#FFC93C", "Free anomeric carbon"]] as [string, string][])),
  ],
  takeaway,
});

export const lab: Lab = {
  title: "Building a Disaccharide",
  badge: "3.1 – 3.5 · GLYCOSIDIC LINKAGE",
  view: { position: [1, 5, 10.2], target: [0, 2.15, 0] },
  controls: [
    {
      id: "join",
      label: "Joining",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: (_, mode) =>
    ({
      sucrose: [
        ["Linkage", "C-1 (α) to C-2 (β)"],
        ["Reducing sugar", "No"],
      ],
      maltose: [
        ["Linkage", "α, C-1 to C-4"],
        ["Reducing sugar", "Yes"],
      ],
      lactose: [
        ["Linkage", "β, C-1 to C-4"],
        ["Reducing sugar", "Yes"],
      ],
    })[mode] as [string, string][],
  modes: [
    build(
      "sucrose",
      "Sucrose",
      {
        units:
          "Left: α-D-glucose. Right: β-D-fructose, turned over so that its C-2 faces glucose.",
        link: "The bridge joins C-1 of glucose to C-2 of fructose. These are the two anomeric carbons.",
        linkName: "α-Glucose C-1 — O — C-2 β-fructose",
        testTitle: "Non-reducing",
        test: "Both anomeric carbons are locked in the bridge, so neither ring can open. Sucrose does not reduce Fehling’s or Tollens’ reagent.",
        split:
          "Acid or invertase gives glucose (+52.5°) and fructose (−92.4°). The mixture rotates light to the left, so it is called invert sugar.",
        splitEquation: "Sucrose + H₂O → glucose + fructose",
      },
      "Both anomeric carbons are used, so sucrose is non-reducing.",
    ),
    build(
      "maltose",
      "Maltose",
      {
        units:
          "Both units are D-glucose. The left one is in its α form, with the C-1 OH pointing down.",
        link: "The bridge joins C-1 of the first glucose to C-4 of the second.",
        linkName: "α-Glucose C-1 — O — C-4 glucose",
        testTitle: "Reducing",
        test: "C-1 of the second glucose is still free, marked in gold. That ring can open to give an aldehyde, so maltose is a reducing sugar.",
        split: "Acid or the enzyme maltase gives two glucose molecules.",
        splitEquation: "Maltose + H₂O → 2 glucose",
      },
      "Maltose: glucose + glucose with an α link.",
    ),
    build(
      "lactose",
      "Lactose",
      {
        units:
          "Left: β-D-galactose, whose C-4 OH points up. Right: D-glucose, turned over so the bridge can line up.",
        link: "The bridge joins C-1 of galactose to C-4 of glucose. It leaves galactose upwards, so it is a β link.",
        linkName: "β-Galactose C-1 — O — C-4 glucose",
        testTitle: "Reducing",
        test: "C-1 of glucose is still free, marked in gold. That ring can open to give an aldehyde, so milk sugar is a reducing sugar.",
        split:
          "The enzyme lactase gives glucose and galactose. People who make too little lactase cannot digest milk well.",
        splitEquation: "Lactose + H₂O → glucose + galactose",
      },
      "Lactose: galactose + glucose with a β link.",
    ),
  ],
  build(kit, mode) {
    const sucrose = mode === "sucrose";
    const lactose = mode === "lactose";
    const bridgeUp = lactose;
    const left = sugar(kit, [0, Y, 0], SIX, 1, hexoseArms(lactose), SIZE);
    const right = sucrose
      ? sugar(
          kit,
          [0, Y, 0],
          FIVE,
          2,
          [
            { on: 0, up: false, text: "CH₂OH" },
            { on: 1, up: true, text: "OH" },
            { on: 2, up: false, text: "OH" },
            { on: 3, up: true, text: "CH₂OH" },
          ],
          SIZE,
        )
      : sugar(kit, [0, Y, 0], SIX, 1, hexoseArms(false, lactose, true), SIZE);
    // Turning a ring over keeps its handedness. Only the view changes.
    if (sucrose) right.group.rotation.z = Math.PI;
    if (lactose) right.group.rotation.x = Math.PI;

    const leftOH = atom(kit, "OH");
    const rightOH = atom(kit, "OH");
    const bridge = atom(kit, "O", undefined, 0.23, ATOM.gold);
    const water = atom(kit, "H₂O", undefined, 0.27, ATOM.water);
    const sticks = [
      bond(kit, undefined, "#B98A12", 0.075),
      bond(kit, undefined, "#B98A12", 0.075),
    ];
    const free = halo(kit, 0.36);
    kit.shadow(0, 0, 6, 2.4);

    const names: Record<string, [string, string]> = {
      sucrose: ["α-D-Glucose", "β-D-Fructose"],
      maltose: ["α-D-Glucose", "D-Glucose"],
      lactose: ["β-D-Galactose", "D-Glucose"],
    };
    const tagLeft = kit.group();
    const tagRight = kit.group();
    kit.label(names[mode][0], [0, 0, 0], {
      parent: tagLeft,
      steps: [0, 1, 3, 4],
    });
    kit.label(names[mode][1], [0, 0, 0], {
      parent: tagRight,
      steps: [0, 1, 3, 4],
    });
    kit.label("Bridge oxygen", [0, Y + (bridgeUp ? 1.3 : -1.25), 0.2], {
      steps: [2],
      tone: ATOM.gold,
    });
    if (sucrose)
      kit.label("No free anomeric carbon", [0, Y + 1.5, 0], {
        steps: [3],
        tone: COLORS.brand,
      });
    else {
      kit.label("Free C-1", [3.45, Y + (lactose ? 0.75 : 0.75), 0.2], {
        steps: [3],
        tone: "#FFC93C",
      });
    }

    const world = new THREE.Vector3();
    const place = (unit: typeof left, index: number): V3 => {
      unit.group.updateMatrixWorld();
      world.set(...unit.points[index]).applyMatrix4(unit.group.matrixWorld);
      return [world.x, world.y, world.z];
    };
    return ({ t, v, step }) => {
      const u = smooth(v.join / 100);
      const half = 1.62 + 0.75 * (1 - u);
      left.group.position.x = -half;
      right.group.position.x = half;
      tagLeft.position.set(-half - 0.2, Y - 1.35, 1.1);
      tagRight.position.set(half + 0.2, Y - 1.35, 1.1);
      const a = place(left, 0);
      const b = place(right, sucrose ? 0 : 3);
      const lift = bridgeUp ? 0.6 : -0.6;
      const middle: V3 = [
        (a[0] + b[0]) / 2,
        Y + lift * 0.95,
        (a[2] + b[2]) / 2,
      ];
      const done = smooth(u, 0.6, 0.85);
      const ends: [V3, V3] = [
        mix([a[0], a[1] + lift, a[2]], middle, done),
        mix([b[0], b[1] + lift, b[2]], middle, done),
      ];
      leftOH.position.set(...ends[0]);
      rightOH.position.set(...ends[1]);
      grow(leftOH, 1 - done);
      grow(rightOH, 1 - done);
      bridge.position.set(...middle);
      grow(bridge, done);
      sticks[0].set(a, ends[0]);
      sticks[1].set(b, ends[1]);
      // Water appears as the bridge forms and drifts off.
      const leaving = smooth(u, 0.62, 1);
      water.position.set(
        middle[0],
        Y - lift * (0.4 + 2.1 * leaving),
        0.75 + Math.sin(t * 1.4) * 0.05,
      );
      grow(
        water,
        Math.min(1, leaving * 3) * (step === 1 || leaving < 0.98 ? 1 : 0),
      );
      free(place(right, 0), !sucrose && step >= 2 && u > 0.7, t);
    };
  },
};

export default function Disaccharides() {
  return <Stage lab={lab} about={ABOUT["disaccharides"]} />;
}
