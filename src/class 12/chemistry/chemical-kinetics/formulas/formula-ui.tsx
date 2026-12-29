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
      const frame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(frame);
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
        <span className="shrink-0 whitespace-nowrap tabular-nums font-semibold text-neutral-900">
          {display ?? value}
          {unit && (
            <span className="ml-1 text-xs font-normal text-neutral-500">{unit}</span>
          )}
        </span>
      </div>
      <input
        type="range"
        aria-label={typeof label === "string" ? label : undefined}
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
  tab: "formula" | "graph";
  setTab: (t: "formula" | "graph") => void;
  controls: React.ReactNode;
  content: React.ReactNode;
}) {
  return (
    <div className="w-full space-y-5">
      <header className="flex flex-col gap-4 border-b border-neutral-200 pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-neutral-600">{subtitle}</p>
        </div>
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
              onClick={() => setTab(key)}
              className={`relative z-10 rounded-full px-4 py-2.5 text-base font-bold transition-colors duration-300 sm:text-lg ${
                tab === key ? "text-white" : "text-neutral-900"
              }`}
            >
              {key === "formula" ? "Formula" : "Graph"}
            </button>
          ))}
        </div>
      </header>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          {controls}
        </section>
        <div key={tab} className="min-w-0 animate-[arFade_0.28s_ease-out]">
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