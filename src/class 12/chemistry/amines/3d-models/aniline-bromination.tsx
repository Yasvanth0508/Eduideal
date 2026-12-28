"use client";

import React from "react";
import * as THREE from "three";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  noise,
  smooth,
  wrap,
  type Kit,
} from "../../electrochemistry/3d-models/kit";
import {
  reaction,
  processLab,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import { grow } from "../../biomolecules/3d-models/mol";
import { CHs, corner, Cs, Hs, protectedRoute, RING } from "./aniline";
import { at, ATOM, HUE, L, NEW } from "./bits";

const bromines: Record<string, Atom> = {};
const swaps: [string, string, string, string?][] = [];
// Each bromine molecule gives one Br to the ring. The other leaves as HBr.
(
  [
    [1, at(-3.1, 1.75), at(-3.85, 1.75), at(-3.5, 0.95), at(-2.95, 0.95)],
    [5, at(1.6, 1.75), at(2.35, 1.75), at(2.45, 1.75), at(1.92, 1.75)],
    [3, at(-3.1, -1.35), at(-3.85, -1.35), at(-3, -1.7), at(-2.45, -1.7)],
  ] as const
).forEach(([i, near, far, gone, hydrogen]) => {
  bromines[`E${i}`] = { text: "Br", r: 0.34, at: [near, corner(i, 1.95)] };
  bromines[`X${i}`] = { text: "Br", r: 0.34, at: [far, gone] };
  bromines[`h${i}`] = { text: "H", r: 0.15, at: [corner(i, 1.62), hydrogen] };
  swaps.push(
    [`E${i}`, `X${i}`, "10"],
    [`c${i}`, `E${i}`, "01", NEW],
    [`c${i}`, `h${i}`, "10"],
    [`h${i}`, `X${i}`, "01"],
  );
});
const top = corner(0, 1.95);

/** Beaker where the white solid settles. */
function precipitate(kit: Kit) {
  const X = 3.2;
  const { liquid } = kit.beaker([X, 0, 0], 0.95, 1.7, "#F0B25A", 1.2);
  const orange = new THREE.Color("#F0A03C");
  const clear = new THREE.Color("#DCEBF5");
  const white = kit.material("#F8FAFC", { roughness: 0.7 });
  const flakes = Array.from({ length: 14 }, () =>
    kit.box([0.2, 0.12, 0.2], white, [X, 0, 0]),
  );
  kit.label("Bromine water", [X, 2.05, 0], { steps: [0], tone: HUE.Br });
  kit.label("White precipitate", [X, 2.05, 0], { steps: [1, 2] });
  return ({ t }: { t: number }, u: number) => {
    const made = smooth(u, 0.4, 1);
    // Bromine water loses its colour as the bromine is used up.
    liquid.setColor(orange.clone().lerp(clear, made), 0.34);
    flakes.forEach((flake, i) => {
      const angle = i * 2.4;
      const fall = smooth(u, 0.45 + 0.02 * i, 0.7 + 0.02 * i);
      const drift = (1 - fall) * (0.85 + 0.1 * Math.sin(t + i));
      flake.position.set(
        X + Math.cos(angle) * 0.62 * noise(i, 2),
        0.14 + (i % 3) * 0.1 + drift,
        Math.sin(angle) * 0.62 * noise(i, 3),
      );
      flake.rotation.set(wrap(i * 0.3), i, 0);
      grow(flake, made);
    });
  };
}

export const lab = processLab({
  title: "Bromination of Aniline",
  badge: "9.1–9.3 · ORTHO AND PARA",
  view: { position: [0.4, 3.2, 9.9], target: [0.2, 2.1, 0] },
  readouts: ({ go }, mode) =>
    mode === "direct"
      ? [["Bromine atoms on the ring", go > 60 ? "3" : "0"]]
      : [["Bromine atoms on the ring", go > 60 ? "1 · para" : "0"]],
  modes: [
    reaction({
      id: "direct",
      names: { "1:CH2N": "2,4,6-Tribromoaniline" },
      label: "Bromine water",
      final: 1,
      rings: [RING],
      atoms: {
        ...Cs,
        ...Hs([2, 4]),
        ...bromines,
        N: { text: "NH₂", color: ATOM.N, r: 0.4, at: [top] },
      } as Record<string, Atom>,
      links: [...CHs([2, 4]), ["c0", "N", "1"], ...swaps],
      glow: [
        ["c1", "10"],
        ["c3", "10"],
        ["c5", "10"],
      ],
      steps: [
        {
          f: 0,
          title: "–NH₂ switches on three places",
          text: "The –NH₂ group feeds electrons to the two ortho carbons and the para carbon, marked in gold. Three Br₂ molecules approach.",
        },
        {
          f: 1,
          title: "All three react at once",
          text: "Bromine replaces hydrogen at both ortho places and at para. The other bromine atoms leave as HBr.",
          equation: "C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr",
        },
        {
          f: 1,
          title: "A white solid appears",
          text: "2,4,6-Tribromoaniline does not dissolve in water, so it settles as a white precipitate. The bromine water also loses its colour.",
          view: { position: [1.4, 3, 9], target: [1, 2.05, 0] },
        },
      ],
      labels: [
        ["Ortho", ["c1", -0.55, 0.35], [0], "#E9A20B"],
        ["Ortho", ["c5", 0.6, 0.35], [0], "#E9A20B"],
        ["Para", ["c3", 0.65, -0.1], [0], "#E9A20B"],
        ["2", ["E1", -0.5, 0.2], [1, 2]],
        ["6", ["E5", 0.5, 0.2], [1, 2]],
        ["4", ["E3", 0.5, -0.1], [1, 2]],
      ],
      legend: [L.N, L.H, L.Br, L.ring, ["#FFC93C", "Active places"]],
      takeaway:
        "–NH₂ is ortho–para directing and strongly activating, so bromination does not stop at one.",
      extra: (kit) => precipitate(kit),
    }),
    reaction({
      id: "protected",
      label: "One bromine only",
      final: 3,
      rings: [RING],
      ...protectedRoute("Br"),
      steps: [
        {
          f: 0,
          title: "Calm the ring first",
          text: "To add only one bromine, –NH₂ is covered with a CH₃CO– group from acetic anhydride.",
          equation: "C₆H₅NH₂ + (CH₃CO)₂O",
        },
        {
          f: 1,
          title: "Acetanilide",
          text: "The nitrogen lone pair is now partly shared with C=O, so the ring is less active. The big group also blocks the ortho places.",
          equation: "C₆H₅–NH–CO–CH₃",
        },
        {
          f: 2,
          title: "Bromine goes to para",
          text: "One bromine enters opposite the bulky group. HBr leaves.",
          equation: "p-Bromoacetanilide",
        },
        {
          f: 3,
          title: "Remove the cover",
          text: "Hydrolysis with acid or alkali takes off the CH₃CO– group and gives –NH₂ back.",
          equation: "p-Bromoaniline",
        },
      ],
      labels: [
        ["Protecting group", ["Ac", 0.25, -0.68], [0, 1, 2], "#B4532A"],
        ["Para", ["E", 0.75, -0.05], [2, 3], HUE.Br],
        ["Free –NH₂", ["N", 0.1, 0.78], [3], NEW],
      ],
      legend: [L.N, L.H, L.Br, ["#B4532A", "CH₃CO– group"], L.ring],
      takeaway:
        "Protect, substitute, then hydrolyse. The main product is p-bromoaniline.",
    }),
  ],
});

export default function AnilineBromination() {
  return <Stage lab={lab} />;
}
