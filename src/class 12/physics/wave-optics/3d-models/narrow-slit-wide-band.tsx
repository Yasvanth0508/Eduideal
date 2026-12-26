"use client";

import React from "react";
import { num, Stage, type Lab, type V3 } from "../../shared/lab";
import { beam, RAY, span, tag } from "../../shared/optics";
import { hue, plate, pool, screen } from "../../shared/ripples";
import { string } from "../../shared/waves";

const SLIT = 1.35;
const far = (m: number) => m * 1.65;
/** Distance of the first dark point on the bench, 1 unit = 10 mm. */
const first = (v: Record<string, number>, metres = v.D) =>
  (v.l * metres * 1e-4) / v.a;
const sinc = (x: number) => {
  const y = Math.PI * x;
  return Math.abs(y) < 1e-4 ? 1 : (Math.sin(y) / y) ** 2;
};
const lab: Lab = {
  title: "Narrow Slit, Wide Band",
  badge: "ω = 2λD/a",
  night: "lagoon",
  view: { position: [1, 4.6, 7.9], target: [0, 1, -0.1] },
  controls: [
    {
      id: "a",
      label: "Width of the slit a",
      unit: "mm",
      min: 0.06,
      max: 0.4,
      step: 0.01,
      initial: 0.2,
      display: (value) => num(value, 2),
    },
    {
      id: "l",
      label: "Wavelength λ",
      unit: "nm",
      min: 420,
      max: 690,
      step: 10,
      initial: 650,
    },
    {
      id: "D",
      label: "Distance of the screen D",
      unit: "m",
      min: 1,
      max: 2,
      step: 0.05,
      initial: 2,
      display: (value) => num(value, 2),
    },
  ],
  readouts: (v, mode) => [
    ["Central maximum 2λD/a", `${num(20 * first(v), 1)} mm`],
    ["Angular width 2λ/a", `${num((v.l * 2e-3) / v.a, 1)} × 10⁻³ rad`],
    mode === "compare"
      ? ["Fringe width of the double slit", `${num(10 * first(v), 1)} mm`]
      : ["First dark point from the centre", `${num(10 * first(v), 1)} mm`],
  ],
  modes: [
    {
      id: "slit",
      label: "Single slit",
      steps: [
        {
          title: "One slit, many bands",
          text: "A laser shines through one narrow slit. On the screen there is a wide bright band in the middle. Weaker bands follow on both sides, with dark points between them.",
          equation: "Dark: a sin θ = nλ",
          set: { a: 0.2, l: 650, D: 2 },
        },
        {
          title: "Close the slit",
          text: "Make the slit narrower. We expect a narrow spot, but the opposite happens: the light spreads out and the middle band becomes wider.",
          equation: "ω = 2λD/a",
          set: { a: 0.08, l: 650, D: 2 },
        },
        {
          title: "Open the slit",
          text: "With a wide slit the light goes nearly straight on. The band becomes a sharp spot, just as ray optics says.",
          set: { a: 0.4, l: 650, D: 2 },
        },
        {
          title: "Blue light",
          text: "Blue light has a shorter wavelength than red light. It bends less and all bands are narrower.",
          equation: "ω ∝ λ",
          set: { a: 0.12, l: 450, D: 2 },
        },
      ],
      legend: [
        [RAY.red, "Light behind the slit"],
        [RAY.white, "Intensity on the screen"],
      ],
      takeaway:
        "A narrow slit gives a wide central maximum, a wide slit gives a narrow one.",
    },
    {
      id: "compare",
      label: "Single or double slit",
      view: { position: [1, 3.2, 10.2], target: [0, 2.35, 0] },
      steps: [
        {
          title: "Two patterns",
          text: "Above: two slits, interference. Below: one slit, diffraction. The distance of the two slits is as large as the width of the single slit.",
          set: { a: 0.14, l: 620, D: 2 },
        },
        {
          title: "Find the differences",
          text: "The double slit gives equal bright fringes. The single slit gives one wide, very bright band and weak bands beside it. The middle band is twice as wide as the others.",
          equation: "Equal peaks ↔ falling peaks",
          set: { a: 0.14, l: 620, D: 2 },
        },
        {
          title: "Look at x = λD/a",
          text: "At this place the double slit has a bright fringe, but the single slit has its first dark point. The same path difference λ has the opposite effect.",
          equation: "λ: bright for two slits, dark for one slit",
          set: { a: 0.14, l: 620, D: 2 },
        },
      ],
      legend: [
        [RAY.sun, "Double slit: interference"],
        [RAY.cyan, "Single slit: diffraction"],
      ],
      takeaway:
        "Interference: all maxima equal. Diffraction: maxima become weaker away from the centre.",
    },
  ],
  build(kit, mode) {
    const W = 6.8;
    if (mode === "compare") {
      const rows = [
        {
          y: 3.55,
          tone: RAY.sun,
          name: "Two slits",
          f: (x: number) => Math.cos(Math.PI * x) ** 2,
        },
        { y: 1.35, tone: RAY.cyan, name: "One slit", f: sinc },
      ].map((row) => {
        kit.label(row.name, [-2.75, row.y + 0.85, 0], { tone: row.tone });
        return {
          ...row,
          board: screen(kit, [W, 0.62], [0, row.y - 0.5, 0], {
            tone: row.tone,
          }),
          curve: string(kit, row.tone, 0.035),
        };
      });
      const mark = beam(kit, RAY.white, {
        parts: 1,
        radius: 0.012,
        heads: false,
      });
      const name = tag(kit, "x = λD/a", undefined, [2]);
      return ({ v, step }) => {
        const size = first(v);
        rows.forEach(({ y, f, board, curve }) => {
          board.paint((x) => f(x / size), size.toFixed(3));
          curve.draw(
            Array.from({ length: 261 }, (_, i): V3 => {
              const x = W * (i / 260 - 0.5);
              return [x, y + 0.05 + 0.95 * f(x / size), 0.05];
            }),
          );
        });
        mark(
          [
            [size, 0.4, 0.12],
            [size, 4.75, 0.12],
          ],
          step === 2,
        );
        name([size + 0.62, 2.5, 0.12]);
      };
    }

    const map = pool(kit, {
      width: W,
      depth: 4.7,
      at: [0, 0.05, -0.05],
      calm: 0.04,
      gain: 1.9,
      cols: 150,
      deep: "#061A22",
    });
    const blades = plate(kit, 3.2, 0.95, SLIT, "#CDB485");
    const board = screen(kit, [W, 0.9], [0, 0.6, 0]);
    const curve = string(kit, RAY.white, 0.035);
    const laser = kit.group([0, 0.42, 2.75]);
    const tube = kit.cylinder(
      0.17,
      0.75,
      kit.metal("#475569"),
      [0, 0, 0],
      laser,
    );
    tube.rotation.x = Math.PI / 2;
    const cap = kit.cylinder(
      0.12,
      0.1,
      kit.metal("#CBD5E1"),
      [0, 0, -0.42],
      laser,
    );
    cap.rotation.x = Math.PI / 2;
    const ray = beam(kit, "#FFFFFF", { parts: 1, radius: 0.03 });
    const edges = [0, 1].map(() =>
      beam(kit, "#FFFFFF", { parts: 1, radius: 0.012, halo: 0.12 }),
    );
    const bar = span(kit, RAY.white);
    const name = tag(kit, "ω");
    const slitName = tag(kit, "a");
    let painted = "";
    return ({ t, v }) => {
      const tone = hue(v.l);
      const wall = SLIT - far(v.D);
      const open = v.a * 1.5;
      const size = first(v);
      map.tint(tone);
      board.tint(tone);
      ray.tint(tone);
      edges.forEach((edge) => edge.tint(tone));
      const key = [size, wall, open, v.l].map((x) => x.toFixed(3)).join();
      if (key !== painted) {
        painted = key;
        // Light on the table: the pattern widens evenly on its way.
        map.solve(key, (x, z0, out) => {
          const z = z0 - 0.05;
          if (z < wall) return;
          out[2] = 0;
          if (z > SLIT) {
            out[0] = Math.abs(x) < 0.17 && z < 2.4 ? 0.62 : 0;
            return;
          }
          const part = (SLIT - z) / (SLIT - wall);
          const wide = Math.max(open * 0.55, size * part);
          out[0] = sinc(x / wide) ** 0.6 * (0.92 - 0.3 * part);
        });
        map.paint(0);
        board.group.position.z = wall - 0.06;
        board.paint((x) => sinc(x / size) ** 0.8, key);
        curve.draw(
          Array.from({ length: 261 }, (_, i): V3 => {
            const x = W * (i / 260 - 0.5);
            return [x, 1.2 + 1.35 * sinc(x / size), wall];
          }),
        );
      }
      blades([[-open / 2, open / 2]]);
      ray([
        [0, 0.42, 2.3],
        [0, 0.42, SLIT],
      ]);
      edges.forEach((edge, i) =>
        edge(
          [
            [0, 0.42, SLIT - 0.05],
            [(i ? 1 : -1) * size, 0.42, wall],
          ],
          size < 3.3,
        ),
      );
      bar([-size, 2.85, wall], [size, 2.85, wall], size < 3.4);
      name([0, 3.1, wall], size < 3.4);
      slitName([0, 1.16 + 0.02 * Math.sin(t * 2), SLIT]);
    };
  },
};

export default function NarrowSlitWideBand() {
  return <Stage lab={lab} />;
}
