"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import {
  between,
  blob,
  boxes,
  shade,
  signed,
  spins,
} from "../../inorganic/3d-models/orbitals";
import { processLab, reaction, stand } from "../../organic/3d-models/shapes";

const LOW = "#2F6FE0";
const HIGH = "#C0222E";
const GOOD = "#16A34A";
/** E° of M3+/M2+ in volts. */
const VOLTS: [string, number][] = [
  ["V", -0.26],
  ["Cr", -0.41],
  ["Mn", 1.57],
  ["Fe", 0.77],
  ["Co", 1.97],
];

interface Pair {
  id: string;
  symbol: string;
  /** d electrons in t2g and in e_g for the start and the end. */
  start: { d: [number, number]; charge: string; color: string };
  end: { d: [number, number]; charge: string; color: string };
  /** True when the change adds an electron. */
  gains: boolean;
  texts: [string, string, string][];
  takeaway: string;
}
/** An ion gains or loses one d electron. The d level is split by water ligands. */
const pair = ({ id, symbol, start, end, gains, texts, takeaway }: Pair) =>
  reaction({
    id,
    label: texts[0][0],
    final: 1,
    atoms: {},
    links: [],
    steps: texts
      .slice(1)
      .map(([title, text, equation], f) => ({ f, title, text, equation })),
    legend: [
      [start.color, `${symbol}${start.charge}`],
      [end.color, `${symbol}${end.charge}`],
      [LOW, "Lower d orbitals, t₂g"],
      [HIGH, "Upper d orbitals, e_g"],
    ],
    takeaway,
    extra(kit) {
      stand(kit, -2, "Ion in water", undefined, 1.45);
      const ball = blob(kit, symbol, start.color, 0.75, [-2, 1.95, 0]);
      const around = Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2 + 0.3;
        const water = kit.ion("", "#5CB3EA", 0.2, ball.group);
        water.position.set(
          Math.cos(angle) * 1.12,
          Math.sin(angle) * 1.12,
          i % 2 ? 0.35 : -0.35,
        );
        return water;
      });
      const low = boxes(kit, {
        at: [1.75, 1.55, 0],
        count: 3,
        size: 0.68,
        color: LOW,
      });
      const high = boxes(kit, {
        at: [1.75, 3.35, 0],
        count: 2,
        size: 0.68,
        color: HIGH,
      });
      kit.label("t₂g", [0.25, 1.55, 0.2], { tone: LOW });
      kit.label("eg", [0.55, 3.35, 0.2], { tone: HIGH });
      const list = ([t2g, eg]: [number, number]): V3[] => [
        ...Array.from({ length: t2g }, (_, i) => low(i % 3, i < 3)),
        ...Array.from({ length: eg }, (_, i) => high(i % 2, i < 2)),
      ];
      const ups = ([t2g, eg]: [number, number]) => [
        ...Array.from({ length: t2g }, (_, i) => i < 3),
        ...Array.from({ length: eg }, (_, i) => i < 2),
      ];
      const more = gains ? end.d : start.d;
      const less = gains ? start.d : end.d;
      const places = list(more);
      const rest = list(less).map((place) => place.join());
      const outside: V3 = [3.5, 2.55, 0.5];
      const run = spins(
        kit,
        places.map((place, i) => {
          const stays = rest.includes(place.join());
          return {
            up: ups(more)[i],
            at: stays ? [place] : gains ? [outside, place] : [place, outside],
          };
        }),
        1.1,
      );
      kit.label(`${symbol}${start.charge}`, [-2, 3.55, 0.3], {
        steps: [0],
        tone: start.color,
      });
      kit.label(`${symbol}${end.charge}`, [-2, 3.55, 0.3], {
        steps: [1],
        tone: GOOD,
      });
      return ({ t }, u) => {
        run(u);
        ball.set(
          between([gains ? 0.68 : 0.76, gains ? 0.76 : 0.68], u),
          shade([start.color, end.color], u),
        );
        ball.group.rotation.y = Math.sin(t * 0.6) * 0.35;
        around.forEach((water, i) =>
          water.scale.setScalar(1 + 0.05 * Math.sin(t * 2 + i)),
        );
      };
    },
  });

export const lab = processLab({
  title: "Which Ion Is More Stable?",
  badge: "5.5 · E° OF M³⁺/M²⁺",
  view: { position: [0.1, 3.3, 9.2], target: [0, 2.1, 0] },
  modes: [
    pair({
      id: "chromium",
      symbol: "Cr",
      start: { d: [3, 1], charge: "²⁺", color: "#3F7FD0" },
      end: { d: [3, 0], charge: "³⁺", color: "#7A5FB5" },
      gains: false,
      texts: [
        ["Chromium", "", ""],
        [
          "Cr²⁺ is 3d⁴",
          "Three electrons sit in the lower orbitals and one sits alone in an upper orbital.",
          "t₂g³ e_g¹",
        ],
        [
          "Cr²⁺ gives it away",
          "Losing the upper electron leaves the three lower orbitals exactly half filled. That is very stable, so Cr²⁺ is a strong reducing agent.",
          "Cr²⁺ → Cr³⁺ + e⁻, E° (Cr³⁺/Cr²⁺) = −0.41 V",
        ],
      ],
      takeaway:
        "Cr³⁺ with a half-filled t₂g³ level is the stable ion of chromium in water.",
    }),
    pair({
      id: "manganese",
      symbol: "Mn",
      start: { d: [3, 1], charge: "³⁺", color: "#9A4B6E" },
      end: { d: [3, 2], charge: "²⁺", color: "#E79AB2" },
      gains: true,
      texts: [
        ["Manganese", "", ""],
        [
          "Mn³⁺ is also 3d⁴",
          "One upper orbital is empty. One more electron would give one electron in every box.",
          "t₂g³ e_g¹",
        ],
        [
          "Mn³⁺ takes an electron",
          "Now all five d orbitals hold one electron each. This half-filled 3d⁵ is very stable, so Mn³⁺ is a strong oxidising agent.",
          "Mn³⁺ + e⁻ → Mn²⁺, E° = +1.57 V",
        ],
      ],
      takeaway:
        "Cr²⁺ and Mn³⁺ are both d⁴, but one is a reducing agent and the other an oxidising agent.",
    }),
    pair({
      id: "iron",
      symbol: "Fe",
      start: { d: [4, 2], charge: "²⁺", color: "#7FB69A" },
      end: { d: [3, 2], charge: "³⁺", color: "#C98A2B" },
      gains: false,
      texts: [
        ["Iron", "", ""],
        [
          "Fe²⁺ is 3d⁶",
          "One lower orbital holds a pair. The two electrons in it repel each other.",
          "t₂g⁴ e_g²",
        ],
        [
          "Oxidation gives half-filled 3d⁵",
          "Losing the paired electron leaves one electron in every box. Air slowly turns pale green Fe²⁺ solution into yellow-brown Fe³⁺.",
          "Fe²⁺ → Fe³⁺ + e⁻, E° (Fe³⁺/Fe²⁺) = +0.77 V",
        ],
      ],
      takeaway:
        "E° is positive but not very high, so both Fe²⁺ and Fe³⁺ are common.",
    }),
    reaction({
      id: "values",
      label: "Compare E° values",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Above or below zero",
          text: "Each bar is E° for M³⁺ + e⁻ → M²⁺. A tall positive bar means M³⁺ is easily reduced to M²⁺.",
        },
        {
          f: 1,
          title: "Reading the bars",
          text: "V and Cr prefer +3, so the bars hang below zero. Mn³⁺ and Co³⁺ are strong oxidising agents. Zn³⁺ is never seen, because Zn²⁺ is a full 3d¹⁰.",
        },
      ],
      legend: [
        ["#2F6FE0", "M³⁺ is preferred"],
        ["#C0222E", "M²⁺ is preferred"],
      ],
      takeaway:
        "The more positive the value, the stronger M³⁺ is as an oxidising agent.",
      extra(kit) {
        const show = signed(
          kit,
          VOLTS.map(([name, volt]) => ({
            name: `${name}³⁺/${name}²⁺`,
            size: volt,
            value: `${volt > 0 ? "+" : "−"}${Math.abs(volt).toFixed(2)} V`,
            color: volt > 0 ? "#C0222E" : "#2F6FE0",
          })),
          { gap: 1.4, zero: 1.25, scale: 1.25, width: 0.62 },
        );
        return ({ t }) => show(smooth(t, 0, 1.4));
      },
    }),
  ],
});

export default function IonStability() {
  return <Stage lab={lab} about={ABOUT["ion-stability"]} />;
}
