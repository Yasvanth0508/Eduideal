"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { blob } from "../../inorganic/3d-models/orbitals";
import { METAL, processLab, reaction } from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const IRON = "#8493A8";
const CARBON = "#2B2F36";

export const lab = processLab({
  title: "Interstitial Compounds and Alloys",
  badge: "8.2, 8.3 · ATOMS IN A METAL",
  view: { position: [1.2, 3.9, 9], target: [0, 1.85, 0] },
  controls: [
    {
      id: "size",
      label: "Size difference between the metals",
      unit: "%",
      min: 0,
      max: 40,
      step: 1,
      initial: 0,
      modes: ["alloy"],
    },
  ],
  readouts: ({ size }, mode) =>
    mode === "alloy"
      ? [
          ["Size difference", `${Math.round(size)} %`],
          ["Alloy", size <= 15 ? "Forms: uniform solid" : "Does not form well"],
        ]
      : [],
  modes: [
    reaction({
      ...none,
      final: 3,
      id: "holes",
      label: "Small atoms in the holes",
      steps: [
        {
          f: 0,
          title: "A pure metal has holes",
          text: "Metal atoms are stacked in regular layers. Small empty spaces, called interstitial voids, are left between them.",
        },
        {
          f: 1,
          title: "Push it: the layers slide",
          text: "In a pure metal one layer slips over the next quite easily, so the metal bends.",
        },
        {
          f: 2,
          title: "Drop small atoms into the holes",
          text: "H, C, N or B atoms are small enough to fit inside. The black balls here are carbon.",
          equation: "Examples: TiC, Mn₄N, Fe₃H, TiH₁.₇",
        },
        {
          f: 3,
          title: "Push again: the layers are locked",
          text: "The trapped atoms block the layers. The solid is much harder and has a higher melting point than the pure metal.",
        },
      ],
      legend: [
        [IRON, "Metal atom"],
        [CARBON, "Small atom: H, C, N or B"],
        ["#C0222E", "Push"],
      ],
      takeaway:
        "Interstitial compounds are very hard, keep metallic conductivity, are chemically inert and have no fixed formula.",
      extra(kit) {
        const layers = [0, 1, 2].map((row) => {
          const layer = kit.group([0, 0.55 + row * 0.98, 0]);
          for (let x = 0; x < 5; x++)
            for (let z = 0; z < 2; z++)
              kit
                .ion("", IRON, 0.49, layer)
                .position.set((x - 2) * 1.02, 0, (z - 0.5) * 1.02);
          return layer;
        });
        const small = Array.from({ length: 8 }, (_, i) => {
          const home: V3 = [
            ((i % 4) - 1.5) * 1.02,
            1.04 + Math.floor(i / 4) * 0.98,
            0.32,
          ];
          return { ball: kit.ion("C", CARBON, 0.24), home };
        });
        const push = kit.group([-4, 2.51, 0]);
        const arrow = kit.arrow([0, 0, 0], [1.1, 0, 0], "#C0222E", 0.09);
        push.add(arrow);
        return ({ t }, u) => {
          const first = smooth(u, 0.15, 0.95) * (1 - smooth(u, 1.1, 1.6));
          const second = smooth(u, 2.2, 2.9);
          layers[2].position.x = first * 0.98 + second * 0.03 * Math.sin(t * 9);
          layers[1].position.x = first * 0.3;
          push.visible = first > 0.05 || second > 0.05;
          push.position.x =
            -4 + first * 0.9 + second * (0.06 + 0.06 * Math.sin(t * 5));
          small.forEach(({ ball, home }, i) => {
            const go = smooth(u, 1.45 + (i % 4) * 0.05, 1.95);
            grow(ball, u > 1.3 ? 1 : 0);
            ball.position.set(
              home[0],
              home[1] + (1 - go) * (3.1 - home[1] + 1.3),
              home[2] + (1 - go) * 0.6,
            );
          });
        };
      },
    }),
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "alloy",
      label: "Mixing two metals",
      view: { position: [0.7, 3.6, 10.2], target: [0, 2.15, 0] },
      steps: [
        {
          f: 0,
          title: "One metal only",
          text: "All atoms are the same size and stand in even rows.",
          set: { size: 0 },
        },
        {
          f: 1,
          title: "A similar metal fits in",
          text: "Some copper atoms are replaced by zinc atoms that are 7 % larger. The rows stay in place, so the mix is uniform.",
          equation: "Brass = Cu + Zn",
          set: { size: 7 },
        },
        {
          f: 2,
          title: "Too different: the rows break",
          text: "Beyond 15 % the new atoms push their neighbours out of place, and the metals do not mix evenly. Try the slider.",
          set: { size: 35 },
        },
      ],
      legend: [
        [METAL.Cu, "First metal"],
        ["#71839B", "Second metal"],
      ],
      takeaway:
        "Alloys form when the metallic radii differ by 15 % or less. Transition metals are close in size, so they mix easily.",
      extra(kit) {
        const swaps = [2, 9, 12, 19, 21];
        const balls = Array.from({ length: 24 }, (_, i) => {
          const home: V3 = [
            ((i % 6) - 2.5) * 1.0,
            0.6 + Math.floor(i / 6) * 1.0,
            0,
          ];
          const other = swaps.includes(i);
          return {
            home,
            other,
            old: blob(kit, "", METAL.Cu, 0.48, home),
            fresh: other ? blob(kit, "", "#71839B", 0.48, home) : null,
          };
        });
        const guests = balls.filter(({ other }) => other);
        return ({ t, v }, u) => {
          const swapped = smooth(u, 0.2, 0.9);
          const extra = v.size / 100;
          const upset = Math.max(0, v.size - 15) / 25;
          balls.forEach(({ home, old, fresh }, i) => {
            let [x, y] = home;
            const z = home[2] + (noise(i, 8) - 0.5) * 1.3 * upset;
            for (const guest of guests) {
              const dx = home[0] - guest.home[0];
              const dy = home[1] - guest.home[1];
              const far = Math.hypot(dx, dy);
              if (far < 0.1 || far > 2.3) continue;
              const shove = (extra * 0.42 * swapped) / (far * far);
              x += (dx / far) * shove;
              y += (dy / far) * shove;
            }
            const shake = upset * 0.02 * Math.sin(t * 7 + i);
            old.group.position.set(x + shake, y, z);
            fresh?.group.position.set(x + shake, y, z);
            old.set(fresh ? Math.max(0.001, 0.48 * (1 - swapped)) : 0.48);
            old.group.visible = !fresh || swapped < 0.98;
            fresh?.set(Math.max(0.001, 0.48 * swapped * (1 + extra)));
          });
        };
      },
    }),
  ],
});

export default function InterstitialsAlloys() {
  return <Stage lab={lab} about={ABOUT["interstitials-alloys"]} />;
}
