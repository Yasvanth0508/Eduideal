"use client";
import React, { useState } from "react";
import { M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice } from "./formula-ui";

export default function RateLawPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [k, setK] = useState(0.5);
  const [cA, setCA] = useState(0.5);
  const [cB, setCB] = useState(0.5);
  const [x, setX] = useState(1);
  const [y, setY] = useState(2);

  const sk = useSmooth(k); const scA = useSmooth(cA); const scB = useSmooth(cB);
  const sx = useSmooth(x); const sy = useSmooth(y);

  const rate = sk * Math.pow(scA, sx) * Math.pow(scB, sy);
  const order = sx + sy;

  const controls = (
    <div className="space-y-1">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Controls</h2>
      <div className="mt-4 grid gap-y-4">
        <Slider label={<>Rate constant <M tex="k" /></>} value={k} min={0.01} max={2} step={0.01} display={k.toFixed(2)} tone="#7C3AED" onChange={setK} />
        <Slider label={<>Order in A, <M tex="x" /></>} value={x} min={0} max={3} step={0.5} display={x.toFixed(1)} tone="#C0222E" onChange={setX} />
        <Slider label={<>Order in B, <M tex="y" /></>} value={y} min={0} max={3} step={0.5} display={y.toFixed(1)} tone="#D97706" onChange={setY} />
        <Slider label={<>Concentration <M tex="[A]" /></>} unit="M" value={cA} min={0.1} max={2} step={0.05} display={cA.toFixed(2)} tone="#0EA5E9" onChange={setCA} />
        <Slider label={<>Concentration <M tex="[B]" /></>} unit="M" value={cB} min={0.1} max={2} step={0.05} display={cB.toFixed(2)} tone="#059669" onChange={setCB} />
      </div>
      <div className="mt-4 border-t border-neutral-100 pt-4 text-sm space-y-1">
        <div className="flex justify-between"><span>Overall order:</span><strong>{fmt(order,1)}</strong></div>
        <div className="flex justify-between"><span>Unit of k:</span><span className="font-mono text-xs">M^{fmt(1-order,1)} s⁻¹</span></div>
      </div>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent="#7C3AED" badge={<LiveBadge value={fmt(rate,5)} unit="M s⁻¹" accent="#7C3AED" />}>
        <Block tex={String.raw`\text{Rate} = k[A]^{x}[B]^{y}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\text{Rate} = ${fmt(sk,2)} \times (${fmt(scA,2)})^{${fmt(sx,1)}} \times (${fmt(scB,2)})^{${fmt(sy,1)}} = \mathbf{${fmt(rate,5)}}\ \mathrm{M\,s^{-1}}`} />
      </FormulaCard>
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">What happens when [A] doubles?</h2>
          <Block tex={String.raw`\text{Rate factor} = 2^{${fmt(sx,1)}} = ${fmt(Math.pow(2,sx),3)}\times`} />
          <p className="mt-2 text-sm text-neutral-600">Rate becomes <strong className="tabular-nums">{fmt(Math.pow(2,x),2)}×</strong> the original.</p>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-3">What happens when [B] doubles?</h2>
          <Block tex={String.raw`\text{Rate factor} = 2^{${fmt(sy,1)}} = ${fmt(Math.pow(2,sy),3)}\times`} />
          <p className="mt-2 text-sm text-neutral-600">Rate becomes <strong className="tabular-nums">{fmt(Math.pow(2,y),2)}×</strong> the original.</p>
        </section>
      </div>
      <WhatToNotice items={[
        <>When <M tex="x = 0" />, changing <M tex="[A]" /> does nothing to the rate. That is zero order in A.</>,
        <>When <M tex="x = 2" />, doubling <M tex="[A]" /> makes the rate 4× faster.</>,
        <>The rate law can only be found by experiment, not from the balanced equation.</>,
        <>Overall order = <M tex="x + y" /> = {fmt(order,1)} here.</>,
      ]} />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">Rate vs [A] at fixed [B]</h2>
        <p className="text-sm text-neutral-600 mb-4">Bar for each [A] value from 0.1 to 2 M. Order in A = {fmt(x,1)}.</p>
        {[0.2, 0.5, 1.0, 1.5, 2.0].map(a => {
          const r = sk * Math.pow(a, sx) * Math.pow(scB, sy);
          const refR = sk * Math.pow(1, sx) * Math.pow(scB, sy);
          return (
            <div key={a} className="mb-3">
              <div className="flex justify-between text-sm mb-1"><span>[A] = {a.toFixed(1)} M</span><span className="tabular-nums">{fmt(r,4)} M s⁻¹</span></div>
              <div className="h-3 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-[#7C3AED] transition-all duration-300" style={{ width:`${Math.min(100, r/refR/4*100)}%` }} />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );

  return <PageShell title="Rate Law" subtitle="Rate = k[A]ˣ[B]ʸ. Adjust the order and concentrations." tab={tab} setTab={setTab} controls={controls} content={tab === "formula" ? formulaTab : graphTab} />;
}