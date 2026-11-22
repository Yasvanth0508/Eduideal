"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function RateFactorPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [n, setN] = useState(2);
  const [f, setF] = useState(2);
  const sn = useSmooth(n); const sf = useSmooth(f);
  const factor = Math.pow(sf, sn);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Order <M tex="n" /></>} value={n} min={0} max={3} step={0.5} display={n.toFixed(1)} tone="#C0222E" onChange={setN} />
        <Slider label={<>Concentration factor <M tex="f" /></>} value={f} min={0.25} max={4} step={0.25} display={f.toFixed(2)} tone="#D97706" onChange={setF} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Rate factor:</span><strong className="tabular-nums text-[#C0222E]">{fmt(factor,3)}×</strong></div>
        <div className="flex justify-between"><span>Log₂ of factor:</span><span className="tabular-nums">{fmt(Math.log2(factor),2)}</span></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${fmt(factor,3)}×`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\frac{\text{Rate}_2}{\text{Rate}_1} = \left(\frac{[A]_2}{[A]_1}\right)^{n} = f^{\,n}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\text{Rate factor} = (${fmt(sf,2)})^{${fmt(sn,1)}} = \mathbf{${fmt(factor,3)}}\times`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Rate factors for doubling (f = 2)</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[300px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Order</th><th className="px-3 py-2">Factor when doubled</th><th className="px-3 py-2">Rate change</th></tr></thead>
            <tbody className="divide-y divide-neutral-200">
              {[[0,"1×","No change"],[1,"2×","Doubles"],[2,"4×","Quadruples"],[3,"8×","Eight times"]].map(([o,fac,desc]) => (
                <tr key={o as number} className={fmt(sn,1) === `${parseFloat(String(o)).toFixed(1)}` ? "bg-red-50 font-semibold" : ""}>
                  <td className="px-3 py-2">{o}</td><td className="px-3 py-2">{fac}</td><td className="px-3 py-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>Rate factor = f raised to the power of the order. For second order and doubling: 2² = 4.</>,
        <>Halving the concentration (f = 0.5) gives rate factor = 0.5ⁿ.</>,
        <>For zero order the rate factor is always 1, meaning concentration has no effect.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">Rate factor across orders (f = {fmt(f,2)})</h2>
        {[0,0.5,1,1.5,2,2.5,3].map(o => {
          const fac = Math.pow(f, o);
          return (
            <div key={o} className="mb-3">
              <div className="flex justify-between text-sm mb-1"><span>n = {o.toFixed(1)}</span><span className="tabular-nums font-semibold">{fmt(fac,3)}×</span></div>
              <div className="h-3 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-[#C0222E] transition-all duration-300" style={{ width:`${Math.min(100, fac/8*100)}%` }} />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );

  return <PageShell title="Rate Factor on Changing Concentration" subtitle="Rate₂/Rate₁ = fⁿ. The factor depends on the order." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}