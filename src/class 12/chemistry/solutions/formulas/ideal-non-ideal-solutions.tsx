"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  M,
  Block,
  Slider,
  PageShell,
  FormulaCard,
  LiveBadge,
  WhatToNotice,
} from "../../chemical-kinetics/formulas/formula-ui";

function fmt2(n: number): string {
  const v = Math.abs(n) < 0.0005 ? 0 : n;
  return v.toFixed(2);
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export default function IdealNonIdealSolutionsPage() {
  const [tab, setTab] = useState<"formula" | "graph">("graph");

  const [pa0Input, setPa0Input] = useState<string>("80");
  const [pb0Input, setPb0Input] = useState<string>("60");
  const pa0 = useMemo(() => {
    const n = Number(pa0Input);
    return Number.isFinite(n) && n > 0 ? clamp(n, 1, 300) : 80;
  }, [pa0Input]);
  const pb0 = useMemo(() => {
    const n = Number(pb0Input);
    return Number.isFinite(n) && n > 0 ? clamp(n, 1, 300) : 60;
  }, [pb0Input]);
  const [xa, setXa] = useState<number>(0.5);
  const [mode, setMode] = useState<number>(0); // -100 to +100
  const [devA, setDevA] = useState<number>(0);
  const [devB, setDevB] = useState<number>(0);

  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<"a" | "b" | null>(null);
  const [W, setW] = useState<number>(640);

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

  const applyMode = (nextMode: number) => {
    const m = clamp(nextMode, -100, 100);
    setMode(m);
    setDevA((m / 100) * 18);
    setDevB((m / 100) * 18);
  };

  const resetAll = () => {
    setPa0Input("80");
    setPb0Input("60");
    setXa(0.5);
    setMode(0);
    setDevA(0);
    setDevB(0);
  };

  const evalAt = (x: number) => {
    const bump = 4 * x * (1 - x);
    const a = pa0 * x + devA * bump;
    const b = pb0 * (1 - x) + devB * bump;
    return { a, b, t: a + b };
  };

  const current = evalAt(xa);
  const idealAtX = {
    a: pa0 * xa,
    b: pb0 * (1 - xa),
    t: pa0 * xa + pb0 * (1 - xa),
  };

  const totalDev = devA + devB;
  const behaviourType: "ideal" | "positive" | "negative" =
    Math.abs(totalDev) <= 1 ? "ideal" : totalDev > 1 ? "positive" : "negative";

  const behaviourLabel =
    behaviourType === "ideal"
      ? "Ideal solution"
      : behaviourType === "positive"
      ? "Positive deviation"
      : "Negative deviation";

  const explanation =
    behaviourType === "ideal"
      ? "Both components obey Raoult's law. Partial and total vapour pressures are straight lines."
      : behaviourType === "positive"
      ? "A–B interactions are weaker than A–A and B–B. Partial-pressure curves bend above the ideal reference lines."
      : "A–B interactions are stronger than A–A and B–B. Partial-pressure curves bend below the ideal reference lines.";

  // SVG Geometry
  const small = W < 480;
  const H = small ? 300 : 380;
  const ML = 56;
  const MR = 24;
  const MT = 28;
  const MB = 52;
  const PW = Math.max(120, W - ML - MR);
  const PH = Math.max(120, H - MT - MB);
  const fs = small ? 10 : 12;

  const maxY = Math.max(100, pa0, pb0) * 1.25;
  const X = (x: number) => ML + x * PW;
  const Y = (y: number) => MT + PH - (y / maxY) * PH;

  const paths = useMemo(() => {
    let dA = "";
    let dB = "";
    let dT = "";
    for (let i = 0; i <= 120; i++) {
      const x = i / 120;
      const bump = 4 * x * (1 - x);
      const a = pa0 * x + devA * bump;
      const b = pb0 * (1 - x) + devB * bump;
      const t = a + b;
      const cmd = i === 0 ? "M" : "L";
      const px = X(x).toFixed(2);
      dA += `${cmd}${px} ${Y(a).toFixed(2)} `;
      dB += `${cmd}${px} ${Y(b).toFixed(2)} `;
      dT += `${cmd}${px} ${Y(t).toFixed(2)} `;
    }
    return { dA, dB, dT };
  }, [pa0, pb0, devA, devB, PW, PH, maxY]);

  const mid = evalAt(0.5);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cy = ((e.clientY - rect.top) * H) / rect.height;
    const val = clamp(((MT + PH - cy) / PH) * maxY, 0, maxY);
    if (dragRef.current === "a") {
      const nextDevA = clamp(val - pa0 * 0.5, -80, 80);
      setDevA(nextDevA);
      const sum = nextDevA + devB;
      setMode(sum > 1 ? 100 : sum < -1 ? -100 : 0);
    } else {
      const nextDevB = clamp(val - pb0 * 0.5, -80, 80);
      setDevB(nextDevB);
      const sum = devA + nextDevB;
      setMode(sum > 1 ? 100 : sum < -1 ? -100 : 0);
    }
  };

  const controls = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Solution Behaviour
        </h2>
        <span className="text-xs font-bold text-[#C0222E]">{behaviourLabel}</span>
      </div>

      <div>
        <input
          type="range"
          min={-100}
          max={100}
          step={1}
          value={mode}
          onChange={(e) => applyMode(Number(e.target.value))}
          aria-label="Deviation from Raoult's law"
          className="h-1.5 w-full cursor-pointer accent-[#C0222E]"
        />
        <div className="mt-1 flex justify-between text-[11px] text-neutral-500">
          <span>Negative</span>
          <span>Ideal</span>
          <span>Positive</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: "Negative", val: -100 },
          { label: "Ideal", val: 0 },
          { label: "Positive", val: 100 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyMode(p.val)}
            className={`cursor-pointer rounded-lg border px-2 py-1.5 text-xs font-bold transition-colors ${
              (p.val === 0 && behaviourType === "ideal") ||
              (p.val > 0 && behaviourType === "positive") ||
              (p.val < 0 && behaviourType === "negative")
                ? "border-[#C0222E] bg-[#C0222E] text-white shadow-xs"
                : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="border-t border-neutral-100 pt-3 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="in-pa0" className="block text-xs font-semibold text-neutral-700 mb-1">
            Pure A (<M tex="P_A^\circ" />)
          </label>
          <input
            id="in-pa0"
            type="text"
            inputMode="decimal"
            value={pa0Input}
            placeholder="1–300"
            onChange={(e) => {
              const v = e.target.value;
              if (/^\d*\.?\d*$/.test(v)) setPa0Input(v);
            }}
            onBlur={() => {
              const n = Number(pa0Input);
              if (!pa0Input.trim() || !Number.isFinite(n) || n <= 0) {
                setPa0Input("80");
              } else {
                setPa0Input(String(clamp(n, 1, 300)));
              }
            }}
            className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="in-pb0" className="block text-xs font-semibold text-neutral-700 mb-1">
            Pure B (<M tex="P_B^\circ" />)
          </label>
          <input
            id="in-pb0"
            type="text"
            inputMode="decimal"
            value={pb0Input}
            placeholder="1–300"
            onChange={(e) => {
              const v = e.target.value;
              if (/^\d*\.?\d*$/.test(v)) setPb0Input(v);
            }}
            onBlur={() => {
              const n = Number(pb0Input);
              if (!pb0Input.trim() || !Number.isFinite(n) || n <= 0) {
                setPb0Input("60");
              } else {
                setPb0Input(String(clamp(n, 1, 300)));
              }
            }}
            className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none"
          />
        </div>
      </div>

      <Slider
        label={
          <>
            Mole fraction <M tex="X_A" />
          </>
        }
        value={xa}
        min={0}
        max={1}
        step={0.01}
        display={xa.toFixed(2)}
        tone="#C0222E"
        onChange={setXa}
      />

      <button
        type="button"
        onClick={resetAll}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-bold text-neutral-800 transition-colors hover:border-[#C0222E] hover:text-[#C0222E] cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset experiment
      </button>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard
        accent="#C0222E"
        badge={<LiveBadge value={`P_total = ${fmt2(current.t)}`} unit="" accent="#C0222E" />}
      >
        <Block
          tex={
            behaviourType === "ideal"
              ? String.raw`P_A = P_A^\circ X_A,\quad P_B = P_B^\circ X_B,\quad P_T = P_A + P_B`
              : behaviourType === "positive"
              ? String.raw`P_A > P_A^\circ X_A,\quad P_B > P_B^\circ X_B,\quad \Delta H_{\text{mix}} > 0,\ \Delta V_{\text{mix}} > 0`
              : String.raw`P_A < P_A^\circ X_A,\quad P_B < P_B^\circ X_B,\quad \Delta H_{\text{mix}} < 0,\ \Delta V_{\text{mix}} < 0`
          }
        />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block
          tex={String.raw`P_A = ${fmt2(current.a)},\quad P_B = ${fmt2(current.b)} \implies P_T = \mathbf{${fmt2(current.t)}}`}
        />
      </FormulaCard>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">
            Live Comparison at Xₐ = {xa.toFixed(2)}
          </h2>
          <div className="space-y-2 text-sm text-neutral-700">
            <div className="flex justify-between">
              <span>Ideal <M tex="P_T" />:</span>
              <strong className="tabular-nums">{fmt2(idealAtX.t)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Actual <M tex="P_T" />:</span>
              <strong className="tabular-nums text-[#C0222E]">{fmt2(current.t)}</strong>
            </div>
            <div className="flex justify-between border-t border-neutral-100 pt-2">
              <span>Deviation (<M tex="\Delta P" />):</span>
              <strong className="tabular-nums">
                {current.t - idealAtX.t >= 0 ? "+" : ""}
                {fmt2(current.t - idealAtX.t)}
              </strong>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            {behaviourLabel}
          </h2>
          <p className="text-sm leading-6 text-neutral-700">{explanation}</p>
        </section>
      </div>

      <WhatToNotice
        items={[
          <>Ideal solutions obey Raoult&apos;s law at all compositions (<M tex="\Delta V_{\text{mix}} = 0,\ \Delta H_{\text{mix}} = 0" />).</>,
          <>Positive deviation occurs when A–B attraction is weaker than A–A and B–B, forming minimum boiling azeotropes.</>,
          <>Negative deviation occurs when A–B attraction is stronger than A–A and B–B, forming maximum boiling azeotropes.</>,
        ]}
      />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Partial pressure A
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#2563EB]">
            {fmt2(current.a)}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Partial pressure B
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#059669]">
            {fmt2(current.b)}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Total pressure
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#C0222E]">
            {fmt2(current.t)}
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Vapour pressure vs mole fraction (Xₐ)
          </h2>
          <span className="text-xs text-neutral-400">
            Drag the blue or green handles vertically
          </span>
        </div>

        <div ref={boxRef} className="w-full">
          <svg
            ref={svgRef}
            width={W}
            height={H}
            viewBox={`0 0 ${W} ${H}`}
            className="block select-none touch-pan-y"
            onPointerMove={handlePointerMove}
            onPointerUp={() => {
              dragRef.current = null;
            }}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
          >
            <defs>
              <clipPath id="ideal-nonideal-clip">
                <rect x={ML} y={MT} width={PW} height={PH} />
              </clipPath>
            </defs>

            <rect
              x={ML}
              y={MT}
              width={PW}
              height={PH}
              fill="#FAFAFA"
              stroke="#D4D4D4"
              strokeWidth="1.2"
            />

            {/* Grid */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => (
              <g key={f}>
                <line
                  x1={ML}
                  x2={ML + PW}
                  y1={MT + PH * f}
                  y2={MT + PH * f}
                  stroke="#E5E7EB"
                  strokeWidth="1"
                />
                <line
                  x1={ML + PW * f}
                  x2={ML + PW * f}
                  y1={MT}
                  y2={MT + PH}
                  stroke="#E5E7EB"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Axis Labels */}
            <text x={ML} y={MT + PH + 18} textAnchor="middle" fontSize={fs - 1} fill="#404040">
              0
            </text>
            <text x={ML + PW / 2} y={MT + PH + 18} textAnchor="middle" fontSize={fs - 1} fill="#404040">
              0.5
            </text>
            <text x={ML + PW} y={MT + PH + 18} textAnchor="middle" fontSize={fs - 1} fill="#404040">
              1
            </text>
            <text x={ML - 8} y={MT + 5} textAnchor="end" fontSize={fs - 1} fill="#737373">
              {maxY.toFixed(0)}
            </text>
            <text x={ML - 8} y={MT + PH + 4} textAnchor="end" fontSize={fs - 1} fill="#737373">
              0
            </text>
            <text x={ML + PW / 2} y={H - 8} textAnchor="middle" fontSize={fs} fontWeight="600" fill="#404040">
              Mole fraction of A (Xₐ)
            </text>
            <text
              transform={`translate(15 ${MT + PH / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={fs}
              fontWeight="600"
              fill="#404040"
            >
              Vapour pressure
            </text>

            {/* Clipped Curves & Points */}
            <g clipPath="url(#ideal-nonideal-clip)">
              {/* Ideal reference dashed lines */}
              <line
                x1={X(0)}
                y1={Y(0)}
                x2={X(1)}
                y2={Y(pa0)}
                stroke="#94A3B8"
                strokeWidth="1.7"
                strokeDasharray="5 5"
              />
              <line
                x1={X(0)}
                y1={Y(pb0)}
                x2={X(1)}
                y2={Y(0)}
                stroke="#94A3B8"
                strokeWidth="1.7"
                strokeDasharray="5 5"
              />
              <line
                x1={X(0)}
                y1={Y(pb0)}
                x2={X(1)}
                y2={Y(pa0)}
                stroke="#CBD5E1"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />

              {/* Active Curves */}
              <path d={paths.dA} fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
              <path d={paths.dB} fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
              <path d={paths.dT} fill="none" stroke="#C0222E" strokeWidth="3.4" strokeLinecap="round" />

              {/* Composition vertical guide */}
              <line
                x1={X(xa)}
                x2={X(xa)}
                y1={MT}
                y2={MT + PH}
                stroke="#64748B"
                strokeDasharray="3 5"
                opacity={0.55}
              />

              {/* Points at X_A */}
              <circle cx={X(xa)} cy={Y(current.a)} r="5" fill="#2563EB" stroke="#fff" strokeWidth="1.5" />
              <circle cx={X(xa)} cy={Y(current.b)} r="5" fill="#059669" stroke="#fff" strokeWidth="1.5" />
              <circle cx={X(xa)} cy={Y(current.t)} r="5.5" fill="#C0222E" stroke="#fff" strokeWidth="1.5" />

              {/* Draggable handles at X_A = 0.5 */}
              <circle
                cx={X(0.5)}
                cy={Y(mid.a)}
                r="8.5"
                fill="#2563EB"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                style={{ cursor: "ns-resize", touchAction: "none" }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  dragRef.current = "a";
                  svgRef.current?.setPointerCapture(e.pointerId);
                }}
              />
              <circle
                cx={X(0.5)}
                cy={Y(mid.b)}
                r="8.5"
                fill="#059669"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                style={{ cursor: "ns-resize", touchAction: "none" }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  dragRef.current = "b";
                  svgRef.current?.setPointerCapture(e.pointerId);
                }}
              />
            </g>
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#2563EB]" />
            Partial pressure A (<M tex="P_A" />)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#059669]" />
            Partial pressure B (<M tex="P_B" />)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#C0222E]" />
            Total pressure (<M tex="P_{\text{total}}" />)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 border-t-2 border-dashed border-slate-400" />
            Ideal reference
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Live calculation
        </h2>
        <p className="mt-2 text-sm text-neutral-800">
          At <M tex={`X_A = ${xa.toFixed(2)}`} />, <M tex={`X_B = ${(1 - xa).toFixed(2)}`} />:{" "}
          <M tex={`P_A = ${fmt2(current.a)}`} />, <M tex={`P_B = ${fmt2(current.b)}`} /> →{" "}
          <strong>Total pressure = {fmt2(current.t)}</strong> (Ideal total = {fmt2(idealAtX.t)}).
        </p>
        <p className="mt-1 text-xs text-neutral-500">{explanation}</p>
      </section>
    </div>
  );

  return (
    <PageShell
      title="Ideal & Non-Ideal Solutions"
      subtitle="Explore how partial pressures and total vapour pressure bend above or below Raoult's law."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}
