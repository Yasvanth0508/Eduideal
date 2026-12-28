"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  M,
  Block,
  FormulaCard,
  LiveBadge,
  WhatToNotice,
} from "../../chemical-kinetics/formulas/formula-ui";

const fmt = (value: number) => Number(value.toFixed(2)).toString();

export default function ElectrodePotentialCyclePage() {
  const [sub, setSub] = useState("108");
  const [ie, setIe] = useState("496");
  const [hyd, setHyd] = useState("-406");
  const [touched, setTouched] = useState([false, false, false]);

  const rawValues = [sub, ie, hyd];
  const values = rawValues.map((value) =>
    value.trim() === "" ? NaN : Number(value)
  );
  const labels = [
    "Sublimation/atomisation enthalpy",
    "Ionisation enthalpy",
    "Hydration enthalpy",
  ];
  const errors = values.map((value, index) => {
    if (!Number.isFinite(value)) return `${labels[index]} needs a finite number.`;
    if (index < 2 && value <= 0) return "Enter a value greater than zero.";
    if (index === 2 && value >= 0) return "Enter a value less than zero.";
    return "";
  });
  const valid = errors.every((error) => error === "");
  const total = valid ? values.reduce((sum, value) => sum + value, 0) : NaN;

  const fields = [
    {
      id: "cycle-sub",
      label: "Sublimation / atomisation enthalpy",
      symbol: (
        <>
          Δ<sub className="text-[0.72em]">sub</sub>H
        </>
      ),
      value: sub,
      setter: setSub,
      hint: "positive",
    },
    {
      id: "cycle-ie",
      label: "Ionisation enthalpy",
      symbol: <>IE</>,
      value: ie,
      setter: setIe,
      hint: "positive",
    },
    {
      id: "cycle-hyd",
      label: "Hydration enthalpy",
      symbol: (
        <>
          Δ<sub className="text-[0.72em]">hyd</sub>H
        </>
      ),
      value: hyd,
      setter: setHyd,
      hint: "negative",
    },
  ];

  const reset = () => {
    setSub("108");
    setIe("496");
    setHyd("-406");
    setTouched([false, false, false]);
  };

  const steps = valid
    ? [
        `Sublimation/atomisation enthalpy = ${fmt(values[0])} kJ mol⁻¹`,
        `Ionisation enthalpy = ${fmt(values[1])} kJ mol⁻¹`,
        `Hydration enthalpy = ${fmt(values[2])} kJ mol⁻¹`,
        `Sum the signed values: ${fmt(values[0])} + (${fmt(values[1])}) + (${fmt(values[2])})`,
        `Cycle reaction enthalpy, ΔrH = ${fmt(total)} kJ mol⁻¹`,
      ]
    : [];

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Standard Electrode Potential Cycle
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Add the enthalpy contributions for forming an aqueous ion from its
          metal.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Cycle enthalpy inputs
            </h2>

            {fields.map((field, index) => {
              const showError = touched[index] && Boolean(errors[index]);
              return (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-sm font-medium text-neutral-800"
                  >
                    <span>
                      {field.label} ({field.symbol})
                    </span>
                    <span className="text-xs font-normal text-neutral-500">
                      {field.hint}
                    </span>
                  </label>
                  <div
                    className={`mt-1.5 flex items-center rounded-lg border bg-white transition-colors focus-within:ring-2 focus-within:ring-[#C0222E]/15 ${
                      showError
                        ? "border-red-400 focus-within:border-red-500"
                        : "border-neutral-300 focus-within:border-[#C0222E]"
                    }`}
                  >
                    <input
                      id={field.id}
                      type="number"
                      step="any"
                      value={field.value}
                      aria-invalid={showError}
                      aria-describedby={showError ? `${field.id}-error` : undefined}
                      onChange={(event) => field.setter(event.target.value)}
                      onBlur={() =>
                        setTouched((current) =>
                          current.map((value, item) =>
                            item === index ? true : value
                          )
                        )
                      }
                      className="min-w-0 flex-1 rounded-l-lg bg-transparent px-3 py-2.5 text-sm text-neutral-900 outline-none"
                    />
                    <span className="pr-3 text-xs text-neutral-500">
                      <M tex="\mathrm{kJ\ mol^{-1}}" />
                    </span>
                  </div>
                  {showError && (
                    <p
                      id={`${field.id}-error`}
                      className="mt-1 text-xs text-red-600"
                    >
                      {errors[index]}
                    </p>
                  )}
                </div>
              );
            })}

            <p className="rounded-lg bg-neutral-50 px-3 py-2.5 text-xs leading-5 text-neutral-600">
              Keep the signs: atomisation and ionisation are positive; hydration
              is negative.
            </p>

            <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-500">
              <span>
                Result: <M tex="\Delta_r H" />
              </span>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 font-semibold text-neutral-700 hover:text-[#C0222E]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        </section>

        <div className="min-w-0 space-y-5">
          <FormulaCard
            accent="#C0222E"
            badge={
              <LiveBadge
                value={valid ? fmt(total) : "Check inputs"}
                unit={valid ? "kJ mol⁻¹" : ""}
                accent={valid ? "#059669" : "#C0222E"}
              />
            }
          >
            <Block
              tex={String.raw`\Delta_r H = \Delta_{\text{sub}}H + \mathrm{IE} + \Delta_{\text{hyd}}H`}
            />
            <div className="mx-auto h-px w-24 bg-neutral-200" />
            {valid ? (
              <Block
                tex={String.raw`\Delta_r H = ${fmt(values[0])} + (${fmt(values[1])}) + (${fmt(values[2])}) = \mathbf{${fmt(total)}\ \mathrm{kJ\ mol^{-1}}}`}
              />
            ) : (
              <p className="py-2 text-sm font-semibold text-[#C0222E]">
                Correct the inputs to calculate the cycle enthalpy.
              </p>
            )}
          </FormulaCard>

          <div className="grid gap-5 md:grid-cols-2">
            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Step-by-step calculation
              </h2>
              {valid ? (
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">
                  {steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm text-neutral-500">
                  Enter valid values with the signs shown in the input labels.
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                What this result means
              </h2>
              <p className="text-sm leading-6 text-neutral-700">
                This sum is the reaction enthalpy for the cycle. It does not
                directly give <M tex="E^\circ" />; electrode potential is
                related to Gibbs energy by{" "}
                <M tex="\Delta_r G^\circ = -nFE^\circ" />.
              </p>
            </section>
          </div>

          <WhatToNotice
            items={[
              <>Add all terms algebraically and preserve each sign.</>,
              <>
                More negative hydration enthalpy offsets the positive
                atomisation and ionisation terms.
              </>,
              <>
                Enthalpy alone is not enough to calculate <M tex="E^\circ" />.
              </>,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
