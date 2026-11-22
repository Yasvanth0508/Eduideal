"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

const R = 8.314;

export default function SlopeOfArrheniusPlotPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [slope, setSlope] = useState(-4250);
  const sslope = useSmooth(slope);
  const Ea = -sslope * 2.303 * R;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label="Slope of log k vs 1/T (K)" value={slope} min={-10000} max={-500} step={100} display={`${slope} K`} tone="#C0222E" onChange={setSlope} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Ea:</span><strong className="tabular-nums text-[#C0222E]">{fmt(Ea/1000,1)} kJ mol⁻¹</strong></div>
        <div className="flex justify-between"><span>Ea (J):</span><strong className="tabular-nums">{Math.round(Ea)} J mol⁻¹</strong></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={`${fmt(Ea/1000,1)} kJ mol⁻¹`} unit="" accent="#C0222E" />}>
        <Block tex={String.raw`\text{slope} = -\frac{E_a}{2.303R}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`E_a = -\text{slope} \times 2.303R = -\left(${slope}\right) \times 2.303 \times ${R} = \mathbf{${fmt(Ea/1000,1)}}\ \mathrm{kJ\,mol^{-1}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Common slopes and Ea values</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[300px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Slope (K)</th><th className="px-3 py-2">Ea (kJ mol⁻¹)</th></tr></thead>
            <tbody className="divide-y divide-neutral-200 tabular-nums">
              {[-2000,-4250,-7000,-10000].map(s => (
                <tr key={s} className={slope === s ? "bg-red-50 font-semibold" : ""}>
                  <td className="px-3 py-2">{s}</td>
                  <td className="px-3 py-2">{fmt(-s*2.303*R/1000,1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>The slope is negative because k increases with T, so log k and 1/T move in opposite directions.</>,
        <>Multiply the slope (without the minus sign) by 2.303 × 8.314 to get Ea in J mol⁻¹.</>,
        <>Divide by 1000 to convert to kJ mol⁻¹. This is the most common unit in board papers.</>,
      ]} />
    </div>
  );

  return <PageShell title="Slope of Arrhenius Plot" subtitle="slope = −Ea/(2.303R). Read Ea directly from the graph." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the calculation.</div>} />;
}