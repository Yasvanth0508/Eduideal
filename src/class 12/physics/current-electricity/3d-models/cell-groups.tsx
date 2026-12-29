"use client";

import React from "react";
import {
  cell,
  clamp,
  flow,
  INK,
  num,
  plot,
  rod,
  Stage,
  type Lab,
} from "../../shared/lab";

const EMF = 1.5;
const INNER = 0.5;
const ROWS = [1, 2, 3, 4, 6, 12];
const row = (value: number) => ROWS[clamp(Math.round(value), 0, 5)];
const seriesOf = (v: Record<string, number>) => {
  const n = Math.round(v.n);
  const turned = v.flip > 0.5 && n > 1;
  const emf = EMF * (turned ? n - 2 : n);
  return { n, turned, emf, inner: n * INNER, current: emf / (v.R + n * INNER) };
};
const mixed = (n: number, R: number) => (12 * EMF) / ((12 / n) * R + n * INNER);
const external = (modes: string[], initial: number) => ({
  id: "R",
  label: "External resistance R (bulb)",
  unit: "Ω",
  min: 0.5,
  max: 12,
  step: 0.5,
  initial,
  modes,
});

const lab: Lab = {
  title: "Building with Cells",
  badge: "Series, parallel and mixed",
  view: { position: [0.4, 3.2, 9.4], target: [0, 1.95, 0] },
  controls: [
    {
      id: "n",
      label: "Cells in series, n",
      min: 1,
      max: 6,
      step: 1,
      initial: 3,
      modes: ["series"],
    },
    {
      id: "flip",
      label: "Second cell",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Reversed" : "Correct way"),
      modes: ["series"],
    },
    {
      id: "m",
      label: "Cells in parallel, m",
      min: 1,
      max: 5,
      step: 1,
      initial: 1,
      modes: ["parallel"],
    },
    {
      id: "g",
      label: "Cells in each row, n",
      min: 0,
      max: 5,
      step: 1,
      initial: 0,
      display: (value) => `${row(value)} (rows: ${12 / row(value)})`,
      modes: ["mixed"],
    },
    external(["series", "parallel", "mixed"], 6),
  ],
  readouts: (v, mode) => {
    if (mode === "series") {
      const { emf, inner, current } = seriesOf(v);
      return [
        ["Total emf", `${num(emf, 1)} V`],
        ["Total internal resistance", `${num(inner, 1)} Ω`],
        ["Current", `${num(current)} A`],
      ];
    }
    if (mode === "parallel") {
      const m = Math.round(v.m);
      const current = EMF / (v.R + INNER / m);
      return [
        ["Total emf", `${EMF} V`],
        ["Total internal resistance r / m", `${num(INNER / m, 3)} Ω`],
        ["Current", `${num(current)} A`],
        ["From each cell", `${num(current / m)} A`],
      ];
    }
    const n = row(v.g);
    return [
      ["Internal resistance nr / m", `${num((n * n * INNER) / 12, 2)} Ω`],
      ["External resistance R", `${num(v.R, 1)} Ω`],
      ["Current", `${num(mixed(n, v.R))} A`],
    ];
  },
  modes: [
    {
      id: "series",
      label: "Series",
      steps: [
        {
          title: "Head to tail",
          text: "The minus end of one cell touches the plus end of the next. Each cell of 1.5 V lifts the potential by one more step.",
          equation: "ε = ε₁ + ε₂ + ε₃",
          set: { n: 3, flip: 0, R: 6 },
        },
        {
          title: "More cells, more voltage",
          text: "The emfs add and so do the internal resistances. With a large R the current grows almost n times.",
          equation: "I = nε / (R + nr)",
          set: { n: 6 },
        },
        {
          title: "One cell turned round",
          text: "A reversed cell steps down. It removes its own 1.5 V and also cancels 1.5 V of a neighbour. Its resistance still adds.",
          equation: "ε = ε₁ − ε₂ + ε₃ + …",
          set: { flip: 1 },
        },
      ],
      legend: [
        [INK.gold, "Positive end of a cell"],
        [INK.voltage, "Potential staircase"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "Use cells in series when the external resistance is much larger than the internal resistance.",
    },
    {
      id: "parallel",
      label: "Parallel",
      steps: [
        {
          title: "Plus to plus",
          text: "All positive ends share one point and all negative ends share another. The emf stays that of a single cell.",
          set: { m: 1, R: 0.5 },
        },
        {
          title: "Side by side",
          text: "Equal cells share the current, so the internal resistance becomes r / m. A small R now gets a larger current.",
          equation: "I = mε / (mR + r)",
          set: { m: 5 },
        },
        {
          title: "Large R: little help",
          text: "If R is much larger than r, extra parallel cells hardly change the current.",
          set: { R: 12 },
        },
      ],
      legend: [
        [INK.gold, "Positive end of a cell"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "Use cells in parallel when the external resistance is much smaller than the internal resistance.",
    },
    {
      id: "mixed",
      label: "Mixed: 12 cells",
      steps: [
        {
          title: "Twelve cells, one bulb",
          text: "Here all 12 cells are in parallel. The bulb of 1.5 Ω glows weakly.",
          set: { g: 0, R: 1.5 },
        },
        {
          title: "Try longer rows",
          text: "Three cells in each of four rows give more current.",
          equation: "I = mnε / (mR + nr)",
          set: { g: 2 },
        },
        {
          title: "The best arrangement",
          text: "With 6 cells in each of 2 rows, nr / m = 6 × 0.5 / 2 = 1.5 Ω. This equals R, so the current is largest.",
          equation: "R = nr / m",
          set: { g: 4 },
        },
        {
          title: "Too far",
          text: "All 12 in one row have a large internal resistance, so the current falls again.",
          set: { g: 5 },
        },
      ],
      legend: [
        [INK.gold, "Positive end of a cell"],
        [INK.current, "Current for each arrangement"],
      ],
      takeaway:
        "The current is largest when the internal resistance of the whole group equals the external resistance.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 3);
    if (mode === "mixed") {
      const cells = Array.from({ length: 12 }, () => cell(kit, [0, 0, 0]));
      const bulb = kit.bulb([-1.6, 3.35, 0]);
      const bars = [-1, 1].map(() => rod(kit, INK.steel, 0.05));
      const ties = [-1, 1].map(() => rod(kit, INK.steel, 0.04));
      const links = Array.from({ length: 12 }, () => rod(kit, "#64748B", 0.03));
      const graph = plot(
        kit,
        [1.35, 0.8, 0],
        2.45,
        2.5,
        ["Cells in each row, n", "Current (A)"],
        [0, 12],
        [0, 4],
      );
      const trace = graph.curve("#94A3B8", 0.045);
      const stops = ROWS.map(() => graph.dot(INK.current, 0.09));
      const now = graph.dot(INK.gold, 0.17);
      const tag = kit.label("", [-1.6, 0.35, 0.8], { tone: INK.gold });
      return ({ v }) => {
        const n = row(v.g);
        const m = 12 / n;
        const size = Math.min(0.5, 4.3 / (n * 1.62), 2.7 / (m * 0.75));
        const wide = n * 1.62 * size;
        const y = (k: number) =>
          1.95 + ((m - 1) / 2 - k) * Math.min(0.62, 2.5 / m);
        cells.forEach((group, i) => {
          const k = Math.floor(i / n);
          group.scale.setScalar(size);
          group.position.set(
            -1.6 - wide / 2 + ((i % n) + 0.5) * 1.62 * size,
            y(k),
            0,
          );
        });
        links.forEach((draw, k) =>
          draw(
            [-1.6 - wide / 2 - 0.15, y(k), -0.05],
            [-1.6 + wide / 2 + 0.15, y(k), -0.05],
            k < m,
          ),
        );
        bars.forEach((draw, i) => {
          const x = -1.6 + (i ? 1 : -1) * (wide / 2 + 0.15);
          draw([x, y(m - 1), 0], [x, 3.4, 0]);
          ties[i]([x, 3.4, 0], [-1.6 + (i ? 0.2 : -0.2), 3.4, 0]);
        });
        trace((x) => (x < 0.4 ? -1 : mixed(x, v.R)), v.R.toFixed(2));
        ROWS.forEach((value, i) => stops[i](value, mixed(value, v.R)));
        const current = mixed(n, v.R);
        now(n, current);
        bulb.set(clamp((current * current * v.R) / 14));
        tag(`${m} ${m === 1 ? "row" : "rows"} of ${n}`);
      };
    }
    const bulb = kit.bulb([0, 3.3, 0]);
    if (mode === "series") {
      const cells = Array.from({ length: 6 }, () =>
        cell(kit, [0, 0, 0], { size: 0.72 }),
      );
      const steps = Array.from({ length: 18 }, () =>
        rod(kit, INK.voltage, 0.045),
      );
      const wire = kit.wire([
        [-3.65, 0.95, 0],
        [-3.95, 0.95, 0],
        [-3.95, 3.35, 0],
        [3.95, 3.35, 0],
        [3.95, 0.95, 0],
        [3.65, 0.95, 0],
      ]);
      const inner = rod(kit, "#475569", 0.045);
      inner([-3.65, 0.95, -0.02], [3.65, 0.95, -0.02]);
      const run = flow(kit, wire, 24);
      const tag = kit.label("", [0, 2.75, 0.2], { tone: INK.voltage });
      return ({ dt, v }) => {
        const { n, turned, emf, current } = seriesOf(v);
        let level = 1.45;
        cells.forEach((group, i) => {
          group.visible = i < n;
          const x = (i - (n - 1) / 2) * 1.18;
          group.position.set(x, 0.95, 0);
          group.rotation.y = i === 1 && turned ? Math.PI : 0;
          const next = level + (i === 1 && turned ? -0.17 : 0.17);
          steps[i * 3]([x - 0.59, level, 0], [x + 0.2, level, 0], i < n);
          steps[i * 3 + 1]([x + 0.2, level, 0], [x + 0.2, next, 0], i < n);
          steps[i * 3 + 2]([x + 0.2, next, 0], [x + 0.59, next, 0], i < n);
          if (i < n) level = next;
        });
        run(dt, current * 0.05);
        bulb.set(clamp((current * current * v.R) / 9));
        tag(`${num(emf, 1)} V across ${n} ${n === 1 ? "cell" : "cells"}`);
      };
    }
    const cells = Array.from({ length: 5 }, (_, i) =>
      cell(kit, [0, 2.65 - i * 0.55, 0], { size: 0.72 }),
    );
    const ways = cells.map(() => rod(kit, "#64748B", 0.035));
    const buses = [-1, 1].map(() => rod(kit, INK.steel, 0.06));
    const tops = [-1, 1].map(() => rod(kit, INK.steel, 0.045));
    const runs = cells.map((_, i) => {
      const y = 2.65 - i * 0.55;
      return flow(
        kit,
        kit.path([
          [-0.65, y, 0.12],
          [-1.4, y, 0.12],
          [-1.9, y + 0.05, 0.12],
          [-2.1, y + 0.3, 0.12],
          [-2.1, 3.1, 0.12],
          [-1.9, 3.38, 0.12],
          [-0.4, 3.38, 0.12],
        ]),
        6,
      );
    });
    const tag = kit.label("", [2.75, 1.6, 0], { tone: INK.electron });
    return ({ dt, v }) => {
      const m = Math.round(v.m);
      const current = EMF / (v.R + INNER / m);
      cells.forEach((group, i) => {
        group.visible = i < m;
        const y = 2.65 - i * 0.55;
        ways[i]([-2.1, y, -0.02], [2.1, y, -0.02], i < m);
        runs[i](dt, (current / m) * 0.11, i < m);
      });
      buses.forEach((draw, i) => {
        const x = i ? 2.1 : -2.1;
        draw([x, 2.65 - (m - 1) * 0.55, 0], [x, 3.38, 0]);
        tops[i]([x, 3.38, 0], [i ? 0.18 : -0.18, 3.38, 0]);
      });
      bulb.set(clamp((current * current * v.R) / 4.2));
      tag(`Each cell gives ${num(current / m)} A`);
    };
  },
};

export default function CellGroups() {
  return <Stage lab={lab} />;
}
