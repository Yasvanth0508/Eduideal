"use client";
import React, { useState } from "react";
import {
  M, Block, fmt, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice,
  Panel, Note, ChipGroup, Controls, Readout, Stat, FieldLabel, ColourSwatch, SvgChart,
} from "./formula-ui";

const ACCENT = "#C026D3";

type Preset = {
  id: string;
  label: string;
  oxName: string;
  redName: string;
  nOx: number;
  nRed: number;
  eq: string;
  before: { c: string; t: string };
  after: { c: string; t: string };
  note: string;
};

const PRESETS: Preset[] = [
  {
    id: "mn-fe",
    label: "KMnO₄ + Fe²⁺",
    oxName: "MnO₄⁻ (acidic)",
    redName: "Fe²⁺",
    nOx: 5,
    nRed: 1,
    eq: String.raw`\mathrm{MnO_4^-}+5\mathrm{Fe^{2+}}+8\mathrm{H^+}\rightarrow \mathrm{Mn^{2+}}+5\mathrm{Fe^{3+}}+4\mathrm{H_2O}`,
    before: { c: "#E9E27A", t: "Pale yellow (Fe³⁺ forms)" },
    after: { c: "#C026D3", t: "Permanent pink: KMnO₄ is its own indicator" },
    note: "Use dilute H₂SO₄. Never use HCl, because MnO₄⁻ would oxidise Cl⁻.",
  },
  {
    id: "mn-ox",
    label: "KMnO₄ + oxalate",
    oxName: "MnO₄⁻ (acidic)",
    redName: "C₂O₄²⁻",
    nOx: 5,
    nRed: 2,
    eq: String.raw`2\mathrm{MnO_4^-}+5\mathrm{C_2O_4^{2-}}+16\mathrm{H^+}\rightarrow 2\mathrm{Mn^{2+}}+10\mathrm{CO_2}+8\mathrm{H_2O}`,
    before: { c: "#F4F4F5", t: "Colourless (Mn²⁺ forms)" },
    after: { c: "#C026D3", t: "Permanent pink: KMnO₄ is its own indicator" },
    note: "Warm the oxalate solution to about 60–70 °C. The first drops react slowly until Mn²⁺ begins to catalyse the reaction.",
  },
  {
    id: "mn-s2o3",
    label: "KMnO₄ + thiosulphate",
    oxName: "MnO₄⁻ (neutral)",
    redName: "S₂O₃²⁻",
    nOx: 3,
    nRed: 8,
    eq: String.raw`8\mathrm{MnO_4^-}+3\mathrm{S_2O_3^{2-}}+\mathrm{H_2O}\rightarrow 8\mathrm{MnO_2}+6\mathrm{SO_4^{2-}}+2\mathrm{OH^-}`,
    before: { c: "#7C4A21", t: "Brown MnO₂ precipitate forms" },
    after: { c: "#C026D3", t: "Pink once the thiosulphate is used up" },
    note: "In neutral medium MnO₄⁻ gains only 3 electrons (Mn⁷⁺ to Mn⁴⁺), so n-factor = 3. Each S₂O₃²⁻ loses 8 electrons.",
  },
  {
    id: "cr-fe",
    label: "K₂Cr₂O₇ + Fe²⁺",
    oxName: "Cr₂O₇²⁻ (acidic)",
    redName: "Fe²⁺",
    nOx: 6,
    nRed: 1,
    eq: String.raw`\mathrm{Cr_2O_7^{2-}}+14\mathrm{H^+}+6\mathrm{Fe^{2+}}\rightarrow 2\mathrm{Cr^{3+}}+6\mathrm{Fe^{3+}}+7\mathrm{H_2O}`,
    before: { c: "#4C9F5B", t: "Green (Cr³⁺ forms)" },
    after: { c: "#F08A1C", t: "Orange. An external indicator (diphenylamine) is needed" },
    note: "Unlike KMnO₄, dichromate is not a self-indicator. Its orange colour is hidden by green Cr³⁺, so an indicator is added.",
  },
];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export default function TitrationEquationPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [pid, setPid] = useState("mn-fe");
  const [mOx, setMOx] = useState(0.02);
  const [mRed, setMRed] = useState(0.05);
  const [vRed, setVRed] = useState(20);
  const [vAdd, setVAdd] = useState(0);

  const p = PRESETS.find((x) => x.id === pid)!;
  const nOxAmt = mOx * p.nOx;
  const nRedAmt = mRed * p.nRed;
  const vEnd = (nRedAmt * vRed) / nOxAmt;
  const NV = nRedAmt * vRed;
  const vMax = Math.max(20, Math.ceil((vEnd * 2) / 5) * 5);
  const vA = Math.min(vAdd, vMax);

  const g = gcd(p.nOx, p.nRed);
  const ratioOx = p.nRed / g;
  const ratioRed = p.nOx / g;

  const atEnd = Math.abs(vA - vEnd) <= 0.25;
  const status = atEnd ? "end" : vA < vEnd ? "before" : "after";
  const flask =
    status === "before"
      ? p.before
      : status === "end"
      ? { c: p.after.c, t: "Endpoint: first permanent colour change" }
      : p.after;

  const remaining = (v: number) => Math.max(0, NV - nOxAmt * v);
  const excess = (v: number) => Math.max(0, nOxAmt * v - NV);
  const yMax = Math.max(NV, nOxAmt * vMax - NV, 1e-9) * 1.05;

  const controls = (
    <div>
      <Controls>
        <div>
          <FieldLabel>Titration</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={pid}
            options={PRESETS.map((x) => ({ value: x.id, label: x.label }))}
            onChange={(v) => {
              setPid(v);
              setVAdd(0);
            }}
          />
        </div>
        <Slider label={<>Oxidant molarity (burette)</>} unit="M" value={mOx} min={0.01} max={0.1} step={0.005} display={mOx.toFixed(3)} tone={ACCENT} onChange={setMOx} />
        <Slider label={<>Reductant molarity (flask)</>} unit="M" value={mRed} min={0.01} max={0.1} step={0.005} display={mRed.toFixed(3)} tone="#0EA5E9" onChange={setMRed} />
        <Slider label={<>Reductant volume (flask)</>} unit="mL" value={vRed} min={10} max={50} step={1} display={String(vRed)} tone="#059669" onChange={setVRed} />
        <Slider label={<>Titrant added so far</>} unit="mL" value={vA} min={0} max={vMax} step={0.5} display={vA.toFixed(1)} tone="#D97706" onChange={setVAdd} />
      </Controls>
      <Readout>
        <Stat label="n-factor of oxidant" value={p.nOx} />
        <Stat label="n-factor of reductant" value={p.nRed} />
        <Stat label="Mole ratio ox : red" value={`${ratioOx} : ${ratioRed}`} />
      </Readout>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={ACCENT} badge={<LiveBadge value={fmt(vEnd, 2)} unit="mL to endpoint" accent={ACCENT} />}>
        <Block tex={String.raw`N_{\mathrm{ox}}V_{\mathrm{ox}} = N_{\mathrm{red}}V_{\mathrm{red}},\qquad N = M\times n`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`(${fmt(mOx, 3)}\times${p.nOx})\,V_{\mathrm{ox}} = (${fmt(mRed, 3)}\times${p.nRed})(${vRed})`} />
        <Block tex={String.raw`V_{\mathrm{ox}} = \mathbf{${fmt(vEnd, 2)}}\ \mathrm{mL}`} />
      </FormulaCard>

      <Panel title="Balanced equation">
        <Block tex={p.eq} />
        <p className="mt-2 text-center text-sm text-neutral-600">
          Oxidant: {p.oxName}. Reductant: {p.redName}.
        </p>
      </Panel>

      <Panel title="Flask at this point">
        <ColourSwatch
          colour={flask.c}
          title={status === "before" ? "Before the endpoint" : status === "end" ? "At the endpoint" : "After the endpoint"}
          caption={flask.t}
        />
        <p className="mt-3 text-sm text-neutral-600">
          Added {fmt(vA, 1)} mL of {fmt(vEnd, 2)} mL needed.{" "}
          {status === "before" && "The reductant is still in excess."}
          {status === "end" && "The reductant has just been used up."}
          {status === "after" && "The oxidant is now in excess."}
        </p>
      </Panel>

      <Note>{p.note}</Note>

      <WhatToNotice
        items={[
          <>The n-factor is the number of electrons gained or lost per formula unit. The mole ratio is its <strong>reverse</strong>: 5 : 1 in n-factors becomes 1 : 5 in moles.</>,
          <>MnO₄⁻ has n = 5 in acid but n = 3 in neutral medium, so the same KMnO₄ gives a different endpoint volume.</>,
          <>Cr₂O₇²⁻ gains 6 electrons (both Cr go from +6 to +3), so its n-factor is 6.</>,
          <>Double the oxidant molarity and the endpoint volume halves.</>,
        ]}
      />
    </div>
  );

  const pts = Array.from({ length: 41 }, (_, i) => (vMax * i) / 40);
  const graphTab = (
    <div className="space-y-5">
      <Panel title="Milli-equivalents in the flask as titrant is added">
        <SvgChart
          series={[
            { name: "Reductant remaining", color: "#0EA5E9", points: pts.map((v) => ({ x: v, y: remaining(v) })) },
            { name: "Excess oxidant", color: ACCENT, points: pts.map((v) => ({ x: v, y: excess(v) })) },
          ]}
          dots={[
            { x: vEnd, y: 0, color: "#059669", label: "endpoint" },
            ...(atEnd
              ? []
              : [{ x: vA, y: status === "before" ? remaining(vA) : excess(vA), color: "#171717", label: `${fmt(vA, 1)} mL` }]),
          ]}
          xDomain={[0, vMax]}
          yDomain={[0, yMax]}
          xTicks={[0, 1, 2, 3, 4, 5].map((i) => (vMax * i) / 5)}
          yTicks={[0, 1, 2, 3, 4].map((i) => (yMax * i) / 4)}
          xTickFormat={(v) => v.toFixed(0)}
          yTickFormat={(v) => v.toFixed(yMax < 1 ? 2 : 1)}
          xLabel="Titrant added (mL)"
          yLabel="meq in flask"
          height={320}
        />
      </Panel>
      <Note tone="blue">
        The two lines cross the axis at the same point. That is the equivalence point, where
        <M tex="N_{\mathrm{ox}}V_{\mathrm{ox}} = N_{\mathrm{red}}V_{\mathrm{red}}" />.
      </Note>
    </div>
  );

  return (
    <PageShell
      title="Titration Equation"
      subtitle="N₁V₁ = N₂V₂ with n-factors for KMnO₄ and K₂Cr₂O₇ titrations."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}