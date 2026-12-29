"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { bond, dots, grow, smooth } from "./mol";

interface Unit {
  at: V3;
  /** Index of the unit it is joined to. */
  to: number;
  branch?: boolean;
  level: number;
}
const LEVEL = ["#4F8FD9", "#47A878", "#D99A2B", "#B9649A"];

/** Lays a chain of units along a gentle curve and returns the last index. */
function chain(
  units: Unit[],
  from: number,
  start: V3,
  angle: number,
  bend: number,
  count: number,
  level: number,
  branch = false,
  depth = 0,
) {
  let [x, y, z] = start;
  let heading = angle;
  let previous = from;
  for (let i = 0; i < count; i++) {
    x += Math.cos(heading) * 0.62;
    y += Math.sin(heading) * 0.62;
    z += depth;
    heading += bend;
    units.push({
      at: [x, y, z],
      to: previous,
      branch: branch && i === 0,
      level,
    });
    previous = units.length - 1;
  }
  return previous;
}

function layout(mode: string): Unit[] {
  const units: Unit[] = [];
  if (mode === "amylose") {
    // Left-handed helix, six units to a turn.
    for (let i = 0; i < 21; i++) {
      const turn = (i / 6) * Math.PI * 2;
      units.push({
        at: [
          -3.3 + i * 0.33,
          2.3 + Math.cos(turn) * 0.95,
          -Math.sin(turn) * 0.95,
        ],
        to: i - 1,
        level: 0,
      });
    }
  } else if (mode === "cellulose") {
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 10; i++) {
        units.push({
          at: [-3.1 + i * 0.68, 1.3 + row * 0.95, 0],
          to: i ? units.length - 1 : -1,
          level: i % 2 ? 1 : 0,
        });
      }
    }
  } else if (mode === "amylopectin") {
    chain(units, -1, [-3.9, 1.6, 0], 0.05, 0.004, 12, 0);
    chain(units, 2, units[2].at, 1.05, -0.17, 7, 1, true, 0.05);
    chain(units, 7, units[7].at, 1.0, -0.19, 6, 1, true, -0.05);
  } else {
    // Glycogen: branches on branches, spreading in every direction.
    for (let arm = 0; arm < 4; arm++) {
      const angle = (arm / 4) * Math.PI * 2 + 0.5;
      const tilt = arm % 2 ? 0.16 : -0.16;
      const root = units.length;
      chain(units, arm ? 0 : -1, [0, 3.05, 0], angle, 0.06, 4, 0, false, tilt);
      const second = units.length;
      chain(
        units,
        root + 1,
        units[root + 1].at,
        angle + 1.0,
        -0.12,
        3,
        1,
        true,
        tilt * 1.4,
      );
      chain(
        units,
        root + 3,
        units[root + 3].at,
        angle - 0.85,
        0.1,
        2,
        2,
        true,
        -tilt,
      );
      chain(
        units,
        second + 1,
        units[second + 1].at,
        angle + 1.9,
        -0.1,
        2,
        3,
        true,
        tilt,
      );
    }
  }
  return units;
}

export const lab: Lab = {
  title: "Four Polymers of Glucose",
  badge: "4.1 – 4.4 · POLYSACCHARIDES",
  view: { position: [1.4, 3.8, 9.6], target: [0, 2.2, 0] },
  readouts: (_, mode) =>
    ({
      amylose: [
        ["Building unit", "α-D-glucose"],
        ["Links", "α, C-1 to C-4"],
        ["Job", "Energy store in plants"],
      ],
      amylopectin: [
        ["Building unit", "α-D-glucose"],
        ["Links", "C-1–C-4, branches C-1–C-6"],
        ["Job", "Energy store in plants"],
      ],
      cellulose: [
        ["Building unit", "β-D-glucose"],
        ["Links", "β, C-1 to C-4"],
        ["Job", "Plant cell walls"],
      ],
      glycogen: [
        ["Building unit", "α-D-glucose"],
        ["Links", "C-1–C-4, branches C-1–C-6"],
        ["Job", "Energy store in animals"],
      ],
    })[mode] as [string, string][],
  modes: [
    {
      id: "amylose",
      label: "Amylose",
      steps: [
        {
          title: "One long chain",
          text: "Each tile is one glucose unit. Amylose is an unbranched chain of 200 to 1000 units. It makes up 15–20% of starch.",
        },
        {
          title: "α links make it coil",
          text: "Every α link bends the chain the same way, so it winds into a helix with about six units in each turn.",
        },
        {
          title: "The iodine test",
          text: "Iodine slips into the hollow centre of the coil. This gives the deep blue colour of the starch test.",
        },
      ],
      legend: [
        [LEVEL[0], "Glucose unit"],
        ["#7C3AED", "Iodine"],
      ],
      takeaway: "Amylose: unbranched, α(1→4) links only.",
    },
    {
      id: "amylopectin",
      view: { position: [1.2, 4, 11], target: [0, 2.6, 0] },
      label: "Amylopectin",
      steps: [
        {
          title: "A main chain",
          text: "The main chain has the same C-1 to C-4 links as amylose. Amylopectin makes up 80–85% of starch.",
        },
        {
          title: "C-6 starts a branch",
          text: "The red links join C-1 of a new chain to C-6 of a unit in the main chain.",
        },
      ],
      legend: [
        [LEVEL[0], "Main chain"],
        [LEVEL[1], "Branches"],
        [COLORS.brand, "C-1 to C-6 link"],
      ],
      takeaway:
        "Starch = amylose + amylopectin. Real branches are about 24–30 units apart.",
    },
    {
      id: "cellulose",
      label: "Cellulose",
      steps: [
        {
          title: "β links keep it straight",
          text: "In cellulose every second glucose is turned over, shown by the two colours. The chain stays straight instead of coiling.",
        },
        {
          title: "Chains lock side by side",
          text: "Hydrogen bonds, shown as dots, hold neighbouring chains together. The bundle is strong enough for plant cell walls and cotton.",
        },
        {
          title: "Why we cannot digest it",
          text: "Human enzymes cut α links but not β links. Cellulose passes through as fibre.",
        },
      ],
      legend: [
        [LEVEL[0], "Glucose unit"],
        [LEVEL[1], "Turned-over unit"],
        ["#F2A93B", "Hydrogen bonds"],
      ],
      takeaway:
        "Changing the link from α to β turns a food store into a building material.",
    },
    {
      id: "glycogen",
      view: { position: [1.4, 4.6, 12.6], target: [0, 3.05, 0] },
      label: "Glycogen",
      steps: [
        {
          title: "Animal starch",
          text: "Glycogen is built like amylopectin but branches far more often, about every 8–12 units. It is stored in the liver and muscles.",
        },
        {
          title: "Many ends, quick energy",
          text: "Enzymes release glucose from the chain ends. More branches mean more ends, so glucose can be freed quickly.",
        },
      ],
      legend: [
        [LEVEL[0], "First chains"],
        [LEVEL[1], "Branches"],
        [LEVEL[2], "Outer branches"],
        [COLORS.brand, "C-1 to C-6 link"],
      ],
      takeaway:
        "Glycogen: the most branched. Branch spacing is shortened here so you can see it.",
    },
  ],
  build(kit, mode) {
    const units = layout(mode);
    const hexagon = new THREE.CylinderGeometry(0.29, 0.29, 0.15, 6);
    const paints = LEVEL.map((color) =>
      kit.material(color, { roughness: 0.35, clearcoat: 0.4 }),
    );
    const helix = mode === "amylose";
    const tiles = units.map(({ at, level }, i) => {
      const tile = kit.mesh(hexagon, paints[level], at);
      tile.rotation.x = Math.PI / 2;
      if (helix)
        tile.rotation.set(
          Math.PI / 2 - (i / 6) * Math.PI * 2 + Math.PI / 2,
          0,
          0,
        );
      if (mode === "glycogen") tile.rotation.z = i;
      return tile;
    });
    const links = units.map(({ to, branch, at }) => {
      const link = bond(
        kit,
        undefined,
        branch ? COLORS.brand : "#7B8796",
        branch ? 0.09 : 0.065,
      );
      if (to >= 0) link.set(units[to].at, at);
      return link;
    });
    kit.shadow(0, 0, 7, 2);

    const ends = units
      .map((_, i) => i)
      .filter((i) => !units.some((unit) => unit.to === i));
    const iodine = helix
      ? Array.from({ length: 8 }, () => kit.ion("I", "#7C3AED", 0.17))
      : [];
    const ties =
      mode === "cellulose"
        ? Array.from({ length: 10 }, () => dots(kit, 4, "#F2A93B"))
        : [];
    if (mode === "amylopectin") {
      kit.label("C-1 to C-6 link", [-2.9, 3.0, 0.4], {
        to: [-1.95, 1.95, 0.05],
        steps: [1],
        tone: COLORS.brand,
      });
      kit.label("Main chain · C-1 to C-4", [1.4, 1.0, 0.4], {
        steps: [0, 1],
        tone: LEVEL[0],
      });
    }
    if (mode === "cellulose")
      kit.label("Hydrogen bonds", [2.6, 3.85, 0], {
        steps: [1],
        tone: "#F2A93B",
      });
    if (helix)
      kit.label("About 6 units per turn", [0, 3.95, 0], { steps: [1] });
    if (mode === "glycogen")
      kit.label("Glucose released", [3.6, 4.4, 0.4], {
        steps: [1],
        tone: LEVEL[2],
      });

    const spot = new THREE.Vector3();
    return ({ t, step }) => {
      const built = mode === "cellulose" ? t * 14 : t * 11;
      units.forEach(({ to, at }, i) => {
        const size = smooth(built - i, 0, 1.5);
        grow(tiles[i], size);
        tiles[i].position.set(...at);
        if (to >= 0) links[i].set(units[to].at, at, size > 0.5);
      });
      iodine.forEach((ball, i) => {
        ball.visible = step === 2;
        // Diatomic pairs line up along the axis.
        ball.position.set(
          -2.75 +
            Math.floor(i / 2) * 1.75 +
            (i % 2) * 0.36 +
            Math.sin(t) * 0.08,
          2.3,
          0,
        );
      });
      ties.forEach((tie, i) => {
        const row = Math.floor(i / 5);
        const x = -2.8 + (i % 5) * 1.36;
        tie(
          [x, 1.3 + row * 0.95 + 0.27, 0.05],
          [x, 1.3 + (row + 1) * 0.95 - 0.27, 0.05],
          step >= 1,
        );
      });
      if (mode === "glycogen" && step === 1) {
        ends.forEach((index, k) => {
          const u = wrap(t / 5 + k / ends.length);
          if (u > 0.55) return;
          const { at } = units[index];
          const free = smooth(u, 0.08, 0.5);
          spot
            .set(at[0], at[1] - 3.05, at[2])
            .normalize()
            .multiplyScalar(free * 1.5);
          tiles[index].position.set(
            at[0] + spot.x,
            at[1] + spot.y,
            at[2] + spot.z,
          );
          grow(tiles[index], 1 - smooth(u, 0.42, 0.55));
          links[index].set(at, at, false);
        });
      }
    };
  },
};

export default function Polysaccharides() {
  return <Stage lab={lab} about={ABOUT["polysaccharides"]} />;
}
