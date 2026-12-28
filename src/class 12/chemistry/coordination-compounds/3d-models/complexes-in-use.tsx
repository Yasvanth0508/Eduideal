"use client";

import React from "react";
import { ligand } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import {
  noise,
  smooth,
  wrap,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { bond, grow } from "../../biomolecules/3d-models/mol";
import { DIRS, LIG, M } from "../../inorganic/3d-models/complex";
import {
  a,
  at,
  ATOM,
  hotplate,
  mixColor,
  mixed,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const GOLD_METAL = "#E0AE1C";
const NICKEL = "#5E8F54";
const polar = (degrees: number, far: number): V3 => {
  const angle = (degrees * Math.PI) / 180;
  return [Math.cos(angle) * far, 0, Math.sin(angle) * far];
};

export const lab = processLab({
  title: "Complexes in Life and Industry",
  badge: "10.12 · BLOOD, METALS, MEDICINE",
  view: { position: [0.1, 3.3, 9.2], target: [0, 2.05, 0] },
  modes: [
    reaction({
      id: "haem",
      label: "Haemoglobin and chlorophyll",
      final: 3,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Iron in a flat ring",
          text: "In haemoglobin one Fe²⁺ ion is held by four nitrogen atoms of a large flat ring called porphyrin.",
        },
        {
          f: 1,
          title: "Oxygen binds in the lungs",
          text: "An O₂ molecule bonds to iron from above. The blood becomes bright red.",
          equation: "Hb + O₂ ⇌ HbO₂",
        },
        {
          f: 2,
          title: "Oxygen is released in the body",
          text: "The bond is weak enough to open again, so O₂ is given to the cells.",
        },
        {
          f: 3,
          title: "Change the metal: chlorophyll",
          text: "A similar ring with Mg²⁺ in the centre is chlorophyll, the green pigment that plants use for photosynthesis.",
        },
      ],
      legend: [
        [M.Fe[1], "Iron(II)"],
        [ATOM.N, "Nitrogen"],
        [ATOM.O, "Oxygen"],
        ["#2E9E5B", "Magnesium and chlorophyll ring"],
      ],
      takeaway:
        "Haemoglobin has iron, chlorophyll has magnesium and vitamin B₁₂ has cobalt.",
      extra(kit) {
        const ring = kit.group([0, 1.95, 0]);
        const paint = kit.material("#A33A3A", { roughness: 0.35 });
        const dot = (place: V3) => {
          kit.mesh(new THREE.SphereGeometry(0.15, 14, 10), paint, place, ring);
          return place;
        };
        const line = (from: V3, to: V3) => {
          const stick = bond(kit, ring, "#B9826F", 0.055);
          stick.set(from, to);
          return stick.material;
        };
        const lines: THREE.MeshMatcapMaterial[] = [];
        for (let i = 0; i < 4; i++) {
          const angle = i * 90 + 45;
          const n = polar(angle, 1.05);
          kit.ion("N", ATOM.N, 0.24, ring).position.set(...n);
          const a1 = dot(polar(angle - 27, 1.62));
          const a2 = dot(polar(angle + 27, 1.62));
          const b1 = dot(polar(angle - 15, 2.3));
          const b2 = dot(polar(angle + 15, 2.3));
          const meso = dot(polar(angle + 45, 1.85));
          const next = polar(angle + 63, 1.62);
          for (const [from, to] of [
            [n, a1],
            [n, a2],
            [a1, b1],
            [a2, b2],
            [b1, b2],
            [a2, meso],
            [meso, next],
          ] as [V3, V3][])
            lines.push(line(from, to));
          bond(kit, ring, "#94A0AF", 0.05).set([0, 0, 0], n);
        }
        const iron = kit.ion("Fe", M.Fe[1], 0.45, ring);
        const magnesium = kit.ion("Mg", "#2E9E5B", 0.45, ring);
        const oxygen = [0, 1].map(() => kit.ion("O", ATOM.O, 0.3, ring));
        const hold = bond(kit, ring, NEW, 0.07);
        const pair = bond(kit, ring, "#94A0AF", 0.06);
        kit.label("Porphyrin ring", [-3.1, 2.75, 0.3], {
          steps: [0],
          tone: "#A33A3A",
        });
        kit.label("Haemoglobin with O₂", [2.9, 3.3, 0.2], {
          steps: [1],
          tone: "#D2262B",
        });
        kit.label("Chlorophyll", [2.9, 3.2, 0.2], {
          steps: [3],
          tone: "#2E9E5B",
        });
        return ({ t }, u) => {
          ring.rotation.set(0.42, 0.2 + Math.sin(t * 0.4) * 0.25, 0);
          const near = smooth(u, 0.2, 1) * (1 - smooth(u, 1.2, 2));
          const away = smooth(u, 1.2, 2);
          const o1: V3 = [away * 1.6, 0.72 + (1 - near) * 1.05, 0];
          const o2: V3 = [o1[0] + 0.42, o1[1] + 0.42, 0];
          oxygen[0].position.set(...o1);
          oxygen[1].position.set(...o2);
          const seen = u < 2.2;
          oxygen.forEach((ball) => (ball.visible = seen));
          hold.set([0, 0, 0], o1, near > 0.85);
          pair.set(o1, o2, seen, true);
          const green = smooth(u, 2.4, 3);
          iron.visible = green < 0.5;
          magnesium.visible = green >= 0.5;
          const color = mixColor("#8E3338", "#E0262B", near).lerp(
            new THREE.Color("#2FA052"),
            green,
          );
          paint.color.copy(color);
          lines.forEach((material) =>
            material.color.copy(color).lerp(new THREE.Color("#ffffff"), 0.3),
          );
        };
      },
    }),
    reaction({
      id: "mond",
      label: "Mond process: pure nickel",
      final: 3,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.5, 9.6], target: [0, 1.95, 0] },
      steps: [
        {
          f: 0,
          title: "Impure nickel",
          text: "Green balls are nickel. Dark balls are impurities mixed in the metal.",
        },
        {
          f: 1,
          title: "Pass carbon monoxide at 330–350 K",
          text: "CO reacts only with nickel and forms a gas. The impurities are left behind.",
          equation: "Ni + 4CO → Ni(CO)₄",
        },
        {
          f: 2,
          title: "The gas moves to a hotter chamber",
          text: "Ni(CO)₄ is a vapour, so it is easy to carry away.",
        },
        {
          f: 3,
          title: "Heat to 450–470 K: pure nickel",
          text: "The complex breaks up. Pure nickel is deposited and CO is used again.",
          equation: "Ni(CO)₄ → Ni + 4CO",
        },
      ],
      legend: [
        [NICKEL, "Nickel"],
        ["#3A3F47", "Impurity"],
        [ATOM.O, "Carbon monoxide"],
      ],
      takeaway:
        "A complex that forms easily and breaks easily is a good way to purify a metal.",
      extra(kit) {
        const cool = hotplate(kit, -2.35, 1.25);
        const hot = hotplate(kit, 2.35, 1.25);
        kit.label("330–350 K", [-2.35, 0.12, 1.5], { tone: "#E98A15" });
        kit.label("450–470 K", [2.35, 0.12, 1.5], { tone: "#D9363E" });
        const spots = Array.from({ length: 12 }, (_, i): V3 => [
          ((i % 4) - 1.5) * 0.52,
          0.52 + Math.floor(i / 8) * 0.5,
          ((Math.floor(i / 4) % 2) - 0.5) * 0.56,
        ]);
        const dirt = [1, 6, 10];
        spots.forEach(([x, y, z], i) => {
          if (dirt.includes(i))
            kit
              .ion("", "#3A3F47", 0.27)
              .position.set(-2.35 + x, i === 10 ? 0.52 + 0.5 : y, z);
        });
        const nickel = spots
          .flatMap((from, i) => (dirt.includes(i) ? [] : [from]))
          .map((from, i) => {
            const group = kit.group();
            kit.ion("Ni", NICKEL, 0.27, group);
            const shell = kit.group([0, 0, 0], group);
            DIRS.tetra.forEach(([x, y, z]) => {
              kit
                .ion("", ATOM.C, 0.1, shell)
                .position.set(x * 0.38, y * 0.38, z * 0.38);
              kit
                .ion("", ATOM.O, 0.12, shell)
                .position.set(x * 0.58, y * 0.58, z * 0.58);
            });
            const land: V3 = [
              2.35 + ((i % 3) - 1) * 0.54,
              0.52 + Math.floor(i / 6) * 0.5,
              ((Math.floor(i / 3) % 2) - 0.5) * 0.56,
            ];
            return {
              group,
              shell,
              from: [-2.35 + from[0], from[1], from[2]] as V3,
              land,
              i,
            };
          });
        const gas = Array.from({ length: 14 }, () => {
          const pair = kit.group();
          kit.ion("", ATOM.C, 0.1, pair).position.x = -0.09;
          kit.ion("", ATOM.O, 0.12, pair).position.x = 0.1;
          return pair;
        });
        return ({ t }, u) => {
          cool(0.35 * smooth(u, 0.2, 0.8));
          hot(smooth(u, 1.6, 2.3));
          nickel.forEach(({ group, shell, from, land, i }) => {
            const rise = smooth(u, 0.45 + i * 0.05, 1 + i * 0.04);
            const cross = smooth(u, 1.15 + i * 0.03, 2);
            const fall = smooth(u, 2.1 + i * 0.05, 2.6 + i * 0.045);
            const sky: V3 = [-3.4 + (i % 5) * 0.75, 2.35 + (i % 3) * 0.62, 0.2];
            const far: V3 = [1.0 + (i % 5) * 0.68, 2.35 + (i % 3) * 0.62, 0.2];
            const place = from.map(
              (v, k) =>
                v +
                (sky[k] - v) * rise +
                (far[k] - sky[k]) * cross +
                (land[k] - far[k]) * fall,
            );
            const drift = rise * (1 - fall) * 0.06 * Math.sin(t * 2 + i);
            group.position.set(place[0] + drift, place[1] + drift, place[2]);
            shell.rotation.y = t + i;
            grow(
              shell,
              smooth(rise, 0.1, 0.4) * (1 - smooth(fall, 0.05, 0.35)),
            );
          });
          gas.forEach((pair, i) => {
            const s = wrap(t * 0.3 + i / 14);
            const coming = u > 0.15 && u < 1;
            const leaving = u > 2.2;
            const x = leaving
              ? 2.35 + (noise(i) - 0.5) * 2
              : -2.35 + (noise(i) - 0.5) * 2.4;
            pair.position.set(x, leaving ? 1 + s * 3 : 3.9 - s * 3, 0.5);
            pair.rotation.z = t * 2 + i;
            grow(pair, coming || leaving ? Math.min(1, s * 8, (1 - s) * 6) : 0);
          });
        };
      },
    }),
    mixed({
      id: "gold",
      label: "Extracting gold",
      final: 3,
      atoms: {
        A: a(
          "Au",
          [at(-1.5, -1.05), at(-1.9, 0.7), at(-1.9, 0.7), at(-0.7, -1.15)],
          { color: GOLD_METAL, r: 0.48 },
        ),
        B: a(
          "Au",
          [at(1.5, -1.05), at(1.9, 0.7), at(1.9, 0.7), at(0.7, -1.15)],
          { color: GOLD_METAL, r: 0.48 },
        ),
        C1: a(
          "CN",
          [at(-3.1, 1.3), at(-3.05, 0.7), at(-3.05, 0.7), at(-0.95, 1.55)],
          { color: LIG.CN[1], r: 0.36 },
        ),
        C2: a(
          "CN",
          [at(-0.9, 1.4), at(-0.75, 0.7), at(-0.75, 0.7), at(-1.1, 0.05)],
          { color: LIG.CN[1], r: 0.36 },
        ),
        C3: a(
          "CN",
          [at(0.9, 1.4), at(0.75, 0.7), at(0.75, 0.7), at(1.1, 0.05)],
          { color: LIG.CN[1], r: 0.36 },
        ),
        C4: a(
          "CN",
          [at(3.1, 1.3), at(3.05, 0.7), at(3.05, 0.7), at(0.95, 1.55)],
          { color: LIG.CN[1], r: 0.36 },
        ),
        Z: a("Zn", [0, 0, at(0, -0.75), at(0, 0.75)], {
          color: M.Zn[1],
          r: 0.48,
        }),
      },
      links: [
        ["A", "C1", "0110", NEW],
        ["A", "C2", "0110", NEW],
        ["B", "C3", "0110", NEW],
        ["B", "C4", "0110", NEW],
        ["Z", "C1", "0001", NEW],
        ["Z", "C2", "0001", NEW],
        ["Z", "C3", "0001", NEW],
        ["Z", "C4", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Gold in the ore",
          text: "Gold does not dissolve in water. Sodium cyanide solution and air are added.",
        },
        {
          f: 1,
          title: "Gold dissolves as a complex",
          text: "Each gold ion is held by two cyanide ions in a straight line.",
          equation: "[Au(CN)₂]⁻",
        },
        {
          f: 2,
          title: "Add zinc",
          text: "Zinc is more reactive than gold. It gives electrons to gold.",
        },
        {
          f: 3,
          title: "Gold metal comes back",
          text: "Zinc takes the cyanide ions and pure gold settles down.",
          equation: "2[Au(CN)₂]⁻ + Zn → 2Au + [Zn(CN)₄]²⁻",
        },
      ],
      legend: [
        [GOLD_METAL, "Gold"],
        [LIG.CN[1], "Cyanide"],
        [M.Zn[1], "Zinc"],
      ],
      takeaway: "Silver is extracted in the same way, through [Ag(CN)₂]⁻.",
      labels: [["Pure gold", at(0, -1.8), [3], GOLD_METAL]],
    }),
    reaction({
      id: "cisplatin",
      label: "Cisplatin and DNA",
      final: 2,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Cisplatin reaches a cancer cell",
          text: "It is cis-[Pt(NH₃)₂Cl₂]. The two chloride ligands are next to each other.",
        },
        {
          f: 1,
          title: "Chloride leaves",
          text: "Inside the cell both chlorides come off. Platinum now has two free places, side by side.",
        },
        {
          f: 2,
          title: "Platinum grips the DNA",
          text: "It bonds to two neighbouring guanine bases, marked G, of the same strand. The DNA bends, so the cancer cell cannot copy it.",
        },
      ],
      legend: [
        [M.Pt[1], "Platinum"],
        [LIG.NH3[1], "Ammonia"],
        [LIG.Cl[1], "Chloride"],
        ["#E08A1E", "DNA strands"],
        ["#7C5CC4", "Bases"],
      ],
      takeaway:
        "Only the cis isomer works. In the trans isomer the free places are too far apart.",
      extra(kit) {
        const dna = kit.group([1.55, 2.2, 0]);
        const rungs = Array.from({ length: 11 }, (_, i) => {
          const balls = [0, 1].map(() => kit.ion("", "#E08A1E", 0.17, dna));
          const bases = [0, 1].map((k) =>
            bond(kit, dna, k ? "#B9A5E3" : "#7C5CC4", 0.085),
          );
          return { balls, bases, y: (i - 5) * 0.4 };
        });
        const strands = [0, 1].map(() =>
          Array.from({ length: 10 }, () => bond(kit, dna, "#E08A1E", 0.07)),
        );
        const guanine = [0, 1].map(() => kit.ion("G", "#7C5CC4", 0.24, dna));
        const drug = kit.group();
        kit.ion("Pt", M.Pt[1], 0.42, drug);
        const ammonia = [0.62, -0.62].map((y) => {
          ligand(kit, "NH₃", LIG.NH3[1], 0.31, drug).position.set(-0.72, y, 0);
          bond(kit, drug).set([0, 0, 0], [-0.72, y, 0]);
          return y;
        });
        const chloride = ammonia.map(() => kit.ion("Cl", LIG.Cl[1], 0.31));
        const sticks = ammonia.map(() => bond(kit));
        const grips = ammonia.map(() => bond(kit, undefined, NEW, 0.07));
        return ({ t }, u) => {
          const meet = smooth(u, 1.1, 1.95);
          const bend = smooth(u, 1.6, 2);
          const points = rungs.map(({ y }) => {
            const lean = bend * 0.5 * Math.min(1, Math.abs(y) / 2) ** 1.4;
            return { y, x: lean * 1.5 };
          });
          const ends = rungs.map(({ balls, bases }, i) => {
            const angle = 4.6 + (i - 5) * 0.42;
            const { x, y } = points[i];
            const r = 0.72;
            const p: V3 = [x + Math.cos(angle) * r, y, Math.sin(angle) * r];
            const q: V3 = [x - Math.cos(angle) * r, y, -Math.sin(angle) * r];
            const m: V3 = [x, y, 0];
            balls[0].position.set(...p);
            balls[1].position.set(...q);
            bases[0].set(p, m);
            bases[1].set(m, q);
            return [p, q, m];
          });
          strands.forEach((list, k) =>
            list.forEach((stick, i) => stick.set(ends[i][k], ends[i + 1][k])),
          );
          drug.position.set(
            -2.1 + meet * 1.9,
            2.2 + 0.05 * Math.sin(t * 1.5) * (1 - meet),
            0.25,
          );
          const go = smooth(u, 0.25, 1);
          ammonia.forEach((_, k) => {
            const side = k ? -1 : 1;
            const start = drug.position.clone();
            const place: V3 = [
              -2.1 + 0.75 - go * 0.5,
              2.2 + side * (0.62 + go * 0.85),
              0.25 + go * 0.4,
            ];
            chloride[k].position.set(...place);
            sticks[k].set(start, place, go < 0.25);
            const target = ends[k ? 4 : 6][2];
            guanine[k].position.set(...target);
            grips[k].set(
              start,
              [1.55 + target[0], 2.2 + target[1], target[2]],
              meet > 0.85,
            );
          });
        };
      },
    }),
  ],
});

export default function ComplexesInUse() {
  return <Stage lab={lab} about={ABOUT["complexes-in-use"]} />;
}
