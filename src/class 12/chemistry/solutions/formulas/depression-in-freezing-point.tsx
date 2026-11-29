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

type FormulaKey = "simple" | "mass" | "electrolyte" | "final";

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
  simple: {
    selectLabel: "Basic formula — ΔTf = Kf × m",
    formulaTex: String.raw`\Delta T_f = K_f \times m`,
    vars: {
      dt: { label: "Depression in freezing point, ΔTf", unit: "°C or K", placeholder: "e.g. 1.86", defaultVal: "1.86" },
      kf: { label: "Molal depression constant, Kf", unit: "K kg mol⁻¹", placeholder: "e.g. 1.86", defaultVal: "1.86" },
      m: { label: "Molality, m", unit: "mol kg⁻¹", placeholder: "e.g. 1", defaultVal: "1" },
    },
    unknowns: ["dt", "kf", "m"],
    solve: (u, v) => {
      if (u === "dt") {
        const ans = v.kf * v.m;
        return {
          ans,
          work: ["ΔTf = Kf × m", `= ${fmt(v.kf)} × ${fmt(v.m)}`, `Calculated ΔTf = ${fmt(ans)} °C or K`],
          subTex: String.raw`\Delta T_f = ${fmt(v.kf)} \times ${fmt(v.m)} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "kf") {
        const ans = v.dt / v.m;
        return {
          ans,
          work: ["Kf = ΔTf ÷ m", `= ${fmt(v.dt)} ÷ ${fmt(v.m)}`, `Calculated Kf = ${fmt(ans)} K kg mol⁻¹`],
          subTex: String.raw`K_f = \frac{${fmt(v.dt)}}{${fmt(v.m)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = v.dt / v.kf;
      return {
        ans,
        work: ["m = ΔTf ÷ Kf", `= ${fmt(v.dt)} ÷ ${fmt(v.kf)}`, `Calculated m = ${fmt(ans)} mol kg⁻¹`],
        subTex: String.raw`m = \frac{${fmt(v.dt)}}{${fmt(v.kf)}} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
  mass: {
    selectLabel: "Mass-based formula — ΔTf = Kf × (w₂ × 1000) / (M₂ × w₁)",
    formulaTex: String.raw`\Delta T_f = K_f \times \frac{w_2 \times 1000}{M_2 \times w_1}`,
    vars: {
      dt: { label: "Depression in freezing point, ΔTf", unit: "°C or K", placeholder: "e.g. 1.86", defaultVal: "1.86" },
      kf: { label: "Molal depression constant, Kf", unit: "K kg mol⁻¹", placeholder: "e.g. 1.86", defaultVal: "1.86" },
      w2: { label: "Mass of solute, w₂", unit: "g", placeholder: "e.g. 18", defaultVal: "18" },
      M2: { label: "Molar mass of solute, M₂", unit: "g mol⁻¹", placeholder: "e.g. 180", defaultVal: "180" },
      w1: { label: "Mass of solvent, w₁", unit: "g", placeholder: "e.g. 100", defaultVal: "100" },
    },
    unknowns: ["dt", "kf", "w2", "M2", "w1"],
    solve: (u, v) => {
      const factor = (v.w2 * 1000) / (v.M2 * v.w1);
      if (u === "dt") {
        const ans = v.kf * factor;
        return {
          ans,
          work: [
            "ΔTf = Kf × (w₂ × 1000) / (M₂ × w₁)",
            `= ${fmt(v.kf)} × (${fmt(v.w2)} × 1000) / (${fmt(v.M2)} × ${fmt(v.w1)})`,
            `Calculated ΔTf = ${fmt(ans)} °C or K`,
          ],
          subTex: String.raw`\Delta T_f = ${fmt(v.kf)} \times \frac{${fmt(v.w2)} \times 1000}{${fmt(v.M2)} \times ${fmt(v.w1)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "kf") {
        const ans = v.dt / factor;
        return {
          ans,
          work: [
            "Kf = ΔTf ÷ [(w₂ × 1000)/(M₂ × w₁)]",
            `= ${fmt(v.dt)} ÷ ${fmt(factor)}`,
            `Calculated Kf = ${fmt(ans)} K kg mol⁻¹`,
          ],
          subTex: String.raw`K_f = \frac{${fmt(v.dt)}}{${fmt(factor)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "w2") {
        const ans = (v.dt * v.M2 * v.w1) / (v.kf * 1000);
        return {
          ans,
          work: [
            "w₂ = (ΔTf × M₂ × w₁) / (Kf × 1000)",
            `= (${fmt(v.dt)} × ${fmt(v.M2)} × ${fmt(v.w1)}) / (${fmt(v.kf)} × 1000)`,
            `Calculated w₂ = ${fmt(ans)} g`,
          ],
          subTex: String.raw`w_2 = \frac{${fmt(v.dt)} \times ${fmt(v.M2)} \times ${fmt(v.w1)}}{${fmt(v.kf)} \times 1000} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "M2") {
        const ans = (v.kf * v.w2 * 1000) / (v.dt * v.w1);
        return {
          ans,
          work: [
            "M₂ = (Kf × w₂ × 1000) / (ΔTf × w₁)",
            `= (${fmt(v.kf)} × ${fmt(v.w2)} × 1000) / (${fmt(v.dt)} × ${fmt(v.w1)})`,
            `Calculated M₂ = ${fmt(ans)} g mol⁻¹`,
          ],
          subTex: String.raw`M_2 = \frac{${fmt(v.kf)} \times ${fmt(v.w2)} \times 1000}{${fmt(v.dt)} \times ${fmt(v.w1)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = (v.kf * v.w2 * 1000) / (v.dt * v.M2);
      return {
        ans,
        work: [
          "w₁ = (Kf × w₂ × 1000) / (ΔTf × M₂)",
          `= (${fmt(v.kf)} × ${fmt(v.w2)} × 1000) / (${fmt(v.dt)} × ${fmt(v.M2)})`,
          `Calculated w₁ = ${fmt(ans)} g`,
        ],
        subTex: String.raw`w_1 = \frac{${fmt(v.kf)} \times ${fmt(v.w2)} \times 1000}{${fmt(v.dt)} \times ${fmt(v.M2)}} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
  electrolyte: {
    selectLabel: "Electrolyte formula — ΔTf = i × Kf × m",
    formulaTex: String.raw`\Delta T_f = i \times K_f \times m`,
    vars: {
      dt: { label: "Depression in freezing point, ΔTf", unit: "°C or K", placeholder: "e.g. 3.72", defaultVal: "3.72" },
      i: { label: "van’t Hoff factor, i", unit: "No unit", placeholder: "e.g. 2", defaultVal: "2" },
      kf: { label: "Molal depression constant, Kf", unit: "K kg mol⁻¹", placeholder: "e.g. 1.86", defaultVal: "1.86" },
      m: { label: "Molality, m", unit: "mol kg⁻¹", placeholder: "e.g. 1", defaultVal: "1" },
    },
    unknowns: ["dt", "i", "kf", "m"],
    solve: (u, v) => {
      if (u === "dt") {
        const ans = v.i * v.kf * v.m;
        return {
          ans,
          work: ["ΔTf = i × Kf × m", `= ${fmt(v.i)} × ${fmt(v.kf)} × ${fmt(v.m)}`, `Calculated ΔTf = ${fmt(ans)} °C or K`],
          subTex: String.raw`\Delta T_f = ${fmt(v.i)} \times ${fmt(v.kf)} \times ${fmt(v.m)} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "i") {
        const ans = v.dt / (v.kf * v.m);
        return {
          ans,
          work: ["i = ΔTf ÷ (Kf × m)", `= ${fmt(v.dt)} ÷ (${fmt(v.kf)} × ${fmt(v.m)})`, `Calculated i = ${fmt(ans)}`],
          subTex: String.raw`i = \frac{${fmt(v.dt)}}{${fmt(v.kf)} \times ${fmt(v.m)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "kf") {
        const ans = v.dt / (v.i * v.m);
        return {
          ans,
          work: ["Kf = ΔTf ÷ (i × m)", `= ${fmt(v.dt)} ÷ (${fmt(v.i)} × ${fmt(v.m)})`, `Calculated Kf = ${fmt(ans)} K kg mol⁻¹`],
          subTex: String.raw`K_f = \frac{${fmt(v.dt)}}{${fmt(v.i)} \times ${fmt(v.m)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = v.dt / (v.i * v.kf);
      return {
        ans,
        work: ["m = ΔTf ÷ (i × Kf)", `= ${fmt(v.dt)} ÷ (${fmt(v.i)} × ${fmt(v.kf)})`, `Calculated m = ${fmt(ans)} mol kg⁻¹`],
        subTex: String.raw`m = \frac{${fmt(v.dt)}}{${fmt(v.i)} \times ${fmt(v.kf)}} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
  final: {
    selectLabel: "Freezing point of solution — Tf = Tf° − ΔTf",
    formulaTex: String.raw`T_f = T_f^\circ - \Delta T_f`,
    vars: {
      tf: { label: "Freezing point of solution, Tf", unit: "°C", placeholder: "e.g. -1.86", defaultVal: "-1.86" },
      pure: { label: "Freezing point of pure solvent, Tf°", unit: "°C", placeholder: "e.g. 0", defaultVal: "0" },
      dt: { label: "Depression in freezing point, ΔTf", unit: "°C or K", placeholder: "e.g. 1.86", defaultVal: "1.86" },
    },
    unknowns: ["tf", "pure", "dt"],
    solve: (u, v) => {
      if (u === "tf") {
        const ans = v.pure - v.dt;
        return {
          ans,
          work: ["Tf = Tf° − ΔTf", `= ${fmt(v.pure)} − ${fmt(v.dt)}`, `Calculated Tf = ${fmt(ans)} °C`],
          subTex: String.raw`T_f = ${fmt(v.pure)} - ${fmt(v.dt)} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "pure") {
        const ans = v.tf + v.dt;
        return {
          ans,
          work: ["Tf° = Tf + ΔTf", `= ${fmt(v.tf)} + ${fmt(v.dt)}`, `Calculated Tf° = ${fmt(ans)} °C`],
          subTex: String.raw`T_f^\circ = ${fmt(v.tf)} + ${fmt(v.dt)} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = v.pure - v.tf;
      return {
        ans,
        work: ["ΔTf = Tf° − Tf", `= ${fmt(v.pure)} − ${fmt(v.tf)}`, `Calculated ΔTf = ${fmt(ans)} °C or K`],
        subTex: String.raw`\Delta T_f = ${fmt(v.pure)} - ${fmt(v.tf)} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
};

export default function DepressionInFreezingPointPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [formulaKey, setFormulaKey] = useState<FormulaKey>("simple");
  const [unknown, setUnknown] = useState<string>("dt");
  const [inputs, setInputs] = useState<Record<string, string>>({
    kf: "1.86",
    m: "1",
  });

  // Graph tab state
  const [gPureTf, setGPureTf] = useState<number>(0);
  const [gDeltaTf, setGDeltaTf] = useState<number>(8);
  const [gScale, setGScale] = useState<number>(1.0);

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
      if (raw === "" || !Number.isFinite(n)) {
        missing.push(cfg.vars[k].label);
      } else {
        v[k] = n;
      }
    }

    if (missing.length > 0) {
      return { ok: false as const, error: `Please enter: ${missing.join(", ")}` };
    }

    if (formulaKey !== "final" && Object.values(v).some((n) => n === 0)) {
      return {
        ok: false as const,
        error: "Please enter non-zero values for the known quantities to avoid division by zero.",
      };
    }

    const { ans, work, subTex } = cfg.solve(unknown, v);
    if (!Number.isFinite(ans)) {
      return { ok: false as const, error: "The calculation is not valid. Check your values." };
    }

    return {
      ok: true as const,
      ans,
      formatted: fmt(ans),
      unit: cfg.vars[unknown].unit,
      work,
      subTex,
    };
  }, [cfg, formulaKey, unknown, requiredKeys, inputs]);

  // Graph calculations (exact intersections at T°f and Tf, solution below pure solvent)
  const gSolutionTf = gPureTf - gDeltaTf;
  const small = W < 480;
  const H = small ? 300 : 380;
  const ML = 64;
  const MR = 24;
  const MT = 22;
  const MB = 58;
  const PW = Math.max(120, W - ML - MR);
  const PH = Math.max(120, H - MT - MB);
  const fs = small ? 10 : 12;

  const xMin = -35;
  const xMax = 35;
  const pMin = 0;
  const pMax = 2.2;
  const X = (t: number) => ML + ((t - xMin) / (xMax - xMin)) * PW;
  const Y = (p: number) => MT + PH - ((p - pMin) / (pMax - pMin)) * PH;

  const baseP = 0.9;
  const kSolid = 0.065;
  const kLiq = 0.028;
  const solidV = (t: number) => gScale * baseP * Math.exp(kSolid * (t - gPureTf));
  const pureLiqV = (t: number) => gScale * baseP * Math.exp(kLiq * (t - gPureTf));
  const solLiqV = (t: number) =>
    solidV(gSolutionTf) * Math.exp(kLiq * (t - gSolutionTf));

  const curves = useMemo(() => {
    let dSolid = "";
    let dPure = "";
    let dSol = "";
    let s1 = false;
    let s2 = false;
    let s3 = false;
    for (let t = xMin; t <= xMax; t += 0.5) {
      const px = X(t).toFixed(2);
      if (t <= gPureTf + 4) {
        dSolid += `${s1 ? "L" : "M"}${px} ${Y(solidV(t)).toFixed(2)} `;
        s1 = true;
      }
      if (t >= gPureTf - 4) {
        dPure += `${s2 ? "L" : "M"}${px} ${Y(pureLiqV(t)).toFixed(2)} `;
        s2 = true;
      }
      if (t >= gSolutionTf - 4) {
        dSol += `${s3 ? "L" : "M"}${px} ${Y(solLiqV(t)).toFixed(2)} `;
        s3 = true;
      }
    }
    return { dSolid, dPure, dSol };
  }, [gPureTf, gSolutionTf, gScale, PW, PH]);

  const formulaControls = (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="df-formula"
          className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
        >
          1. Select Formula
        </label>
        <select
          id="df-formula"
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
          htmlFor="df-unknown"
          className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
        >
          2. What do you want to calculate?
        </label>
        <select
          id="df-unknown"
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
              htmlFor={`df-${k}`}
              className="block text-xs font-semibold text-neutral-700 mb-1"
            >
              {cfg.vars[k].label}
            </label>
            <input
              id={`df-${k}`}
              type="text"
              inputMode="decimal"
              value={inputs[k] ?? ""}
              placeholder={cfg.vars[k].placeholder}
              onChange={(e) => {
                const val = e.target.value;
                const re = formulaKey === "final" ? /^-?\d*\.?\d*$/ : /^\d*\.?\d*$/;
                if (!re.test(val)) return;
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
  );

  const graphControls = (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
        Graph Controls
      </h2>
      <div className="grid gap-y-4">
        <Slider
          label={<>Freezing point of pure solvent, <M tex="T_f^\circ" /></>}
          unit="°C"
          value={gPureTf}
          min={-30}
          max={30}
          step={0.5}
          display={gPureTf.toFixed(1)}
          tone="#2563EB"
          onChange={setGPureTf}
        />
        <Slider
          label={<>Depression, <M tex="\Delta T_f" /></>}
          unit="°C"
          value={gDeltaTf}
          min={1}
          max={20}
          step={0.5}
          display={gDeltaTf.toFixed(1)}
          tone="#C0222E"
          onChange={setGDeltaTf}
        />
        <Slider
          label="Graph pressure scale"
          value={gScale}
          min={0.6}
          max={1.8}
          step={0.05}
          display={gScale.toFixed(2)}
          tone="#7C3AED"
          onChange={setGScale}
        />
      </div>

      <div className="border-t border-neutral-100 pt-3 space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-600">Pure solvent T°f:</span>
          <strong className="tabular-nums text-[#2563EB]">{gPureTf.toFixed(1)} °C</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Depression ΔTf:</span>
          <strong className="tabular-nums text-[#059669]">{gDeltaTf.toFixed(1)} °C</strong>
        </div>
        <div className="flex justify-between border-t border-neutral-100 pt-1.5">
          <span className="font-semibold text-neutral-800">Solution Tf:</span>
          <strong className="tabular-nums text-[#C0222E]">{gSolutionTf.toFixed(1)} °C</strong>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setGPureTf(0);
          setGDeltaTf(8);
          setGScale(1.0);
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
              Enter valid values for the known quantities to see the step-by-step calculation.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Meaning of symbols
          </h2>
          <p className="text-xs leading-6 text-neutral-600">
            <M tex="\Delta T_f" /> = depression in freezing point (°C or K) · <M tex="K_f" /> =
            molal depression constant (cryoscopic constant) · <M tex="m" /> = molality (mol
            kg⁻¹) · <M tex="w_2" /> = mass of solute (g) · <M tex="w_1" /> = mass of solvent
            (g) · <M tex="M_2" /> = molar mass of solute (g mol⁻¹) · <M tex="i" /> = van&apos;t
            Hoff factor · <M tex="T_f^\circ" /> = freezing point of pure solvent ·{" "}
            <M tex="T_f" /> = freezing point of solution.
          </p>
        </section>
      </div>

      <WhatToNotice
        items={[
          <>Adding a non-volatile solute lowers the freezing point of a solvent.</>,
          <>
            For electrolytes, include the van&apos;t Hoff factor <M tex="i" /> (
            <M tex="\Delta T_f = i K_f m" />).
          </>,
        ]}
      />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Pure solvent T°f
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#2563EB]">
            {gPureTf.toFixed(1)} °C
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Solution Tf
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#C0222E]">
            {gSolutionTf.toFixed(1)} °C
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Depression ΔTf
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#059669]">
            {gDeltaTf.toFixed(1)} °C
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Vapour Pressure vs Temperature
          </h2>
          <span className="text-xs text-neutral-400">
            Solid and liquid curves meet at freezing point
          </span>
        </div>

        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block select-none">
            <defs>
              <clipPath id="df-clip">
                <rect x={ML} y={MT} width={PW} height={PH} />
              </clipPath>
            </defs>

            {[0, 0.5, 1.0, 1.5, 2.0].map((p) => (
              <g key={`p-${p}`}>
                <line x1={ML} x2={ML + PW} y1={Y(p)} y2={Y(p)} stroke="#E7EBF0" />
                <text x={ML - 8} y={Y(p) + 4} textAnchor="end" fontSize={fs - 1} fill="#64748B">
                  {p.toFixed(1)}
                </text>
              </g>
            ))}

            {[-30, -20, -10, 0, 10, 20, 30].map((t) => (
              <g key={`t-${t}`}>
                <line x1={X(t)} x2={X(t)} y1={MT} y2={MT + PH} stroke="#EEF0F3" />
                <text x={X(t)} y={MT + PH + 16} textAnchor="middle" fontSize={fs - 2} fill="#64748B">
                  {t}
                </text>
              </g>
            ))}

            <line x1={ML} x2={ML} y1={MT} y2={MT + PH} stroke="#333333" strokeWidth="1.75" />
            <line x1={ML} x2={ML + PW} y1={MT + PH} y2={MT + PH} stroke="#333333" strokeWidth="1.75" />

            <g clipPath="url(#df-clip)">
              <path d={curves.dSolid} fill="none" stroke="#8B5CF6" strokeWidth="3.2" strokeLinecap="round" />
              <path d={curves.dPure} fill="none" stroke="#2879D0" strokeWidth="3.2" strokeLinecap="round" />
              <path d={curves.dSol} fill="none" stroke="#C52222" strokeWidth="3.2" strokeLinecap="round" />

              {/* Guide lines from T°f and Tf */}
              <line
                x1={X(gPureTf)}
                x2={X(gPureTf)}
                y1={Y(solidV(gPureTf))}
                y2={MT + PH}
                stroke="#2879D0"
                strokeDasharray="6 5"
                strokeWidth="1.6"
              />
              <line
                x1={X(gSolutionTf)}
                x2={X(gSolutionTf)}
                y1={Y(solidV(gSolutionTf))}
                y2={MT + PH}
                stroke="#C52222"
                strokeDasharray="6 5"
                strokeWidth="1.6"
              />

              {/* Freezing point intersection dots */}
              <circle cx={X(gPureTf)} cy={Y(solidV(gPureTf))} r="6" fill="#2879D0" stroke="#fff" strokeWidth="2" />
              <circle cx={X(gSolutionTf)} cy={Y(solidV(gSolutionTf))} r="6" fill="#C52222" stroke="#fff" strokeWidth="2" />

              {/* ΔTf horizontal indicator */}
              <line
                x1={X(gSolutionTf)}
                x2={X(gPureTf)}
                y1={MT + PH - 18}
                y2={MT + PH - 18}
                stroke="#C52222"
                strokeWidth="2.4"
              />
              <text
                x={(X(gSolutionTf) + X(gPureTf)) / 2}
                y={MT + PH - 26}
                textAnchor="middle"
                fontSize={fs - 1}
                fontWeight="700"
                fill="#C52222"
              >
                ΔTf = {gDeltaTf.toFixed(1)}°C
              </text>
            </g>

            <text x={X(gPureTf)} y={MT + PH + 32} textAnchor="middle" fontSize={fs - 1} fontWeight="700" fill="#2879D0">
              T°f
            </text>
            <text x={X(gSolutionTf)} y={MT + PH + 32} textAnchor="middle" fontSize={fs - 1} fontWeight="700" fill="#C5222E">
              Tf
            </text>

            <text x={ML + PW / 2} y={H - 6} textAnchor="middle" fontSize={fs} fontWeight="600" fill="#333333">
              Temperature (°C)
            </text>
            <text
              transform={`translate(16 ${MT + PH / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={fs}
              fontWeight="600"
              fill="#333333"
            >
              Vapour pressure (relative)
            </text>
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#8B5CF6]" />
            Solid solvent
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#2879D0]" />
            Pure liquid solvent
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#C52222]" />
            Solution
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
        <div className="text-center font-mono text-sm font-bold text-neutral-900">
          ΔTf = T°f − Tf = {gPureTf.toFixed(1)} − ({gSolutionTf.toFixed(1)}) = {gDeltaTf.toFixed(1)} °C
        </div>
        <p className="mt-2 text-xs leading-5 text-neutral-600 text-center">
          At the freezing point, the vapour pressure of the solid solvent equals that of the liquid
          phase. Dissolving a non-volatile solute lowers the solution&apos;s vapour pressure, so its
          curve meets the solid-solvent curve at a lower temperature.
        </p>
      </section>
    </div>
  );

  return (
    <PageShell
      title="Depression in Freezing Point"
      subtitle="Interactive formula calculator and vapour pressure graph showing why a solution freezes at a lower temperature."
      tab={tab}
      setTab={setTab}
      controls={tab === "formula" ? formulaControls : graphControls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}
