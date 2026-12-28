"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond, grow } from "../../biomolecules/3d-models/mol";
import type { Kit } from "../../electrochemistry/3d-models/kit";
import type * as THREE from "three";
import { DIRS, M } from "../../inorganic/3d-models/complex";
import {
  ATOM,
  NEW,
  processLab,
  reaction,
  stand,
} from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
/** M–C–O drawn in a straight line from the metal. */
function carbonyl(
  kit: Kit,
  parent: THREE.Object3D,
  from: V3,
  dir: V3,
  size = 1,
) {
  const far = (n: number): V3 => [
    from[0] + dir[0] * n,
    from[1] + dir[1] * n,
    from[2] + dir[2] * n,
  ];
  kit.ion("C", ATOM.C, 0.21 * size, parent).position.set(...far(0.92 * size));
  kit.ion("O", ATOM.O, 0.21 * size, parent).position.set(...far(1.45 * size));
  bond(kit, parent, "#94A0AF", 0.05).set(from, far(0.92 * size));
  bond(kit, parent, "#94A0AF", 0.045).set(
    far(0.92 * size),
    far(1.45 * size),
    true,
    true,
  );
}
const unit = (x: number, y: number, z: number): V3 => {
  const n = Math.hypot(x, y, z);
  return [x / n, y / n, z / n];
};

export const lab = processLab({
  title: "Metal Carbonyls and Synergic Bonding",
  badge: "10.1, 10.2 · Ni, Fe, Cr, Mn, Co WITH CO",
  view: { position: [0.1, 3.2, 9.2], target: [0, 2.1, 0] },
  modes: [
    reaction({
      ...none,
      final: 3,
      id: "synergic",
      label: "Synergic bonding",
      steps: [
        {
          f: 0,
          title: "A metal atom and carbon monoxide",
          text: "Carbon has a lone pair, in yellow. The metal has filled d orbitals, in purple. CO also has empty antibonding orbitals, drawn as pale lobes.",
        },
        {
          f: 1,
          title: "σ bond: carbon gives",
          text: "The lone pair on carbon moves into an empty orbital of the metal.",
          equation: "M ← CO",
        },
        {
          f: 2,
          title: "π bond: the metal gives back",
          text: "Electrons from a filled metal d orbital move into the empty lobes of CO. This is back bonding.",
          equation: "M → CO",
        },
        {
          f: 3,
          title: "Each bond helps the other",
          text: "The more carbon gives, the more the metal can give back. The M–C bond becomes shorter and stronger, while the C–O bond becomes weaker.",
          equation: "M ⇄ CO, synergic bonding",
        },
      ],
      legend: [
        ["#5E8F54", "Metal"],
        [ATOM.C, "Carbon"],
        [ATOM.O, "Oxygen"],
        ["#FACC15", "σ electrons"],
        ["#8B3FD9", "π electrons"],
      ],
      takeaway:
        "Giving in both directions makes the metal–CO bond very strong. CN⁻ and NO bond in the same way.",
      extra(kit) {
        const y = 2.25;
        const metal = kit.group([-1.7, y, 0]);
        kit.ion("M", M.Ni[1], 0.55, metal);
        const carbon = kit.ion("C", ATOM.C, 0.42);
        const oxygen = kit.ion("O", ATOM.O, 0.42);
        const main = bond(kit, undefined, NEW, 0.08);
        const extra = bond(kit, undefined, "#8B3FD9", 0.05);
        const co = [
          bond(kit, undefined, "#94A0AF", 0.07),
          bond(kit, undefined, "#94A0AF", 0.07),
        ];
        const lobe = (
          color: string,
          opacity: number,
          tilt: number,
          parent?: THREE.Object3D,
        ) => {
          const mesh = kit.ion("", color, 0.3, parent);
          const ball = mesh.children[0] as THREE.Mesh;
          ball.material = kit.material(color, { opacity });
          mesh.scale.set(0.85, 1.55, 0.85);
          mesh.rotation.z = tilt;
          return mesh;
        };
        [1, -1].forEach((side) => {
          const mesh = lobe("#B58BE8", 0.7, -side * 0.75);
          mesh.position.set(-1.12, y + side * 0.72, 0);
        });
        const empty = [1, -1].map((side) => lobe("#D9C8F2", 0.5, side * 0.6));
        const sigma = [0, 1].map(() => kit.ion("", "#FACC15", 0.12));
        const pi = Array.from({ length: 4 }, () =>
          kit.ion("", "#8B3FD9", 0.11),
        );
        kit.label("Lone pair", [0.15, y - 0.75, 0.4], {
          steps: [0],
          tone: "#FACC15",
        });
        kit.label("Filled d orbital", [-2.1, y + 1.45, 0.2], {
          steps: [0, 2],
          tone: "#8B3FD9",
        });
        kit.label("Empty orbital of CO", [1.3, y + 1.45, 0.2], {
          steps: [0, 2],
          tone: "#8B3FD9",
        });
        return ({ t }, u) => {
          const near = smooth(u, 0.1, 1);
          const strong = smooth(u, 2.1, 3);
          const cx = 1.05 - near * 0.55 - strong * 0.2;
          const ox = cx + 1.25 + strong * 0.22;
          carbon.position.set(cx, y, 0);
          oxygen.position.set(ox, y, 0);
          main.set(metal.position, carbon.position, u > 0.8);
          extra.set([-1.7, y + 0.2, 0], [cx, y + 0.2, 0], u > 1.85);
          co[0].set(carbon.position, oxygen.position, true, true);
          co[1].set([cx, y + 0.21, 0], [ox, y + 0.21, 0], strong < 0.5);
          empty.forEach((mesh, i) =>
            mesh.position.set(cx + 0.12, y + (i ? -1 : 1) * 0.72, 0),
          );
          sigma.forEach((ball, i) => {
            const loop =
              u > 2.4 ? smooth(wrap(t * 0.45), 0, 0.7) : smooth(u, 0.35, 1);
            ball.position.set(
              cx - 0.55 - loop * (cx + 0.75),
              y + (i ? 0.1 : -0.1),
              0.5,
            );
          });
          pi.forEach((ball, i) => {
            const side = i < 2 ? 1 : -1;
            const loop =
              u > 2.4
                ? smooth(wrap(t * 0.45 + 0.4), 0, 0.7)
                : smooth(u, 1.15, 1.95);
            const x = -1.12 + loop * (cx + 1.24) + (i % 2 ? 0.12 : -0.12);
            ball.position.set(
              x,
              y + side * (0.74 + 0.22 * Math.sin(loop * Math.PI)),
              0.42,
            );
          });
        };
      },
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "simple",
      label: "Ni, Fe and Cr carbonyls",
      steps: [
        {
          f: 0,
          title: "One metal atom in each",
          text: "In every carbonyl, carbon is the atom joined to the metal. The metal has oxidation number 0.",
        },
        {
          f: 1,
          title: "Three shapes",
          text: "Four CO groups give a tetrahedron, five give a trigonal bipyramid and six give an octahedron.",
        },
      ],
      legend: [
        [M.Ni[1], "Nickel"],
        [M.Fe[1], "Iron"],
        [M.Cr[1], "Chromium"],
        [ATOM.C, "Carbon"],
        [ATOM.O, "Oxygen"],
      ],
      takeaway:
        "Ni(CO)₄ tetrahedral, Fe(CO)₅ trigonal bipyramidal, Cr(CO)₆ octahedral.",
      extra(kit) {
        const groups = [
          { metal: M.Ni, dirs: DIRS.tetra, name: "Ni(CO)₄", x: -2.75 },
          { metal: M.Fe, dirs: DIRS.trigonal, name: "Fe(CO)₅", x: 0 },
          { metal: M.Cr, dirs: DIRS.octa, name: "Cr(CO)₆", x: 2.75 },
        ].map(({ metal, dirs, name, x }) => {
          const group = kit.group([x, 2.3, 0]);
          kit.ion(metal[0], metal[1], 0.36, group);
          dirs.forEach((dir) =>
            carbonyl(kit, group, [0, 0, 0], dir as V3, 0.8),
          );
          stand(kit, x, name, undefined, 1.15);
          return group;
        });
        return ({ t }) =>
          groups.forEach((group, i) =>
            group.rotation.set(
              0.38,
              0.5 + Math.sin(t * 0.5 + i * 0.4) * 0.45,
              0,
            ),
          );
      },
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "double",
      label: "Mn₂ and Co₂ carbonyls",
      steps: [
        {
          f: 0,
          title: "Mn₂(CO)₁₀",
          text: "Two Mn(CO)₅ units, each a square pyramid, are joined by a green Mn–Mn bond. No CO is shared.",
        },
        {
          f: 1,
          title: "Co₂(CO)₈",
          text: "Two cobalt atoms are joined to each other. Two CO groups form bridges, so each of them bonds to both cobalt atoms.",
        },
      ],
      legend: [
        [M.Mn[1], "Manganese"],
        [M.Co[1], "Cobalt"],
        [ATOM.C, "Carbon"],
        [ATOM.O, "Oxygen"],
        [NEW, "Metal–metal bond"],
      ],
      takeaway:
        "Some carbonyls have a metal–metal bond. CO can also act as a bridge between two metals.",
      extra(kit) {
        const mn = kit.group([-2.05, 2.25, 0]);
        const co = kit.group([2.15, 2.25, 0]);
        const size = 0.8;
        for (const side of [-1, 1]) {
          const x = side * 0.62;
          kit.ion("Mn", M.Mn[1], 0.33, mn).position.set(x, 0, 0);
          carbonyl(kit, mn, [x, 0, 0], [side, 0, 0], size * 0.88);
          for (let i = 0; i < 4; i++) {
            const angle = (i * Math.PI) / 2 + (side > 0 ? Math.PI / 4 : 0);
            carbonyl(
              kit,
              mn,
              [x, 0, 0],
              unit(side * 0.12, Math.cos(angle), Math.sin(angle)),
              size,
            );
          }
          kit.ion("Co", M.Co[1], 0.33, co).position.set(x * 0.95, 0, 0);
          for (const angle of [0, 2.1, -2.1])
            carbonyl(
              kit,
              co,
              [x * 0.95, 0, 0],
              unit(
                side * 0.85,
                Math.sin(angle) * 0.85,
                -Math.cos(angle) * 0.85,
              ),
              size,
            );
          // Two bridges in front.
          const c: V3 = [0, side * 0.62, 0.62];
          const o: V3 = [0, side * 1.02, 1.0];
          kit.ion("C", ATOM.C, 0.19, co).position.set(...c);
          kit.ion("O", ATOM.O, 0.19, co).position.set(...o);
          bond(kit, co, "#94A0AF", 0.045).set(c, o, true, true);
          for (const metal of [-0.59, 0.59])
            bond(kit, co, "#94A0AF", 0.05).set([metal, 0, 0], c);
        }
        bond(kit, mn, NEW, 0.08).set([-0.62, 0, 0], [0.62, 0, 0]);
        bond(kit, co, NEW, 0.08).set([-0.59, 0, 0], [0.59, 0, 0]);
        kit.label("Mn₂(CO)₁₀", [-2.05, 0.3, 0.6], { tone: M.Mn[1] });
        kit.label("Co₂(CO)₈", [2.15, 0.3, 0.6], { tone: M.Co[1] });
        return ({ t }, u) => {
          mn.rotation.set(0.25, 0.25 + Math.sin(t * 0.5) * 0.35, 0);
          co.rotation.set(0.25, -0.2 + Math.sin(t * 0.5) * 0.35, 0);
          grow(mn, u < 0.5 ? 1.05 : 0.92);
          grow(co, u < 0.5 ? 0.92 : 1.05);
        };
      },
    }),
  ],
});

export default function MetalCarbonyls() {
  return <Stage lab={lab} about={ABOUT["metal-carbonyls"]} />;
}
