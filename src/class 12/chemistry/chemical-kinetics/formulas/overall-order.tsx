"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function OverallOrderPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [x, setX] = useState(1);
  const [y, setY] = useState(2);
  const sx = useSmooth(x); const sy = useSmooth(y);
  const n = sx + sy;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Order in A, <M tex="x" /></>} value={x} min={0} max={3} step={0.5} display={x.toFixed(1)} tone="#C0222E" onChange={setX} />
        <Slider label={<>Order in B, <M tex="y" /></>} value={y} min={0} max={3} step={0.5} display={y.toFixed(1)} tone="#D97706" onChange={setY} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Overall order n:</span><strong>{fmt(n,1)}</strong></div>
        <div className="flex justify-between"><span>Unit of k:</span><span className="font-mono text-xs">{n === 1 ? "s⁻¹" : n === 0 ? "M s⁻¹" : `M^${fmt(1-n,1)} s⁻¹`}</span></div>
      </div>
    </div>
  );

  const unitMap: Record<string, string> = {
    "0.0": String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`,
    "1.0": String.raw`\mathrm{s^{-1}}`,
    "2.0": String.raw`\mathrm{L\,mol^{-1}\,s^{-1}}`,
    "2.5": String.raw`\mathrm{L^{1.5}\,mol^{-1.5}\,s^{-1}}`,
    "3.0": String.raw`\mathrm{L^{2}\,mol^{-2}\,s^{-1}}`,
  };
  const unitTex = unitMap[fmt(n,1)] ?? String.raw`\mathrm{M^{${fmt(1-n,1)}}\,s^{-1}}`;

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#C0222E" badge={<LiveBadge value={fmt(n,1)} unit="(order)" accent="#C0222E" />}>
        <Block tex={String.raw`n = x + y`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`n = ${fmt(sx,1)} + ${fmt(sy,1)} = \mathbf{${fmt(n,1)}}`} />
      </FormulaCard>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Unit of k for this order</h2>
        <Block tex={String.raw`k = (\mathrm{mol\,L^{-1}})^{1-n}\,\mathrm{s^{-1}} = ${unitTex}`} />
      </section>
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">Common orders and their units</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[320px] text-sm text-left">
            <thead className="bg-neutral-50"><tr><th className="px-3 py-2">Order</th><th className="px-3 py-2">Unit of k</th><th className="px-3 py-2">Example</th></tr></thead>
            <tbody className="divide-y divide-neutral-200">
              {[
                ["0", "mol L⁻¹ s⁻¹", "NH₃ on hot Pt"],
                ["1", "s⁻¹", "Radioactive decay"],
                ["2", "L mol⁻¹ s⁻¹", "2HI → H₂ + I₂"],
                ["2.5", "L^1.5 mol⁻¹·⁵ s⁻¹", "Some gas reactions"],
              ].map(([o, u, ex]) => (
                <tr key={o} className={fmt(n,1) === `${parseFloat(o as string).toFixed(1)}` ? "bg-red-50 font-semibold" : ""}>
                  <td className="px-3 py-2">{o}</td><td className="px-3 py-2 font-mono text-xs">{u}</td><td className="px-3 py-2 text-neutral-500">{ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <WhatToNotice items={[
        <>The overall order is the <strong>sum of exponents</strong> in the rate law. It is found by experiment.</>,
        <>Order can be zero, fractional or a whole number. Molecularity can only be 1, 2 or 3.</>,
        <>To find the order from the unit of k: if the unit is s⁻¹, the order is 1. If L mol⁻¹ s⁻¹, the order is 2.</>,
      ]} />
    </div>
  );

  return <PageShell title="Overall Order" subtitle="n = x + y: sum of powers in the rate law." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : tab === "graph" ? <div className="p-4 text-neutral-500 text-sm">Switch to Formula to see the unit table and worked values.</div> : null} />;
}