"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function FirstOrderRateConstantPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [r0, setR0] = useState(1.0);
  const [rt, setRt] = useState(0.4);
  const [t, setT] = useState(30);

  const sr0 = useSmooth(r0); const srt = useSmooth(Math.min(rt, r0 * 0.99));
  const st = useSmooth(t);
  const safeRt = Math.min(srt, sr0 * 0.999);
  const k = (2.303 / st) * Math.log10(sr0 / safeRt);
  const tHalf = 0.693 / k;
  const pctReacted = ((sr0 - safeRt) / sr0) * 100;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Initial amount <M tex="a = [R]_0" /></>} unit="M" value={r0} min={0.2} max={2} step={0.1} display={r0.toFixed(1)} tone="#0EA5E9" onChange={setR0} />
        <Slider label={<>Amount left <M tex="a - x" /></>} unit="M" value={rt} min={0.01} max={r0 * 0.99} step={0.01} display={rt.toFixed(2)} tone="#C0222E" onChange={setRt} />
        <Slider label={<>Time <M tex="t" /></>} unit="s" value={t} min={1} max={200} step={1} tone="#D97706" onChange={setT} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>% reacted:</span><strong className="tabular-nums">{fmt(pctReacted,1)}%</strong></div>
        <div className="flex justify-between"><span>k:</span><strong className="tabular-nums text-[#C0222E]">{fmt(k,5)} s⁻¹</strong></div>
        <div className="flex justify-between"><span>t½:</span><strong className="tabular-nums">{fmt(tHalf,1)} s</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={fmt(k,5)} unit="s⁻¹" accent="#C0222E" />}>
        <Block tex={String.raw`k = \frac{2.303}{t}\log\frac{a}{a - x}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`k = \frac{2.303}{${Math.round(st)}}\log\frac{${fmt(sr0,2)}}{${fmt(safeRt,2)}} = \frac{2.303 \times ${fmt(Math.log10(sr0/safeRt),4)}}{${Math.round(st)}} = \mathbf{${fmt(k,5)}}\ \mathrm{s^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Conversion from percent</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[320px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Question says</th><th className="px-3 py-2">a</th><th className="px-3 py-2">a − x</th></tr></thead>
            <tbody className="divide-y divide-neutral-200">
              {[["30% decomposed","100","70"],["75% complete","100","25"],["10% remains","100","10"]].map(([q,a,ax]) => (
                <tr key={q}><td className="px-3 py-2">{q}</td><td className="px-3 py-2">{a}</td><td className="px-3 py-2">{ax}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>The log term is always log(larger/smaller). The bigger [R]₀ is on top.</>,
        <>Use log₁₀ with 2.303, or use ln without it. Never mix them.</>,
        <>"30% decomposed" means a − x = 70, not 30. Check which part is left.</>,
      ]} />
    </div>
  );

  return <PageShell title="First-Order Rate Constant" subtitle="k = (2.303/t) log(a/(a−x)). Find k from data." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the calculation.</div>} />;
}