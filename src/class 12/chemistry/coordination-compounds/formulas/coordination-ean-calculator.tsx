"use client";

import React, { useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  Block,
  FormulaCard,
  LiveBadge,
} from "../../chemical-kinetics/formulas/formula-ui";

const METALS = [
  ["Sc", 21], ["Ti", 22], ["V", 23], ["Cr", 24], ["Mn", 25],
  ["Fe", 26], ["Co", 27], ["Ni", 28], ["Cu", 29], ["Zn", 30],
  ["Y", 39], ["Zr", 40], ["Nb", 41], ["Mo", 42], ["Ru", 44],
  ["Rh", 45], ["Pd", 46], ["Ag", 47], ["Cd", 48], ["Hf", 72],
  ["Ta", 73], ["W", 74], ["Re", 75], ["Os", 76], ["Ir", 77],
  ["Pt", 78], ["Au", 79], ["Hg", 80],
] as const;

const COMMON_OXIDATION_STATES: Record<string, readonly number[]> = {
  Sc: [3], Ti: [2, 3, 4], V: [2, 3, 4, 5], Cr: [2, 3, 6],
  Mn: [2, 3, 4, 6, 7], Fe: [-2, 0, 2, 3, 6], Co: [-1, 0, 1, 2, 3],
  Ni: [-2, -1, 0, 1, 2, 3, 4], Cu: [1, 2, 3], Zn: [2], Y: [3], Zr: [4],
  Nb: [3, 5], Mo: [2, 3, 4, 5, 6], Ru: [2, 3, 4, 6, 8],
  Rh: [1, 3], Pd: [0, 2, 4], Ag: [1, 2], Cd: [2], Hf: [4], Ta: [5],
  W: [2, 3, 4, 5, 6], Re: [2, 3, 4, 6, 7], Os: [2, 3, 4, 6, 8],
  Ir: [1, 3, 4], Pt: [0, 2, 4], Au: [1, 3], Hg: [1, 2],
};

const LIGANDS = {
  ammonia: { label: "Ammonia, NH₃", formula: "NH₃", charge: 0, denticity: 1 },
  water: { label: "Water, H₂O", formula: "H₂O", charge: 0, denticity: 1 },
  carbonyl: { label: "Carbon monoxide, CO", formula: "CO", charge: 0, denticity: 1 },
  cyanide: { label: "Cyanide, CN⁻", formula: "CN", charge: -1, denticity: 1 },
  chloride: { label: "Chloride, Cl⁻", formula: "Cl", charge: -1, denticity: 1 },
  fluoride: { label: "Fluoride, F⁻", formula: "F", charge: -1, denticity: 1 },
  hydroxide: { label: "Hydroxide, OH⁻", formula: "OH", charge: -1, denticity: 1 },
  en: { label: "Ethylenediamine, en", formula: "en", charge: 0, denticity: 2 },
  oxalate: { label: "Oxalate, C₂O₄²⁻", formula: "C₂O₄", charge: -2, denticity: 2 },
  edta: { label: "EDTA⁴⁻", formula: "EDTA", charge: -4, denticity: 6 },
} as const;

type LigandKey = keyof typeof LIGANDS;
type LigandRow = { id: number; ligand: LigandKey; count: string };

const NOBLE_GAS_ELECTRON_COUNTS = [2, 10, 18, 36, 54, 86, 118];
const fmtOxidationState = (value: number) =>
  value > 0 ? `+${value}` : String(value);

function signed(value: number) {
  return value > 0 ? `+${value}` : String(value);
}

export default function CoordinationEanCalculator() {
  const [metal, setMetal] = useState("Co");
  const [complexCharge, setComplexCharge] = useState("3");
  const [ligands, setLigands] = useState<LigandRow[]>([
    { id: 1, ligand: "ammonia", count: "6" },
  ]);
  const [chargeTouched, setChargeTouched] = useState(false);
  const [countTouched, setCountTouched] = useState<number[]>([]);
  const [nextId, setNextId] = useState(2);

  const selectedMetal = METALS.find(([symbol]) => symbol === metal);
  const metalAtomicNumber = selectedMetal?.[1] ?? 0;
  const parsedCharge = complexCharge.trim() === "" ? NaN : Number(complexCharge);
  const chargeError = !Number.isInteger(parsedCharge)
    ? "Enter the overall complex charge as a whole number."
    : parsedCharge < -12 || parsedCharge > 12
      ? "Use an overall charge from −12 to +12."
      : "";

  const ligandInfo = ligands.map((row) => {
    const count = row.count.trim() === "" ? NaN : Number(row.count);
    const countError = !Number.isInteger(count)
      ? "Enter a whole-number ligand count."
      : count < 1 || count > 12
        ? "Ligand count must be from 1 to 12."
        : "";
    const definition = LIGANDS[row.ligand];
    return {
      ...row,
      countValue: count,
      countError,
      ligandCharge: definition.charge * count,
      donorAtoms: definition.denticity * count,
      definition,
    };
  });

  const hasLigands = ligandInfo.length > 0;
  const inputsValid =
    !chargeError &&
    hasLigands &&
    ligandInfo.every((row) => !row.countError) &&
    metalAtomicNumber > 0;
  const ligandChargeTotal = inputsValid
    ? ligandInfo.reduce((sum, row) => sum + row.ligandCharge, 0)
    : NaN;
  const coordinationNumber = inputsValid
    ? ligandInfo.reduce((sum, row) => sum + row.donorAtoms, 0)
    : NaN;
  const oxidationState = inputsValid
    ? parsedCharge - ligandChargeTotal
    : NaN;
  const ean = inputsValid
    ? metalAtomicNumber - oxidationState + 2 * coordinationNumber
    : NaN;
  const allowedOxidationStates = COMMON_OXIDATION_STATES[metal] ?? [];
  const oxidationStateAllowed = allowedOxidationStates.includes(oxidationState);
  const resultValid = inputsValid && oxidationStateAllowed;
  const resultError = inputsValid && !oxidationStateAllowed
    ? `Calculated ${fmtOxidationState(oxidationState)} is outside the supported oxidation states for ${metal} (${allowedOxidationStates.map(fmtOxidationState).join(", ")}).`
    : "Correct the input values to see the result.";
  const matchesNobleGas = resultValid && NOBLE_GAS_ELECTRON_COUNTS.includes(ean);
  const chargeSuperscript =
    parsedCharge > 0
      ? `${parsedCharge}+`
      : parsedCharge < 0
        ? `${Math.abs(parsedCharge)}−`
        : "";
  const nobleGasName =
    ean === 2 ? "He" : ean === 10 ? "Ne" : ean === 18 ? "Ar" :
    ean === 36 ? "Kr" : ean === 54 ? "Xe" : ean === 86 ? "Rn" :
    ean === 118 ? "Og" : "";

  const addLigand = () => {
    setLigands((current) => [
      ...current,
      { id: nextId, ligand: "chloride", count: "1" },
    ]);
    setNextId((value) => value + 1);
  };

  const reset = () => {
    setMetal("Co");
    setComplexCharge("3");
    setLigands([{ id: 1, ligand: "ammonia", count: "6" }]);
    setChargeTouched(false);
    setCountTouched([]);
    setNextId(2);
  };

  const steps = resultValid
    ? [
        `Oxidation state: ${signed(parsedCharge)} − (${signed(ligandChargeTotal)}) = ${fmtOxidationState(oxidationState)}`,
        `CN: ${ligandInfo.map((row) => `${row.countValue} × ${row.definition.denticity}`).join(" + ")} = ${coordinationNumber} · EAN: ${metalAtomicNumber} − (${fmtOxidationState(oxidationState)}) + 2 × ${coordinationNumber} = ${ean}`,
      ]
    : [];

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Oxidation State, Coordination Number &amp; EAN
        </h1>
        <p className="mt-1 text-sm leading-6 text-neutral-600">
          Enter the complex ion to calculate its oxidation state, coordination
          number, and EAN.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(290px,360px)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-5">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Complex inputs
              </h2>
              <p className="mt-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-center text-sm font-semibold tracking-wide text-neutral-800">
                [{metal}
                {ligandInfo.map((row) => (
                  <React.Fragment key={`preview-${row.id}`}>
                    ({row.definition.formula}){row.countValue > 1 ? row.countValue : ""}
                  </React.Fragment>
                ))}]
                {Number.isInteger(parsedCharge) && parsedCharge !== 0 && (
                  <sup className="ml-0.5 text-xs">{chargeSuperscript}</sup>
                )}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <label
                  htmlFor="ean-metal"
                  className="mb-1.5 block text-sm font-medium text-neutral-800"
                >
                  Central metal
                </label>
                <select
                  id="ean-metal"
                  value={metal}
                  onChange={(event) => setMetal(event.target.value)}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none focus:border-[#C0222E] focus:ring-2 focus:ring-[#C0222E]/15"
                >
                  {METALS.map(([symbol, atomicNumber]) => (
                    <option key={symbol} value={symbol}>
                      {symbol} · Z = {atomicNumber}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="ean-charge"
                  className="mb-1.5 block text-sm font-medium text-neutral-800"
                >
                  Overall complex charge
                </label>
                <input
                  id="ean-charge"
                  type="number"
                  step="1"
                  min="-12"
                  max="12"
                  value={complexCharge}
                  aria-invalid={chargeTouched && Boolean(chargeError)}
                  aria-describedby={chargeTouched && chargeError ? "ean-charge-error" : undefined}
                  onChange={(event) => setComplexCharge(event.target.value)}
                  onBlur={() => setChargeTouched(true)}
                  className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#C0222E]/15 ${chargeTouched && chargeError ? "border-red-400 focus:border-red-500" : "border-neutral-300 focus:border-[#C0222E]"}`}
                />
                {chargeTouched && chargeError && (
                  <p id="ean-charge-error" className="mt-1 text-xs text-red-600">
                    {chargeError}
                  </p>
                )}
                <p className="mt-1 text-xs text-neutral-500">
                  Net charge of the complex ion; omit counterions.
                </p>
              </div>
            </div>

            <div className="border-t border-neutral-100 pt-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-800">Ligands</h3>
                </div>
                <button
                  type="button"
                  onClick={addLigand}
                  disabled={ligands.length >= 6}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-neutral-300 px-2.5 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add ligand
                </button>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-[minmax(0,1fr)_76px_36px] gap-2 px-0.5 text-[11px] font-medium uppercase tracking-wide text-neutral-500">
                  <span>Ligand</span>
                  <span className="text-center">Count</span>
                  <span />
                </div>
                {ligandInfo.map((row) => {
                  const showError = countTouched.includes(row.id) && Boolean(row.countError);
                  return (
                    <div
                      key={row.id}
                      className="grid grid-cols-[minmax(0,1fr)_76px_36px] items-start gap-2"
                    >
                      <div>
                        <label htmlFor={`ligand-type-${row.id}`} className="sr-only">
                          Ligand type
                        </label>
                        <select
                          id={`ligand-type-${row.id}`}
                          value={row.ligand}
                          onChange={(event) =>
                            setLigands((current) =>
                              current.map((item) =>
                                item.id === row.id
                                  ? { ...item, ligand: event.target.value as LigandKey }
                                  : item
                              )
                            )
                          }
                          className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-2.5 text-sm text-neutral-800 outline-none focus:border-[#C0222E] focus:ring-2 focus:ring-[#C0222E]/15"
                        >
                          {Object.entries(LIGANDS).map(([key, ligand]) => (
                            <option key={key} value={key}>
                              {ligand.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor={`ligand-count-${row.id}`} className="sr-only">
                          Number of this ligand
                        </label>
                        <input
                          id={`ligand-count-${row.id}`}
                          type="number"
                          min="1"
                          max="12"
                          step="1"
                          value={row.count}
                          aria-invalid={showError}
                          aria-describedby={showError ? `ligand-count-error-${row.id}` : undefined}
                          onChange={(event) =>
                            setLigands((current) =>
                              current.map((item) =>
                                item.id === row.id
                                  ? { ...item, count: event.target.value }
                                  : item
                              )
                            )
                          }
                          onBlur={() =>
                            setCountTouched((current) =>
                              current.includes(row.id) ? current : [...current, row.id]
                            )
                          }
                          className={`w-full rounded-lg border bg-white px-2 py-2.5 text-center text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#C0222E]/15 ${showError ? "border-red-400 focus:border-red-500" : "border-neutral-300 focus:border-[#C0222E]"}`}
                        />
                        {showError && (
                          <p id={`ligand-count-error-${row.id}`} className="mt-1 text-xs text-red-600">
                            {row.countError}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${row.definition.label}`}
                        title="Remove ligand"
                        disabled={ligands.length === 1}
                        onClick={() => {
                          setLigands((current) => current.filter((item) => item.id !== row.id));
                          setCountTouched((current) => current.filter((id) => id !== row.id));
                        }}
                        className="flex h-10 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
              {ligands.length >= 6 && (
                <p className="mt-2 text-xs text-neutral-500">
                  Up to six ligand types can be entered.
                </p>
              )}
            </div>

            <div className="text-xs leading-5 text-neutral-500">
              Ligand denticity is included automatically (en = 2, EDTA = 6).
            </div>

            <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-500">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 font-semibold text-neutral-700 hover:text-[#C0222E]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset example
              </button>
            </div>
          </div>
        </section>

        <div className="min-w-0 space-y-5">
          <FormulaCard
            accent="#C0222E"
            badge={
              <LiveBadge
                value={resultValid ? String(ean) : "Check inputs"}
                unit={resultValid ? "electrons" : ""}
                accent={resultValid ? "#059669" : "#C0222E"}
              />
            }
          >
            <Block
              tex={String.raw`\mathrm{EAN} = Z - \text{oxidation state} + 2(\mathrm{CN})`}
            />
            <div className="mx-auto h-px w-24 bg-neutral-200" />
            {resultValid ? (
              <Block
                tex={String.raw`\mathrm{EAN} = ${metalAtomicNumber} - (${fmtOxidationState(oxidationState)}) + 2(${coordinationNumber}) = \mathbf{${ean}}`}
              />
            ) : (
              <p className="py-2 text-sm font-semibold text-[#C0222E]">
                {resultError}
              </p>
            )}
          </FormulaCard>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Metal oxidation state", value: resultValid ? fmtOxidationState(oxidationState) : "—" },
              { label: "Coordination number", value: resultValid ? String(coordinationNumber) : "—" },
              { label: "Effective atomic number", value: resultValid ? String(ean) : "—" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-neutral-200 bg-white px-4 py-3">
                <p className="text-xs leading-5 text-neutral-500">{item.label}</p>
                <p className="mt-1 text-xl font-semibold tabular-nums text-neutral-900">{item.value}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Calculation
            </h2>
            {resultValid ? (
              <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-6 text-neutral-700">
                {steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            ) : (
              <p className="text-sm leading-6 text-neutral-600">{resultError}</p>
            )}
          </section>
          {resultValid && (
            <p className="text-xs text-neutral-500">
              {matchesNobleGas
                ? `EAN ${ean} matches the electron count of ${nobleGasName}.`
                : "An EAN need not match a noble-gas electron count."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
