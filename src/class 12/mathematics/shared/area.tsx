import React from "react";
import { chartStory, type Pen } from "./chart-frame";
import { num, px, type Story } from "./frames";
import { nameOfPi, steps, trace } from "./graph";
import { unicodeTex } from "./plain-text";

type Pair = [low: number, high: number];
type Fn = (x: number) => number;

export interface AreaSpec {
  title: string;
  /** Written in the corner, for example "y = x²". */
  name: string;
  /** Height of the strip at x. For `lying` strips: its length at y. */
  f: Fn;
  x: Pair;
  y: Pair;
  from: number;
  to: number;
  /** Area from `from` up to v. Parts below the axis count as plus. */
  upTo: Fn;
  /** The strips lie flat and move upwards. */
  lying?: boolean;
  /** Ellipse or circle with these half axes. The first quarter is measured. */
  oval?: [a: number, b: number];
  /** How often the measured part stands in the whole region. */
  times?: number;
  /** Exact area of the whole region. */
  total: string;
  pi?: boolean;
  start?: number;
  ends?: [from: string, to: string];
}

const UP = "#2563EB";
const DOWN = "#EA580C";

/** Exact region. A thin strip moves through it and leaves the area behind. */
export function areaStory(spec: AreaSpec): Story {
  const { f, x: across, from, to, lying, oval, pi } = spec;
  const times = spec.times ?? 1;
  const letter = lying ? "y" : "x";
  const values = Array.from({ length: 201 }, (_, i) =>
    f(from + ((to - from) * i) / 200),
  );
  // The label of the strip needs room above and below the region.
  const span = spec.y[1] - spec.y[0];
  const up: Pair = lying
    ? spec.y
    : [
        Math.min(
          spec.y[0],
          Math.min(...values) - (Math.min(...values) < 0 ? span * 0.24 : 0),
        ),
        Math.max(spec.y[1], Math.max(...values) + span * 0.24),
      ];
  const ends = (spec.ends ?? []).map(
    (name, i) => [[from, to][i], name, true] as [number, string, boolean],
  );
  const named = ends.filter(([, name]) => name);
  const plain = (marks: [number, string][], long: number) =>
    marks.filter(([at]) =>
      named.every(([end]) => Math.abs(end - at) > long * 0.085),
    );
  const xMarks = [
    ...(pi
      ? steps([across[0] / Math.PI, across[1] / Math.PI], 5).map(
          ([v]) => [v * Math.PI, nameOfPi(v * Math.PI)] as [number, string],
        )
      : plain(steps(across, 7), lying ? 0 : across[1] - across[0])),
    ...(lying ? [] : named),
  ];
  const yMarks = [
    ...plain(steps(up, 6), lying ? up[1] - up[0] : 0),
    ...(lying ? named : []),
  ];
  // Pieces above and below the axis get different colours.
  const cuts = [from];
  for (let i = 1; i <= 400; i++) {
    const [a, b] = [i - 1, i].map((k) => from + ((to - from) * k) / 400);
    if (f(a + 1e-9) * f(b + 1e-9) < 0 && b < to - 1e-9) {
      let [low, high] = [a, b];
      for (let k = 0; k < 50; k++) {
        const mid = (low + high) / 2;
        if (f(low + 1e-12) * f(mid) <= 0) high = mid;
        else low = mid;
      }
      cuts.push(
        Math.abs(high - Math.round(high)) < 1e-6 ? Math.round(high) : high,
      );
    }
  }
  cuts.push(to);
  const pieces = cuts.slice(1).map((end, i) => ({ start: cuts[i], end }));
  const half = 0.008 * (to - from) + 1e-9;
  const full = (v: number) => v >= to - half;

  const draw = (v: number, { X, Y, plot, thick, pin }: Pen) => {
    /** Region between the axis and the curve, from a to b. */
    const region = (a: number, b: number, side: 1 | -1 = 1, flip = 1) => {
      if (b - a < 1e-6) return "";
      const points = Array.from({ length: 91 }, (_, i) => {
        const u = a + ((b - a) * i) / 90;
        const size = side * f(u);
        return lying ? `${X(size)} ${Y(u)}` : `${X(flip * u)} ${Y(size)}`;
      });
      const [first, last] = lying
        ? [`${X(0)} ${Y(a)}`, `${X(0)} ${Y(b)}`]
        : [`${X(flip * a)} ${Y(0)}`, `${X(flip * b)} ${Y(0)}`];
      return `M${first}L${points.join("L")}L${last}Z`;
    };
    const size = f(v);
    const strip = lying
      ? {
          x: Math.min(X(0), X(size)),
          y: Y(v) - 4,
          width: Math.abs(X(size) - X(0)),
          height: 8,
        }
      : {
          x: X(v) - 4,
          y: Math.min(Y(0), Y(size)),
          width: 8,
          height: Math.abs(Y(size) - Y(0)),
        };
    const falls = f(Math.min(to, v + half)) < f(Math.max(from, v - half));
    const below = size < -1e-9;
    const round = oval && {
      cx: X(0),
      cy: Y(0),
      rx: px(X(oval[0]) - X(0)),
      ry: px(Y(0) - Y(oval[1])),
    };
    return (
      <>
        {/* Whole region, still empty */}
        {round && <ellipse {...round} fill={times > 1 ? "#E3EEFC" : "#fff"} />}
        {(!oval || times === 1) && (
          <path d={region(from, to)} fill="#E2E8F0" opacity="0.8" />
        )}
        {/* Part that the strip has covered */}
        {times === 4 && (
          <g fill="#93C5FD" opacity="0.7">
            <path d={region(from, v, -1)} />
            <path d={region(from, v, 1, -1)} />
            <path d={region(from, v, -1, -1)} />
          </g>
        )}
        {pieces.map(({ start, end }) => (
          <path
            key={start}
            d={region(start, Math.min(end, v))}
            fill={f((start + end) / 2) >= 0 ? "#60A5FA" : "#FDBA74"}
            opacity="0.92"
          />
        ))}
        <path
          d={`M${plot.left} ${Y(0)}H${plot.right}M${X(0)} ${plot.top}V${plot.floor}`}
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <g
          fill="none"
          stroke="#1E3A8A"
          strokeWidth={thick}
          strokeLinecap="round"
        >
          {round && <ellipse {...round} />}
          {!oval && !lying && <path d={trace(f, across, X, Y, up, 300)} />}
          {lying && (
            <path
              d={trace(f, up, Y, X, across, 300).replace(
                /([ML])(-?[\d.]+) (-?[\d.]+)/g,
                "$1$3 $2",
              )}
            />
          )}
        </g>
        {/* Boundary lines */}
        {named.map(([at]) => (
          <line
            key={at}
            {...(lying
              ? { x1: plot.left, x2: plot.right, y1: Y(at), y2: Y(at) }
              : { x1: X(at), x2: X(at), y1: plot.top, y2: plot.floor })}
            stroke="#C0222E"
            strokeWidth="1.8"
            strokeDasharray="7 6"
          />
        ))}
        {/* The moving strip */}
        <rect
          {...strip}
          fill={below ? DOWN : UP}
          stroke="#fff"
          strokeWidth="1.5"
          rx="2"
        />
        {pin({
          x: lying ? size : v,
          y: lying ? v : size,
          text: `${lying ? "x" : "y"} = ${num(size)}`,
          color: below ? "#C2410C" : "#1D4ED8",
          side: lying ? "right" : below ? "down" : "up",
          // The label stands where the curve is not in its way.
          lean: falls !== below ? 1 : -1,
        })}
      </>
    );
  };
  return {
    ...chartStory({
      title: spec.title,
      x: across,
      y: up,
      round: Boolean(oval),
      xMarks: oval && !spec.ends ? undefined : xMarks,
      yMarks: oval ? undefined : yMarks,
      draw,
      grab: (x, y) => (lying ? y : oval ? Math.abs(x) : x),
      control: {
        id: "v",
        label: `Place of the strip: ${letter}`,
        min: from,
        max: to,
        step: (to - from) / 200,
        initial: spec.start ?? from + (to - from) * 0.4,
        display: (v) => (pi ? `${num(v / Math.PI)}π` : num(v)),
      },
      readouts: (v) => [
        [
          lying ? "Length of the strip" : "Height of the strip",
          num(Math.abs(f(v))),
        ],
        [
          times > 1 ? `Area so far, ${times} parts` : "Area so far",
          num(spec.upTo(v) * times),
        ],
        ["Whole area", spec.total],
      ],
      cards: (v) => [
        {
          name: "The curve",
          tex: unicodeTex(spec.name),
          color: "#1E3A8A",
        },
        full(v)
          ? { name: "Whole area", text: spec.total, color: "#15803D" }
          : {
              name: "Area so far",
              text: num(spec.upTo(v) * times),
              color: "#2563EB",
            },
      ],
      caption: (v) =>
        full(v)
          ? `The strip has covered the whole region. The area is ${spec.total}.`
          : times > 1
            ? "The strip moves through one quarter. The other three quarters are equal, so we take 4 times this area."
            : f(v) < -1e-9
              ? "Here the curve is below the axis. We count this area as plus, without the minus sign."
              : "Pull the strip. The coloured part is the area that it has covered.",
    }),
    area: { f, range: [from, to], upTo: spec.upTo },
  };
}
