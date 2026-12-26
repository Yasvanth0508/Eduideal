"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab, type V3 } from "../../shared/lab";
import {
  board,
  ELEMENTS,
  follower,
  isotope,
  mix,
  NUC,
  nuclide,
  pack,
  swarm,
} from "../../shared/nuclei";

type Kind = [z: number, n: number];
const SETS: Record<string, Kind[][]> = {
  isotopes: [
    [
      [6, 6],
      [6, 7],
      [6, 8],
    ],
    [
      [8, 8],
      [8, 9],
      [8, 10],
    ],
    [
      [1, 0],
      [1, 1],
      [1, 2],
    ],
  ],
  isotones: [
    [
      [5, 7],
      [6, 7],
      [7, 7],
    ],
  ],
  isobars: [
    [
      [1, 2],
      [2, 1],
    ],
    [
      [6, 8],
      [7, 7],
    ],
    [
      [3, 4],
      [4, 3],
    ],
  ],
};
/** Known light nuclides, listed by atomic number: lowest and highest N. */
const MAP: [low: number, high: number][] = [
  [0, 2],
  [1, 4],
  [3, 6],
  [3, 7],
  [3, 8],
  [3, 9],
  [5, 9],
  [5, 10],
  [8, 10],
  [7, 10],
];
const STEADY = new Set(
  "1,0 1,1 2,1 2,2 3,3 3,4 4,5 5,5 5,6 6,6 6,7 7,7 7,8 8,8 8,9 8,10 9,10 10,10".split(
    " ",
  ),
);
const BALL = 0.155;
const unpack = {
  id: "u",
  label: "Sort the nucleons",
  min: 0,
  max: 1,
  step: 0.05,
  initial: 0,
  modes: ["isotopes", "isotones", "isobars"],
  display: (value: number) =>
    value < 0.1 ? "nucleus" : value > 0.9 ? "sorted" : "in between",
};

const lab: Lab = {
  title: "Isotopes, Isotones, Isobars",
  badge: "What is equal?",
  night: "ember",
  view: { position: [0.4, 3, 9], target: [0, 2, 0] },
  controls: [unpack],
  modes: [
    {
      id: "isotopes",
      label: "Isotopes",
      steps: [
        {
          title: "Three kinds of carbon",
          text: "These three nuclei look different. Sort them and compare: the red stacks of protons are equally high, the neutrons are not.",
          equation: "Same Z",
          set: { u: 1 },
        },
        {
          title: "Three kinds of oxygen",
          text: "All have 8 protons, so all are oxygen and behave in the same way in chemistry.",
          equation: "¹⁶₈O, ¹⁷₈O, ¹⁸₈O",
          set: { u: 1 },
        },
        {
          title: "The hydrogen family",
          text: "Hydrogen, deuterium and tritium have one proton and 0, 1 or 2 neutrons. Tritium is not stable.",
          equation: "¹₁H, ²₁H, ³₁H",
          set: { u: 0 },
        },
      ],
      legend: [
        [NUC.proton, "Protons: equal"],
        [NUC.neutron, "Neutrons: different"],
      ],
      takeaway: "Isotopes: same number of protons, different mass numbers.",
    },
    {
      id: "isotones",
      label: "Isotones",
      steps: [
        {
          title: "Equal neutrons",
          text: "Boron-12, carbon-13 and nitrogen-14 are different elements. But the stacks of neutrons are equally high: 7 in each nucleus.",
          equation: "12 − 5 = 13 − 6 = 14 − 7 = 7",
          set: { u: 1 },
        },
      ],
      legend: [
        [NUC.proton, "Protons: different"],
        [NUC.neutron, "Neutrons: equal"],
      ],
      takeaway: "Isotones: same number of neutrons N = A − Z.",
    },
    {
      id: "isobars",
      label: "Isobars",
      steps: [
        {
          title: "Equal total",
          text: "Tritium and helium-3 both have 3 nucleons. One neutron is replaced by a proton.",
          equation: "³₁H and ³₂He",
          set: { u: 1 },
        },
        {
          title: "Carbon and nitrogen",
          text: "Both have 14 nucleons, so their masses are nearly equal. But they are different elements.",
          equation: "¹⁴₆C and ¹⁴₇N",
          set: { u: 1 },
        },
        {
          title: "Lithium and beryllium",
          text: "3 + 4 and 4 + 3: the total is 7 in both.",
          equation: "⁷₃Li and ⁷₄Be",
          set: { u: 1 },
        },
      ],
      legend: [
        [NUC.proton, "Protons"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway: "Isobars: same mass number A, different elements.",
    },
    {
      id: "nuclide",
      label: "Map of nuclides",
      view: { position: [-2.6, 6.2, 7.6], target: [0.1, 0.9, 0.1] },
      steps: [
        {
          title: "One tile, one nuclide",
          text: "Each tile is one kind of nucleus with its own Z and N. High green tiles are stable, low ones are unstable.",
        },
        {
          title: "Isotopes: one row",
          text: "All tiles with the same Z are isotopes. Here you see the carbon row.",
          equation: "Z = 6",
        },
        {
          title: "Isotones: one column",
          text: "All tiles with the same N are isotones.",
          equation: "N = 7",
        },
        {
          title: "Isobars: a diagonal",
          text: "On this diagonal the sum of Z and N is always the same.",
          equation: "Z + N = 14",
        },
        {
          title: "Z = N",
          text: "On the other diagonal the numbers of protons and neutrons are equal, for example in ¹²C and ¹⁶O.",
          equation: "Z = N",
        },
      ],
      legend: [
        ["#2FBF71", "Stable"],
        ["#5A6F96", "Unstable"],
        [NUC.energy, "Chosen group"],
      ],
      takeaway:
        "A nuclide is one kind of nucleus with a fixed Z and a fixed N.",
    },
  ],
  build(kit, mode) {
    if (mode === "nuclide") {
      const size = 0.52;
      const at = (z: number, n: number): V3 => [
        (n - 4.6) * size,
        0,
        (5.3 - z) * size,
      ];
      const tiles = MAP.flatMap(([low, high], i) =>
        Array.from({ length: high - low + 1 }, (_, k): Kind => [
          i + 1,
          low + k,
        ]),
      );
      const boxes = tiles.map(([z, n]) => {
        const steady = STEADY.has(`${z},${n}`);
        const [x, , depth] = at(z, n);
        const group = kit.group([x, 0, depth]);
        const paint = kit.material(steady ? "#2FBF71" : "#5A6F96");
        const box = kit.box(
          [size * 0.9, 1, size * 0.9],
          paint,
          [0, 0, 0],
          group,
        );
        kit.text(isotope(z, z + n), 0.42, "#ffffff", [0, 1, 0], group);
        return { z, n, steady, group, box, paint, high: steady ? 0.62 : 0.24 };
      });
      kit.label("Neutrons N →", [0.6, 0.05, 3.1], { tone: NUC.neutron });
      kit.label("Protons Z ↑", [-3, 0.05, 0], { tone: NUC.proton });
      const chosen = new THREE.Color(NUC.energy);
      const colours = [new THREE.Color("#2FBF71"), new THREE.Color("#5A6F96")];
      return ({ t, dt, step }) => {
        for (const tile of boxes) {
          const { z, n } = tile;
          const lit = [false, z === 6, n === 7, z + n === 14, z === n][step];
          const goal =
            (tile.steady ? 0.62 : 0.24) +
            (lit ? 0.55 + 0.07 * Math.sin(t * 3 + n + z) : 0);
          tile.high += (goal - tile.high) * Math.min(1, (dt || 0.016) * 6);
          tile.box.scale.y = tile.high;
          tile.box.position.y = tile.high / 2;
          tile.group.children[1].position.y = tile.high + 0.14;
          tile.paint.color.lerp(
            lit ? chosen : colours[tile.steady ? 0 : 1],
            0.14,
          );
        }
      };
    }
    const groups = SETS[mode];
    const width = groups[0].length;
    const most = 20;
    const plinth = kit.metal("#46587A");
    const columns = Array.from({ length: width }, (_, i) => {
      const x = (i - (width - 1) / 2) * (width > 2 ? 2.75 : 3.4);
      kit.cylinder(1.12, 0.16, plinth, [x, 0.5, 0], undefined, 1.05);
      const glow = kit.halo(NUC.energy, 3.1, [x, 2.15, 0]);
      glow.userData.lift = -3;
      glow.material.opacity = 0.35;
      return {
        x,
        glow,
        balls: swarm(kit, most, BALL),
        flock: follower(most, [x, 2.1, 0]),
        name: board(kit, [x, 0.02, 1.2], [1.7, 0.62]),
      };
    });
    const band = kit.box(
      [width > 2 ? 7.6 : 5.6, 0.03, 0.03],
      new THREE.MeshBasicMaterial({ color: NUC.energy }),
      [0, 1, 0.35],
    );
    band.userData.lift = 1;
    const word = kit.label("", [0, 0.24, 0.2], {
      parent: band,
      tone: NUC.energy,
    });
    return ({ t, dt, step, v }) => {
      const kinds = groups[Math.min(step, groups.length - 1)];
      columns.forEach(({ x, glow, balls, flock, name }, c) => {
        glow.material.opacity = 0.35 * (1 - v.u);
        const [z, n] = kinds[c];
        const total = z + n;
        const spots = pack(total);
        const isProton = mix(z, total);
        let p = 0;
        let q = 0;
        for (let i = 0; i < most; i++) {
          if (i >= total) {
            flock.move(i, [x, 0.7, 0], 0.2);
            balls.put(i, 0, 0, 0, 0);
            continue;
          }
          const proton = isProton[i];
          const k = proton ? p++ : q++;
          // Isobars stand in one tower, the others in two separate stacks.
          const tower = mode === "isobars";
          const order = tower && !proton ? z + k : k;
          const sorted: V3 = [
            x +
              (tower ? 0 : proton ? -0.48 : 0.48) +
              ((order % 2) - 0.5) * 0.32,
            0.76 + Math.floor(order / 2) * 0.32,
            0,
          ];
          const [a, b, d] = spots[i];
          const u = v.u;
          const goal: V3 = [
            (x + a * BALL) * (1 - u) + sorted[0] * u,
            (2.1 + b * BALL) * (1 - u) + sorted[1] * u,
            d * BALL * (1 - u),
          ];
          const s = 0.014 * (1 - u);
          const now = flock.move(i, goal, Math.min(1, (dt || 0.016) * 6));
          balls.paint(i, proton ? NUC.proton : NUC.neutron);
          balls.put(
            i,
            now[0] + Math.sin(t * 11 + i * 2) * s,
            now[1] + Math.sin(t * 13 + i * 3) * s,
            now[2],
          );
        }
        name.draw(`${z}|${n}`, (context, w, h) => {
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillStyle = "#EAF2FF";
          context.font = `700 ${h * 0.5}px "Segoe UI", Arial, sans-serif`;
          context.fillText(nuclide(z, total), w / 2, h * 0.3);
          context.font = `600 ${h * 0.3}px "Segoe UI", Arial, sans-serif`;
          context.fillStyle = "#B9CBE8";
          context.fillText(
            `${ELEMENTS[z - 1]}: ${z} p + ${n} n`,
            w / 2,
            h * 0.78,
          );
        });
      });
      const [z, n] = kinds[0];
      const equal = mode === "isotopes" ? z : mode === "isotones" ? n : z + n;
      const shown = v.u > 0.85;
      band.visible = shown;
      const top = 0.76 + Math.ceil(equal / 2) * 0.32 - 0.12;
      band.position.y = top;
      word(
        shown
          ? mode === "isotopes"
            ? `${equal} proton${equal > 1 ? "s" : ""} in each`
            : mode === "isotones"
              ? `${equal} neutrons in each`
              : `${equal} nucleons in both`
          : "",
      );
    };
  },
};

export default function NuclearFamily() {
  return <Stage lab={lab} />;
}
