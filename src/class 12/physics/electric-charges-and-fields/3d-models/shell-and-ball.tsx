"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, plot, Stage, type Lab, type V3 } from "../../shared/lab";
import { arrowCloud, CH, directions, plus, times } from "../../shared/charges";
import { inBall } from "../../shared/atom";
import { swarm } from "../../shared/nuclei";

const O: V3 = [-1.75, 2.15, 0];
const SCALE = 0.115;
const R = 10;
const Q = 8;
const MOST = 80;
/** Field in N/C at r in cm. The surface has 7200 N/C. */
const outside = (r: number) => (9 * Q * 1e4) / (r * r);
const fieldOf = (mode: string, r: number) =>
  r >= R ? outside(r) : mode === "shell" ? 0 : (outside(R) * r) / R;

const lab: Lab = {
  title: "Charged Shell and Charged Ball",
  badge: "Inside: 0 or ∝ r · Outside: 1/r²",
  night: "storm",
  view: { position: [0.5, 3.2, 9], target: [0.1, 2.1, 0] },
  controls: [
    {
      id: "r",
      label: "Radius r of the Gaussian surface",
      unit: "cm",
      min: 1,
      max: 18,
      step: 0.5,
      initial: 15,
    },
  ],
  readouts: (v, mode) => [
    ["Radius R of the body", "10 cm"],
    [
      "Charge inside the surface",
      v.r >= R ? "q" : mode === "shell" ? "0" : `${num((v.r / R) ** 3, 3)} q`,
    ],
    ["Field at r", `${num(fieldOf(mode, v.r), 0)} N/C`],
  ],
  modes: [
    {
      id: "shell",
      label: "Thin shell",
      steps: [
        {
          title: "Outside the shell",
          text: "The Gaussian sphere encloses the whole charge. The field is the same as if all charge were at the centre.",
          equation: "E = kq / r²",
          set: { r: 15 },
        },
        {
          title: "At the surface",
          text: "Just outside the shell the field has its largest value.",
          equation: "E = kq / R² = σ / ε₀",
          set: { r: 10 },
        },
        {
          title: "Inside the shell",
          text: "Now the Gaussian sphere encloses no charge. The pushes of all parts of the shell cancel, and the field is zero everywhere inside.",
          equation: "q inside = 0 → E = 0",
          set: { r: 6 },
        },
      ],
      legend: [
        [CH.plus, "Charge on the shell"],
        [CH.surface, "Gaussian surface"],
        [CH.field, "Electric field"],
      ],
      takeaway:
        "A shell has no field inside. Outside it acts like a point charge.",
    },
    {
      id: "ball",
      label: "Insulating ball",
      steps: [
        {
          title: "Outside the ball",
          text: "Here the charge fills the whole volume. Outside it makes no difference: the field is that of a point charge.",
          equation: "E = kq / r²",
          set: { r: 15 },
        },
        {
          title: "Inside the ball",
          text: "Only the green charges lie inside the Gaussian sphere. The charges outside of it have no effect at this place.",
          equation: "E = ρr / 3ε₀",
          set: { r: 7 },
        },
        {
          title: "Towards the centre",
          text: "Less and less charge is enclosed. The field becomes smaller in a straight line and is zero at the centre.",
          equation: "E ∝ r",
          set: { r: 3 },
        },
      ],
      legend: [
        [CH.plus, "Charge in the ball"],
        [CH.total, "Charge inside the surface"],
        [CH.surface, "Gaussian surface"],
      ],
      takeaway:
        "Inside the ball the field grows with r, outside it falls as 1/r².",
    },
  ],
  build(kit, mode) {
    kit.shadow(O[0], 0, 4, 3);
    const hollow = mode === "shell";
    const size = R * SCALE;
    const body = kit.mesh(
      new THREE.SphereGeometry(size, 40, 28),
      kit.material(hollow ? "#C9D6E6" : "#7DD3FC", { opacity: 0.18 }),
      O,
    );
    body.userData.silhouette = true;
    body.userData.lift = 1.4;
    const seats = hollow
      ? directions(MOST)
      : Array.from({ length: MOST }, (_, i) => inBall(i, MOST));
    const charges = swarm(kit, MOST, 0.062);
    const gauss = kit.group(O);
    const paint = new THREE.MeshBasicMaterial({ color: CH.surface });
    for (const [x, y] of [
      [0, 0],
      [Math.PI / 2, 0],
      [0, Math.PI / 2],
    ]) {
      const ring = kit.mesh(
        new THREE.TorusGeometry(1, 0.016, 6, 72),
        paint,
        [0, 0, 0],
        gauss,
      );
      ring.rotation.set(x, y, 0);
      ring.userData.lift = 1.6;
    }
    const skin = kit.mesh(
      new THREE.SphereGeometry(1, 34, 24),
      kit.material("#C79BFF", { opacity: 0.15 }),
      [0, 0, 0],
      gauss,
    );
    skin.userData.silhouette = true;
    skin.userData.lift = 1.8;
    const ways = directions(30);
    const cloud = arrowCloud(kit, ways.length, undefined, 0.02);
    const word = kit.label("", [O[0], 0.12, 0.6], { tone: CH.surface });
    const zero = kit.label("", [O[0], O[1] + 1.6, 0.4], { tone: CH.total });
    const chart = plot(
      kit,
      [1.05, 0.95, 0],
      2.8,
      2.4,
      ["Distance r (cm)", "Field (N/C)"],
      [0, 19],
      [0, 8000],
    );
    const inner = chart.curve(CH.minus, 0.045);
    const outer = chart.curve(CH.minus, 0.045);
    inner((r) => fieldOf(mode, Math.min(r, R - 0.001)), "in", R, 0);
    outer((r) => outside(r), "out", 19, R);
    if (hollow) {
      // The jump at the surface of the shell.
      const [x, high] = chart.place(R, outside(R));
      const [, low] = chart.place(R, 0);
      kit.cylinder(
        0.03,
        high - low,
        kit.material("#8DB8F0"),
        [x, (high + low) / 2, 0],
        chart.group,
      );
    }
    const [rx] = chart.place(R, 0);
    kit.label("R", [rx, 0.24, 0.1], { parent: chart.group });
    const dot = chart.dot(CH.force, 0.12);
    return ({ t, v }) => {
      const r = v.r * SCALE;
      gauss.scale.setScalar(r);
      const e = fieldOf(mode, v.r);
      seats.forEach(([x, y, z], i) => {
        const inside = !hollow && Math.hypot(x, y, z) * R < v.r;
        charges.paint(i, inside ? CH.total : CH.plus);
        charges.put(
          i,
          O[0] + x * size,
          O[1] + y * size,
          z * size,
          1 + 0.06 * Math.sin(t * 5 + i),
        );
      });
      ways.forEach((way, i) => {
        const length = e < 1 ? 0 : clamp((e / outside(R)) * 0.75, 0.1, 0.75);
        cloud(i, plus(O, times(way, r + 0.02)), way, length, e / outside(R));
      });
      word(`Gaussian surface, r = ${num(v.r, 1)} cm`);
      zero(e < 1 ? "No field inside" : "");
      dot(v.r, e);
    };
  },
};

export default function ShellAndBall() {
  return <Stage lab={lab} />;
}
