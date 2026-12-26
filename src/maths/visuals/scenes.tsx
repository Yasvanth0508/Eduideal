"use client";

import React, { useId, useMemo, useState } from "react";
import { factorial } from "../lib/relation";
import type { Show } from "../lib/types";
import {
  Head,
  INK,
  MATHS,
  neat,
  pointer,
  ROOMS,
  Slide,
  useGlide,
  WORDS,
} from "./kit";

const W = 520;
const H = 380;
const label = (extra: object = {}) => ({
  fontFamily: WORDS,
  fontSize: 13,
  fontWeight: 600,
  ...extra,
});

/** Points at the same distance from the origin. */
export function Rings({ show = {} }: { show?: Show }) {
  const stage = show.stage ?? 0;
  const [spot, setSpot] = useState<[number, number]>([96, -62]);
  const [held, setHeld] = useState(false);
  const O: [number, number] = [W / 2, H / 2];
  const far = Math.hypot(...spot);
  const others = [2.1, 3.7, 5.2].map((a) => [
    neat(O[0] + Math.cos(a) * far),
    neat(O[1] + Math.sin(a) * far),
  ]);
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full cursor-grab touch-none select-none"
        role="img"
        aria-label="Point P and the circle of all points with the same distance from the origin"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setHeld(true);
        }}
        onPointerMove={(event) => {
          if (!held) return;
          const [x, y] = pointer(event);
          const d = Math.hypot(x - O[0], y - O[1]) || 1;
          const k = Math.max(34, Math.min(172, d)) / d;
          setSpot([(x - O[0]) * k, (y - O[1]) * k]);
        }}
        onPointerUp={() => setHeld(false)}
      >
        <g stroke={INK.ink} strokeWidth="1.4">
          <line x1="20" x2={W - 20} y1={O[1]} y2={O[1]} />
          <line x1={O[0]} x2={O[0]} y1="12" y2={H - 12} />
        </g>
        <text
          x={O[0] - 9}
          y={O[1] + 18}
          textAnchor="end"
          fontFamily={MATHS}
          fontSize="17"
        >
          O
        </text>
        {stage >= 2 &&
          [50, 85, 120, 155].map((d) => (
            <circle
              key={d}
              cx={O[0]}
              cy={O[1]}
              r={d}
              fill="none"
              stroke={INK.faint}
              strokeWidth="1.6"
            />
          ))}
        <circle
          cx={O[0]}
          cy={O[1]}
          r={far}
          fill="none"
          stroke={INK.blue}
          strokeWidth={stage >= 3 ? 4 : 2.2}
          strokeDasharray={stage >= 3 ? undefined : "7 6"}
        />
        {others
          .slice(0, stage === 0 ? 0 : stage === 1 ? 1 : 3)
          .map(([x, y], i) => (
            <g key={i}>
              <line
                x1={O[0]}
                y1={O[1]}
                x2={x}
                y2={y}
                stroke={INK.green}
                strokeWidth="2"
              />
              <circle cx={x} cy={y} r="8" fill={INK.green} />
              <text
                x={x - 14}
                y={y - 11}
                fontFamily={MATHS}
                fontSize="19"
                fill={INK.green}
              >
                {["Q", "S", "T"][i]}
              </text>
            </g>
          ))}
        <line
          x1={O[0]}
          y1={O[1]}
          x2={O[0] + spot[0]}
          y2={O[1] + spot[1]}
          stroke={INK.blue}
          strokeWidth="2.6"
        />
        <circle
          cx={O[0] + spot[0]}
          cy={O[1] + spot[1]}
          r="11"
          fill={INK.blue}
        />
        <text
          x={O[0] + spot[0] + 15}
          y={O[1] + spot[1] - 9}
          fontFamily={MATHS}
          fontSize="21"
          fill={INK.blue}
        >
          P
        </text>
      </svg>
      <p className="px-4 pb-3 text-[13px] text-[var(--soft)]">
        Drag P. Everything on its circle is related to P. OP ={" "}
        {(far / 40).toFixed(1)}
      </p>
    </div>
  );
}

const TRIANGLES = [
  { name: "T₁", sides: [3, 4, 5] },
  { name: "T₂", sides: [5, 12, 13] },
  { name: "T₃", sides: [6, 8, 10] },
];
/** Three right triangles; the first one grows until it covers the third. */
export function Similar({ show = {} }: { show?: Show }) {
  const stage = show.stage ?? 0;
  const [own, setOwn] = useState<{ size: number; by: number } | null>(null);
  const size = own?.by === stage ? own.size : stage >= 3 ? 2 : 1;
  const [k] = useGlide([size]);
  const unit = 15;
  const base = 300;
  const shape = (x: number, [a, b]: number[], f = 1) =>
    `M${x} ${base}H${x + b * unit * f}L${x} ${base - a * unit * f}Z`;
  const fits = Math.abs(size - 2) < 0.03;
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label="Three right triangles with sides 3 4 5, 5 12 13 and 6 8 10"
      >
        {TRIANGLES.map(({ name, sides }, i) => {
          const x = [26, 128, 356][i];
          const lit = stage >= 2 && i !== 1;
          return (
            <g key={name}>
              <path
                d={shape(x, sides)}
                fill={lit ? "#e6f6ef" : "#eaf0ff"}
                stroke={lit ? INK.green : INK.blue}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <g {...label({ fill: INK.ink, textAnchor: "middle" })}>
                <text x={x + (sides[1] * unit) / 2} y={base + 19}>
                  {sides[1]}
                </text>
                <text x={x - 11} y={base - (sides[0] * unit) / 2 + 4}>
                  {sides[0]}
                </text>
                <text
                  x={x + (sides[1] * unit) / 2 + 13}
                  y={base - (sides[0] * unit) / 2 - 7}
                >
                  {sides[2]}
                </text>
                <text
                  x={x + (sides[1] * unit) / 2}
                  y={base + 46}
                  fontSize="17"
                  fill={lit ? INK.green : INK.blue}
                >
                  {name}
                </text>
              </g>
            </g>
          );
        })}
        {stage >= 2 && (
          <path
            d={shape(356, TRIANGLES[0].sides, k)}
            fill={INK.amber}
            fillOpacity="0.25"
            stroke={INK.amber}
            strokeWidth="3"
            strokeDasharray="7 5"
          />
        )}
        <text
          x="26"
          y="40"
          {...label({
            fontSize: 14,
            fill: stage >= 2 && fits ? INK.green : INK.soft,
          })}
        >
          {stage < 2
            ? "Compare the sides"
            : fits
              ? "T₁ made 2 times larger covers T₃ exactly"
              : "Make T₁ larger until it covers T₃"}
        </text>
      </svg>
      {stage >= 2 && (
        <div className="px-4 pb-3">
          <Slide
            label="Size of T₁"
            min={0.6}
            max={2.4}
            step={0.05}
            value={size}
            onChange={(next) => setOwn({ size: next, by: stage })}
            shown={`× ${size.toFixed(2)}`}
          />
        </div>
      )}
    </div>
  );
}

/** Family of parallel lines y = 2x + c. */
export function Parallel({ show = {} }: { show?: Show }) {
  const stage = show.stage ?? 0;
  const [c, setC] = useState(-3);
  const s = 21;
  const X = (v: number) => W / 2 + v * s;
  const Y = (v: number) => H / 2 - v * s;
  const line = (k: number) => ({
    x1: X((-9 - k) / 2),
    y1: Y(-9),
    x2: X((9 - k) / 2),
    y2: Y(9),
  });
  const crowd =
    stage >= 3 ? [-8, -6, -4, -2, 0, 2, 6, 8] : stage >= 1 ? [-1] : [];
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label="Lines parallel to y = 2x + 4"
      >
        {Array.from({ length: 25 }, (_, i) => i - 12).map((v) => (
          <g key={v} stroke={INK.faint} strokeWidth="0.5">
            <line x1={X(v)} x2={X(v)} y1="0" y2={H} />
            {Math.abs(v) < 9 && <line y1={Y(v)} y2={Y(v)} x1="0" x2={W} />}
          </g>
        ))}
        <g stroke={INK.ink} strokeWidth="1.4">
          <line x1="8" x2={W - 8} y1={Y(0)} y2={Y(0)} />
          <line x1={X(0)} x2={X(0)} y1="6" y2={H - 6} />
        </g>
        {crowd.map((k) => (
          <line
            key={k}
            {...line(k)}
            stroke={INK.green}
            strokeWidth="2"
            strokeOpacity="0.45"
            className="mx-rise"
          />
        ))}
        <line {...line(c)} stroke={INK.green} strokeWidth="4" />
        <line {...line(4)} stroke={INK.blue} strokeWidth="4" />
        <g
          fontFamily={MATHS}
          fontSize="18"
          fontWeight="700"
          stroke="#fff"
          strokeWidth="5"
          paintOrder="stroke"
        >
          <text x={X(2.2)} y={Y(8.1)} textAnchor="end" dx="-14" fill={INK.blue}>
            y = 2x + 4
          </text>
          <text x={X((-7 - c) / 2) + 12} y={Y(-7)} fill={INK.green}>
            y = 2x {c < 0 ? "−" : "+"} {Math.abs(c)}
          </text>
        </g>
      </svg>
      <div className="px-4 pb-3">
        <Slide
          label="Shift c"
          min={-8}
          max={8}
          step={1}
          value={c}
          onChange={setC}
          shown={String(c).replace("-", "−")}
        />
      </div>
    </div>
  );
}

/** (a, b) goes to (b, a): the table turns over. */
export function Swap({ show = {} }: { show?: Show }) {
  const stage = show.stage ?? 0;
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const [picked, setPicked] = useState<[number, number]>([2, 1]);
  const A = ["1", "2", "3"];
  const B = ["p", "q"];
  const s = 62;
  const L: [number, number] = [54, 252];
  const R: [number, number] = [350, 283];
  const left = (a: number, b: number) => [
    L[0] + (a + 0.5) * s,
    L[1] - (b + 0.5) * s,
  ];
  const right = (a: number, b: number) => [
    R[0] + (b + 0.5) * s,
    R[1] - (a + 0.5) * s,
  ];
  const cell = (
    x: number,
    y: number,
    text: string,
    lit: boolean,
    color: string,
    go: () => void,
  ) => (
    <g key={text} onClick={go} className="cursor-pointer">
      <rect
        x={x - s / 2 + 3}
        y={y - s / 2 + 3}
        width={s - 6}
        height={s - 6}
        rx="9"
        fill={lit ? color : "#fff"}
        stroke={color}
        strokeWidth="2"
      />
      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fontFamily={MATHS}
        fontSize="17"
        fill={lit ? "#fff" : INK.ink}
      >
        {text}
      </text>
    </g>
  );
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H - 20}`}
        className="block w-full select-none"
        role="img"
        aria-label="Every pair a, b is sent to the pair b, a"
      >
        <defs>
          <Head id={`${id}g`} color={INK.amber} />
        </defs>
        <g {...label({ fill: INK.soft, textAnchor: "middle" })}>
          <text x={L[0] + 1.5 * s} y={L[1] - 2 * s - 18}>
            A × B
          </text>
          <text x={R[0] + s} y={R[1] - 3 * s - 18}>
            B × A
          </text>
        </g>
        {/* Arrows run behind the cells, so that no pair is crossed out. */}
        {A.map((_, i) =>
          B.map((__, j) => {
            const lit = picked[0] === i && picked[1] === j;
            if (!lit && stage < 2) return null;
            const [x1, y1] = left(i, j);
            const [x2, y2] = right(i, j);
            return (
              <path
                key={`${i}${j}`}
                d={
                  // The second column is reached from the right, round the table.
                  j
                    ? `M${x1} ${y1 - s / 2 + 3}C${x1} ${y1 - 150} 575 ${y2 - 108} ${x2 + s / 2 + 3} ${y2}`
                    : `M${x1 + s / 2 - 3} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 34} ${x2 - s / 2 - 2} ${y2}`
                }
                fill="none"
                stroke={INK.amber}
                strokeWidth={lit ? 3.4 : 1.5}
                strokeOpacity={lit ? 1 : 0.5}
                markerEnd={`url(#${id}g)`}
              />
            );
          }),
        )}
        {A.map((a, i) =>
          B.map((b, j) => {
            const [x, y] = left(i, j);
            const lit = picked[0] === i && picked[1] === j;
            return cell(x, y, `(${a}, ${b})`, lit, INK.blue, () =>
              setPicked([i, j]),
            );
          }),
        )}
        {A.map((a, i) =>
          B.map((b, j) => {
            const [x, y] = right(i, j);
            const lit = picked[0] === i && picked[1] === j;
            return cell(x, y, `(${b}, ${a})`, lit, INK.green, () =>
              setPicked([i, j]),
            );
          }),
        )}
      </svg>
      <p className="px-4 pb-3 text-[13px] text-[var(--soft)]">
        Example with A = {"{1, 2, 3}"} and B = {"{p, q}"}. Tap any pair.
      </p>
    </div>
  );
}

/** Students choose chairs one after the other: n × (n − 1) × … × 1. */
export function Seats({
  show = {},
  n: first = 4,
}: {
  show?: Show;
  n?: number;
}) {
  const stage = show.stage ?? 0;
  const [n, setN] = useState(first);
  const wide = Math.min(92, 440 / n);
  const X = (i: number) => W / 2 + (i - (n - 1) / 2) * wide;
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} 300`}
        className="block w-full select-none"
        role="img"
        aria-label={`${n} elements choose ${n} images: ${factorial(n)} ways`}
      >
        {Array.from({ length: n }, (_, i) => {
          const color = ROOMS[i % ROOMS.length];
          const shown = stage >= 1;
          return (
            <g key={i}>
              <circle cx={X(i)} cy="52" r="21" fill={color} />
              <text
                x={X(i)}
                y="58"
                textAnchor="middle"
                fontFamily={MATHS}
                fontSize="19"
                fill="#fff"
              >
                {i + 1}
              </text>
              <path
                d={`M${X(i)} 80V112`}
                stroke={INK.soft}
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <rect
                x={X(i) - wide / 2 + 6}
                y="120"
                width={wide - 12}
                height="74"
                rx="10"
                fill="#fff"
                stroke={color}
                strokeWidth="2.4"
              />
              <text
                x={X(i)}
                y="158"
                textAnchor="middle"
                fontFamily={MATHS}
                fontSize="27"
                fill={INK.ink}
              >
                {shown ? n - i : "?"}
              </text>
              <text
                x={X(i)}
                y="181"
                textAnchor="middle"
                {...label({ fontSize: 10.5, fill: INK.soft })}
              >
                {shown ? (n - i === 1 ? "choice" : "choices") : ""}
              </text>
              {i < n - 1 && shown && (
                <text
                  x={(X(i) + X(i + 1)) / 2}
                  y="164"
                  textAnchor="middle"
                  fontSize="19"
                  fill={INK.red}
                  fontWeight="700"
                >
                  ×
                </text>
              )}
            </g>
          );
        })}
        <text
          x={W / 2}
          y="250"
          textAnchor="middle"
          fontFamily={MATHS}
          fontSize="26"
          fill={stage >= 2 ? INK.green : INK.faint}
        >
          {stage >= 2
            ? `${n}! = ${factorial(n).toLocaleString("en-IN")}`
            : "how many ways?"}
        </text>
      </svg>
      <div className="px-4 pb-3">
        <Slide
          label="n ="
          min={1}
          max={7}
          step={1}
          value={n}
          onChange={setN}
          shown={String(n)}
        />
      </div>
    </div>
  );
}

const SETS = ["∅", "{1}", "{2}", "{3}", "{1,2}", "{1,3}", "{2,3}", "{1,2,3}"];
const BITS = [0, 1, 2, 4, 3, 5, 6, 7];
const SPOTS: [number, number][] = [
  [260, 334],
  [110, 238],
  [260, 238],
  [410, 238],
  [110, 138],
  [260, 138],
  [410, 138],
  [260, 42],
];
/** All subsets of {1, 2, 3}. An arrow means "is a subset of". */
export function Subsets({ show = {} }: { show?: Show }) {
  const stage = show.stage ?? 0;
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const [near, setNear] = useState<number | null>(null);
  const covers = useMemo(() => {
    const list: [number, number][] = [];
    BITS.forEach((p, i) =>
      BITS.forEach((q, j) => {
        if (i !== j && (p & q) === p && [1, 2, 4].includes(q ^ p))
          list.push([i, j]);
      }),
    );
    return list;
  }, []);
  const chain: [number, number][] =
    stage === 3
      ? [
          [1, 4],
          [4, 7],
        ]
      : stage === 2
        ? [[0, 7]]
        : [];
  const holds = (i: number) =>
    near !== null && (BITS[near] & BITS[i]) === BITS[near];
  const curve = (i: number, j: number, bend: number) => {
    const [a, b] = [SPOTS[i], SPOTS[j]];
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = [(b[0] - a[0]) / far, (b[1] - a[1]) / far];
    const m = [
      (a[0] + b[0]) / 2 - u[1] * bend,
      (a[1] + b[1]) / 2 + u[0] * bend,
    ];
    return `M${a[0] + u[0] * 24} ${a[1] + u[1] * 24}Q${m[0]} ${m[1]} ${b[0] - u[0] * 29} ${b[1] - u[1] * 29}`;
  };
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label="The eight subsets of 1, 2, 3 ordered by inclusion"
      >
        <defs>
          {(["blue", "amber", "green", "red"] as const).map((c) => (
            <Head key={c} id={`${id}${c}`} color={INK[c]} />
          ))}
        </defs>
        {covers.map(([i, j]) => (
          <path
            key={`${i}${j}`}
            d={curve(i, j, 0)}
            fill="none"
            stroke={INK.blue}
            strokeWidth="2"
            strokeOpacity={chain.length || near !== null ? 0.22 : 0.8}
            markerEnd={`url(#${id}blue)`}
          />
        ))}
        {chain.map(([i, j]) => (
          <path
            key={`c${i}${j}`}
            d={curve(i, j, stage === 2 ? -150 : 0)}
            fill="none"
            stroke={INK.amber}
            strokeWidth="3.6"
            markerEnd={`url(#${id}amber)`}
            className="mx-rise"
          />
        ))}
        {stage === 2 && (
          <path
            d={curve(7, 0, -150)}
            fill="none"
            stroke={INK.red}
            strokeWidth="3"
            strokeDasharray="7 6"
            markerEnd={`url(#${id}red)`}
            className="mx-rise"
          />
        )}
        {stage === 3 && (
          <path
            d={curve(1, 7, 14)}
            fill="none"
            stroke={INK.green}
            strokeWidth="3.6"
            markerEnd={`url(#${id}green)`}
            className="mx-rise"
          />
        )}
        {SETS.map((name, i) => {
          const [x, y] = SPOTS[i];
          const lit = near === i;
          const up = holds(i);
          return (
            <g
              key={name}
              transform={`translate(${x} ${y})`}
              onClick={() => setNear(lit ? null : i)}
              className="cursor-pointer"
            >
              <rect
                x="-40"
                y="-20"
                width="80"
                height="40"
                rx="20"
                fill={lit ? INK.blue : up ? "#e6f6ef" : "#fff"}
                stroke={lit ? INK.blue : up ? INK.green : INK.ink}
                strokeWidth="2"
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily={MATHS}
                fontSize="16"
                fill={lit ? "#fff" : INK.ink}
              >
                {name}
              </text>
              {stage === 1 && (
                <text
                  x="46"
                  y="4"
                  fontSize="19"
                  fill={INK.green}
                  fontWeight="700"
                >
                  ⟲
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <p className="px-4 pb-3 text-[13px] text-[var(--soft)]">
        Example with X = {"{1, 2, 3}"}. Tap a set: every set that contains it
        turns green.
      </p>
    </div>
  );
}

/** L₁ ⊥ L₂ and L₂ ⊥ L₃: then L₁ and L₃ are parallel. */
export function Lines({ show = {} }: { show?: Show }) {
  const stage = show.stage ?? 0;
  const [turn, setTurn] = useState(-12);
  const corner = (x: number, lit: boolean) => (
    <path
      d={`M${x + 17} 0V-17H${x}`}
      fill="none"
      stroke={lit ? INK.green : INK.soft}
      strokeWidth={lit ? 3.4 : 2}
    />
  );
  const tone = (i: number) =>
    stage === 3 && i !== 1
      ? INK.red
      : stage === 1 && i === 0
        ? INK.amber
        : INK.blue;
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label="Line L2 is perpendicular to the lines L1 and L3"
      >
        <g transform={`translate(${W / 2} ${H / 2 + 8}) rotate(${turn})`}>
          <line x1="-205" x2="205" stroke={tone(1)} strokeWidth="4" />
          {[-88, 88].map((x, i) => (
            <g key={x}>
              <line
                x1={x}
                x2={x}
                y1="-128"
                y2="128"
                stroke={tone(i * 2)}
                strokeWidth="4"
              />
              {corner(x, stage === 2 ? i === 0 : stage === 3)}
              <text
                x={x + 14}
                y="-108"
                fontFamily={MATHS}
                fontSize="22"
                fill={tone(i * 2)}
              >
                {i ? "L₃" : "L₁"}
              </text>
            </g>
          ))}
          <text x="184" y="-14" fontFamily={MATHS} fontSize="22" fill={tone(1)}>
            L₂
          </text>
          {stage === 3 && (
            <g className="mx-rise">
              <line
                x1="-78"
                x2="78"
                y1="64"
                y2="64"
                stroke={INK.red}
                strokeWidth="2.6"
                strokeDasharray="7 6"
              />
              <text
                x="0"
                y="88"
                textAnchor="middle"
                {...label({ fill: INK.red })}
              >
                parallel, never meet
              </text>
            </g>
          )}
        </g>
      </svg>
      <div className="px-4 pb-3">
        <Slide
          label="Turn"
          min={-60}
          max={60}
          step={1}
          value={turn}
          onChange={setTurn}
          shown={`${String(turn).replace("-", "−")}°`}
        />
      </div>
    </div>
  );
}

/** x → f(x) → g(f(x)): two functions one after the other. */
export function Chain({
  sets,
  f,
  g,
  names = ["A", "B", "C"],
  by = ["f", "g"],
  show = {},
}: {
  sets: [string[], string[], string[]];
  f: [number, number][];
  g: [number, number][];
  names?: [string, string, string];
  by?: [string, string];
  show?: Show;
}) {
  const stage = show.stage ?? 0;
  const known = show.known ?? 3;
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const [near, setNear] = useState<number | null>(null);
  const at = near ?? show.trace ?? null;
  const middle = at === null ? null : (f.find(([a]) => a === at)?.[1] ?? null);
  const last =
    middle === null ? null : (g.find(([b]) => b === middle)?.[1] ?? null);
  const X = [78, W / 2, W - 78];
  const Y = (i: number, n: number) =>
    192 + (i - (n - 1) / 2) * Math.min(62, 240 / n);
  const arrow = (
    from: number,
    a: number,
    b: number,
    lit: boolean,
    color: "blue" | "amber",
  ) => {
    const [x1, x2] = [X[from] + 21, X[from + 1] - 26];
    const [y1, y2] = [Y(a, sets[from].length), Y(b, sets[from + 1].length)];
    return (
      <line
        key={`${from}${a}${b}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={INK[color]}
        strokeWidth={lit ? 4 : 2.2}
        strokeOpacity={lit || at === null ? 0.95 : 0.2}
        markerEnd={`url(#${id}${color})`}
      />
    );
  };
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label="Function f from A to B followed by g from B to C"
      >
        <defs>
          <Head id={`${id}blue`} color={INK.blue} />
          <Head id={`${id}amber`} color={INK.amber} />
          <Head id={`${id}green`} color={INK.green} />
        </defs>
        {sets.map((set, k) => (
          <g key={k}>
            <ellipse
              cx={X[k]}
              cy="192"
              rx="48"
              ry={Math.min(150, set.length * 31 + 26)}
              fill="#fff"
              stroke={INK.ink}
              strokeOpacity="0.5"
              strokeWidth="1.8"
            />
            <text
              x={X[k]}
              y="26"
              textAnchor="middle"
              fontFamily={MATHS}
              fontSize="20"
              fill={INK.ink}
            >
              {names[k]}
            </text>
          </g>
        ))}
        <g
          fontFamily={MATHS}
          fontSize="24"
          fontStyle="italic"
          textAnchor="middle"
        >
          <text x={(X[0] + X[1]) / 2} y="44" fill={INK.blue}>
            {by[0]}
          </text>
          {stage >= 1 && (
            <text x={(X[1] + X[2]) / 2} y="44" fill="#a86a00">
              {by[1]}
            </text>
          )}
        </g>
        {f.map(([a, b]) => arrow(0, a, b, at === a, "blue"))}
        {stage >= 1 && g.map(([a, b]) => arrow(1, a, b, middle === a, "amber"))}
        {stage >= 2 && at !== null && last !== null && (
          <g className="mx-rise">
            <path
              d={`M${X[0]} ${Y(at, sets[0].length) + 21}C${X[0] + 40} 398 ${X[2] - 40} 398 ${X[2]} ${Y(last, sets[2].length) + 26}`}
              fill="none"
              stroke={INK.green}
              strokeWidth="4"
              markerEnd={`url(#${id}green)`}
            />
            <text
              x={W / 2}
              y="372"
              textAnchor="middle"
              fontFamily={MATHS}
              fontSize="21"
              fill={INK.green}
              stroke="#fff"
              strokeWidth="6"
              paintOrder="stroke"
            >
              {by[1]}o{by[0]}
            </text>
          </g>
        )}
        {sets.map((set, k) =>
          set.map((name, i) => {
            const lit = [at, middle, last][k] === i && (k < 2 || stage >= 1);
            return (
              <g
                key={`${k}${i}`}
                transform={`translate(${X[k]} ${Y(i, set.length)})`}
                onClick={k ? undefined : () => setNear(near === i ? null : i)}
                className={k ? undefined : "cursor-pointer"}
              >
                <circle
                  r="20"
                  fill={lit ? (stage >= 2 ? INK.green : INK.blue) : "#fff"}
                  stroke={INK.ink}
                  strokeWidth="2"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily={MATHS}
                  fontSize="17"
                  fill={lit ? "#fff" : INK.ink}
                >
                  {k < known ? name.replace("-", "−") : "?"}
                </text>
              </g>
            );
          }),
        )}
      </svg>
      {sets[0].length > 1 && (
        <p className="px-4 pb-3 text-[13px] text-[var(--soft)]">
          Tap an element of {names[0]} and follow its way.
        </p>
      )}
    </div>
  );
}
