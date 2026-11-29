"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Calculator, RotateCcw } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";

type EquationFormulaType =
  | "frac"
  | "mole"
  | "dilution"
  | "mixture"
  | "massfraction"
  | "molesMV"
  | "product";

interface EquationField {
  id: string;
  label: string;
  hint: string;
}

interface EquationDef {
  id: string;
  name: string;
  section: string;
  definition: string;
  formulaType: EquationFormulaType;
  tex: string;
  num?: string;
  den?: string;
  factor?: number;
  inputs?: EquationField[];
  unit: string;
  explain: string;
  note?: string;
}

const EQUATIONS: EquationDef[] = [
  {
    id: "wtwt",
    name: "Mass percentage (wt/wt %)",
    section: "MASS RELATED",
    definition:
      "Mass percentage of a solution is the percentage by mass of solute present in the solution.",
    formulaType: "frac",
    tex: String.raw`\text{wt/wt \%} = \frac{\text{Mass of solute (g)}}{\text{Mass of solution (g)}} \times 100`,
    num: "Mass of solute (g)",
    den: "Mass of solution (g)",
    factor: 100,
    unit: "wt/wt %",
    explain:
      "Divide the mass of solute by the total mass of solution, then multiply by 100.",
  },
  {
    id: "vv",
    name: "Volume percentage (V/V %)",
    section: "VOLUME RELATED",
    definition:
      "Volume percentage is the percentage by volume of solute present in the solution.",
    formulaType: "frac",
    tex: String.raw`\text{V/V \%} = \frac{\text{Volume of solute (mL)}}{\text{Volume of solution (mL)}} \times 100`,
    num: "Volume of solute (mL)",
    den: "Volume of solution (mL)",
    factor: 100,
    unit: "V/V %",
    explain:
      "Divide the solute volume by the total solution volume, then multiply by 100.",
  },
  {
    id: "wtv",
    name: "Mass by volume (wt/V %)",
    section: "VOLUME RELATED",
    definition:
      "Mass by volume percentage expresses the mass of solute in a given volume of solution.",
    formulaType: "frac",
    tex: String.raw`\text{wt/V \%} = \frac{\text{Mass of solute (g)}}{\text{Volume of solution (mL)}} \times 100`,
    num: "Mass of solute (g)",
    den: "Volume of solution (mL)",
    factor: 100,
    unit: "wt/V %",
    explain:
      "Divide the solute mass in grams by the solution volume in millilitres, then multiply by 100.",
  },
  {
    id: "mole",
    name: "Mole fraction",
    section: "MOLE RELATED",
    definition:
      "The ratio of moles of one component to the total moles of the solution.",
    formulaType: "mole",
    tex: String.raw`X_A = \frac{n_A}{n_A + n_B}, \qquad X_A + X_B = 1`,
    inputs: [
      { id: "nA", label: "Moles of component A", hint: "mol" },
      { id: "nB", label: "Moles of component B", hint: "mol" },
    ],
    unit: "(no unit)",
    explain:
      "Add the moles of A and B. Divide the moles of A by the total. Mole fractions add up to 1.",
  },
  {
    id: "ppm",
    name: "Parts per million (PPM)",
    section: "TRACE CONCENTRATION",
    definition:
      "Amount of solute present in 10⁶ parts of solution, on a mass or volume basis.",
    formulaType: "frac",
    tex: String.raw`\text{PPM} = \frac{\text{Mass of solute (g)}}{\text{Mass of solution (g)}} \times 10^6`,
    num: "Mass of solute (g)",
    den: "Mass of solution (g)",
    factor: 1e6,
    unit: "PPM",
    explain:
      "Divide the solute amount by the total solution amount, then multiply by one million.",
  },
  {
    id: "ppb",
    name: "Parts per billion (PPB)",
    section: "TRACE CONCENTRATION",
    definition:
      "Amount of solute present in 10⁹ parts of solution, on a mass or volume basis.",
    formulaType: "frac",
    tex: String.raw`\text{PPB} = \frac{\text{Mass of solute (g)}}{\text{Mass of solution (g)}} \times 10^9`,
    num: "Mass of solute (g)",
    den: "Mass of solution (g)",
    factor: 1e9,
    unit: "PPB",
    explain:
      "Divide the solute amount by the total solution amount, then multiply by one billion.",
  },
  {
    id: "molarity",
    name: "Molarity (M)",
    section: "VOLUME RELATED",
    definition:
      "Number of moles of solute dissolved in one litre of solution.",
    formulaType: "frac",
    tex: String.raw`M = \frac{\text{Moles of solute (mol)}}{\text{Volume of solution (L)}}`,
    num: "Moles of solute (mol)",
    den: "Volume of solution (L)",
    factor: 1,
    unit: "mol L⁻¹ (M)",
    explain:
      "Divide the number of moles of solute by the volume of the solution in litres.",
  },
  {
    id: "dilution",
    name: "Dilution equation",
    section: "MOLARITY",
    definition:
      "For dilution, the amount of solute remains constant before and after adding solvent.",
    formulaType: "dilution",
    tex: String.raw`M_1 V_1 = M_2 V_2`,
    inputs: [
      { id: "M1", label: "Initial molarity (M₁)", hint: "mol/L" },
      { id: "V1", label: "Initial volume (V₁)", hint: "L" },
      { id: "V2", label: "Final volume (V₂)", hint: "L" },
    ],
    unit: "M",
    explain:
      "Calculate final molarity by multiplying initial molarity by initial volume, then dividing by final volume.",
  },
  {
    id: "mixture",
    name: "Molarity of mixture",
    section: "MOLARITY",
    definition:
      "Molarity after mixing two solutions, using the expression in the lesson.",
    formulaType: "mixture",
    tex: String.raw`M = \frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}`,
    inputs: [
      { id: "M1", label: "Molarity 1 (M₁)", hint: "M" },
      { id: "V1", label: "Volume 1 (V₁)", hint: "L" },
      { id: "M2", label: "Molarity 2 (M₂)", hint: "M" },
      { id: "V2", label: "Volume 2 (V₂)", hint: "L" },
    ],
    unit: "M",
    explain:
      "Add the mole contributions M₁V₁ and M₂V₂, then divide by the combined volumes.",
  },
  {
    id: "molality",
    name: "Molality (m)",
    section: "MASS RELATED",
    definition:
      "Number of moles of solute dissolved in one kilogram of solvent.",
    formulaType: "frac",
    tex: String.raw`m = \frac{\text{Moles of solute (mol)}}{\text{Mass of solvent (kg)}}`,
    num: "Moles of solute (mol)",
    den: "Mass of solvent (kg)",
    factor: 1,
    unit: "mol kg⁻¹ (m)",
    explain:
      "Divide the moles of solute by the mass of solvent in kilograms.",
  },
  {
    id: "massfraction",
    name: "Mass fraction",
    section: "MASS RELATED",
    definition:
      "Ratio of the mass of one component to the total mass of the mixture.",
    formulaType: "massfraction",
    tex: String.raw`X_A = \frac{m_A}{m_A + m_B}`,
    inputs: [
      { id: "mA", label: "Mass of component A (g)", hint: "g" },
      { id: "mB", label: "Mass of component B (g)", hint: "g" },
    ],
    unit: "(no unit)",
    explain:
      "Divide the mass of component A by the combined mass of A and B.",
  },
  {
    id: "normality",
    name: "Normality (N)",
    section: "EQUIVALENT CONCENTRATION",
    definition:
      "Number of gram equivalents of solute present in one litre of solution.",
    formulaType: "frac",
    tex: String.raw`N = \frac{\text{Gram equivalents of solute}}{\text{Volume of solution (L)}}`,
    num: "Gram equivalents of solute",
    den: "Volume of solution (L)",
    factor: 1,
    unit: "eq L⁻¹ (N)",
    explain:
      "Divide the gram equivalents of solute by the solution volume in litres.",
  },
  {
    id: "equivalent",
    name: "Equivalent mass",
    section: "EQUIVALENT MASS",
    definition:
      "Equivalent mass is calculated using molecular mass and valency factor.",
    formulaType: "frac",
    tex: String.raw`\text{Equivalent mass} = \frac{\text{Molecular mass (g mol}^{-1}\text{)}}{\text{Valency factor}}`,
    num: "Molecular mass (g mol⁻¹)",
    den: "Valency factor",
    factor: 1,
    unit: "g eq⁻¹",
    explain: "Divide molecular mass by the valency factor.",
    note: "Uses the standard relationship: molecular mass ÷ valency factor.",
  },
  {
    id: "gramEq",
    name: "Number of gram equivalents",
    section: "EQUIVALENT MASS",
    definition:
      "Number of gram equivalents is the mass of substance divided by its equivalent mass.",
    formulaType: "frac",
    tex: String.raw`\text{Gram equivalents} = \frac{\text{Mass of substance (g)}}{\text{Equivalent mass (g eq}^{-1}\text{)}}`,
    num: "Mass of substance (g)",
    den: "Equivalent mass (g eq⁻¹)",
    factor: 1,
    unit: "gram equivalents",
    explain: "Divide the given mass by the equivalent mass.",
  },
  {
    id: "molesMV",
    name: "Moles from molarity (n = MV)",
    section: "MOLARITY",
    definition:
      "Relationship between number of moles, molarity and solution volume.",
    formulaType: "molesMV",
    tex: String.raw`n = M \times V`,
    inputs: [
      { id: "M", label: "Molarity (mol L⁻¹)", hint: "mol/L" },
      { id: "V", label: "Volume of solution (L)", hint: "L" },
    ],
    unit: "mol",
    explain:
      "Multiply molarity by solution volume in litres to calculate the number of moles.",
  },
  {
    id: "gramEqMoles",
    name: "Gram equivalents from moles",
    section: "EQUIVALENT MASS",
    definition:
      "The number of gram equivalents can also be calculated from the number of moles and valency factor.",
    formulaType: "product",
    tex: String.raw`\text{Gram equivalents} = n \times X`,
    inputs: [
      { id: "n", label: "Number of moles", hint: "mol" },
      { id: "X", label: "Valency factor (X)", hint: "dimensionless" },
    ],
    unit: "gram equivalents",
    explain: "Multiply the number of moles by the valency factor.",
  },
];

function getFields(eq: EquationDef): EquationField[] {
  if (eq.formulaType === "frac") {
    return [
      { id: "a", label: eq.num || "Numerator", hint: "" },
      { id: "b", label: eq.den || "Denominator", hint: "" },
    ];
  }
  return eq.inputs || [];
}

function formatNum(n: number): string {
  return Number(n.toPrecision(7)).toString();
}

export default function ConcentrationCalculatorFormula() {
  const searchParams = useSearchParams();
  const initialEq = searchParams.get("eq");
  const initialIndex = useMemo(() => {
    if (!initialEq) return 0;
    const idx = EQUATIONS.findIndex((e) => e.id === initialEq);
    return idx >= 0 ? idx : 0;
  }, [initialEq]);

  const [currentIdx, setCurrentIdx] = useState<number>(initialIndex);
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    value: string;
    unit: string;
    explain: string;
  } | null>(null);

  const eq = EQUATIONS[currentIdx];
  const fields = useMemo(() => getFields(eq), [eq]);

  const handleSelect = (idx: number) => {
    setCurrentIdx(idx);
    setValues({});
    setError(null);
    setResult(null);
  };

  const handleReset = () => {
    setValues({});
    setError(null);
    setResult(null);
  };

  const handleSolve = (e: React.FormEvent) => {
    e.preventDefault();
    const nums = fields.map((f) => {
      const raw = (values[f.id] ?? "").trim();
      return raw === "" ? NaN : Number(raw);
    });

    if (nums.some((x) => !Number.isFinite(x) || x < 0)) {
      setError("Enter a valid non-negative value in every field.");
      setResult(null);
      return;
    }

    let computed = 0;
    let explanation = "";

    if (eq.formulaType === "frac") {
      const [a, b] = nums;
      if (b === 0) {
        setError("The denominator cannot be zero.");
        setResult(null);
        return;
      }
      const factor = eq.factor ?? 1;
      computed = (a / b) * factor;
      explanation = `${a} ÷ ${b}${factor === 1 ? "" : ` × ${factor.toLocaleString("en-US")}`} = ${formatNum(computed)}. ${eq.explain}`;
    } else if (
      eq.formulaType === "mole" ||
      eq.formulaType === "massfraction"
    ) {
      const [a, b] = nums;
      if (a + b === 0) {
        setError("The total cannot be zero.");
        setResult(null);
        return;
      }
      computed = a / (a + b);
      explanation = `${a} ÷ (${a} + ${b}) = ${formatNum(computed)}. ${eq.explain}`;
    } else if (eq.formulaType === "dilution") {
      const [m1, v1, v2] = nums;
      if (v2 === 0) {
        setError("Final volume cannot be zero.");
        setResult(null);
        return;
      }
      computed = (m1 * v1) / v2;
      explanation = `M₂ = (${m1} × ${v1}) ÷ ${v2} = ${formatNum(computed)} M. ${eq.explain}`;
    } else if (eq.formulaType === "mixture") {
      const [m1, v1, m2, v2] = nums;
      if (v1 + v2 === 0) {
        setError("Combined volume cannot be zero.");
        setResult(null);
        return;
      }
      computed = (m1 * v1 + m2 * v2) / (v1 + v2);
      explanation = `(${m1} × ${v1} + ${m2} × ${v2}) ÷ (${v1} + ${v2}) = ${formatNum(computed)} M. ${eq.explain}`;
    } else {
      const [a, b] = nums;
      computed = a * b;
      explanation = `${a} × ${b} = ${formatNum(computed)}. ${eq.explain}`;
    }

    setError(null);
    setResult({
      value: formatNum(computed),
      unit: eq.unit,
      explain: explanation,
    });
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white text-neutral-900 shadow-sm">
      {/* Header matching light 3D model UI */}
      <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50/70 px-5 pb-3 pt-4">
        <div>
          <span className="inline-block rounded border border-neutral-200 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-[#C0222E]">
            {String(currentIdx + 1).padStart(2, "0")} /{" "}
            {String(EQUATIONS.length).padStart(2, "0")} · {eq.section}
          </span>
          <h2 className="mt-1 text-base font-bold tracking-tight text-neutral-900 sm:text-lg">
            Concentration Calculator
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-neutral-500">
          <Calculator className="h-4 w-4 text-[#C0222E]" />
          <span>16 Equations</span>
        </div>
      </div>

      {/* 3-column layout: Equations Sidebar (Left) + Workspace (Center) + Result (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-[272px_minmax(0,1fr)_310px]">
        {/* Left Equations Sidebar */}
        <nav
          aria-label="Concentration equations"
          className="border-b border-neutral-200 bg-neutral-50/50 p-3 lg:border-b-0 lg:border-r"
        >
          <p className="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
            Equations
          </p>
          <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2 lg:grid-cols-1">
            {EQUATIONS.map((item, idx) => {
              const active = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                    active
                      ? "bg-[#C0222E] font-semibold text-white shadow-xs"
                      : "font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                  }`}
                >
                  <span
                    className={`w-4 shrink-0 tabular-nums text-[10px] font-bold ${
                      active ? "text-white/80" : "text-neutral-400"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-snug">{item.name}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <form onSubmit={handleSolve} className="flex flex-col p-6 sm:p-7">
          <h3 className="text-xl font-bold tracking-tight text-neutral-900">
            {eq.name}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">
            {eq.definition}
          </p>

          {/* Formula Card */}
          <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50/80 px-5 py-5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
              Formula
            </p>
            <div className="overflow-x-auto py-2 text-center [&_.katex-display]:!my-0">
              <MathFormula expression={eq.tex} display />
            </div>
          </div>

          {/* Inputs */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.id} className="flex flex-col gap-1.5">
                <label
                  htmlFor={`conc-${field.id}`}
                  className="text-xs font-semibold text-neutral-800"
                >
                  {field.label}
                </label>
                <input
                  id={`conc-${field.id}`}
                  type="text"
                  inputMode="decimal"
                  placeholder={field.hint ? `Enter value (${field.hint})` : "Enter value"}
                  value={values[field.id] ?? ""}
                  onChange={(ev) => {
                    const v = ev.target.value;
                    if (!/^\d*\.?\d*$/.test(v)) return;
                    setValues((prev) => ({
                      ...prev,
                      [field.id]: v,
                    }));
                  }}
                  className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-[#C0222E] focus:outline-none focus:ring-1 focus:ring-[#C0222E]"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-[#C0222E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-colors hover:bg-[#a61d28]"
            >
              Solve
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {error && (
            <p className="mt-3 text-xs font-medium text-[#C0222E]" role="alert">
              {error}
            </p>
          )}

          {eq.note && (
            <div className="mt-4 border-l-2 border-amber-500 bg-amber-50/60 px-3 py-2 text-xs leading-relaxed text-amber-900">
              {eq.note}
            </div>
          )}
        </form>

        {/* Result Side Panel */}
        <aside className="flex flex-col border-t border-neutral-200 bg-neutral-50/40 p-6 lg:border-l lg:border-t-0">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C0222E]">
            Calculated Result
          </p>

          {!result ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-neutral-200 bg-white/70 px-4 py-10 text-center">
              <p className="font-serif text-3xl font-semibold text-[#C0222E]/45">
                =
              </p>
              <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                Enter values and click <strong>Solve</strong> to see the step-by-step answer.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-neutral-200 bg-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                Final Answer
              </p>
              <p className="mt-1.5 break-all text-3xl font-extrabold tracking-tight text-emerald-700">
                {result.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-neutral-600">
                {result.unit}
              </p>

              <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-800">
                  Quick Explanation
                </p>
                <p className="text-xs leading-relaxed text-emerald-950">
                  {result.explain}
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
