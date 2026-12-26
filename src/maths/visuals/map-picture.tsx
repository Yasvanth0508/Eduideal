"use client";

import React, { useId, useState } from "react";
import type { Pair } from "../lib/relation";
import type { Show } from "../lib/types";
import { Head, INK, MATHS, neat, WORDS } from "./kit";

const W = 520;
const H = 340;

/** Two sets side by side, with an arrow from every x to its image. */
export function MapPicture({
  left,
  right,
  arrows: given,
  names = ["A", "B"],
  show = {},
  onSet,
}: {
  left: string[];
  right: string[];
  arrows: Pair[];
  names?: [string, string];
  show?: Show;
  /** Lets the student choose the image of an element. */
  onSet?: (a: number, b: number) => void;
}) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const [from, setFrom] = useState<number | null>(null);
  const arrows = show.pairs ?? given;
  const place = (i: number, n: number) =>
    H / 2 + 8 + (i - (n - 1) / 2) * Math.min(58, 250 / n);
  const long = [...left, ...right].some(({ length }) => length > 3);
  const r = long ? 20 : Math.max(left.length, right.length) > 5 ? 15 : 18;
  const [xl, xr] = [140, W - 140];
  const talk = !!(
    show.mark?.length ||
    show.clash?.length ||
    show.lonely?.length
  );
  const is = (list: Pair[] | undefined, a: number, b: number) =>
    !!list?.some(([p, q]) => p === a && q === b);
  const side = (x: number, name: string, n: number) => (
    <g>
      <ellipse
        cx={x}
        cy={H / 2 + 8}
        rx="66"
        ry={Math.min(148, n * 29 + 34)}
        fill="#fff"
        stroke={INK.ink}
        strokeOpacity="0.55"
        strokeWidth="1.8"
      />
      <text
        x={x}
        y="16"
        textAnchor="middle"
        fontFamily={MATHS}
        fontSize="20"
        fontStyle="italic"
        fill={INK.ink}
      >
        {name}
      </text>
    </g>
  );
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="block w-full select-none"
      role="img"
      aria-label={`Arrow diagram: ${arrows.map(([a, b]) => `${left[a]} to ${right[b]}`).join(", ")}`}
    >
      <defs>
        <Head id={`${id}b`} color={INK.blue} />
        <Head id={`${id}a`} color={INK.amber} />
      </defs>
      {side(xl, names[0], left.length)}
      {side(xr, names[1], right.length)}
      {arrows.map(([a, b]) => {
        const [y1, y2] = [place(a, left.length), place(b, right.length)];
        const loud = is(show.mark, a, b) || !!show.clash?.includes(b);
        const angle = Math.atan2(y2 - y1, xr - xl);
        return (
          <line
            key={`${a}-${b}`}
            x1={neat(xl + Math.cos(angle) * (r + 2))}
            y1={neat(y1 + Math.sin(angle) * (r + 2))}
            x2={neat(xr - Math.cos(angle) * (r + 6))}
            y2={neat(y2 - Math.sin(angle) * (r + 6))}
            stroke={loud ? INK.amber : INK.blue}
            strokeWidth={loud ? 3.2 : 2.2}
            strokeOpacity={loud || !talk ? 0.95 : 0.35}
            markerEnd={`url(#${id}${loud ? "a" : "b"})`}
          />
        );
      })}
      {left.map((name, i) => (
        <g
          key={i}
          transform={`translate(${xl} ${place(i, left.length)})`}
          onClick={onSet ? () => setFrom(i) : undefined}
          className={onSet ? "cursor-pointer" : undefined}
        >
          <circle
            r={r}
            fill={from === i ? INK.blue : "#fff"}
            stroke={INK.ink}
            strokeWidth="2"
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={name.length > 3 ? WORDS : MATHS}
            fontSize={name.length > 3 ? 12.5 : 17}
            fill={from === i ? "#fff" : INK.ink}
          >
            {name}
          </text>
        </g>
      ))}
      {right.map((name, i) => {
        const lonely = show.lonely?.includes(i);
        const clash = show.clash?.includes(i);
        const color = lonely ? INK.red : clash ? INK.amber : INK.ink;
        return (
          <g
            key={i}
            transform={`translate(${xr} ${place(i, right.length)})`}
            onClick={
              onSet
                ? () => {
                    if (from === null) return;
                    onSet(from, i);
                    setFrom(null);
                  }
                : undefined
            }
            className={onSet ? "cursor-pointer" : undefined}
          >
            <circle
              r={r}
              fill={lonely ? "#fdeef0" : clash ? "#fff4dc" : "#fff"}
              stroke={color}
              strokeWidth={lonely || clash ? 3 : 2}
              strokeDasharray={lonely ? "4 3" : undefined}
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={name.length > 3 ? WORDS : MATHS}
              fontSize={name.length > 3 ? 12.5 : 17}
              fill={color}
            >
              {name}
            </text>
            {(lonely || clash) && (
              <text
                x={73}
                y="4"
                fontFamily={WORDS}
                fontSize="12"
                fontWeight="600"
                fill={color}
              >
                {lonely ? "left alone" : "hit twice"}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
