"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { ATOM, atom, bond, halo, smooth } from "./mol";

// Corners of a regular tetrahedron in the Fischer view: vertical groups point
// away from the viewer and horizontal groups point towards the viewer.
const A = 0.8165;
const B = 0.5774;
const TOP: V3 = [0, A, -B];
const BOTTOM: V3 = [0, -A, -B];
const LEFT: V3 = [-A, 0, B];
const RIGHT: V3 = [A, 0, B];
const ARM = 1.3;
const Y = 2.5;

export const lab: Lab = {
  title: "Mirror-Image Amino Acids",
  badge: "5.8 · OPTICAL ACTIVITY",
  view: { position: [1, 3.7, 10], target: [0, 2.4, 0] },
  controls: [
    {
      id: "slide",
      label: "Slide D onto L",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: (v, mode) => [
    [
      "Groups on the α-carbon",
      mode === "alanine" ? "4 different" : "2 the same (H, H)",
    ],
    [
      "Do they match?",
      v.slide < 90
        ? "Slide to test"
        : mode === "alanine"
          ? "No"
          : "Yes, exactly",
    ],
    ["Optically active", mode === "alanine" ? "Yes" : "No"],
  ],
  modes: [
    {
      id: "alanine",
      label: "Alanine",
      steps: [
        {
          title: "Four different groups",
          text: "The α-carbon of alanine holds COOH, NH₂, H and CH₃. Four different groups make this carbon chiral.",
          set: { slide: 0 },
        },
        {
          title: "Left hand, right hand",
          text: "The two molecules are mirror images. With COOH at the top, NH₂ on the left is the L form and NH₂ on the right is the D form.",
          set: { slide: 0 },
        },
        {
          title: "Try to stack them",
          text: "Turn the D form so that COOH and NH₂ line up. The other two groups are swapped, shown in red. No turn makes all four match.",
          set: { slide: 100 },
          view: { position: [-1, 3.5, 6.6], target: [-1.6, 2.4, 0] },
        },
        {
          title: "Nature uses the L form",
          text: "The amino acids in our proteins are nearly all L. Enzymes and receptors are shaped to fit that hand.",
          set: { slide: 0 },
        },
      ],
      legend: [
        [ATOM.C, "α-Carbon"],
        [ATOM.O, "COOH"],
        [ATOM.N, "NH₂"],
        [ATOM.R, "CH₃ side chain"],
        [ATOM.H, "Hydrogen"],
      ],
      takeaway:
        "L or D describes the arrangement. It does not tell you which way the compound rotates light.",
    },
    {
      id: "glycine",
      label: "Glycine",
      steps: [
        {
          title: "Two hydrogens",
          text: "In glycine the side chain R is just another hydrogen, so two of the four groups are the same.",
          set: { slide: 0 },
        },
        {
          title: "The mirror image matches",
          text: "Turn and slide the mirror image across. Every group lands on an identical group.",
          set: { slide: 100 },
          view: { position: [-1, 3.5, 6.6], target: [-1.6, 2.4, 0] },
        },
        {
          title: "The one exception",
          text: "Glycine and its mirror image are the same molecule. Of the amino acids in proteins, it is the only one that is not optically active.",
          set: { slide: 0 },
        },
      ],
      legend: [
        [ATOM.C, "α-Carbon"],
        [ATOM.O, "COOH"],
        [ATOM.N, "NH₂"],
        [ATOM.H, "Hydrogen"],
      ],
      takeaway: "No chiral carbon, no optical activity.",
    },
  ],
  build(kit, mode) {
    const chiral = mode === "alanine";
    const molecule = (mirrored: boolean) => {
      const group = kit.group([0, Y, 0]);
      atom(kit, "C", group, 0.27);
      const arms: [string, V3, string | undefined, number][] = [
        ["COOH", TOP, ATOM.O, 0.36],
        [
          chiral ? "CH₃" : "H",
          BOTTOM,
          chiral ? ATOM.R : undefined,
          chiral ? 0.32 : 0.2,
        ],
        ["NH₂", mirrored ? RIGHT : LEFT, ATOM.N, 0.32],
        ["H", mirrored ? LEFT : RIGHT, undefined, 0.2],
      ];
      const ends = arms.map(([text, way, color, radius]) => {
        const end = way.map((n) => n * ARM) as V3;
        atom(kit, text, group, radius, color).position.set(...end);
        bond(kit, group, "#94A0AF", 0.08).set([0, 0, 0], end);
        return end;
      });
      return { group, ends };
    };
    const left = molecule(false);
    const right = molecule(true);

    const mirror = kit.box(
      [0.04, 3.5, 2.6],
      kit.material("#9CC9EE", { opacity: 0.32 }),
      [0, 2.35, 0],
    );
    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(mirror.geometry),
      new THREE.LineBasicMaterial({ color: "#5C93BF" }),
    );
    frame.position.copy(mirror.position);
    kit.root.add(frame);
    kit.shadow(-2.1, 0, 3, 1.8);
    kit.shadow(2.1, 0, 3, 1.8);

    const tagLeft = kit.group([-2.1, 0.75, 0]);
    const tagRight = kit.group([2.1, 0.75, 0]);
    kit.label(chiral ? "L-Alanine" : "Glycine", [0, 0, 0], {
      parent: tagLeft,
      tone: ATOM.N,
    });
    kit.label(chiral ? "D-Alanine" : "Mirror image", [0, 0, 0], {
      parent: tagRight,
      tone: ATOM.N,
    });
    kit.label("Mirror", [0, 4.4, 0], { steps: [0, 1, 3] });
    const clash = [
      halo(kit, 0.62, left.group, COLORS.brand),
      halo(kit, 0.62, left.group, COLORS.brand),
    ];

    // Turning about the COOH bond brings the D form's NH₂ over the L form's NH₂.
    const axis = new THREE.Vector3(...TOP).normalize();
    const goal = new THREE.Vector3(...LEFT);
    const angle = [1, -1]
      .map((sign) => (sign * Math.PI * 2) / 3)
      .sort(
        (p, q) =>
          new THREE.Vector3(...RIGHT).applyAxisAngle(axis, p).distanceTo(goal) -
          new THREE.Vector3(...RIGHT).applyAxisAngle(axis, q).distanceTo(goal),
      )[0];

    return ({ t, v }) => {
      const u = smooth(v.slide / 100);
      const sway = Math.sin(t * 0.7) * 0.1 * (1 - u);
      left.group.position.x = -2.1;
      left.group.rotation.y = sway;
      right.group.position.set(
        2.1 - 3.85 * u,
        Y + 0.12 * u,
        Math.sin(u * Math.PI) * 1.4 + 0.42 * u,
      );
      right.group.quaternion.setFromAxisAngle(
        axis,
        angle * smooth(u, 0.15, 0.85),
      );
      if (u < 0.05) right.group.rotation.set(0, -sway, 0);
      tagRight.position.x = 2.1 - 3.6 * u;
      tagRight.position.y = 0.75 - 0.42 * u;
      const mismatch = chiral && u > 0.95;
      clash[0](left.ends[1], mismatch, t);
      clash[1](left.ends[3], mismatch, t);
    };
  },
};

export default function MirrorImages() {
  return <Stage lab={lab} about={ABOUT["mirror-images"]} />;
}
