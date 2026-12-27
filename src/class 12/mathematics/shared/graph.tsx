import React, { useId } from "react";
import { curveFrame, type CurveView, type Turn } from "./curve-frame";
import { num, px, type Story } from "./frames";
import { scale, steps, trace, Words } from "./graph-math";

export { scale, steps, trace, Words };
export type { Turn };

type Pair = [low: number, high: number];
type Mark = [at: number, name: string];
type Fn = (x: number) => number;

export const GREEN = "#16A34A";
export const RED = "#DC2626";
export const BLUE = "#2563EB";
const INK = "#1E293B";

export interface CurveSpec {
  title: string;
  /** Written in the corner, for example "f(x) = x²". */
  name: string;
  f: Fn;
  /** Exact derivative. */
  d: Fn;
  x: Pair;
  y: Pair;
  /** The question looks only at this part. The rest is grey. */
  only?: Pair;
  /** Whether the ends of `only` belong to it. */
  ends?: [boolean, boolean];
  turns?: Turn[];
  marks?: Mark[];
  /** Angles are written as a part of π. */
  pi?: boolean;
  start?: number;
  step?: number;
  /** Fewer digits for large values. */
  digits?: number;
  letter?: string;
  /** Hides the walker, for a curve that is too steep. */
  calm?: boolean;
}

const slopeWord = (s: number) =>
  Math.abs(s) < 0.004 ? "0" : s > 0 ? `+${num(s)}` : num(s);

/**
 * Exact graph of a function with a walker on it. Green parts climb, red parts
 * fall. The number line below shows the sign of the derivative.
 */
export function curveStory(spec: CurveSpec): Story {
  const { f, d, x: across, turns = [], pi, letter = "x" } = spec;
  const only = spec.only ?? across;
  const step = spec.step ?? (pi ? Math.PI / 60 : (only[1] - only[0]) / 120);
  const write = (x: number) =>
    pi && Math.abs(x) > 1e-9 ? `${num(x / Math.PI)}π` : num(x);
  const value = (y: number) =>
    !Number.isFinite(y)
      ? "no value"
      : Math.abs(y) > 1e6
        ? "very large"
        : num(y, spec.digits ?? 2);
  const cuts = [
    only[0],
    ...turns.map((t) => t.x).filter((x) => x > only[0] && x < only[1]),
    only[1],
  ].sort((a, b) => a - b);
  const parts = cuts.slice(1).map((to, i) => {
    const from = cuts[i];
    return { from, to, rises: d((from + to) / 2) > 0 };
  });
  const marks =
    spec.marks ??
    (pi
      ? Array.from({ length: 17 }, (_, i): Mark => {
          const n = i - 4;
          return [(n * Math.PI) / 2, nameOfPi((n * Math.PI) / 2)];
        }).filter(([x]) => x >= across[0] && x <= across[1])
      : steps(across));
  const view: CurveView = {
    ...spec,
    letter,
    turns,
    only,
    cut: Boolean(spec.only),
    endNames: only.map((x) =>
      pi || Math.abs(x - Math.PI) < 1e-9 ? nameOfPi(x) : num(x),
    ) as [string, string],
    parts,
    marks,
    step,
    write,
  };
  const caption = (x: number) => {
    const s = d(x);
    const best = turns.find(
      (t) => t.tag && Math.abs(t.x - x) < (only[1] - only[0]) * 0.008,
    );
    const end = spec.only && best && only.some((x0) => x0 === best.x);
    if (best && end)
      return `This end of the interval is the ${best.kind === "max" ? "highest" : "lowest"} place: ${best.tag}.`;
    if (best)
      return best.kind === "max"
        ? `Here is the top of a hill: ${best.tag}. Left of it the curve climbs, right of it the curve falls.`
        : `Here is the bottom of a valley: ${best.tag}. Left of it the curve falls, right of it the curve climbs.`;
    if (!Number.isFinite(s) || !Number.isFinite(f(x)))
      return "At this place the curve has no slope.";
    const steep = (across[1] - across[0]) / (spec.y[1] - spec.y[0]);
    return Math.abs(s) * steep < 0.02
      ? "The curve is flat here: the slope is 0."
      : s > 0
        ? "Green: the walker goes up. The slope is positive, so the function increases."
        : "Red: the walker goes down. The slope is negative, so the function decreases.";
  };
  return {
    title: spec.title,
    control: {
      id: "x",
      label: `Walk along the curve: ${letter}`,
      min: only[0],
      max: only[1],
      step,
      initial: spec.start ?? only[0] + (only[1] - only[0]) * 0.15,
      display: write,
    },
    readouts: (x) => {
      const s = d(x);
      return [
        [letter, write(x)],
        [`f(${letter})`, value(f(x))],
        [
          `Slope f′(${letter})`,
          !Number.isFinite(s)
            ? "no value"
            : Math.abs(s) > 1e6
              ? "very large"
              : slopeWord(s),
        ],
      ];
    },
    plain: curveFrame(view, caption),
    curve: { f, d, range: only, turns },
  };
}

/** Writes 2.356 as 3π/4. */
export function nameOfPi(x: number) {
  if (Math.abs(x) < 1e-9) return "0";
  for (const below of [1, 2, 3, 4, 6, 8, 12]) {
    const top = (Math.abs(x) / Math.PI) * below;
    if (Math.abs(top - Math.round(top)) > 1e-6) continue;
    const n = Math.round(top);
    return `${x < 0 ? "−" : ""}${n === 1 ? "" : n}π${below === 1 ? "" : `/${below}`}`;
  }
  return num(x);
}

/** White card with a coloured edge on top. */
export function Panel({
  box: [left, top, width, height],
  color,
}: {
  box: [left: number, top: number, width: number, height: number];
  color: string;
}) {
  return (
    <g>
      <rect
        x={left}
        y={top}
        width={width}
        height={height}
        rx="11"
        fill="#fff"
        stroke="#CBD5E1"
        strokeWidth="1.2"
      />
      <path
        d={`M${left + 1} ${top + 11}q0 -10 10 -10h${width - 22}q10 0 10 10q-2 -6 -10 -6h${22 - width}q-8 0 -10 6Z`}
        fill={color}
      />
    </g>
  );
}

/** Small graph beside a drawing. Its point moves with the drawing. */
export function MiniGraph({
  box,
  f,
  x,
  y,
  v,
  names,
  best,
  lowest = false,
  color = BLUE,
}: {
  box: [left: number, top: number, width: number, height: number];
  f: Fn;
  x: Pair;
  y: Pair;
  v: number;
  names: [across: string, up: string];
  /** The turning point of the curve and its label. */
  best?: [x: number, name: string];
  /** The turning point is a minimum. */
  lowest?: boolean;
  color?: string;
}) {
  const [left, top, width, height] = box;
  const { X, Y } = scale(x, y, [left + 16, top + 38, width - 32, height - 66]);
  const base = top + height - 28;
  const id = useId().replaceAll(":", "");
  const found = best && Math.abs(v - best[0]) < (x[1] - x[0]) * 0.012;
  const now = Math.min(y[1], Math.max(y[0], f(v)));
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect
            x={left + 14}
            y={top + 32}
            width={width - 28}
            height={height - 59}
          />
        </clipPath>
      </defs>
      <Panel box={box} color={color} />
      <path
        d={`M${left + 16} ${top + 32}V${base}H${left + width - 12}`}
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <Words x={left + 14} y={top + 23} anchor="start" size={14}>
        {names[1]}
      </Words>
      <Words x={left + width - 12} y={top + height - 9} anchor="end" size={14}>
        {names[0]}
      </Words>
      <g clipPath={`url(#${id})`}>
        <path
          d={trace(f, x, X, Y, y, 120)}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {best && (
        <g>
          <line
            x1={X(best[0])}
            x2={X(best[0])}
            y1={Y(f(best[0]))}
            y2={base}
            stroke="#64748B"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d={`M${px(X(best[0]) - 26)} ${Y(f(best[0]))}h52`}
            stroke={lowest ? BLUE : "#C0222E"}
            strokeWidth="3"
          />
          <Words
            x={Math.min(left + width - 78, Math.max(left + 40, X(best[0])))}
            y={top + height - 9}
            size={14}
            color="#C0222E"
          >
            {best[1]}
          </Words>
        </g>
      )}
      <line
        x1={X(v)}
        x2={X(v)}
        y1={Y(now)}
        y2={base}
        stroke="#F59E0B"
        strokeWidth="2.5"
      />
      <circle
        cx={X(v)}
        cy={Y(now)}
        r="8"
        fill={found ? GREEN : "#F59E0B"}
        stroke="#fff"
        strokeWidth="2.5"
      />
      {found && (
        <Words
          x={Math.min(left + width - 50, Math.max(left + 50, X(v)))}
          y={lowest ? Y(now) - 16 : Math.max(top + 46, Y(now) + 28)}
          size={15}
          color="#15803D"
        >
          {lowest ? "minimum!" : "maximum!"}
        </Words>
      )}
    </g>
  );
}
