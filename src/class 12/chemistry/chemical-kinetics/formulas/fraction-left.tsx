"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function FractionLeftPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [tHalf, setTHalf] = useState(10);
  const [t, setT] = useState(30);
  const sTH = useSmooth(tHalf); const st = useSmooth(t);
  const n = st / sTH;
  const fraction = Math.pow(0.5, n);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Half-life <M tex="t_{1/2}" /></>} unit="min" value={tHalf} min={1} max={30} step={1} tone="#C0222E" onChange={setTHalf} />
        <Slider label={<>Total time <M tex="t" /></>} unit="min" value={t} min={1} max={120} step={1} tone="#D97706" onChange={setT} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>n = t/t½:</span><strong className="tabular-nums">{fmt(n,2)}</strong></div>
        <div className="flex justify-between"><span>Fraction left:</span><strong className="tabular-nums text-[#C0222E]">{fmt(fraction,4)}</strong></div>
        <div className="flex justify-between"><span>% remaining:</span><strong className="tabular-nums">{fmt(fraction*100,2)}%</strong></div>
        <div className="flex justify-between"><span>% reacted:</span><strong className="tabular-nums">{fmt((1-fraction)*100,2)}%</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${fmt(fraction*100,1)}% left`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\frac{[R]}{[R]_0} = \left(\frac{1}{2}\right)^{n}, \quad n = \frac{t}{t_{1/2}}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`n = \frac{${Math.round(st)}}{${Math.round(sTH)}} = ${fmt(n,2)}, \quad \frac{[R]}{[R]_0} = \left(\frac{1}{2}\right)^{${fmt(n,2)}} = \mathbf{${fmt(fraction,4)}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Remaining amount for 1 M initial</h2>
        <div className="h-5 w-full bg-neutral-100 rounded-full overflow-hidden mb-2">
          <div className="h-full rounded-full bg-[#C0222E] transition-all duration-300" style={{ width:`${fraction*100}%` }} />
        </div>
        <div className="flex justify-between text-sm text-neutral-600">
          <span>Remaining: {fmt(fraction,4)} M</span>
          <span>Reacted: {fmt(1-fraction,4)} M</span>
        </div>
      </section>
      <WhatToNotice items={[
        <>When n is not a whole number, use (½)ⁿ with a calculator. For whole n, it is easy: n = 1 → ½, n = 2 → ¼, n = 3 → ⅛.</>,
        <>This formula only works for first-order reactions.</>,
        <>Carbon dating uses this formula. If 80% of ¹⁴C remains, the fraction left is 0.8.</>,
      ]} />
    </div>
  );

  return <PageShell title="Fraction Left After n Half-Lives" subtitle="[R]/[R]₀ = (½)ⁿ with n = t/t½." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the calculation.</div>} />;
}