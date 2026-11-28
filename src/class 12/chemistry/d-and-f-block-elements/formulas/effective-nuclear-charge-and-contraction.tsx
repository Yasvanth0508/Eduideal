"use client";
import React, { useState } from "react";
import {
  M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice,
  Panel, Note, ChipGroup, Controls, Readout, Stat, FieldLabel, SvgChart,
} from "./formula-ui";

const ACCENT = "#7C3AED";
const ZEFF0 = 3.0;

const LN = ["La", "Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu"];
const AN = ["Ac", "Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr"];
// Ln3+ radii in pm (six-coordinate, Shannon)
const LN_REAL = [103.2, 101, 99, 98.3, 97, 95.8, 94.7, 93.8, 92.3, 91.2, 90.1, 89, 88, 86.8, 86.1];

type Ser = "ln" | "an";

export default function EffectiveNuclearChargePage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [ser, setSer] = useState<Ser>("ln");
  const [idx, setIdx] = useState(14);
  const [s, setS] = useState(0.9);

  const ss = useSmooth(s);
  const syms = ser === "ln" ? LN : AN;
  const z0 = ser === "ln" ? 57 : 89;
  const r0 = ser === "ln" ? 103.2 : 112;

  const zeffAt = (k: number) => ZEFF0 + k * (1 - ss);
  const rAt = (k: number) => r0 * Math.sqrt(ZEFF0 / zeffAt(k));

  const Z = z0 + idx;
  const zeff = zeffAt(idx);
  const sigma = Z - zeff;
  const r = rAt(idx);
  const shrink = ((r0 - r) / r0) * 100;

  const controls = (
    <div>
      <Controls>
        <div>
          <FieldLabel>Series</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={ser}
            options={[
              { value: "ln", label: "Lanthanoids (4f)" },
              { value: "an", label: "Actinoids (5f)" },
            ]}
            onChange={(v) => {
              setSer(v as Ser);
              setS(v === "ln" ? 0.9 : 0.85);
            }}
          />
        </div>
        <Slider
          label={<>Element along the series</>}
          value={idx}
          min={0}
          max={14}
          step={1}
          display={`${syms[idx]} (${idx} f e⁻)`}
          tone={ACCENT}
          onChange={(v) => setIdx(Math.round(v))}
        />
        <Slider
          label={<>Screening per f electron, <M tex="s" /></>}
          value={s}
          min={0}
          max={1}
          step={0.01}
          display={s.toFixed(2)}
          tone="#D97706"
          onChange={setS}
        />
      </Controls>
      <Readout>
        <Stat label="Atomic number, Z" value={Z} />
        <Stat label="Screening, σ" value={fmt(sigma, 2)} />
        <Stat label="Effective charge, Zeff" value={fmt(zeff, 2)} />
        <Stat label="Size change vs first element" value={`−${fmt(shrink, 1)} %`} />
      </Readout>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard accent={ACCENT} badge={<LiveBadge value={fmt(zeff, 2)} unit="Zeff" accent={ACCENT} />}>
        <Block tex={String.raw`Z_{\mathrm{eff}} = Z - \sigma`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        <Block tex={String.raw`\text{Toy model: } Z_{\mathrm{eff}} = ${fmt(ZEFF0, 1)} + n_f\,(1 - s) = ${fmt(ZEFF0, 1)} + ${idx}\,(1 - ${fmt(ss, 2)}) = \mathbf{${fmt(zeff, 2)}}`} />
        <Block tex={String.raw`\sigma = Z - Z_{\mathrm{eff}} = ${Z} - ${fmt(zeff, 2)} = ${fmt(sigma, 2)}`} />
      </FormulaCard>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Relative size">
          <Block tex={String.raw`r \propto \dfrac{1}{\sqrt{Z_{\mathrm{eff}}}}\ \Rightarrow\ r = ${fmt(r0, 1)}\sqrt{\dfrac{${fmt(ZEFF0, 1)}}{${fmt(zeff, 2)}}} = \mathbf{${fmt(r, 1)}}\ \mathrm{pm}`} />
          <p className="mt-2 text-sm text-neutral-600">Ionic-radius scale (M³⁺). Illustrative only.</p>
        </Panel>
        <Panel title="Zr and Hf">
          <p className="text-sm leading-6 text-neutral-700">
            Between Zr (4d) and Hf (5d) the 14 lanthanoids are inserted. Their contraction cancels the
            expected size increase, so <strong>Zr and Hf have almost identical radii</strong> and very similar chemistry.
          </p>
        </Panel>
      </div>

      <Note>
        <strong>Illustrative model, not a Slater calculation.</strong> It assumes each added 4f/5f electron screens only a fraction <M tex="s" /> of the extra
        proton added to the nucleus. The first element starts at <M tex="Z_{\mathrm{eff}} = 3" />. Real values need Slater&apos;s rules or quantum calculations.
      </Note>

      <WhatToNotice
        items={[
          <>Each step adds one proton and one f electron. If the f electron screened perfectly (<M tex="s = 1" />), <M tex="Z_{\mathrm{eff}}" /> would not change and there would be no contraction.</>,
          <>f orbitals are diffuse and badly shaped for screening, so <M tex="s" /> is below 1 and <M tex="Z_{\mathrm{eff}}" /> keeps rising. The atoms shrink steadily. This is the <strong>lanthanoid contraction</strong>.</>,
          <>5f electrons screen even worse than 4f. Switch to actinoids and see the contraction grow, which is why actinoid contraction is greater.</>,
          <>Drag the slider to 0 and the shrinkage becomes dramatic. That shows why poor shielding is the whole cause.</>,
        ]}
      />
    </div>
  );

  const ks = Array.from({ length: 15 }, (_, i) => i);
  const zMax = Math.ceil(ZEFF0 + 14 * (1 - ss) + 0.5);
  const zStep = Math.max(1, Math.round((zMax - 3) / 5));
  const zTicks: number[] = [];
  for (let v = 3; v <= zMax; v += zStep) zTicks.push(v);

  const graphTab = (
    <div className="space-y-5">
      <Panel title={`Size across the ${ser === "ln" ? "lanthanoid" : "actinoid"} series (M³⁺, pm)`}>
        <SvgChart
          series={[
            { name: "Toy model", color: ACCENT, points: ks.map((k) => ({ x: k, y: rAt(k) })), markers: true },
            ...(ser === "ln"
              ? [{ name: "Measured Ln³⁺ radii", color: "#059669", points: ks.map((k) => ({ x: k, y: LN_REAL[k] })), dashed: true }]
              : []),
          ]}
          dots={[{ x: idx, y: r, color: "#171717", label: `${syms[idx]} ${fmt(r, 1)} pm` }]}
          xDomain={[-0.4, 14.4]}
          yDomain={[40, 120]}
          xTicks={ks}
          yTicks={[40, 60, 80, 100, 120]}
          xTickFormat={(v) => syms[Math.round(v)] ?? ""}
          xLabel="Element"
          yLabel="Radius (pm)"
          height={320}
        />
      </Panel>
      <Panel title="Effective nuclear charge across the series">
        <SvgChart
          series={[{ name: "Zeff (toy model)", color: "#D97706", points: ks.map((k) => ({ x: k, y: zeffAt(k) })), markers: true }]}
          dots={[{ x: idx, y: zeff, color: "#171717", label: fmt(zeff, 2) }]}
          xDomain={[-0.4, 14.4]}
          yDomain={[3, zMax]}
          xTicks={ks}
          yTicks={zTicks}
          xTickFormat={(v) => syms[Math.round(v)] ?? ""}
          xLabel="Element"
          yLabel="Zeff"
          height={280}
        />
      </Panel>
    </div>
  );

  return (
    <PageShell
      title="Effective Nuclear Charge and Contraction"
      subtitle="Zeff = Z − σ. Poor f-electron screening makes atoms shrink along the series."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}