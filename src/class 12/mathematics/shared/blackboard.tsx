"use client";

import React, { useId, type ReactNode } from "react";
import { useLook } from "./device";
import { px, type Story } from "./frames";
import {
  blend,
  blendWork,
  flip,
  isNumber,
  product,
  productWork,
  show,
  type Entry,
  type Matrix,
} from "./matrix";
import { Kid, type Spot } from "./people";

/* A blackboard with number tiles. It adds, multiplies, turns and compares
   matrices, one place after the other. */

const CHALK = "#F8FAFC";
const ROW = "#38BDF8";
const COLUMN = "#F472B6";
const DONE = "#4ADE80";
const GOLD = "#FACC15";

export interface Labels {
  rows?: string[];
  cols?: string[];
}
export type Stage =
  | {
      kind: "product";
      a: Matrix;
      b: Matrix;
      names: [a: string, b: string, out: string];
      /** For letters: results and calculations of all places. */
      out?: Matrix;
      work?: string[][];
      labels?: { a?: Labels; b?: Labels };
    }
  | {
      kind: "sum";
      terms: { k?: Entry; m: Matrix; name: string }[];
      name: string;
      out?: Matrix;
      work?: string[][];
    }
  | { kind: "turn"; m: Matrix; name: string }
  | {
      /** Is the matrix the same on both sides of the diagonal? */
      kind: "mirror";
      m: Matrix;
      name: string;
      /** 1: equal. −1: opposite numbers. */
      sign: 1 | -1;
    }
  | {
      kind: "equal";
      left: Matrix;
      right: Matrix;
      names: [string, string];
      /** Places to look at, and what we learn there. */
      look: [i: number, j: number, text: string][];
    }
  | {
      kind: "fill";
      m: Matrix;
      name: string;
      work: string[][];
    };

interface Ready {
  stage: Stage;
  places: [number, number][];
  text: (at: number) => string;
  title: string;
}
const all = (m: Matrix) =>
  m.flatMap((row, i) => row.map((_, j): [number, number] => [i, j]));

export const outOf = (stage: Stage): Matrix => {
  switch (stage.kind) {
    case "product":
      return stage.out ?? product(stage.a, stage.b);
    case "sum":
      return (
        stage.out ??
        blend(...stage.terms.map(({ k = 1, m }): [Entry, Matrix] => [k, m]))
      );
    case "turn":
      return flip(stage.m);
    case "equal":
      return stage.right;
    default:
      return stage.m;
  }
};
function prepare(stage: Stage): Ready {
  const out = outOf(stage);
  if (stage.kind === "product")
    return {
      stage,
      places: all(out),
      title: `${stage.names[2]} = ${stage.names[0]} × ${stage.names[1]}`,
      text: (n) => {
        const [i, j] = all(out)[n];
        const work = stage.work?.[i][j] ?? productWork(stage.a, stage.b, i, j);
        return `${work} = ${show(out[i][j])}`;
      },
    };
  if (stage.kind === "sum")
    return {
      stage,
      places: all(out),
      title: stage.name,
      text: (n) => {
        const [i, j] = all(out)[n];
        const work =
          stage.work?.[i][j] ??
          blendWork(
            stage.terms.map(({ k = 1, m }): [Entry, Matrix] => [k, m]),
            i,
            j,
          );
        return `${work} = ${show(out[i][j])}`;
      },
    };
  if (stage.kind === "turn")
    return {
      stage,
      places: all(stage.m),
      title: `Turn rows of ${stage.name} into columns`,
      text: (n) => {
        const [i, j] = all(stage.m)[n];
        return `Row ${i + 1}, column ${j + 1} → row ${j + 1}, column ${i + 1}`;
      },
    };
  if (stage.kind === "mirror") {
    const pairs = all(stage.m).filter(([i, j]) =>
      stage.sign === 1 ? i < j : i <= j,
    );
    return {
      stage,
      places: pairs,
      title:
        stage.sign === 1 ? "Look into the mirror" : "Mirror with a minus sign",
      text: (n) => {
        const [i, j] = pairs[n];
        const [a, b] = [show(stage.m[i][j]), show(stage.m[j][i])];
        if (i === j) return `On the diagonal stands ${a}`;
        return stage.sign === 1
          ? `Place ${i + 1}${j + 1}: ${a}. Place ${j + 1}${i + 1}: ${b}. Equal`
          : `Place ${i + 1}${j + 1}: ${a}. Place ${j + 1}${i + 1}: ${b}. Opposite`;
      },
    };
  }
  if (stage.kind === "equal")
    return {
      stage,
      places: stage.look.map(([i, j]) => [i, j]),
      title: `${stage.names[0]} = ${stage.names[1]}`,
      text: (n) => stage.look[n][2],
    };
  return {
    stage,
    places: all(stage.m),
    title: `Fill the matrix ${stage.name}`,
    text: (n) => {
      const [i, j] = all(stage.m)[n];
      return stage.work[i][j];
    },
  };
}

interface Look {
  /** Colour of a tile. */
  paint?: (i: number, j: number) => string | undefined;
  /** 0: hidden, 1: visible. */
  seen?: (i: number, j: number) => number;
  /** Other text than the entry. */
  labels?: Labels;
}
/** One matrix made of tiles, with chalk brackets. */
function Tiles({
  m,
  at: [x, y],
  cell: [w, h],
  name,
  phone,
  paint,
  seen,
  labels,
}: {
  m: Matrix;
  at: Spot;
  cell: [number, number];
  name?: ReactNode;
  phone: boolean;
} & Look) {
  const [rows, cols] = [m.length, m[0].length];
  const [W, H] = [cols * w, rows * h];
  const bracket = (left: number, s: 1 | -1) =>
    `M${px(left + s * 7)} ${px(y - 3)}H${px(left)}V${px(y + H + 3)}H${px(left + s * 7)}`;
  return (
    <g>
      <g fill="none" stroke={CHALK} strokeWidth="2.6" strokeLinejoin="round">
        <path d={bracket(x - 5, 1)} />
        <path d={bracket(x + W + 5, -1)} />
      </g>
      {m.map((row, i) =>
        row.map((entry, j) => {
          const color = paint?.(i, j);
          const share = seen?.(i, j) ?? 1;
          const text = show(entry);
          const size = Math.min(
            h * 0.44,
            25,
            (w - 9) / (Math.max(1, text.length) * 0.56),
          );
          const [cx, cy] = [x + (j + 0.5) * w, y + (i + 0.5) * h];
          return (
            <g key={`${i}-${j}`}>
              <rect
                x={px(cx - w / 2 + 2)}
                y={px(cy - h / 2 + 2)}
                width={px(w - 4)}
                height={px(h - 4)}
                rx={px(Math.min(9, h * 0.2))}
                fill={share > 0 ? (color ?? "#FFFFFF") : "#0F3D2E"}
                fillOpacity={share > 0 ? 1 : 0.55}
                stroke={share > 0 ? "#0F172A" : "#6EE7B7"}
                strokeOpacity={share > 0 ? 0.25 : 0.5}
                strokeDasharray={share > 0 ? undefined : "4 4"}
              />
              {share > 0 && (
                <text
                  x={px(cx)}
                  y={px(cy + size * 0.36)}
                  textAnchor="middle"
                  fontSize={px(size * Math.min(1, 0.4 + share * 0.6))}
                  fontWeight="800"
                  fill="#0F172A"
                >
                  {text}
                </text>
              )}
            </g>
          );
        }),
      )}
      {name}
      {labels?.rows?.map((text, i) => (
        <text
          key={text}
          x={px(x - 13)}
          y={px(y + (i + 0.5) * h + 4.5)}
          textAnchor="end"
          fontSize={phone ? 11 : 13}
          fontWeight="700"
          fill="#FEF3C7"
        >
          {text}
        </text>
      ))}
      {labels?.cols?.map((text, j) => (
        <text
          key={text}
          x={px(x + (j + 0.5) * w)}
          y={px(y - 10)}
          textAnchor="middle"
          fontSize={phone ? 10.5 : 13}
          fontWeight="700"
          fill="#FEF3C7"
        >
          {text}
        </text>
      ))}
    </g>
  );
}
const Name = ({
  at: [x, y],
  children,
  size = 19,
}: {
  at: Spot;
  children: string;
  size?: number;
}) => (
  <text
    x={px(x)}
    y={px(y)}
    textAnchor="middle"
    fontSize={size}
    fontWeight="800"
    fill={GOLD}
    fontStyle="italic"
  >
    {children}
  </text>
);

/** Room for a sign or a number in front of a matrix. */
const roomFor = (before: string) => 34 + Math.max(0, before.length - 1) * 8;
/** Finds how many rows of matrices fit best. */
function shelves(
  items: { cols: number; rows: number; room: number }[],
  [W, H]: [number, number],
) {
  let best: { cell: [number, number]; rows: number[][]; score: number } | null =
    null;
  for (let count = 1; count <= Math.min(4, items.length); count++) {
    const each = Math.ceil(items.length / count);
    const rows: number[][] = [];
    for (let i = 0; i < items.length; i += each)
      rows.push(
        Array.from(
          { length: Math.min(each, items.length - i) },
          (_, k) => i + k,
        ),
      );
    const w = Math.min(
      ...rows.map(
        (row) =>
          (W - row.reduce((sum, i) => sum + items[i].room, 0) - 12) /
          row.reduce((sum, i) => sum + items[i].cols, 0),
      ),
    );
    const h =
      (H - rows.length * 34) /
      rows.reduce(
        (sum, row) => sum + Math.max(...row.map((i) => items[i].rows)),
        0,
      );
    const cell: [number, number] = [Math.min(100, w), Math.min(64, h)];
    const score = Math.min(cell[0], cell[1] * 1.25);
    if (!best || score > best.score) best = { cell, rows, score };
  }
  return best!;
}

function StageView({
  ready,
  at,
  share,
  box: [left, top, W, H],
}: {
  ready: Ready;
  /** Active place, and how far it is. */
  at: number;
  share: number;
  box: [number, number, number, number];
}) {
  const { phone } = useLook();
  const { stage, places } = ready;
  const [ai, aj] = places[at];
  const done = (i: number, j: number) => {
    const n = places.findIndex(([p, q]) => p === i && q === j);
    return n < at ? 1 : n === at ? Math.max(0, (share - 0.45) / 0.4) : 0;
  };
  const cap = (v: number) => Math.min(1, v);
  if (stage.kind === "product") {
    const { a, b, names, labels } = stage;
    const out = outOf(stage);
    const [m, n, p] = [a.length, b.length, b[0].length];
    const side = labels?.a?.rows ? (phone ? 56 : 92) : 0;
    const head = labels?.b?.cols || labels?.a?.cols ? 18 : 0;
    const gap: Spot = [phone ? 30 : 44, phone ? 26 : 26];
    const w = Math.min(phone ? 74 : 92, (W - gap[0] - 34 - side) / (n + p));
    const h = Math.min(58, (H - gap[1] - 58 - head) / (n + m));
    const x0 = left + (W - (n + p) * w - gap[0] + side) / 2;
    const y0 =
      top + (H - (n + m) * h - gap[1]) / 2 + (labels?.b?.cols ? 14 : 0);
    const A: Spot = [x0, y0 + n * h + gap[1]];
    const B: Spot = [x0 + n * w + gap[0], y0];
    const C: Spot = [B[0], A[1]];
    const inRow = (i: number) => i === ai;
    const inCol = (j: number) => j === aj;
    const cy = C[1] + (ai + 0.5) * h;
    const cx = C[0] + (aj + 0.5) * w;
    return (
      <g>
        <rect
          x={px(A[0])}
          y={px(cy - h / 2)}
          width={px(cx - A[0])}
          height={px(h)}
          fill={ROW}
          opacity="0.3"
        />
        <rect
          x={px(cx - w / 2)}
          y={px(B[1])}
          width={px(w)}
          height={px(cy - B[1])}
          fill={COLUMN}
          opacity="0.3"
        />
        <Tiles
          m={a}
          at={A}
          cell={[w, h]}
          phone={phone}
          paint={(i) => (inRow(i) ? ROW : undefined)}
          labels={labels?.a}
        />
        <Tiles
          m={b}
          at={B}
          cell={[w, h]}
          phone={phone}
          paint={(_, j) => (inCol(j) ? COLUMN : undefined)}
          labels={labels?.b}
        />
        <Tiles
          m={out}
          at={C}
          cell={[w, h]}
          phone={phone}
          seen={(i, j) => cap(done(i, j))}
          paint={(i, j) => (i === ai && j === aj ? DONE : "#DCFCE7")}
        />
        {/* Straight arrows meet at the result. */}
        <g stroke={CHALK} strokeWidth="2.4" fill={CHALK}>
          <path d={`M${px(A[0] + n * w + 9)} ${px(cy)}H${px(C[0] - 13)}`} />
          <path d={`M${px(C[0] - 8)} ${px(cy)}l-9 -5v10Z`} strokeWidth="0.5" />
          <path d={`M${px(cx)} ${px(B[1] + n * h + 6)}V${px(C[1] - 11)}`} />
          <path d={`M${px(cx)} ${px(C[1] - 6)}l-5 -9h10Z`} strokeWidth="0.5" />
        </g>
        <Name at={[A[0] + (n * w) / 2, A[1] - 12 - (labels?.a?.cols ? 16 : 0)]}>
          {names[0]}
        </Name>
        <Name at={[B[0] + (p * w) / 2, B[1] - 12 - (labels?.b?.cols ? 16 : 0)]}>
          {names[1]}
        </Name>
        <Name at={[C[0] + (p * w) / 2, C[1] + m * h + 22]}>{names[2]}</Name>
      </g>
    );
  }
  if (stage.kind === "mirror" || stage.kind === "fill") {
    const { m } = stage;
    const w = Math.min(92, (W - 60) / m[0].length);
    const h = Math.min(56, (H - 50) / m.length);
    const at0: Spot = [
      left + (W - m[0].length * w) / 2,
      top + (H - m.length * h) / 2 + 8,
    ];
    const mirror = stage.kind === "mirror";
    const place = (i: number, j: number): Spot => [
      at0[0] + (j + 0.5) * w,
      at0[1] + (i + 0.5) * h,
    ];
    return (
      <g>
        {mirror && (
          <path
            d={`M${px(at0[0] - 26)} ${px(at0[1] - 18)}L${px(at0[0] + m[0].length * w + 26)} ${px(at0[1] + m.length * h + 18)}`}
            stroke={GOLD}
            strokeWidth="2.6"
            strokeDasharray="9 7"
          />
        )}
        {mirror && ai !== aj && (
          <path
            d={`M${place(ai, aj).map(px).join(" ")}L${place(aj, ai).map(px).join(" ")}`}
            stroke={CHALK}
            strokeWidth="2.4"
            strokeDasharray="4 5"
            opacity={px(cap(share * 2))}
          />
        )}
        <Tiles
          m={m}
          at={at0}
          cell={[w, h]}
          phone={phone}
          seen={mirror ? undefined : (i, j) => cap(done(i, j))}
          paint={(i, j) => {
            if (!mirror) return i === ai && j === aj ? DONE : undefined;
            if (i === ai && j === aj) return ROW;
            if (i === aj && j === ai) return COLUMN;
            return i === j ? "#FEF3C7" : undefined;
          }}
        />
        {!mirror &&
          m.map((_, i) => (
            <text
              key={i}
              x={px(at0[0] - 16)}
              y={px(at0[1] + (i + 0.5) * h + 5)}
              textAnchor="end"
              fontSize="14"
              fontWeight="700"
              fill={i === ai ? ROW : "#A7F3D0"}
            >
              i = {i + 1}
            </text>
          ))}
        {!mirror &&
          m[0].map((_, j) => (
            <text
              key={j}
              x={px(at0[0] + (j + 0.5) * w)}
              y={px(at0[1] - 11)}
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill={j === aj ? COLUMN : "#A7F3D0"}
            >
              j = {j + 1}
            </text>
          ))}
        <Name at={[left + W / 2, at0[1] + m.length * h + 24]}>
          {stage.name}
        </Name>
      </g>
    );
  }
  /* Matrices beside each other: sum, turn and equal. */
  interface Item {
    m: Matrix;
    name: string;
    before: string;
    look: Look;
  }
  const items: Item[] =
    stage.kind === "sum"
      ? [
          ...stage.terms.map(({ k = 1, m, name }, t): Item => {
            const low = /^[-−]/.test(String(k));
            const size = show(low ? String(k).slice(1) : k);
            return {
              m,
              name,
              before: `${t ? (low ? "−" : "+") : low ? "−" : ""}${size === "1" ? "" : size}`,
              look: {
                paint: (i, j) =>
                  i === ai && j === aj
                    ? [ROW, COLUMN, "#FDBA74", "#C4B5FD"][t % 4]
                    : undefined,
              },
            };
          }),
          {
            m: outOf(stage),
            name: stage.name,
            before: "=",
            look: {
              seen: (i, j) => cap(done(i, j)),
              paint: (i, j) => (i === ai && j === aj ? DONE : "#DCFCE7"),
            },
          },
        ]
      : stage.kind === "turn"
        ? [
            {
              m: stage.m,
              name: stage.name,
              before: "",
              look: {
                paint: (i, j) =>
                  i === ai ? (j === aj ? ROW : "#BAE6FD") : undefined,
              },
            },
            {
              m: flip(stage.m),
              name: `${stage.name.length > 1 && !/′$/.test(stage.name) ? `(${stage.name})` : stage.name}′`,
              before: "→",
              look: {
                seen: (i, j) => cap(done(j, i)),
                paint: (i, j) =>
                  j === ai ? (i === aj ? DONE : "#BBF7D0") : undefined,
              },
            },
          ]
        : [
            {
              m: stage.left,
              name: stage.names[0],
              before: "",
              look: {
                paint: (i, j) => (i === ai && j === aj ? ROW : undefined),
              },
            },
            {
              m: stage.right,
              name: stage.names[1],
              before: "=",
              look: {
                paint: (i, j) => (i === ai && j === aj ? COLUMN : undefined),
              },
            },
          ];
  const { cell, rows } = shelves(
    items.map(({ m, before }) => ({
      cols: m[0].length,
      rows: m.length,
      room: roomFor(before),
    })),
    [W, H],
  );
  const [w, h] = cell;
  const highs = rows.map((row) =>
    Math.max(...row.map((i) => items[i].m.length * h)),
  );
  const whole = highs.reduce((a, b) => a + b, 0) + rows.length * 34;
  let y = top + (H - whole) / 2 + 6;
  return (
    <g>
      {rows.map((row, r) => {
        const wide =
          row.reduce(
            (sum, i) =>
              sum + items[i].m[0].length * w + roomFor(items[i].before),
            0,
          ) - 10;
        let x = left + (W - wide) / 2;
        const line = y;
        y += highs[r] + 34;
        return row.map((i) => {
          const { m, name, before, look } = items[i];
          x += roomFor(before) - 8;
          const place: Spot = [x, line + (highs[r] - m.length * h) / 2];
          x += m[0].length * w + 8;
          return (
            <g key={i}>
              <text
                x={px(place[0] - (roomFor(before) - 8) / 2 - 3)}
                y={px(line + highs[r] / 2 + 7)}
                textAnchor="middle"
                fontSize={before.length > 2 ? 15 : 21}
                fontWeight="800"
                fill={CHALK}
              >
                {before}
              </text>
              <Tiles
                m={m}
                at={place}
                cell={cell}
                phone={phone}
                {...look}
                name={
                  <Name
                    at={[
                      place[0] + (m[0].length * w) / 2,
                      place[1] + m.length * h + 20,
                    ]}
                    size={name.length > 7 ? 14 : 17}
                  >
                    {name}
                  </Name>
                }
              />
            </g>
          );
        });
      })}
    </g>
  );
}

export interface BoardSpec {
  title: string;
  stages: Stage[];
  /** Sentence when everything is done. */
  end: string;
  /** Sentence at the beginning. */
  start?: string;
  /** Slider place at the beginning. */
  from?: number;
  /** Number of the child in the picture. */
  kid?: number;
}
/** Place on the slider where each stage ends. */
export const stops = (stages: Stage[]) => {
  let sum = 0;
  return stages.map((stage) => (sum += prepare(stage).places.length));
};
export function blackboard(spec: BoardSpec): Story {
  const { stages, end, start, from = 0, kid = 1 } = spec;
  const ready = stages.map(prepare);
  const ends = stops(stages);
  const total = ends[ends.length - 1];
  const find = (v: number) => {
    const n = Math.min(total - 1, Math.max(0, Math.ceil(v - 1e-6) - 1));
    const s = ends.findIndex((last) => n < last);
    return { s, at: n - (s ? ends[s - 1] : 0), share: v <= 0 ? 0 : v - n };
  };
  return {
    title: spec.title,
    control: {
      id: "place",
      label:
        stages.length > 1
          ? "Go on, place after place"
          : "Go from place to place",
      min: 0,
      max: total,
      step: 0.05,
      initial: from,
      display: (v) => `${Math.floor(v + 0.02)} of ${total}`,
    },
    readouts: (v) => {
      const { s, at } = find(v);
      return [
        ["What we do", ready[s].title],
        ["Now", v < 0.1 ? "nothing yet" : ready[s].text(at)],
      ];
    },
    phone: { view: [0, 0, 360, 470] },
    scene: function Board({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 470] : [640, 380];
      const { s, at, share } = find(v);
      const box: [number, number, number, number] = phone
        ? [16, 16, 328, 384]
        : [22, 18, 596, 292];
      const text = v < 0.1 ? ready[s].title : ready[s].text(at);
      const room = phone ? 276 : 530;
      const size = Math.min(phone ? 15.5 : 18, room / (text.length * 0.6));
      const foot = phone ? 408 : 318;
      return (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1B5E45" />
              <stop offset="1" stopColor="#0E3B2C" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="#FDF3E1" />
          <rect y={foot + 28} width={W} height={H - foot - 28} fill="#E3C79C" />
          <rect
            x={box[0] - 10}
            y={box[1] - 10}
            width={box[2] + 20}
            height={box[3] + 20}
            rx="10"
            fill="#9A6A3A"
          />
          <rect
            x={box[0] - 2}
            y={box[1] - 2}
            width={box[2] + 4}
            height={box[3] + 4}
            rx="5"
            fill={`url(#${id})`}
          />
          <StageView ready={ready[s]} at={at} share={share} box={box} />
          <rect
            x={phone ? 64 : 84}
            y={foot}
            width={phone ? 288 : 546}
            height="46"
            rx="14"
            fill="#fff"
            stroke="#C0222E"
            strokeWidth="2.2"
          />
          <path
            d={`M${phone ? 66 : 86} ${foot + 17}l-13 7l13 6Z`}
            fill="#fff"
            stroke="#C0222E"
            strokeWidth="2"
          />
          <path
            d={`M${phone ? 66.5 : 86.5} ${foot + 17}v13`}
            stroke="#fff"
            strokeWidth="3.4"
          />
          <text
            x={phone ? 208 : 357}
            y={px(foot + 23 + size * 0.36)}
            textAnchor="middle"
            fontSize={px(size)}
            fontWeight="800"
            fill="#111827"
          >
            {text}
          </text>
          <Kid
            at={[phone ? 30 : 42, foot + 26]}
            name=""
            i={kid}
            size={phone ? 0.84 : 1}
          />
        </>
      );
    },
    caption: (v) => {
      if (v < 0.1 && start) return start;
      if (v > total - 0.12) return end;
      const { s, at } = find(v);
      const { stage, places, title } = ready[s];
      const [i, j] = places[at];
      if (stage.kind === "product")
        return `Row ${i + 1} of ${stage.names[0]} times column ${j + 1} of ${stage.names[1]}.`;
      if (stage.kind === "sum")
        return `Row ${i + 1}, column ${j + 1}: take the numbers from the same place.`;
      if (stage.kind === "turn") return `Row ${i + 1} becomes column ${i + 1}.`;
      if (stage.kind === "fill")
        return `Put i = ${i + 1} and j = ${j + 1} into the rule.`;
      if (stage.kind === "equal")
        return "Equal matrices have equal entries at every place.";
      return title;
    },
  };
}
/** Are all numbers known? Then a test can calculate the stage again. */
export const numeric = (m: Matrix) => m.flat().every(isNumber);
