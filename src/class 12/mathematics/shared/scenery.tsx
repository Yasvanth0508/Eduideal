import React, { useId, type ReactNode } from "react";
import { px } from "./frames";
import type { Spot } from "./people";

/* Hills with a road on top, and a child on a bicycle or a skateboard. */

/** Sky behind the hills. */
export function Air({ W, H }: { W: number; H: number }) {
  const id = useId().replaceAll(":", "");
  const cloud = (x: number, y: number, s: number) => (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      fill="#fff"
      opacity="0.85"
    >
      <circle r="14" />
      <circle cx="18" cy="-6" r="18" />
      <circle cx="38" r="13" />
      <rect x="-12" y="-1" width="62" height="14" rx="7" />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE3FF" />
          <stop offset="1" stopColor="#F3FAFF" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {cloud(W * 0.72, 34, 0.7)}
      {cloud(W * 0.3, 58, 0.5)}
    </g>
  );
}

/** Earth below a line, with grass and a road on top. */
export function Hill({
  lines,
  floor,
  road = true,
}: {
  /** Points of each piece from left to right. */
  lines: Spot[][];
  floor: number;
  road?: boolean;
}) {
  const id = useId().replaceAll(":", "");
  const path = (list: Spot[]) =>
    `M${list.map(([x, y]) => `${px(x)} ${px(y)}`).join("L")}`;
  return (
    <g>
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1={floor * 0.15}
          x2="0"
          y2={floor}
        >
          <stop offset="0" stopColor="#8FCB6B" />
          <stop offset="0.35" stopColor="#6FB24F" />
          <stop offset="1" stopColor="#4C8F3A" />
        </linearGradient>
      </defs>
      {lines
        .filter((list) => list.length > 1)
        .map((list, i) => (
          <g key={i}>
            <path
              d={`${path(list)}L${px(list[list.length - 1][0])} ${floor}L${px(list[0][0])} ${floor}Z`}
              fill={`url(#${id})`}
            />
            {road && (
              <>
                <path
                  d={path(list)}
                  fill="none"
                  stroke="#475569"
                  strokeWidth="8"
                  strokeLinejoin="round"
                />
                <path
                  d={path(list)}
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="1.6"
                  strokeDasharray="9 8"
                />
              </>
            )}
          </g>
        ))}
    </g>
  );
}

/** Child on wheels. The place is where the wheels touch the road. */
export function Rider({
  at: [x, y],
  turn = 0,
  size = 1,
  kind = "bike",
  roll = 0,
  sad = false,
  shirt = "#C0222E",
}: {
  at: Spot;
  /** Slope of the road in degrees. */
  turn?: number;
  size?: number;
  kind?: "bike" | "board";
  /** Turns the wheels, in degrees. */
  roll?: number;
  sad?: boolean;
  shirt?: string;
}) {
  const wheel = (cx: number, r: number) => (
    <g transform={`translate(${cx} ${-r}) rotate(${px(roll)})`}>
      <circle r={r} fill="#fff" stroke="#0F172A" strokeWidth="2.6" />
      <path
        d={`M${-r} 0H${r}M0 ${-r}V${r}`}
        stroke="#94A3B8"
        strokeWidth="1.2"
      />
    </g>
  );
  const face = (
    <g>
      <circle r="8.5" fill="#E0A878" />
      <path
        d="M-9 -1Q-10 -11 0 -11Q10 -11 9 -1Q5 -6 0 -6Q-5 -6 -9 -1Z"
        fill="#C0222E"
        stroke="#7F1D1D"
        strokeWidth="0.8"
      />
      <circle cx="3.6" cy="0.6" r="1.3" fill="#1E293B" />
      <path
        d={sad ? "M2 5.6Q4.5 3 6.6 5" : "M1.6 3.8Q4.4 6.6 6.8 3.6"}
        fill="none"
        stroke="#8A3B2A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </g>
  );
  return (
    <g
      transform={`translate(${px(x)} ${px(y)}) rotate(${px(-turn)}) scale(${size})`}
    >
      {kind === "bike" ? (
        <g>
          {wheel(-14, 9)}
          {wheel(14, 9)}
          <path
            d="M-14 -9L-6 -23H9L14 -9M-6 -23L1 -9L9 -23M9 -23L8 -29H13"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M-6 -27L2 -19L1 -10"
            fill="none"
            stroke="#334155"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-6 -28L-2 -42"
            stroke={shirt}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M-2 -40L10 -30"
            stroke="#E0A878"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g transform="translate(1 -55)">{face}</g>
        </g>
      ) : (
        <g>
          {wheel(-10, 4)}
          {wheel(10, 4)}
          <path
            d="M-20 -11Q-18 -9 -14 -9H14Q18 -9 20 -11"
            fill="none"
            stroke="#B45309"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M-6 -12L-3 -25L6 -12"
            fill="none"
            stroke="#334155"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-3 -27L-1 -41"
            stroke={shirt}
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          <path
            d="M-12 -34L-1 -39L12 -34"
            fill="none"
            stroke="#E0A878"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g transform="translate(0 -53)">{face}</g>
        </g>
      )}
    </g>
  );
}

/** White text on the earth. */
export const Sign = ({
  at: [x, y],
  children,
  size,
  anchor = "middle",
  color = "#fff",
  back = "#14532D",
}: {
  at: Spot;
  children: string;
  size: number;
  anchor?: "start" | "middle" | "end";
  color?: string;
  back?: string;
}): ReactNode => {
  const wide = children.length * size * 0.57 + size * 0.9;
  const left =
    anchor === "start" ? x : anchor === "end" ? x - wide : x - wide / 2;
  return (
    <g>
      <rect
        x={px(left)}
        y={px(y - size * 0.85)}
        width={px(wide)}
        height={px(size * 1.7)}
        rx={px(size * 0.45)}
        fill={back}
        fillOpacity="0.92"
      />
      <text
        x={px(left + wide / 2)}
        y={px(y + size * 0.36)}
        textAnchor="middle"
        fontSize={px(size)}
        fontWeight="700"
        fill={color}
      >
        {children}
      </text>
    </g>
  );
};
