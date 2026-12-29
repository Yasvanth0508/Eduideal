"use client";

import React from "react";
import { useLook } from "./device";
import { px } from "./frames";
import {
  cofactor,
  determinant,
  factor,
  isNumber,
  minus,
  show,
  times,
  without,
  type Entry,
  type Matrix,
} from "./matrix";
import { Mark, type Spot } from "./people";
import { cap, CHALK, COLUMN, DONE, GOLD, Name, ROW, Tiles } from "./tiles";

/* Boards for determinants: the cross of a 2 × 2 determinant, expanding along
   a row or a column, minors and cofactors, and testing a solution. */

export type DetStage =
  | {
      kind: "cross";
      m: Matrix;
      name: string;
      /** For letters: both products and the difference, "calculation = result". */
      work?: [string, string, string];
    }
  | {
      kind: "expand";
      m: Matrix;
      name: string;
      along: ["row" | "col", number];
      /** For letters: three parts and their sum. */
      work?: [calculation: string, result: string][];
    }
  | {
      kind: "cofactor";
      m: Matrix;
      name: string;
      show: "both" | "cofactor";
      /** For letters. */
      minors?: Matrix;
    }
  | { kind: "swap"; m: Matrix; name: string }
  | {
      kind: "test";
      names: string[];
      values: Entry[];
      equations: { a: Entry[]; b: Entry; text?: string }[];
    };
const KINDS = ["cross", "expand", "cofactor", "swap", "test"];
export const isDeterminantStage = (stage: {
  kind: string;
}): stage is DetStage => KINDS.includes(stage.kind);

const SMALL = "₀₁₂₃";
const index = (i: number, j: number) => SMALL[i + 1] + SMALL[j + 1];
const signOf = (i: number, j: number) => ((i + j) % 2 ? "−" : "+");
/** "−15 + 3 − 2" */
const chain = (list: Entry[]) =>
  list
    .map((e, i) => {
      const low = String(e).startsWith("-") || String(e).startsWith("−");
      if (!i) return show(e);
      return low ? ` − ${show(minus(e))}` : ` + ${show(e)}`;
    })
    .join("");
const placesOf = (stage: Extract<DetStage, { kind: "expand" }>) =>
  [0, 1, 2].map((k): [number, number] =>
    stage.along[0] === "row" ? [stage.along[1], k] : [k, stage.along[1]],
  );
/** "8 − 15" for a 2 × 2 determinant. */
const twoWork = ([[a, b], [c, d]]: Matrix) =>
  `${show(times(a, d))} − ${factor(times(b, c))}`;

/** The three parts of an expansion, and their sum. */
export function expandWork(
  stage: Extract<DetStage, { kind: "expand" }>,
): [calculation: string, result: string][] {
  if (stage.work) return stage.work;
  const parts = placesOf(stage).map(([i, j]): [string, Entry] => {
    const e = stage.m[i][j];
    const rest = without(stage.m, i, j);
    const value = times(e, cofactor(stage.m, i, j));
    if (String(e) === "0") return ["0 × (…)", 0];
    return [`${signOf(i, j)} ${factor(e)} × (${twoWork(rest)})`, value];
  });
  return [
    ...parts.map(([text, value]): [string, string] => [text, show(value)]),
    [chain(parts.map(([, value]) => value)), show(determinant(stage.m))],
  ];
}
const minorOf = (
  stage: Extract<DetStage, { kind: "cofactor" }>,
  i: number,
  j: number,
): Entry => stage.minors?.[i][j] ?? determinant(without(stage.m, i, j));
const signed = (e: Entry, i: number, j: number): Entry => {
  if ((i + j) % 2 === 0) return e;
  if (isNumber(e)) return minus(e);
  return `−${e}`;
};

export function determinantPlaces(stage: DetStage): {
  places: [number, number][];
  title: string;
  text: (n: number) => string;
  say: (n: number) => string;
} {
  if (stage.kind === "cross") {
    const [[a, b], [c, d]] = stage.m;
    const work = stage.work ?? [
      `${factor(a)} × ${factor(d)} = ${show(times(a, d))}`,
      `${factor(b)} × ${factor(c)} = ${show(times(b, c))}`,
      `${show(times(a, d))} − ${factor(times(b, c))} = ${show(determinant(stage.m))}`,
    ];
    return {
      places: [
        [0, 0],
        [0, 1],
        [1, 1],
      ],
      title: `Find ${stage.name}`,
      text: (n) => work[n],
      say: (n) =>
        [
          "Green: multiply from the top left to the bottom right.",
          "Pink: multiply from the top right to the bottom left.",
          "Green minus pink. This is the determinant.",
        ][n],
    };
  }
  if (stage.kind === "expand") {
    const spots = placesOf(stage);
    const work = expandWork(stage);
    return {
      places: [...spots, [2, 2]],
      title: `Expand ${stage.name} along ${stage.along[0] === "row" ? "row" : "column"} ${stage.along[1] + 1}`,
      text: (n) =>
        stage.work && n < 3 ? work[n][0] : `${work[n][0]} = ${work[n][1]}`,
      say: (n) => {
        if (n > 2) return "Add the three parts. This is the determinant.";
        const [i, j] = spots[n];
        return String(stage.m[i][j]) === "0"
          ? "The yellow number is 0. So this whole part is 0."
          : `Cover row ${i + 1} and column ${j + 1}. Four blue tiles are left. The sign here is ${signOf(i, j) === "+" ? "plus" : "minus"}.`;
      },
    };
  }
  if (stage.kind === "cofactor") {
    const spots = stage.m.flatMap((row, i) =>
      row.map((_, j): [number, number] => [i, j]),
    );
    return {
      places: spots,
      title:
        stage.show === "both"
          ? "Minors and cofactors"
          : `Cofactors of ${stage.name}`,
      text: (n) => {
        const [i, j] = spots[n];
        const minor = minorOf(stage, i, j);
        const work =
          stage.m.length === 3 && !stage.minors
            ? `${twoWork(without(stage.m, i, j))} = `
            : "";
        return `M${index(i, j)} = ${work}${show(minor)}, A${index(i, j)} = ${show(signed(minor, i, j))}`;
      },
      say: (n) => {
        const [i, j] = spots[n];
        return `Cover row ${i + 1} and column ${j + 1}. The sign of this place is ${signOf(i, j) === "+" ? "plus: M and A are equal" : "minus: A is −M"}.`;
      },
    };
  }
  if (stage.kind === "swap") {
    const [[a, b], [c, d]] = stage.m;
    return {
      places: [
        [0, 0],
        [0, 1],
      ],
      title: `adj ${stage.name}: swap and change signs`,
      text: (n) =>
        n
          ? `${show(b)} → ${show(minus(b))} and ${show(c)} → ${show(minus(c))}`
          : `${show(a)} and ${show(d)} change places`,
      say: (n) =>
        n
          ? "The other two numbers stay, but they change their signs."
          : "The numbers on the main diagonal change places.",
    };
  }
  return {
    places: stage.equations.map((_, i): [number, number] => [i, 0]),
    title: "Test the solution",
    text: (n) => {
      const { a, b, text } = stage.equations[n];
      return (
        text ??
        `${a
          .map((e, k) =>
            String(e) === "0" ? "" : `${factor(e)}×${factor(stage.values[k])}`,
          )
          .filter(Boolean)
          .join(" + ")} = ${show(b)}`
      );
    },
    say: (n) => `Put the numbers into equation ${n + 1}. It fits.`,
  };
}

/** Chalk text that shrinks if there is little room. */
const Chalk = ({
  at: [x, y],
  children,
  size = 18,
  room = 999,
  color = CHALK,
  anchor = "middle",
}: {
  at: Spot;
  children: string;
  size?: number;
  room?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
}) => (
  <text
    x={px(x)}
    y={px(y)}
    textAnchor={anchor}
    fontSize={px(Math.min(size, room / (children.length * 0.56)))}
    fontWeight="700"
    fill={color}
  >
    {children}
  </text>
);
/** One tile with its own place. */
const Plate = ({
  at: [x, y],
  wide,
  high,
  children,
  color = "#fff",
  size = 24,
}: {
  at: Spot;
  wide: number;
  high: number;
  children: string;
  color?: string;
  size?: number;
}) => {
  const font = Math.min(
    size,
    (wide - 10) / (Math.max(1, children.length) * 0.6),
  );
  return (
    <g>
      <rect
        x={px(x - wide / 2)}
        y={px(y - high / 2)}
        width={px(wide)}
        height={px(high)}
        rx={px(Math.min(9, high * 0.2))}
        fill={color}
        stroke="#0F172A"
        strokeOpacity="0.25"
      />
      <text
        x={px(x)}
        y={px(y + font * 0.36)}
        textAnchor="middle"
        fontSize={px(font)}
        fontWeight="800"
        fill="#0F172A"
      >
        {children}
      </text>
    </g>
  );
};
/** Striped covers over a row and a column. They slide in. */
function Covers({
  at: [x, y],
  cell: [w, h],
  n,
  row,
  col,
  share,
}: {
  at: Spot;
  cell: [number, number];
  n: number;
  row: number;
  col: number;
  share: number;
}) {
  const t = cap(share / 0.35);
  if (t <= 0) return null;
  return (
    <g fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" fillOpacity="0.72">
      <rect
        x={px(x - 1)}
        y={px(y + row * h + 1)}
        width={px((n * w + 2) * t)}
        height={px(h - 2)}
        rx="7"
      />
      <rect
        x={px(x + col * w + 1)}
        y={px(y - 1)}
        width={px(w - 2)}
        height={px((n * h + 2) * t)}
        rx="7"
      />
    </g>
  );
}

type Box = [left: number, top: number, wide: number, high: number];
export function DeterminantStage({
  stage,
  at,
  share,
  box: [left, top, W, H],
}: {
  stage: DetStage;
  at: number;
  share: number;
  box: Box;
}) {
  const { phone } = useLook();
  const { text } = determinantPlaces(stage);
  const after = (n: number) =>
    n < at ? 1 : n === at ? cap((share - 0.35) / 0.35) : 0;
  if (stage.kind === "cross" || stage.kind === "swap") {
    const long = Math.max(...stage.m.flat().map((e) => show(e).length));
    const wide = Math.max(phone ? 62 : 74, long * (phone ? 9 : 11) + 14);
    const high = phone ? 50 : 60;
    const [dx, dy] = [wide + (phone ? 40 : 56), high + (phone ? 36 : 46)];
    const mid: Spot = phone
      ? [left + W / 2, top + 100]
      : [left + Math.max(150, dx / 2 + wide / 2 + 28), top + H / 2];
    const home = (i: number, j: number): Spot => [
      mid[0] + (j - 0.5) * dx,
      mid[1] + (i - 0.5) * dy,
    ];
    const edge = [
      mid[0] - dx / 2 - wide / 2 - 16,
      mid[0] + dx / 2 + wide / 2 + 16,
    ];
    const [y0, y1] = [
      mid[1] - dy / 2 - high / 2 - 8,
      mid[1] + dy / 2 + high / 2 + 8,
    ];
    const listLeft = phone ? left + 14 : edge[1] + 26;
    const room = phone ? W - 28 : left + W - 12 - listLeft;
    if (stage.kind === "swap") {
      const turn = cap(at > 0 ? 1 : (share - 0.1) / 0.75);
      const s = turn * turn * (3 - 2 * turn);
      const flip = at > 0 ? cap((share - 0.3) / 0.3) : 0;
      const go = (i: number, j: number): Spot => {
        const [p, q] = [home(i, j), home(1 - i, 1 - j)];
        const bow = Math.sin(Math.PI * s) * 26;
        const far = Math.hypot(q[0] - p[0], q[1] - p[1]);
        return [
          p[0] + (q[0] - p[0]) * s + ((q[1] - p[1]) / far) * bow,
          p[1] + (q[1] - p[1]) * s - ((q[0] - p[0]) / far) * bow,
        ];
      };
      const lines: [string, string][] = [
        ["①", "Main diagonal: change places"],
        ["②", "Other two: change the sign"],
      ];
      return (
        <g>
          <path
            d={`M${px(edge[0] + 8)} ${px(y0)}H${px(edge[0])}V${px(y1)}H${px(edge[0] + 8)}M${px(edge[1] - 8)} ${px(y0)}H${px(edge[1])}V${px(y1)}H${px(edge[1] - 8)}`}
            fill="none"
            stroke={CHALK}
            strokeWidth="2.8"
          />
          {[
            [0, 1],
            [1, 0],
          ].map(([i, j]) => (
            <Plate
              key={i}
              at={home(i, j)}
              wide={wide}
              high={high}
              color={at > 0 ? COLUMN : "#fff"}
            >
              {show(flip > 0.5 ? minus(stage.m[i][j]) : stage.m[i][j])}
            </Plate>
          ))}
          {[0, 1].map((i) => (
            <Plate key={i} at={go(i, i)} wide={wide} high={high} color={DONE}>
              {show(stage.m[i][i])}
            </Plate>
          ))}
          <Name at={[mid[0], y1 + 24]} size={18}>
            {at > 0 && share > 0.65 ? `adj ${stage.name}` : stage.name}
          </Name>
          {lines.map(([sign, line], n) => {
            const y = phone ? top + 262 + n * 50 : mid[1] - 26 + n * 60;
            const live = n === at;
            return (
              <g key={sign} opacity={live ? 1 : n < at ? 0.8 : 0.35}>
                <Chalk
                  at={[listLeft, y]}
                  anchor="start"
                  size={19}
                  color={n ? COLUMN : DONE}
                >
                  {sign}
                </Chalk>
                <Chalk
                  at={[listLeft + 28, y]}
                  anchor="start"
                  size={phone ? 16 : 18}
                  room={room - 30}
                >
                  {line}
                </Chalk>
              </g>
            );
          })}
        </g>
      );
    }
    const rope = (from: Spot, to: Spot, color: string, t: number) => {
      const [ux, uy] = [to[0] - from[0], to[1] - from[1]];
      const far = Math.hypot(ux, uy);
      const out = 0.62 * high;
      const a: Spot = [from[0] - (ux / far) * out, from[1] - (uy / far) * out];
      const goal: Spot = [to[0] + (ux / far) * out, to[1] + (uy / far) * out];
      return (
        <path
          d={`M${px(a[0])} ${px(a[1])}L${px(a[0] + (goal[0] - a[0]) * t)} ${px(a[1] + (goal[1] - a[1]) * t)}`}
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.75"
        />
      );
    };
    const grow = (n: number) => (n < at ? 1 : n === at ? cap(share / 0.45) : 0);
    return (
      <g>
        <path
          d={`M${px(edge[0])} ${px(y0)}V${px(y1)}M${px(edge[1])} ${px(y0)}V${px(y1)}`}
          stroke={CHALK}
          strokeWidth="3"
        />
        {grow(0) > 0 && rope(home(0, 0), home(1, 1), DONE, grow(0))}
        {grow(1) > 0 && rope(home(0, 1), home(1, 0), COLUMN, grow(1))}
        {stage.m.map((row, i) =>
          row.map((entry, j) => (
            <Plate
              key={`${i}${j}`}
              at={home(i, j)}
              wide={wide}
              high={high}
              color={
                i === j
                  ? grow(0) > 0
                    ? DONE
                    : "#fff"
                  : grow(1) > 0
                    ? COLUMN
                    : "#fff"
              }
            >
              {show(entry)}
            </Plate>
          )),
        )}
        {[0, 1, 2].map((n) => {
          const y = phone ? top + 232 + n * 50 : mid[1] - 62 + n * 68;
          const ready = after(n);
          return (
            <g key={n} opacity={ready > 0 ? px(0.3 + 0.7 * ready) : 0.3}>
              <rect
                x={px(listLeft)}
                y={px(y - 22)}
                width={px(room)}
                height="44"
                rx="11"
                fill="#fff"
                fillOpacity={n === 2 ? 0.2 : 0.1}
                stroke={[DONE, COLUMN, GOLD][n]}
                strokeWidth="2"
              />
              <Chalk
                at={[listLeft + room / 2, y + 6.5]}
                size={phone ? 17 : 20}
                room={room - 20}
                color={n === 2 ? GOLD : CHALK}
              >
                {ready > 0
                  ? text(n)
                  : ["green rope", "pink rope", "green − pink"][n]}
              </Chalk>
            </g>
          );
        })}
      </g>
    );
  }
  if (stage.kind === "expand") {
    const spots = placesOf(stage);
    const work = expandWork(stage);
    const [w, h] = phone ? [64, 44] : [72, 60];
    const at0: Spot = phone
      ? [left + (W - 3 * w) / 2, top + 14]
      : [left + 28, top + (H - 3 * h) / 2];
    const live = at < 3 ? spots[at] : null;
    const listLeft = phone ? left + 8 : at0[0] + 3 * w + 34;
    const room = left + W - 8 - listLeft;
    const step = phone ? 58 : 66;
    const listTop = phone ? at0[1] + 3 * h + 38 : top + 42;
    return (
      <g>
        <Tiles
          m={stage.m}
          at={at0}
          cell={[w, h]}
          phone={phone}
          bars
          paint={(i, j) =>
            live
              ? i !== live[0] && j !== live[1] && share > 0.2
                ? ROW
                : undefined
              : spots.some(([p, q]) => p === i && q === j)
                ? GOLD
                : undefined
          }
        />
        {live && (
          <g>
            <Covers
              at={at0}
              cell={[w, h]}
              n={3}
              row={live[0]}
              col={live[1]}
              share={share}
            />
            <Plate
              at={[at0[0] + (live[1] + 0.5) * w, at0[1] + (live[0] + 0.5) * h]}
              wide={w - 4}
              high={h - 4}
              color={GOLD}
            >
              {show(stage.m[live[0]][live[1]])}
            </Plate>
          </g>
        )}
        {spots.map(([i, j], n) => {
          const e = show(stage.m[i][j]);
          const rest = without(stage.m, i, j);
          const long = Math.max(...rest.flat().map((x) => show(x).length));
          const ew = Math.max(42, e.length * 9.5 + 14);
          const cw = Math.max(34, long * 8.4 + 10);
          const result = `= ${work[n][1]}`;
          // Letters need much room. Then the blue tiles on the left are enough.
          const mini = !stage.work;
          const from = 22 + ew + (mini ? 39 + 2 * cw : 14);
          const whole = from + result.length * 10.4;
          const scale = Math.min(1, room / whole);
          const ready = after(n);
          const y = listTop + n * step;
          return (
            <g
              key={n}
              transform={`translate(${px(listLeft)} ${px(y)}) scale(${px(scale)})`}
              opacity={
                ready > 0 ? px(0.4 + 0.6 * ready) : n === at ? 0.7 : 0.38
              }
            >
              <Chalk at={[8, 7]} size={21} color={GOLD}>
                {signOf(i, j)}
              </Chalk>
              <Plate
                at={[22 + ew / 2, 0]}
                wide={ew}
                high={34}
                color={GOLD}
                size={18}
              >
                {e}
              </Plate>
              {mini && (
                <g>
                  <Chalk at={[22 + ew + 11, 6]} size={18}>
                    ×
                  </Chalk>
                  <Tiles
                    m={rest}
                    at={[22 + ew + 27, -23]}
                    cell={[cw, 23]}
                    phone={phone}
                    bars
                    paint={() => (n === at || ready > 0 ? ROW : undefined)}
                  />
                </g>
              )}
              {ready > 0 && (
                <Chalk at={[from, 7]} size={19} anchor="start" color={DONE}>
                  {result}
                </Chalk>
              )}
            </g>
          );
        })}
        <path
          d={`M${px(listLeft)} ${px(listTop + 2.55 * step)}H${px(listLeft + room)}`}
          stroke={CHALK}
          strokeWidth="2"
          opacity="0.6"
        />
        <Chalk
          at={[listLeft + room / 2, listTop + 2.55 * step + (phone ? 26 : 32)]}
          size={phone ? 18 : 22}
          room={room - 6}
          color={after(3) > 0 ? GOLD : "#6EE7B7"}
        >
          {after(3) > 0 ? `${work[3][0]} = ${work[3][1]}` : `${stage.name} = ?`}
        </Chalk>
        {!phone && (
          <Name at={[at0[0] + 1.5 * w, at0[1] + 3 * h + 26]} size={18}>
            {stage.name}
          </Name>
        )}
      </g>
    );
  }
  if (stage.kind === "cofactor") {
    const n = stage.m.length;
    const [ai, aj] = [Math.floor(at / n), at % n];
    const both = stage.show === "both";
    const seen = (i: number, j: number) => after(i * n + j);
    const sets: { m: Matrix; name: string }[] = [
      ...(both
        ? [
            {
              m: stage.m.map((row, i) =>
                row.map((_, j) => minorOf(stage, i, j)),
              ),
              name: "Minors",
            },
          ]
        : []),
      {
        m: stage.m.map((row, i) =>
          row.map((_, j) => signed(minorOf(stage, i, j), i, j)),
        ),
        name: "Cofactors",
      },
    ];
    const count = sets.length;
    const gap = phone ? 30 : 46;
    const w = phone
      ? 0
      : Math.min(78, (W - 40 - gap * count) / (n * (count + 1)));
    const h = phone ? 0 : Math.min(60, w * 0.95);
    const [sw, sh] = phone ? [n === 3 ? 64 : 80, n === 3 ? 46 : 58] : [w, h];
    const [tw, th] = phone
      ? [
          Math.min(both ? 60 : 72, (W - 24 - gap * (count - 1)) / (n * count)),
          n === 3 ? 44 : 54,
        ]
      : [w, h];
    const source: Spot = phone
      ? [left + (W - n * sw) / 2, top + 16]
      : [
          left + (W - (count + 1) * n * w - gap * count) / 2,
          top + (H - n * h) / 2 - 8,
        ];
    const target = (k: number): Spot =>
      phone
        ? [
            left +
              (W - count * n * tw - (count - 1) * gap) / 2 +
              k * (n * tw + gap),
            top + H - n * th - 38,
          ]
        : [source[0] + (k + 1) * (n * w + gap), source[1]];
    return (
      <g>
        <Tiles
          m={stage.m}
          at={source}
          cell={[sw, sh]}
          phone={phone}
          bars
          paint={(i, j) =>
            i !== ai && j !== aj && share > 0.2 ? ROW : undefined
          }
        />
        <Covers
          at={source}
          cell={[sw, sh]}
          n={n}
          row={ai}
          col={aj}
          share={share}
        />
        <Plate
          at={[source[0] + (aj + 0.5) * sw, source[1] + (ai + 0.5) * sh]}
          wide={sw - 4}
          high={sh - 4}
          color={GOLD}
        >
          {show(stage.m[ai][aj])}
        </Plate>
        <Name
          at={[source[0] + (n * sw) / 2, source[1] + n * sh + 24]}
          size={17}
        >
          {stage.name}
        </Name>
        {sets.map(({ m, name }, k) => (
          <g key={name}>
            <Tiles
              m={m}
              at={target(k)}
              cell={[tw, th]}
              phone={phone}
              bars={both}
              seen={seen}
              paint={(i, j) =>
                i === ai && j === aj
                  ? name === "Minors"
                    ? ROW
                    : DONE
                  : undefined
              }
              name={
                <Name
                  at={[target(k)[0] + (n * tw) / 2, target(k)[1] + n * th + 24]}
                  size={17}
                >
                  {name}
                </Name>
              }
            />
            {name === "Cofactors" &&
              m.map((row, i) =>
                row.map((_, j) =>
                  seen(i, j) > 0 ? null : (
                    <Chalk
                      key={`${i}${j}`}
                      at={[
                        target(k)[0] + (j + 0.5) * tw,
                        target(k)[1] + (i + 0.5) * th + 7,
                      ]}
                      size={20}
                      color="#6EE7B7"
                    >
                      {signOf(i, j)}
                    </Chalk>
                  ),
                ),
              )}
          </g>
        ))}
      </g>
    );
  }
  /* Test: put the numbers into the equations. */
  const { names, values, equations } = stage;
  const count = equations.length;
  const top0 = top + (phone ? 34 : 42);
  const each = Math.min(phone ? 84 : 68, (H - 90) / count);
  const [x0, wide] = phone ? [left + 10, W - 20] : [left + 40, W - 80];
  const letters = (a: Entry[], b: Entry) =>
    `${a
      .map((e, k) => {
        if (String(e) === "0") return "";
        const low = /^[-−]/.test(String(e));
        const size = low ? show(minus(e)) : show(e);
        const first = a.slice(0, k).every((u) => String(u) === "0");
        return `${first ? (low ? "−" : "") : low ? " − " : " + "}${size === "1" ? "" : size}${names[k]}`;
      })
      .join("")} = ${show(b)}`;
  return (
    <g>
      {names.map((name, k) => {
        const plate = Math.min(120, (wide - 16) / names.length);
        return (
          <Plate
            key={name}
            at={[
              left + W / 2 + (k - (names.length - 1) / 2) * (plate + 8),
              top0 - 6,
            ]}
            wide={plate}
            high={34}
            color={GOLD}
            size={18}
          >
            {`${name} = ${show(values[k])}`}
          </Plate>
        );
      })}
      {equations.map(({ a, b }, n) => {
        const y = top0 + 26 + (n + 0.5) * each + (phone ? 6 : 0);
        const ready = after(n);
        const live = n === at && share > 0;
        return (
          <g key={n} opacity={live || ready > 0 ? 1 : 0.55}>
            <rect
              x={px(x0)}
              y={px(y - each / 2 + 5)}
              width={px(wide)}
              height={px(each - 10)}
              rx="12"
              fill="#fff"
              fillOpacity={live ? 0.2 : 0.09}
              stroke={ready > 0 ? DONE : "#A7F3D0"}
              strokeWidth={live ? 2.6 : 1.4}
            />
            <Chalk
              at={[x0 + 16, y + (live || ready > 0 ? -5 : 6)]}
              anchor="start"
              size={phone ? 16 : 18}
              room={wide - 60}
            >
              {letters(a, b)}
            </Chalk>
            {(live || ready > 0) && (
              <Chalk
                at={[x0 + 16, y + 17]}
                anchor="start"
                size={phone ? 14.5 : 16}
                room={wide - 60}
                color={GOLD}
              >
                {text(n)}
              </Chalk>
            )}
            {ready > 0 && (
              <Mark at={[x0 + wide - 24, y]} ok size={px(0.6 + 0.6 * ready)} />
            )}
          </g>
        );
      })}
    </g>
  );
}
