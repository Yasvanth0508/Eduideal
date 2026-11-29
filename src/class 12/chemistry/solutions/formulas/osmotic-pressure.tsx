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

type FormulaId = "basic" | "moles" | "mass" | "electrolyte";
type VarKey = "pi" | "C" | "T" | "R" | "n" | "V" | "M" | "w" | "i";

const VARS: Record<VarKey, { label: string; unit: string; placeholder: string; defaultVal: string }> = {
  pi: { label: "Osmotic pressure (π)", unit: "atm", placeholder: "e.g. 2.46", defaultVal: "2.463" },
  C: { label: "Molar concentration (C)", unit: "mol L⁻¹", placeholder: "e.g. 0.1", defaultVal: "0.1" },
  T: { label: "Temperature (T)", unit: "K", placeholder: "e.g. 300", defaultVal: "300" },
  R: { label: "Gas constant (R)", unit: "L atm mol⁻¹ K⁻¹", placeholder: "0.0821", defaultVal: "0.0821" },
  n: { label: "Moles of solute (n)", unit: "mol", placeholder: "e.g. 0.2", defaultVal: "0.2" },
  V: { label: "Volume of solution (V)", unit: "L", placeholder: "e.g. 2", defaultVal: "2" },
  M: { label: "Molar mass (M)", unit: "g mol⁻¹", placeholder: "e.g. 180", defaultVal: "180" },
  w: { label: "Mass of solute (w)", unit: "g", placeholder: "e.g. 18", defaultVal: "18" },
  i: { label: "Van’t Hoff factor (i)", unit: "dimensionless", placeholder: "e.g. 2", defaultVal: "2" },
};

interface FormulaConfig {
  label: string;
  equationText: string;
  equationTex: string;
  description: string;
  keys: VarKey[];
  unknowns: VarKey[];
  denominators: Partial<Record<VarKey, VarKey[]>>;
  solve: (u: VarKey, v: Record<VarKey, number>) => { a: number; subTex: string; steps: string[] };
}

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs < 1e-4 || abs >= 1e7) return n.toExponential(4);
  return Number(n.toPrecision(7)).toString();
}

const CONFIGS: Record<FormulaId, FormulaConfig> = {
  basic: {
    label: "Basic formula — π = C × R × T",
    equationText: "π = C × R × T",
    equationTex: String.raw`\pi = C \times R \times T`,
    description:
      "Osmotic pressure is the product of molar concentration, gas constant and absolute temperature.",
    keys: ["pi", "C", "R", "T"],
    unknowns: ["pi", "C", "T", "R"],
    denominators: { C: ["R", "T"], T: ["C", "R"], R: ["C", "T"] },
    solve: (u, v) => {
      if (u === "pi") {
        const a = v.C * v.R * v.T;
        return {
          a,
          subTex: String.raw`\pi = ${fmt(v.C)} \times ${fmt(v.R)} \times ${fmt(v.T)} = \mathbf{${fmt(a)}}\ \mathrm{atm}`,
          steps: [`π = C × R × T`, `π = ${fmt(v.C)} × ${fmt(v.R)} × ${fmt(v.T)}`, `π = ${fmt(a)} atm`],
        };
      }
      if (u === "C") {
        const a = v.pi / (v.R * v.T);
        return {
          a,
          subTex: String.raw`C = \frac{${fmt(v.pi)}}{${fmt(v.R)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}\ \mathrm{mol\,L^{-1}}`,
          steps: [`C = π / (R × T)`, `C = ${fmt(v.pi)} / (${fmt(v.R)} × ${fmt(v.T)})`, `C = ${fmt(a)} mol L⁻¹`],
        };
      }
      if (u === "T") {
        const a = v.pi / (v.C * v.R);
        return {
          a,
          subTex: String.raw`T = \frac{${fmt(v.pi)}}{${fmt(v.C)} \times ${fmt(v.R)}} = \mathbf{${fmt(a)}}\ \mathrm{K}`,
          steps: [`T = π / (C × R)`, `T = ${fmt(v.pi)} / (${fmt(v.C)} × ${fmt(v.R)})`, `T = ${fmt(a)} K`],
        };
      }
      const a = v.pi / (v.C * v.T);
      return {
        a,
        subTex: String.raw`R = \frac{${fmt(v.pi)}}{${fmt(v.C)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}`,
        steps: [`R = π / (C × T)`, `R = ${fmt(v.pi)} / (${fmt(v.C)} × ${fmt(v.T)})`, `R = ${fmt(a)} L atm mol⁻¹ K⁻¹`],
      };
    },
  },
  moles: {
    label: "Moles and volume — π = n × R × T / V",
    equationText: "π = (n × R × T) / V",
    equationTex: String.raw`\pi = \frac{n \times R \times T}{V}`,
    description: "Use the number of moles and solution volume to calculate osmotic pressure.",
    keys: ["pi", "n", "R", "T", "V"],
    unknowns: ["pi", "n", "T", "V", "R"],
    denominators: { n: ["R", "T"], T: ["n", "R"], V: ["pi"], R: ["n", "T"] },
    solve: (u, v) => {
      if (u === "pi") {
        const a = (v.n * v.R * v.T) / v.V;
        return {
          a,
          subTex: String.raw`\pi = \frac{${fmt(v.n)} \times ${fmt(v.R)} \times ${fmt(v.T)}}{${fmt(v.V)}} = \mathbf{${fmt(a)}}\ \mathrm{atm}`,
          steps: [`π = (n × R × T) / V`, `π = (${fmt(v.n)} × ${fmt(v.R)} × ${fmt(v.T)}) / ${fmt(v.V)}`, `π = ${fmt(a)} atm`],
        };
      }
      if (u === "n") {
        const a = (v.pi * v.V) / (v.R * v.T);
        return {
          a,
          subTex: String.raw`n = \frac{${fmt(v.pi)} \times ${fmt(v.V)}}{${fmt(v.R)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}\ \mathrm{mol}`,
          steps: [`n = (π × V) / (R × T)`, `n = (${fmt(v.pi)} × ${fmt(v.V)}) / (${fmt(v.R)} × ${fmt(v.T)})`, `n = ${fmt(a)} mol`],
        };
      }
      if (u === "T") {
        const a = (v.pi * v.V) / (v.n * v.R);
        return {
          a,
          subTex: String.raw`T = \frac{${fmt(v.pi)} \times ${fmt(v.V)}}{${fmt(v.n)} \times ${fmt(v.R)}} = \mathbf{${fmt(a)}}\ \mathrm{K}`,
          steps: [`T = (π × V) / (n × R)`, `T = (${fmt(v.pi)} × ${fmt(v.V)}) / (${fmt(v.n)} × ${fmt(v.R)})`, `T = ${fmt(a)} K`],
        };
      }
      if (u === "V") {
        const a = (v.n * v.R * v.T) / v.pi;
        return {
          a,
          subTex: String.raw`V = \frac{${fmt(v.n)} \times ${fmt(v.R)} \times ${fmt(v.T)}}{${fmt(v.pi)}} = \mathbf{${fmt(a)}}\ \mathrm{L}`,
          steps: [`V = (n × R × T) / π`, `V = (${fmt(v.n)} × ${fmt(v.R)} × ${fmt(v.T)}) / ${fmt(v.pi)}`, `V = ${fmt(a)} L`],
        };
      }
      const a = (v.pi * v.V) / (v.n * v.T);
      return {
        a,
        subTex: String.raw`R = \frac{${fmt(v.pi)} \times ${fmt(v.V)}}{${fmt(v.n)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}`,
        steps: [`R = (π × V) / (n × T)`, `R = (${fmt(v.pi)} × ${fmt(v.V)}) / (${fmt(v.n)} × ${fmt(v.T)})`, `R = ${fmt(a)} L atm mol⁻¹ K⁻¹`],
      };
    },
  },
  mass: {
    label: "Molar mass — M = w × R × T / (π × V)",
    equationText: "M = (w × R × T) / (π × V)",
    equationTex: String.raw`M = \frac{w \times R \times T}{\pi \times V}`,
    description:
      "Calculate molar mass using solute mass, gas constant, temperature, osmotic pressure and solution volume.",
    keys: ["M", "w", "R", "T", "pi", "V"],
    unknowns: ["M", "w", "T", "pi", "V", "R"],
    denominators: {
      M: ["pi", "V"],
      w: ["R", "T"],
      T: ["w", "R"],
      pi: ["M", "V"],
      V: ["M", "pi"],
      R: ["w", "T"],
    },
    solve: (u, v) => {
      if (u === "M") {
        const a = (v.w * v.R * v.T) / (v.pi * v.V);
        return {
          a,
          subTex: String.raw`M = \frac{${fmt(v.w)} \times ${fmt(v.R)} \times ${fmt(v.T)}}{${fmt(v.pi)} \times ${fmt(v.V)}} = \mathbf{${fmt(a)}}\ \mathrm{g\,mol^{-1}}`,
          steps: [`M = (w × R × T) / (π × V)`, `M = (${fmt(v.w)} × ${fmt(v.R)} × ${fmt(v.T)}) / (${fmt(v.pi)} × ${fmt(v.V)})`, `M = ${fmt(a)} g mol⁻¹`],
        };
      }
      if (u === "w") {
        const a = (v.M * v.pi * v.V) / (v.R * v.T);
        return {
          a,
          subTex: String.raw`w = \frac{${fmt(v.M)} \times ${fmt(v.pi)} \times ${fmt(v.V)}}{${fmt(v.R)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}\ \mathrm{g}`,
          steps: [`w = (M × π × V) / (R × T)`, `w = (${fmt(v.M)} × ${fmt(v.pi)} × ${fmt(v.V)}) / (${fmt(v.R)} × ${fmt(v.T)})`, `w = ${fmt(a)} g`],
        };
      }
      if (u === "T") {
        const a = (v.M * v.pi * v.V) / (v.w * v.R);
        return {
          a,
          subTex: String.raw`T = \frac{${fmt(v.M)} \times ${fmt(v.pi)} \times ${fmt(v.V)}}{${fmt(v.w)} \times ${fmt(v.R)}} = \mathbf{${fmt(a)}}\ \mathrm{K}`,
          steps: [`T = (M × π × V) / (w × R)`, `T = (${fmt(v.M)} × ${fmt(v.pi)} × ${fmt(v.V)}) / (${fmt(v.w)} × ${fmt(v.R)})`, `T = ${fmt(a)} K`],
        };
      }
      if (u === "pi") {
        const a = (v.w * v.R * v.T) / (v.M * v.V);
        return {
          a,
          subTex: String.raw`\pi = \frac{${fmt(v.w)} \times ${fmt(v.R)} \times ${fmt(v.T)}}{${fmt(v.M)} \times ${fmt(v.V)}} = \mathbf{${fmt(a)}}\ \mathrm{atm}`,
          steps: [`π = (w × R × T) / (M × V)`, `π = (${fmt(v.w)} × ${fmt(v.R)} × ${fmt(v.T)}) / (${fmt(v.M)} × ${fmt(v.V)})`, `π = ${fmt(a)} atm`],
        };
      }
      if (u === "V") {
        const a = (v.w * v.R * v.T) / (v.M * v.pi);
        return {
          a,
          subTex: String.raw`V = \frac{${fmt(v.w)} \times ${fmt(v.R)} \times ${fmt(v.T)}}{${fmt(v.M)} \times ${fmt(v.pi)}} = \mathbf{${fmt(a)}}\ \mathrm{L}`,
          steps: [`V = (w × R × T) / (M × π)`, `V = (${fmt(v.w)} × ${fmt(v.R)} × ${fmt(v.T)}) / (${fmt(v.M)} × ${fmt(v.pi)})`, `V = ${fmt(a)} L`],
        };
      }
      const a = (v.M * v.pi * v.V) / (v.w * v.T);
      return {
        a,
        subTex: String.raw`R = \frac{${fmt(v.M)} \times ${fmt(v.pi)} \times ${fmt(v.V)}}{${fmt(v.w)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}`,
        steps: [`R = (M × π × V) / (w × T)`, `R = (${fmt(v.M)} × ${fmt(v.pi)} × ${fmt(v.V)}) / (${fmt(v.w)} × ${fmt(v.T)})`, `R = ${fmt(a)} L atm mol⁻¹ K⁻¹`],
      };
    },
  },
  electrolyte: {
    label: "Electrolyte solution — π = i × C × R × T",
    equationText: "π = i × C × R × T",
    equationTex: String.raw`\pi = i \times C \times R \times T`,
    description:
      "For electrolyte solutions, include the van’t Hoff factor (i) to account for the number of particles in solution.",
    keys: ["pi", "i", "C", "R", "T"],
    unknowns: ["pi", "i", "C", "T", "R"],
    denominators: { i: ["C", "R", "T"], C: ["i", "R", "T"], T: ["i", "C", "R"], R: ["i", "C", "T"] },
    solve: (u, v) => {
      if (u === "pi") {
        const a = v.i * v.C * v.R * v.T;
        return {
          a,
          subTex: String.raw`\pi = ${fmt(v.i)} \times ${fmt(v.C)} \times ${fmt(v.R)} \times ${fmt(v.T)} = \mathbf{${fmt(a)}}\ \mathrm{atm}`,
          steps: [`π = i × C × R × T`, `π = ${fmt(v.i)} × ${fmt(v.C)} × ${fmt(v.R)} × ${fmt(v.T)}`, `π = ${fmt(a)} atm`],
        };
      }
      if (u === "i") {
        const a = v.pi / (v.C * v.R * v.T);
        return {
          a,
          subTex: String.raw`i = \frac{${fmt(v.pi)}}{${fmt(v.C)} \times ${fmt(v.R)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}`,
          steps: [`i = π / (C × R × T)`, `i = ${fmt(v.pi)} / (${fmt(v.C)} × ${fmt(v.R)} × ${fmt(v.T)})`, `i = ${fmt(a)}`],
        };
      }
      if (u === "C") {
        const a = v.pi / (v.i * v.R * v.T);
        return {
          a,
          subTex: String.raw`C = \frac{${fmt(v.pi)}}{${fmt(v.i)} \times ${fmt(v.R)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}\ \mathrm{mol\,L^{-1}}`,
          steps: [`C = π / (i × R × T)`, `C = ${fmt(v.pi)} / (${fmt(v.i)} × ${fmt(v.R)} × ${fmt(v.T)})`, `C = ${fmt(a)} mol L⁻¹`],
        };
      }
      if (u === "T") {
        const a = v.pi / (v.i * v.C * v.R);
        return {
          a,
          subTex: String.raw`T = \frac{${fmt(v.pi)}}{${fmt(v.i)} \times ${fmt(v.C)} \times ${fmt(v.R)}} = \mathbf{${fmt(a)}}\ \mathrm{K}`,
          steps: [`T = π / (i × C × R)`, `T = ${fmt(v.pi)} / (${fmt(v.i)} × ${fmt(v.C)} × ${fmt(v.R)})`, `T = ${fmt(a)} K`],
        };
      }
      const a = v.pi / (v.i * v.C * v.T);
      return {
        a,
        subTex: String.raw`R = \frac{${fmt(v.pi)}}{${fmt(v.i)} \times ${fmt(v.C)} \times ${fmt(v.T)}} = \mathbf{${fmt(a)}}`,
        steps: [`R = π / (i × C × T)`, `R = ${fmt(v.pi)} / (${fmt(v.i)} × ${fmt(v.C)} × ${fmt(v.T)})`, `R = ${fmt(a)} L atm mol⁻¹ K⁻¹`],
      };
    },
  },
};

export default function OsmoticPressurePage() {
  const [formulaId, setFormulaId] = useState<FormulaId>("basic");
  const [unknown, setUnknown] = useState<VarKey>("pi");
  const [fields, setFields] = useState<Record<string, string>>({
    C: "0.1",
    R: "0.0821",
    T: "300",
  });

  const cfg = CONFIGS[formulaId];
  const required = useMemo(
    () => cfg.keys.filter((k) => k !== unknown),
    [cfg, unknown]
  );

  const resetInputsFor = (fId: FormulaId, uKey: VarKey) => {
    const req = CONFIGS[fId].keys.filter((k) => k !== uKey);
    const next: Record<string, string> = {};
    for (const k of req) {
      next[k] = VARS[k].defaultVal;
    }
    setFields(next);
  };

  const handleFormulaChange = (nextId: FormulaId) => {
    setFormulaId(nextId);
    const firstUnknown = CONFIGS[nextId].unknowns[0];
    setUnknown(firstUnknown);
    resetInputsFor(nextId, firstUnknown);
  };

  const handleUnknownChange = (nextU: VarKey) => {
    setUnknown(nextU);
    resetInputsFor(formulaId, nextU);
  };

  const calc = useMemo(() => {
    for (const k of required) {
      if ((fields[k] ?? "").trim() === "") {
        return { ok: false as const, error: "Please enter all required values." };
      }
    }

    const v = {} as Record<VarKey, number>;
    for (const k of required) {
      const num = Number(fields[k]);
      if (!Number.isFinite(num) || num < 0) {
        return { ok: false as const, error: "Please enter valid non-negative values." };
      }
      v[k] = num;
    }

    const zeroDen = (cfg.denominators[unknown] || []).filter((k) => v[k] === 0);
    if (zeroDen.length > 0) {
      return {
        ok: false as const,
        error: `A denominator value cannot be zero. Check: ${zeroDen
          .map((k) => VARS[k].label)
          .join(", ")}.`,
      };
    }

    if (v.T !== undefined && v.T <= 0) {
      return { ok: false as const, error: "Temperature must be greater than zero Kelvin." };
    }
    if (v.V !== undefined && v.V <= 0) {
      return { ok: false as const, error: "Volume must be greater than zero." };
    }

    const out = cfg.solve(unknown, v);
    if (!Number.isFinite(out.a) || out.a < 0) {
      return {
        ok: false as const,
        error: "These values do not produce a valid result. Please check your inputs.",
      };
    }

    return {
      ok: true as const,
      value: out.a,
      formatted: fmt(out.a),
      unit: VARS[unknown].unit,
      subTex: out.subTex,
      steps: out.steps,
    };
  }, [cfg, unknown, required, fields]);

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Osmotic Pressure
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Choose a formula, select the quantity you want to find, and calculate the answer with
          step-by-step working.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        {/* Left Controls Sidebar */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="op-formula"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                1. Select Formula
              </label>
              <select
                id="op-formula"
                value={formulaId}
                onChange={(e) => handleFormulaChange(e.target.value as FormulaId)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 focus:border-[#C0222E] focus:outline-none"
              >
                {(Object.keys(CONFIGS) as FormulaId[]).map((id) => (
                  <option key={id} value={id}>
                    {CONFIGS[id].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="op-unknown"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                2. Value to Calculate
              </label>
              <select
                id="op-unknown"
                value={unknown}
                onChange={(e) => handleUnknownChange(e.target.value as VarKey)}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-900 focus:border-[#C0222E] focus:outline-none"
              >
                {cfg.unknowns.map((k) => (
                  <option key={k} value={k}>
                    {VARS[k].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-neutral-100 pt-3 space-y-3">
              {required.map((k) => (
                <div key={k}>
                  <label
                    htmlFor={`op-in-${k}`}
                    className="block text-xs font-semibold text-neutral-700 mb-1"
                  >
                    {VARS[k].label} ({VARS[k].unit})
                  </label>
                  <input
                    id={`op-in-${k}`}
                    type="text"
                    inputMode="decimal"
                    value={fields[k] ?? ""}
                    placeholder={VARS[k].placeholder}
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
              <span>R = 0.0821 L atm mol⁻¹ K⁻¹</span>
              <button
                type="button"
                onClick={() => resetInputsFor(formulaId, unknown)}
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
            <Block tex={cfg.equationTex} />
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
                  Enter the required values on the left to see the step-by-step solution.
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
                Formula Note
              </h2>
              <p className="text-sm leading-6 text-neutral-700">{cfg.description}</p>
              <div className="mt-3 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-600">
                <span className="font-semibold text-neutral-800">Calculating:</span>{" "}
                {VARS[unknown].label} ({VARS[unknown].unit})
              </div>
            </section>
          </div>

          <WhatToNotice
            items={[
              <>
                <M tex="R = 0.0821\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}" /> when pressure is in{" "}
                <M tex="\mathrm{atm}" /> and volume is in litres (<M tex="\mathrm{L}" />).
              </>,
              <>
                Temperature must be in Kelvin: <M tex="T(\mathrm{K}) = T(^\circ\mathrm{C}) + 273.15" />.
              </>,
              <>
                For electrolytes that dissociate or associate in solution, include the van&apos;t
                Hoff factor <M tex="i" /> (<M tex="\pi = iCRT" />).
              </>,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
