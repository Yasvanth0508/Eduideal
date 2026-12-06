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

export default function SpinOnlyMagneticMomentPage() {
  const [n, setN] = useState(3);

  const calc = useMemo(() => {
    const S = n / 2;
    const moment = 2 * Math.sqrt(S * (S + 1));

    return {
      S,
      moment,
      formatted: fmt(moment),
      substitution: String.raw`
        \mu_s = 2\sqrt{${fmt(S)}(${fmt(S)}+1)}
        = \mathbf{${fmt(moment)}\ BM}
      `,
      steps: [
        `Number of unpaired electrons: n = ${n}`,
        `Total spin: S = n / 2 = ${n} / 2 = ${fmt(S)}`,
        `Formula: μs = 2√[S(S + 1)]`,
        `Substitute: μs = 2√[${fmt(S)} × (${fmt(S)} + 1)]`,
        `Answer: μs = ${fmt(moment)} BM`,
      ],
    };
  }, [n]);

  const reset = () => setN(0);

  return (
    <div className="w-full space-y-5">
      <header className="border-b border-neutral-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Spin-Only Magnetic Moment
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Select the number of unpaired electrons to calculate the
          spin-only magnetic moment with a step-by-step solution.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        {/* Left Controls Sidebar */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-4">
          <div className="space-y-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Input values
            </h2>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="magnetic-n"
                  className="text-xs font-semibold text-neutral-700"
                >
                  Unpaired electrons (n)
                </label>
                <span className="rounded-lg bg-neutral-100 px-3 py-1 text-lg font-bold text-neutral-900">
                  {n}
                </span>
              </div>

              <input
                id="magnetic-n"
                type="range"
                min="0"
                max="5"
                step="1"
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="w-full cursor-pointer accent-[#C0222E]"
              />

              <div className="mt-1 flex justify-between text-xs text-neutral-500">
                {[0, 1, 2, 3, 4, 5].map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-neutral-700">
                Quick selection
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2, 3, 4, 5].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setN(v)}
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                      n === v
                        ? "border-[#C0222E] bg-[#C0222E] text-white"
                        : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-neutral-100 pt-3">
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span>Input: Number of unpaired electrons</span>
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
          </div>
        </section>

        {/* Right Formula Result & Steps */}
        <div className="min-w-0 space-y-5">
          <FormulaCard
            accent="#C0222E"
            badge={
              <LiveBadge
                value={calc.formatted}
                unit="BM"
                accent="#059669"
              />
            }
          >
            <Block tex={String.raw`\mu_s = 2\sqrt{S(S+1)}\ BM`} />

            <div className="mx-auto h-px w-24 bg-neutral-200" />

            <Block tex={String.raw`\mu_s = \sqrt{n(n+2)}\ BM`} />

            <div className="mx-auto h-px w-24 bg-neutral-200" />

            <Block tex={calc.substitution} />
          </FormulaCard>

          <div className="grid gap-5 md:grid-cols-2">
            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Step-by-step calculation
              </h2>

              <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-700">
                {calc.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Current result
              </h2>

              <div className="space-y-3 text-sm leading-6 text-neutral-700">
                <p>
                  Total spin quantum number:
                  <span className="ml-1 font-semibold text-neutral-900">
                    S = {fmt(calc.S)}
                  </span>
                </p>

                <p>
                  Number of unpaired electrons:
                  <span className="ml-1 font-semibold text-neutral-900">
                    n = {n}
                  </span>
                </p>

                <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-3">
                  <span className="text-xs font-semibold text-neutral-500">
                    MAGNETIC NATURE
                  </span>
                  <p className="mt-1 font-semibold text-neutral-900">
                    {n === 0 ? "Diamagnetic" : "Paramagnetic"}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <WhatToNotice
            items={[
              <>
                <M tex="n" /> = number of unpaired electrons.
              </>,
              <>
                <M tex="S" /> = total spin quantum number, where{" "}
                <M tex="S = \frac{n}{2}" />.
              </>,
              <>
                The spin-only magnetic moment is{" "}
                <M tex="\mu_s = 2\sqrt{S(S+1)}\ BM" />.
              </>,
              <>
                An equivalent formula is{" "}
                <M tex="\mu_s = \sqrt{n(n+2)}\ BM" />.
              </>,
              <>
                If <M tex="n=0" />, the magnetic moment is zero and the
                substance is diamagnetic.
              </>,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
