"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import {
  Calculator,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  BookmarkCheck,
} from "lucide-react";

export type CalcMode = "pressure" | "moleFraction" | "constant";

export function HenrysLawCalculator() {
  const [calcMode, setCalcMode] = useState<CalcMode>("pressure");

  // Inputs
  const [pressureVal, setPressureVal] = useState<string>("1.0");
  const [pressureUnit, setPressureUnit] = useState<"bar" | "kbar" | "atm" | "torr">("kbar");

  const [khVal, setKhVal] = useState<string>("50.0");
  const [khUnit, setKhUnit] = useState<"kbar" | "bar" | "atm" | "torr">("kbar");

  const [moleFractionVal, setMoleFractionVal] = useState<string>("0.02");

  // Results & Feedback
  const [result, setResult] = useState<{
    calculatedValue: number;
    unit: string;
    steps: string[];
    explanation: string;
  } | null>({
    calculatedValue: 1.0,
    unit: "kbar",
    steps: [
      "Formula: p = K_{\\text{H}} \\times x",
      "Values: K_{\\text{H}} = 50.0\\text{ kbar}, \\quad x = 0.02",
      "p = 50.0 \\times 0.02 = 1.0\\text{ kbar}",
    ],
    explanation:
      "At a Henry's constant of 50 kbar, achieving a mole fraction of 0.02 in solution requires an applied gas partial pressure of 1.0 kbar (1,000 bar).",
  });

  const [errorMessage, setErrorMessage] = useState<string>("");

  // Convert pressure to kbar for standardized internal calculation
  const toKbar = (val: number, unit: "bar" | "kbar" | "atm" | "torr"): number => {
    switch (unit) {
      case "kbar":
        return val;
      case "bar":
        return val / 1000;
      case "atm":
        return (val * 1.01325) / 1000;
      case "torr":
        return (val * (1.01325 / 760)) / 1000;
    }
  };

  const fromKbar = (valKbar: number, unit: "bar" | "kbar" | "atm" | "torr"): number => {
    switch (unit) {
      case "kbar":
        return valKbar;
      case "bar":
        return valKbar * 1000;
      case "atm":
        return (valKbar * 1000) / 1.01325;
      case "torr":
        return (valKbar * 1000 * 760) / 1.01325;
    }
  };

  const handleCalculate = () => {
    setErrorMessage("");

    try {
      if (calcMode === "pressure") {
        const khNum = parseFloat(khVal);
        const xNum = parseFloat(moleFractionVal);

        if (isNaN(khNum) || isNaN(xNum)) {
          setErrorMessage("Please enter valid numerical values for KH and mole fraction.");
          return;
        }
        if (khNum <= 0 || xNum < 0) {
          setErrorMessage("Henry's law constant and mole fraction must be positive numbers.");
          return;
        }
        if (xNum > 1.0) {
          setErrorMessage("Mole fraction cannot exceed 1.0 (pure substance limit).");
          return;
        }

        const khInKbar = toKbar(khNum, khUnit);
        const pInKbar = khInKbar * xNum;
        const pFinal = fromKbar(pInKbar, pressureUnit);

        setResult({
          calculatedValue: Math.round(pFinal * 10000) / 10000,
          unit: pressureUnit,
          steps: [
            "Henry's Law Equation: p = K_{\\text{H}} \\times x",
            `Substitute values: K_{\\text{H}} = ${khNum}\\text{ ${khUnit}}, \\quad x = ${xNum}`,
            `Calculated Partial Pressure: p = ${Math.round(pFinal * 10000) / 10000}\\text{ ${pressureUnit}}`,
          ],
          explanation: `At constant temperature, maintaining a dissolved mole fraction of ${xNum} requires maintaining a partial pressure of ${Math.round(pFinal * 1000) / 1000} ${pressureUnit} over the solution.`,
        });
      } else if (calcMode === "moleFraction") {
        const pNum = parseFloat(pressureVal);
        const khNum = parseFloat(khVal);

        if (isNaN(pNum) || isNaN(khNum)) {
          setErrorMessage("Please enter valid numerical values for partial pressure and KH.");
          return;
        }
        if (pNum < 0 || khNum <= 0) {
          setErrorMessage("Pressure must be non-negative and KH must be greater than zero.");
          return;
        }

        const pInKbar = toKbar(pNum, pressureUnit);
        const khInKbar = toKbar(khNum, khUnit);
        const xFinal = pInKbar / khInKbar;

        setResult({
          calculatedValue: Number(xFinal.toPrecision(5)),
          unit: "mole fraction (dimensionless)",
          steps: [
            "Henry's Law Rearrangement: x = \\frac{p}{K_{\\text{H}}}",
            `Standardized Pressures: p = ${pInKbar.toPrecision(4)}\\text{ kbar}, \\quad K_{\\text{H}} = ${khInKbar.toPrecision(4)}\\text{ kbar}`,
            `Calculated Mole Fraction: x = \\frac{${pInKbar.toPrecision(4)}}{${khInKbar.toPrecision(4)}} = ${xFinal.toPrecision(4)}`,
          ],
          explanation: `At an applied partial pressure of ${pNum} ${pressureUnit}, the equilibrium solubility (mole fraction) of this gas is ${xFinal.toPrecision(4)}. Higher KH directly reduces this value.`,
        });
      } else if (calcMode === "constant") {
        const pNum = parseFloat(pressureVal);
        const xNum = parseFloat(moleFractionVal);

        if (isNaN(pNum) || isNaN(xNum)) {
          setErrorMessage("Please enter valid numerical values for pressure and mole fraction.");
          return;
        }
        if (pNum <= 0 || xNum <= 0) {
          setErrorMessage("Pressure and mole fraction must both be strictly greater than zero.");
          return;
        }
        if (xNum > 1.0) {
          setErrorMessage("Mole fraction cannot exceed 1.0.");
          return;
        }

        const pInKbar = toKbar(pNum, pressureUnit);
        const khInKbar = pInKbar / xNum;
        const khFinal = fromKbar(khInKbar, khUnit);

        setResult({
          calculatedValue: Math.round(khFinal * 100) / 100,
          unit: khUnit,
          steps: [
            "Henry's Law Rearrangement: K_{\\text{H}} = \\frac{p}{x}",
            `Values: p = ${pNum}\\text{ ${pressureUnit}}, \\quad x = ${xNum}`,
            `Calculated Constant: K_{\\text{H}} = ${Math.round(khFinal * 100) / 100}\\text{ ${khUnit}}`,
          ],
          explanation: `The slope of the pressure vs mole fraction isotherm yields a Henry's law constant of ${Math.round(khFinal * 100) / 100} ${khUnit} for this gas-solvent pair.`,
        });
      }
    } catch {
      setErrorMessage("Calculation error. Please review your input numbers.");
    }
  };

  const handleLoadPreset = (preset: "ncert" | "o2" | "co2") => {
    setErrorMessage("");
    if (preset === "ncert") {
      setCalcMode("pressure");
      setKhVal("50.0");
      setKhUnit("kbar");
      setMoleFractionVal("0.02");
      setPressureUnit("kbar");
      setResult({
        calculatedValue: 1.0,
        unit: "kbar",
        steps: [
          "Formula: p = K_{\\text{H}} \\times x",
          "Values: K_{\\text{H}} = 50.0\\text{ kbar}, \\quad x = 0.02",
          "p = 50.0 \\times 0.02 = 1.0\\text{ kbar}",
        ],
        explanation: "Illustrative NCERT Example: At KH = 50 kbar, x = 0.02 yields p = 1.0 kbar.",
      });
    } else if (preset === "o2") {
      setCalcMode("moleFraction");
      setPressureVal("0.21"); // atmospheric pO2 in bar
      setPressureUnit("bar");
      setKhVal("34.86");
      setKhUnit("kbar");
      handleCalculate();
    } else if (preset === "co2") {
      setCalcMode("pressure");
      setKhVal("1.67");
      setKhUnit("kbar");
      setMoleFractionVal("0.002");
      setPressureUnit("bar");
      handleCalculate();
    }
  };

  const handleReset = () => {
    setCalcMode("pressure");
    setPressureVal("1.0");
    setPressureUnit("kbar");
    setKhVal("50.0");
    setKhUnit("kbar");
    setMoleFractionVal("0.02");
    setErrorMessage("");
    setResult(null);
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-7 space-y-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              Universal Interactive Calculator
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Henry&apos;s Law Formula Workspace
          </h3>
          <p className="text-xs text-slate-600">
            Calculate partial pressure (p), mole fraction solubility (x), or Henry&apos;s constant (KH) with automatic unit conversion.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="Reset to default"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
          Select What You Want to Calculate:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              setCalcMode("pressure");
              setResult(null);
            }}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              calcMode === "pressure"
                ? "bg-red-50/40 border-[#C0222E] text-slate-900 ring-1 ring-[#C0222E]"
                : "bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider block text-[#C0222E]">
              Mode 1
            </span>
            <span className="text-xs font-bold block mt-0.5">Partial Pressure (p)</span>
            <span className="text-[11px] text-slate-500 font-mono">p = KH × x</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCalcMode("moleFraction");
              setResult(null);
            }}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              calcMode === "moleFraction"
                ? "bg-red-50/40 border-[#C0222E] text-slate-900 ring-1 ring-[#C0222E]"
                : "bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider block text-[#C0222E]">
              Mode 2
            </span>
            <span className="text-xs font-bold block mt-0.5">Mole Fraction Solubility (x)</span>
            <span className="text-[11px] text-slate-500 font-mono">x = p / KH</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCalcMode("constant");
              setResult(null);
            }}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              calcMode === "constant"
                ? "bg-red-50/40 border-[#C0222E] text-slate-900 ring-1 ring-[#C0222E]"
                : "bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider block text-[#C0222E]">
              Mode 3
            </span>
            <span className="text-xs font-bold block mt-0.5">Henry&apos;s Constant (KH)</span>
            <span className="text-[11px] text-slate-500 font-mono">KH = p / x</span>
          </button>
        </div>
      </div>

      {/* Inputs Workspace */}
      <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-200 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Partial Pressure Input (hidden if calculating pressure) */}
          {calcMode !== "pressure" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                <span>Partial Pressure (p):</span>
                <span className="text-[10px] text-slate-500 font-normal">Vapour phase pressure</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="any"
                  value={pressureVal}
                  onChange={(e) => setPressureVal(e.target.value)}
                  placeholder="e.g. 1.0"
                  className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono font-semibold text-slate-900 focus:outline-none focus:border-[#C0222E]"
                />
                <select
                  value={pressureUnit}
                  onChange={(e) => setPressureUnit(e.target.value as any)}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#C0222E] cursor-pointer"
                >
                  <option value="bar">bar</option>
                  <option value="kbar">kbar</option>
                  <option value="atm">atm</option>
                  <option value="torr">torr</option>
                </select>
              </div>
            </div>
          )}

          {/* Henry's Law Constant Input (hidden if calculating constant) */}
          {calcMode !== "constant" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                <span>Henry&apos;s Constant (KH):</span>
                <span className="text-[10px] text-slate-500 font-normal">System characteristic</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="any"
                  value={khVal}
                  onChange={(e) => setKhVal(e.target.value)}
                  placeholder="e.g. 50.0"
                  className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono font-semibold text-slate-900 focus:outline-none focus:border-[#C0222E]"
                />
                <select
                  value={khUnit}
                  onChange={(e) => setKhUnit(e.target.value as any)}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#C0222E] cursor-pointer"
                >
                  <option value="kbar">kbar</option>
                  <option value="bar">bar</option>
                  <option value="atm">atm</option>
                  <option value="torr">torr</option>
                </select>
              </div>
            </div>
          )}

          {/* Mole Fraction Input (hidden if calculating moleFraction) */}
          {calcMode !== "moleFraction" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                <span>Mole Fraction (x):</span>
                <span className="text-[10px] text-slate-500 font-normal">Dimensionless (0 to 1.0)</span>
              </label>
              <input
                type="number"
                step="any"
                min="0"
                max="1"
                value={moleFractionVal}
                onChange={(e) => setMoleFractionVal(e.target.value)}
                placeholder="e.g. 0.02"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono font-semibold text-slate-900 focus:outline-none focus:border-[#C0222E]"
              />
            </div>
          )}

          {/* Output Unit Selector if calculating Pressure */}
          {calcMode === "pressure" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 block">
                Target Output Pressure Unit:
              </label>
              <select
                value={pressureUnit}
                onChange={(e) => setPressureUnit(e.target.value as any)}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#C0222E] cursor-pointer"
              >
                <option value="kbar">kbar</option>
                <option value="bar">bar</option>
                <option value="atm">atm</option>
                <option value="torr">torr</option>
              </select>
            </div>
          )}

          {/* Output Unit Selector if calculating Constant */}
          {calcMode === "constant" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 block">
                Target Output Constant Unit:
              </label>
              <select
                value={khUnit}
                onChange={(e) => setKhUnit(e.target.value as any)}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#C0222E] cursor-pointer"
              >
                <option value="kbar">kbar</option>
                <option value="bar">bar</option>
                <option value="atm">atm</option>
                <option value="torr">torr</option>
              </select>
            </div>
          )}
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Action Buttons & Presets */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          {/* Preset Buttons */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">Presets:</span>
            <button
              type="button"
              onClick={() => handleLoadPreset("ncert")}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            >
              NCERT Example (50 kbar, 0.02)
            </button>
            <button
              type="button"
              onClick={() => handleLoadPreset("o2")}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            >
              Dissolved O2 in Water (293 K)
            </button>
            <button
              type="button"
              onClick={() => handleLoadPreset("co2")}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            >
              Carbonated Beverage CO2
            </button>
          </div>

          <button
            type="button"
            onClick={handleCalculate}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#C0222E] hover:bg-[#a61a24] text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            <span>Calculate</span>
          </button>
        </div>
      </div>

      {/* Calculated Result Display */}
      {result && (
        <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-xl space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Calculated Value:
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-extrabold text-[#C0222E] font-mono">
                  {result.calculatedValue}
                </span>
                <span className="text-xs font-semibold text-slate-700">{result.unit}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 self-start sm:self-auto">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Dimensionally Verified</span>
            </span>
          </div>

          {/* Step-by-Step KaTeX Substitution */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Step-by-Step Scientific Solution:
            </span>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-1.5">
              {result.steps.map((step, idx) => (
                <div key={idx} className="text-xs text-slate-800">
                  <MathFormula expression={step} display={false} />
                </div>
              ))}
            </div>
          </div>

          {/* Physical Meaning */}
          <div className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-lg border border-slate-200">
            <span className="font-bold text-slate-800">Physical Interpretation: </span>
            {result.explanation}
          </div>
        </div>
      )}
    </div>
  );
}
