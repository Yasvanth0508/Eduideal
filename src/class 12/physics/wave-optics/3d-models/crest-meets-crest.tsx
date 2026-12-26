"use client";

import React from "react";
import * as THREE from "three";
import { Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import { RAY } from "../../shared/optics";
import { screen } from "../../shared/ripples";
import { string } from "../../shared/waves";

const HALF = 0.82;
const LONG = 0.74;
const FRONT = 1.9;
const BACK = -2.3;
const RINGS = 7;
const DARK = "#8FC7C2";

const lab: Lab = {
  title: "Where Crest Meets Crest",
  badge: "In step → bright",
  night: "lagoon",
  view: { position: [0, 6.6, 6], target: [0, 0.1, 0.05] },
  readouts: () => [
    ["Crest + crest", "bright"],
    ["Trough + trough", "bright"],
    ["Crest + trough", "dark"],
  ],
  modes: [
    {
      id: "map",
      label: "Map of the waves",
      steps: [
        {
          title: "Crests and troughs",
          text: "The slits A and B send out waves in step. Thick yellow lines are crests, thin blue lines are troughs. All of them move away from the slits.",
        },
        {
          title: "Bright points",
          text: "Follow a golden ball. There a crest meets a crest or a trough meets a trough. Both waves push in the same direction and the light is strong.",
          equation: "Crest + crest, trough + trough → bright",
        },
        {
          title: "Dark points",
          text: "At the grey balls a crest of one wave meets a trough of the other wave. They cancel and there is no light.",
          equation: "Crest + trough → dark",
        },
        {
          title: "The points run along lines",
          text: "The balls move, but they always stay on the same lines. Each golden line ends in a bright fringe and each grey line ends in a dark fringe.",
          equation: "Path difference is constant on each line",
        },
      ],
      legend: [
        [RAY.sun, "Crest (solid line)"],
        [RAY.blue, "Trough (thin line)"],
        ["#FFC93C", "In step: bright"],
        [DARK, "Opposite: dark"],
      ],
      takeaway:
        "Bright fringes lie where the waves always meet in step. Dark fringes lie where they always meet in opposite phase.",
    },
  ],
  build(kit) {
    const table = kit.box(
      [6.8, 0.06, FRONT - BACK + 0.5],
      kit.material("#062E38", { roughness: 0.9 }),
      [0, 0, (FRONT + BACK) / 2],
    );
    table.userData.lift = -10;
    for (const [x, w] of [
      [-2.15, 2.5],
      [0, 2 * HALF - 0.16],
      [2.15, 2.5],
    ])
      kit.box([w, 0.4, 0.09], kit.material("#B79C6C"), [
        x < 0 ? -HALF - 0.08 - w / 2 : x > 0 ? HALF + 0.08 + w / 2 : 0,
        0.2,
        FRONT,
      ]);
    kit.label("A", [-HALF, 0.1, FRONT + 0.4], { tone: RAY.sun });
    kit.label("B", [HALF, 0.1, FRONT + 0.4], { tone: RAY.sun });
    const board = screen(kit, [6.6, 0.85], [0, 0.5, BACK - 0.1]);
    board.paint((x) => {
      const far = FRONT - BACK;
      const a = Math.hypot(x + HALF, far);
      const b = Math.hypot(x - HALF, far);
      return Math.cos(((a - b) / LONG) * Math.PI) ** 2;
    }, "once");
    const waves = [-HALF, HALF].map((x) => ({
      x,
      crests: Array.from({ length: RINGS }, () => string(kit, RAY.sun, 0.026)),
      troughs: Array.from({ length: RINGS }, () =>
        string(kit, RAY.blue, 0.012),
      ),
    }));
    const balls = (color: string, radius: number, count: number) => {
      const mesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(radius, 16, 12),
        kit.material(color, { clearcoat: 1 }),
        count,
      );
      mesh.frustumCulled = false;
      mesh.userData.lift = 0.6;
      kit.root.add(mesh);
      return mesh;
    };
    const gold = balls("#FFC93C", 0.085, 110);
    const grey = balls(DARK, 0.075, 110);
    // Lines of constant path difference, in steps of half a wavelength.
    [-4, -3, -2, -1, 0, 1, 2, 3, 4].forEach((n) => {
      const a = (n * LONG) / 4;
      if (Math.abs(a) >= HALF) return;
      const b = Math.sqrt(HALF ** 2 - a ** 2);
      const points: V3[] = [];
      for (let i = 0; i <= 40; i++) {
        const down = ((FRONT - BACK) * i) / 40;
        const x = Math.sign(a) * Math.abs(a) * Math.sqrt(1 + (down / b) ** 2);
        if (Math.abs(x) < 3.3) points.push([x, 0.06, FRONT - down]);
      }
      const line = string(kit, n % 2 ? DARK : "#FFC93C", n % 2 ? 0.014 : 0.03);
      line.draw(points);
      line.mesh.userData.path = true;
    });
    const paths = kit.root.children.filter((child) => child.userData.path);
    const matrix = new THREE.Matrix4();
    return ({ t, step }) => {
      const run = wrap(t * 0.32);
      const radius = (n: number) => (n + run) * LONG;
      waves.forEach(({ x, crests, troughs }) =>
        [crests, troughs].forEach((lines, kind) =>
          lines.forEach((line, n) => {
            const r = radius(n + kind / 2);
            const points: V3[] = [];
            for (let i = 0; i <= 44; i++) {
              const a = (i / 44) * Math.PI;
              const px = x + Math.cos(a) * r;
              const pz = FRONT - Math.sin(a) * r;
              if (Math.abs(px) < 3.35 && pz > BACK) points.push([px, 0.07, pz]);
            }
            line.draw(points);
          }),
        ),
      );
      let bright = 0;
      let dark = 0;
      for (let m = 0; m < 2 * RINGS; m++)
        for (let n = 0; n < 2 * RINGS; n++) {
          const one = radius(m / 2);
          const two = radius(n / 2);
          const x = (one ** 2 - two ** 2) / (4 * HALF);
          const down = one ** 2 - (x + HALF) ** 2;
          if (down <= 0.02 || Math.abs(x) > 3.2) continue;
          const z = FRONT - Math.sqrt(down);
          if (z < BACK + 0.1) continue;
          matrix.makeTranslation(x, 0.1, z);
          if ((m + n) % 2) {
            if (dark < 110) grey.setMatrixAt(dark++, matrix);
          } else if (bright < 110) gold.setMatrixAt(bright++, matrix);
        }
      gold.count = step === 1 || step === 3 ? bright : 0;
      grey.count = step >= 2 ? dark : 0;
      gold.visible = gold.count > 0;
      grey.visible = grey.count > 0;
      gold.instanceMatrix.needsUpdate = true;
      grey.instanceMatrix.needsUpdate = true;
      for (const path of paths) path.visible = step === 3;
    };
  },
};

export default function CrestMeetsCrest() {
  return <Stage lab={lab} />;
}
