"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function StoichiometricRatePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [alpha, setAlpha] = useState(1);
  const [beta, setBeta] = useState(3);
  const [gamma, setGamma] = useState(2);
  const [rateA, setRateA] = useState(0.06);

  const srateA = useSmooth(rateA);
  const salpha = useSmooth(alpha);
  const sbeta = useSmooth(beta);
  const sgamma = useSmooth(gamma);

  const rxnRate = srateA / salpha;
  const rateB = sbeta * rxnRate;
  const rateC = sgamma * rxnRate;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Coefficient <M tex="\alpha" /> (A)</>} value={alpha} min={1} max={4} step={1} tone="#C0222E" onChange={v => setAlpha(Math.round(v))} />
        <Slider label={<>Coefficient <M tex="\beta" /> (B)</>} value={beta} min={1} max={4} step={1} tone="#D97706" onChange={v => setBeta(Math.round(v))} />
        <Slider label={<>Coefficient <M tex="\gamma" /> (C)</>} value={gamma} min={1} max={4} step={1} tone="#059669" onChange={v => setGamma(Math.round(v))} />
        <Slider label={<>Rate of disappearance of A</>} unit="M s⁻¹" value={rateA} min={0.01} max={0.3} step={0.005} display={rateA.toFixed(3)} tone="#7C3AED" onChange={setRateA} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 space-y-1 text-sm">
        <p className="font-semibold text-neutral-700">Reaction: <span className="font-normal">{Math.round(salpha)}A + {Math.round(sbeta)}B → {Math.round(sgamma)}C</span></p>
      </div>
    </div>
  );

  const alphaN = Math.round(alpha); const betaN = Math.round(beta); const gammaN = Math.round(gamma);

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={fmt(rxnRate,4)} unit="M s⁻¹" accent="#C0222E" />}>
        <Block tex={String.raw`\text{Rate} = -\frac{1}{\alpha}\frac{d[A]}{dt} = -\frac{1}{\beta}\frac{d[B]}{dt} = +\frac{1}{\gamma}\frac{d[C]}{dt}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\text{Rate} = -\frac{1}{${alphaN}}\frac{d[A]}{dt} = \frac{${fmt(srateA,4)}}{${alphaN}} = \mathbf{${fmt(rxnRate,4)}}\ \mathrm{M\,s^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Individual species rates</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[340px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Species</th><th className="px-3 py-2">Coefficient</th><th className="px-3 py-2">Rate of change (M s⁻¹)</th><th className="px-3 py-2">Sign</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              <tr><td className="px-3 py-2 font-medium">A</td><td className="px-3 py-2">{alphaN}</td><td className="px-3 py-2">{fmt(srateA,4)}</td><td className="px-3 py-2 text-red-600">decreasing</td></tr>
              <tr><td className="px-3 py-2 font-medium">B</td><td className="px-3 py-2">{betaN}</td><td className="px-3 py-2">{fmt(rateB,4)}</td><td className="px-3 py-2 text-red-600">decreasing</td></tr>
              <tr><td className="px-3 py-2 font-medium">C</td><td className="px-3 py-2">{gammaN}</td><td className="px-3 py-2">{fmt(rateC,4)}</td><td className="px-3 py-2 text-emerald-600">increasing</td></tr>
              <tr className="bg-neutral-50 font-semibold"><td className="px-3 py-2">Reaction rate</td><td className="px-3 py-2">—</td><td className="px-3 py-2 text-[#C0222E]">{fmt(rxnRate,4)}</td><td className="px-3 py-2">—</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Rate bars</h2>
        {[["A", srateA, "#C0222E"], ["B", rateB, "#D97706"], ["C", rateC, "#059669"]].map(([name, val, color]) => (
          <div key={name as string} className="mb-3">
            <div className="flex justify-between text-sm mb-1"><span className="font-medium">{name as string}</span><span className="tabular-nums">{fmt(val as number, 4)} M s⁻¹</span></div>
            <div className="h-3 w-full bg-neutral-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (val as number)/0.4*100)}%`, backgroundColor: color as string }} />
            </div>
          </div>
        ))}
      </section>
      <WhatToNotice items={[
        <>B disappears {betaN} times as fast as the reaction rate. C forms {gammaN} times as fast.</>,
        <>Change the coefficients and notice how the bar widths change while the reaction rate stays the same.</>,
        <>Rate of disappearance or appearance of a species is <strong>not the same</strong> as the rate of reaction unless the coefficient is 1.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">Relative rate bars</h2>
        <p className="text-sm text-neutral-600 mb-4">All three bars divided by their coefficient give the same reaction rate.</p>
        {[
          ["−d[A]/dt", srateA, alphaN, "#C0222E"],
          ["−d[B]/dt", rateB, betaN, "#D97706"],
          ["+d[C]/dt", rateC, gammaN, "#059669"],
        ].map(([label, raw, coeff, color]) => (
          <div key={label as string} className="mb-5">
            <div className="text-sm font-medium text-neutral-700 mb-1">{label as string}</div>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex-1 h-5 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-300" style={{ width:`${Math.min(100,(raw as number)/0.4*100)}%`, backgroundColor: color as string }} />
              </div>
              <span className="text-xs tabular-nums w-20 text-right">{fmt(raw as number,4)} M s⁻¹</span>
            </div>
            <div className="text-xs text-neutral-500">÷ {coeff as number} = <span className="font-semibold tabular-nums">{fmt((raw as number)/(coeff as number),4)} M s⁻¹</span> (reaction rate)</div>
          </div>
        ))}
      </section>
    </div>
  );

  return <PageShell title="Rate and Stoichiometry" subtitle="Divide each species rate by its coefficient to get one reaction rate." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}