"use client";

import React, { useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  Block,
  FormulaCard,
  LiveBadge,
} from "../../chemical-kinetics/formulas/formula-ui";

type ConstantStep = { id: number; value: string };

function fromLog10(logValue: number) {
  let exponent = Math.floor(logValue + 1e-12);
  let mantissa = Number(Math.pow(10, logValue - exponent).toPrecision(4));
  if (mantissa >= 10) {
    mantissa /= 10;
    exponent += 1;
  }
  return { mantissa: mantissa.toPrecision(4), exponent };
}

export default function StepwiseStabilityConstant() {
  const [steps, setSteps] = useState<ConstantStep[]>([
    { id: 1, value: "1e5" },
    { id: 2, value: "1e4" },
    { id: 3, value: "1e3" },
    { id: 4, value: "1e2" },
  ]);
  const [touched, setTouched] = useState<number[]>([]);
  const [nextId, setNextId] = useState(5);

  const values = steps.map((step) => {
    const raw = step.value.trim();
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)
      ? Number(raw)
      : NaN;
  });
  const errors = values.map((value, index) => {
    if (steps[index].value.trim() === "") return "Enter a value.";
    if (!Number.isFinite(value)) return "Enter a finite number.";
    if (value <= 0) return "A stepwise formation constant must be greater than zero.";
    return "";
  });
  const valid = steps.length > 0 && errors.every((error) => !error);
  const cumulativeLogs: number[] = [];
  if (valid) {
    values.reduce((sum, value, index) => {
      const current = sum + Math.log10(value);
      cumulativeLogs[index] = current;
      return current;
    }, 0);
  }

  const addStep = () => {
    if (steps.length >= 12) return;
    setSteps((current) => [...current, { id: nextId, value: "1" }]);
    setNextId((current) => current + 1);
  };

  const removeStep = (id: number) => {
    if (steps.length <= 1) return;
    setSteps((current) => current.filter((step) => step.id !== id));
    setTouched((current) => current.filter((stepId) => stepId !== id));
  };

  const reset = () => {
    setSteps([
      { id: 1, value: "1e5" },
      { id: 2, value: "1e4" },
      { id: 3, value: "1e3" },
      { id: 4, value: "1e2" },
    ]);
    setTouched([]);
    setNextId(5);
  };

  const total = valid ? fromLog10(cumulativeLogs[steps.length - 1]) : null;
  const productTex = steps
    .map((_, index) => `K_{${index + 1}}`)
    .join(String.raw` \times `);
  const substitutedTex = valid
    ? steps
        .map((_, index) => {
          const part = fromLog10(Math.log10(values[index]));
          return `${part.mantissa}\\times 10^{${part.exponent}}`;
        })
        .join(String.raw`\times`)
    : "";

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Stepwise Stability Constant
        </h1>
        <p className="mt-1 text-sm leading-6 text-neutral-600">
          Multiply the stepwise formation constants to find the overall constant
          for complex formation.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Stepwise constants
              </h2>
              <button
                type="button"
                onClick={addStep}
                disabled={steps.length >= 12}
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-300 px-2.5 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Plus className="h-3.5 w-3.5" />
                Add step
              </button>
            </div>

            <div className="space-y-2.5">
              {steps.map((step, index) => {
                const showError = touched.includes(step.id) && Boolean(errors[index]);
                return (
                  <div key={step.id}>
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor={`stability-k-${step.id}`}
                        className="w-8 shrink-0 text-sm font-semibold text-neutral-800"
                      >
                        K<sub className="text-[10px]">{index + 1}</sub>
                      </label>
                      <input
                        id={`stability-k-${step.id}`}
                        type="text"
                        inputMode="text"
                        autoComplete="off"
                        spellCheck={false}
                        value={step.value}
                        aria-invalid={showError}
                        aria-describedby={showError ? `stability-error-${step.id}` : undefined}
                        onChange={(event) =>
                          setSteps((current) =>
                            current.map((item) =>
                              item.id === step.id
                                ? { ...item, value: event.target.value }
                                : item
                            )
                          )
                        }
                        onBlur={() =>
                          setTouched((current) =>
                            current.includes(step.id)
                              ? current
                              : [...current, step.id]
                          )
                        }
                        placeholder="e.g. 2.5e4"
                        className={`min-w-0 flex-1 rounded-lg border bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#C0222E]/15 ${showError ? "border-red-400 focus:border-red-500" : "border-neutral-300 focus:border-[#C0222E]"}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeStep(step.id)}
                        disabled={steps.length <= 1}
                        aria-label={`Remove K${index + 1}`}
                        title="Remove step"
                        className="flex h-10 w-9 shrink-0 items-center justify-center rounded-lg text-neutral-500 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {showError && (
                      <p
                        id={`stability-error-${step.id}`}
                        className="ml-10 mt-1 text-xs text-red-600"
                      >
                        {errors[index]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="text-xs leading-5 text-neutral-500">
              Example values are illustrative. Enter positive values; scientific
              notation such as <span className="font-medium text-neutral-700">2.5e4</span> is supported.
            </p>

            <div className="flex justify-end border-t border-neutral-100 pt-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 hover:text-[#C0222E]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset example
              </button>
            </div>
          </div>
        </section>

        <div className="min-w-0 space-y-4">
          <FormulaCard
            accent="#C0222E"
            badge={
              <LiveBadge
                value={total ? `${total.mantissa}e${total.exponent}` : "Check inputs"}
                unit=""
                accent={total ? "#059669" : "#C0222E"}
              />
            }
          >
            <Block
              tex={String.raw`\beta_{${steps.length}} = \prod_{i=1}^{${steps.length}} K_i = ${productTex}`}
            />
            <div className="mx-auto h-px w-24 bg-neutral-200" />
            {valid && total ? (
              <Block
                tex={String.raw`\beta_{${steps.length}} = ${substitutedTex} = \mathbf{${total.mantissa} \times 10^{${total.exponent}}}`}
              />
            ) : (
              <p className="py-2 text-sm font-semibold text-[#C0222E]">
                Enter a positive finite value for every step.
              </p>
            )}
          </FormulaCard>

          {valid && (
            <section className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
              <div className="border-b border-neutral-100 px-4 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Cumulative overall constants
                </h2>
              </div>
              <div className="divide-y divide-neutral-100">
                {steps.map((step, index) => {
                  const result = fromLog10(cumulativeLogs[index]);
                  const stepValue = fromLog10(Math.log10(values[index]));
                  return (
                    <div
                      key={step.id}
                      className="grid grid-cols-[48px_1fr_1fr] items-center gap-2 px-4 py-2.5 text-sm"
                    >
                      <span className="font-semibold text-neutral-700">
                        β<sub className="text-[10px]">{index + 1}</sub>
                      </span>
                      <span className="text-neutral-600">
                        K<sub className="text-[10px]">{index + 1}</sub> = {stepValue.mantissa} × 10<sup>{stepValue.exponent}</sup>
                      </span>
                      <span className="text-right font-medium tabular-nums text-neutral-900">
                        {result.mantissa} × 10<sup>{result.exponent}</sup>
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

        </div>
      </div>
    </div>
  );
}
