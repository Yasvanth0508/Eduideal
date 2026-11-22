"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function TimeForFractionPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [k, setK] = useState(0.03);
  const [f, setF] = useState(0.75);
  const sk = useSmooth(k); const sf = useSmooth(f);
  const safeF = Math.min(sf, 0.9999);
  const tHalf = 0.693 / sk;
  const tF = (2.303 / sk) * Math.log10(1 / (1 - safeF));
  const pct = safeF * 100;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Rate constant <M tex="k" /></>} unit="s⁻¹" value={k} min={0.005} max={0.1} step={0.005} display={k.toFixed(3)} tone="#7C3AED" onChange={setK} />
        <Slider label={<>Fraction completed <M tex="f" /></>} unit="%" value={f * 100} min={10} max={99} step={1} display={fmt(f*100,0)} tone="#C0222E" onChange={v => setF(v / 100)} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Half-life:</span><strong className="tabular-nums">{fmt(tHalf,1)} s</strong></div>
        <div className="flex justify-between"><span>Time for {fmt(pct,0)}%:</span><strong className="tabular-nums text-[#C0222E]">{fmt(tF,1)} s</strong></div>
        <div className="flex justify-between"><span>t/t½:</span><strong className="tabular-nums">{fmt(tF/tHalf,2)}</strong></div>
      </div>
    </div>
  );

  const knownTimes = [
    {label: "50%", f: 0.5},
    {label: "75% (3/4th)", f: 0.75},
    {label: "90%", f: 0.9},
    {label: "99%", f: 0.99},
  ];

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${fmt(tF,1)} s`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`t = \frac{2.303}{k}\log\frac{1}{1 - f}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`t = \frac{2.303}{${fmt(sk,4)}}\log\frac{1}{1 - ${fmt(safeF,2)}} = ${fmt(2.303/sk,1)} \times ${fmt(Math.log10(1/(1-safeF)),4)} = \mathbf{${fmt(tF,1)}}\ \mathrm{s}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Common times for k = {fmt(sk,4)} s⁻¹</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[320px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Completion</th><th className="px-3 py-2">Time (s)</th><th className="px-3 py-2">× t½</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              {knownTimes.map(({label,f:fi}) => {
                const ti = (2.303/sk)*Math.log10(1/(1-fi));
                return (
                  <tr key={label} className={Math.abs(safeF - fi) < 0.01 ? "bg-red-50 font-semibold" : ""}>
                    <td className="px-3 py-2">{label}</td>
                    <td className="px-3 py-2">{fmt(ti,1)}</td>
                    <td className="px-3 py-2">{fmt(ti/tHalf,2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>t₃/₄ = 2 × t½ and t₉₉% = 2 × t₉₀%. These are worth memorising.</>,
        <>The formula is the same as the k formula, rearranged for t.</>,
        <>f = 0.75 means 75% reacted. The remaining amount is 1 − 0.75 = 0.25.</>,
      ]} />
    </div>
  );

  return <PageShell title="Time for a Given Fraction" subtitle="t = (2.303/k) log(1/(1−f))." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the table.</div>} />;
}