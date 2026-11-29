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

type SolveTarget = "p" | "kh" | "x";

const TARGET_CONFIG: Record<
  SolveTarget,
  {
    label: string;
    short: string;
    fieldA: { label: string; placeholder: string; symbol: string };
    fieldB: { label: string; placeholder: string; symbol: string };
    formulaTex: string;
  }
> = {
  p: {
    label: "Pressure (p)",
    short: "p",
    fieldA: { label: "Henry's constant (Kₕ)", placeholder: "e.g. 10", symbol: "K_H" },
    fieldB: { label: "Mole fraction (x)", placeholder: "0 to 1 (e.g. 0.4)", symbol: "x" },
    formulaTex: String.raw`p = K_H \times x`,
  },
  kh: {
    label: "Constant (Kₕ)",
    short: "Kₕ",
    fieldA: { label: "Pressure (p)", placeholder: "e.g. 4", symbol: "p" },
    fieldB: { label: "Mole fraction (x)", placeholder: "0 to 1 (e.g. 0.4)", symbol: "x" },
    formulaTex: String.raw`K_H = \frac{p}{x}`,
  },
  x: {
    label: "Mole fraction (x)",
    short: "x",
    fieldA: { label: "Pressure (p)", placeholder: "e.g. 4", symbol: "p" },
    fieldB: { label: "Henry's constant (Kₕ)", placeholder: "e.g. 10", symbol: "K_H" },
    formulaTex: String.raw`x = \frac{p}{K_H}`,
  },
};

const PRESETS: Array<{ label: string; target: SolveTarget; a: string; b: string }> = [
  { label: "Sample: Kₕ = 10, x = 0.4", target: "p", a: "10", b: "0.4" },
  { label: "O₂ in water (293 K): p = 0.21 bar, Kₕ = 34860 bar", target: "x", a: "0.21", b: "34860" },
  { label: "Find Kₕ: p = 4.0, x = 0.4", target: "kh", a: "4", b: "0.4" },
];

function formatNum(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs < 1e-4 || abs >= 1e7) {
    return n.toExponential(4);
  }
  return Number(n.toPrecision(8)).toString();
}

function fmt2(n: number): string {
  const v = Math.abs(n) < 0.0005 ? 0 : n;
  return v.toFixed(2);
}

export default function HenrysLawPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");

  // Formula calculator state
  const [target, setTarget] = useState<SolveTarget>("p");
  const [valA, setValA] = useState<string>("10");
  const [valB, setValB] = useState<string>("0.4");

  // Interactive graph state
  const [gx, setGx] = useState<number>(0.4);
  const [gp, setGp] = useState<number>(4.0);
  const [prevPt, setPrevPt] = useState<{ x: number; p: number }>({ x: 0.4, p: 4.0 });
  const [observation, setObservation] = useState<string>(
    "Move the blue point on the graph or use the sliders to observe how pressure and mole fraction change."
  );

  // Responsive SVG width
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef<boolean>(false);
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

  // Formula calculation
  const calc = useMemo(() => {
    if (valA.trim() === "" || valB.trim() === "") {
      return { ok: false as const, error: "Enter both required values to calculate." };
    }
    const v1 = Number(valA);
    const v2 = Number(valB);
    if (!Number.isFinite(v1) || !Number.isFinite(v2) || v1 < 0 || v2 < 0) {
      return { ok: false as const, error: "Enter valid non-negative numerical values." };
    }

    if (target === "p") {
      if (v2 > 1) {
        return { ok: false as const, error: "Mole fraction (x) must be between 0 and 1." };
      }
      const ans = v1 * v2;
      if (!Number.isFinite(ans)) {
        return { ok: false as const, error: "Unable to calculate. Check your input values." };
      }
      const out = formatNum(ans);
      return {
        ok: true as const,
        value: ans,
        formatted: out,
        resultLabel: `p = ${out}`,
        subTex: String.raw`p = ${formatNum(v1)} \times ${formatNum(v2)} = \mathbf{${out}}`,
        steps: [
          `Start with Henry's law: p = Kₕ × x`,
          `Substitute Kₕ = ${formatNum(v1)} and x = ${formatNum(v2)}`,
          `Multiply Henry's law constant by the mole fraction: ${formatNum(v1)} × ${formatNum(v2)} = ${out}`,
        ],
      };
    }

    if (target === "kh") {
      if (v2 === 0) {
        return {
          ok: false as const,
          error: "Mole fraction (x) cannot be zero when calculating Kₕ.",
        };
      }
      if (v2 > 1) {
        return { ok: false as const, error: "Mole fraction (x) must be between 0 and 1." };
      }
      const ans = v1 / v2;
      if (!Number.isFinite(ans)) {
        return { ok: false as const, error: "Unable to calculate. Check your input values." };
      }
      const out = formatNum(ans);
      return {
        ok: true as const,
        value: ans,
        formatted: out,
        resultLabel: `Kₕ = ${out}`,
        subTex: String.raw`K_H = \frac{${formatNum(v1)}}{${formatNum(v2)}} = \mathbf{${out}}`,
        steps: [
          `Rearrange Henry's law: Kₕ = p ÷ x`,
          `Substitute p = ${formatNum(v1)} and x = ${formatNum(v2)}`,
          `Divide pressure by mole fraction: ${formatNum(v1)} ÷ ${formatNum(v2)} = ${out}`,
        ],
      };
    }

    // target === "x"
    if (v2 === 0) {
      return {
        ok: false as const,
        error: "Henry's constant (Kₕ) cannot be zero when calculating mole fraction.",
      };
    }
    const ans = v1 / v2;
    if (!Number.isFinite(ans)) {
      return { ok: false as const, error: "Unable to calculate. Check your input values." };
    }
    if (ans > 1) {
      return {
        ok: false as const,
        error: `Calculated mole fraction (${formatNum(ans)}) is greater than 1. Check your input values and units.`,
      };
    }
    const out = formatNum(ans);
    return {
      ok: true as const,
      value: ans,
      formatted: out,
      resultLabel: `x = ${out}`,
      subTex: String.raw`x = \frac{${formatNum(v1)}}{${formatNum(v2)}} = \mathbf{${out}}`,
      steps: [
        `Rearrange Henry's law: x = p ÷ Kₕ`,
        `Substitute p = ${formatNum(v1)} and Kₕ = ${formatNum(v2)}`,
        `Divide pressure by Henry's law constant: ${formatNum(v1)} ÷ ${formatNum(v2)} = ${out}`,
      ],
    };
  }, [target, valA, valB]);

  const handleTargetChange = (next: SolveTarget) => {
    setTarget(next);
    if (next === "p") {
      setValA("10");
      setValB("0.4");
    } else if (next === "kh") {
      setValA("4");
      setValB("0.4");
    } else {
      setValA("4");
      setValB("10");
    }
  };

  // Graph geometry & scaling
  const small = W < 480;
  const H = small ? 300 : 370;
  const ML = 64;
  const MR = 24;
  const MT = 20;
  const MB = 52;
  const PW = Math.max(120, W - ML - MR);
  const PH = Math.max(120, H - MT - MB);
  const fs = small ? 10 : 12;

  const maxP = Math.max(1, Math.ceil(Math.max(gp, 10) / 2) * 2);
  const X = (xv: number) => ML + xv * PW;
  const Y = (pv: number) => MT + PH - (pv / maxP) * PH;

  // Clip relationship line through (0, 0) and (gx, gp) cleanly to [0, 1] x [0, maxP]
  const lineEnd = useMemo(() => {
    if (gx <= 0.0001) {
      return gp > 0 ? { x: 0, p: maxP } : { x: 1, p: 0 };
    }
    const slope = gp / gx;
    if (slope <= 0) return { x: 1, p: 0 };
    if (slope <= maxP) return { x: 1, p: slope };
    return { x: maxP / slope, p: maxP };
  }, [gx, gp, maxP]);

  const impliedKh = gx > 0.0001 ? gp / gx : null;

  const updateGraphPoint = (nx: number, np: number) => {
    const clampedX = Math.max(0, Math.min(1, Number(nx.toFixed(4))));
    const clampedP = Math.max(0, Math.min(50, Number(np.toFixed(4))));
    const dx = clampedX - gx;
    const dp = clampedP - gp;
    setPrevPt({ x: gx, p: gp });
    setGx(clampedX);
    setGp(clampedP);
    if (Math.abs(dx) + Math.abs(dp) > 0.0001) {
      setObservation(
        `Current point: x = ${fmt2(clampedX)}, p = ${fmt2(clampedP)}. Change from previous — horizontal: ${
          dx >= 0 ? "+" : ""
        }${fmt2(dx)}; vertical: ${dp >= 0 ? "+" : ""}${fmt2(dp)}.`
      );
    }
  };

  const pointerToGraphCoords = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return { x: gx, p: gp };
    const rect = svg.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) * W) / rect.width;
    const cy = ((e.clientY - rect.top) * H) / rect.height;
    const nx = Math.max(0, Math.min(1, (cx - ML) / PW));
    const np = Math.max(0, Math.min(50, ((MT + PH - cy) / PH) * maxP));
    return { x: nx, p: np };
  };

  const resetGraph = () => {
    setPrevPt({ x: 0.4, p: 4.0 });
    setGx(0.4);
    setGp(4.0);
    setObservation("Graph reset. Drag the blue point or use the sliders to explore.");
  };

  const cfg = TARGET_CONFIG[target];

  const formulaControls = (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
        Controls
      </h2>

      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
          Solve for
        </span>
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-neutral-100 p-1">
          {(["p", "kh", "x"] as SolveTarget[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleTargetChange(t)}
              className={`rounded-lg px-2 py-2 text-xs font-bold transition-colors cursor-pointer ${
                target === t
                  ? "bg-[#C0222E] text-white shadow-sm"
                  : "text-neutral-700 hover:bg-white/70"
              }`}
            >
              {TARGET_CONFIG[t].short}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label
            htmlFor="hl-input-a"
            className="block text-xs font-semibold text-neutral-700 mb-1"
          >
            {cfg.fieldA.label}
          </label>
          <input
            id="hl-input-a"
            type="text"
            inputMode="decimal"
            value={valA}
            onChange={(e) => {
              const v = e.target.value;
              if (/^\d*\.?\d*$/.test(v)) setValA(v);
            }}
            placeholder={cfg.fieldA.placeholder}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20"
          />
        </div>

        <div>
          <label
            htmlFor="hl-input-b"
            className="block text-xs font-semibold text-neutral-700 mb-1"
          >
            {cfg.fieldB.label}
          </label>
          <input
            id="hl-input-b"
            type="text"
            inputMode="decimal"
            value={valB}
            onChange={(e) => {
              const v = e.target.value;
              if (/^\d*\.?\d*$/.test(v)) setValB(v);
            }}
            placeholder={cfg.fieldB.placeholder}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20"
          />
        </div>
      </div>

      <div className="border-t border-neutral-100 pt-3">
        <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
          Quick presets
        </span>
        <div className="flex flex-col gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setTarget(preset.target);
                setValA(preset.a);
                setValB(preset.b);
              }}
              className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-left text-xs font-medium text-neutral-700 transition-colors hover:border-[#C0222E]/40 hover:bg-red-50/40 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-neutral-100 pt-3 flex items-center justify-between text-xs text-neutral-500">
        <span>Target: {cfg.label}</span>
        <button
          type="button"
          onClick={() => handleTargetChange(target)}
          className="inline-flex items-center gap-1 font-semibold text-neutral-700 hover:text-[#C0222E] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>
    </div>
  );

  const graphControls = (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
        Graph Controls
      </h2>
      <div className="grid gap-y-4">
        <Slider
          label={
            <>
              Mole fraction <M tex="x" />
            </>
          }
          value={gx}
          min={0}
          max={1}
          step={0.01}
          display={fmt2(gx)}
          tone="#0EA5E9"
          onChange={(v) => updateGraphPoint(v, gp)}
        />
        <Slider
          label={
            <>
              Pressure <M tex="p" />
            </>
          }
          value={gp}
          min={0}
          max={50}
          step={0.1}
          display={fmt2(gp)}
          tone="#C0222E"
          onChange={(v) => updateGraphPoint(gx, v)}
        />
      </div>

      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1.5">
        <div className="flex justify-between">
          <span className="text-neutral-600">Mole fraction (x):</span>
          <strong className="tabular-nums text-[#0EA5E9]">{fmt2(gx)}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Pressure (p):</span>
          <strong className="tabular-nums text-[#059669]">{fmt2(gp)}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Slope (Kₕ = p/x):</span>
          <strong className="tabular-nums text-[#C0222E]">
            {impliedKh !== null ? fmt2(impliedKh) : "∞"}
          </strong>
        </div>
      </div>

      <button
        type="button"
        onClick={resetGraph}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-bold text-neutral-800 transition-colors hover:border-[#C0222E] hover:text-[#C0222E] cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset graph
      </button>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard
        accent="#C0222E"
        badge={
          <LiveBadge
            value={calc.ok ? calc.resultLabel : "Check inputs"}
            unit=""
            accent={calc.ok ? "#059669" : "#C0222E"}
          />
        }
      >
        <Block tex={cfg.formulaTex} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        {calc.ok ? (
          <Block tex={calc.subTex} />
        ) : (
          <p className="py-2 text-sm font-semibold text-[#C0222E]">{calc.error}</p>
        )}
      </FormulaCard>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">
            Step-by-step solution
          </h2>
          {calc.ok ? (
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">
              {calc.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-neutral-500">
              Provide valid inputs on the left to see the step-by-step derivation.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">
            Henry&apos;s Law Meaning
          </h2>
          <Block tex={String.raw`p = K_H \, x`} />
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            At constant temperature, the partial pressure <M tex="p" /> of a gas in the vapour
            phase is directly proportional to its mole fraction <M tex="x" /> in the solution.
          </p>
        </section>
      </div>

      <WhatToNotice
        items={[
          <>
            Higher <M tex="K_H" /> at a given pressure means <strong>lower solubility</strong>{" "}
            (<M tex="x = p / K_H" />).
          </>,
          <>
            <M tex="K_H" /> increases with temperature for most gases, so gas solubility decreases as
            temperature rises.
          </>,
          <>
            Use consistent pressure units for <M tex="p" /> and <M tex="K_H" /> (for example both
            in bar or both in atm), since mole fraction <M tex="x" /> is dimensionless and always
            lies in <M tex="[0, 1]" />.
          </>,
        ]}
      />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Mole fraction (x)
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#0EA5E9]">
            {fmt2(gx)}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Pressure (p)
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#059669]">
            {fmt2(gp)}
          </div>
        </div>
        <div className="col-span-2 rounded-2xl border border-neutral-200 bg-white p-4 sm:col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Slope (Kₕ = p/x)
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#C0222E]">
            {impliedKh !== null ? fmt2(impliedKh) : "∞"}
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Pressure (p) vs Mole fraction (x)
          </h2>
          <span className="text-xs text-neutral-400">Drag the blue point on the graph</span>
        </div>

        <div ref={boxRef} className="w-full">
          <svg
            ref={svgRef}
            width={W}
            height={H}
            viewBox={`0 0 ${W} ${H}`}
            className="block touch-none select-none cursor-crosshair"
            aria-label="Interactive graph of pressure against mole fraction"
            onPointerDown={(e) => {
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              const q = pointerToGraphCoords(e);
              updateGraphPoint(q.x, q.p);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              const q = pointerToGraphCoords(e);
              updateGraphPoint(q.x, q.p);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
          >
            {/* Grid lines & tick labels */}
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => {
              const pv = maxP * f;
              return (
                <g key={`y-${f}`}>
                  <line
                    x1={ML}
                    x2={W - MR}
                    y1={Y(pv)}
                    y2={Y(pv)}
                    stroke="#EFEFEF"
                    strokeWidth="1"
                  />
                  <text
                    x={ML - 8}
                    y={Y(pv) + 4}
                    textAnchor="end"
                    fontSize={fs - 1}
                    fill="#737373"
                  >
                    {pv.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((xv) => (
              <g key={`x-${xv}`}>
                <line
                  x1={X(xv)}
                  x2={X(xv)}
                  y1={MT}
                  y2={MT + PH}
                  stroke="#EFEFEF"
                  strokeWidth="1"
                />
                <text
                  x={X(xv)}
                  y={MT + PH + 18}
                  textAnchor="middle"
                  fontSize={fs - 1}
                  fill="#737373"
                >
                  {xv.toFixed(1)}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line
              x1={ML}
              x2={ML}
              y1={MT}
              y2={MT + PH}
              stroke="#262626"
              strokeWidth="1.75"
            />
            <line
              x1={ML}
              x2={W - MR}
              y1={MT + PH}
              y2={MT + PH}
              stroke="#262626"
              strokeWidth="1.75"
            />

            {/* Axis Titles */}
            <text
              x={ML + PW / 2}
              y={H - 8}
              textAnchor="middle"
              fontSize={fs}
              fontWeight="600"
              fill="#404040"
            >
              Mole fraction (x)
            </text>
            <text
              transform={`translate(16 ${MT + PH / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={fs}
              fontWeight="600"
              fill="#404040"
            >
              Pressure (p)
            </text>

            {/* Relationship line through origin and (gx, gp) */}
            <line
              x1={X(0)}
              y1={Y(0)}
              x2={X(lineEnd.x)}
              y2={Y(lineEnd.p)}
              stroke="#C0222E"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Dashed projection lines */}
            <line
              x1={X(gx)}
              y1={Y(0)}
              x2={X(gx)}
              y2={Y(gp)}
              stroke="#0EA5E9"
              strokeDasharray="5 5"
              strokeWidth="1.75"
            />
            <line
              x1={ML}
              y1={Y(gp)}
              x2={X(gx)}
              y2={Y(gp)}
              stroke="#0EA5E9"
              strokeDasharray="5 5"
              strokeWidth="1.75"
            />

            {/* Draggable point */}
            <circle
              cx={X(gx)}
              cy={Y(gp)}
              r="9"
              fill="#0EA5E9"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />

            {/* Coordinate label */}
            <text
              x={Math.min(X(gx) + 12, W - MR - 88)}
              y={Math.max(MT + 16, Y(gp) - 12)}
              fontSize={fs}
              fontWeight="600"
              fill="#0284C7"
            >
              ({fmt2(gx)}, {fmt2(gp)})
            </text>
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#C0222E]" />
            Relationship line (<M tex="p = K_H x" />)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0EA5E9]" />
            Draggable point (previous: {fmt2(prevPt.x)}, {fmt2(prevPt.p)})
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Observe the changes
        </h2>
        <p className="mt-2 text-sm font-medium text-neutral-800">{observation}</p>
        <p className="mt-1.5 text-xs leading-5 text-neutral-500">
          The vertical axis automatically adjusts to display the selected pressure. This illustrates
          the linear proportionality between gas pressure and mole fraction at constant temperature.
        </p>
      </section>
    </div>
  );

  return (
    <PageShell
      title="Henry's Law"
      subtitle="p = Kₕ · x. Calculate pressure, Henry's constant, or mole fraction and explore the interactive graph."
      tab={tab}
      setTab={setTab}
      controls={tab === "formula" ? formulaControls : graphControls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}
