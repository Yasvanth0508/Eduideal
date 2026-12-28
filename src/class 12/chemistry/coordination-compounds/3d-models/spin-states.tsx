"use client";

import React from "react";
import { ligand } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import { boxes, DOWN, spinArrow, UP } from "../../inorganic/3d-models/orbitals";
import { DIRS, LIG, M } from "../../inorganic/3d-models/complex";
import {
  columns,
  mixColor,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const LOW = "#2F6FE0";
const HIGH = "#C0222E";
/** Pairing energy on the same scale as the slider. */
const PAIRING = 50;
/** Electrons in t2g and e_g for a given count and field. */
const fill = (count: number, field: number): [number, number] => {
  if (field > PAIRING) return [Math.min(6, count), Math.max(0, count - 6)];
  const first = Math.min(3, count);
  const second = Math.min(2, Math.max(0, count - 3));
  const third = Math.min(3, Math.max(0, count - 5));
  return [first + third, second + Math.max(0, count - 8)];
};
const single = (n: number, room: number) => (n > room ? 2 * room - n : n);
/** Order only. NCERT does not give one value for each ligand. */
const SERIES: [string, string][] = [
  ["I⁻", "#6D3FC0"],
  ["Br⁻", "#A8471F"],
  ["Cl⁻", "#2E9E5B"],
  ["F⁻", "#5E9E12"],
  ["OH⁻", "#DB3A35"],
  ["H₂O", "#3FA7E8"],
  ["NH₃", "#2F6FE0"],
  ["en", "#4F5BD5"],
  ["CN⁻", "#0D9488"],
  ["CO", "#434B57"],
];

export const lab = processLab({
  title: "High Spin and Low Spin",
  badge: "10.3–10.6 · LIGAND FIELD STRENGTH",
  view: { position: [0.1, 3.2, 9.3], target: [0, 2.15, 0] },
  controls: [
    {
      id: "field",
      label: "Ligand field strength, Δo",
      min: 10,
      max: 90,
      step: 1,
      initial: 25,
      modes: ["spin"],
    },
    {
      id: "count",
      label: "Number of d electrons",
      min: 1,
      max: 10,
      step: 1,
      initial: 6,
      modes: ["spin"],
    },
  ],
  readouts: ({ field, count }, mode) => {
    if (mode !== "spin") return [];
    const [low, high] = fill(Math.round(count), field);
    const n = single(low, 3) + single(high, 2);
    return [
      ["Arrangement", `t₂g ${low}, eg ${high}`],
      ["Unpaired electrons", String(n)],
      [
        "CFSE without pairing energy",
        `${(-0.4 * low + 0.6 * high).toFixed(1).replace("-", "−")} Δo`,
      ],
      [
        "Δo and pairing energy P",
        field > PAIRING ? "Δo > P: low spin" : "Δo < P: high spin",
      ],
    ];
  },
  modes: [
    reaction({
      id: "spin",
      label: "Weak or strong field",
      final: 2,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Weak ligand: small gap",
          text: "With fluoride the gap Δo is small. Climbing to e_g costs less than pairing, so electrons spread out. This is high spin.",
          equation: "[CoF₆]³⁻: t₂g⁴ e_g²",
          set: { field: 25, count: 6 },
        },
        {
          f: 1,
          title: "Strong ligand: large gap",
          text: "With cyanide the gap is large. Pairing in t₂g costs less than climbing, so all six electrons stay below. This is low spin.",
          equation: "[Co(CN)₆]³⁻: t₂g⁶",
          set: { field: 80, count: 6 },
        },
        {
          f: 2,
          title: "Try other metals",
          text: "Move both sliders. Only d⁴, d⁵, d⁶ and d⁷ ions can be high spin or low spin.",
          set: { field: 80, count: 5 },
        },
      ],
      legend: [
        [HIGH, "e_g orbitals"],
        [LOW, "t₂g orbitals"],
        [UP, "Spin up"],
        [DOWN, "Spin down"],
      ],
      takeaway:
        "Weak field: high spin, more unpaired electrons. Strong field: low spin, more paired electrons.",
      extra(kit) {
        const body = kit.group([-2.1, 2.2, 0]);
        kit.ion(...(["Co", M.Co[1], 0.44, body] as const));
        const weak = DIRS.octa.map(() => kit.ion("F", LIG.F[1], 0.3, body));
        const strong = DIRS.octa.map(() =>
          ligand(kit, "CN", LIG.CN[1], 0.32, body),
        );
        const sticks = DIRS.octa.map(() => bond(kit, body));
        const size = 0.62;
        const low = kit.group();
        const high = kit.group();
        const at0 = boxes(kit, {
          at: [2, 0, 0],
          count: 3,
          size,
          color: LOW,
          parent: low,
        });
        const at1 = boxes(kit, {
          at: [2, 0, 0],
          count: 2,
          size,
          color: HIGH,
          parent: high,
        });
        kit.label("t₂g", [0.65, 0, 0.2], { parent: low, tone: LOW });
        kit.label("eg", [0.95, 0, 0.2], { parent: high, tone: HIGH });
        const gap = kit.box(
          [0.05, 1, 0.05],
          kit.material("#64748B"),
          [3.45, 2, 0],
        );
        kit.label("Δo", [3.75, 2.1, 0.2]);
        const electrons = Array.from({ length: 10 }, () => ({
          up: spinArrow(kit, true, undefined, 1),
          down: spinArrow(kit, false, undefined, 1),
          place: null as null | [number, number],
        }));
        return ({ t, dt, v }) => {
          const field = v.field;
          const lowY = 2.1 - 0.4 * (field / 90) * 2.9;
          const highY = 2.1 + 0.6 * (field / 90) * 2.9;
          low.position.y = lowY;
          high.position.y = highY;
          gap.scale.y = Math.max(0.05, highY - lowY);
          gap.position.y = (highY + lowY) / 2;
          const count = Math.round(v.count);
          const [n0] = fill(count, field);
          electrons.forEach((electron, i) => {
            const shown = i < count;
            const inLow = i < n0;
            const k = inLow ? i : i - n0;
            const room = inLow ? 3 : 2;
            const up = k < room;
            const [x, y] = (inLow ? at0 : at1)(k % room, up);
            const goal: [number, number] = [x, y + (inLow ? lowY : highY)];
            if (!electron.place) electron.place = goal;
            const follow = 1 - Math.exp(-Math.max(dt, 0.016) * 6);
            electron.place[0] += (goal[0] - electron.place[0]) * follow;
            electron.place[1] += (goal[1] - electron.place[1]) * follow;
            for (const arrow of [electron.up, electron.down])
              arrow.position.set(electron.place[0], electron.place[1], 0.2);
            electron.up.visible = shown && up;
            electron.down.visible = shown && !up;
          });
          const isStrong = field > PAIRING;
          body.rotation.set(0.42, 0.5 + Math.sin(t * 0.45) * 0.25, 0);
          DIRS.octa.forEach(([x, y, z], i) => {
            const far = 1.55 - (field / 90) * 0.35;
            weak[i].visible = !isStrong;
            strong[i].visible = isStrong;
            weak[i].position.set(x * far, y * far, z * far);
            strong[i].position.set(x * far, y * far, z * far);
            sticks[i].set([0, 0, 0], weak[i].position);
          });
        };
      },
    }),
    reaction({
      id: "series",
      label: "Spectrochemical series",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.7, 9.9], target: [0, 1.9, 0] },
      steps: [
        {
          f: 0,
          title: "Ligands in order of strength",
          text: "Each step is a ligand that splits the d orbitals more than the one before it. The heights show order only.",
        },
        {
          f: 1,
          title: "Read it by donor atom",
          text: "Halides are weakest. Then come oxygen donors, nitrogen donors and carbon donors.",
          equation: "Halogen < O < N < C",
        },
      ],
      legend: [
        ["#2E9E5B", "Weak field ligands"],
        ["#2F6FE0", "Middle"],
        ["#434B57", "Strong field ligands"],
      ],
      takeaway:
        "Weak ligands on the left tend to give high spin complexes. CN⁻ and CO give low spin complexes.",
      extra(kit) {
        const show = columns(
          kit,
          SERIES.map(([name, color], i) => ({
            name,
            value: "",
            share: 0.14 + i * 0.092,
            color,
          })),
          { gap: 0.79, height: 3, radius: 0.29 },
        );
        const steps = [
          ["Halogen", 1.5],
          ["O", 4.5],
          ["N", 6.5],
          ["C", 8.5],
        ] as const;
        steps.forEach(([word, i]) =>
          kit.label(
            word,
            [(i - 4.5) * 0.79, 0.95 + (0.14 + i * 0.092) * 3, 0.3],
            {
              steps: [1],
              tone: mixColor("#5E9E12", "#434B57", i / 9).getStyle(),
            },
          ),
        );
        return ({ t }) => show(smooth(t, 0, 1.3));
      },
    }),
  ],
});

export default function SpinStates() {
  return <Stage lab={lab} about={ABOUT["spin-states"]} />;
}
