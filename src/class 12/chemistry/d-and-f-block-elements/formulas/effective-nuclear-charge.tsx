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

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return Number(n.toFixed(4)).toString();
}

export default function EffectiveNuclearChargePage() {
  const [z, setZ] = useState("26");
  const [sigma, setSigma] = useState("23.4");

  const calc = useMemo(() => {
    if (z.trim() === "" || sigma.trim() === "") {
      return { ok: false as const, error: "Enter both values." };
    }

    const Z = Number(z);
    const shielding = Number(sigma);

    if (
      !Number.isFinite(Z) ||
      !Number.isInteger(Z) ||
      Z < 1 ||
      Z > 118
    ) {
      return {
        ok: false as const,
        error: "Atomic number (Z) must be a whole number between 1 and 118.",
      };
    }

    if (!Number.isFinite(shielding) || shielding < 0 || shielding > Z) {
      return {
        ok: false as const,
        error: `Shielding constant (σ) must be between 0 and ${Z}.`,
      };
    }

    const answer = Z - shielding;

    return {
      ok: true as const,
      Z,
      shielding,
      answer,
      formatted: fmt(answer),
      subTex: String.raw`
        Z_{\text{eff}} = ${fmt(Z)} - ${fmt(shielding)}
        = \mathbf{${fmt(answer)}}
      `,
      steps: [
        `Atomic number: Z = ${fmt(Z)}`,
        `Shielding constant: σ = ${fmt(shielding)}`,
        `Formula: Z_eff = Z − σ`,
        `Substitute: Z_eff = ${fmt(Z)} − ${fmt(shielding)}`,
        `Answer: Z_eff = ${fmt(answer)}`,
      ],
    };
  }, [z, sigma]);

  const reset = () => {
    setZ("26");
    setSigma("23.4");
  };

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Effective Nuclear Charge
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Calculate the effective nuclear charge using the atomic number and
          shielding constant.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        {/* Left Controls Sidebar */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Input values
            </h2>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="zeff-z"
                  className="text-xs font-semibold text-neutral-700"
                >
                  Atomic number (Z)
                </label>
                <span className="text-[11px] text-neutral-400">1 – 118</span>
              </div>
              <input
                id="zeff-z"
                type="text"
                inputMode="numeric"
                maxLength={3}
                value={z}
                placeholder="e.g. 26"
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d{0,3}$/.test(val)) {
                    setZ(val);
                  }
                }}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="zeff-sigma"
                  className="text-xs font-semibold text-neutral-700"
                >
                  Shielding constant (σ)
                </label>
                <span className="text-[11px] text-neutral-400">
                  0 – {Number.isInteger(Number(z)) && Number(z) >= 1 && Number(z) <= 118 ? Number(z) : "Z"}
                </span>
              </div>
              <input
                id="zeff-sigma"
                type="text"
                inputMode="decimal"
                maxLength={8}
                value={sigma}
                placeholder="e.g. 23.4"
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d{0,3}(\.\d{0,4})?$/.test(val)) {
                    setSigma(val);
                  }
                }}
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-[#C0222E] focus:outline-none focus:ring-2 focus:ring-[#C0222E]/20"
              />
            </div>

            <div className="rounded-lg bg-neutral-50 p-3 text-xs leading-5 text-neutral-600">
              <span className="font-semibold text-neutral-800">Note:</span>{" "}
              Enter the shielding constant (σ) separately. This calculator does
              not calculate σ using Slater&apos;s rules.
            </div>

            <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-500">
              <span>Target: Effective nuclear charge</span>
              <button
                type="button"
                onClick={reset}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-neutral-700 hover:text-[#C0222E]"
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
            <Block tex={String.raw`Z_{\text{eff}} = Z - \sigma`} />

            <div className="mx-auto h-px w-24 bg-neutral-200" />

            {calc.ok ? (
              <Block tex={calc.subTex} />
            ) : (
              <p className="py-2 text-sm font-semibold text-[#C0222E]">
                {calc.error}
              </p>
            )}
          </FormulaCard>

          <div className="grid gap-5 md:grid-cols-2">
            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Step-by-step calculation
              </h2>

              {calc.ok ? (
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">
                  {calc.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm text-neutral-500">{calc.error}</p>
              )}
            </section>

            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Formula information
              </h2>

              <p className="text-sm leading-6 text-neutral-700">
                Effective nuclear charge is the net positive charge experienced
                by an electron after accounting for shielding by other
                electrons.
              </p>

              <div className="mt-3 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-3 text-xs text-neutral-600">
                <p>
                  <strong className="text-neutral-800">Z:</strong> Atomic number
                </p>
                <p className="mt-1">
                  <strong className="text-neutral-800">σ:</strong> Shielding
                  constant
                </p>
                <p className="mt-1">
                  <strong className="text-neutral-800">Z_eff:</strong>{" "}
                  Effective nuclear charge
                </p>
              </div>
            </section>
          </div>

          <WhatToNotice
            items={[
              <>
                <M tex="Z" /> represents the atomic number.
              </>,
              <>
                <M tex="\sigma" /> represents the shielding or screening
                constant.
              </>,
              <>
                Effective nuclear charge is calculated using{" "}
                <M tex="Z_{\text{eff}}=Z-\sigma" />.
              </>,
              <>
                Greater shielding reduces the effective nuclear attraction
                experienced by an electron.
              </>,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
