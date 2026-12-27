"use client";

import React from "react";
import { useLook } from "../../shared/device";
import { px, type Story } from "../../shared/frames";
import { Card, polygon, type Side } from "../../shared/map";
import { Kid, type Spot } from "../../shared/people";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";

/* The product rule for three factors: a box that grows on three sides. */

const cap = (v: number) => Math.min(1, Math.max(0, v));
const [U, V, WW] = [3, 2.4, 2];
const THIN = 0.34;
const PARTS: { name: string; tone: [string, string, string]; say: string }[] = [
  {
    name: "u′ · v · w",
    tone: ["#93C5FD", "#60A5FA", "#2563EB"],
    say: "u grows. The new blue slab has the size u′ · v · w.",
  },
  {
    name: "u · v′ · w",
    tone: ["#FCD34D", "#F59E0B", "#D97706"],
    say: "v grows. The new orange slab has the size u · v′ · w.",
  },
  {
    name: "u · v · w′",
    tone: ["#F9A8D4", "#EC4899", "#DB2777"],
    say: "w grows. The new pink slab has the size u · v · w′.",
  },
];
export const slabs18: Story = {
  title: "A box with the edges u, v and w grows",
  control: {
    id: "grow",
    label: "Let one edge after the other grow",
    min: 0,
    max: 3,
    step: 0.05,
    initial: 0,
    display: (v) =>
      v <= 0 ? "start" : `edge ${"uvw"[Math.min(2, Math.ceil(v) - 1)]}`,
  },
  readouts: (v) => [
    ["Box", "u · v · w"],
    [
      "New parts",
      v <= 0
        ? "none"
        : PARTS.slice(0, Math.ceil(v))
            .map(({ name }) => name)
            .join(" + "),
    ],
  ],
  phone: { view: [0, 0, 360, 400] },
  scene: function Slabs({ v }) {
    const { phone } = useLook();
    const [W, H] = phone ? [360, 400] : [640, 380];
    const s = phone ? 39 : 50;
    const [cx, cy] = phone ? [186, 196] : [330, 158];
    const at = (x: number, y: number, z: number): Spot => [
      cx + (x - y) * s * 0.84,
      cy + (x + y) * s * 0.42 - z * s,
    ];
    /** Three visible faces of a block. */
    const block = (
      [x0, y0, z0]: number[],
      [a, b, c]: number[],
      tone: [string, string, string],
      opacity = 1,
    ) => (
      <g
        stroke="#0F172A"
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity={px(opacity)}
      >
        <path
          fill={tone[0]}
          d={polygon([
            at(x0, y0, z0 + c),
            at(x0 + a, y0, z0 + c),
            at(x0 + a, y0 + b, z0 + c),
            at(x0, y0 + b, z0 + c),
          ])}
        />
        <path
          fill={tone[1]}
          d={polygon([
            at(x0, y0 + b, z0),
            at(x0 + a, y0 + b, z0),
            at(x0 + a, y0 + b, z0 + c),
            at(x0, y0 + b, z0 + c),
          ])}
        />
        <path
          fill={tone[2]}
          d={polygon([
            at(x0 + a, y0, z0),
            at(x0 + a, y0 + b, z0),
            at(x0 + a, y0 + b, z0 + c),
            at(x0 + a, y0, z0 + c),
          ])}
        />
      </g>
    );
    const [du, dv, dw] = [0, 1, 2].map((i) => cap(v - i));
    const far = (t: number) => 0.1 + (1 - t) * 1.1;
    const font = phone ? 13 : 16;
    const card = (i: number, spot: Spot, side: Side, reach: number) => (
      <Card
        at={spot}
        text={PARTS[i].name}
        side={side}
        far={reach}
        near={5}
        color={PARTS[i].tone[2]}
        size={font}
        keep={[2, W - 2]}
      />
    );
    return (
      <>
        <rect width={W} height={H} fill="#EFF6FF" />
        <path
          d={polygon([
            at(-1.1, -1.1, -0.02),
            at(U + 2, -1.1, -0.02),
            at(U + 2, V + 1.9, -0.02),
            at(-1.1, V + 1.9, -0.02),
          ])}
          fill="#DBEAFE"
        />
        {block([0, 0, 0], [U, V, WW], ["#F1F5F9", "#CBD5E1", "#94A3B8"])}
        {du > 0 && block([U + far(du), 0, 0], [THIN, V, WW], PARTS[0].tone, du)}
        {dv > 0 && block([0, V + far(dv), 0], [U, THIN, WW], PARTS[1].tone, dv)}
        {dw > 0 && block([0, 0, WW + far(dw)], [U, V, THIN], PARTS[2].tone, dw)}
        {v <= 0.3 && (
          <g>
            <Pill
              at={at(U / 2, V + 0.55, 0)}
              text="u"
              color="#2563EB"
              size={font}
            />
            <Pill
              at={at(U + 0.55, V / 2, 0)}
              text="v"
              color="#D97706"
              size={font}
            />
            <Card
              at={at(0, V, WW / 2)}
              text="w"
              side="left"
              far={26}
              near={3}
              color="#DB2777"
              size={font}
            />
          </g>
        )}
        {du > 0.6 &&
          card(
            0,
            at(U + THIN + 0.1, V * 0.4, WW * 0.35),
            "right",
            phone ? 14 : 40,
          )}
        {dv > 0.6 &&
          card(1, at(0, V + THIN + 0.1, WW * 0.45), "left", phone ? 10 : 40)}
        {dw > 0.6 && card(2, at(U * 0.35, V * 0.3, WW + THIN + 0.1), "up", 30)}
        <Pill
          at={[W / 2, H - 22]}
          text={v > 2.7 ? "(uvw)′ = u′vw + uv′w + uvw′" : "volume = u · v · w"}
          color="#C0222E"
          fill="#C0222E"
          size={phone ? 14.5 : 17}
        />
        <Kid
          at={[phone ? 34 : 58, phone ? 46 : 56]}
          name=""
          i={3}
          size={phone ? 0.86 : 1.1}
        />
      </>
    );
  },
  caption: (v) =>
    v <= 0.02
      ? "The box has the volume u · v · w. What happens if every edge grows a little?"
      : v > 2.95
        ? "Three slabs together: this is the product rule for three factors."
        : PARTS[Math.min(2, Math.ceil(v) - 1)].say,
};
