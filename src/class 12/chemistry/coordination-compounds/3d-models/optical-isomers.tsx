"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { ARM, DIRS, LIG, M, model } from "../../inorganic/3d-models/complex";
import { NEW, processLab, reaction } from "../../organic/3d-models/shapes";

const GHOST = "#E9A20B";
interface Pair {
  id: string;
  label: string;
  ligands: (typeof LIG)[keyof typeof LIG][];
  rings: [number, number][];
  match: boolean;
  steps: [string, string, string?][];
  takeaway: string;
}
const flip = ([x, y, z]: V3): V3 => [-x, y, z];

/** A complex and its mirror image. The image then tries to cover the original. */
const mirror = ({ id, label, ligands, rings, match, steps, takeaway }: Pair) =>
  reaction({
    id,
    label,
    final: 3,
    atoms: {},
    links: [],
    steps: steps.map(([title, text, equation], f) => ({
      f,
      title,
      text,
      equation,
    })),
    legend: [
      [M.Co[1], "Cobalt"],
      [LIG.N[1], "Nitrogen of en"],
      [ARM, "Carbon arm of en"],
      ...(ligands.some(([text]) => text === "Cl")
        ? [[LIG.Cl[1], "Chloride"] as [string, string]]
        : []),
      [GHOST, "Bonds and arms of the mirror image"],
    ],
    takeaway,
    extra(kit) {
      const left = model(kit, {
        metal: M.Co,
        ligands,
        dirs: DIRS.octa,
        rings,
        place: [-1.95, 2.3, 0],
      });
      const right = model(kit, {
        metal: M.Co,
        ligands,
        dirs: DIRS.octa.map((dir) => flip(dir as V3)),
        rings,
        place: [1.95, 2.3, 0],
        stick: GHOST,
        arm: "#C99A2E",
      });
      const glass = kit.box(
        [0.05, 3.7, 2.6],
        kit.material("#9BC7E8", { opacity: 0.34 }),
        [0, 2.1, 0],
      );
      kit.label("Mirror", [0, 4.15, 0], { steps: [0], tone: "#5CA9DA" });
      kit.label("Original", [-1.95, 0.35, 0.6], {
        steps: [0, 1],
        tone: "#64748B",
      });
      kit.label("Mirror image", [1.95, 0.35, 0.6], {
        steps: [0, 1],
        tone: GHOST,
      });
      kit.label(match ? "They match" : "They do not match", [0, 0.35, 0.6], {
        steps: [3],
        tone: match ? NEW : "#C0222E",
      });
      return ({ t }, u) => {
        const base = 0.5 + Math.sin(t * 0.4) * 0.16 * (1 - smooth(u, 1.5, 2));
        const spin = smooth(u, 0.2, 1) * (match ? 0.5 : 1) * Math.PI;
        const meet = smooth(u, 1.2, 2);
        left.group.position.x = -1.95 + 1.95 * meet;
        right.group.position.x = 1.95 - 1.95 * meet;
        left.group.rotation.set(0.42, base, 0);
        // Turned half way round, the image has its best chance to fit.
        right.group.rotation.set(
          0.42,
          -base * (1 - smooth(u, 0.2, 1)) + smooth(u, 0.2, 1) * base + spin,
          0,
        );
        const late = smooth(u, 2.1, 2.9) * 0.9;
        left.group.rotation.y += late * Math.sin(t * 0.8) * 0.8;
        right.group.rotation.y += late * Math.sin(t * 0.8) * 0.8;
        glass.visible = u < 0.4;
      };
    },
  });

export const lab = processLab({
  title: "Optical Isomers of Complexes",
  badge: "7.3 · MIRROR IMAGES",
  view: { position: [0.1, 3.2, 9.4], target: [0, 2.15, 0] },
  modes: [
    mirror({
      id: "tris",
      label: "[Co(en)₃]³⁺",
      ligands: Array(6).fill(LIG.N),
      rings: [
        [0, 2],
        [4, 1],
        [3, 5],
      ],
      match: false,
      steps: [
        [
          "A complex and its mirror image",
          "Three en ligands wrap around cobalt like the blades of a propeller. In the mirror the blades twist the other way.",
          "[Co(en)₃]³⁺",
        ],
        [
          "Turn the mirror image",
          "We turn it to see if it can become the same as the original.",
        ],
        [
          "Place one on the other",
          "The nitrogen atoms fall on each other, but look at the grey arms.",
        ],
        [
          "They cannot be superimposed",
          "The arms lie in different places. The two forms are enantiomers. One turns polarised light to the right, the other to the left.",
          "d-isomer and l-isomer",
        ],
      ],
      takeaway:
        "M(AA)₃ complexes are optically active, like left and right hands.",
    }),
    mirror({
      id: "cis",
      label: "cis-[Co(en)₂Cl₂]⁺",
      ligands: [LIG.Cl, LIG.N, LIG.Cl, LIG.N, LIG.N, LIG.N],
      rings: [
        [4, 1],
        [3, 5],
      ],
      match: false,
      steps: [
        [
          "Cis form and its mirror image",
          "The two green chlorides are next to each other.",
          "cis-[Co(en)₂Cl₂]⁺",
        ],
        [
          "Turn the mirror image",
          "We look for a position where every part agrees.",
        ],
        ["Place one on the other", "Some atoms fit but others do not."],
        [
          "They cannot be superimposed",
          "The cis isomer has no plane of symmetry, so it is optically active.",
        ],
      ],
      takeaway:
        "cis-M(AA)₂b₂ is optically active. cis-[RhCl₂(en)₂]⁺ behaves the same way.",
    }),
    mirror({
      id: "trans",
      label: "trans-[Co(en)₂Cl₂]⁺",
      ligands: [LIG.Cl, LIG.Cl, LIG.N, LIG.N, LIG.N, LIG.N],
      rings: [
        [2, 4],
        [3, 5],
      ],
      match: true,
      steps: [
        [
          "Trans form and its mirror image",
          "The chlorides are on opposite sides, above and below.",
          "trans-[Co(en)₂Cl₂]⁺",
        ],
        ["Turn the mirror image", "A small turn is enough this time."],
        [
          "Place one on the other",
          "Every atom and every arm falls on its partner.",
        ],
        [
          "They are the same molecule",
          "The trans isomer has a plane of symmetry, so it is optically inactive.",
        ],
      ],
      takeaway:
        "If a complex can be cut into two equal mirror halves, it is not optically active.",
    }),
  ],
});

export default function OpticalIsomers() {
  return <Stage lab={lab} about={ABOUT["optical-isomers"]} />;
}
