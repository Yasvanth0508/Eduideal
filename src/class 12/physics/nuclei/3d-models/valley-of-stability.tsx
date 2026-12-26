"use client";

import React from "react";
import * as THREE from "three";
import { clamp, plot, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  comet,
  isotope,
  NUC,
  stableNeutrons,
  stableProtons,
} from "../../shared/nuclei";
import { string } from "../../shared/waves";

const REACH = 12;
/** Steepness of the walls: heavy nuclei allow a wider valley. */
const height = (z: number, n: number) => {
  const a = z + n;
  const off = z - stableProtons(a);
  return Math.min(1.75, (off * off * 1.75) / (REACH * (0.55 + a / 420)) ** 2);
};
const ground = (z: number, n: number): V3 => [
  (n - 70) * 0.05,
  0.35 + height(z, n),
  (46 - z) * 0.056,
];
const BANDS: [top: number, color: string][] = [
  [0.09, "#2ECC71"],
  [0.32, "#8BD450"],
  [0.7, "#F2C94C"],
  [1.15, "#F2994A"],
  [9, "#E2574C"],
];
/** Distance from the middle of the valley, in neutrons. */
const away = (z: number, n: number) => n - stableNeutrons(z);
const verdict = (z: number, n: number) => {
  const off = away(z, n);
  const width = 1.6 + z * 0.045;
  if (Math.abs(off) > width) return off > 0 ? 1 : -1;
  return z > 83 ? 2 : 0;
};
const WORDS: Record<string, string> = {
  "0": "in the valley",
  "1": "too many neutrons: β⁻ decay",
  "-1": "too many protons: β⁺ decay",
  "2": "too heavy: α decay",
};

const lab: Lab = {
  title: "The Valley of Stability",
  badge: "N against Z",
  night: true,
  view: { position: [-3.6, 5.8, 7.6], target: [0, 0.9, 0] },
  controls: [
    {
      id: "a",
      label: "Mass number A",
      min: 20,
      max: 210,
      step: 1,
      initial: 100,
      modes: ["valley"],
    },
    {
      id: "o",
      label: "Start beside the valley",
      min: -8,
      max: 8,
      step: 1,
      initial: -7,
      modes: ["valley"],
      display: (value) =>
        value < 0
          ? `${-value} too few protons`
          : value > 0
            ? `${value} too many protons`
            : "at the bottom",
    },
    {
      id: "z",
      label: "Protons Z",
      min: 1,
      max: 92,
      step: 1,
      initial: 50,
      modes: ["chart"],
    },
    {
      id: "n",
      label: "Neutrons N",
      min: 1,
      max: 146,
      step: 1,
      initial: 68,
      modes: ["chart"],
    },
  ],
  readouts: (v, mode) =>
    mode === "chart"
      ? [
          ["Nucleus", isotope(v.z, v.z + v.n)],
          ["Neutrons for one proton", (v.n / v.z).toFixed(2)],
          ["Position", WORDS[verdict(v.z, v.n)]],
        ]
      : [
          [
            "Stable number of protons",
            `about ${Math.round(stableProtons(v.a))}`,
          ],
          [
            "Stable number of neutrons",
            `about ${Math.round(v.a - stableProtons(v.a))}`,
          ],
        ],
  modes: [
    {
      id: "valley",
      label: "Roll into the valley",
      steps: [
        {
          title: "A landscape of nuclei",
          text: "Each place on this map is one nucleus. Height means extra energy. Stable nuclei lie at the green bottom of the valley, unstable ones on the walls.",
          set: { a: 100, o: 0 },
        },
        {
          title: "Too many neutrons",
          text: "This nucleus starts on the wall. In each beta decay a neutron changes into a proton and an electron flies out. Step by step it rolls down.",
          equation: "n → p + e⁻ + antineutrino",
          set: { a: 100, o: -7 },
        },
        {
          title: "Too many protons",
          text: "From the other wall the nucleus rolls down in the opposite way. A proton changes into a neutron and a positron flies out.",
          equation: "p → n + e⁺ + ν",
          set: { a: 130, o: 7 },
        },
        {
          title: "The valley bends",
          text: "Follow the white line N = Z. For light nuclei it lies in the valley. Later it climbs up the wall: heavy nuclei need more neutrons than protons.",
          equation: "Z > 20: N > Z",
          set: { a: 200, o: 0 },
          view: { position: [0.4, 6.8, 6.4], target: [0.3, 0.8, 0] },
        },
      ],
      legend: [
        ["#2ECC71", "Stable: the bottom"],
        ["#E2574C", "Very unstable: the walls"],
        ["#FFFFFF", "Line N = Z"],
        [NUC.electron, "Beta particle"],
      ],
      takeaway:
        "Unstable nuclei decay until they reach the valley of stability.",
    },
    {
      id: "chart",
      label: "The graph",
      view: { position: [0.3, 2.6, 9], target: [0, 2.15, 0] },
      steps: [
        {
          title: "Light nuclei",
          text: "Oxygen-16 has 8 protons and 8 neutrons. For Z below 20 the stable nuclei lie on the line N = Z.",
          set: { z: 8, n: 8 },
        },
        {
          title: "Heavy nuclei",
          text: "Lead-208 has 82 protons, but 126 neutrons. The extra neutrons add attraction without any repulsion.",
          equation: "126 : 82 ≈ 3 : 2",
          set: { z: 82, n: 126 },
        },
        {
          title: "Outside the band",
          text: "A tin nucleus with equal numbers of protons and neutrons is not stable. Move the sliders until it is back in the band.",
          set: { z: 50, n: 50 },
        },
      ],
      legend: [
        ["#8DB8F0", "Valley of stability"],
        ["#C0222E", "Line N = Z"],
        ["#2563EB", "Your nucleus"],
      ],
      takeaway:
        "Ratio N : Z is about 1 : 1 for light and 3 : 2 for heavy nuclei.",
    },
  ],
  build(kit, mode) {
    if (mode === "chart") {
      const graph = plot(
        kit,
        [-2.6, 0.7, 0],
        5.2,
        3.3,
        ["Number of protons (Z)", "Number of neutrons (N)"],
        [0, 95],
        [0, 145],
      );
      const edge = (side: number) =>
        Array.from({ length: 24 }, (_, i) => {
          const z = 1 + (i / 23) * 91;
          const n = stableNeutrons(z) + side * (1.6 + z * 0.045);
          const [x, y] = graph.place(z, clamp(n, 0, 145));
          return new THREE.Vector2(x, y);
        });
      const band = kit.mesh(
        new THREE.ShapeGeometry(
          new THREE.Shape([...edge(1), ...edge(-1).reverse()]),
        ),
        new THREE.MeshBasicMaterial({ color: "#8DB8F0" }),
        [0, 0, -0.08],
        graph.group,
      );
      band.userData.lift = -2;
      graph.curve("#C0222E", 0.02)((z) => z);
      graph.curve("#2F6FE0", 0.03)(stableNeutrons);
      for (const at of [20, 40, 60, 80]) {
        const [x] = graph.place(at, 0);
        kit.text(`${at}`, 0.36, "#334155", [x, 0.14, 0.05], graph.group);
      }
      for (const at of [40, 80, 120]) {
        const [, y] = graph.place(0, at);
        kit.text(`${at}`, 0.36, "#334155", [0.22, y, 0.05], graph.group);
      }
      const [lx, ly] = graph.place(86, 86);
      kit.label("N = Z", [lx, ly - 0.3, 0.1], {
        parent: graph.group,
        tone: "#C0222E",
      });
      const dot = graph.dot("#2563EB", 0.1);
      const holder = kit.group([0, 0, 0], graph.group);
      const word = kit.label("", [0, 0.36, 0.15], { parent: holder });
      return ({ v }) => {
        dot(v.z, v.n);
        const [x, y] = graph.place(v.z, v.n);
        holder.position.set(x, y, 0);
        const z = Math.round(v.z);
        const n = Math.round(v.n);
        word(`${isotope(z, z + n)}: ${WORDS[verdict(z, n)]}`);
      };
    }

    // Ground of the valley: strips along it, sorted into bands of one colour.
    const corners: number[][] = BANDS.map(() => []);
    const spot = (a: number, off: number) => {
      const z = clamp(stableProtons(a) + off, 0, 100);
      return ground(z, a - z);
    };
    for (let i = 0; i < 26; i++)
      for (let k = 0; k < 14; k++) {
        const [a0, a1] = [8 + i * 8.6, 8 + (i + 1) * 8.6];
        // Close to the start the valley is narrow.
        const wide = (a: number) => Math.min(REACH, a * 0.42);
        const [u0, u1] = [k / 7 - 1, (k + 1) / 7 - 1];
        const p = spot(a0, u0 * wide(a0));
        const q = spot(a1, u0 * wide(a1));
        const r = spot(a1, u1 * wide(a1));
        const s = spot(a0, u1 * wide(a0));
        const middle = (p[1] + q[1] + r[1] + s[1]) / 4 - 0.35;
        corners[BANDS.findIndex(([top]) => middle < top)].push(
          ...p,
          ...q,
          ...r,
          ...p,
          ...r,
          ...s,
        );
      }
    corners.forEach((points, i) => {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(points, 3),
      );
      geometry.computeVertexNormals();
      kit.mesh(
        geometry,
        kit.material(BANDS[i][1], { side: THREE.DoubleSide, roughness: 0.6 }),
      ).userData.lift = -0.5;
    });
    const line = string(kit, "#FFFFFF", 0.03);
    line.mesh.material = new THREE.MeshBasicMaterial({ color: "#FFFFFF" });
    line.mesh.userData.lift = 0.3;
    line.draw(
      Array.from({ length: 50 }, (_, i): V3 => {
        const z = 5 + i * 1.55;
        const [x, y, d] = ground(z, z);
        return [x, y + 0.05, d];
      }).filter(([, y]) => y < 2.1),
    );
    const [nx, ny, nz] = ground(66, 66);
    kit.label("N = Z", [nx - 0.2, ny + 0.35, nz], { tone: "#FFFFFF" });
    kit.label("Neutrons N →", [1.4, 0.25, 3.2], { tone: NUC.neutron });
    kit.label("Protons Z →", [-3.4, 0.25, -0.6], { tone: NUC.proton });
    const ball = kit.ion("", "#F5F9FF", 0.17);
    ball.userData.lift = 0.6;
    const glow = kit.halo(NUC.energy, 0.9, [0, 0, 0], ball);
    glow.userData.lift = -0.4;
    const name = kit.label("", [0, 0.5, 0], { parent: ball });
    const electron = comet(kit, NUC.electron, { ball: 0.08, sign: "−" });
    const positron = comet(kit, NUC.positron, { ball: 0.08, sign: "+" });
    let key = "";
    let off = 0;
    let from = 0;
    let wait = 0;
    let start: V3 = [0, 0, 0];
    return ({ dt, v, step }) => {
      const a = Math.round(v.a);
      const o = Math.round(v.o);
      const best = Math.round(stableProtons(a));
      if (`${a}|${o}|${step}` !== key) {
        key = `${a}|${o}|${step}`;
        off = from = o;
        wait = 0;
      }
      wait += dt;
      if (wait > 1.2 && off !== 0) {
        // One decay is one step towards the bottom.
        from = off;
        off -= Math.sign(off);
        start = ground(best + from, a - best - from);
        wait = 0;
      } else if (wait > 4 && off === 0 && o !== 0) {
        off = from = o;
        wait = 0;
      }
      const u = Math.min(1, wait / 0.55);
      const place = from + (off - from) * u * u * (3 - 2 * u);
      const [x, y, z] = ground(best + place, a - best - place);
      ball.position.set(
        x,
        y + 0.2 + 0.25 * Math.sin(Math.PI * u) * (from === off ? 0 : 1),
        z,
      );
      const fly = (s: number): V3 => [
        start[0] - 0.6 * s,
        start[1] + 0.3 + 2.4 * s,
        start[2] + 0.9 * s,
      ];
      const moving = from !== off && wait < 1.15;
      electron(fly, wait / 1.1, moving && from < 0);
      positron(fly, wait / 1.1, moving && from > 0);
      const steady = off === 0;
      glow.material.opacity = steady ? 0.9 : 0.4;
      name(
        `${isotope(best + off, a)}${steady ? ": stable" : off < 0 ? ": β⁻ decay" : ": β⁺ decay"}`,
      );
    };
  },
};

export default function ValleyOfStability() {
  return <Stage lab={lab} />;
}
