"use client";
import React, { useState } from "react";
import {
  M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice,
  Panel, Note, Controls, Readout, Stat, SvgChart,
} from "./formula-ui";

const MN = "#7C3AED";
const CR = "#D97706";

const conc = (v: number) => {
  const c = Math.pow(10, v);
  return c >= 0.01 ? c.toFixed(c >= 1 ? 2 : 3) : c.toExponential(0);
};

const eMn = (pH: number, lOx: number, lRed: number) => 1.51 - (0.0592 / 5) * (lRed - lOx + 8 * pH);
const eCr = (pH: number, lOx: number, lRed: number) => 1.33 - (0.0592 / 6) * (2 * lRed - lOx + 14 * pH);

export default function OxidisingPowerVsPhPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [pH, setPH] = useState(0);
  const [lOx, setLOx] = useState(0);
  const [lRed, setLRed] = useState(0);

  const sPH = useSmooth(pH);
  const sOx = useSmooth(lOx);
  const sRed = useSmooth(lRed);

  const E1 = eMn(sPH, sOx, sRed);
  const E2 = eCr(sPH, sOx, sRed);
  const stronger = E1 > E2 ? "MnO₄⁻" : "Cr₂O₇²⁻";

  const controls = (
    <div>
      <Controls>
        <Slider label={<>pH of the solution</>} value={pH} min={0} max={14} step={0.1} display={pH.toFixed(1)} tone="#0EA5E9" onChange={setPH} />
        <Slider
          label={<>Oxidant: <M tex="[\mathrm{MnO_4^-}]" /> and <M tex="[\mathrm{Cr_2O_7^{2-}}]" /></>}
          unit="M"
          value={lOx}
          min={-4}
          max={0}
          step={0.5}
          display={conc(lOx)}
          tone={MN}
          onChange={setLOx}
        />
        <Slider
          label={<>Product: <M tex="[\mathrm{Mn^{2+}}]" /> and <M tex="[\mathrm{Cr^{3+}}]" /></>}
          unit="M"
          value={lRed}
          min={-4}
          max={0}
          step={0.5}
          display={conc(lRed)}
          tone={CR}
          onChange={setLRed}
        />
      </Controls>
      <Readout>
        <Stat label={<>E (MnO₄⁻/Mn²⁺)</>} value={`${fmt(E1, 3)} V`} />
        <Stat label={<>E (Cr₂O₇²⁻/Cr³⁺)</>} value={`${fmt(E2, 3)} V`} />
        <Stat label="Stronger oxidant" value={stronger} />
      </Readout>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={MN} badge={<LiveBadge value={fmt(E1, 3)} unit="V (MnO₄⁻)" accent={MN} />}>
        <Block tex={String.raw`\mathrm{MnO_4^-}+8\mathrm{H^+}+5e^-\rightarrow \mathrm{Mn^{2+}}+4\mathrm{H_2O}`} />
        <Block tex={String.raw`E = E^\circ - \dfrac{0.0592}{5}\log\dfrac{[\mathrm{Mn^{2+}}]}{[\mathrm{MnO_4^-}][\mathrm{H^+}]^{8}},\quad E^\circ=1.51\ \mathrm{V}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`E = 1.51 - 0.01184\,[\,${fmt(sRed, 2)} - (${fmt(sOx, 2)}) + 8(${fmt(sPH, 2)})\,] = \mathbf{${fmt(E1, 3)}}\ \mathrm{V}`} />
      </FormulaCard>

      <FormulaCard accent={CR} badge={<LiveBadge value={fmt(E2, 3)} unit="V (Cr₂O₇²⁻)" accent={CR} />}>
        <Block tex={String.raw`\mathrm{Cr_2O_7^{2-}}+14\mathrm{H^+}+6e^-\rightarrow 2\mathrm{Cr^{3+}}+7\mathrm{H_2O}`} />
        <Block tex={String.raw`E = E^\circ - \dfrac{0.0592}{6}\log\dfrac{[\mathrm{Cr^{3+}}]^{2}}{[\mathrm{Cr_2O_7^{2-}}][\mathrm{H^+}]^{14}},\quad E^\circ=1.33\ \mathrm{V}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`E = 1.33 - 0.00987\,[\,2(${fmt(sRed, 2)}) - (${fmt(sOx, 2)}) + 14(${fmt(sPH, 2)})\,] = \mathbf{${fmt(E2, 3)}}\ \mathrm{V}`} />
      </FormulaCard>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Can it oxidise Cl⁻ to Cl₂?">
          <p className="text-sm leading-6 text-neutral-700">
            Cl₂/Cl⁻ has <M tex="E^\circ = 1.36\ \mathrm{V}" />.
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              MnO₄⁻ at E = {fmt(E1, 2)} V:{" "}
              <strong className={E1 > 1.36 ? "text-emerald-600" : "text-[#C0222E]"}>{E1 > 1.36 ? "yes" : "no"}</strong>
            </li>
            <li>
              Cr₂O₇²⁻ at E = {fmt(E2, 2)} V:{" "}
              <strong className={E2 > 1.36 ? "text-emerald-600" : "text-[#C0222E]"}>{E2 > 1.36 ? "yes" : "no"}</strong>
            </li>
          </ul>
        </Panel>
        <Panel title="Drop in E per pH unit">
          <Block tex={String.raw`\mathrm{MnO_4^-}:\ \dfrac{8\times0.0592}{5}=0.0947\ \mathrm{V}`} />
          <Block tex={String.raw`\mathrm{Cr_2O_7^{2-}}:\ \dfrac{14\times0.0592}{6}=0.138\ \mathrm{V}`} />
        </Panel>
      </div>

      <WhatToNotice
        items={[
          <>Both oxidising powers <strong>fall as pH rises</strong>, because H⁺ appears in the numerator side of the half-reaction. That is why KMnO₄ and K₂Cr₂O₇ are used in acid medium.</>,
          <>Dichromate loses power faster per pH unit (0.138 V against 0.095 V), because it uses 14 H⁺.</>,
          <>At pH 0 with 1 M concentrations, E equals the standard value, 1.51 V and 1.33 V.</>,
          <>Raising the product concentration lowers E slightly. Raising the oxidant concentration raises it.</>,
        ]}
      />
      <Note>
        <strong>Extension topic.</strong> These equations hold for <strong>acidic</strong> solutions. In neutral or alkaline solution
        the products change (MnO₂ or MnO₄²⁻ for permanganate, and chromate replaces dichromate), so the lines at high pH are for comparison only.
      </Note>
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <Panel title="Electrode potential vs pH">
        <SvgChart
          series={[
            { name: "MnO₄⁻ / Mn²⁺", color: MN, points: [{ x: 0, y: eMn(0, sOx, sRed) }, { x: 14, y: eMn(14, sOx, sRed) }] },
            { name: "Cr₂O₇²⁻ / Cr³⁺", color: CR, points: [{ x: 0, y: eCr(0, sOx, sRed) }, { x: 14, y: eCr(14, sOx, sRed) }] },
          ]}
          hlines={[{ y: 1.36, label: "Cl₂/Cl⁻  1.36 V", color: "#059669" }]}
          dots={[
            { x: sPH, y: E1, color: MN, label: `${fmt(E1, 2)} V` },
            { x: sPH, y: E2, color: CR, label: `${fmt(E2, 2)} V` },
          ]}
          xDomain={[0, 14]}
          yDomain={[-1, 1.8]}
          xTicks={[0, 2, 4, 6, 8, 10, 12, 14]}
          yTicks={[-1, -0.5, 0, 0.5, 1, 1.5]}
          xLabel="pH"
          yLabel="E (V)"
          yTickFormat={(v) => v.toFixed(1)}
          height={320}
        />
      </Panel>
    </div>
  );

  return (
    <PageShell
      title="Oxidising Power vs pH"
      subtitle="Nernst equation for MnO₄⁻ and Cr₂O₇²⁻. See why acid medium is needed."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}