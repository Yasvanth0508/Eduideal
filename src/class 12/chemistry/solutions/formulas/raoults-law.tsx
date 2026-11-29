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

interface RaoultFormulaDef {
  id: string;
  tabLabel: string;
  title: string;
  equationTex: string;
  hint: string;
  answerLabel: string;
  fields: Array<{
    label: string;
    placeholder: string;
    defaultValue: string;
  }>;
  solve: (v: number[]) =>
    | { ok: true; value: number; subTex: string; steps: string[] }
    | { ok: false; error: string };
}

function formatNum(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs < 1e-4 || abs >= 1e7) {
    return n.toExponential(4);
  }
  return Number(n.toPrecision(6)).toString();
}

const FORMULAS: RaoultFormulaDef[] = [
  {
    id: "pa",
    tabLabel: "Partial pressure A",
    title: "Partial pressure of A",
    equationTex: String.raw`P_A = X_A \times P_A^\circ`,
    hint: "Enter the mole fraction and pure vapour pressure to calculate partial pressure of A.",
    answerLabel: "Partial pressure of A (Pₐ)",
    fields: [
      { label: "Mole fraction of A (Xₐ)", placeholder: "e.g. 0.4", defaultValue: "0.4" },
      { label: "Pure vapour pressure (Pₐ⁰)", placeholder: "e.g. 100", defaultValue: "100" },
    ],
    solve: ([xa, pa0]) => {
      if (xa < 0 || xa > 1) {
        return { ok: false, error: "Mole fraction (Xₐ) must be between 0 and 1." };
      }
      if (pa0 < 0) {
        return { ok: false, error: "Pure vapour pressure (Pₐ⁰) cannot be negative." };
      }
      const ans = xa * pa0;
      const out = formatNum(ans);
      return {
        ok: true,
        value: ans,
        subTex: String.raw`P_A = ${formatNum(xa)} \times ${formatNum(pa0)} = \mathbf{${out}}`,
        steps: [
          `Formula: Pₐ = Xₐ × Pₐ⁰`,
          `Substitute Xₐ = ${formatNum(xa)} and Pₐ⁰ = ${formatNum(pa0)}`,
          `Answer: Pₐ = ${out}`,
        ],
      };
    },
  },
  {
    id: "pb",
    tabLabel: "Partial pressure B",
    title: "Partial pressure of B",
    equationTex: String.raw`P_B = X_B \times P_B^\circ`,
    hint: "Enter the mole fraction and pure vapour pressure of component B.",
    answerLabel: "Partial pressure of B (Pᵦ)",
    fields: [
      { label: "Mole fraction of B (Xᵦ)", placeholder: "e.g. 0.6", defaultValue: "0.6" },
      { label: "Pure vapour pressure (Pᵦ⁰)", placeholder: "e.g. 80", defaultValue: "80" },
    ],
    solve: ([xb, pb0]) => {
      if (xb < 0 || xb > 1) {
        return { ok: false, error: "Mole fraction (Xᵦ) must be between 0 and 1." };
      }
      if (pb0 < 0) {
        return { ok: false, error: "Pure vapour pressure (Pᵦ⁰) cannot be negative." };
      }
      const ans = xb * pb0;
      const out = formatNum(ans);
      return {
        ok: true,
        value: ans,
        subTex: String.raw`P_B = ${formatNum(xb)} \times ${formatNum(pb0)} = \mathbf{${out}}`,
        steps: [
          `Formula: Pᵦ = Xᵦ × Pᵦ⁰`,
          `Substitute Xᵦ = ${formatNum(xb)} and Pᵦ⁰ = ${formatNum(pb0)}`,
          `Answer: Pᵦ = ${out}`,
        ],
      };
    },
  },
  {
    id: "ptotal",
    tabLabel: "Total pressure",
    title: "Total vapour pressure",
    equationTex: String.raw`P_{\text{total}} = P_A + P_B`,
    hint: "Enter the partial pressures of A and B to calculate total vapour pressure.",
    answerLabel: "Total vapour pressure (P)",
    fields: [
      { label: "Partial pressure of A (Pₐ)", placeholder: "e.g. 40", defaultValue: "40" },
      { label: "Partial pressure of B (Pᵦ)", placeholder: "e.g. 48", defaultValue: "48" },
    ],
    solve: ([pa, pb]) => {
      if (pa < 0 || pb < 0) {
        return { ok: false, error: "Partial pressures cannot be negative." };
      }
      const ans = pa + pb;
      const out = formatNum(ans);
      return {
        ok: true,
        value: ans,
        subTex: String.raw`P_{\text{total}} = ${formatNum(pa)} + ${formatNum(pb)} = \mathbf{${out}}`,
        steps: [
          `Formula: P = Pₐ + Pᵦ`,
          `Substitute Pₐ = ${formatNum(pa)} and Pᵦ = ${formatNum(pb)}`,
          `Answer: P = ${out}`,
        ],
      };
    },
  },
  {
    id: "xa",
    tabLabel: "Mole fraction A",
    title: "Mole fraction of A",
    equationTex: String.raw`X_A = \frac{n_A}{n_{\text{total}}}`,
    hint: "Enter moles of A and total moles in the solution.",
    answerLabel: "Mole fraction of A (Xₐ)",
    fields: [
      { label: "Moles of A (nₐ)", placeholder: "e.g. 2", defaultValue: "2" },
      { label: "Total moles (n total)", placeholder: "e.g. 5", defaultValue: "5" },
    ],
    solve: ([na, ntot]) => {
      if (ntot <= 0) {
        return { ok: false, error: "Total moles must be greater than zero." };
      }
      if (na < 0 || na > ntot) {
        return { ok: false, error: "Moles of A must be between 0 and total moles." };
      }
      const ans = na / ntot;
      const out = formatNum(ans);
      return {
        ok: true,
        value: ans,
        subTex: String.raw`X_A = \frac{${formatNum(na)}}{${formatNum(ntot)}} = \mathbf{${out}}`,
        steps: [
          `Formula: Xₐ = nₐ / n total`,
          `Substitute nₐ = ${formatNum(na)} and n total = ${formatNum(ntot)}`,
          `Answer: Xₐ = ${out}`,
        ],
      };
    },
  },
  {
    id: "rlvp",
    tabLabel: "Relative lowering",
    title: "Relative lowering of vapour pressure",
    equationTex: String.raw`\frac{P^\circ - P}{P^\circ} = X_B`,
    hint: "Enter pure solvent vapour pressure and solution vapour pressure in the same unit.",
    answerLabel: "Relative lowering = Mole fraction of solute (Xᵦ)",
    fields: [
      { label: "Pure vapour pressure (P⁰)", placeholder: "e.g. 100", defaultValue: "100" },
      { label: "Solution vapour pressure (P)", placeholder: "e.g. 90", defaultValue: "90" },
    ],
    solve: ([p0, ps]) => {
      if (p0 <= 0) {
        return { ok: false, error: "Pure vapour pressure (P⁰) must be greater than zero." };
      }
      if (ps < 0 || ps > p0) {
        return {
          ok: false,
          error: "Solution vapour pressure (P) must be between 0 and pure vapour pressure (P⁰).",
        };
      }
      const ans = (p0 - ps) / p0;
      const out = formatNum(ans);
      return {
        ok: true,
        value: ans,
        subTex: String.raw`X_B = \frac{${formatNum(p0)} - ${formatNum(ps)}}{${formatNum(p0)}} = \mathbf{${out}}`,
        steps: [
          `Formula: Xᵦ = (P⁰ − P) / P⁰`,
          `Substitute P⁰ = ${formatNum(p0)} and P = ${formatNum(ps)}`,
          `Answer: Xᵦ = ${out}`,
        ],
      };
    },
  },
  {
    id: "xsum",
    tabLabel: "Mole fraction sum",
    title: "Mole fraction sum",
    equationTex: String.raw`X_A + X_B = 1`,
    hint: "Enter the mole fraction of A to calculate the mole fraction of B.",
    answerLabel: "Mole fraction of B (Xᵦ)",
    fields: [
      { label: "Mole fraction of A (Xₐ)", placeholder: "e.g. 0.35", defaultValue: "0.35" },
    ],
    solve: ([xa]) => {
      if (xa < 0 || xa > 1) {
        return { ok: false, error: "Mole fraction (Xₐ) must be between 0 and 1." };
      }
      const ans = 1 - xa;
      const out = formatNum(ans);
      return {
        ok: true,
        value: ans,
        subTex: String.raw`X_B = 1 - ${formatNum(xa)} = \mathbf{${out}}`,
        steps: [
          `Formula: Xₐ + Xᵦ = 1`,
          `Rearrange: Xᵦ = 1 − Xₐ`,
          `Substitute Xₐ = ${formatNum(xa)}`,
          `Answer: Xᵦ = ${out}`,
        ],
      };
    },
  },
];

export default function RaoultsLawPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [inputs, setInputs] = useState<string[]>(
    FORMULAS[0].fields.map((f) => f.defaultValue)
  );

  // Graph state (Vapour pressure vs composition)
  const [pa0, setPa0] = useState<number>(100);
  const [pb0, setPb0] = useState<number>(60);
  const [xaGraph, setXaGraph] = useState<number>(0.4);

  const boxRef = useRef<HTMLDivElement>(null);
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

  const activeDef = FORMULAS[selectedIdx];

  const handleSelectFormula = (idx: number) => {
    setSelectedIdx(idx);
    setInputs(FORMULAS[idx].fields.map((f) => f.defaultValue));
  };

  const calc = useMemo(() => {
    if (inputs.some((v) => v.trim() === "")) {
      return { ok: false as const, error: "Please enter all required values." };
    }
    const nums = inputs.map(Number);
    if (nums.some((n) => !Number.isFinite(n))) {
      return { ok: false as const, error: "Please enter valid numerical values." };
    }
    return activeDef.solve(nums);
  }, [activeDef, inputs]);

  // Graph calculations
  const xbGraph = 1 - xaGraph;
  const paGraph = pa0 * xaGraph;
  const pbGraph = pb0 * xbGraph;
  const ptGraph = paGraph + pbGraph;

  const small = W < 480;
  const H = small ? 300 : 370;
  const ML = 60;
  const MR = 26;
  const MT = 22;
  const MB = 56;
  const PW = Math.max(120, W - ML - MR);
  const PH = Math.max(120, H - MT - MB);
  const fs = small ? 10 : 12;

  // Horizontal axis: X_B from 0 (left, pure A) to 1 (right, pure B)
  const maxP = Math.max(20, Math.ceil(Math.max(pa0, pb0) / 20) * 20);
  const X = (xb: number) => ML + xb * PW;
  const Y = (p: number) => MT + PH - (p / maxP) * PH;

  const formulaControls = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Select Formula
        </h2>
        <span className="text-xs font-medium text-neutral-400">
          {selectedIdx + 1} / {FORMULAS.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {FORMULAS.map((f, idx) => (
          <button
            key={f.id}
            type="button"
            onClick={() => handleSelectFormula(idx)}
            className={`cursor-pointer rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
              selectedIdx === idx
                ? "border-[#C0222E] bg-[#C0222E] text-white shadow-xs"
                : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-100"
            }`}
          >
            {f.tabLabel}
          </button>
        ))}
      </div>

      <div className="border-t border-neutral-100 pt-3 space-y-3">
        {activeDef.fields.map((field, idx) => (
          <div key={`${activeDef.id}-${idx}`}>
            <label
              htmlFor={`rl-in-${idx}`}
              className="block text-xs font-semibold text-neutral-700 mb-1"
            >
              {field.label}
            </label>
            <input
              id={`rl-in-${idx}`}
              type="text"
              inputMode="decimal"
              value={inputs[idx] ?? ""}
              onChange={(e) => {
                const v = e.target.value;
                if (!/^\d*\.?\d*$/.test(v)) return;
                const next = [...inputs];
                next[idx] = v;
                setInputs(next);
              }}
              placeholder={field.placeholder}
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20"
            />
          </div>
        ))}
      </div>

      <div className="border-t border-neutral-100 pt-3 flex items-center justify-between text-xs text-neutral-500">
        <span>Consistent pressure units</span>
        <button
          type="button"
          onClick={() => handleSelectFormula(selectedIdx)}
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
        Composition Controls
      </h2>
      <div className="grid gap-y-4">
        <Slider
          label={
            <>
              Pure A pressure <M tex="P_A^\circ" />
            </>
          }
          value={pa0}
          min={20}
          max={200}
          step={5}
          display={`${pa0}`}
          tone="#2563EB"
          onChange={setPa0}
        />
        <Slider
          label={
            <>
              Pure B pressure <M tex="P_B^\circ" />
            </>
          }
          value={pb0}
          min={20}
          max={200}
          step={5}
          display={`${pb0}`}
          tone="#059669"
          onChange={setPb0}
        />
        <Slider
          label={
            <>
              Mole fraction <M tex="X_A" />
            </>
          }
          value={xaGraph}
          min={0}
          max={1}
          step={0.01}
          display={xaGraph.toFixed(2)}
          tone="#C0222E"
          onChange={setXaGraph}
        />
      </div>

      <div className="border-t border-neutral-100 pt-3 space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-600">X_A / X_B:</span>
          <strong className="tabular-nums">
            {xaGraph.toFixed(2)} / {xbGraph.toFixed(2)}
          </strong>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">P_A = P_A° X_A:</span>
          <strong className="tabular-nums text-[#2563EB]">{paGraph.toFixed(2)}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">P_B = P_B° X_B:</span>
          <strong className="tabular-nums text-[#059669]">{pbGraph.toFixed(2)}</strong>
        </div>
        <div className="flex justify-between border-t border-neutral-100 pt-1.5">
          <span className="font-semibold text-neutral-800">P_total:</span>
          <strong className="tabular-nums text-[#C0222E]">{ptGraph.toFixed(2)}</strong>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setPa0(100);
          setPb0(60);
          setXaGraph(0.4);
        }}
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
            value={calc.ok ? formatNum(calc.value) : "Check inputs"}
            unit=""
            accent={calc.ok ? "#059669" : "#C0222E"}
          />
        }
      >
        <Block tex={activeDef.equationTex} />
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
            Step-by-step calculation
          </h2>
          {calc.ok ? (
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">
              {calc.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-neutral-500">{activeDef.hint}</p>
          )}
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">
            {activeDef.title}
          </h2>
          <p className="text-sm text-neutral-700 leading-6">{activeDef.hint}</p>
          <div className="mt-3 rounded-xl bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs text-neutral-600">
            <span className="font-semibold text-neutral-800">Output:</span>{" "}
            {activeDef.answerLabel}
          </div>
        </section>
      </div>

      <WhatToNotice
        items={[
          <>Use consistent pressure units throughout (e.g., all in mmHg, bar, or atm).</>,
          <>Mole fractions (<M tex="X_A, X_B" />) are dimensionless and always satisfy <M tex="X_A + X_B = 1" />.</>,
          <>For relative lowering of vapour pressure, enter pure solvent pressure <M tex="P^\circ" /> and solution pressure <M tex="P" /> in the same unit.</>,
        ]}
      />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            P_A
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#2563EB]">
            {paGraph.toFixed(1)}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            P_B
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#059669]">
            {pbGraph.toFixed(1)}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            P_total
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#C0222E]">
            {ptGraph.toFixed(1)}
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Vapour Pressure vs Composition (Ideal Solution)
          </h2>
          <span className="text-xs text-neutral-400">
            P_total = P_A + P_B
          </span>
        </div>

        <div ref={boxRef} className="w-full">
          <svg
            width={W}
            height={H}
            viewBox={`0 0 ${W} ${H}`}
            className="block select-none"
          >
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((f) => {
              const p = maxP * f;
              return (
                <g key={f}>
                  <line
                    x1={ML}
                    x2={W - MR}
                    y1={Y(p)}
                    y2={Y(p)}
                    stroke="#EFEFEF"
                    strokeWidth="1"
                  />
                  <text
                    x={ML - 8}
                    y={Y(p) + 4}
                    textAnchor="end"
                    fontSize={fs - 1}
                    fill="#737373"
                  >
                    {p.toFixed(0)}
                  </text>
                </g>
              );
            })}

            {/* Axes box */}
            <line x1={ML} x2={ML} y1={MT} y2={MT + PH} stroke="#262626" strokeWidth="1.5" />
            <line x1={W - MR} x2={W - MR} y1={MT} y2={MT + PH} stroke="#262626" strokeWidth="1.5" />
            <line x1={ML} x2={W - MR} y1={MT + PH} y2={MT + PH} stroke="#262626" strokeWidth="1.5" />

            {/* P_A = P_A° X_A */}
            <line
              x1={X(0)}
              y1={Y(pa0)}
              x2={X(1)}
              y2={Y(0)}
              stroke="#2563EB"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
            {/* P_B = P_B° X_B */}
            <line
              x1={X(0)}
              y1={Y(0)}
              x2={X(1)}
              y2={Y(pb0)}
              stroke="#059669"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
            {/* P_total = P_A + P_B */}
            <line
              x1={X(0)}
              y1={Y(pa0)}
              x2={X(1)}
              y2={Y(pb0)}
              stroke="#C0222E"
              strokeWidth="3"
            />

            {/* Vertical composition marker */}
            <line
              x1={X(xbGraph)}
              x2={X(xbGraph)}
              y1={MT}
              y2={MT + PH}
              stroke="#9CA3AF"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />

            {/* Active points at X_B */}
            <circle cx={X(xbGraph)} cy={Y(paGraph)} r="5.5" fill="#2563EB" stroke="#fff" strokeWidth="2" />
            <circle cx={X(xbGraph)} cy={Y(pbGraph)} r="5.5" fill="#059669" stroke="#fff" strokeWidth="2" />
            <circle cx={X(xbGraph)} cy={Y(ptGraph)} r="6.5" fill="#C0222E" stroke="#fff" strokeWidth="2" />

            {/* Endpoint labels */}
            <text x={ML + 6} y={Y(pa0) - 6} fontSize={fs} fontWeight="700" fill="#2563EB">
              Pₐ°={pa0}
            </text>
            <text x={W - MR - 6} y={Y(pb0) - 6} textAnchor="end" fontSize={fs} fontWeight="700" fill="#059669">
              Pᵦ°={pb0}
            </text>

            {/* Bottom composition labels */}
            <text x={ML} y={MT + PH + 18} textAnchor="middle" fontSize={fs - 1} fill="#404040">
              Xₐ=1, Xᵦ=0
            </text>
            <text x={W - MR} y={MT + PH + 18} textAnchor="middle" fontSize={fs - 1} fill="#404040">
              Xₐ=0, Xᵦ=1
            </text>
            <text x={ML + PW / 2} y={H - 8} textAnchor="middle" fontSize={fs} fontWeight="600" fill="#404040">
              Mole fraction composition
            </text>
            <text
              transform={`translate(15 ${MT + PH / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={fs}
              fontWeight="600"
              fill="#404040"
            >
              Vapour Pressure
            </text>
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#C0222E]" />
            Total pressure (<M tex="P_{\text{total}} = P_A + P_B" />)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#2563EB]" />
            <M tex="P_A = P_A^\circ X_A" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#059669]" />
            <M tex="P_B = P_B^\circ X_B" />
          </span>
        </div>
      </section>
    </div>
  );

  return (
    <PageShell
      title="Raoult's Law"
      subtitle="Calculate partial vapour pressures, total pressure, mole fractions, and relative lowering of vapour pressure."
      tab={tab}
      setTab={setTab}
      controls={tab === "formula" ? formulaControls : graphControls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}
