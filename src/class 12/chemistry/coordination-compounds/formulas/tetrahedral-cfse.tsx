"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  Block,
  FormulaCard,
  LiveBadge,
} from "../../chemical-kinetics/formulas/formula-ui";

function orbitalOccupancy(electrons: number, orbitals: number) {
  const occupancy = Array.from({ length: orbitals }, () => 0);
  for (let electron = 0; electron < electrons; electron += 1) {
    occupancy[electron % orbitals] += 1;
  }
  return occupancy;
}

function fmt(value: number) {
  if (value !== 0 && (Math.abs(value) < 0.001 || Math.abs(value) >= 1e12)) {
    return value.toExponential(3);
  }
  return Number(value.toFixed(3)).toString();
}

export default function TetrahedralCfse() {
  const [dElectrons, setDElectrons] = useState(6);
  const [delta, setDelta] = useState("80");
  const [deltaTouched, setDeltaTouched] = useState(false);

  const parsedDelta = delta.trim() === "" ? NaN : Number(delta);
  const deltaInputError =
    delta.trim() === ""
      ? "Enter Δt."
      : !Number.isFinite(parsedDelta)
        ? "Enter a finite numeric value."
        : parsedDelta <= 0
          ? "Δt must be greater than zero."
          : "";

  const occupancy = useMemo(() => {
    let e = 0;
    let t2 = 0;

    if (dElectrons <= 2) {
      e = dElectrons;
    } else if (dElectrons <= 5) {
      e = 2;
      t2 = dElectrons - 2;
    } else if (dElectrons <= 7) {
      e = dElectrons - 3;
      t2 = 3;
    } else {
      e = 4;
      t2 = dElectrons - 4;
    }

    return {
      e,
      t2,
      eOrbitals: orbitalOccupancy(e, 2),
      t2Orbitals: orbitalOccupancy(t2, 3),
    };
  }, [dElectrons]);

  const coefficient = 0.4 * occupancy.t2 - 0.6 * occupancy.e;
  const cfse = Number.isFinite(parsedDelta) ? coefficient * parsedDelta : NaN;
  const rangeError = !Number.isFinite(cfse)
    ? "This value is too large to calculate safely."
    : coefficient !== 0 && parsedDelta > 0 && cfse === 0
      ? "This value is too small to represent accurately."
      : "";
  const deltaError = deltaInputError || rangeError;
  const valid = !deltaError;

  const reset = () => {
    setDElectrons(6);
    setDelta("80");
    setDeltaTouched(false);
  };

  const orbitalRow = (label: React.ReactNode, orbitals: number[]) => (
    <div className="flex items-center gap-3">
      <span className="w-10 shrink-0 text-sm font-semibold text-neutral-700">
        {label}
      </span>
      <div className="flex gap-1.5">
        {orbitals.map((electrons, index) => (
          <div
            key={`${index}-${electrons}`}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-300 bg-white text-sm font-semibold text-neutral-900"
            aria-label={`${electrons} electrons in orbital ${index + 1}`}
          >
            {electrons === 2 ? "↑↓" : electrons === 1 ? "↑" : ""}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Tetrahedral CFSE
        </h1>
        <p className="mt-1 text-sm leading-6 text-neutral-600">
          Set the d-electron count and Δ<sub>t</sub> to calculate tetrahedral CFSE.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Inputs
            </h2>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="tetra-cfse-d-count" className="text-sm font-medium text-neutral-800">
                  d-electron count
                </label>
                <span className="rounded-md bg-neutral-100 px-2.5 py-1 text-sm font-semibold tabular-nums text-neutral-900">
                  d<sup>{dElectrons}</sup>
                </span>
              </div>
              <input
                id="tetra-cfse-d-count"
                type="range"
                min="0"
                max="10"
                step="1"
                value={dElectrons}
                onChange={(event) => setDElectrons(Number(event.target.value))}
                className="w-full cursor-pointer accent-[#C0222E]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-neutral-500">
                {Array.from({ length: 11 }, (_, index) => <span key={index}>{index}</span>)}
              </div>
            </div>

            <div>
              <label htmlFor="tetra-cfse-delta" className="mb-1.5 block text-sm font-medium text-neutral-800">
                Tetrahedral splitting energy, Δ<sub>t</sub>
              </label>
              <div className={`flex items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-[#C0222E]/15 ${deltaTouched && deltaError ? "border-red-400 focus-within:border-red-500" : "border-neutral-300 focus-within:border-[#C0222E]"}`}>
                <input
                  id="tetra-cfse-delta"
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={delta}
                  aria-invalid={deltaTouched && Boolean(deltaError)}
                  aria-describedby={deltaTouched && deltaError ? "tetra-cfse-delta-error" : undefined}
                  onChange={(event) => setDelta(event.target.value)}
                  onBlur={() => setDeltaTouched(true)}
                  className="min-w-0 flex-1 rounded-l-lg bg-transparent px-3 py-2.5 text-sm text-neutral-900 outline-none"
                />
                <span className="pr-3 text-xs text-neutral-500">kJ mol⁻¹</span>
              </div>
              {deltaTouched && deltaError && (
                <p id="tetra-cfse-delta-error" className="mt-1 text-xs text-red-600">
                  {deltaError}
                </p>
              )}
            </div>

            <p className="text-xs leading-5 text-neutral-500">
              Tetrahedral complexes are treated as high spin because Δ<sub>t</sub> is usually too small to cause pairing.
            </p>

            <div className="flex justify-end border-t border-neutral-100 pt-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#C0222E]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        </section>

        <div className="min-w-0 space-y-4">
          <FormulaCard
            accent="#C0222E"
            badge={
              <LiveBadge
                value={valid ? fmt(cfse) : "Check Δt"}
                unit={valid ? "kJ mol⁻¹" : ""}
                accent={valid ? "#059669" : "#C0222E"}
              />
            }
          >
            <Block
              tex={String.raw`\mathrm{CFSE}_{t} = [0.4n(t_2) - 0.6n(e)]\Delta_t`}
            />
            <div className="mx-auto h-px w-24 bg-neutral-200" />
            {valid ? (
              <Block
                tex={String.raw`\mathrm{CFSE}_{t} = [0.4(${occupancy.t2}) - 0.6(${occupancy.e})](${fmt(parsedDelta)}) = \mathbf{${fmt(cfse)}\ \mathrm{kJ\ mol^{-1}}}`}
              />
            ) : (
              <p className="py-2 text-sm font-semibold text-[#C0222E]">{deltaError}</p>
            )}
          </FormulaCard>

          <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Tetrahedral orbital filling
            </h2>
            <div className="space-y-3">
              {orbitalRow(<>e</>, occupancy.eOrbitals)}
              {orbitalRow(<>t<sub>2</sub></>, occupancy.t2Orbitals)}
            </div>
            <p className="mt-3 border-t border-neutral-100 pt-2 text-xs leading-5 text-neutral-500">
              CFSE is relative to the d-orbital barycentre; pairing energy is not included.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
