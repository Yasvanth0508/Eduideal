"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function UnitOfKPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [n, setN] = useState(1);
  const sn = useSmooth(n);

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Order of reaction <M tex="n" /></>} value={n} min={0} max={3} step={0.5} display={n.toFixed(1)} tone="#C0222E" onChange={setN} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm">
        <div className="flex justify-between"><span>1 − n:</span><strong>{fmt(1-n,1)}</strong></div>
      </div>
    </div>
  );

  const unitTex = (() => {
    const exp = 1 - sn;
    if (Math.abs(exp - 1) < 0.05) return String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`;
    if (Math.abs(exp) < 0.05) return String.raw`\mathrm{s^{-1}}`;
    if (Math.abs(exp + 1) < 0.05) return String.raw`\mathrm{L\,mol^{-1}\,s^{-1}}`;
    return String.raw`(\mathrm{mol\,L^{-1}})^{${fmt(exp,1)}}\,\mathrm{s^{-1}}`;
  })();

  const rows = [
    ["0", String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`, "M s⁻¹"],
    ["1", String.raw`\mathrm{s^{-1}}`, "s⁻¹"],
    ["2", String.raw`\mathrm{L\,mol^{-1}\,s^{-1}}`, "L mol⁻¹ s⁻¹"],
    ["3", String.raw`\mathrm{L^{2}\,mol^{-2}\,s^{-1}}`, "L² mol⁻² s⁻¹"],
  ];

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`n=${fmt(sn,1)}`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`k = \frac{\text{Rate}}{[\text{conc}]^{n}} = \frac{(\mathrm{mol\,L^{-1}})}{(\mathrm{mol\,L^{-1}})^{n}} = (\mathrm{mol\,L^{-1}})^{1-n}\,\mathrm{s^{-1}}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`k = ${unitTex}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">All common orders</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[340px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Order</th><th className="px-3 py-2">Unit of k</th><th className="px-3 py-2">Short form</th></tr></thead>
            <tbody className="divide-y divide-neutral-200">
              {rows.map(([o, tex, short]) => (
                <tr key={o} className={fmt(sn,1) === `${parseFloat(o).toFixed(1)}` ? "bg-red-50 font-semibold" : ""}>
                  <td className="px-3 py-2">{o}</td>
                  <td className="px-3 py-2"><M tex={tex} /></td>
                  <td className="px-3 py-2 font-mono text-xs">{short}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>To identify the order from the unit of k: if the unit is <strong>s⁻¹</strong>, the order is 1. If <strong>L mol⁻¹ s⁻¹</strong>, the order is 2.</>,
        <>The unit of the rate is always mol L⁻¹ s⁻¹, regardless of order.</>,
        <>Only the power of the concentration unit matters, not the time unit.</>,
      ]} />
    </div>
  );

  return <PageShell title="Unit of Rate Constant k" subtitle="k = (mol L⁻¹)^(1−n) s⁻¹. The unit tells you the order." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the unit table.</div>} />;
}