"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  column,
  glow,
  INK,
  lineOfForce,
  num,
  rod,
  Stage,
  vector,
  winding,
  type Lab,
  type V3,
} from "../../shared/lab";
import { rad } from "../../shared/ac";

const NAMES = ["Copper loss", "Hysteresis loss", "Flux leakage", "Humming"];
const lab: Lab = {
  title: "Where Does the Power Leak?",
  badge: "η = output / input",
  view: { position: [0.7, 3.3, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "n",
      label: "Sheets in the core",
      min: 1,
      max: 8,
      step: 1,
      initial: 1,
      modes: ["eddy"],
      display: (value) =>
        value < 1.5 ? "one solid block" : `${num(value, 0)} thin sheets`,
    },
    {
      id: "w",
      label: "Look at",
      min: 0,
      max: 3,
      step: 1,
      initial: 0,
      modes: ["others"],
      display: (value) => NAMES[Math.round(value)],
    },
  ],
  readouts: (v, mode) =>
    mode === "eddy"
      ? [
          [
            "Heat of the eddy currents",
            `${num(100 / Math.round(v.n) ** 2, 0)} % of the solid block`,
          ],
          ["Reason", "loss ∝ (thickness of a sheet)²"],
        ]
      : [
          ["Input power (example)", "1000 W"],
          ["Output power", "960 W"],
          ["Efficiency η", "96 %"],
        ],
  modes: [
    {
      id: "eddy",
      label: "Eddy currents",
      steps: [
        {
          title: "A solid core",
          text: "The changing flux also induces currents in the iron itself. In a solid block they run in large loops and heat it strongly.",
          set: { n: 1 },
        },
        {
          title: "Cut it into sheets",
          text: "Thin sheets with varnish between them break the large loops into small ones.",
          equation: "laminated core",
          set: { n: 4 },
        },
        {
          title: "Many thin sheets",
          text: "The small loops enclose little flux and meet a long, narrow way. Almost no heat is left.",
          set: { n: 8 },
        },
      ],
      legend: [
        [INK.magnetic, "Changing flux"],
        [INK.current, "Eddy currents"],
        [INK.heat, "Heat"],
      ],
      takeaway:
        "Laminated cores keep the eddy currents small. The flux passes along the sheets just as well.",
    },
    {
      id: "others",
      label: "Four other losses",
      steps: [
        {
          title: "Copper loss",
          text: "The windings have a resistance. The current heats them. Thick wire helps.",
          equation: "I²R",
          set: { w: 0 },
        },
        {
          title: "Hysteresis loss",
          text: "The domains of the iron are turned round 100 times in a second. This costs energy each time. Soft iron with a narrow loop helps.",
          set: { w: 1 },
        },
        {
          title: "Flux leakage",
          text: "Some field lines take a short cut through the air and miss the secondary coil. Winding one coil over the other helps.",
          set: { w: 2 },
        },
        {
          title: "Humming",
          text: "The changing magnetisation makes the sheets shake. You can hear a transformer hum.",
          set: { w: 3 },
        },
      ],
      legend: [
        [INK.copper, "Primary coil"],
        ["#0E9AA7", "Secondary coil"],
        [INK.magnetic, "Flux"],
        [INK.heat, "Loss"],
      ],
      takeaway: "Good transformers lose less than 5 % of the power.",
    },
  ],
  build(kit, mode) {
    if (mode === "eddy") {
      kit.shadow(-0.9, 0, 5.6, 3);
      const X = -0.9;
      const [wide, tall, deep] = [3.2, 2.3, 1.7];
      const Y = 2.1;
      const sheets = Array.from({ length: 8 }, () => {
        const paint = kit.material("#94A3B8", { opacity: 0.62 });
        const box = kit.box([1, tall, deep], paint, [X, Y, 0]);
        box.userData.lift = -1;
        // One loop near the top of each sheet, seen from above.
        const sides = Array.from({ length: 3 }, () =>
          Array.from({ length: 4 }, () => rod(kit, INK.current, 0.035)),
        );
        const heads = Array.from({ length: 3 }, () => [
          vector(kit, INK.current, 0.045),
          vector(kit, INK.current, 0.045),
        ]);
        return { box, paint, sides, heads };
      });
      const flux = [-1.1, -0.35, 0.4, 1.15].flatMap((x) =>
        [-0.4, 0.4].map((z) => ({
          x,
          z,
          draw: vector(kit, INK.magnetic, 0.05),
        })),
      );
      const heat = column(kit, [2.95, 0.7, 0], 2.7, INK.heat, 0.34);
      kit.label("Heat", [2.95, 0.3, 0.4], { tone: INK.heat });
      const tag = kit.label("", [X, 4.1, 0]);
      let angle = 0;
      let warm = 0;
      return ({ dt, v }) => {
        angle = (angle + dt * 90) % 360;
        const level = Math.sin(rad(angle));
        const change = Math.cos(rad(angle));
        const n = Math.max(1, Math.round(v.n));
        const each = wide / n;
        warm += (1 / (n * n) - warm) * Math.min(1, dt * 2);
        sheets.forEach(({ box, paint, sides, heads }, i) => {
          box.visible = i < n;
          const cx = X - wide / 2 + (i + 0.5) * each;
          const gap = n > 1 ? 0.05 : 0;
          box.position.x = cx;
          box.scale.x = Math.max(0.01, each - gap);
          paint.color.copy(glow(warm * 0.55, "#94A3B8"));
          const a = (each - gap) * 0.38;
          const b = deep * 0.36;
          sides.forEach((loop, k) => {
            const y = Y - 0.75 + k * 0.75;
            const corners: V3[] = [
              [cx - a, y, b],
              [cx + a, y, b],
              [cx + a, y, -b],
              [cx - a, y, -b],
            ];
            loop.forEach((draw, c) =>
              draw(corners[c], corners[(c + 1) % 4], i < n),
            );
            // The loops turn round together with the change of the flux.
            const way = -Math.sign(change);
            const size = Math.min(0.34, a * 0.8);
            heads[k][0](
              [cx - way * size, y, b + 0.02],
              [cx + way * size, y, b + 0.02],
              i < n && Math.abs(change) > 0.12,
            );
            heads[k][1](
              [cx + way * size, y, -b],
              [cx - way * size, y, -b],
              false,
            );
          });
        });
        flux.forEach(({ x, z, draw }) =>
          draw(
            [X + x, Y - level * 1.55, z],
            [X + x, Y + level * 1.55, z],
            Math.abs(level) > 0.1,
          ),
        );
        heat(warm);
        tag(n === 1 ? "Solid block: large loops" : `${n} sheets: small loops`);
      };
    }
    kit.shadow(-0.6, 0, 6, 2.6);
    const X = -0.7;
    const [low, high] = [0.8, 3.3];
    const W = 1.45;
    const Y = (low + high) / 2;
    const core = kit.group([X, 0, 0]);
    const sheets = Array.from({ length: 4 }, (_, i) => {
      const layer = kit.group([0, 0, -0.3 + i * 0.2], core);
      const iron = kit.material("#94A3B8", { opacity: 0.9 });
      kit.box([W * 2 + 0.55, 0.55, 0.15], iron, [0, low, 0], layer);
      kit.box([W * 2 + 0.55, 0.55, 0.15], iron, [0, high, 0], layer);
      kit.box([0.55, high - low - 0.5, 0.15], iron, [-W, Y, 0], layer);
      kit.box([0.55, high - low - 0.5, 0.15], iron, [W, Y, 0], layer);
      layer.children.forEach((part) => (part.userData.lift = -1.5));
      return layer;
    });
    const paints = [kit.material(INK.copper), kit.material("#0E9AA7")];
    [-W, W].forEach((x, k) => {
      const group = kit.group([X + x, Y, 0]);
      group.rotation.z = Math.PI / 2;
      kit.mesh(
        winding(0.62, 1.5, k ? 10 : 6, k ? 0.045 : 0.07),
        paints[k],
        [0, 0, 0],
        group,
      );
    });
    const domains = Array.from({ length: 22 }, (_, i) => {
      const u = i / 22;
      const wide = 2 * W;
      const tall = high - low;
      let way = u * 2 * (wide + tall);
      let at: [number, number, number] = [0, 0, 0];
      if (way < tall) at = [-W, low + way, Math.PI / 2];
      else if ((way -= tall) < wide) at = [-W + way, high, 0];
      else if ((way -= wide) < tall) at = [W, high - way, -Math.PI / 2];
      else at = [W - (way - tall), low, Math.PI];
      return { at, draw: vector(kit, INK.positive, 0.05) };
    });
    const leaks = [0.75, 1.05, 1.35].map((r) => {
      const points: V3[] = Array.from({ length: 41 }, (_, k) => {
        const a = Math.PI / 2 + (Math.PI * k) / 40;
        return [
          X - W - 0.2 + Math.cos(a) * r,
          Y + Math.sin(a) * (0.95 + r * 0.35),
          0.2,
        ];
      });
      return lineOfForce(kit, points, "#60A5FA", {
        radius: 0.028,
        heads: [0.35, 0.7],
      });
    });
    const rings = Array.from({ length: 3 }, () => {
      const ring = kit.mesh(
        new THREE.TorusGeometry(1, 0.03, 6, 44),
        kit.material("#64748B", { opacity: 0.5 }),
        [X, Y, 0.6],
      );
      return ring;
    });
    const out = column(kit, [2.45, 0.7, 0], 2.7, INK.good, 0.26);
    const lost = column(kit, [3.3, 0.7, 0], 2.7, INK.heat, 0.26);
    kit.label("Output 96 %", [2.45, 0.3, 0.4], { tone: INK.good });
    kit.label("Loss 4 %", [3.35, 3.75, 0], { tone: INK.heat });
    const tag = kit.label("", [X, 4.2, 0], { tone: INK.heat });
    let hot = 0;
    let angle = 0;
    return ({ dt, t, v }) => {
      const what = Math.round(v.w);
      angle = (angle + dt * 95) % 360;
      const level = Math.sin(rad(angle));
      hot += ((what === 0 ? 1 : 0) - hot) * Math.min(1, dt * 2);
      paints[0].color.copy(glow(hot * 0.55, INK.copper));
      paints[1].color.copy(glow(hot * 0.42, "#0E9AA7"));
      domains.forEach(({ at: [x, y, way], draw }, i) => {
        // Each domain flips a little later than its neighbour.
        const own = Math.sin(rad(angle) - (i % 4) * 0.22);
        const turn =
          way +
          (own > 0 ? 0 : Math.PI) +
          (Math.abs(own) < 0.4 ? (0.4 - Math.abs(own)) * 3.4 : 0);
        draw(
          [X + x - Math.cos(turn) * 0.17, y - Math.sin(turn) * 0.17, 0.44],
          [X + x + Math.cos(turn) * 0.17, y + Math.sin(turn) * 0.17, 0.44],
          what === 1,
        );
      });
      leaks.forEach((group) => {
        group.visible = what === 2;
        group.scale.setScalar(1);
      });
      sheets.forEach((layer, i) => {
        layer.position.x = what === 3 ? Math.sin(t * 34 + i * 1.8) * 0.035 : 0;
        layer.position.z =
          -0.3 + i * 0.2 + (what === 3 ? Math.sin(t * 27 + i) * 0.02 : 0);
      });
      rings.forEach((ring, i) => {
        const u = (t * 0.55 + i / 3) % 1;
        ring.visible = what === 3;
        ring.scale.setScalar(1.4 + u * 1.5);
      });
      out(0.96);
      lost(0.04 * clamp(0.8 + 0.2 * Math.abs(level)));
      tag(NAMES[what]);
    };
  },
};

export default function TransformerLosses() {
  return <Stage lab={lab} />;
}
