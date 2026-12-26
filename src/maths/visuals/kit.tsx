"use client";

import React, { useEffect, useRef, useState } from "react";

/** Ink of the maths copy. */
export const INK = {
  ink: "#16233f",
  soft: "#7b8aa5",
  faint: "#c3cfe2",
  blue: "#2456d6",
  red: "#c0222e",
  green: "#0f7f58",
  amber: "#d98a00",
  grid: "#e6eefa",
};
/** Colours for the rooms of an equivalence relation. */
export const ROOMS = [
  "#2456d6",
  "#d98a00",
  "#0f7f58",
  "#a13bb5",
  "#c0222e",
  "#0b8aa0",
  "#6b5b45",
];
export const MATHS = 'KaTeX_Main, "Times New Roman", serif';
export const WORDS = "var(--font-inter), sans-serif";

/** Server and browser must write the same digits. */
export const neat = (v: number) => Math.round(v * 100) / 100;

/** Glides numbers to their new values. */
export function useGlide(goal: number[], time = 480) {
  const [now, setNow] = useState(goal);
  const shown = useRef(goal);
  const key = goal.map((v) => v.toFixed(3)).join();
  useEffect(() => {
    const target = key.split(",").map(Number);
    const from = shown.current;
    const still =
      from.length !== target.length ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;
    const move = (t: number) => {
      const u = still ? 1 : Math.min(1, (t - start) / time);
      const ease = 1 - (1 - u) ** 3;
      shown.current = target.map((v, i) =>
        still ? v : from[i] + (v - from[i]) * ease,
      );
      setNow(shown.current);
      if (u < 1) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [key, time]);
  // A list of another length has nothing to glide from.
  return now.length === goal.length ? now : goal;
}

/** Place of the pointer in the coordinates of the drawing. */
export function pointer(
  event: React.PointerEvent<SVGElement>,
): [number, number] {
  const svg =
    event.currentTarget instanceof SVGSVGElement
      ? event.currentTarget
      : event.currentTarget.ownerSVGElement!;
  const box = svg.getBoundingClientRect();
  const view = svg.viewBox.baseVal;
  return [
    ((event.clientX - box.left) / box.width) * view.width + view.x,
    ((event.clientY - box.top) / box.height) * view.height + view.y,
  ];
}

export function Head({ id, color }: { id: string; color: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="11"
      markerHeight="11"
      markerUnits="userSpaceOnUse"
      orient="auto"
    >
      <path d="M0 0.8 L9.4 5 L0 9.2 L2.6 5 Z" fill={color} />
    </marker>
  );
}

/** Two or three buttons, one of them chosen. */
export function Choose<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: [value: T, name: string][];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-wrap gap-0.5 rounded-lg bg-[#edf2fa] p-0.5"
    >
      {options.map(([option, name]) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className={`rounded-md px-3 py-1.5 text-[13px] font-semibold ${
            option === value
              ? "bg-white text-[var(--blue)] shadow-sm"
              : "text-[var(--soft)] hover:text-[var(--ink)]"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export function Slide({
  label,
  value,
  min,
  max,
  step,
  onChange,
  shown,
}: {
  label: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  shown?: string;
}) {
  return (
    <label className="flex min-w-0 flex-1 basis-56 items-center gap-3 text-[13px] font-semibold text-[var(--ink)]">
      <span className="shrink-0">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-6 min-w-20 flex-1"
      />
      {shown !== undefined && (
        <span className="min-w-9 shrink-0 text-right tabular-nums text-[var(--blue)]">
          {shown}
        </span>
      )}
    </label>
  );
}
