import React, { useId } from "react";
import { num, Person, px, Tag, type Story } from "./frames";

type Pair = [low: number, high: number];
type Mark = [at: number, name: string];
type Fn = (x: number) => number;

export const GREEN = "#16A34A";
export const RED = "#DC2626";
export const BLUE = "#2563EB";
const INK = "#1E293B";

/** Places of numbers inside a box of the picture. */
export function scale(
  [x0, x1]: Pair,
  [y0, y1]: Pair,
  [left, top, width, height]: [number, number, number, number],
) {
  return {
    X: (x: number) => px(left + ((x - x0) / (x1 - x0)) * width),
    Y: (y: number) => px(top + height - ((y - y0) / (y1 - y0)) * height),
  };
}
/** Round steps for the numbers on an axis. */
export function steps([low, high]: Pair, count = 7): Mark[] {
  const rough = (high - low) / count;
  const ten = 10 ** Math.floor(Math.log10(rough));
  const size = [1, 2, 5, 10].find((n) => n * ten >= rough)! * ten;
  const marks: Mark[] = [];
  for (let i = Math.ceil(low / size); i * size <= high + 1e-9; i++)
    marks.push([i * size, num(i * size, 4)]);
  return marks;
}
/** Path of a curve. It is broken where the function has no value. */
export function trace(
  f: Fn,
  [from, to]: Pair,
  X: Fn,
  Y: Fn,
  [low, high]: Pair,
  count = 160,
) {
  let path = "";
  let pen = false;
  const reach = high - low;
  for (let i = 0; i <= count; i++) {
    const x = from + ((to - from) * i) / count;
    const y = f(x);
    if (!Number.isFinite(y)) {
      pen = false;
      continue;
    }
    const at = Math.min(high + reach, Math.max(low - reach, y));
    path += `${pen ? "L" : "M"}${X(x)} ${Y(at)}`;
    pen = true;
  }
  return path;
}

export function Words({
  x,
  y,
  size = 15,
  color = INK,
  anchor = "middle",
  weight = 700,
  halo = true,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  /** White edge, so that the text stays clear over lines. */
  halo?: boolean;
  children: string;
}) {
  return (
    <text
      x={px(x)}
      y={px(y)}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={color}
      stroke={halo ? "#fff" : undefined}
      strokeWidth={halo ? 4 : undefined}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}

/** Flag on a hill top, or in a valley. */
function Flag({
  x,
  y,
  color,
  children,
  down = false,
  right,
}: {
  x: number;
  y: number;
  color: string;
  children: string;
  down?: boolean;
  right: number;
}) {
  const wide = children.length * 8 + 18;
  const left = x + wide > right;
  // The walker fits below the cloth of a tall flag.
  const tall = y > 86 ? 78 : 52;
  const top = y + (down ? 14 : -tall);
  return (
    <g>
      <line
        x1={x}
        x2={x}
        y1={y}
        y2={down ? y + 40 : y - tall}
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x={left ? x - wide : x}
        y={top}
        width={wide}
        height="26"
        rx="4"
        fill={color}
      />
      <Words
        x={left ? x - wide / 2 : x + wide / 2}
        y={top + 18}
        size={14.5}
        color="#fff"
        halo={false}
      >
        {children}
      </Words>
      <circle
        cx={x}
        cy={y}
        r="5.5"
        fill={color}
        stroke="#fff"
        strokeWidth="2"
      />
    </g>
  );
}

export interface Turn {
  x: number;
  /** Written under the number line, for example "−2" or "π/4". */
  name: string;
  /** hole: the function has no value here. */
  kind?: "max" | "min" | "flat" | "hole";
  /** Text of the flag. */
  tag?: string;
}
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
  const { f, d, x: across, y: up, turns = [], pi, letter = "x" } = spec;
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
  const box: [number, number, number, number] = [18, 12, 604, 296];
  const { X, Y } = scale(across, up, box);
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
          const top = Math.abs(n) === 2 ? "" : String(Math.abs(n) / 2);
          const half = n % 2 !== 0;
          const body = half
            ? `${Math.abs(n) === 1 ? "" : Math.abs(n)}π/2`
            : `${top}π`;
          return [(n * Math.PI) / 2, `${n < 0 ? "−" : ""}${body}`];
        }).filter(([x]) => x !== 0 && x >= across[0] && x <= across[1])
      : steps(across));
  const zeroY = Y(Math.min(up[1], Math.max(up[0], 0)));
  const zeroX = X(Math.min(across[1], Math.max(across[0], 0)));
  const hasZeroY = up[0] <= 0 && up[1] >= 0;
  const hasZeroX = across[0] <= 0 && across[1] >= 0;
  const line = 338;
  // The name goes to the place where it covers the least of the curve.
  const wide = Math.max(158, spec.name.length * 8.8 + 22);
  const cover = (left: number) => {
    let hits = 0;
    for (let i = 0; i <= 60; i++) {
      const x = across[0] + ((across[1] - across[0]) * i) / 60;
      const [sx, sy] = [X(x), Y(f(x))];
      if (sx > left - 8 && sx < left + wide + 8 && sy > -20 && sy < 84) hits++;
    }
    // The flags need their place too.
    for (const t of turns) {
      if (t.kind !== "max" || !t.tag) continue;
      const long = t.tag.length * 8 + 18;
      const from = X(t.x) + long > 632 ? X(t.x) - long : X(t.x);
      const top = Y(f(t.x)) - (Y(f(t.x)) > 86 ? 78 : 52);
      if (from < left + wide && from + long > left && top < 64) hits += 20;
    }
    if (hasZeroX && zeroX > left && zeroX < left + wide) hits += 1.5;
    return hits;
  };
  const corner = [628 - wide, 12, 320 - wide / 2, 150, 236, 490 - wide].reduce(
    (best, left) => (cover(left) < cover(best) ? left : best),
  );

  function Scene({ v }: { v: number }) {
    const id = useId().replaceAll(":", "");
    const y = f(v);
    const s = d(v);
    const fine = Number.isFinite(y);
    const smooth = Number.isFinite(s);
    const seen = fine && y <= up[1] && y >= up[0];
    // Tangent of a fixed length on the screen.
    const run = X(1) - X(0);
    const rise = (Y(1) - Y(0)) * s;
    const far = Math.hypot(run, rise) || 1;
    const [tx, ty] = [(run / far) * 62, (rise / far) * 62];
    const flat =
      !smooth ||
      Math.abs(s) < 0.02 * ((up[1] - up[0]) / (across[1] - across[0]));
    const tone = flat ? "#7C3AED" : s > 0 ? GREEN : RED;
    const word = !smooth
      ? "corner: no f′"
      : flat
        ? "flat: f′ = 0"
        : s > 0
          ? "going up: f′ > 0"
          : "going down: f′ < 0";
    const at = X(v);
    return (
      <>
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D6EEFF" />
            <stop offset="1" stopColor="#F8FCFF" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <rect x="18" y="12" width="604" height="296" />
          </clipPath>
        </defs>
        <rect width="640" height="380" fill="#fff" />
        <rect width="640" height="312" fill={`url(#${id}-sky)`} />
        <g stroke="#BBD6EA" strokeWidth="1">
          {marks.map(([x]) => (
            <line key={x} x1={X(x)} x2={X(x)} y1="12" y2="308" />
          ))}
          {steps(up, 5).map(([v0]) => (
            <line key={v0} x1="18" x2="622" y1={Y(v0)} y2={Y(v0)} />
          ))}
        </g>
        <g clipPath={`url(#${id}-clip)`}>
          {parts.map(({ from, to, rises }) => (
            <path
              key={from}
              d={`${trace(f, [from + 1e-9, to - 1e-9], X, Y, up)}L${X(to)} ${up[0] > 0 || !hasZeroY ? 308 : zeroY}L${X(from)} ${up[0] > 0 || !hasZeroY ? 308 : zeroY}Z`}
              fill={rises ? "#86EFAC" : "#FCA5A5"}
              opacity="0.38"
            />
          ))}
        </g>
        {/* Axes */}
        <g stroke={INK} strokeWidth="2">
          <line x1="12" x2="630" y1={zeroY} y2={zeroY} />
          {hasZeroX && <line x1={zeroX} x2={zeroX} y1="6" y2="310" />}
        </g>
        {hasZeroY && <path d={`M636 ${zeroY}l-9 -5v10Z`} fill={INK} />}
        {marks.map(([x, name]) =>
          Math.abs(x) < 1e-9 ||
          X(x) < 26 ||
          X(x) > 608 ||
          turns.some(
            (t) =>
              t.kind === "min" &&
              Math.abs(X(t.x) - X(x)) < 24 &&
              Math.abs(Y(f(t.x)) - zeroY) < 40,
          ) ? null : (
            <Words
              key={x}
              x={X(x)}
              y={zeroY > 290 ? zeroY - 6 : zeroY + 17}
              size={13}
              weight={600}
              color="#475569"
            >
              {name}
            </Words>
          ),
        )}
        {steps(up, 5).map(([v0, name]) =>
          Math.abs(v0) < 1e-9 || Y(v0) < 22 || Y(v0) > 300 ? null : (
            <Words
              key={v0}
              x={zeroX > 60 ? zeroX - 7 : zeroX + 7}
              y={Y(v0) + 5}
              size={13}
              weight={600}
              color="#475569"
              anchor={zeroX > 60 ? "end" : "start"}
            >
              {name}
            </Words>
          ),
        )}
        <g clipPath={`url(#${id}-clip)`} fill="none" strokeLinecap="round">
          <path
            d={trace(f, across, X, Y, up, 400)}
            stroke="#94A3B8"
            strokeWidth="3"
            strokeDasharray={spec.only ? "2 8" : undefined}
          />
          {parts.map(({ from, to, rises }) => (
            <path
              key={from}
              d={trace(f, [from + 1e-9, to - 1e-9], X, Y, up)}
              stroke={rises ? GREEN : RED}
              strokeWidth="5"
            />
          ))}
        </g>
        {spec.only && (
          <g fill="#64748B" opacity="0.13">
            <rect x="0" width={X(only[0])} height="312" />
            <rect x={X(only[1])} width={640 - X(only[1])} height="312" />
          </g>
        )}
        {spec.ends &&
          only.map((x, i) =>
            Number.isFinite(f(x)) && !turns.some((t) => t.x === x && t.tag) ? (
              <circle
                key={x}
                cx={X(x)}
                cy={Y(f(x))}
                r="6.5"
                fill={spec.ends![i] ? INK : "#fff"}
                stroke={INK}
                strokeWidth="3"
              />
            ) : null,
          )}
        {/* Turning points, joined with the number line below */}
        {turns.map((t) => (
          <line
            key={t.x}
            x1={X(t.x)}
            x2={X(t.x)}
            y1={t.kind === "hole" ? 12 : Y(f(t.x))}
            y2={line}
            stroke={t.kind === "hole" ? "#7C3AED" : "#64748B"}
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        ))}
        {turns.map((t) =>
          t.kind === "max" || t.kind === "min" ? (
            <Flag
              key={t.x}
              x={X(t.x)}
              y={Y(f(t.x))}
              color={t.kind === "max" ? "#C0222E" : BLUE}
              down={t.kind === "min"}
              right={632}
            >
              {t.tag ?? t.kind}
            </Flag>
          ) : t.kind === "flat" ? (
            <circle
              key={t.x}
              cx={X(t.x)}
              cy={Y(f(t.x))}
              r="5.5"
              fill="#7C3AED"
              stroke="#fff"
              strokeWidth="2"
            />
          ) : null,
        )}
        <rect
          x={corner}
          y="12"
          width={wide}
          height="50"
          rx="8"
          fill="#fff"
          opacity="0.82"
        />
        <Words x={corner + wide / 2} y={32} size={17}>
          {spec.name}
        </Words>
        {fine && (
          <Words x={corner + wide / 2} y={53} size={14.5} color={tone}>
            {word}
          </Words>
        )}
        {seen && (
          <g>
            {smooth && (
              <line
                x1={px(at - tx)}
                y1={px(Y(y) - ty)}
                x2={px(at + tx)}
                y2={px(Y(y) + ty)}
                stroke={INK}
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}
            {!spec.calm && (
              <Person
                x={at}
                y={Y(y)}
                size={0.36}
                shirt="#F59E0B"
                left={s > 0 ? 50 : 20}
                right={s > 0 ? 50 : 20}
              />
            )}
            <circle
              cx={at}
              cy={Y(y)}
              r="7"
              fill={tone}
              stroke="#fff"
              strokeWidth="2.5"
            />
          </g>
        )}
        {fine && y > up[1] && (
          <Tag x={at} y={92} color={GREEN}>
            far above the picture ↑
          </Tag>
        )}
        {/* Sign of the derivative */}
        <rect y="312" width="640" height="68" fill="#fff" />
        <line x1="0" x2="640" y1="312" y2="312" stroke="#E2E8F0" />
        {turns.map((t) => (
          <line
            key={t.x}
            x1={X(t.x)}
            x2={X(t.x)}
            y1="312"
            y2={line}
            stroke="#64748B"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        ))}
        {parts.map(({ from, to, rises }) => {
          const [a, b] = [X(from), X(to)];
          const wide = b - a;
          const text =
            wide > 180
              ? rises
                ? "f′ > 0, increasing"
                : "f′ < 0, decreasing"
              : wide > 58
                ? rises
                  ? "f′ > 0"
                  : "f′ < 0"
                : rises
                  ? "+"
                  : "−";
          return (
            <g key={from}>
              <line
                x1={a}
                x2={b}
                y1={line}
                y2={line}
                stroke={rises ? GREEN : RED}
                strokeWidth="6"
              />
              <Words
                x={(a + b) / 2}
                y={328}
                size={14}
                color={rises ? "#15803D" : "#B91C1C"}
              >
                {text}
              </Words>
            </g>
          );
        })}
        {turns.map((t) => (
          <g key={t.x}>
            <circle
              cx={X(t.x)}
              cy={line}
              r="6"
              fill={t.kind === "hole" ? "#fff" : INK}
              stroke={INK}
              strokeWidth="2.5"
            />
            <Words x={Math.min(618, Math.max(22, X(t.x)))} y={374} size={15}>
              {t.name}
            </Words>
          </g>
        ))}
        {(spec.ends ? only : []).map((x, i) =>
          turns.some((t) => Math.abs(X(t.x) - X(x)) < 30) ? null : (
            <g key={x}>
              <circle
                cx={X(x)}
                cy={line}
                r="6"
                fill={spec.ends![i] ? INK : "#fff"}
                stroke={INK}
                strokeWidth="2.5"
              />
              <Words x={Math.min(612, Math.max(26, X(x)))} y={374} size={15}>
                {pi || x === Math.PI ? nameOfPi(x) : num(x)}
              </Words>
            </g>
          ),
        )}
        <path
          d={`M${at} ${line + 5}l-8 13h16Z`}
          fill="#F59E0B"
          stroke="#fff"
          strokeWidth="1.5"
        />
      </>
    );
  }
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
    scene: Scene,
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
  const { X, Y } = scale(x, y, [left + 16, top + 34, width - 32, height - 62]);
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
            y={top + 28}
            width={width - 28}
            height={height - 55}
          />
        </clipPath>
      </defs>
      <rect
        x={left}
        y={top}
        width={width}
        height={height}
        rx="14"
        fill="#fff"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      <path
        d={`M${left + 16} ${top + 26}V${base}H${left + width - 12}`}
        fill="none"
        stroke={INK}
        strokeWidth="2"
      />
      <Words x={left + 12} y={top + 19} anchor="start" size={14}>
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
