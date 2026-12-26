"use client";

import React from "react";
import {
  ATOM,
  jumpLine,
  lightColor,
  shine,
  spark,
  tail,
} from "../../shared/atom";
import {
  clamp,
  INK,
  smooth,
  Stage,
  wrap,
  type Lab,
  type Mode,
} from "../../shared/lab";

/** Heights of the levels. The upper ones are spread out to be readable. */
const LEVELS = [0, 0.35, 1.75, 2.5, 3, 3.35, 3.62, 3.84];
const TOP = 4.12;
interface Series {
  id: string;
  name: string;
  to: number;
  tone: string;
  light: string;
  first: string;
  limit: string;
}
const SERIES: Series[] = [
  {
    id: "lyman",
    name: "Lyman",
    to: 1,
    tone: ATOM.uv,
    light: "ultraviolet",
    first: "1216 Å",
    limit: "912 Å",
  },
  {
    id: "balmer",
    name: "Balmer",
    to: 2,
    tone: "#7BE84A",
    light: "visible",
    first: "6563 Å",
    limit: "3646 Å",
  },
  {
    id: "paschen",
    name: "Paschen",
    to: 3,
    tone: "#FF9A3D",
    light: "infrared",
    first: "18751 Å",
    limit: "8204 Å",
  },
  {
    id: "brackett",
    name: "Brackett",
    to: 4,
    tone: "#FF6F61",
    light: "infrared",
    first: "40512 Å",
    limit: "14584 Å",
  },
  {
    id: "pfund",
    name: "Pfund",
    to: 5,
    tone: "#E2577E",
    light: "infrared",
    first: "74578 Å",
    limit: "22788 Å",
  },
];
const arrowsOf = (to: number) =>
  Array.from({ length: 7 - to }, (_, i) => to + 1 + i);

const lab: Lab = {
  title: "The Tower of Series",
  badge: "Lyman to Pfund",
  night: "space",
  view: { position: [0.9, 3.4, 9.6], target: [0, 2.2, 0] },
  readouts: (_, mode) => {
    const one = SERIES.find(({ id }) => id === mode);
    return one
      ? [
          ["Final level n₁", String(one.to)],
          ["Initial level n₂", `${one.to + 1}, ${one.to + 2}, ${one.to + 3} …`],
          ["First line", one.first],
          ["Series limit", one.limit],
          ["Region", one.light],
        ]
      : SERIES.map(({ name, to, light }): [string, string] => [
          `${name}, n₁ = ${to}`,
          light,
        ]);
  },
  modes: [
    {
      id: "all",
      label: "All series",
      steps: [
        {
          title: "Look where the arrows end",
          text: "All arrows that end at the same level form one series. The upper levels are drawn a little further apart than in nature.",
        },
        {
          title: "Long arrow, strong light",
          text: "The Lyman arrows are the longest: ultraviolet. The Balmer arrows are shorter: visible light. All others are infrared.",
        },
      ],
      legend: SERIES.map(({ tone, name }): [string, string] => [tone, name]),
      takeaway:
        "Final level 1: Lyman, 2: Balmer, 3: Paschen, 4: Brackett, 5: Pfund.",
    },
    ...SERIES.map(({ id, name, to, light, first, limit, tone }): Mode => ({
      id,
      label: name,
      steps: [
        {
          title: `All jumps end at n = ${to}`,
          text: `Electrons fall from n = ${to + 1}, ${to + 2}, ${to + 3} and higher down to n = ${to}. The light is ${light}.`,
          equation: `1/λ = R(1/${to}² − 1/n²)`,
        },
        {
          title: "The lines crowd together",
          text: `The first line lies at ${first}. With larger n the lines come closer and closer and end at the series limit, ${limit}.`,
        },
      ],
      legend: [
        [tone, `${name} series`],
        [ATOM.electron, "Electron"],
        [INK.steel, "Energy levels"],
      ],
      takeaway: `${name} series: jumps to n = ${to}, ${light} light.`,
    })),
  ],
  build(kit, mode) {
    const single = SERIES.find(({ id }) => id === mode);
    const left = -3.7;
    const right = single ? 0.9 : 3.5;
    const wide = right - left;
    for (let n = 1; n <= 7; n++) {
      const slab = kit.box(
        [wide, 0.045, 0.9],
        kit.material(single?.to === n ? "#3EE787" : "#8DB4EE", {
          roughness: 0.3,
        }),
        [(left + right) / 2, LEVELS[n], 0],
      );
      slab.userData.lift = -0.6;
      if (n < 6) kit.label(`n = ${n}`, [left - 0.3, LEVELS[n] + 0.02, 0.4]);
    }
    kit.label("n = 7", [left - 0.3, LEVELS[7] - 0.02, 0.4]);
    kit.box([wide, 0.03, 0.9], shine("#FFD75E"), [(left + right) / 2, TOP, 0]);
    kit.label("n = ∞, free electron", [left + 1.1, TOP + 0.25, 0.4], {
      tone: "#FFD75E",
    });

    const list = single ? [single] : SERIES;
    const falls: {
      x: number;
      from: number;
      to: number;
      item: ReturnType<typeof spark>;
      wake: ReturnType<typeof tail>;
      flash: ReturnType<typeof kit.halo>;
      start: number;
    }[] = [];
    let x = left + (single ? 0.75 : 0.5);
    list.forEach((series, s) => {
      const begin = x;
      const step = single ? 0.62 : 0.225;
      for (const from of arrowsOf(series.to)) {
        const nm = jumpLine(from, series.to);
        const color = series.to === 2 ? lightColor(nm) : series.tone;
        const a = LEVELS[from];
        const b = LEVELS[series.to] + 0.03;
        const thick = single ? 0.028 : 0.018;
        const shaft = kit.cylinder(thick, a - b - 0.14, shine(color), [
          x,
          (a + b + 0.14) / 2,
          0.46,
        ]);
        shaft.userData.lift = 0.3;
        const tip = kit.cylinder(
          0.001,
          0.17,
          shine(color),
          [x, b + 0.08, 0.46],
          undefined,
          thick * 3.4,
        );
        tip.userData.lift = 0.32;
        const flash = kit.halo(color, 0.8, [x, b, 0.5]);
        flash.userData.lift = 0.6;
        falls.push({
          x,
          from,
          to: series.to,
          item: spark(kit, single ? 0.09 : 0.06),
          wake: tail(kit, ATOM.electron, 5, single ? 0.28 : 0.18),
          flash,
          start: falls.length * 0.37 + s * 0.11,
        });
        x += step;
      }
      if (!single) {
        kit.label(
          series.name,
          [(begin + x - step) / 2, LEVELS[series.to] - 0.24, 0.6],
          { tone: series.tone },
        );
        x += 0.24;
      }
    });

    // Spectrum of the chosen series, long wavelengths at the right.
    let glow: ((t: number) => void) | null = null;
    if (single) {
      const W = 2.35;
      const X = 2.75;
      const Y = 2.1;
      const limit = 91.16 * single.to ** 2;
      const first = jumpLine(single.to + 1, single.to);
      const place = (nm: number) =>
        X + ((nm - limit) / (first - limit) - 0.5) * (W - 0.4);
      kit.box([W, 1.5, 0.06], shine("#05080F"), [X, Y, -0.04]);
      const halos: ReturnType<typeof kit.halo>[] = [];
      for (let n = single.to + 1; n <= single.to + 14; n++) {
        const nm = jumpLine(n, single.to);
        const color =
          single.to === 2 ? lightColor(Math.max(nm, 381)) : single.tone;
        const line = kit.box(
          [n < single.to + 5 ? 0.04 : 0.02, 1.36, 0.02],
          shine(color),
          [place(nm), Y, 0.02],
        );
        line.userData.lift = 0.3;
        if (n <= single.to + 4) {
          const halo = kit.halo(color, 1, [place(nm), Y, 0.04]);
          halo.scale.set(0.32, 1.9, 1);
          halos.push(halo);
        }
      }
      const edge = kit.box([0.02, 1.36, 0.02], shine("#FFD75E"), [
        place(limit),
        Y,
        0.03,
      ]);
      edge.userData.lift = 0.35;
      kit.label(`${single.name} series`, [X, Y + 1.05, 0], {
        tone: single.tone,
      });
      kit.label(single.to === 2 ? "Hα" : `${single.to + 1} → ${single.to}`, [
        place(first),
        Y - 0.95,
        0,
      ]);
      kit.label(single.to === 2 ? "Hβ" : `${single.to + 2} → ${single.to}`, [
        place(jumpLine(single.to + 2, single.to)),
        Y - 0.95,
        0,
      ]);
      kit.label("Limit", [place(limit), Y - 0.95, 0], { tone: "#FFD75E" });
      kit.label(`λ from ${single.limit} to ${single.first}`, [X, Y - 1.35, 0]);
      glow = (t) =>
        halos.forEach((halo, i) => {
          halo.material.opacity = 0.35 + 0.15 * Math.sin(t * 2.4 + i * 1.3);
        });
    }
    return ({ t }) => {
      glow?.(t);
      for (const { x: at, from, to, item, wake, flash, start } of falls) {
        const cycle = single ? 3.6 : 5.4;
        const c = wrap((t + start * 1.9) / cycle) * cycle;
        const high = LEVELS[from] + 0.1;
        const low = LEVELS[to] + 0.1;
        const y = (time: number) => high + (low - high) * smooth(time, 1, 1.75);
        item.position.set(at, y(c), 0.5);
        item.visible = c > 0.1 && c < 2.9;
        wake((back) => [at, y(c - back * 0.16), 0.5], c > 1 && c < 1.9);
        const pop = clamp(1 - Math.abs(c - 1.95) / 0.4);
        flash.visible = pop > 0.02;
        flash.material.opacity = pop;
        flash.scale.setScalar(
          (single ? 0.5 : 0.3) + pop * (single ? 0.9 : 0.5),
        );
      }
    };
  },
};

export default function SeriesTower() {
  return <Stage lab={lab} />;
}
