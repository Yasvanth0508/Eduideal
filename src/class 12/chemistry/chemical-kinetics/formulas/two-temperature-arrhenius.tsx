"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const R = 8.314;

export default function TwoTemperatureArrheniusPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [T1, setT1] = useState(300);
  const [T2, setT2] = useState(310);
  const [ratio, setRatio] = useState(2);

  const sT1 = useSmooth(T1); const sT2 = useSmooth(T2); const sRatio = useSmooth(ratio);
  const Ea = 2.303 * R * Math.log10(sRatio) * (sT1 * sT2) / (sT2 - sT1);
  const dT = sT2 - sT1;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>T₁</>} unit="K" value={T1} min={250} max={700} step={5} display={`${T1} K`} tone="#0EA5E9" onChange={v => setT1(Math.min(v, T2 - 5))} />
        <Slider label={<>T₂</>} unit="K" value={T2} min={255} max={800} step={5} display={`${T2} K`} tone="#D97706" onChange={v => setT2(Math.max(v, T1 + 5))} />
        <Slider label={<>k₂/k₁</>} value={ratio} min={1.1} max={20} step={0.1} display={ratio.toFixed(1)} tone="#C0222E" onChange={setRatio} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>ΔT:</span><strong className="tabular-nums">{Math.round(dT)} K</strong></div>
        <div className="flex justify-between"><span>Ea:</span><strong className="tabular-nums text-[#C0222E]">{fmt(Ea/1000,1)} kJ mol⁻¹</strong></div>
        <div className="flex justify-between"><span>log(k₂/k₁):</span><strong className="tabular-nums">{fmt(Math.log10(sRatio),4)}</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${fmt(Ea/1000,1)} kJ mol⁻¹`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\log\frac{k_2}{k_1} = \frac{E_a}{2.303\,R}\left[\frac{T_2 - T_1}{T_1\,T_2}\right]`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`E_a = 2.303\,R\,\log\frac{k_2}{k_1}\times\frac{T_1 T_2}{T_2 - T_1}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200 mt-1" />
        <Block tex={String.raw`E_a = \frac{2.303 \times ${R} \times ${fmt(Math.log10(ratio),4)} \times ${Math.round(T1)} \times ${Math.round(T2)}}{${Math.round(dT)}} = \mathbf{${fmt(Ea/1000,1)}}\ \mathrm{kJ\,mol^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Common log values</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[280px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">k₂/k₁</th><th className="px-3 py-2">log(k₂/k₁)</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              {[2,3,4,10].map(r => <tr key={r} className={Math.abs(ratio-r)<0.1?"bg-red-50 font-semibold":""}><td className="px-3 py-2">{r}</td><td className="px-3 py-2">{Math.log10(r).toFixed(4)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>Only the ratio k₂/k₁ is needed, not the absolute values of k₁ and k₂.</>,
        <>T must be in kelvin. Add 273 to any temperature in °C.</>,
        <>The bracket (T₂ − T₁)/(T₁T₂) is small. Keep T₁ with k₁ and T₂ with k₂ or the sign will be wrong.</>,
        <>Multiply by −2.303R to convert the slope of the Arrhenius plot to Ea. Same formula, different form.</>,
      ]} />
    </div>
  );

  return <PageShell title="Two-Temperature Arrhenius" subtitle="log(k₂/k₁) = (Ea/2.303R)[(T₂−T₁)/(T₁T₂)]." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the calculation.</div>} />;
}