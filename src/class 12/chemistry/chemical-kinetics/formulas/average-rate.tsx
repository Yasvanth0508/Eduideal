"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";

/* ───────────── helpers ───────────── */

function M({ tex }: { tex: string }) {
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula expression={tex} display={false} />
    </span>
  );
}

function Block({ tex }: { tex: string }) {
  return (
    <div className="overflow-x-auto overflow-y-hidden [&_.katex-display]:!my-1">
      <MathFormula expression={tex} display />
    </div>
  );
}

const fmt = (n: number, d = 3) => {
  const v = Math.abs(n) < 0.0005 ? 0 : n;
  return v.toFixed(d);
};

const T_MAX = 100;
const GAP = 2;

type Mode = "reactant" | "product";
type Tab = "formula" | "graph";

/* Eases a number toward its target every frame (no lag on the input itself) */
function useSmooth(target: number, speed = 14) {
  const [v, setV] = useState(target);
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
      setV(target);
      return;
    }
    const tick = (now: number) => {
      const dtSec = Math.min((now - (last.current || now)) / 1000, 0.05);
      last.current = now;
      const diff = goal.current - cur.current;
      if (Math.abs(diff) < 0.0005) {
        cur.current = goal.current;
        setV(cur.current);
        raf.current = null;
        last.current = 0;
        return;
      }
      cur.current += diff * (1 - Math.exp(-speed * dtSec));
      setV(cur.current);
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

function Slider({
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

/* ───────────── page ───────────── */

export default function AverageRatePage() {
  const [tab, setTab] = useState<Tab>("formula");
  const [mode, setMode] = useState<Mode>("reactant");
  const [r0, setR0] = useState(1.0);
  const [k, setK] = useState(0.03);
  const [t1, setT1] = useState(20);
  const [t2, setT2] = useState(60);
  const [drag, setDrag] = useState<null | "t1" | "t2">(null);

  const svgRef = useRef<SVGSVGElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(640);

  /* Measure the graph container so the SVG is drawn at real pixel size */
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.floor(entry.contentRect.width);
      if (w > 0) setW(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tab]);

  const small = W < 480;
  const H = small ? 300 : W < 800 ? 360 : 440;
  const ML = small ? 48 : 60;
  const MR = small ? 14 : 24;
  const MT = 16;
  const MB = small ? 46 : 52;
  const PW = W - ML - MR;
  const PH = H - MT - MB;
  const fs = small ? 10 : 12;

  const isR = mode === "reactant";
  const accent = isR ? "#C0222E" : "#059669";
  const sym = isR ? "R" : "P";

  const conc = (t: number, r: number, kk: number) =>
    isR ? r * Math.exp(-kk * t) : r * (1 - Math.exp(-kk * t));

  /* smoothed copies, used for everything that is drawn */
  const st1 = useSmooth(t1);
  const st2 = useSmooth(t2);
  const sr0 = useSmooth(r0);
  const sk = useSmooth(k);

  const yMax = sr0 * 1.08;
  const X = (t: number) => ML + (t / T_MAX) * PW;
  const Y = (c: number) => MT + PH - (c / yMax) * PH;

  const C1 = conc(st1, sr0, sk);
  const C2 = conc(st2, sr0, sk);
  const dC = C2 - C1;
  const dt = st2 - st1;
  const rate = isR ? -dC / dt : dC / dt;
  const initialRate = sk * sr0;
  const ratePct = Math.min(100, (rate / initialRate) * 100);

  const t1d = Math.round(st1);
  const t2d = Math.round(st2);
  const dtd = t2d - t1d;

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * T_MAX;
      const c = isR ? sr0 * Math.exp(-sk * t) : sr0 * (1 - Math.exp(-sk * t));
      pts.push(`${ML + (t / T_MAX) * PW},${MT + PH - (c / (sr0 * 1.08)) * PH}`);
    }
    return pts.join(" ");
  }, [sr0, sk, isR, ML, PW, PH]);

  const xTicks = small ? [0, 50, 100] : [0, 20, 40, 60, 80, 100];
  const yTicks = [0, 1, 2, 3, 4].map((i) => (yMax / 4) * i);

  /* dragging on the graph */
  const timeFromEvent = (e: React.PointerEvent) => {
    const rect = svgRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    return Math.min(T_MAX, Math.max(0, ((x - ML) / PW) * T_MAX));
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const t = Math.round(timeFromEvent(e));
    if (drag === "t1") setT1(Math.max(0, Math.min(t, t2 - GAP)));
    else setT2(Math.min(T_MAX, Math.max(t, t1 + GAP)));
  };
  const startDrag = (which: "t1" | "t2") => (e: React.PointerEvent) => {
    svgRef.current?.setPointerCapture(e.pointerId);
    setDrag(which);
  };

  /* formula strings */
  const general = isR
    ? String.raw`r_{\text{avg}} = -\frac{\Delta[R]}{\Delta t} = -\frac{[R]_2 - [R]_1}{t_2 - t_1}`
    : String.raw`r_{\text{avg}} = +\frac{\Delta[P]}{\Delta t} = +\frac{[P]_2 - [P]_1}{t_2 - t_1}`;
  const sign = isR ? "-" : "+";
  const substituted = String.raw`r_{\text{avg}} = ${sign}\frac{${fmt(C2)} - ${fmt(C1)}}{${t2d} - ${t1d}} = ${sign}\frac{${fmt(dC)}}{${dtd}} = \mathbf{${fmt(rate, 4)}}\ \mathrm{M\,s^{-1}}`;

  /* ───────── controls (shared by both tabs) ───────── */
  const controls = (
    <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Controls
        </h2>
        <div className="inline-flex rounded-full border border-neutral-200 bg-neutral-100 p-1 text-sm">
          {(["reactant", "product"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-full px-3.5 py-1.5 font-medium transition-all duration-200 ${
                mode === m
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              {m === "reactant" ? "Reactant R" : "Product P"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-1">
        <Slider
          label={<>Start time <M tex="t_1" /></>}
          unit="s"
          value={t1}
          min={0}
          max={T_MAX - GAP}
          step={1}
          tone="#D97706"
          onChange={(v) => setT1(Math.min(v, t2 - GAP))}
        />
        <Slider
          label={<>End time <M tex="t_2" /></>}
          unit="s"
          value={t2}
          min={GAP}
          max={T_MAX}
          step={1}
          tone="#D97706"
          onChange={(v) => setT2(Math.max(v, t1 + GAP))}
        />
        <Slider
          label={<>Initial concentration <M tex="[R]_0" /></>}
          unit="M"
          value={r0}
          min={0.2}
          max={2}
          step={0.1}
          display={r0.toFixed(1)}
          tone="#0EA5E9"
          onChange={setR0}
        />
        <Slider
          label={<>Rate constant <M tex="k" /></>}
          unit="s⁻¹"
          value={k}
          min={0.01}
          max={0.1}
          step={0.005}
          display={k.toFixed(3)}
          tone="#7C3AED"
          onChange={setK}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4 text-sm">
        <span className="text-neutral-500">Try:</span>
        {(
          [
            ["Early", 0, 20],
            ["Middle", 30, 60],
            ["Late", 70, 100],
          ] as const
        ).map(([label, a, b]) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setT1(a);
              setT2(b);
            }}
            className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 font-medium text-neutral-700 transition-colors hover:bg-neutral-50 active:scale-95"
          >
            {label} ({a}–{b} s)
          </button>
        ))}
      </div>
    </section>
  );

  /* ───────── tab: formula ───────── */
  const formulaTab = (
    <div className="space-y-5">
      <section
        className="rounded-2xl border-2 bg-white p-4 transition-colors duration-300 sm:p-6"
        style={{ borderColor: accent }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Live formula
          </h2>
          <span
            className="rounded-full px-3 py-1 text-sm font-semibold tabular-nums text-white transition-colors duration-300"
            style={{ backgroundColor: accent }}
          >
            {fmt(rate, 4)} M s⁻¹
          </span>
        </div>
        <div className="mt-3 space-y-1 text-center">
          <Block tex={general} />
          <div className="mx-auto h-px w-24 bg-neutral-200" />
          <Block tex={substituted} />
        </div>
        <p className="mt-3 text-center text-sm text-neutral-600">
          {isR ? (
            <>
              <M tex="\Delta[R]" /> is negative because R is used up, so the minus
              sign makes the rate positive.
            </>
          ) : (
            <>
              <M tex="\Delta[P]" /> is positive because P is formed, so the plus
              sign keeps the rate positive.
            </>
          )}
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Values from the graph
          </h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-neutral-200">
            <table className="w-full min-w-[300px] text-left text-sm">
              <thead className="bg-neutral-50 text-neutral-700">
                <tr>
                  <th className="px-3 py-2 font-medium">Point</th>
                  <th className="px-3 py-2 font-medium">Time (s)</th>
                  <th className="px-3 py-2 font-medium">[{sym}] (M)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 tabular-nums">
                <tr>
                  <td className="px-3 py-2 font-medium">1</td>
                  <td className="px-3 py-2">{t1d}</td>
                  <td className="px-3 py-2">{fmt(C1)}</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium">2</td>
                  <td className="px-3 py-2">{t2d}</td>
                  <td className="px-3 py-2">{fmt(C2)}</td>
                </tr>
                <tr className="bg-amber-50/60 font-semibold">
                  <td className="px-3 py-2">Change</td>
                  <td className="px-3 py-2">Δt = {dtd}</td>
                  <td className="px-3 py-2">Δ[{sym}] = {fmt(dC)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Compared with the initial rate
          </h2>
          <p className="mt-3 text-sm text-neutral-700">
            The reaction is fastest at the start. The average rate over your
            interval is{" "}
            <strong className="tabular-nums">{ratePct.toFixed(0)}%</strong> of
            that starting rate.
          </p>
          <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-neutral-100">
            <div
              className="h-full rounded-full"
              style={{ width: `${ratePct}%`, backgroundColor: accent }}
            />
          </div>
          <div className="mt-1.5 flex flex-wrap justify-between gap-x-3 text-xs tabular-nums text-neutral-500">
            <span>0</span>
            <span>Initial rate = k[R]₀ = {fmt(initialRate, 4)} M s⁻¹</span>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          What to notice
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-neutral-700">
          <li>
            The average rate is the <strong>slope of the chord</strong> joining the
            two points. A steeper chord means a faster reaction.
          </li>
          <li>
            Press <strong>Early</strong> then <strong>Late</strong>. The same
            length of interval gives a smaller rate later, because the reactant is
            used up and the curve flattens.
          </li>
          <li>
            Make <M tex="\Delta t" /> very small and the chord starts to look like
            the tangent. That is the <strong>instantaneous rate</strong>, the next
            formula.
          </li>
          <li>
            The rate of reaction is always <strong>positive</strong>. Only the
            sign in front of the fraction changes between a reactant and a
            product.
          </li>
          <li>
            Unit of rate: <M tex="\mathrm{mol\,L^{-1}\,s^{-1}}" />.
          </li>
        </ul>
      </section>
    </div>
  );

  /* ───────── tab: graph ───────── */
  const graphTab = (
    <div className="space-y-5">
      <section
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 bg-white px-4 py-3 transition-colors duration-300"
        style={{ borderColor: accent }}
      >
        <div className="min-w-0 overflow-x-auto">
          <MathFormula
            expression={String.raw`r_{\text{avg}} = ${sign}\frac{\Delta[${sym}]}{\Delta t} = ${sign}\frac{${fmt(dC)}}{${dtd}}`}
            display={false}
          />
        </div>
        <span
          className="rounded-full px-3 py-1 text-sm font-semibold tabular-nums text-white transition-colors duration-300"
          style={{ backgroundColor: accent }}
        >
          {fmt(rate, 4)} M s⁻¹
        </span>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Concentration–time graph
          </h2>
          <span className="text-xs text-neutral-400">
            Illustrative model: [R] = [R]₀e<sup>−kt</sup>
          </span>
        </div>

        <div ref={boxRef} className="mt-2 w-full">
          <svg
            ref={svgRef}
            width={W}
            height={H}
            viewBox={`0 0 ${W} ${H}`}
            className="block touch-none select-none"
            onPointerMove={onMove}
            onPointerUp={() => setDrag(null)}
            onPointerCancel={() => setDrag(null)}
            role="img"
            aria-label="Concentration against time with a chord between t1 and t2"
          >
            <defs>
              <linearGradient id="ar-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.16" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
              </linearGradient>
            </defs>

            {yTicks.map((v) => (
              <g key={v}>
                <line x1={ML} x2={W - MR} y1={Y(v)} y2={Y(v)} stroke="#EFEFEF" />
                <text x={ML - 8} y={Y(v) + 4} textAnchor="end" fontSize={fs - 1} fill="#737373">
                  {v.toFixed(2)}
                </text>
              </g>
            ))}
            {xTicks.map((v) => (
              <g key={v}>
                <line x1={X(v)} x2={X(v)} y1={MT} y2={MT + PH} stroke="#F5F5F5" />
                <text x={X(v)} y={MT + PH + 16} textAnchor="middle" fontSize={fs - 1} fill="#737373">
                  {v}
                </text>
              </g>
            ))}

            <line x1={ML} x2={ML} y1={MT} y2={MT + PH} stroke="#404040" strokeWidth="1.5" />
            <line x1={ML} x2={W - MR} y1={MT + PH} y2={MT + PH} stroke="#404040" strokeWidth="1.5" />
            <text x={ML + PW / 2} y={H - 6} textAnchor="middle" fontSize={fs} fill="#404040">
              Time, t (s)
            </text>
            <text
              transform={`translate(12 ${MT + PH / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={fs}
              fill="#404040"
            >
              [{sym}] (mol L⁻¹)
            </text>

            <rect
              x={X(st1)}
              y={MT}
              width={Math.max(0, X(st2) - X(st1))}
              height={PH}
              fill="#F59E0B"
              opacity="0.08"
            />
            <polygon
              points={`${ML},${MT + PH} ${curve} ${ML + PW},${MT + PH}`}
              fill="url(#ar-area)"
            />
            <polyline
              points={curve}
              fill="none"
              stroke={accent}
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {[
              [st1, C1],
              [st2, C2],
            ].map(([t, c], i) => (
              <g key={i} stroke="#A3A3A3" strokeDasharray="4 4" strokeWidth="1">
                <line x1={X(t)} x2={X(t)} y1={Y(c)} y2={MT + PH} />
                <line x1={ML} x2={X(t)} y1={Y(c)} y2={Y(c)} />
              </g>
            ))}

            <line x1={X(st1)} y1={Y(C1)} x2={X(st2)} y2={Y(C1)} stroke="#D97706" strokeWidth="2" />
            <line x1={X(st2)} y1={Y(C1)} x2={X(st2)} y2={Y(C2)} stroke="#D97706" strokeWidth="2" />
            <text
              x={(X(st1) + X(st2)) / 2}
              y={Y(C1) + (isR ? -8 : 16)}
              textAnchor="middle"
              fontSize={fs}
              fontWeight="600"
              fill="#B45309"
            >
              Δt = {dtd} s
            </text>
            <text
              x={X(st2) - 6}
              y={(Y(C1) + Y(C2)) / 2 + 4}
              textAnchor={X(st2) > W - 120 ? "end" : "start"}
              dx={X(st2) > W - 120 ? -4 : 12}
              fontSize={fs}
              fontWeight="600"
              fill="#B45309"
            >
              Δ[{sym}] = {fmt(dC, 3)}
            </text>

            <line
              x1={X(st1)} y1={Y(C1)} x2={X(st2)} y2={Y(C2)}
              stroke="#171717" strokeWidth="2.5" strokeLinecap="round"
            />

            {(
              [
                ["t1", st1, C1],
                ["t2", st2, C2],
              ] as const
            ).map(([key, t, c]) => (
              <g
                key={key}
                onPointerDown={startDrag(key)}
                className="cursor-ew-resize"
                role="slider"
                aria-label={key === "t1" ? "Drag start time t1" : "Drag end time t2"}
                aria-valuenow={Math.round(t)}
                aria-valuemin={0}
                aria-valuemax={T_MAX}
                tabIndex={0}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  if (key === "t1") setT1(Math.max(0, Math.min(t1 + d, t2 - GAP)));
                  else setT2(Math.min(T_MAX, Math.max(t2 + d, t1 + GAP)));
                }}
              >
                <circle cx={X(t)} cy={Y(c)} r="20" fill="transparent" />
                <circle
                  cx={X(t)} cy={Y(c)} r={drag === key ? 10 : 8}
                  fill="white" stroke="#171717" strokeWidth="3"
                />
                <text
                  x={X(t)} y={MT + PH + (small ? 32 : 36)}
                  textAnchor="middle" fontSize={fs} fontWeight="700" fill="#171717"
                >
                  {key === "t1" ? "t₁" : "t₂"}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded" style={{ backgroundColor: accent }} />
            Concentration curve
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-neutral-900" />
            Chord (slope = average rate)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-amber-600" />
            Δt and Δ[{sym}]
          </span>
        </div>
        <p className="mt-2 px-1 text-xs text-neutral-400">
          Drag the two circles along the curve, or use the sliders.
        </p>
      </section>
    </div>
  );

  return (
    <div className="w-full space-y-5">
      {/* Header + toggle */}
      <header className="flex flex-col gap-4 border-b border-neutral-200 pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Average Rate of Reaction
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Switch between the formula and the graph. The sliders control both.
          </p>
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
          {(
            [
              ["formula", "Formula"],
              ["graph", "Graph"],
            ] as [Tab, string][]
          ).map(([key, label]) => (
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
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Body: controls left on desktop, stacked on tablet and mobile */}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        {controls}
        <div key={tab} className="min-w-0 animate-[arFade_0.28s_ease-out]">
          {tab === "formula" ? formulaTab : graphTab}
        </div>
      </div>

      <style>{`@keyframes arFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}