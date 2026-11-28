"use client";

import React, { useEffect, useRef, useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";

export function M({ tex }: { tex: string }) {
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula expression={tex} display={false} />
    </span>
  );
}

export function Block({ tex }: { tex: string }) {
  return (
    <div className="overflow-x-auto overflow-y-hidden [&_.katex-display]:!my-1">
      <MathFormula expression={tex} display />
    </div>
  );
}

export const fmt = (n: number, d = 3) => {
  const v = Math.abs(n) < 0.0005 ? 0 : n;
  return v.toFixed(d);
};

export function useSmooth(target: number, speed = 14) {
  const [v, setValue] = useState(target);
  const cur = useRef(target);
  const goal = useRef(target);
  const raf = useRef<number | null>(null);
  const last = useRef(0);

  useEffect(() => {
    goal.current = target;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      cur.current = target;
      setValue(target);
      return;
    }
    const tick = (now: number) => {
      const dtSec = Math.min((now - (last.current || now)) / 1000, 0.05);
      last.current = now;
      const diff = goal.current - cur.current;
      if (Math.abs(diff) < 0.0005) {
        cur.current = goal.current;
        setValue(cur.current);
        raf.current = null;
        last.current = 0;
        return;
      }
      cur.current += diff * (1 - Math.exp(-speed * dtSec));
      setValue(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    if (raf.current === null) raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      raf.current = null;
      last.current = 0;
    };
  }, [target, speed]);

  return v;
}

export function Slider({
  label,
  unit,
  value,
  min,
  max,
  step,
  onChange,
  tone = "#C0222E",
  display,
}: {
  label: React.ReactNode;
  unit?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  tone?: string;
  display?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span className="font-medium text-neutral-800">{label}</span>
        <span className="tabular-nums font-semibold text-neutral-900">
          {display ?? value}
          {unit && (
            <span className="ml-1 text-xs font-normal text-neutral-500">{unit}</span>
          )}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-full transition-[background] duration-150 ease-out
          [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[var(--tone)] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 hover:[&::-webkit-slider-thumb]:scale-125 active:[&::-webkit-slider-thumb]:scale-125
          [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[var(--tone)] [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:transition-transform [&::-moz-range-thumb]:duration-150 hover:[&::-moz-range-thumb]:scale-125 active:[&::-moz-range-thumb]:scale-125"
        style={
          {
            "--tone": tone,
            background: `linear-gradient(to right, ${tone} ${pct}%, #E5E5E5 ${pct}%)`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page shell (tabs are hidden automatically when tab/setTab are omitted) */
/* ------------------------------------------------------------------ */

export function PageShell({
  title,
  subtitle,
  tab,
  setTab,
  controls,
  content,
}: {
  title: string;
  subtitle: string;
  tab?: "formula" | "graph";
  setTab?: (t: "formula" | "graph") => void;
  controls: React.ReactNode;
  content: React.ReactNode;
}) {
  const showTabs = tab !== undefined && setTab !== undefined;
  return (
    <div className="w-full space-y-5">
      <header className="flex flex-col gap-4 border-b border-neutral-200 pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-neutral-600">{subtitle}</p>
        </div>
        {showTabs && (
          <div
            role="tablist"
            aria-label="View"
            className="relative grid w-full grid-cols-2 rounded-full border-2 border-neutral-400 bg-white p-1 md:w-80"
          >
            <span
              aria-hidden
              className="absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-[#D90000] shadow transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{ transform: tab === "graph" ? "translateX(100%)" : "translateX(0)" }}
            />
            {(["formula", "graph"] as const).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab?.(key)}
                className={`relative z-10 rounded-full px-4 py-2.5 text-base font-bold transition-colors duration-300 sm:text-lg ${
                  tab === key ? "text-white" : "text-neutral-900"
                }`}
              >
                {key === "formula" ? "Formula" : "Graph"}
              </button>
            ))}
          </div>
        )}
      </header>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          {controls}
        </section>
        <div key={tab ?? "single"} className="min-w-0 animate-[arFade_0.28s_ease-out]">
          {content}
        </div>
      </div>
      <style>{`@keyframes arFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

export function LiveBadge({ value, unit, accent }: { value: string; unit: string; accent: string }) {
  return (
    <span
      className="rounded-full px-3 py-1 text-sm font-semibold tabular-nums text-white transition-colors duration-300"
      style={{ backgroundColor: accent }}
    >
      {value} {unit}
    </span>
  );
}

export function WhatToNotice({ items }: { items: React.ReactNode[] }) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
        What to notice
      </h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-neutral-700">
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </section>
  );
}

export function FormulaCard({
  accent,
  badge,
  children,
}: {
  accent: string;
  badge: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      className="rounded-2xl border-2 bg-white p-4 transition-colors duration-300 sm:p-6"
      style={{ borderColor: accent }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Live formula
        </h2>
        {badge}
      </div>
      <div className="mt-3 space-y-1 text-center">{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Extra building blocks for the d- and f-block chapter                */
/* ------------------------------------------------------------------ */

export function Panel({
  title,
  children,
  className = "",
}: {
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5 ${className}`}>
      {title && (
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-500">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

export function Note({
  children,
  tone = "amber",
}: {
  children: React.ReactNode;
  tone?: "amber" | "blue";
}) {
  const cls =
    tone === "amber"
      ? "border-amber-200 bg-amber-50 text-amber-900"
      : "border-sky-200 bg-sky-50 text-sky-900";
  return (
    <section className={`rounded-2xl border p-4 text-sm leading-6 sm:p-5 ${cls}`}>
      {children}
    </section>
  );
}

export function Controls({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">{children}</div>
    </div>
  );
}

export function Readout({ children }: { children: React.ReactNode }) {
  return <div className="mt-4 space-y-1 border-t border-neutral-100 pt-4 text-sm">{children}</div>;
}

export function Stat({ label, value }: { label: React.ReactNode; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span>{label}</span>
      <strong className="text-right tabular-nums">{value}</strong>
    </div>
  );
}

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return <div className="mb-2 text-sm font-medium text-neutral-800">{children}</div>;
}

export function ChipGroup({
  options,
  value,
  onChange,
  tone = "#C0222E",
}: {
  options: { value: string; label: React.ReactNode }[];
  value: string | null;
  onChange: (v: string) => void;
  tone?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors duration-200 ${
              active
                ? "text-white"
                : "border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-50"
            }`}
            style={active ? { backgroundColor: tone, borderColor: tone } : undefined}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function SelectBox({
  label,
  value,
  onChange,
  options,
}: {
  label: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-neutral-800">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-400"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ColourSwatch({
  colour,
  title,
  caption,
}: {
  colour: string;
  title: string;
  caption: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="h-12 w-12 shrink-0 rounded-xl border border-neutral-300 shadow-inner transition-colors duration-300"
        style={{ backgroundColor: colour }}
      />
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">{title}</div>
        <div className="text-sm font-medium leading-5 text-neutral-900">{caption}</div>
      </div>
    </div>
  );
}

/* ------------------------------ Charts ----------------------------- */

export type ChartSeries = {
  name: string;
  color: string;
  points: { x: number; y: number }[];
  dashed?: boolean;
  markers?: boolean;
  noLine?: boolean;
};
export type ChartDot = { x: number; y: number; color: string; label?: string };
export type ChartRef = { y: number; label: string; color: string };

function Legend({ items }: { items: { name: string; color: string; dashed?: boolean }[] }) {
  return (
    <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-neutral-600">
      {items.map((s) => (
        <span key={s.name} className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-0 w-5 border-t-[3px]"
            style={{ borderColor: s.color, borderTopStyle: s.dashed ? "dashed" : "solid" }}
          />
          {s.name}
        </span>
      ))}
    </div>
  );
}

export function SvgChart({
  series,
  dots = [],
  hlines = [],
  xDomain,
  yDomain,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  xTickFormat = (v: number) => String(v),
  yTickFormat = (v: number) => String(v),
  height = 300,
}: {
  series: ChartSeries[];
  dots?: ChartDot[];
  hlines?: ChartRef[];
  xDomain: [number, number];
  yDomain: [number, number];
  xTicks: number[];
  yTicks: number[];
  xLabel?: string;
  yLabel?: string;
  xTickFormat?: (v: number) => string;
  yTickFormat?: (v: number) => string;
  height?: number;
}) {
  const W = 640;
  const L = 58;
  const R = 18;
  const T = 18;
  const B = 46;
  const sx = (x: number) => L + ((x - xDomain[0]) / (xDomain[1] - xDomain[0])) * (W - L - R);
  const sy = (y: number) =>
    height - B - ((y - yDomain[0]) / (yDomain[1] - yDomain[0])) * (height - T - B);
  const clipId = `clip-${Math.round(height)}-${xTicks.length}-${yTicks.length}`;

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${height}`} className="h-auto w-full" role="img">
        <defs>
          <clipPath id={clipId}>
            <rect x={L} y={T} width={W - L - R} height={height - T - B} />
          </clipPath>
        </defs>
        {yTicks.map((t) => (
          <g key={`y${t}`}>
            <line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} stroke="#E5E5E5" />
            <text x={L - 8} y={sy(t) + 4} textAnchor="end" fontSize="12" fill="#737373">
              {yTickFormat(t)}
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <g key={`x${t}`}>
            <line x1={sx(t)} x2={sx(t)} y1={T} y2={height - B} stroke="#F0F0F0" />
            <text x={sx(t)} y={height - B + 18} textAnchor="middle" fontSize="12" fill="#737373">
              {xTickFormat(t)}
            </text>
          </g>
        ))}
        <line x1={L} x2={L} y1={T} y2={height - B} stroke="#A3A3A3" />
        <line x1={L} x2={W - R} y1={height - B} y2={height - B} stroke="#A3A3A3" />
        {xLabel && (
          <text x={(L + W - R) / 2} y={height - 8} textAnchor="middle" fontSize="13" fontWeight="600" fill="#404040">
            {xLabel}
          </text>
        )}
        {yLabel && (
          <text
            x={14}
            y={height / 2}
            textAnchor="middle"
            fontSize="13"
            fontWeight="600"
            fill="#404040"
            transform={`rotate(-90 14 ${height / 2})`}
          >
            {yLabel}
          </text>
        )}
        <g clipPath={`url(#${clipId})`}>
          {hlines.map((h) => (
            <line
              key={h.label}
              x1={L}
              x2={W - R}
              y1={sy(h.y)}
              y2={sy(h.y)}
              stroke={h.color}
              strokeWidth={1.5}
              strokeDasharray="5 5"
            />
          ))}
          {series.map((s) => (
            <g key={s.name}>
              {!s.noLine && (
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeDasharray={s.dashed ? "6 5" : undefined}
                  points={s.points.map((p) => `${sx(p.x)},${sy(p.y)}`).join(" ")}
                />
              )}
              {s.markers &&
                s.points.map((p, i) => (
                  <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={3.5} fill={s.color} />
                ))}
            </g>
          ))}
        </g>
        {hlines.map((h) => (
          <text
            key={`t-${h.label}`}
            x={W - R - 4}
            y={sy(h.y) - 5}
            textAnchor="end"
            fontSize="11"
            fontWeight="600"
            fill={h.color}
          >
            {h.label}
          </text>
        ))}
        {dots.map((d, i) => {
          const px = sx(d.x);
          const py = sy(d.y);
          const anchor = px > W - R - 70 ? "end" : px < L + 40 ? "start" : "middle";
          const ly = py - 12 < T + 8 ? py + 22 : py - 12;
          return (
            <g key={i}>
              <circle cx={px} cy={py} r={6} fill={d.color} stroke="#fff" strokeWidth={2} />
              {d.label && (
                <text x={px} y={ly} textAnchor={anchor} fontSize="12" fontWeight="700" fill={d.color}>
                  {d.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <Legend
        items={[
          ...series.map((s) => ({ name: s.name, color: s.color, dashed: s.dashed })),
        ]}
      />
    </div>
  );
}

export function BarChart({
  bars,
  yMax,
  yTicks,
  yLabel,
  height = 280,
}: {
  bars: { label: string; value: number; color: string; marker?: number | null }[];
  yMax: number;
  yTicks: number[];
  yLabel?: string;
  height?: number;
}) {
  const W = 640;
  const L = 48;
  const R = 14;
  const T = 18;
  const B = 36;
  const slot = (W - L - R) / bars.length;
  const bw = slot * 0.6;
  const sy = (y: number) => height - B - (y / yMax) * (height - T - B);
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="h-auto w-full" role="img">
      {yTicks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} stroke="#E5E5E5" />
          <text x={L - 8} y={sy(t) + 4} textAnchor="end" fontSize="12" fill="#737373">
            {t}
          </text>
        </g>
      ))}
      <line x1={L} x2={L} y1={T} y2={height - B} stroke="#A3A3A3" />
      <line x1={L} x2={W - R} y1={height - B} y2={height - B} stroke="#A3A3A3" />
      {yLabel && (
        <text
          x={13}
          y={height / 2}
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          fill="#404040"
          transform={`rotate(-90 13 ${height / 2})`}
        >
          {yLabel}
        </text>
      )}
      {bars.map((b, i) => {
        const cx = L + i * slot + slot / 2;
        return (
          <g key={b.label}>
            <rect
              x={cx - bw / 2}
              y={sy(b.value)}
              width={bw}
              height={Math.max(0, height - B - sy(b.value))}
              rx={4}
              fill={b.color}
              style={{ transition: "fill 0.3s" }}
            />
            <text x={cx} y={sy(b.value) - 6} textAnchor="middle" fontSize="12" fontWeight="700" fill="#262626">
              {b.value > 0 ? `+${b.value}` : b.value}
            </text>
            {b.marker != null && (
              <circle cx={cx} cy={sy(b.marker)} r={5.5} fill="#fff" stroke="#171717" strokeWidth={2} />
            )}
            <text x={cx} y={height - B + 18} textAnchor="middle" fontSize="12" fontWeight="600" fill="#404040">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function DivergingBars({
  rows,
  min,
  max,
  unit,
  decimals = 2,
  signed = true,
}: {
  rows: { key: string; label: React.ReactNode; value: number; color: string; bold?: boolean }[];
  min: number;
  max: number;
  unit?: string;
  decimals?: number;
  signed?: boolean;
}) {
  const span = max - min;
  const zero = ((0 - min) / span) * 100;
  return (
    <div className="space-y-1.5">
      {rows.map((r) => {
        const start = ((Math.min(0, r.value) - min) / span) * 100;
        const width = (Math.abs(r.value) / span) * 100;
        const txt = `${signed && r.value > 0 ? "+" : ""}${r.value.toFixed(decimals)}`;
        return (
          <div
            key={r.key}
            className="grid grid-cols-[104px_minmax(0,1fr)_74px] items-center gap-2 text-sm sm:grid-cols-[124px_minmax(0,1fr)_84px]"
          >
            <span className={`truncate ${r.bold ? "font-bold text-neutral-900" : "text-neutral-700"}`}>
              {r.label}
            </span>
            <div className="relative h-4 rounded bg-neutral-100">
              <div
                className="absolute top-0 h-full rounded transition-all duration-300"
                style={{ left: `${start}%`, width: `${width}%`, backgroundColor: r.color }}
              />
              <div className="absolute top-[-2px] h-[20px] w-px bg-neutral-500" style={{ left: `${zero}%` }} />
            </div>
            <span className={`text-right tabular-nums ${r.bold ? "font-bold" : "font-medium"}`}>
              {txt}
              {unit ? <span className="ml-0.5 text-xs font-normal text-neutral-500">{unit}</span> : null}
            </span>
          </div>
        );
      })}
    </div>
  );
}