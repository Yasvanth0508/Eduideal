"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { board } from "../../chemical-kinetics/3d-models/parts";
import {
  blob,
  boxes,
  hund,
  PROTON,
  spins,
} from "../../inorganic/3d-models/orbitals";
import type { Spin } from "../../inorganic/3d-models/orbitals";
import { processLab, reaction } from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const F = "#7C3AED";
const GOOD = "#16A34A";
const NEUTRON = "#7C8DA3";
const COMMON = "#C0222E";
const RARE = "#A78BE8";
const LANTHANOIDS: [string, number[]][] = [
  ["La", [3]],
  ["Ce", [3, 4]],
  ["Pr", [3, 4]],
  ["Nd", [2, 3, 4]],
  ["Pm", [3]],
  ["Sm", [2, 3]],
  ["Eu", [2, 3]],
  ["Gd", [3]],
];
const ACTINOIDS: [string, number[]][] = [
  ["Ac", [3]],
  ["Th", [4]],
  ["Pa", [3, 4, 5]],
  ["U", [3, 4, 5, 6]],
  ["Np", [3, 4, 5, 6, 7]],
  ["Pu", [3, 4, 5, 6, 7]],
  ["Am", [3, 4, 5, 6]],
  ["Cm", [3, 4]],
];

export const lab = processLab({
  title: "Lanthanoids and Actinoids in Action",
  badge: "10.1–10.3 · OXIDATION STATES, RADIOACTIVITY",
  view: { position: [0.1, 3.4, 9.6], target: [0, 2.1, 0] },
  modes: [
    reaction({
      ...none,
      final: 1,
      id: "states",
      label: "Why +3 is the favourite",
      steps: [
        {
          f: 0,
          title: "Ce⁴⁺ and Eu²⁺ look stable",
          text: "Ce⁴⁺ has an empty 4f level. Eu²⁺ has a half-filled 4f⁷ level. That is why these unusual states exist at all.",
          equation: "Ce⁴⁺: 4f⁰, Eu²⁺: 4f⁷",
        },
        {
          f: 1,
          title: "Both go back to +3",
          text: "Ce⁴⁺ takes an electron, so it is an oxidising agent. Eu²⁺ gives one away, so it is a reducing agent.",
          equation: "Ce⁴⁺ + e⁻ → Ce³⁺ and Eu²⁺ → Eu³⁺ + e⁻",
        },
      ],
      legend: [
        [F, "Seven 4f orbitals"],
        ["#E8641B", "Cerium"],
        ["#4F8FC0", "Europium"],
      ],
      takeaway:
        "+3 is the most stable state of every lanthanoid. +2 and +4 appear when 4f is empty, half filled or full.",
      extra(kit) {
        const runs = [
          {
            name: "Ce",
            x: -2,
            color: "#E8641B",
            from: "Ce⁴⁺",
            to: "Ce³⁺",
            count: 1,
            gains: true,
            big: [0.62, 0.72],
          },
          {
            name: "Eu",
            x: 2,
            color: "#4F8FC0",
            from: "Eu²⁺",
            to: "Eu³⁺",
            count: 7,
            gains: false,
            big: [0.86, 0.72],
          },
        ].map(({ name, x, color, from, to, count, gains, big }) => {
          const spot = boxes(kit, {
            at: [x, 3.7, 0],
            count: 7,
            size: 0.45,
            color: F,
          });
          const ball = blob(kit, name, color, big[0], [x, 1.75, 0]);
          kit.label(from, [x, 0.35, 0.8], { steps: [0], tone: color });
          kit.label(to, [x, 0.35, 0.8], { steps: [1], tone: GOOD });
          const away: V3 = [x + 1.35, 2.5, 0.4];
          const list: Spin[] = hund(count, 7).map(([i, up], n) => {
            const place = spot(i, up);
            const moves = n === count - 1;
            return {
              up,
              at: !moves ? [place] : gains ? [away, place] : [place, away],
            };
          });
          return { run: spins(kit, list, 0.78), ball, big };
        });
        return (_, u) =>
          runs.forEach(({ run, ball, big }) => {
            run(u);
            ball.set(big[0] + (big[1] - big[0]) * smooth(u));
          });
      },
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "compare",
      label: "Compare the two series",
      steps: [
        {
          f: 0,
          title: "Lanthanoids stay close to +3",
          text: "The 4f electrons lie deep inside the atom and rarely take part. Only +2 and +4 are seen besides +3.",
        },
        {
          f: 1,
          title: "Actinoids climb up to +7",
          text: "The 5f, 6d and 7s levels are very close in energy, so many more electrons can be used. Neptunium and plutonium reach +7.",
        },
      ],
      legend: [
        [COMMON, "+3, common to both"],
        [RARE, "Other states"],
      ],
      takeaway:
        "Actinoids show a greater range of oxidation states because the 5f, 6d and 7s levels are close in energy.",
      extra(kit) {
        const all = (
          [
            [LANTHANOIDS, -4.05, "Lanthanoids"],
            [ACTINOIDS, 0.35, "Actinoids"],
          ] as const
        ).map(([list, x, name], side) => {
          const panel = board(kit, [x + 0.15, 0.75, -0.4], 3.6, 3.2, [
            name,
            "State",
          ]);
          [2, 3, 4, 5, 6, 7].forEach((n) =>
            kit.text(
              `+${n}`,
              0.44,
              "#64748B",
              [-0.14, n * 0.44 - 0.2, 0.12],
              panel,
            ),
          );
          return list.flatMap(([symbol, states], i) => {
            const px = 0.32 + i * 0.44;
            kit.text(symbol, 0.52, "#334155", [px, 0.26, 0.12], panel);
            return states.map((n) => ({
              side,
              ...blob(
                kit,
                "",
                n === 3 ? COMMON : RARE,
                0.155,
                [px, n * 0.44 - 0.2, 0.15],
                panel,
              ),
            }));
          });
        });
        return ({ t }, u) =>
          all
            .flat()
            .forEach(({ set, side }, i) =>
              set(
                0.155 *
                  (side === Math.round(u)
                    ? 1.1 + 0.06 * Math.sin(t * 3.5 + i)
                    : 1),
              ),
            );
      },
    }),
    reaction({
      ...none,
      final: 2,
      id: "decay",
      label: "A nucleus breaks down",
      steps: [
        {
          f: 0,
          title: "A uranium nucleus",
          text: "It holds 92 protons and 146 neutrons. So many protons repel each other that the nucleus is not fully stable.",
          equation: "Uranium-238",
        },
        {
          f: 1,
          title: "An alpha particle is thrown out",
          text: "Two protons and two neutrons leave together at high speed.",
          equation: "Alpha particle = 2 protons + 2 neutrons",
        },
        {
          f: 2,
          title: "A new element is left",
          text: "With 90 protons the atom is now thorium. All actinoids are radioactive, and the later ones break down very quickly.",
          equation: "²³⁸U → ²³⁴Th + ⁴He",
        },
      ],
      legend: [
        [PROTON, "Proton"],
        [NEUTRON, "Neutron"],
        ["#FACC15", "Energy released"],
      ],
      takeaway:
        "Every actinoid is radioactive. Lawrencium lasts only minutes, so these elements are hard to study.",
      extra(kit) {
        const nucleus = kit.group([-0.4, 2.2, 0]);
        const golden = Math.PI * (3 - Math.sqrt(5));
        const balls = Array.from({ length: 58 }, (_, i) => {
          const inner = i > 43;
          const n = inner ? 14 : 44;
          const k = inner ? i - 44 : i;
          const y = 1 - ((k + 0.5) / n) * 2;
          const ring = Math.sqrt(1 - y * y);
          const far = inner ? 0.62 : 1.18;
          const place: V3 = [
            Math.cos(k * golden) * ring * far,
            y * far,
            Math.sin(k * golden) * ring * far,
          ];
          const proton = i % 5 < 2;
          const ball = kit.ion("", proton ? PROTON : NEUTRON, 0.29, nucleus);
          return { ball, place };
        });
        const alpha = kit.group();
        (
          [
            [0.17, 0.15, 0.1],
            [-0.17, -0.15, 0.1],
            [0.17, -0.15, -0.1],
            [-0.17, 0.15, -0.1],
          ] as V3[]
        ).forEach((place, i) => {
          kit
            .ion(i < 2 ? "+" : "", i < 2 ? PROTON : NEUTRON, 0.25, alpha)
            .position.set(...place);
        });
        const sparks = Array.from({ length: 10 }, () =>
          kit.ion("", "#FACC15", 0.08),
        );
        kit.label("92 protons: uranium", [-0.4, 0.45, 0.8], {
          steps: [0, 1],
          tone: PROTON,
        });
        kit.label("90 protons: thorium", [-0.4, 0.45, 0.8], {
          steps: [2],
          tone: GOOD,
        });
        kit.label("Alpha particle", [0, 0.62, 0.3], {
          steps: [1, 2],
          parent: alpha,
        });
        return ({ t }, u) => {
          const go = smooth(u, 0.35, 1.5);
          const kick = Math.sin(Math.min(1, go * 1.5) * Math.PI) * 0.18;
          nucleus.position.x = -0.4 - go * 0.55 - kick;
          nucleus.rotation.y = t * 0.15;
          const strain = 0.015 + 0.03 * smooth(u, 0, 0.35) * (1 - go);
          balls.forEach(({ ball, place }, i) => {
            const beat = 1 + strain * Math.sin(t * 9 + i * 1.7);
            ball.position.set(
              place[0] * beat,
              place[1] * beat,
              place[2] * beat,
            );
          });
          alpha.position.set(0.5 + go * 2.5, 2.5 + go * 0.8, 0.95 - go * 0.6);
          alpha.rotation.z = t * 1.2;
          sparks.forEach((ball, i) => {
            const burst = smooth(u, 0.45, 1.3);
            ball.visible = burst > 0.02 && burst < 0.98;
            const angle = (i / 10) * 1.6 - 0.45 + noise(i) * 0.2;
            const far = 1.2 + burst * (1.4 + noise(i, 4));
            ball.position.set(
              -0.3 + Math.cos(angle) * far,
              2.2 + Math.sin(angle) * far,
              0.6,
            );
          });
        };
      },
    }),
    reaction({
      ...none,
      final: 3,
      id: "halflife",
      label: "Half-life",
      steps: [
        {
          f: 0,
          title: "64 radioactive atoms",
          text: "Purple atoms are unstable. Nobody can tell which one will break down next.",
        },
        {
          f: 1,
          title: "After one half-life",
          text: "Half of them have changed. 32 purple atoms are left.",
          equation: "64 → 32",
        },
        {
          f: 2,
          title: "After two half-lives",
          text: "Half of the remaining atoms have changed. 16 are left.",
          equation: "32 → 16",
        },
        {
          f: 3,
          title: "After three half-lives",
          text: "Only 8 are left. Early actinoids such as uranium have very long half-lives. For the last ones it is minutes or seconds.",
          equation: "16 → 8",
        },
      ],
      legend: [
        [F, "Actinoid atom"],
        ["#CBD5E1", "Atom that has decayed"],
        ["#FACC15", "Radiation"],
      ],
      takeaway:
        "The half-life is the time in which half of the atoms break down. Lawrencium: about 3 minutes.",
      extra(kit) {
        const order = Array.from({ length: 64 }, (_, i) => i).sort(
          (p, q) => noise(p, 9) - noise(q, 9),
        );
        const when = new Map(
          order.map((atom, rank) => [
            atom,
            rank < 32
              ? rank / 32
              : rank < 48
                ? 1 + (rank - 32) / 16
                : rank < 56
                  ? 2 + (rank - 48) / 8
                  : 99,
          ]),
        );
        const atoms = Array.from({ length: 64 }, (_, i) => {
          const place: V3 = [
            ((i % 16) - 7.5) * 0.47,
            0.85 + Math.floor(i / 16) * 0.82,
            0,
          ];
          const live = kit.ion("", F, 0.21);
          const dead = kit.ion("", "#CBD5E1", 0.17);
          const ray = kit.ion("", "#FACC15", 0.08);
          live.position.set(...place);
          dead.position.set(...place);
          return { live, dead, ray, place, at: 0.04 + when.get(i)! * 0.94 };
        });
        return ({ t }, u) =>
          atoms.forEach(({ live, dead, ray, place, at: time }, i) => {
            const gone = u > time;
            live.visible = !gone;
            dead.visible = gone;
            live.position.x = place[0] + 0.012 * Math.sin(t * 10 + i * 3);
            const flight = (u - time) / 0.22;
            ray.visible = flight > 0 && flight < 1;
            const angle = noise(i, 5) * 6.28;
            ray.position.set(
              place[0] + Math.cos(angle) * flight * 1.1,
              place[1] + Math.sin(angle) * flight * 1.1,
              0.4,
            );
          });
      },
    }),
  ],
});

export default function FBlockBehaviour() {
  return <Stage lab={lab} about={ABOUT["f-block-behaviour"]} />;
}
