"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { bond, follower, grow, mix, smooth } from "./mol";

const SEQUENCE = "ATGCCGATTAGCTA";
const PARTNER: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const PAINT: Record<string, string> = {
  A: "#2E9E5B",
  T: "#DB3A35",
  G: "#E0951A",
  C: "#2F6FE0",
};
const N = SEQUENCE.length;
const TWIST = (Math.PI * 2) / 10;
/** Less than half a turn between the strands gives the major and minor grooves. */
const OFFSET = 2.45;
const OLD = "#64748B";
const NEW = "#8B5CF6";

const height = (i: number) => 0.55 + i * 0.35;
/** Right-handed helix around the vertical axis. */
const onHelix = (i: number, second: boolean): V3 => {
  const angle = i * TWIST + (second ? OFFSET : 0) + 0.4;
  return [Math.sin(angle) * 1.15, height(i), Math.cos(angle) * 1.15];
};

export const lab: Lab = {
  title: "The DNA Double Helix",
  badge: "9.5 · 9.8 · BASE PAIRING",
  view: { position: [1, 3.9, 10.6], target: [0, 2.85, 0] },
  controls: [
    {
      id: "copy",
      label: "Copying",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: () => {
    const at = [...SEQUENCE].filter((b) => b === "A" || b === "T").length;
    return [
      ["Base pairs shown", `${N}`],
      ["A–T pairs × 2 H-bonds", `${at} × 2 = ${at * 2}`],
      ["G–C pairs × 3 H-bonds", `${N - at} × 3 = ${(N - at) * 3}`],
    ];
  },
  modes: [
    {
      id: "helix",
      label: "Structure",
      steps: [
        {
          title: "Two strands, one twist",
          text: "Two sugar–phosphate strands wind around the same axis as a right-handed helix. Watson and Crick proposed this structure in 1953.",
          set: { copy: 0 },
        },
        {
          title: "Bases pair in the middle",
          text: "A always pairs with T, and G always pairs with C. The order on one strand therefore fixes the order on the other: they are complementary.",
          equation: "A = T      G ≡ C",
          set: { copy: 0 },
          view: { position: [0.8, 3.4, 6.2], target: [0, 2.7, 0] },
        },
        {
          title: "Count the hydrogen bonds",
          text: "White dots mark the hydrogen bonds: two for each A–T pair and three for each G–C pair. G–C pairs are harder to separate.",
          set: { copy: 0 },
          view: { position: [0.4, 2.9, 4.6], target: [0, 2.6, 0] },
        },
        {
          title: "Strands run in opposite directions",
          view: { position: [4.2, 3.6, 9.8], target: [0, 2.85, 0] },
          text: "Strand 1 runs 5′ to 3′ upwards and strand 2 runs 5′ to 3′ downwards. They are antiparallel.",
          set: { copy: 0 },
        },
      ],
      legend: [
        [PAINT.A, "Adenine"],
        [PAINT.T, "Thymine"],
        [PAINT.G, "Guanine"],
        [PAINT.C, "Cytosine"],
        [OLD, "Sugar–phosphate strand"],
      ],
      takeaway:
        "In double-stranded DNA the amount of A equals T, and G equals C.",
    },
    {
      id: "copy",
      label: "Self-replication",
      steps: [
        {
          title: "Ready to divide",
          text: "Before a cell divides it must copy its DNA. The base-pairing rule makes that possible.",
          set: { copy: 0 },
        },
        {
          title: "Unzip",
          text: "The hydrogen bonds break from one end and the strands separate. The strong bonds along each strand hold.",
          set: { copy: 45 },
        },
        {
          title: "Build new partners",
          text: "Free nucleotides pair with the exposed bases, A with T and G with C. New strands are shown in violet.",
          set: { copy: 75 },
        },
        {
          title: "Two identical molecules",
          text: "Each copy keeps one old strand and one new strand. Both daughter cells receive the same information.",
          set: { copy: 100 },
        },
      ],
      legend: [
        [OLD, "Original strand"],
        [NEW, "New strand"],
        [PAINT.A, "A"],
        [PAINT.T, "T"],
        [PAINT.G, "G"],
        [PAINT.C, "C"],
      ],
      takeaway:
        "Each new DNA is half old, half new. The copies are drawn untwisted here so the pairs can be read.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 5.6, 2.2);
    const strand = (letters: string[], color: string) =>
      letters.map((letter) => ({
        back: kit.ion("", color, 0.17),
        base: kit.ion(letter, PAINT[letter], 0.2),
        arm: bond(kit, undefined, PAINT[letter], 0.075),
        along: bond(kit, undefined, color, 0.11),
      }));
    const letters = [...SEQUENCE];
    const pairs = letters.map((letter) => PARTNER[letter]);
    const one = strand(letters, OLD);
    const two = strand(pairs, OLD);
    const copying = mode === "copy";
    const newOne = copying ? strand(pairs, NEW) : [];
    const newTwo = copying ? strand(letters, NEW) : [];
    const pip = new THREE.SphereGeometry(0.045, 8, 6);
    const white = kit.material("#F8FAFC", { roughness: 0.3 });
    const holds = letters.map((letter) =>
      Array.from({ length: letter === "A" || letter === "T" ? 2 : 3 }, () => {
        const dot = kit.mesh(pip, white);
        dot.userData.lift = 0.3;
        return dot;
      }),
    );
    if (!copying) {
      // Labels follow the real strand ends, so 5′ and 3′ cannot be mixed up.
      const end = (i: number, second: boolean, out = 1.38): V3 => {
        const [x, y, z] = onHelix(i, second);
        return [x * out, y + (i ? 0.42 : -0.22), z * out];
      };
      kit.label("Strand 1 · 5′", [-1.0, 0.75, 1.1], {
        to: onHelix(0, false),
        steps: [3],
        tone: COLORS.brand,
      });
      kit.label("Strand 1 · 3′", end(N - 1, false), {
        steps: [3],
        tone: COLORS.brand,
      });
      kit.label("Strand 2 · 3′", end(0, true, 1.9), {
        steps: [3],
        tone: PAINT.C,
      });
      kit.label("Strand 2 · 5′", end(N - 1, true), {
        steps: [3],
        tone: PAINT.C,
      });
      kit.label("Sugar–phosphate strand", [3.2, 4.6, 0], { steps: [0] });
      kit.label("Base pairs", [3.0, 2.4, 0], { steps: [0] });
    } else {
      kit.label("Old + new", [-1.75, 5.75, 0], { steps: [3] });
      kit.label("Old + new", [1.75, 5.75, 0], { steps: [3] });
    }

    const turn = follower(0, 60);
    const spin = (p: V3, angle: number): V3 => [
      p[0] * Math.cos(angle) + p[2] * Math.sin(angle),
      p[1],
      p[2] * Math.cos(angle) - p[0] * Math.sin(angle),
    ];
    return ({ t, dt, v, step }) => {
      const progress = copying ? v.copy / 100 : 0;
      const angle = turn(
        copying
          ? t * 0.12 * (1 - smooth(progress, 0, 0.1))
          : step >= 2
            ? 0
            : t * 0.16,
        dt,
      );
      const draw = (
        side: ReturnType<typeof strand>,
        i: number,
        back: V3,
        base: V3,
        size: number,
        previous: V3 | null,
      ) => {
        const { back: ball, base: letter, arm, along } = side[i];
        ball.position.set(...back);
        letter.position.set(...base);
        grow(ball, size);
        grow(letter, size);
        arm.set(back, base, size > 0.5);
        if (previous) along.set(previous, back, size > 0.5);
        else along.set(back, back, false);
      };
      const last: Record<string, V3 | null> = {
        one: null,
        two: null,
        a: null,
        b: null,
      };
      for (let i = 0; i < N; i++) {
        // Opening starts at the top and travels down.
        const open = smooth(progress * 2.1 - (1 - i / (N - 1)) * 0.95, 0, 0.35);
        const p1 = spin(onHelix(i, false), angle);
        const p2 = spin(onHelix(i, true), angle);
        const middle = mix(p1, p2, 0.5);
        const l1: V3 = [-2.45, height(i), 0];
        const l2: V3 = [2.45, height(i), 0];
        const b1 = mix(p1, l1, open);
        const b2 = mix(p2, l2, open);
        const base1 = mix(mix(p1, middle, 0.66), [-1.98, height(i), 0], open);
        const base2 = mix(mix(p2, middle, 0.66), [1.98, height(i), 0], open);
        draw(one, i, b1, base1, 1, last.one);
        draw(two, i, b2, base2, 1, last.two);
        last.one = b1;
        last.two = b2;
        holds[i].forEach((dot, k) => {
          dot.visible = open < 0.08;
          dot.position.set(
            middle[0],
            middle[1] + (k - (holds[i].length - 1) / 2) * 0.115,
            middle[2],
          );
        });
        if (!copying) continue;
        const join = smooth(
          (progress - 0.5) * 3 - (1 - i / (N - 1)) * 0.95,
          0,
          0.35,
        );
        const drift = 1 - join;
        const a: V3 = [
          -0.98 + drift * 0.55,
          height(i) + drift * 0.3,
          drift * 0.9,
        ];
        const b: V3 = [
          0.98 - drift * 0.55,
          height(i) + drift * 0.3,
          drift * 0.9,
        ];
        draw(
          newOne,
          i,
          a,
          [a[0] - 0.47, a[1], a[2]],
          join,
          join > 0.9 ? last.a : null,
        );
        draw(
          newTwo,
          i,
          b,
          [b[0] + 0.47, b[1], b[2]],
          join,
          join > 0.9 ? last.b : null,
        );
        last.a = join > 0.9 ? a : null;
        last.b = join > 0.9 ? b : null;
      }
    };
  },
};

export default function DnaHelix() {
  return <Stage lab={lab} about={ABOUT["dna-helix"]} />;
}
