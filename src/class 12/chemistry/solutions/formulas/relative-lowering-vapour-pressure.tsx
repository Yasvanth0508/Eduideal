"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  M,
  Block,
  FormulaCard,
  LiveBadge,
  WhatToNotice,
} from "../../chemical-kinetics/formulas/formula-ui";

type FormIndex = 0 | 1;
type VarKey = "xb" | "p0" | "p" | "na" | "nb";

interface FormConfig {
  label: string;
  formulaTex: string;
  description: string;
  vars: Partial<Record<VarKey, string>>;
  options: Array<[VarKey, string]>;
}

const CONFIGS: Record<FormIndex, FormConfig> = {
  0: {
    label: "Vapour pressure form",
    formulaTex: String.raw`\frac{P^\circ - P}{P^\circ} = X_B`,
    description:
      "Relative lowering of vapour pressure equals the mole fraction of solute.",
    vars: {
      xb: "Mole fraction of solute (Xᵦ)",
      p0: "Pure solvent vapour pressure (P⁰)",
      p: "Solution vapour pressure (P)",
    },
    options: [
      ["xb", "Mole fraction of solute (Xᵦ)"],
      ["p0", "Pure solvent vapour pressure (P⁰)"],
      ["p", "Solution vapour pressure (P)"],
    ],
  },
  1: {
    label: "Mole-based form",
    formulaTex: String.raw`\frac{P^\circ - P}{P^\circ} = \frac{n_B}{n_A + n_B}`,
    description:
      "Relative lowering equals the mole fraction of solute, expressed using moles.",
    vars: {
      xb: "Mole fraction of solute (Xᵦ)",
      na: "Moles of solvent (nₐ)",
      nb: "Moles of solute (nᵦ)",
    },
    options: [
      ["xb", "Mole fraction of solute (Xᵦ)"],
      ["na", "Moles of solvent (nₐ)"],
      ["nb", "Moles of solute (nᵦ)"],
    ],
  },
};

const DEFAULT_VALUES: Record<VarKey, string> = {
  xb: "0.2",
  p0: "100",
  p: "90",
  na: "4",
  nb: "1",
};

const PLACEHOLDERS: Record<VarKey, string> = {
  xb: "e.g. 0.2",
  p0: "e.g. 100",
  p: "e.g. 90",
  na: "e.g. 4",
  nb: "e.g. 1",
};

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs < 1e-4 || abs >= 1e7) return n.toExponential(4);
  return Number(n.toFixed(6)).toString();
}

export default function RelativeLoweringVapourPressurePage() {
  const [formIdx, setFormIdx] = useState<FormIndex>(0);
  const [unknown, setUnknown] = useState<VarKey>("xb");
  const [fields, setFields] = useState<Record<string, string>>({
    p0: "100",
    p: "90",
  });

  const cfg = CONFIGS[formIdx];
  const required = useMemo(
    () => cfg.options.filter(([k]) => k !== unknown),
    [cfg, unknown]
  );

  const resetFieldsFor = (nextForm: FormIndex, nextUnknown: VarKey) => {
    const req = CONFIGS[nextForm].options.filter(([k]) => k !== nextUnknown);
    const next: Record<string, string> = {};
    for (const [k] of req) {
      next[k] = DEFAULT_VALUES[k];
    }
    setFields(next);
  };

  const handleFormSwitch = (nextForm: FormIndex) => {
    setFormIdx(nextForm);
    const opts = CONFIGS[nextForm].options;
    const nextUnknown = opts.some(([k]) => k === unknown) ? unknown : opts[0][0];
    setUnknown(nextUnknown);
    resetFieldsFor(nextForm, nextUnknown);
  };

  const handleUnknownChange = (nextUnknown: VarKey) => {
    setUnknown(nextUnknown);
    resetFieldsFor(formIdx, nextUnknown);
  };

  // Exact calculation logic from reference
  const calc = useMemo(() => {
    if (required.some(([k]) => (fields[k] ?? "").trim() === "")) {
      return { ok: false as const, error: "Please enter both required values." };
    }

    const v: Record<string, number> = {};
    for (const [k] of required) {
      const num = Number(fields[k]);
      if (!Number.isFinite(num) || num < 0) {
        return { ok: false as const, error: "Please enter valid non-negative numbers." };
      }
      v[k] = num;
    }

    let answer = 0;
    let subTex = "";
    let steps: string[] = [];

    if (formIdx === 0) {
      if (unknown === "xb") {
        if (v.p0 <= 0 || v.p > v.p0) {
          return {
            ok: false as const,
            error: "P⁰ must be greater than zero and P cannot exceed P⁰.",
          };
        }
        answer = (v.p0 - v.p) / v.p0;
        subTex = String.raw`X_B = \frac{${fmt(v.p0)} - ${fmt(v.p)}}{${fmt(v.p0)}} = \mathbf{${fmt(answer)}}`;
        steps = [
          "Formula: Xᵦ = (P⁰ − P) / P⁰",
          `Substitute: Xᵦ = (${fmt(v.p0)} − ${fmt(v.p)}) / ${fmt(v.p0)}`,
          `Subtract: Xᵦ = ${fmt(v.p0 - v.p)} / ${fmt(v.p0)}`,
          `Answer: Xᵦ = ${fmt(answer)}`,
        ];
      } else if (unknown === "p0") {
        if (v.xb < 0 || v.xb >= 1) {
          return {
            ok: false as const,
            error: "Xᵦ must be between 0 and 1 (not including 1).",
          };
        }
        answer = v.p / (1 - v.xb);
        subTex = String.raw`P^\circ = \frac{${fmt(v.p)}}{1 - ${fmt(v.xb)}} = \mathbf{${fmt(answer)}}`;
        steps = [
          "Formula: Xᵦ = (P⁰ − P) / P⁰",
          "Rearrange: P⁰ = P / (1 − Xᵦ)",
          `Substitute: P⁰ = ${fmt(v.p)} / (1 − ${fmt(v.xb)})`,
          `Answer: P⁰ = ${fmt(answer)}`,
        ];
      } else {
        if (v.p0 <= 0 || v.xb < 0 || v.xb > 1) {
          return {
            ok: false as const,
            error: "P⁰ must be positive and Xᵦ must be between 0 and 1.",
          };
        }
        answer = v.p0 * (1 - v.xb);
        subTex = String.raw`P = ${fmt(v.p0)} \times (1 - ${fmt(v.xb)}) = \mathbf{${fmt(answer)}}`;
        steps = [
          "Formula: Xᵦ = (P⁰ − P) / P⁰",
          "Rearrange: P = P⁰ × (1 − Xᵦ)",
          `Substitute: P = ${fmt(v.p0)} × (1 − ${fmt(v.xb)})`,
          `Answer: P = ${fmt(answer)}`,
        ];
      }
    } else {
      if (unknown === "xb") {
        if (v.na + v.nb <= 0) {
          return { ok: false as const, error: "Total moles must be greater than zero." };
        }
        answer = v.nb / (v.na + v.nb);
        subTex = String.raw`X_B = \frac{${fmt(v.nb)}}{${fmt(v.na)} + ${fmt(v.nb)}} = \mathbf{${fmt(answer)}}`;
        steps = [
          "Formula: Xᵦ = nᵦ / (nₐ + nᵦ)",
          `Substitute: Xᵦ = ${fmt(v.nb)} / (${fmt(v.na)} + ${fmt(v.nb)})`,
          `Add: Xᵦ = ${fmt(v.nb)} / ${fmt(v.na + v.nb)}`,
          `Answer: Xᵦ = ${fmt(answer)}`,
        ];
      } else if (unknown === "na") {
        if (v.xb <= 0 || v.xb > 1) {
          return {
            ok: false as const,
            error: "Xᵦ must be greater than 0 and at most 1.",
          };
        }
        answer = (v.nb * (1 - v.xb)) / v.xb;
        subTex = String.raw`n_A = \frac{${fmt(v.nb)} \times (1 - ${fmt(v.xb)})}{${fmt(v.xb)}} = \mathbf{${fmt(answer)}}`;
        steps = [
          "Formula: Xᵦ = nᵦ / (nₐ + nᵦ)",
          "Rearrange: nₐ = nᵦ(1 − Xᵦ) / Xᵦ",
          `Substitute: nₐ = ${fmt(v.nb)} × (1 − ${fmt(v.xb)}) / ${fmt(v.xb)}`,
          `Answer: nₐ = ${fmt(answer)}`,
        ];
      } else {
        if (v.xb < 0 || v.xb >= 1) {
          return {
            ok: false as const,
            error: "Xᵦ must be between 0 and 1 (not including 1).",
          };
        }
        answer = (v.na * v.xb) / (1 - v.xb);
        subTex = String.raw`n_B = \frac{${fmt(v.na)} \times ${fmt(v.xb)}}{1 - ${fmt(v.xb)}} = \mathbf{${fmt(answer)}}`;
        steps = [
          "Formula: Xᵦ = nᵦ / (nₐ + nᵦ)",
          "Rearrange: nᵦ = nₐ × Xᵦ / (1 − Xᵦ)",
          `Substitute: nᵦ = ${fmt(v.na)} × ${fmt(v.xb)} / (1 − ${fmt(v.xb)})`,
          `Answer: nᵦ = ${fmt(answer)}`,
        ];
      }
    }

    return {
      ok: true as const,
      value: answer,
      formatted: fmt(answer),
      subTex,
      steps,
    };
  }, [formIdx, unknown, required, fields]);

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Relative Lowering of Vapour Pressure
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Choose a formula form, select the unknown quantity to calculate, and view the
          step-by-step rearrangement.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        {/* Left Controls Sidebar */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Choose Formula
            </h2>

            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-neutral-100 p-1">
              {([0, 1] as FormIndex[]).map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleFormSwitch(idx)}
                  className={`cursor-pointer rounded-lg px-2.5 py-2 text-xs font-bold transition-colors ${
                    formIdx === idx
                      ? "bg-[#C0222E] text-white shadow-xs"
                      : "text-neutral-700 hover:bg-white/70"
                  }`}
                >
                  {CONFIGS[idx].label}
                </button>
              ))}
            </div>

            <div>
              <label
                htmlFor="rlvp-unknown"
                className="block text-xs font-semibold text-neutral-700 mb-1"
              >
                Which value do you want to calculate?
              </label>
              <select
                id="rlvp-unknown"
                value={unknown}
                onChange={(e) => handleUnknownChange(e.target.value as VarKey)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-900 focus:border-[#C0222E] focus:outline-none"
              >
                {cfg.options.map(([k, l]) => (
                  <option key={k} value={k}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-neutral-100 pt-3 space-y-3">
              {required.map(([k, l]) => (
                <div key={k}>
                  <label
                    htmlFor={`rlvp-in-${k}`}
                    className="block text-xs font-semibold text-neutral-700 mb-1"
                  >
                    {l}
                  </label>
                  <input
                    id={`rlvp-in-${k}`}
                    type="text"
                    inputMode="decimal"
                    value={fields[k] ?? ""}
                    placeholder={PLACEHOLDERS[k]}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!/^\d*\.?\d*$/.test(val)) return;
                      setFields((prev) => ({ ...prev, [k]: val }));
                    }}
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20"
                  />
                </div>
              ))}
            </div>

            <div className="border-t border-neutral-100 pt-3 flex items-center justify-between text-xs text-neutral-500">
              <span>Target: {cfg.vars[unknown]}</span>
              <button
                type="button"
                onClick={() => resetFieldsFor(formIdx, unknown)}
                className="inline-flex items-center gap-1 font-semibold text-neutral-700 hover:text-[#C0222E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        </section>

        {/* Right Formula Result & Steps */}
        <div className="min-w-0 space-y-5">
          <FormulaCard
            accent="#C0222E"
            badge={
              <LiveBadge
                value={calc.ok ? calc.formatted : "Check inputs"}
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
                Step-by-step calculation
              </h2>
              {calc.ok ? (
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">
                  {calc.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm text-neutral-500">
                  Enter valid values for {required.map((r) => r[1]).join(" and ")}.
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                {cfg.label}
              </h2>
              <p className="text-sm leading-6 text-neutral-700">{cfg.description}</p>
              <div className="mt-3 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-600">
                <span className="font-semibold text-neutral-800">Calculating:</span>{" "}
                {cfg.vars[unknown]}
              </div>
            </section>
          </div>

          <WhatToNotice
            items={[
              <>
                <M tex="P^\circ" /> = pure solvent vapour pressure; <M tex="P" /> = solution
                vapour pressure.
              </>,
              <>
                <M tex="X_B" /> = mole fraction of non-volatile solute; <M tex="n_A" /> = moles of
                solvent; <M tex="n_B" /> = moles of solute.
              </>,
              <>
                Adding a non-volatile solute reduces escaping tendency of solvent molecules, so{" "}
                <M tex="P \le P^\circ" /> always holds.
              </>,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
