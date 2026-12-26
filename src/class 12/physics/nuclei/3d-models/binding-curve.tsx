"use client";

import React from "react";
import * as THREE from "three";
import {
  mixColor,
  num,
  smooth,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  bindingPerNucleon,
  burst,
  depthLight,
  isotope,
  mix,
  NUC,
  pack,
  stableProtons,
  swarm,
} from "../../shared/nuclei";

const LEFT = -3.9;
const WIDE = 7.8;
const px = (a: number) => LEFT + (a / 245) * WIDE;
const py = (e: number) => 0.3 + e * 0.29;
/** Smooth hill for the bars, so the small peaks do not hide the shape. */
const hill = (a: number) => (a < 3 ? a * 0.7 : bindingPerNucleon(a));
const FLAGS: [z: number, a: number][] = [
  [2, 4],
  [8, 16],
  [26, 56],
  [53, 127],
  [79, 197],
  [92, 238],
];

const lab: Lab = {
  title: "The Mountain of Stability",
  badge: "E_bn = E_b / A",
  night: true,
  view: { position: [0.3, 3.6, 9.4], target: [0, 2, 0] },
  controls: [
    {
      id: "a",
      label: "Mass number A",
      min: 2,
      max: 238,
      step: 1,
      initial: 56,
      modes: ["walk"],
    },
  ],
  readouts: (v, mode) =>
    mode === "walk"
      ? [
          ["Nucleus", isotope(Math.max(1, stableProtons(v.a)), v.a)],
          [
            "Binding energy per nucleon",
            `${num(bindingPerNucleon(v.a), 2)} MeV`,
          ],
          [
            "Total binding energy",
            `${num(bindingPerNucleon(v.a) * v.a, 0)} MeV`,
          ],
        ]
      : mode === "fusion"
        ? [
            ["Before: ²H and ³H", "1.1 and 2.8 MeV per nucleon"],
            ["After: ⁴He", "7.1 MeV per nucleon"],
            ["Energy released", "17.6 MeV"],
          ]
        : [
            ["Before: A = 240", "7.6 MeV per nucleon"],
            ["After: A = 120", "8.5 MeV per nucleon"],
            ["Energy released", "240 × 0.9 = 216 MeV"],
          ],
  modes: [
    {
      id: "walk",
      label: "Walk along the curve",
      steps: [
        {
          title: "The steep start",
          text: "Light nuclei lie on a steep slope. Every added nucleon finds more neighbours that hold it, so the binding energy per nucleon rises quickly.",
          set: { a: 12 },
        },
        {
          title: "The top: iron",
          text: "At A = 56 the curve is highest. In iron each nucleon is held most strongly. No other nuclei are more stable.",
          equation: "E_bn ≈ 8.75 MeV",
          set: { a: 56 },
        },
        {
          title: "The long way down",
          text: "In heavy nuclei all protons repel each other, but the nuclear force reaches only the neighbours. The curve falls slowly.",
          equation: "E_bn ≈ 7.6 MeV at A = 238",
          set: { a: 238 },
        },
      ],
      legend: [
        ["#E2574C", "Weakly bound"],
        ["#F2C94C", "Medium"],
        ["#2ECC71", "Strongly bound"],
      ],
      takeaway:
        "The greater the binding energy per nucleon, the more stable the nucleus.",
    },
    {
      id: "fusion",
      label: "Fusion climbs",
      steps: [
        {
          title: "Up the steep side",
          text: "Two light nuclei join. The new nucleus stands much higher on the mountain. The difference in height flies out as energy.",
          equation: "²H + ³H → ⁴He + n + 17.6 MeV",
        },
      ],
      legend: [
        [NUC.energy, "Energy released"],
        ["#5AC8FA", "Path of the nuclei"],
      ],
      takeaway: "Fusion of light nuclei moves up towards the peak.",
    },
    {
      id: "fission",
      label: "Fission climbs",
      steps: [
        {
          title: "Up from the other side",
          text: "A heavy nucleus breaks into two middle ones. Both fragments stand higher than before, so energy is released again.",
          equation: "240 × (8.5 − 7.6) = 216 MeV",
        },
      ],
      legend: [
        [NUC.energy, "Energy released"],
        ["#5AC8FA", "Path of the nuclei"],
      ],
      takeaway: "Fission of heavy nuclei also moves up towards the peak.",
    },
  ],
  build(kit, mode) {
    const count = 60;
    const bars = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      kit.material("#ffffff", { roughness: 0.5 }),
      count,
    );
    bars.frustumCulled = false;
    bars.userData.lift = -0.8;
    kit.root.add(bars);
    const place = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = 2 + i * 4;
      const e = hill(a);
      const high = Math.max(0.05, py(e) - 0.12);
      place.position.set(px(a), 0.1 + high / 2, -0.45);
      place.scale.set((WIDE / count) * 0.94, high, 1.1);
      place.updateMatrix();
      bars.setMatrixAt(i, place.matrix);
      const level = smooth(e, 4.5, 8.6);
      bars.setColorAt(
        i,
        level < 0.5
          ? mixColor("#E2574C", "#F2C94C", level * 2)
          : mixColor("#F2C94C", "#2ECC71", level * 2 - 1),
      );
    }
    const curve = kit.path(
      [1, 2, 3, 4, 6, 9, 12, 16, 24, 40, 56, 84, 120, 160, 200, 238].map(
        (a): V3 => [px(a), py(bindingPerNucleon(a)) + 0.03, 0.14],
      ),
      0.3,
    );
    const line = kit.mesh(
      new THREE.TubeGeometry(curve, 150, 0.03, 6),
      new THREE.MeshBasicMaterial({ color: "#EAF6FF" }),
    );
    line.userData.lift = 0.4;
    for (const at of [50, 100, 150, 200])
      kit.text(`${at}`, 0.42, "#B9CBE8", [px(at), 0.02, 0.5]);
    kit.label("Mass number A →", [2.9, -0.28, 0.8]);

    const total = 240;
    const ball = 0.085;
    const spots = pack(total);
    const kinds = mix(94, total);
    const drop = () => {
      const balls = swarm(kit, total, ball);
      let shown = -1;
      const glow = kit.halo("#FF9D7A", 1);
      glow.userData.lift = -1;
      return {
        balls,
        glow,
        show(a: number, [x, y, z]: V3, t: number, visible = true) {
          balls.mesh.visible = glow.visible = visible;
          if (!visible) return;
          const reach = Math.hypot(...spots[Math.max(0, a - 1)]);
          if (a !== shown) {
            shown = a;
            for (let i = 0; i < a; i++)
              balls.paint(
                i,
                kinds[i] || (a < 4 && i === 0) ? NUC.proton : NUC.neutron,
                a > 4 ? depthLight(spots[i], reach) : 1,
              );
          }
          const c = Math.cos(t * 0.3);
          const s = Math.sin(t * 0.3);
          // Small nuclei are drawn larger, so they can be seen well.
          const size = a < 20 ? 1.45 : 1;
          for (let i = 0; i < total; i++) {
            const [u, v, w] = spots[i];
            balls.put(
              i,
              x + (u * c + w * s) * ball * size,
              y + v * ball * size,
              z + (w * c - u * s) * ball * size,
              i < a ? size : 0,
            );
          }
          glow.position.set(x, y, z);
          glow.scale.setScalar((reach + 1) * ball * 4.4 * size);
          glow.material.opacity = 0.5;
        },
        radius: (a: number) =>
          (Math.hypot(...spots[Math.max(0, a - 1)]) + 1) *
          ball *
          (a < 20 ? 1.45 : 1),
      };
    };

    if (mode === "walk") {
      for (const [z, a] of FLAGS) {
        const y = py(bindingPerNucleon(a));
        kit.ion("", "#EAF6FF", 0.05).position.set(px(a), y + 0.03, 0.2);
        kit.label(isotope(z, a), [px(a), y - 0.36, 0.2]);
      }
      const one = drop();
      const stem = kit.box(
        [0.02, 1, 0.02],
        new THREE.MeshBasicMaterial({ color: NUC.energy }),
        [0, 0, 0],
      );
      stem.userData.lift = 1;
      const tag = kit.group([0, 0, 0]);
      const text = kit.label("", [0, 0, 0], { parent: tag, tone: NUC.energy });
      return ({ t, v }) => {
        const a = Math.max(2, Math.round(v.a));
        const e = bindingPerNucleon(v.a);
        const r = one.radius(a);
        const x = px(v.a);
        const foot = py(e) + 0.05;
        const y = foot + 0.22 + r;
        one.show(a, [x, y, 0.2], t);
        stem.position.set(x, foot + 0.12, 0.2);
        stem.scale.y = 0.24;
        tag.position.set(x, y + r + 0.24, 0.2);
        text(
          `${isotope(Math.max(1, stableProtons(a)), a)}: ${num(e, 2)} MeV per nucleon`,
        );
      };
    }
    const flash = burst(kit, NUC.energy, 1.5, 16);
    const word = kit.label("", [0, 4.55, 0], { tone: NUC.energy });
    const drops = [drop(), drop(), drop()];
    const fusion = mode === "fusion";
    const [first, second, last] = fusion ? [2, 3, 4] : [120, 120, 240];
    return ({ t }) => {
      const s = wrap(t * 0.12) * 8.3;
      const u = smooth(s, 1.6, 4.2);
      const spot = (a: number): V3 => [
        px(a),
        py(bindingPerNucleon(a)) + 0.15 + drops[0].radius(a),
        0.25,
      ];
      if (fusion) {
        // The two light nuclei meet, and helium jumps up the steep slope.
        const top = spot(last);
        top[0] += 0.42;
        const meet: V3 = [px(3) + 0.75, 1.3, 0.8];
        const a = spot(first);
        const b: V3 = [px(3) + 1.9, 1.35, 0.8];
        const near = smooth(s, 0.8, 2.2);
        const up = smooth(s, 2.3, 4);
        const at = (from: V3, side: number): V3 => [
          from[0] + (meet[0] + side - from[0]) * near,
          from[1] + (meet[1] - from[1]) * near,
          0.8,
        ];
        drops[0].show(
          first,
          at([a[0] - 0.35, a[1] + 0.2, 0.8], -0.14),
          t,
          s < 2.3,
        );
        drops[1].show(second, at(b, 0.14), t, s < 2.3);
        drops[2].show(
          last,
          [
            meet[0] + (top[0] - meet[0]) * up,
            meet[1] + (top[1] - meet[1]) * up,
            0.7,
          ],
          t,
          s >= 2.3,
        );
        flash(meet, (s - 2.3) / 1.4);
        word(
          s < 2.3 ? "²H + ³H" : "⁴He stands much higher: energy is released",
        );
        return;
      }
      const low = spot(last);
      const high = spot(first);
      drops[2].show(last, low, t, s < 1.6);
      for (const [k, side] of [
        [0, -1],
        [1, 1],
      ] as const) {
        const p: V3 = [
          low[0] +
            (high[0] + side * 0.62 - low[0]) * u -
            (k ? 0.3 : 0.62) * (1 - u) * (s > 1.6 ? 1 : 0),
          low[1] +
            (high[1] - low[1]) * u +
            Math.sin(Math.PI * u) * 0.5 * (k ? 1 : 0.4),
          0.25 + (k ? 0.1 : 0),
        ];
        drops[k].show(first, p, t, s >= 1.6);
      }
      flash(low, (s - 1.6) / 1.5);
      word(
        s < 1.6
          ? "One heavy nucleus, A = 240"
          : "Two fragments, A = 120: both stand higher",
      );
    };
  },
};

export default function BindingCurve() {
  return <Stage lab={lab} />;
}
