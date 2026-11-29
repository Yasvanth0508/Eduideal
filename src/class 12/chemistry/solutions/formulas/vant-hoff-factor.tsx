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

type FormulaKey = "moles" | "colligative" | "molar";

interface VarDef {
  label: string;
  unit: string;
  placeholder: string;
  defaultVal: string;
}

interface FormulaConfig {
  selectLabel: string;
  formulaTex: string;
  vars: Record<string, VarDef>;
  unknowns: string[];
  solve: (u: string, v: Record<string, number>) => { ans: number; work: string[]; subTex: string };
}

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  return Number(n.toPrecision(6)).toString();
}

const CONFIGS: Record<FormulaKey, FormulaConfig> = {
  moles: {
    selectLabel: "Mole-based formula — i = moles after / moles before",
    formulaTex: String.raw`i = \frac{\text{Total moles after dissociation or association}}{\text{Total moles before dissociation or association}}`,
    vars: {
      i: { label: "Van’t Hoff factor, i", unit: "No unit", placeholder: "e.g. 2", defaultVal: "2" },
      after: { label: "Total moles after dissociation or association", unit: "mol", placeholder: "e.g. 2", defaultVal: "2" },
      before: { label: "Total moles before dissociation or association", unit: "mol", placeholder: "e.g. 1", defaultVal: "1" },
    },
    unknowns: ["i", "after", "before"],
    solve: (u, v) => {
      if (u === "i") {
        const ans = v.after / v.before;
        return {
          ans,
          work: ["i = Moles after ÷ Moles before", `= ${fmt(v.after)} ÷ ${fmt(v.before)}`, `Calculated i = ${fmt(ans)}`],
          subTex: String.raw`i = \frac{${fmt(v.after)}}{${fmt(v.before)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "after") {
        const ans = v.i * v.before;
        return {
          ans,
          work: ["Moles after = i × Moles before", `= ${fmt(v.i)} × ${fmt(v.before)}`, `Calculated Moles after = ${fmt(ans)} mol`],
          subTex: String.raw`\text{Moles after} = ${fmt(v.i)} \times ${fmt(v.before)} = \mathbf{${fmt(ans)}}\ \mathrm{mol}`,
        };
      }
      const ans = v.after / v.i;
      return {
        ans,
        work: ["Moles before = Moles after ÷ i", `= ${fmt(v.after)} ÷ ${fmt(v.i)}`, `Calculated Moles before = ${fmt(ans)} mol`],
        subTex: String.raw`\text{Moles before} = \frac{${fmt(v.after)}}{${fmt(v.i)}} = \mathbf{${fmt(ans)}}\ \mathrm{mol}`,
      };
    },
  },
  colligative: {
    selectLabel: "Colligative property — i = observed / calculated",
    formulaTex: String.raw`i = \frac{\text{Observed (actual) colligative property}}{\text{Calculated colligative property}}`,
    vars: {
      i: { label: "Van’t Hoff factor, i", unit: "No unit", placeholder: "e.g. 2", defaultVal: "2" },
      observed: { label: "Observed (actual) colligative property", unit: "Same unit for both", placeholder: "e.g. 1.04", defaultVal: "1.04" },
      calculated: { label: "Calculated colligative property", unit: "Same unit for both", placeholder: "e.g. 0.52", defaultVal: "0.52" },
    },
    unknowns: ["i", "observed", "calculated"],
    solve: (u, v) => {
      if (u === "i") {
        const ans = v.observed / v.calculated;
        return {
          ans,
          work: ["i = Observed property ÷ Calculated property", `= ${fmt(v.observed)} ÷ ${fmt(v.calculated)}`, `Calculated i = ${fmt(ans)}`],
          subTex: String.raw`i = \frac{${fmt(v.observed)}}{${fmt(v.calculated)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "observed") {
        const ans = v.i * v.calculated;
        return {
          ans,
          work: ["Observed property = i × Calculated property", `= ${fmt(v.i)} × ${fmt(v.calculated)}`, `Calculated Observed property = ${fmt(ans)}`],
          subTex: String.raw`\text{Observed} = ${fmt(v.i)} \times ${fmt(v.calculated)} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = v.observed / v.i;
      return {
        ans,
        work: ["Calculated property = Observed property ÷ i", `= ${fmt(v.observed)} ÷ ${fmt(v.i)}`, `Calculated property = ${fmt(ans)}`],
        subTex: String.raw`\text{Calculated} = \frac{${fmt(v.observed)}}{${fmt(v.i)}} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
  molar: {
    selectLabel: "Molar mass — i = normal molar mass / observed molar mass",
    formulaTex: String.raw`i = \frac{\text{Normal molar mass}}{\text{Observed molar mass}}`,
    vars: {
      i: { label: "Van’t Hoff factor, i", unit: "No unit", placeholder: "e.g. 2", defaultVal: "2" },
      normal: { label: "Normal molar mass", unit: "g mol⁻¹", placeholder: "e.g. 58.5", defaultVal: "58.5" },
      observed: { label: "Observed molar mass", unit: "g mol⁻¹", placeholder: "e.g. 29.25", defaultVal: "29.25" },
    },
    unknowns: ["i", "normal", "observed"],
    solve: (u, v) => {
      if (u === "i") {
        const ans = v.normal / v.observed;
        return {
          ans,
          work: ["i = Normal molar mass ÷ Observed molar mass", `= ${fmt(v.normal)} ÷ ${fmt(v.observed)}`, `Calculated i = ${fmt(ans)}`],
          subTex: String.raw`i = \frac{${fmt(v.normal)}}{${fmt(v.observed)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "normal") {
        const ans = v.i * v.observed;
        return {
          ans,
          work: ["Normal molar mass = i × Observed molar mass", `= ${fmt(v.i)} × ${fmt(v.observed)}`, `Calculated Normal molar mass = ${fmt(ans)} g mol⁻¹`],
          subTex: String.raw`\text{Normal molar mass} = ${fmt(v.i)} \times ${fmt(v.observed)} = \mathbf{${fmt(ans)}}\ \mathrm{g\,mol^{-1}}`,
        };
      }
      const ans = v.normal / v.i;
      return {
        ans,
        work: ["Observed molar mass = Normal molar mass ÷ i", `= ${fmt(v.normal)} ÷ ${fmt(v.i)}`, `Calculated Observed molar mass = ${fmt(ans)} g mol⁻¹`],
        subTex: String.raw`\text{Observed molar mass} = \frac{${fmt(v.normal)}}{${fmt(v.i)}} = \mathbf{${fmt(ans)}}\ \mathrm{g\,mol^{-1}}`,
      };
    },
  },
};

export default function VantHoffFactorPage() {
  const [formulaKey, setFormulaKey] = useState<FormulaKey>("moles");
  const [unknown, setUnknown] = useState<string>("i");
  const [inputs, setInputs] = useState<Record<string, string>>({
    after: "2",
    before: "1",
  });

  const cfg = CONFIGS[formulaKey];
  const requiredKeys = useMemo(
    () => cfg.unknowns.filter((k) => k !== unknown),
    [cfg, unknown]
  );

  const resetInputsFor = (fKey: FormulaKey, uKey: string) => {
    const c = CONFIGS[fKey];
    const next: Record<string, string> = {};
    for (const k of c.unknowns) {
      if (k !== uKey) next[k] = c.vars[k].defaultVal;
    }
    setInputs(next);
  };

  const handleFormulaChange = (nextKey: FormulaKey) => {
    setFormulaKey(nextKey);
    const firstUnknown = CONFIGS[nextKey].unknowns[0];
    setUnknown(firstUnknown);
    resetInputsFor(nextKey, firstUnknown);
  };

  const handleUnknownChange = (nextUnknown: string) => {
    setUnknown(nextUnknown);
    resetInputsFor(formulaKey, nextUnknown);
  };

  const calc = useMemo(() => {
    const missing: string[] = [];
    const v: Record<string, number> = {};

    for (const k of requiredKeys) {
      const raw = (inputs[k] ?? "").trim();
      const n = Number(raw);
      if (raw === "" || !Number.isFinite(n) || n < 0) {
        missing.push(cfg.vars[k].label);
      } else {
        v[k] = n;
      }
    }

    if (missing.length > 0) {
      return {
        ok: false as const,
        error: `Please enter valid non-negative values for: ${missing.join(", ")}`,
      };
    }

    if (Object.values(v).some((n) => n === 0)) {
      return {
        ok: false as const,
        error: "Known values must be greater than zero to avoid division by zero.",
      };
    }

    const { ans, work, subTex } = cfg.solve(unknown, v);
    if (!Number.isFinite(ans) || ans < 0) {
      return { ok: false as const, error: "The calculation is not valid. Check your values." };
    }

    return {
      ok: true as const,
      ans,
      formatted: fmt(ans),
      unit: cfg.vars[unknown].unit === "No unit" || cfg.vars[unknown].unit === "Same unit for both" ? "" : cfg.vars[unknown].unit,
      work,
      subTex,
    };
  }, [cfg, unknown, requiredKeys, inputs]);

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Van’t Hoff Factor (i)
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Choose a formula, select the unknown, enter the known values and calculate.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        {/* Left Controls Sidebar */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="vh-formula"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                1. Select Formula
              </label>
              <select
                id="vh-formula"
                value={formulaKey}
                onChange={(e) => handleFormulaChange(e.target.value as FormulaKey)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 focus:border-[#C0222E] focus:outline-none"
              >
                {(Object.keys(CONFIGS) as FormulaKey[]).map((k) => (
                  <option key={k} value={k}>
                    {CONFIGS[k].selectLabel}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="vh-unknown"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                2. What do you want to calculate?
              </label>
              <select
                id="vh-unknown"
                value={unknown}
                onChange={(e) => handleUnknownChange(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-900 focus:border-[#C0222E] focus:outline-none"
              >
                {cfg.unknowns.map((k) => (
                  <option key={k} value={k}>
                    {cfg.vars[k].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-neutral-100 pt-3 space-y-3">
              {requiredKeys.map((k) => (
                <div key={k}>
                  <label
                    htmlFor={`vh-${k}`}
                    className="block text-xs font-semibold text-neutral-700 mb-1"
                  >
                    {cfg.vars[k].label}
                  </label>
                  <input
                    id={`vh-${k}`}
                    type="text"
                    inputMode="decimal"
                    value={inputs[k] ?? ""}
                    placeholder={cfg.vars[k].placeholder}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!/^\d*\.?\d*$/.test(val)) return;
                      setInputs((prev) => ({ ...prev, [k]: val }));
                    }}
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20"
                  />
                  <span className="mt-0.5 block text-[11px] text-neutral-400">
                    {cfg.vars[k].unit}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-neutral-100 pt-3 flex items-center justify-between text-xs text-neutral-500">
              <span>Target: {cfg.vars[unknown].unit}</span>
              <button
                type="button"
                onClick={() => resetInputsFor(formulaKey, unknown)}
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
                unit={calc.ok ? calc.unit : ""}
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
                  {calc.work.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm text-neutral-500">
                  Enter valid positive values for the known quantities to see the step-by-step
                  calculation.
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                Meaning of symbols
              </h2>
              <p className="text-xs leading-6 text-neutral-600">
                <M tex="i" /> = van&apos;t Hoff factor · Moles after = total moles of solute
                particles after dissociation or association · Moles before = total moles before
                dissociation or association · Observed colligative property = actual measured value
                · Calculated colligative property = value assuming no association or dissociation ·
                Normal vs Observed molar mass.
              </p>
            </section>
          </div>

          <WhatToNotice
            items={[
              <>
                Dissociation increases the number of solute particles, so generally <M tex="i > 1" />.
              </>,
              <>
                Association decreases the number of particles, so generally <M tex="i < 1" />.
              </>,
              <>
                If there is no association or dissociation (non-electrolyte), <M tex="i = 1" />.
              </>,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
