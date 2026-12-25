"use client";

import React from "react";
import * as THREE from "three";
import { COLORS, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import {
  Stage,
  type Lab,
  type Step,
} from "../../electrochemistry/3d-models/stage";
import { ATOM, atom, bond, follower, grow, smooth } from "./mol";

const UNIT = 0.52;
const SPREAD = 0.62;
const SEAT = 2.02;

const curve = (u: number, barrier: number): V3 => {
  const hill =
    Math.sin(Math.min(1, Math.max(0, (u - 0.12) / 0.76)) * Math.PI) ** 2;
  const base = 1.7 - 0.55 * smooth(u, 0.3, 0.75);
  return [3.2 + u * 3.0, base + hill * barrier, -0.4];
};
const graph = { position: [4.3, 3.2, 8.4] as V3, target: [3.6, 2.2, 0] as V3 };
const near = { position: [0.8, 4, 9.4] as V3, target: [0.2, 2.6, 0] as V3 };

const fits: Step[] = [
  {
    title: "A pocket with the right shape",
    text: "Maltase is a large globular protein. Its active site is a pocket that matches one substrate, maltose.",
    view: near,
  },
  {
    title: "Substrate binds",
    text: "Maltose drops into the active site and is held by weak bonds. This is the enzyme–substrate complex.",
    equation: "E + S → ES",
    view: near,
  },
  {
    title: "The bond is cut",
    text: "The pocket holds maltose in just the right position. A water molecule splits the glycosidic link.",
    equation: "ES → EP",
    view: near,
  },
  {
    title: "Products leave, enzyme stays",
    text: "Two glucose molecules leave. The enzyme is unchanged and takes the next maltose. A little enzyme does a lot of work.",
    equation: "EP → E + 2 glucose",
  },
  {
    title: "A lower hill to climb",
    text: "The red path with the enzyme has a much lower activation energy than the grey path without it. Start and finish levels stay the same.",
    view: graph,
  },
];

const lab: Lab = {
  title: "How an Enzyme Works",
  badge: "7.6 · ACTIVE SITE",
  view: { position: [2.6, 4.1, 11], target: [1.7, 2.15, 0] },
  readouts: (_, mode) => [
    ["Enzyme", "Maltase"],
    ["Substrate", mode === "fits" ? "Maltose" : "Lactose"],
    ["Reaction", mode === "fits" ? "Maltose → 2 glucose" : "None"],
  ],
  modes: [
    {
      id: "fits",
      label: "Maltose · fits",
      steps: fits,
      legend: [
        ["#7FA6D9", "Enzyme"],
        ["#2E9E5B", "Glucose units"],
        [ATOM.gold, "Glycosidic link"],
        [ATOM.water, "Water"],
      ],
      takeaway:
        "Enzymes are specific, reusable and lower the activation energy. They do not change ΔG.",
    },
    {
      id: "wrong",
      label: "Lactose · does not fit",
      steps: [
        {
          title: "A different shape",
          text: "Lactose also has two sugar units, but its β link holds them at a different angle.",
          view: near,
        },
        {
          title: "No fit, no reaction",
          text: "Lactose cannot settle in the maltase pocket, so nothing happens. A different enzyme, lactase, is needed.",
          view: near,
        },
      ],
      legend: [
        ["#7FA6D9", "Enzyme"],
        ["#DB8A1E", "Lactose units"],
        [ATOM.gold, "β link"],
      ],
      takeaway:
        "Lock and key: each enzyme usually works on one substrate or one type of bond.",
    },
  ],
  build(kit, mode) {
    const ok = mode === "fits";
    // Rounded protein body with a pocket cut for two hexagonal units.
    const outline = new THREE.Shape();
    const top = 2.5;
    outline.moveTo(-2.1, 0.75);
    outline.bezierCurveTo(-2.7, 1.4, -2.6, 2.6, -1.75, 2.85);
    outline.bezierCurveTo(-1.45, 2.92, -1.3, 2.75, -1.22, top);
    // Pocket: the lower halves of two hexagons.
    const bottom = SEAT - UNIT * 0.87 - 0.06;
    (
      [
        [-1.22, SEAT],
        [-SPREAD - UNIT / 2 - 0.05, bottom],
        [-SPREAD + UNIT / 2 + 0.03, bottom],
        [0, SEAT - 0.1],
        [SPREAD - UNIT / 2 - 0.03, bottom],
        [SPREAD + UNIT / 2 + 0.05, bottom],
        [1.22, SEAT],
        [1.22, top],
      ] as const
    ).forEach(([x, y]) => outline.lineTo(x, y));
    outline.bezierCurveTo(1.3, 2.75, 1.5, 2.95, 1.8, 2.82);
    outline.bezierCurveTo(2.65, 2.45, 2.7, 1.3, 2.05, 0.7);
    outline.bezierCurveTo(1.3, 0.1, -1.4, 0.1, -2.1, 0.75);
    kit.mesh(
      new THREE.ExtrudeGeometry(outline, {
        depth: 1.1,
        bevelEnabled: false,
        curveSegments: 7,
      }),
      kit.material("#7FA6D9", { roughness: 0.5 }),
      [0, 0, -0.75],
    );
    kit.shadow(0, 0, 6, 2.6);

    const hexagon = new THREE.CylinderGeometry(UNIT, UNIT, 0.42, 6);
    const paint = kit.material(ok ? "#2E9E5B" : "#DB8A1E", { clearcoat: 0.5 });
    const units = [-1, 1].map(() => {
      const group = kit.group();
      const tile = kit.mesh(hexagon, paint, [0, 0, 0], group);
      tile.rotation.set(Math.PI / 2, Math.PI / 6, 0);
      const tag = kit.text(
        ok ? "Glc" : "",
        0.7,
        "#ffffff",
        [0, 0, 0.24],
        group,
      );
      tag.holder.visible = ok;
      return group;
    });
    const link = bond(kit, undefined, ATOM.gold, 0.1);
    const water = atom(kit, "H₂O", undefined, 0.26, ATOM.water);

    const axis = kit.material("#64748B");
    const chart = kit.group();
    kit.box([3.5, 0.04, 0.04], axis, [4.75, 0.7, -0.4], chart);
    kit.box([0.04, 3.7, 0.04], axis, [3.0, 2.55, -0.4], chart);
    const line = (barrier: number, color: string) =>
      kit.mesh(
        new THREE.TubeGeometry(
          kit.path(
            Array.from({ length: 15 }, (_, i) => curve(i / 14, barrier)),
          ),
          44,
          0.05,
          7,
          false,
        ),
        kit.material(color),
        [0, 0, 0],
        chart,
      );
    line(2.35, "#94A3B8");
    line(0.95, COLORS.brand);
    const runner = kit.ion("", ATOM.gold, 0.15, chart);
    chart.visible = ok;
    if (ok) {
      kit.label("Without enzyme", [4.7, 4.35, -0.4], {
        steps: [3, 4],
        tone: "#94A3B8",
      });
      kit.label("With maltase", [4.7, 3.02, -0.4], {
        steps: [3, 4],
        tone: COLORS.brand,
      });
      kit.label("Energy", [3.0, 4.75, -0.4], { steps: [3, 4] });
      kit.label("Products", [6.2, 0.95, -0.4], { steps: [3, 4] });
    }
    kit.label("Active site", [-2.6, 3.5, 0.4], {
      to: [-1.0, 2.35, 0.3],
      steps: [0],
      tone: "#7FA6D9",
    });
    kit.label("Maltase", [0, 0.75, 0.5]);
    if (!ok)
      kit.label("Does not fit", [2.4, 3.6, 0.2], {
        steps: [1],
        tone: COLORS.brand,
      });

    const progress = follower(0, 1.6);
    return ({ t, dt, step }) => {
      chart.visible = ok && step >= 3;
      if (!ok) {
        const dip = step === 1 ? 0.5 + 0.5 * Math.sin(t * 1.5) : 0;
        const y = 3.85 - dip * 0.75;
        // The β link tilts the second unit out of line.
        const a: V3 = [-SPREAD, y, 0.05];
        const b: V3 = [SPREAD, y + 0.62, 0.05];
        units[0].position.set(...a);
        units[1].position.set(...b);
        units[1].rotation.z = 0.55;
        link.set(a, b);
        grow(water, 0);
        return;
      }
      // 0 free · 0.35 bound · 0.6 cut · 1 released
      const cycle = wrap(t / 7);
      const p = step >= 3 ? cycle : progress([0.02, 0.35, 0.62][step], dt);
      const drop = smooth(p, 0.05, 0.3);
      const cut = smooth(p, 0.46, 0.56);
      const leave = smooth(p, 0.64, 0.95);
      const fade =
        step >= 3 ? smooth(cycle, 0, 0.05) * (1 - smooth(cycle, 0.9, 1)) : 1;
      const ends = units.map((unit, k): V3 => {
        const side = k ? 1 : -1;
        const at: V3 = [
          side * (SPREAD + cut * 0.05 + leave * 1.1),
          4.0 -
            drop * (4.0 - SEAT) +
            leave * 2.2 +
            (1 - drop) * Math.sin(t * 1.6) * 0.06,
          0.05,
        ];
        unit.position.set(...at);
        unit.rotation.z = -side * leave * 0.7;
        grow(unit, fade);
        return at;
      });
      link.set(ends[0], ends[1], cut < 0.5 && fade > 0.5);
      const arrive = smooth(p, 0.36, 0.5);
      water.position.set(0, 4.2 - arrive * 1.65, 0.45);
      grow(water, smooth(p, 0.34, 0.4) * (1 - cut) * fade);
      runner.position.set(...curve(step === 4 || step === 3 ? cycle : p, 0.95));
    };
  },
};

export default function EnzymeAction() {
  return <Stage lab={lab} />;
}
