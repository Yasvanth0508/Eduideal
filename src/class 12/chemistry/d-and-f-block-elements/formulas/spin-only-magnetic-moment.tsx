"use client";
import React, { useState } from "react";
import {
  M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice,
  Panel, ChipGroup, Controls, Readout, Stat, FieldLabel, SvgChart,
} from "./formula-ui";

const ACCENT = "#C0222E";

const IONS = [
  { key: "Sc3", label: "Sc³⁺", d: 0 },
  { key: "Ti3", label: "Ti³⁺", d: 1 },
  { key: "V3", label: "V³⁺", d: 2 },
  { key: "Cr3", label: "Cr³⁺", d: 3 },
  { key: "Mn3", label: "Mn³⁺", d: 4 },
  { key: "Mn2", label: "Mn²⁺", d: 5 },
  { key: "Fe2", label: "Fe²⁺", d: 6 },
  { key: "Co2", label: "Co²⁺", d: 7 },
  { key: "Ni2", label: "Ni²⁺", d: 8 },
  { key: "Cu2", label: "Cu²⁺", d: 9 },
  { key: "Zn2", label: "Zn²⁺", d: 10 },
];

const ION_TABLE: { n: number; ions: string }[] = [
  { n: 0, ions: "Sc³⁺, Ti⁴⁺, Cu⁺, Zn²⁺" },
  { n: 1, ions: "Ti³⁺, Cu²⁺" },
  { n: 2, ions: "V³⁺, Ni²⁺" },
  { n: 3, ions: "Cr³⁺, Co²⁺" },
  { n: 4, ions: "Mn³⁺, Fe²⁺" },
  { n: 5, ions: "Mn²⁺, Fe³⁺" },
];

const unpaired = (d: number) => (d <= 5 ? d : 10 - d);
const moment = (n: number) => Math.sqrt(n * (n + 2));

function Boxes({ d }: { d: number }) {
  return (
    <div className="flex justify-center gap-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="flex h-12 w-10 items-center justify-center rounded-md border-2 border-neutral-400 bg-white text-lg font-bold leading-none"
        >
          <span className={d > i ? "text-[#C0222E]" : "text-transparent"}>↑</span>
          <span className={d > 5 + i ? "text-[#0EA5E9]" : "text-transparent"}>↓</span>
        </div>
      ))}
    </div>
  );
}

export default function SpinOnlyMagneticMomentPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [d, setD] = useState(5);
  const [ion, setIon] = useState<string | null>("Mn2");
  const [muObs, setMuObs] = useState(4.9);

  const n = unpaired(d);
  const mu = moment(n);
  const sMu = useSmooth(mu);
  const nExact = -1 + Math.sqrt(1 + muObs * muObs);
  const nNear = Math.round(nExact);

  const controls = (
    <div>
      <Controls>
        <div>
          <FieldLabel>Pick an ion (high-spin, aqua)</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={ion}
            options={IONS.map((i) => ({ value: i.key, label: i.label }))}
            onChange={(k) => {
              const found = IONS.find((i) => i.key === k);
              if (found) {
                setD(found.d);
                setIon(found.key);
              }
            }}
          />
        </div>
        <Slider
          label={<>Number of <M tex="d" /> electrons</>}
          value={d}
          min={0}
          max={10}
          step={1}
          display={`d${d}`}
          tone={ACCENT}
          onChange={(v) => {
            setD(Math.round(v));
            setIon(null);
          }}
        />
        <Slider
          label={<>Reverse mode: observed <M tex="\mu" /></>}
          unit="BM"
          value={muObs}
          min={0}
          max={6.2}
          step={0.01}
          display={muObs.toFixed(2)}
          tone="#7C3AED"
          onChange={setMuObs}
        />
      </Controls>
      <Readout>
        <Stat label="Unpaired electrons, n" value={n} />
        <Stat label="Nature" value={n === 0 ? "Diamagnetic" : "Paramagnetic"} />
      </Readout>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={ACCENT} badge={<LiveBadge value={fmt(sMu, 2)} unit="BM" accent={ACCENT} />}>
        <Block tex={String.raw`\mu = \sqrt{n(n+2)}\ \mathrm{BM}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\mu = \sqrt{${n}(${n}+2)} = \sqrt{${n * (n + 2)}} = \mathbf{${fmt(mu, 2)}}\ \mathrm{BM}`} />
        <Block tex={String.raw`\mu_s=\sqrt{4S(S+1)},\quad S=\tfrac{n}{2}=${n / 2}`} />
      </FormulaCard>

      <Panel title={`d-orbital box diagram (d${d})`}>
        <Boxes d={d} />
        <p className="mt-3 text-center text-sm text-neutral-600">
          Red arrows fill each box first (Hund&apos;s rule). Blue arrows pair up only after all five boxes are singly filled.
        </p>
      </Panel>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="In SI units">
          <Block tex={String.raw`1\ \mathrm{BM} = 9.27\times10^{-24}\ \mathrm{A\,m^2}`} />
          <Block tex={String.raw`\mu = ${fmt(mu, 2)}\ \mathrm{BM} = ${fmt(mu * 9.27, 2)}\times10^{-24}\ \mathrm{A\,m^2}`} />
        </Panel>
        <Panel title="Reverse: find n from μ">
          <Block tex={String.raw`n(n+2)=\mu^2 \ \Rightarrow\ n=-1+\sqrt{1+\mu^2}`} />
          <Block tex={String.raw`n=-1+\sqrt{1+${fmt(muObs, 2)}^2}=${fmt(nExact, 2)}\approx \mathbf{${nNear}}`} />
          <p className="mt-2 text-sm text-neutral-600">
            {nNear > 5
              ? "More than 5 unpaired d electrons is impossible for a d-block ion."
              : `About ${nNear} unpaired electron${nNear === 1 ? "" : "s"}.`}
          </p>
        </Panel>
      </div>

      <WhatToNotice
        items={[
          <>The values climb as 1.73, 2.84, 3.87, 4.90 and 5.92 BM for <M tex="n = 1\text{ to }5" />.</>,
          <><M tex="d^5" /> gives the maximum (5.92 BM). This is why Mn²⁺ is the most paramagnetic divalent 3d ion.</>,
          <><M tex="d^0" /> and <M tex="d^{10}" /> ions (Sc³⁺, Zn²⁺) have <M tex="n = 0" />, so <M tex="\mu = 0" /> and they are diamagnetic.</>,
          <>After <M tex="d^5" />, the extra electrons pair up, so <M tex="n = 10 - d" /> and the moment falls again.</>,
          <>The same formula applies to f-block ions. Ce³⁺ is 4f¹, so <M tex="n = 1" /> and <M tex="\mu = 1.73" /> BM.</>,
        ]}
      />
    </div>
  );

  const curve = Array.from({ length: 51 }, (_, i) => ({ x: i * 0.1, y: moment(i * 0.1) }));
  const whole = [0, 1, 2, 3, 4, 5].map((k) => ({ x: k, y: moment(k) }));

  const graphTab = (
    <div className="space-y-5">
      <Panel title="Magnetic moment vs number of unpaired electrons">
        <SvgChart
          series={[
            { name: "μ = √[n(n+2)]", color: ACCENT, points: curve },
            { name: "Whole-number n", color: "#7C3AED", points: whole, markers: true, noLine: true },
          ]}
          dots={[{ x: n, y: mu, color: "#171717", label: `${fmt(mu, 2)} BM` }]}
          xDomain={[0, 5.3]}
          yDomain={[0, 6.5]}
          xTicks={[0, 1, 2, 3, 4, 5]}
          yTicks={[0, 1, 2, 3, 4, 5, 6]}
          xLabel="Unpaired electrons, n"
          yLabel="μ (BM)"
        />
      </Panel>
      <Panel title="Ions sitting on each point (high-spin aqua ions)">
        <div className="grid gap-2 text-sm sm:grid-cols-2">
          {ION_TABLE.map((r) => (
            <div
              key={r.n}
              className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2 transition-colors duration-300 ${
                r.n === n ? "border-[#C0222E] bg-red-50" : "border-neutral-200 bg-white"
              }`}
            >
              <span className="font-semibold">n = {r.n}</span>
              <span className="text-neutral-700">{r.ions}</span>
              <span className="font-semibold tabular-nums">{fmt(moment(r.n), 2)}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );

  return (
    <PageShell
      title="Spin-only Magnetic Moment"
      subtitle="μ = √[n(n+2)] BM. Fill the d-orbitals and watch the moment change."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}