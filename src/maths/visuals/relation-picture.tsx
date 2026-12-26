"use client";

import React, { useId, useMemo, useState } from "react";
import { classes, type Pair } from "../lib/relation";
import type { Item, Show } from "../lib/types";
import { Choose, Head, INK, MATHS, neat, ROOMS, useGlide, WORDS } from "./kit";

const W = 520;
const H = 400;
const same = (list: Pair[] | undefined, a: number, b: number) =>
  !!list?.some(([p, q]) => p === a && q === b);

/** "-2" with a real minus sign. */
const signed = (label: string) => label.replace("-", "−");

/** Small picture inside or above an element. */
function Glyph({ item, r }: { item: Item; r: number }) {
  const glyph = item.glyph;
  if (!glyph) return null;
  if (glyph.is === "person") {
    const tone = ROOMS[(glyph.tone ?? 0) % ROOMS.length];
    const tall = (glyph.tall ?? 1) * r * 1.9;
    const head = r * 0.36;
    return (
      <g>
        <circle cy={r - tall + head} r={head} fill={tone} />
        <path
          d={`M${-r * 0.5} ${r} V${r - tall + head * 3.4} Q${-r * 0.5} ${r - tall + head * 2.3} 0 ${r - tall + head * 2.3} T${r * 0.5} ${r - tall + head * 3.4} V${r} Z`}
          fill={tone}
        />
      </g>
    );
  }
  if (glyph.is === "book") {
    // A closed book: two covers, a round spine and its pages between them.
    const thick = 6 + glyph.pages / 20;
    const [left, wide] = [-r * 0.95, r * 1.9];
    return (
      <g>
        <rect
          x={left}
          y={-thick / 2 - 4}
          width={wide}
          height={thick + 8}
          rx="5"
          fill={INK.blue}
        />
        <rect
          x={left + 8}
          y={-thick / 2}
          width={wide - 8}
          height={thick}
          fill="#fbf3df"
        />
        {Array.from({ length: Math.floor(thick / 4) }, (_, i) => (
          <line
            key={i}
            x1={left + 9}
            x2={left + wide}
            y1={-thick / 2 + 3 + i * 4}
            y2={-thick / 2 + 3 + i * 4}
            stroke="#cbb98c"
            strokeWidth="0.8"
          />
        ))}
      </g>
    );
  }
  const corners = Array.from({ length: glyph.sides }, (_, i) => {
    const a = (i / glyph.sides) * Math.PI * 2 - Math.PI / 2 + (glyph.turn ?? 0);
    const far = r * 0.9 * (glyph.size ?? 1);
    return `${neat(Math.cos(a) * far)},${neat(Math.sin(a) * far)}`;
  });
  return (
    <polygon
      points={corners.join(" ")}
      fill="#eaf0ff"
      stroke={INK.blue}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  );
}

export function RelationPicture({
  items,
  pairs: given,
  show = {},
  view: first = "arrows",
  caption,
  onToggle,
  fixedView = false,
}: {
  items: Item[];
  pairs: Pair[];
  show?: Show;
  view?: "arrows" | "table";
  caption?: string;
  /** Makes the picture editable. */
  onToggle?: (a: number, b: number) => void;
  fixedView?: boolean;
}) {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const [chosen, setChosen] = useState<{
    view: "arrows" | "table";
    by?: string;
  }>({ view: first });
  const [from, setFrom] = useState<number | null>(null);
  const [near, setNear] = useState<number | null>(null);
  const pairs = show.pairs ?? given;
  const n = items.length;
  // A step can ask for a view; the student can still change it afterwards.
  const view =
    show.view && chosen.by !== JSON.stringify(show) ? show.view : chosen.view;
  const setView = (next: "arrows" | "table") =>
    setChosen({ view: next, by: JSON.stringify(show) });

  const room = useMemo(() => classes(n, pairs), [n, pairs]);
  const glyphs = items.some((item) => item.glyph);
  // Small pictures need more room than numbers.
  const r = glyphs
    ? show.rooms
      ? n > 5
        ? 20
        : 26
      : n <= 4
        ? 36
        : 28
    : n <= 5
      ? 25
      : n <= 7
        ? 22
        : n <= 9
          ? 19
          : n <= 13
            ? 16
            : 14.5;

  const goal = useMemo(() => {
    const rooms = Math.max(...room) + 1;
    const places: number[] = [];
    const seats = Array.from({ length: rooms }, (_, k) =>
      items.map((_, i) => i).filter((i) => room[i] === k),
    );
    const cols = rooms <= 4 ? rooms : Math.ceil(rooms / 2);
    items.forEach((item, i) => {
      if (show.rooms) {
        const k = room[i];
        const [cx, cy, rx, ry] = roomBox(k, rooms, cols);
        const mates = seats[k];
        const a = (mates.indexOf(i) / mates.length) * Math.PI * 2 - Math.PI / 2;
        const out = mates.length < 2 ? 0 : 0.56;
        places.push(cx + Math.cos(a) * rx * out, cy + Math.sin(a) * ry * out);
      } else if (item.at)
        places.push(40 + item.at[0] * (W - 80), 34 + item.at[1] * (H - 68));
      else {
        const a =
          (i / n) * Math.PI * 2 - Math.PI / 2 - (n % 2 ? 0 : Math.PI / n);
        const out = n > 9 ? 148 : 128;
        places.push(
          W / 2 + Math.cos(a) * out * 1.12,
          H / 2 + 4 + Math.sin(a) * out,
        );
      }
    });
    return places;
  }, [items, n, room, show.rooms]);
  const places = useGlide(goal);
  const at = (i: number): [number, number] => [
    neat(places[i * 2]),
    neat(places[i * 2 + 1]),
  ];

  const talked = [
    ...(show.mark ?? []),
    ...(show.good ?? []),
    ...(show.miss ?? []),
  ];
  const quiet = talked.length > 0 || near !== null;
  const tone = (a: number, b: number) =>
    same(show.good, a, b)
      ? "green"
      : same(show.mark, a, b)
        ? "amber"
        : show.rooms
          ? "room"
          : "blue";

  function arc(a: number, b: number) {
    const [x1, y1] = at(a);
    if (a === b) {
      let [dx, dy] = [x1 - W / 2, y1 - H / 2];
      if (show.rooms || items[a].at || items[a].glyph) [dx, dy] = [0, -1];
      const far = Math.hypot(dx, dy) || 1;
      const angle = Math.atan2(dy / far, dx / far);
      const start = [
        x1 + Math.cos(angle - 0.55) * r,
        y1 + Math.sin(angle - 0.55) * r,
      ];
      const end = [
        x1 + Math.cos(angle + 0.55) * (r + 3),
        y1 + Math.sin(angle + 0.55) * (r + 3),
      ];
      const size = r * 0.66 + 3;
      return `M${start.map(neat).join(" ")} A${size} ${size} 0 1 1 ${end.map(neat).join(" ")}`;
    }
    const [x2, y2] = at(b);
    const [dx, dy] = [x2 - x1, y2 - y1];
    const far = Math.hypot(dx, dy) || 1;
    const bend = Math.min(26, far * 0.13);
    const [mx, my] = [
      (x1 + x2) / 2 - (dy / far) * bend,
      (y1 + y2) / 2 + (dx / far) * bend,
    ];
    const cut = (px: number, py: number, by: number) => {
      const [ux, uy] = [mx - px, my - py];
      const u = Math.hypot(ux, uy) || 1;
      return [px + (ux / u) * by, py + (uy / u) * by];
    };
    const [sx, sy] = cut(x1, y1, r + 1);
    const [ex, ey] = cut(x2, y2, r + 5);
    const [p, q, u, v, w, z] = [sx, sy, mx, my, ex, ey].map(neat);
    return `M${p} ${q} Q${u} ${v} ${w} ${z}`;
  }

  function touch(i: number) {
    if (!onToggle) {
      setNear(near === i ? null : i);
      return;
    }
    if (from === null) setFrom(i);
    else {
      onToggle(from, i);
      setFrom(null);
    }
  }

  const rooms = Math.max(...room) + 1;
  const cols = rooms <= 4 ? rooms : Math.ceil(rooms / 2);
  const cell = Math.min(46, 330 / n);
  const left = (W - cell * n) / 2 + 12;
  const top = (H - cell * n) / 2 - 8;
  const box = (a: number, b: number) => ({
    x: left + a * cell,
    y: top + (n - 1 - b) * cell,
  });
  const label = (i: number) => items[i].label;
  const plain = items.every(({ label: text }) => text.length <= 3);

  return (
    <div>
      {!fixedView && (
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-3 pt-3">
          <Choose
            label="View of the relation"
            options={[
              ["arrows", "Arrows"],
              ["table", "Table A × A"],
            ]}
            value={view}
            onChange={setView}
          />
          <span className="text-right text-[12px] leading-4 text-[var(--soft)]">
            {onToggle
              ? view === "arrows"
                ? from === null
                  ? "Tap where the arrow starts"
                  : `From ${label(from)} to …?`
                : "Tap a square"
              : caption}
          </span>
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full touch-manipulation select-none"
        role="img"
        aria-label={`Relation with ${pairs.length} pairs: ${pairs
          .slice(0, 40)
          .map(([a, b]) => `${label(a)} to ${label(b)}`)
          .join(", ")}`}
      >
        <defs>
          <Head id={`${id}blue`} color={INK.blue} />
          <Head id={`${id}amber`} color={INK.amber} />
          <Head id={`${id}green`} color={INK.green} />
          <Head id={`${id}red`} color={INK.red} />
          {ROOMS.map((color, k) => (
            <Head key={color} id={`${id}room${k}`} color={color} />
          ))}
        </defs>
        {view === "arrows" ? (
          <g>
            {show.rooms &&
              Array.from({ length: rooms }, (_, k) => {
                const [cx, cy, rx, ry] = roomBox(k, rooms, cols);
                return (
                  <rect
                    key={k}
                    x={cx - rx}
                    y={cy - ry}
                    width={rx * 2}
                    height={ry * 2}
                    rx="20"
                    fill={ROOMS[k % ROOMS.length]}
                    fillOpacity="0.08"
                    stroke={ROOMS[k % ROOMS.length]}
                    strokeOpacity="0.55"
                    strokeWidth="2"
                    className="mx-rise"
                  />
                );
              })}
            {pairs.map(([a, b]) => {
              const color = tone(a, b);
              const loud =
                color === "green" ||
                color === "amber" ||
                near === a ||
                (near === null && !talked.length);
              const k = room[a] % ROOMS.length;
              const stroke = color === "room" ? ROOMS[k] : INK[color as "blue"];
              return (
                <path
                  key={`${a}-${b}`}
                  d={arc(a, b)}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={
                    color === "green" || color === "amber" ? 3.2 : 1.9
                  }
                  opacity={
                    loud
                      ? pairs.length > 26 && color === "blue"
                        ? 0.55
                        : 0.92
                      : quiet
                        ? 0.16
                        : 0.6
                  }
                  markerEnd={`url(#${id}${color === "room" ? `room${k}` : color})`}
                />
              );
            })}
            {show.miss
              ?.filter(([a, b]) => !same(pairs, a, b))
              .map(([a, b]) => (
                <path
                  key={`m${a}-${b}`}
                  d={arc(a, b)}
                  fill="none"
                  stroke={INK.red}
                  strokeWidth="2.8"
                  strokeDasharray="7 6"
                  markerEnd={`url(#${id}red)`}
                  className="mx-rise"
                />
              ))}
            {items.map((item, i) => {
              const [x, y] = at(i);
              const lit = from === i || near === i;
              const color = show.rooms
                ? ROOMS[room[i] % ROOMS.length]
                : INK.ink;
              return (
                <g
                  key={i}
                  transform={`translate(${x} ${y})`}
                  onClick={() => touch(i)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    touch(i);
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Element ${item.label}`}
                  className="cursor-pointer"
                >
                  <circle r={r + 8} fill="transparent" />
                  {item.glyph ? (
                    <>
                      <circle r={r + 2} fill="#fff" />
                      <Glyph item={item} r={r * 0.86} />
                    </>
                  ) : (
                    <circle
                      r={r}
                      fill={lit ? INK.blue : "#fff"}
                      stroke={lit ? INK.blue : color}
                      strokeWidth="2.2"
                    />
                  )}
                  <text
                    y={item.glyph ? r + 17 : 0.5}
                    textAnchor="middle"
                    dominantBaseline={item.glyph ? "auto" : "central"}
                    fontFamily={item.glyph || !plain ? WORDS : MATHS}
                    fontSize={item.glyph ? 13 : plain ? r * 0.98 : 12.5}
                    fontWeight={item.glyph ? 600 : 500}
                    stroke={item.glyph ? "#fff" : undefined}
                    strokeWidth={item.glyph ? 4 : undefined}
                    paintOrder="stroke"
                    fill={lit && !item.glyph ? "#fff" : color}
                  >
                    {signed(item.label)}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          <g>
            <rect
              x={left - 0.5}
              y={top - 0.5}
              width={cell * n + 1}
              height={cell * n + 1}
              fill="#fff"
              stroke={INK.faint}
            />
            {/* The diagonal holds the pairs (a, a). */}
            {items.map((_, i) => (
              <rect
                key={i}
                {...box(i, i)}
                width={cell}
                height={cell}
                fill={INK.blue}
                fillOpacity="0.09"
              />
            ))}
            <line
              x1={left}
              y1={top + cell * n}
              x2={left + cell * n}
              y2={top}
              stroke={INK.blue}
              strokeOpacity="0.4"
              strokeDasharray="5 5"
            />
            {items.map((_, a) =>
              items.map((__, b) => {
                const has = same(pairs, a, b);
                const lack = same(show.miss, a, b) && !has;
                const color = tone(a, b);
                const loud = color !== "blue" || !talked.length;
                const { x, y } = box(a, b);
                return (
                  <g
                    key={`${a}-${b}`}
                    onClick={onToggle ? () => onToggle(a, b) : undefined}
                    className={onToggle ? "cursor-pointer" : undefined}
                  >
                    <rect
                      x={x}
                      y={y}
                      width={cell}
                      height={cell}
                      fill="transparent"
                      stroke={INK.grid}
                    />
                    {has && (
                      <circle
                        cx={x + cell / 2}
                        cy={y + cell / 2}
                        r={cell * 0.27}
                        fill={
                          color === "room"
                            ? ROOMS[room[a] % ROOMS.length]
                            : INK[color as "blue"]
                        }
                        fillOpacity={loud ? 1 : 0.28}
                      />
                    )}
                    {lack && (
                      <circle
                        cx={x + cell / 2}
                        cy={y + cell / 2}
                        r={cell * 0.27}
                        fill="#fff"
                        stroke={INK.red}
                        strokeWidth="2.6"
                        strokeDasharray="4 3"
                        className="mx-rise"
                      />
                    )}
                  </g>
                );
              }),
            )}
            {items.map((item, i) => (
              <g key={i} fontSize={n > 9 ? 11 : 13.5} fill={INK.ink}>
                <text
                  x={left + (i + 0.5) * cell}
                  y={top + cell * n + 19}
                  textAnchor="middle"
                  fontFamily={plain ? MATHS : WORDS}
                >
                  {signed(item.label).slice(0, 6)}
                </text>
                <text
                  x={left - 10}
                  y={top + (n - i - 0.5) * cell + 4.5}
                  textAnchor="end"
                  fontFamily={plain ? MATHS : WORDS}
                >
                  {signed(item.label).slice(0, 6)}
                </text>
              </g>
            ))}
            <g fontSize="12" fill={INK.soft} fontFamily={WORDS}>
              <text
                x={left + (cell * n) / 2}
                y={top + cell * n + 38}
                textAnchor="middle"
              >
                first element a
              </text>
              <text
                transform={`translate(${left - (glyphs ? 56 : 42)} ${top + (cell * n) / 2}) rotate(-90)`}
                textAnchor="middle"
              >
                second element b
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

function roomBox(
  k: number,
  rooms: number,
  cols: number,
): [cx: number, cy: number, rx: number, ry: number] {
  const rows = Math.ceil(rooms / cols);
  const row = Math.floor(k / cols);
  const inRow = row === rows - 1 ? rooms - cols * row : cols;
  const wide = (W - 24) / cols;
  const high = (H - 24) / rows;
  return [
    W / 2 + ((k % cols) - (inRow - 1) / 2) * wide,
    12 + (row + 0.5) * high,
    wide / 2 - 7,
    Math.min(high / 2 - 7, wide / 2 + 40),
  ];
}
