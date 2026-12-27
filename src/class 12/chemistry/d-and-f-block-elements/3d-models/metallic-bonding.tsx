"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import { grow } from "../../biomolecules/3d-models/mol";
import { SERIES, unpaired } from "../../inorganic/3d-models/orbitals";
import {
  columns,
  DOT,
  HEAT,
  hotplate,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
/** Melting points in kelvin, Ti to Zn. */
const MELT = [1940, 2180, 2180, 1520, 1810, 1770, 1730, 1360, 690];
const METALS = SERIES.slice(1);
const SEA = "#FACC15";

export const lab = processLab({
  title: "Metallic Bonding and Melting Point",
  badge: "2.1–2.4 · UNPAIRED d ELECTRONS",
  view: { position: [1.5, 3.9, 8.6], target: [0, 1.75, 0] },
  controls: [
    {
      id: "single",
      label: "Unpaired d electrons per atom",
      min: 0,
      max: 5,
      step: 1,
      initial: 5,
      modes: ["sea"],
    },
  ],
  readouts: ({ single }, mode) =>
    mode === "sea"
      ? [
          [
            "Metallic bond",
            single < 1 ? "Weak" : single < 3.5 ? "Medium" : "Very strong",
          ],
          [
            "Example",
            single < 0.5
              ? "Zn: soft"
              : single > 4.5
                ? "Cr: hardest"
                : "Ti, V, Fe",
          ],
        ]
      : [],
  modes: [
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "sea",
      label: "Electron sea",
      steps: [
        {
          f: 0,
          title: "Electrons hold the metal together",
          text: "Metal ions sit in a regular pattern. Loose 4s electrons, in yellow, move between them like a sea and pull the ions together.",
          set: { single: 0 },
        },
        {
          f: 1,
          title: "Unpaired d electrons join in",
          text: "Pink d electrons add extra bonds between neighbours. The more there are, the more tightly the atoms are held.",
          set: { single: 5 },
        },
      ],
      legend: [
        ["#5F9A8C", "Metal ion"],
        [SEA, "4s electrons"],
        [DOT, "Unpaired d electrons"],
      ],
      takeaway:
        "Cr, Mo and W have the most unpaired electrons, so they are the hardest. Zn, Cd and Hg have none, so they are soft.",
      extra(kit) {
        const ions: { place: V3; ball: ReturnType<typeof kit.ion> }[] = [];
        for (let x = 0; x < 5; x++)
          for (let y = 0; y < 3; y++)
            for (let z = 0; z < 2; z++) {
              const place: V3 = [
                (x - 2) * 1.15,
                0.62 + y * 1.1,
                (z - 0.5) * 1.15,
              ];
              ions.push({ place, ball: kit.ion("+", "#5F9A8C", 0.42) });
            }
        const free = Array.from({ length: 16 }, () => kit.ion("", SEA, 0.12));
        const links: [V3, V3][] = [];
        ions.forEach(({ place: a }, i) =>
          ions.slice(i + 1).forEach(({ place: b }) => {
            const far = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
            if (far < 1.2) links.push([a, b]);
          }),
        );
        const front = links.filter(([a, b]) => a[2] + b[2] > 0);
        const bridges = front.map(() => kit.ion("", DOT, 0.1));
        return ({ t, v }) => {
          const loose = 0.09 - v.single * 0.015;
          ions.forEach(({ place, ball }, i) =>
            ball.position.set(
              place[0] + Math.sin(t * 5 + i * 2.1) * loose,
              place[1] + Math.sin(t * 4.4 + i * 1.3) * loose,
              place[2],
            ),
          );
          free.forEach((ball, i) =>
            ball.position.set(
              Math.sin(t * 0.35 + noise(i) * 9) * 2.75,
              1.72 + Math.sin(t * 0.5 + noise(i, 2) * 9) * 1.5,
              Math.sin(t * 0.42 + noise(i, 3) * 9) * 1.1,
            ),
          );
          bridges.forEach((ball, i) => {
            const [a, b] = front[i];
            const sway = 0.5 + 0.14 * Math.sin(t * 6 + i * 1.7);
            ball.position.set(
              a[0] + (b[0] - a[0]) * sway,
              a[1] + (b[1] - a[1]) * sway,
              a[2] + (b[2] - a[2]) * sway + 0.12,
            );
            grow(ball, i % 5 < Math.round(v.single) ? 1 : 0);
          });
        };
      },
    }),
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "melting",
      label: "Melting points",
      view: { position: [0.1, 3.9, 10.4], target: [0, 2, 0] },
      steps: [
        {
          f: 0,
          title: "Melting point of each metal",
          text: "The orange bars show melting points of the 3d metals. Pink balls count the unpaired d electrons.",
        },
        {
          f: 1,
          title: "Rising to the middle, then falling",
          text: "More unpaired electrons give stronger bonds, so the melting point rises up to chromium. After the middle, electrons pair up and it falls.",
        },
        {
          f: 2,
          title: "Why manganese dips",
          text: "Mn has a stable half-filled 3d⁵ with a full 4s². Its electrons are held close to the nucleus and share less, so the bonding is weaker.",
          equation: "Mn: 3d⁵ 4s²",
        },
      ],
      legend: [
        [HEAT, "Melting point"],
        [DOT, "Unpaired d electron"],
      ],
      takeaway:
        "Zinc has no unpaired d electrons, so it has the lowest melting point in the series.",
      extra(kit) {
        const share = (kelvin: number) => kelvin / 2400;
        const show = columns(
          kit,
          METALS.map(({ x }, i) => ({
            name: x,
            value: `${MELT[i]} K`,
            share: share(MELT[i]),
            color: x === "Mn" ? "#C0222E" : HEAT,
          })),
          { gap: 0.86, height: 2.6, radius: 0.25 },
        );
        const stacks = METALS.map(({ d }, i) =>
          Array.from({ length: unpaired(d) }, (_, k) => {
            const ball = kit.ion("", DOT, 0.115);
            ball.position.set((i - 4) * 0.86, 3.06 + k * 0.25, 0);
            return ball;
          }),
        );
        return ({ t }, u) => {
          show(smooth(t, 0, 1.4));
          stacks.forEach((stack, i) =>
            stack.forEach((ball) => {
              ball.scale.setScalar(
                u > 1.5 && i === 3 ? 1.15 + 0.15 * Math.sin(t * 4) : 1,
              );
            }),
          );
        };
      },
    }),
    reaction({
      ...none,
      final: 2,
      id: "atomise",
      label: "Pull the atoms apart",
      view: { position: [0.1, 3.7, 10.2], target: [0, 1.8, 0] },
      steps: [
        {
          f: 0,
          title: "Two metals on a hot plate",
          text: "Zinc has no unpaired d electrons. Vanadium has three. We heat both until single atoms fly off.",
        },
        {
          f: 1,
          title: "Zinc lets go early",
          text: "A little heat is enough to free zinc atoms. Vanadium atoms are still held.",
          equation: "Zn(s) → Zn(g), 130 kJ mol⁻¹",
        },
        {
          f: 2,
          title: "Vanadium needs four times more",
          text: "Only at a much higher energy do vanadium atoms leave the solid.",
          equation: "V(s) → V(g), 515 kJ mol⁻¹",
        },
      ],
      legend: [
        ["#71839B", "Zinc atom"],
        ["#6F8FA8", "Vanadium atom"],
        [HEAT, "Energy supplied"],
      ],
      takeaway:
        "Atomisation enthalpy measures the strength of metallic bonding. Stronger bonding means a harder metal that melts later.",
      extra(kit) {
        const heat = hotplate(kit, 0, 3.1);
        const metals = [
          { x: -1.9, name: "Zn", color: "#71839B", from: 0.35 },
          { x: 1.9, name: "V", color: "#4C79A6", from: 1.35 },
        ].map(({ x, name, color, from }) => {
          const list: {
            ball: ReturnType<typeof kit.ion>;
            place: V3;
            row: number;
          }[] = [];
          for (let row = 0; row < 3; row++)
            for (let k = 0; k < 4; k++)
              for (let z = 0; z < 2; z++) {
                const place: V3 = [
                  x + (k - 1.5) * 0.56,
                  0.52 + row * 0.54,
                  (z - 0.5) * 0.56,
                ];
                list.push({
                  ball: kit.ion(z ? name : "", color, 0.28),
                  place,
                  row,
                });
              }
          return { list, from };
        });
        const meter = gauge(kit, [0, 0.3, 0.3], 2.9, HEAT, 0.2);
        kit.label("Energy", [0, 3.5, 0.3], { tone: HEAT });
        return ({ t }, u) => {
          heat(Math.min(1, 0.2 + u * 0.4));
          const energy = u < 1 ? u * 130 : 130 + (u - 1) * 385;
          meter(energy / 560);
          metals.forEach(({ list, from }) =>
            list.forEach(({ ball, place, row }, i) => {
              const shake = 0.012 + 0.03 * Math.min(1, u / (from + 0.6));
              const [x, y, z] = place;
              const flies = row === 2;
              const gone = flies
                ? smooth(u, from + (i % 8) * 0.03, from + 0.6)
                : 0;
              ball.position.set(
                x +
                  Math.sin(t * 9 + i * 2) * shake +
                  gone * (noise(i, 3) - 0.5) * 1.3,
                y +
                  Math.sin(t * 8 + i * 3) * shake +
                  gone *
                    (0.9 + noise(i, 5) * 1.4 + 0.12 * Math.sin(t * 1.5 + i)),
                z + gone * (noise(i, 7) - 0.5) * 0.8,
              );
            }),
          );
        };
      },
    }),
  ],
});

export default function MetallicBonding() {
  return <Stage lab={lab} about={ABOUT["metallic-bonding"]} />;
}
