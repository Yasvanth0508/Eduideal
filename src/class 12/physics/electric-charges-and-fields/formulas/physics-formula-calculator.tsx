"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { Block, FormulaCard, LiveBadge } from "../../../chemistry/chemical-kinetics/formulas/formula-ui";

type Mode = "quantisation" | "coulomb" | "field" | "dielectric" | "dipole" | "dipoleField" | "torque" | "flux" | "gauss";
type Target = string;
type Field = { key: string; label: string; symbol: string; unit: string; min?: number; max?: number; integer?: boolean };
type UnitOption = { label: string; factor: number };

const EPS0 = 8.8541878128e-12;
const K0 = 8.9875517923e9;
const E_CHARGE = 1.602176634e-19;
const UNIT_OPTIONS: Record<string, UnitOption[]> = {
  charge: [{ label: "C", factor: 1 }, { label: "mC", factor: 1e-3 }, { label: "μC", factor: 1e-6 }, { label: "nC", factor: 1e-9 }, { label: "pC", factor: 1e-12 }],
  length: [{ label: "m", factor: 1 }, { label: "cm", factor: 1e-2 }, { label: "mm", factor: 1e-3 }, { label: "km", factor: 1e3 }, { label: "μm", factor: 1e-6 }, { label: "nm", factor: 1e-9 }],
  area: [{ label: "m²", factor: 1 }, { label: "cm²", factor: 1e-4 }, { label: "mm²", factor: 1e-6 }],
  force: [{ label: "N", factor: 1 }, { label: "mN", factor: 1e-3 }, { label: "μN", factor: 1e-6 }],
  field: [{ label: "N/C", factor: 1 }, { label: "kN/C", factor: 1e3 }],
  dipole: [{ label: "C m", factor: 1 }, { label: "D", factor: 3.33564e-30 }],
};

function unitOptions(field: Field): UnitOption[] {
  if (["q", "q1", "q2"].includes(field.key)) return UNIT_OPTIONS.charge;
  if (["r", "R", "x", "a", "d"].includes(field.key)) return UNIT_OPTIONS.length;
  if (field.key === "A") return UNIT_OPTIONS.area;
  if (["F", "F0", "Fm", "tau"].includes(field.key)) return UNIT_OPTIONS.force;
  if (field.key === "E") return UNIT_OPTIONS.field;
  if (field.key === "p") return UNIT_OPTIONS.dipole;
  return [{ label: field.unit, factor: 1 }];
}

const CONFIG: Record<Mode, { title: string; description: string; targets: Target[]; fields: Record<string, Field>; formula: (target: string) => string }> = {
  quantisation: {
    title: "Charge Quantisation",
    description: "Find any one quantity in q = ne.",
    targets: ["q", "n", "e"],
    fields: {
      q: { key: "q", label: "Charge", symbol: "q", unit: "C" },
      n: { key: "n", label: "Number of elementary charges", symbol: "n", unit: "integer", integer: true },
      e: { key: "e", label: "Elementary charge", symbol: "e", unit: "C", min: 0 },
    },
    formula: (t) => t === "q" ? String.raw`q = ne` : t === "n" ? String.raw`n = \frac{q}{e}` : String.raw`e = \frac{q}{n}`,
  },
  coulomb: {
    title: "Coulomb's Law",
    description: "Find force magnitude or any one input in F = k|q₁q₂|/r².",
    targets: ["F", "q1", "q2", "r", "k"],
    fields: {
      F: { key: "F", label: "Force magnitude", symbol: "F", unit: "N", min: 0 },
      q1: { key: "q1", label: "Charge 1", symbol: "q₁", unit: "C" }, q2: { key: "q2", label: "Charge 2", symbol: "q₂", unit: "C" },
      r: { key: "r", label: "Separation", symbol: "r", unit: "m", min: 0 }, k: { key: "k", label: "Coulomb constant", symbol: "k", unit: "N m² C⁻²", min: 0 },
    }, formula: (t) => ({ F: String.raw`F = \frac{k|q_1q_2|}{r^2}`, q1: String.raw`|q_1| = \frac{Fr^2}{k|q_2|}`, q2: String.raw`|q_2| = \frac{Fr^2}{k|q_1|}`, r: String.raw`r = \sqrt{\frac{k|q_1q_2|}{F}}`, k: String.raw`k = \frac{Fr^2}{|q_1q_2|}` }[t] || ""),
  },
  field: {
    title: "Electric Field of a Point Charge",
    description: "Find any one quantity in E = k|q|/r².", targets: ["E", "q", "r", "k"],
    fields: { E: { key: "E", label: "Field magnitude", symbol: "E", unit: "N C⁻¹", min: 0 }, q: { key: "q", label: "Charge magnitude", symbol: "q", unit: "C", min: 0 }, r: { key: "r", label: "Distance", symbol: "r", unit: "m", min: 0 }, k: { key: "k", label: "Coulomb constant", symbol: "k", unit: "N m² C⁻²", min: 0 } }, formula: (t) => ({ E: String.raw`E = \frac{k|q|}{r^2}`, q: String.raw`|q| = \frac{Er^2}{k}`, r: String.raw`r = \sqrt{\frac{k|q|}{E}}`, k: String.raw`k = \frac{Er^2}{|q|}` }[t] || ""),
  },
  dielectric: {
    title: "Dielectric Constant",
    description: "Find any one quantity in K = F₀/Fₘ = ε/ε₀.", targets: ["K", "F0", "Fm"],
    fields: { K: { key: "K", label: "Relative permittivity", symbol: "K", unit: "dimensionless", min: 0 }, F0: { key: "F0", label: "Force in vacuum", symbol: "F₀", unit: "N", min: 0 }, Fm: { key: "Fm", label: "Force in medium", symbol: "Fₘ", unit: "N", min: 0 } }, formula: (t) => ({ K: String.raw`K = \frac{F_0}{F_m}`, F0: String.raw`F_0 = KF_m`, Fm: String.raw`F_m = \frac{F_0}{K}` }[t] || ""),
  },
  dipole: {
    title: "Electric Dipole Moment",
    description: "Find any one quantity in p = qd, where d is charge separation.", targets: ["p", "q", "d"],
    fields: { p: { key: "p", label: "Dipole moment magnitude", symbol: "p", unit: "C m", min: 0 }, q: { key: "q", label: "Charge magnitude", symbol: "q", unit: "C", min: 0 }, d: { key: "d", label: "Charge separation", symbol: "d", unit: "m", min: 0 } }, formula: (t) => ({ p: String.raw`p = qd`, q: String.raw`q = \frac{p}{d}`, d: String.raw`d = \frac{p}{q}` }[t] || ""),
  },
  dipoleField: {
    title: "Exact Dipole Field",
    description: "Calculate the exact axial or equatorial dipole-field magnitude.", targets: ["E", "p", "k"],
    fields: { E: { key: "E", label: "Field magnitude", symbol: "E", unit: "N C⁻¹", min: 0 }, p: { key: "p", label: "Dipole moment magnitude", symbol: "p", unit: "C m", min: 0 }, x: { key: "x", label: "Distance from centre", symbol: "x", unit: "m", min: 0 }, a: { key: "a", label: "Half separation", symbol: "a", unit: "m", min: 0 }, k: { key: "k", label: "Coulomb constant", symbol: "k", unit: "N m² C⁻²", min: 0 } }, formula: () => String.raw`Select axial or equatorial geometry`,
  },
  torque: {
    title: "Dipole Torque",
    description: "Find any one quantity in τ = pE sinθ.", targets: ["tau", "p", "E", "theta"],
    fields: { tau: { key: "tau", label: "Torque magnitude", symbol: "τ", unit: "N m", min: 0 }, p: { key: "p", label: "Dipole moment", symbol: "p", unit: "C m", min: 0 }, E: { key: "E", label: "Electric field", symbol: "E", unit: "N C⁻¹", min: 0 }, theta: { key: "theta", label: "Angle", symbol: "θ", unit: "degrees", min: 0, max: 180 } }, formula: (t) => ({ tau: String.raw`\tau = pE\sin\theta`, p: String.raw`p = \frac{\tau}{E\sin\theta}`, E: String.raw`E = \frac{\tau}{p\sin\theta}`, theta: String.raw`\theta = \sin^{-1}\left(\frac{\tau}{pE}\right)` }[t] || ""),
  },
  flux: {
    title: "Electric Flux",
    description: "Find any one quantity in Φ = EA cosθ.", targets: ["Phi", "E", "A", "theta"],
    fields: { Phi: { key: "Phi", label: "Electric flux", symbol: "Φ", unit: "N m² C⁻¹" }, E: { key: "E", label: "Field magnitude", symbol: "E", unit: "N C⁻¹", min: 0 }, A: { key: "A", label: "Area", symbol: "A", unit: "m²", min: 0 }, theta: { key: "theta", label: "Angle to area vector", symbol: "θ", unit: "degrees", min: 0, max: 180 } }, formula: (t) => ({ Phi: String.raw`\Phi = EA\cos\theta`, E: String.raw`E = \frac{\Phi}{A\cos\theta}`, A: String.raw`A = \frac{\Phi}{E\cos\theta}`, theta: String.raw`\theta = \cos^{-1}\left(\frac{\Phi}{EA}\right)` }[t] || ""),
  },
  gauss: {
    title: "Gauss-Law Applications",
    description: "Choose a symmetric charge distribution and calculate its electric field.", targets: ["E"],
    fields: { E: { key: "E", label: "Electric field magnitude", symbol: "E", unit: "N C⁻¹", min: 0 }, source: { key: "source", label: "Source charge parameter", symbol: "source", unit: "varies", min: 0 }, r: { key: "r", label: "Distance", symbol: "r", unit: "m", min: 0 }, R: { key: "R", label: "Sphere radius", symbol: "R", unit: "m", min: 0 }, eps: { key: "eps", label: "Permittivity", symbol: "ε", unit: "F m⁻¹", min: 0 } }, formula: () => "Choose a distribution and enter its parameters",
  },
};

function parse(value: string) { return value.trim() === "" ? NaN : Number(value); }
function finitePositive(value: number) { return Number.isFinite(value) && value > 0; }
function fmt(value: number) { return Number(value.toPrecision(6)).toString(); }

export function PhysicsFormulaCalculator({ mode }: { mode: Mode }) {
  const config = CONFIG[mode];
  const [target, setTarget] = useState(config.targets[0]);
  const [geometry, setGeometry] = useState<"axial" | "equatorial">("axial");
  const [gaussType, setGaussType] = useState<"line" | "sheet" | "shell" | "solid">("line");
  const [values, setValues] = useState<Record<string, string>>({ e: String(E_CHARGE), k: String(K0), eps: String(EPS0), theta: "0", source: "1e-9", r: "1", R: "1", a: "0.1", x: "1" });
  const [units, setUnits] = useState<Record<string, string>>({});
  const update = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const updateUnit = (key: string, unit: string) => setUnits((current) => ({ ...current, [key]: unit }));

  const fields = useMemo(() => {
    if (mode === "dipoleField") return Object.values(config.fields).filter((field) => field.key !== target);
    if (mode === "gauss") {
      const base = config.fields;
      return [base.E, base.source, ...(gaussType === "solid" ? [base.R] : []), ...(gaussType !== "sheet" ? [base.r] : []), base.eps].filter((field) => field.key !== target);
    }
    return Object.values(config.fields).filter((field) => field.key !== target);
  }, [config.fields, gaussType, mode, target]);

  const calculation = useMemo(() => {
    const v = (key: string) => {
      const raw = parse(values[key] || "");
      const field = config.fields[key];
      const selected = units[key] || field?.unit;
      const option = field && unitOptions(field).find((item) => item.label === selected);
      return raw * (option?.factor ?? 1);
    };
    const get = (key: string) => v(key);
    let result = NaN;
    let error = "";
    let formula = config.formula(target);
    if (mode === "quantisation") { if (target === "q") result = get("n") * get("e"); else if (target === "n") result = get("q") / get("e"); else result = get("q") / get("n"); if (!Number.isFinite(result)) error = "Enter valid values; e and n cannot be zero."; if (target === "n" && Number.isFinite(result) && !Number.isInteger(result)) error = "q/e must be an integer for charge quantisation."; }
    else if (mode === "coulomb") { const q1 = get("q1"), q2 = get("q2"), r = get("r"), k = get("k"), F = get("F"); if (target === "F") result = k * Math.abs(q1 * q2) / (r * r); else if (target === "q1") result = F * r * r / (k * Math.abs(q2)); else if (target === "q2") result = F * r * r / (k * Math.abs(q1)); else if (target === "r") result = Math.sqrt(k * Math.abs(q1 * q2) / F); else result = F * r * r / Math.abs(q1 * q2); if (![r, k].every(finitePositive) || (target !== "q1" && !finitePositive(Math.abs(q1))) || (target !== "q2" && !finitePositive(Math.abs(q2))) || (target !== "F" && !finitePositive(F)) || !Number.isFinite(result)) error = "Charges, distance, k, and force must be finite; denominators cannot be zero."; }
    else if (mode === "field") { const q = get("q"), r = get("r"), k = get("k"), E = get("E"); if (target === "E") result = k * Math.abs(q) / (r * r); else if (target === "q") result = E * r * r / k; else if (target === "r") result = Math.sqrt(k * Math.abs(q) / E); else result = E * r * r / Math.abs(q); if (![r, k].every(finitePositive) || (target !== "q" && !finitePositive(Math.abs(q))) || (target !== "E" && !finitePositive(E)) || !Number.isFinite(result)) error = "Charge, distance, k, and field must be finite; denominators cannot be zero."; }
    else if (mode === "dielectric") { const K = get("K"), F0 = get("F0"), Fm = get("Fm"); result = target === "K" ? F0 / Fm : target === "F0" ? K * Fm : F0 / K; if (![K, F0, Fm].filter((_, i) => ["K", "F0", "Fm"][i] !== target).every(finitePositive) || !Number.isFinite(result)) error = "Forces and K must be finite and positive; the denominator cannot be zero."; }
    else if (mode === "dipole") { const p = get("p"), q = get("q"), d = get("d"); result = target === "p" ? q * d : target === "q" ? p / d : p / q; if (![p, q, d].filter((_, i) => ["p", "q", "d"][i] !== target).every(finitePositive) || !Number.isFinite(result)) error = "p, q, and separation must be finite and positive."; }
    else if (mode === "dipoleField") { const p = get("p"), x = get("x"), a = get("a"), k = get("k"), E = get("E"); if (geometry === "axial") { if (target === "E") result = 2 * k * p * x / Math.pow(x * x - a * a, 2); else if (target === "p") result = E * Math.pow(x * x - a * a, 2) / (2 * k * x); else if (target === "k") result = E * Math.pow(x * x - a * a, 2) / (2 * p * x); } else { if (target === "E") result = k * p / Math.pow(x * x + a * a, 1.5); else if (target === "p") result = E * Math.pow(x * x + a * a, 1.5) / k; else if (target === "k") result = E * Math.pow(x * x + a * a, 1.5) / p; } if (![p, x, a, k].filter((_, i) => ["p", "x", "a", "k"][i] !== target).every(finitePositive) || (geometry === "axial" && x <= a) || !Number.isFinite(result)) error = geometry === "axial" ? "Use positive p, k, x, a with x > a." : "Use positive p, k, x, and a."; }
    else if (mode === "torque") { const tau = get("tau"), p = get("p"), E = get("E"), theta = get("theta"), s = Math.sin(theta * Math.PI / 180); if (target === "tau") result = p * E * s; else if (target === "p") result = tau / (E * s); else if (target === "E") result = tau / (p * s); else { const ratio = tau / (p * E); result = Math.asin(ratio) * 180 / Math.PI; } if (![p, E].filter((_, i) => ["p", "E"][i] !== target).every(finitePositive) || theta < 0 || theta > 180 || (target !== "theta" && tau < 0) || (target === "p" || target === "E") && s === 0 || (target === "theta" && (tau < 0 || tau > p * E)) || !Number.isFinite(result)) error = "Use p, E > 0, an angle from 0° to 180°, and torque cannot exceed pE."; }
    else if (mode === "flux") { const Phi = get("Phi"), E = get("E"), A = get("A"), theta = get("theta"), c = Math.cos(theta * Math.PI / 180); if (target === "Phi") result = E * A * c; else if (target === "E") result = Phi / (A * c); else if (target === "A") result = Phi / (E * c); else result = Math.acos(Phi / (E * A)) * 180 / Math.PI; if (![E, A].filter((_, i) => ["E", "A"][i] !== target).every(finitePositive) || theta < 0 || theta > 180 || (target !== "theta" && Math.abs(Phi) > E * A) || (target === "E" || target === "A") && c === 0 || !Number.isFinite(result)) error = "Use positive E and area, angle 0°–180°, and |Φ| ≤ EA."; }
    else if (mode === "gauss") { const source = get("source"), r = get("r"), R = get("R"), eps = get("eps") || EPS0; if (target === "E") { if (gaussType === "line") result = source / (2 * Math.PI * eps * r); else if (gaussType === "sheet") result = source / (2 * eps); else if (gaussType === "shell") result = r >= R ? source / (4 * Math.PI * eps * r * r) : 0; else result = r >= R ? source / (4 * Math.PI * eps * r * r) : source * r / (4 * Math.PI * eps * R * R * R); } if (![source, eps].every(finitePositive) || (gaussType !== "sheet" && !finitePositive(r)) || (gaussType === "solid" && !finitePositive(R)) || (gaussType === "shell" && (!finitePositive(R) || r < 0)) || !Number.isFinite(result)) error = "Use positive charge density/charge, permittivity, and valid geometry dimensions."; formula = gaussType === "line" ? String.raw`E = \frac{\lambda}{2\pi\varepsilon r}` : gaussType === "sheet" ? String.raw`E = \frac{\sigma}{2\varepsilon}` : gaussType === "shell" ? String.raw`E = \frac{kQ}{r^2}\ (outside),\quad E=0\ (inside)` : String.raw`E = \frac{kQr}{R^3}\ (inside),\quad E=\frac{kQ}{r^2}\ (outside)`; }
    if (mode === "dipoleField") formula = geometry === "axial" ? String.raw`E = \frac{2kpx}{(x^2-a^2)^2}` : String.raw`E = \frac{kp}{(x^2+a^2)^{3/2}}`;
    const knownValues = fields.filter((field) => field.key !== target).map((field) => `${field.symbol} = ${fmt(get(field.key))} ${field.unit}`).join(", ");
    const symbol = config.fields[target].symbol;
    const substitutionTex = error || !Number.isFinite(result) ? "" : mode === "quantisation"
      ? target === "q" ? String.raw`q = (${fmt(get("n"))})(${fmt(get("e"))}) = ${fmt(result)}\;\mathrm{C}` : target === "n" ? String.raw`n = \frac{${fmt(get("q"))}}{${fmt(get("e"))}} = ${fmt(result)}` : String.raw`e = \frac{${fmt(get("q"))}}{${fmt(get("n"))}} = ${fmt(result)}\;\mathrm{C}`
      : mode === "coulomb" && target === "F" ? String.raw`F = \frac{(${fmt(get("k"))})|(${fmt(get("q1"))})(${fmt(get("q2"))})|}{(${fmt(get("r"))})^2} = ${fmt(result)}\;\mathrm{N}`
      : mode === "field" && target === "E" ? String.raw`E = \frac{(${fmt(get("k"))})(${fmt(get("q"))})}{(${fmt(get("r"))})^2} = ${fmt(result)}\;\mathrm{N\,C^{-1}}`
      : mode === "dielectric" && target === "K" ? String.raw`K = \frac{${fmt(get("F0"))}}{${fmt(get("Fm"))}} = ${fmt(result)}`
      : mode === "dipole" && target === "p" ? String.raw`p = (${fmt(get("q"))})(${fmt(get("d"))}) = ${fmt(result)}\;\mathrm{C\,m}`
      : mode === "torque" && target === "tau" ? String.raw`\tau = (${fmt(get("p"))})(${fmt(get("E"))})\sin(${fmt(get("theta"))}^{\circ}) = ${fmt(result)}\;\mathrm{N\,m}`
      : mode === "flux" && target === "Phi" ? String.raw`\Phi = (${fmt(get("E"))})(${fmt(get("A"))})\cos(${fmt(get("theta"))}^{\circ}) = ${fmt(result)}\;\mathrm{N\,m^2\,C^{-1}}`
      : String.raw`${symbol} = ${fmt(result)}\;\mathrm{${config.fields[target].unit}}`;
    const steps = error || !Number.isFinite(result) ? [] : [
      `Use the governing relation: ${formula}.`,
      `Substitute the known SI values: ${knownValues}.`,
      `Evaluate the expression for ${config.fields[target].symbol}.`,
      `Result: ${config.fields[target].symbol} = ${fmt(result)} ${config.fields[target].unit}.`,
    ];
    return { result, error, formula, steps, substitutionTex };
  }, [config, fields, geometry, gaussType, mode, target, units, values]);

  const targetField = config.fields[target];
  const targetUnitOptions = unitOptions(targetField);
  const targetUnit = units[target] || targetUnitOptions[0].label;
  const targetUnitFactor = targetUnitOptions.find((option) => option.label === targetUnit)?.factor ?? 1;
  const displayedResult = calculation.result / targetUnitFactor;
  const inputFields = fields.filter((field) => field.key !== target);
  if (mode === "dipoleField" && target === "x") return null;
  return <div className="w-full space-y-5">
    <header className="border-b border-neutral-200 pb-4"><h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">{config.title}</h1><p className="mt-1 text-sm leading-6 text-neutral-600">{config.description}</p></header>
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4"><div className="space-y-5"><h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Find</h2>
        {mode === "dipoleField" && <div><label className="mb-1.5 block text-sm font-medium text-neutral-800">Geometry</label><div className="relative"><select value={geometry} onChange={(e) => setGeometry(e.target.value as typeof geometry)} className="w-full appearance-none rounded-lg border border-neutral-300 bg-white px-3 py-2.5 pr-9 text-sm"><option value="axial">Axial line</option><option value="equatorial">Equatorial line</option></select><ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"/></div></div>}
        {mode === "gauss" && <div><label className="mb-1.5 block text-sm font-medium text-neutral-800">Distribution</label><div className="relative"><select value={gaussType} onChange={(e) => setGaussType(e.target.value as typeof gaussType)} className="w-full appearance-none rounded-lg border border-neutral-300 bg-white px-3 py-2.5 pr-9 text-sm"><option value="line">Infinite line charge</option><option value="sheet">Infinite plane sheet</option><option value="shell">Spherical shell</option><option value="solid">Uniform solid sphere</option></select><ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"/></div></div>}
        <div><label className="mb-1.5 block text-sm font-medium text-neutral-800">Target quantity</label><div className="relative"><select value={target} onChange={(e) => setTarget(e.target.value)} className="w-full appearance-none rounded-lg border border-neutral-300 bg-white px-3 py-2.5 pr-9 text-sm">{config.targets.map((key) => <option key={key} value={key}>{config.fields[key]?.label || key}</option>)}</select><ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"/></div>{targetUnitOptions.length > 1 && <div className="relative mt-2"><select aria-label="Result unit" value={targetUnit} onChange={(e) => updateUnit(target, e.target.value)} className="w-full appearance-none rounded-lg border border-neutral-300 bg-white px-3 py-2 pr-9 text-xs text-neutral-600">{targetUnitOptions.map((option) => <option key={option.label} value={option.label}>{option.label}</option>)}</select><ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"/></div>}</div>
        {inputFields.map((field) => { const options = unitOptions(field); const selectedUnit = units[field.key] || options[0].label; return <div key={field.key}><label htmlFor={`${mode}-${field.key}`} className="mb-1.5 block text-sm font-medium text-neutral-800">{field.label} <span className="text-xs text-neutral-500">({field.symbol})</span></label><div className="grid h-11 w-full grid-cols-[minmax(0,1fr)_64px] overflow-hidden rounded-lg border border-neutral-300 bg-white focus-within:border-neutral-500 focus-within:ring-1 focus-within:ring-neutral-200"><input id={`${mode}-${field.key}`} type="number" step="any" min={field.min} max={field.max} value={values[field.key] ?? ""} onChange={(e) => update(field.key, e.target.value)} className="min-w-0 w-full border-0 bg-transparent px-3 text-sm outline-none focus:ring-0"/>{options.length > 1 ? <div className="relative h-full border-l border-neutral-200 bg-neutral-50"><select aria-label={`${field.label} unit`} value={selectedUnit} onChange={(e) => updateUnit(field.key, e.target.value)} className="h-full w-full appearance-none border-0 bg-transparent px-0 pr-0 text-center text-xs text-neutral-700 outline-none focus:ring-0">{options.map((option) => <option key={option.label} value={option.label}>{option.label}</option>)}</select><ChevronDown aria-hidden className="pointer-events-none absolute right-1.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500"/></div> : <span className="flex items-center justify-center border-l border-neutral-200 bg-neutral-50 px-1 text-center text-xs text-neutral-500">{field.unit}</span>}</div></div>; })}
        <button type="button" onClick={() => { setValues({ e: String(E_CHARGE), k: String(K0), eps: String(EPS0), theta: "0", source: "1e-9", r: "1", R: "1", a: "0.1", x: "1" }); setUnits({}); setTarget(config.targets[0]); }} className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#C0222E]"><RotateCcw className="h-3.5 w-3.5"/>Reset</button>
      </div></section>
      <div className="min-w-0 space-y-4"><FormulaCard accent="#C0222E" badge={<LiveBadge value={calculation.error ? "Check inputs" : fmt(displayedResult)} unit={calculation.error ? "" : targetUnit} accent={calculation.error ? "#C0222E" : "#059669"}/> }><Block tex={calculation.formula}/><div className="mx-auto h-px w-24 bg-neutral-200"/>{calculation.error ? <p className="py-2 text-sm font-semibold text-[#C0222E]">{calculation.error}</p> : <Block tex={calculation.substitutionTex}/>}</FormulaCard>{calculation.steps.length > 0 && <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5"><h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">Step-by-step calculation</h2><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">{calculation.steps.map((step) => <li key={step}>{step}</li>)}</ol></section>}<section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5"><h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">Symbols and units</h2><div className="grid gap-2 sm:grid-cols-2">{Object.values(config.fields).filter((field) => !["source","r","R","eps"].includes(field.key) || mode === "gauss").map((field) => <div key={field.key} className="text-sm text-neutral-700"><span className="font-semibold text-neutral-900">{field.symbol}</span> — {field.label}; unit: {field.unit}</div>)}</div></section></div>
    </div>
  </div>;
}
