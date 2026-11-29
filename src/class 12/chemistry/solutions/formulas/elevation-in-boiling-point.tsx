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
    selectLabel: "Basic formula — ΔTb = Kb × m",
    formulaTex: String.raw`\Delta T_b = K_b \times m`,
    vars: {
      dt: { label: "Elevation in boiling point, ΔTb", unit: "°C or K", placeholder: "e.g. 0.52", defaultVal: "0.52" },
      kb: { label: "Molal elevation constant, Kb", unit: "K kg mol⁻¹", placeholder: "e.g. 0.52", defaultVal: "0.52" },
      m: { label: "Molality, m", unit: "mol kg⁻¹", placeholder: "e.g. 1", defaultVal: "1" },
    },
    unknowns: ["dt", "kb", "m"],
    solve: (u, v) => {
      if (u === "dt") {
        const ans = v.kb * v.m;
        return {
          ans,
          work: ["ΔTb = Kb × m", `= ${fmt(v.kb)} × ${fmt(v.m)}`, `Calculated ΔTb = ${fmt(ans)} °C or K`],
          subTex: String.raw`\Delta T_b = ${fmt(v.kb)} \times ${fmt(v.m)} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "kb") {
        const ans = v.dt / v.m;
        return {
          ans,
          work: ["Kb = ΔTb ÷ m", `= ${fmt(v.dt)} ÷ ${fmt(v.m)}`, `Calculated Kb = ${fmt(ans)} K kg mol⁻¹`],
          subTex: String.raw`K_b = \frac{${fmt(v.dt)}}{${fmt(v.m)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = v.dt / v.kb;
      return {
        ans,
        work: ["m = ΔTb ÷ Kb", `= ${fmt(v.dt)} ÷ ${fmt(v.kb)}`, `Calculated m = ${fmt(ans)} mol kg⁻¹`],
        subTex: String.raw`m = \frac{${fmt(v.dt)}}{${fmt(v.kb)}} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
  mass: {
    selectLabel: "Mass-based formula — ΔTb = Kb × (w₂ × 1000) / (M₂ × w₁)",
    formulaTex: String.raw`\Delta T_b = K_b \times \frac{w_2 \times 1000}{M_2 \times w_1}`,
    vars: {
      dt: { label: "Elevation in boiling point, ΔTb", unit: "°C or K", placeholder: "e.g. 0.52", defaultVal: "0.52" },
      kb: { label: "Molal elevation constant, Kb", unit: "K kg mol⁻¹", placeholder: "e.g. 0.52", defaultVal: "0.52" },
      w2: { label: "Mass of solute, w₂", unit: "g", placeholder: "e.g. 18", defaultVal: "18" },
      M2: { label: "Molar mass of solute, M₂", unit: "g mol⁻¹", placeholder: "e.g. 180", defaultVal: "180" },
      w1: { label: "Mass of solvent, w₁", unit: "g", placeholder: "e.g. 100", defaultVal: "100" },
    },
    unknowns: ["dt", "kb", "w2", "M2", "w1"],
    solve: (u, v) => {
      const factor = (v.w2 * 1000) / (v.M2 * v.w1);
      if (u === "dt") {
        const ans = v.kb * factor;
        return {
          ans,
          work: [
            "ΔTb = Kb × (w₂ × 1000) / (M₂ × w₁)",
            `= ${fmt(v.kb)} × (${fmt(v.w2)} × 1000) / (${fmt(v.M2)} × ${fmt(v.w1)})`,
            `Calculated ΔTb = ${fmt(ans)} °C or K`,
          ],
          subTex: String.raw`\Delta T_b = ${fmt(v.kb)} \times \frac{${fmt(v.w2)} \times 1000}{${fmt(v.M2)} \times ${fmt(v.w1)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "kb") {
        const ans = v.dt / factor;
        return {
          ans,
          work: [
            "Kb = ΔTb ÷ [(w₂ × 1000)/(M₂ × w₁)]",
            `= ${fmt(v.dt)} ÷ ${fmt(factor)}`,
            `Calculated Kb = ${fmt(ans)} K kg mol⁻¹`,
          ],
          subTex: String.raw`K_b = \frac{${fmt(v.dt)}}{${fmt(factor)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "w2") {
        const ans = (v.dt * v.M2 * v.w1) / (v.kb * 1000);
        return {
          ans,
          work: [
            "w₂ = (ΔTb × M₂ × w₁) / (Kb × 1000)",
            `= (${fmt(v.dt)} × ${fmt(v.M2)} × ${fmt(v.w1)}) / (${fmt(v.kb)} × 1000)`,
            `Calculated w₂ = ${fmt(ans)} g`,
          ],
          subTex: String.raw`w_2 = \frac{${fmt(v.dt)} \times ${fmt(v.M2)} \times ${fmt(v.w1)}}{${fmt(v.kb)} \times 1000} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "M2") {
        const ans = (v.kb * v.w2 * 1000) / (v.dt * v.w1);
        return {
          ans,
          work: [
            "M₂ = (Kb × w₂ × 1000) / (ΔTb × w₁)",
            `= (${fmt(v.kb)} × ${fmt(v.w2)} × 1000) / (${fmt(v.dt)} × ${fmt(v.w1)})`,
            `Calculated M₂ = ${fmt(ans)} g mol⁻¹`,
          ],
          subTex: String.raw`M_2 = \frac{${fmt(v.kb)} \times ${fmt(v.w2)} \times 1000}{${fmt(v.dt)} \times ${fmt(v.w1)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = (v.kb * v.w2 * 1000) / (v.dt * v.M2);
      return {
        ans,
        work: [
          "w₁ = (Kb × w₂ × 1000) / (ΔTb × M₂)",
          `= (${fmt(v.kb)} × ${fmt(v.w2)} × 1000) / (${fmt(v.dt)} × ${fmt(v.M2)})`,
          `Calculated w₁ = ${fmt(ans)} g`,
        ],
        subTex: String.raw`w_1 = \frac{${fmt(v.kb)} \times ${fmt(v.w2)} \times 1000}{${fmt(v.dt)} \times ${fmt(v.M2)}} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
  electrolyte: {
    selectLabel: "Electrolyte formula — ΔTb = i × Kb × m",
    formulaTex: String.raw`\Delta T_b = i \times K_b \times m`,
    vars: {
      dt: { label: "Elevation in boiling point, ΔTb", unit: "°C or K", placeholder: "e.g. 1.04", defaultVal: "1.04" },
      i: { label: "van’t Hoff factor, i", unit: "No unit", placeholder: "e.g. 2", defaultVal: "2" },
      kb: { label: "Molal elevation constant, Kb", unit: "K kg mol⁻¹", placeholder: "e.g. 0.52", defaultVal: "0.52" },
      m: { label: "Molality, m", unit: "mol kg⁻¹", placeholder: "e.g. 1", defaultVal: "1" },
    },
    unknowns: ["dt", "i", "kb", "m"],
    solve: (u, v) => {
      if (u === "dt") {
        const ans = v.i * v.kb * v.m;
        return {
          ans,
          work: ["ΔTb = i × Kb × m", `= ${fmt(v.i)} × ${fmt(v.kb)} × ${fmt(v.m)}`, `Calculated ΔTb = ${fmt(ans)} °C or K`],
          subTex: String.raw`\Delta T_b = ${fmt(v.i)} \times ${fmt(v.kb)} \times ${fmt(v.m)} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "i") {
        const ans = v.dt / (v.kb * v.m);
        return {
          ans,
          work: ["i = ΔTb ÷ (Kb × m)", `= ${fmt(v.dt)} ÷ (${fmt(v.kb)} × ${fmt(v.m)})`, `Calculated i = ${fmt(ans)}`],
          subTex: String.raw`i = \frac{${fmt(v.dt)}}{${fmt(v.kb)} \times ${fmt(v.m)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "kb") {
        const ans = v.dt / (v.i * v.m);
        return {
          ans,
          work: ["Kb = ΔTb ÷ (i × m)", `= ${fmt(v.dt)} ÷ (${fmt(v.i)} × ${fmt(v.m)})`, `Calculated Kb = ${fmt(ans)} K kg mol⁻¹`],
          subTex: String.raw`K_b = \frac{${fmt(v.dt)}}{${fmt(v.i)} \times ${fmt(v.m)}} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = v.dt / (v.i * v.kb);
      return {
        ans,
        work: ["m = ΔTb ÷ (i × Kb)", `= ${fmt(v.dt)} ÷ (${fmt(v.i)} × ${fmt(v.kb)})`, `Calculated m = ${fmt(ans)} mol kg⁻¹`],
        subTex: String.raw`m = \frac{${fmt(v.dt)}}{${fmt(v.i)} \times ${fmt(v.kb)}} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
  final: {
    selectLabel: "Final boiling point — Tb = Tb° + ΔTb",
    formulaTex: String.raw`T_b = T_b^\circ + \Delta T_b`,
    vars: {
      tb: { label: "Boiling point of solution, Tb", unit: "°C", placeholder: "e.g. 100.52", defaultVal: "100.52" },
      pure: { label: "Boiling point of pure solvent, Tb°", unit: "°C", placeholder: "e.g. 100", defaultVal: "100" },
      dt: { label: "Elevation in boiling point, ΔTb", unit: "°C or K", placeholder: "e.g. 0.52", defaultVal: "0.52" },
    },
    unknowns: ["tb", "pure", "dt"],
    solve: (u, v) => {
      if (u === "tb") {
        const ans = v.pure + v.dt;
        return {
          ans,
          work: ["Tb = Tb° + ΔTb", `= ${fmt(v.pure)} + ${fmt(v.dt)}`, `Calculated Tb = ${fmt(ans)} °C`],
          subTex: String.raw`T_b = ${fmt(v.pure)} + ${fmt(v.dt)} = \mathbf{${fmt(ans)}}`,
        };
      }
      if (u === "pure") {
        const ans = v.tb - v.dt;
        return {
          ans,
          work: ["Tb° = Tb − ΔTb", `= ${fmt(v.tb)} − ${fmt(v.dt)}`, `Calculated Tb° = ${fmt(ans)} °C`],
          subTex: String.raw`T_b^\circ = ${fmt(v.tb)} - ${fmt(v.dt)} = \mathbf{${fmt(ans)}}`,
        };
      }
      const ans = v.tb - v.pure;
      return {
        ans,
        work: ["ΔTb = Tb − Tb°", `= ${fmt(v.tb)} − ${fmt(v.pure)}`, `Calculated ΔTb = ${fmt(ans)} °C or K`],
        subTex: String.raw`\Delta T_b = ${fmt(v.tb)} - ${fmt(v.pure)} = \mathbf{${fmt(ans)}}`,
      };
    },
  },
};

const SOLVENT_PRESETS = [
  { name: "Water", kb: 0.52, tb0: 373.15 },
  { name: "Benzene", kb: 2.53, tb0: 353.25 },
  { name: "Ethanol", kb: 1.2, tb0: 351.5 },
];

export default function ElevationInBoilingPointPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [formulaKey, setFormulaKey] = useState<FormulaKey>("simple");
  const [unknown, setUnknown] = useState<string>("dt");
  const [inputs, setInputs] = useState<Record<string, string>>({
    kb: "0.52",
    m: "1",
  });

  // Graph tab state (from reference)
  const [gPureBP, setGPureBP] = useState<number>(100);
  const [gDeltaTb, setGDeltaTb] = useState<number>(8);
  const [gPressure, setGPressure] = useState<number>(1);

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

  // Exact calculation logic from reference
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

    if (Object.values(v).some((n) => n === 0) && formulaKey !== "final") {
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

  // Graph calculations (exact reference logic)
  const gSolutionBP = gPureBP + gDeltaTb;

  const small = W < 480;
  const H = small ? 300 : 380;
  const ML = 64;
  const MR = 24;
  const MT = 22;
  const MB = 58;
  const PW = Math.max(120, W - ML - MR);
  const PH = Math.max(120, H - MT - MB);
  const fs = small ? 10 : 12;

  const xMin = 40;
  const xMax = 150;
  const pMin = 0;
  const pMax = 2.2;
  const X = (t: number) => ML + ((t - xMin) / (xMax - xMin)) * PW;
  const Y = (p: number) => MT + PH - ((p - pMin) / (pMax - pMin)) * PH;

  const vapour = (t: number, boil: number) => gPressure * Math.exp(0.035 * (t - boil));

  const curves = useMemo(() => {
    let dSolvent = "";
    let dSolution = "";
    for (let t = xMin; t <= xMax; t += 1) {
      const cmd = t === xMin ? "M" : "L";
      const px = X(t).toFixed(2);
      dSolvent += `${cmd}${px} ${Y(vapour(t, gPureBP)).toFixed(2)} `;
      dSolution += `${cmd}${px} ${Y(vapour(t, gSolutionBP)).toFixed(2)} `;
    }
    return { dSolvent, dSolution };
  }, [gPureBP, gSolutionBP, gPressure, PW, PH]);

  const formulaControls = (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="eb-formula"
          className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
        >
          1. Select Formula
        </label>
        <select
          id="eb-formula"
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
          htmlFor="eb-unknown"
          className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5"
        >
          2. What do you want to calculate?
        </label>
        <select
          id="eb-unknown"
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
            <label htmlFor={`eb-${k}`} className="block text-xs font-semibold text-neutral-700 mb-1">
              {cfg.vars[k].label}
            </label>
            <input
              id={`eb-${k}`}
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
            <span className="mt-0.5 block text-[11px] text-neutral-400">{cfg.vars[k].unit}</span>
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
          label={<>Pure solvent boiling point, <M tex="T_b^\circ" /></>}
          unit="°C"
          value={gPureBP}
          min={60}
          max={130}
          step={0.5}
          display={gPureBP.toFixed(1)}
          tone="#2563EB"
          onChange={setGPureBP}
        />
        <Slider
          label={<>Elevation, <M tex="\Delta T_b" /></>}
          unit="°C"
          value={gDeltaTb}
          min={1}
          max={25}
          step={0.5}
          display={gDeltaTb.toFixed(1)}
          tone="#C0222E"
          onChange={setGDeltaTb}
        />
        <Slider
          label="External pressure"
          unit="atm"
          value={gPressure}
          min={0.5}
          max={2}
          step={0.05}
          display={gPressure.toFixed(2)}
          tone="#475569"
          onChange={setGPressure}
        />
      </div>

      <div className="border-t border-neutral-100 pt-3 space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-600">Pure solvent T°b:</span>
          <strong className="tabular-nums text-[#2563EB]">{gPureBP.toFixed(1)} °C</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Elevation ΔTb:</span>
          <strong className="tabular-nums text-[#059669]">{gDeltaTb.toFixed(1)} °C</strong>
        </div>
        <div className="flex justify-between border-t border-neutral-100 pt-1.5">
          <span className="font-semibold text-neutral-800">Solution Tb:</span>
          <strong className="tabular-nums text-[#C0222E]">{gSolutionBP.toFixed(1)} °C</strong>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setGPureBP(100);
          setGDeltaTb(8);
          setGPressure(1);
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
              Enter valid non-zero values for the known quantities to see the step-by-step
              calculation.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Meaning of symbols
          </h2>
          <p className="text-xs leading-6 text-neutral-600">
            <M tex="\Delta T_b" /> = elevation in boiling point (°C or K) · <M tex="K_b" /> = molal
            elevation constant · <M tex="m" /> = molality (mol kg⁻¹) · <M tex="w_2" /> = mass of
            solute (g) · <M tex="w_1" /> = mass of solvent (g) · <M tex="M_2" /> = molar mass of
            solute (g mol⁻¹) · <M tex="i" /> = van&apos;t Hoff factor · <M tex="T_b^\circ" /> =
            boiling point of pure solvent.
          </p>
        </section>
      </div>

      <WhatToNotice
        items={[
          <>The boiling point increases when a non-volatile solute is dissolved in a solvent.</>,
          <>For electrolytes that dissociate or associate, include the van&apos;t Hoff factor <M tex="i" /> (<M tex="\Delta T_b = i K_b m" />).</>,
        ]}
      />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Pure solvent T°b
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#2563EB]">
            {gPureBP.toFixed(1)} °C
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Solution Tb
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#C0222E]">
            {gSolutionBP.toFixed(1)} °C
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Elevation ΔTb
          </span>
          <div className="mt-1 text-2xl font-bold tabular-nums text-[#059669]">
            {gDeltaTb.toFixed(1)} °C
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Vapour Pressure vs Temperature
          </h2>
          <span className="text-xs text-neutral-400">
            External pressure: {gPressure.toFixed(2)} atm
          </span>
        </div>

        <div ref={boxRef} className="w-full">
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block select-none">
            <defs>
              <clipPath id="eb-clip">
                <rect x={ML} y={MT} width={PW} height={PH} />
              </clipPath>
            </defs>

            {/* Horizontal pressure grid */}
            {[0, 0.5, 1.0, 1.5, 2.0].map((p) => (
              <g key={`p-${p}`}>
                <line x1={ML} x2={ML + PW} y1={Y(p)} y2={Y(p)} stroke="#E7EBF0" />
                <text x={ML - 8} y={Y(p) + 4} textAnchor="end" fontSize={fs - 1} fill="#64748B">
                  {p.toFixed(1)}
                </text>
              </g>
            ))}

            {/* Vertical temperature grid */}
            {[40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150].map((t) => (
              <g key={`t-${t}`}>
                <line x1={X(t)} x2={X(t)} y1={MT} y2={MT + PH} stroke="#EEF0F3" />
                {( !small || t % 20 === 0 ) && (
                  <text x={X(t)} y={MT + PH + 16} textAnchor="middle" fontSize={fs - 2} fill="#64748B">
                    {t}
                  </text>
                )}
              </g>
            ))}

            {/* Axes */}
            <line x1={ML} x2={ML} y1={MT} y2={MT + PH} stroke="#333333" strokeWidth="1.75" />
            <line x1={ML} x2={ML + PW} y1={MT + PH} y2={MT + PH} stroke="#333333" strokeWidth="1.75" />

            <g clipPath="url(#eb-clip)">
              {/* Selected external pressure line */}
              <line
                x1={ML}
                x2={ML + PW}
                y1={Y(gPressure)}
                y2={Y(gPressure)}
                stroke="#9AA9BD"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />

              {/* Solvent & Solution curves */}
              <path d={curves.dSolvent} fill="none" stroke="#2879D0" strokeWidth="3.2" strokeLinecap="round" />
              <path d={curves.dSolution} fill="none" stroke="#C52222" strokeWidth="3.2" strokeLinecap="round" />

              {/* Guide drop lines */}
              <line x1={X(gPureBP)} x2={X(gPureBP)} y1={Y(gPressure)} y2={MT + PH} stroke="#2879D0" strokeDasharray="6 5" strokeWidth="1.6" />
              <line x1={X(gSolutionBP)} x2={X(gSolutionBP)} y1={Y(gPressure)} y2={MT + PH} stroke="#C52222" strokeDasharray="6 5" strokeWidth="1.6" />

              {/* Intersection points */}
              <circle cx={X(gPureBP)} cy={Y(gPressure)} r="6" fill="#2879D0" stroke="#fff" strokeWidth="2" />
              <circle cx={X(gSolutionBP)} cy={Y(gPressure)} r="6" fill="#C52222" stroke="#fff" strokeWidth="2" />

              {/* ΔTb horizontal indicator */}
              <line x1={X(gPureBP)} x2={X(gSolutionBP)} y1={MT + PH - 18} y2={MT + PH - 18} stroke="#C52222" strokeWidth="2.4" />
              <text
                x={(X(gPureBP) + X(gSolutionBP)) / 2}
                y={MT + PH - 26}
                textAnchor="middle"
                fontSize={fs - 1}
                fontWeight="700"
                fill="#C52222"
              >
                ΔTb = {gDeltaTb.toFixed(1)}°C
              </text>

              {/* Curve labels */}
              <text
                x={X(gPureBP - 22)}
                y={Y(vapour(gPureBP - 22, gPureBP)) - 10}
                fontSize={fs}
                fontWeight="700"
                fill="#2879D0"
              >
                Solvent
              </text>
              <text
                x={X(gSolutionBP - 18)}
                y={Y(vapour(gSolutionBP - 18, gSolutionBP)) + 20}
                fontSize={fs}
                fontWeight="700"
                fill="#C52222"
              >
                Solution
              </text>
            </g>

            {/* T°b and Tb labels */}
            <text x={X(gPureBP)} y={MT + PH + 32} textAnchor="middle" fontSize={fs - 1} fontWeight="700" fill="#2879D0">
              T°b
            </text>
            <text x={X(gSolutionBP)} y={MT + PH + 32} textAnchor="middle" fontSize={fs - 1} fontWeight="700" fill="#C52222">
              Tb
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
              Vapour pressure (atm)
            </text>
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#2879D0]" />
            Pure solvent vapour-pressure curve
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 rounded bg-[#C52222]" />
            Solution vapour-pressure curve
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-5 border-t-2 border-dashed border-slate-400" />
            Selected external pressure ({gPressure.toFixed(2)} atm)
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
        <div className="text-center font-mono text-sm font-bold text-neutral-900">
          ΔTb = Tb − T°b = {gSolutionBP.toFixed(1)} − {gPureBP.toFixed(1)} = {gDeltaTb.toFixed(1)} °C
        </div>
        <p className="mt-2 text-xs leading-5 text-neutral-600 text-center">
          At the chosen external pressure, the pure solvent reaches its boiling point first. The
          solution has a lower vapour pressure at the same temperature, so it must be heated to a
          higher temperature to boil.
        </p>
      </section>
    </div>
  );

  return (
    <PageShell
      title="Elevation in Boiling Point"
      subtitle="Interactive formula calculator and vapour pressure graph for boiling point elevation."
      tab={tab}
      setTab={setTab}
      controls={tab === "formula" ? formulaControls : graphControls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}
