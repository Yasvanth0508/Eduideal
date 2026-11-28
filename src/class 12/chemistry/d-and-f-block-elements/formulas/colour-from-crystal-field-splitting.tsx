"use client";
import React, { useState } from "react";
import {
  M, Block, fmt, useSmooth, Slider, PageShell, FormulaCard, LiveBadge, WhatToNotice,
  Panel, Note, ChipGroup, Controls, Readout, Stat, FieldLabel, ColourSwatch,
} from "./formula-ui";

const ACCENT = "#0EA5E9";

type Band = { max: number; abs: string; absName: string; obs: string; obsName: string };
const BANDS: Band[] = [
  { max: 380, abs: "#6B7280", absName: "Ultraviolet", obs: "#F5F5F5", obsName: "Colourless" },
  { max: 435, abs: "#7F00FF", absName: "Violet", obs: "#C8E000", obsName: "Yellow-green" },
  { max: 480, abs: "#0047FF", absName: "Blue", obs: "#FFB000", obsName: "Yellow-orange" },
  { max: 490, abs: "#0096C8", absName: "Greenish-blue", obs: "#FF7A00", obsName: "Orange" },
  { max: 500, abs: "#00B496", absName: "Blue-green", obs: "#D01E4A", obsName: "Red-purple" },
  { max: 560, abs: "#2EB82E", absName: "Green", obs: "#8E2DA8", obsName: "Purple" },
  { max: 580, abs: "#B4D200", absName: "Yellow-green", obs: "#6A2DBE", obsName: "Violet" },
  { max: 595, abs: "#FFE000", absName: "Yellow", obs: "#1E4FD8", obsName: "Blue" },
  { max: 650, abs: "#FF8C00", absName: "Orange", obs: "#009AB4", obsName: "Greenish-blue" },
  { max: 780, abs: "#E01010", absName: "Red", obs: "#1FA050", obsName: "Green" },
  { max: Infinity, abs: "#7F1D1D", absName: "Near-infrared (edge of red)", obs: "#8EC8EA", obsName: "Pale blue" },
];

const PRESETS = [
  { id: "ti", label: "[Ti(H₂O)₆]³⁺", d: 1, delta: 243, spin: "high" as const },
  { id: "cr", label: "[Cr(H₂O)₆]³⁺", d: 3, delta: 208, spin: "high" as const },
  { id: "co", label: "[Co(NH₃)₆]³⁺", d: 6, delta: 274, spin: "low" as const },
  { id: "cu", label: "[Cu(H₂O)₆]²⁺", d: 9, delta: 150, spin: "high" as const },
  { id: "zn", label: "Zn²⁺ (d¹⁰)", d: 10, delta: 150, spin: "high" as const },
  { id: "sc", label: "Sc³⁺ (d⁰)", d: 0, delta: 250, spin: "high" as const },
];

function occupancy(d: number, spin: "high" | "low") {
  if (spin === "low") {
    const t = Math.min(d, 6);
    return { t, e: d - t };
  }
  if (d <= 3) return { t: d, e: 0 };
  if (d <= 5) return { t: 3, e: d - 3 };
  if (d <= 8) return { t: d - 2, e: 2 };
  return { t: 6, e: d - 6 };
}

function SplittingDiagram({
  t,
  e,
  coloured,
  absColour,
}: {
  t: number;
  e: number;
  coloured: boolean;
  absColour: string;
}) {
  const cx = 360;
  const bw = 36;
  const gap = 6;
  const yE = 50;
  const yT = 170;
  const egX = [0, 1].map((i) => cx - 39 + i * (bw + gap));
  const tgX = [0, 1, 2].map((i) => cx - 60 + i * (bw + gap));
  const box = (x: number, y: number, up: boolean, down: boolean, key: string) => (
    <g key={key}>
      <rect x={x} y={y} width={bw} height={bw} rx={4} fill="#fff" stroke="#525252" strokeWidth={2} />
      {up && (
        <text x={x + bw / 2 - 6} y={y + 25} textAnchor="middle" fontSize="18" fontWeight="700" fill="#C0222E">↑</text>
      )}
      {down && (
        <text x={x + bw / 2 + 6} y={y + 25} textAnchor="middle" fontSize="18" fontWeight="700" fill="#0EA5E9">↓</text>
      )}
    </g>
  );
  const midY = (yE + yT) / 2 + bw / 2;
  const ax = cx - 78;
  return (
    <svg viewBox="0 0 640 250" className="h-auto w-full" role="img">
      <line x1={40} x2={110} y1={midY} y2={midY} stroke="#737373" strokeWidth={2} />
      <text x={75} y={midY + 20} textAnchor="middle" fontSize="12" fill="#737373">free ion</text>
      <line x1={110} y1={midY} x2={cx - 92} y2={yE + bw / 2} stroke="#A3A3A3" strokeDasharray="4 4" />
      <line x1={110} y1={midY} x2={cx - 92} y2={yT + bw / 2} stroke="#A3A3A3" strokeDasharray="4 4" />
      {egX.map((x, i) => box(x, yE, e > i, e > 2 + i, `e${i}`))}
      {tgX.map((x, i) => box(x, yT, t > i, t > 3 + i, `t${i}`))}
      <text x={cx + 52} y={yE + 23} fontSize="13" fontWeight="700" fill="#404040">e_g</text>
      <text x={cx + 72} y={yT + 23} fontSize="13" fontWeight="700" fill="#404040">t₂g</text>
      <line x1={cx + 130} x2={cx + 130} y1={yE + bw / 2} y2={yT + bw / 2} stroke="#404040" strokeWidth={1.5} />
      <line x1={cx + 45 + 2} x2={cx + 130} y1={yE + bw / 2} y2={yE + bw / 2} stroke="#D4D4D4" strokeDasharray="3 3" />
      <line x1={cx + 65} x2={cx + 130} y1={yT + bw / 2} y2={yT + bw / 2} stroke="#D4D4D4" strokeDasharray="3 3" />
      <text x={cx + 142} y={midY + 4} fontSize="14" fontWeight="700" fill="#404040">Δo</text>
      {coloured ? (
        <g>
          <line x1={ax} x2={ax} y1={yT - 2} y2={yE + bw + 12} stroke={absColour} strokeWidth={4} strokeLinecap="round" />
          <polygon points={`${ax - 7},${yE + bw + 14} ${ax + 7},${yE + bw + 14} ${ax},${yE + bw + 3}`} fill={absColour} />
          <text x={ax - 10} y={midY + 4} textAnchor="end" fontSize="12" fontWeight="700" fill="#404040">hν</text>
        </g>
      ) : (
        <text x={cx - 20} y={238} textAnchor="middle" fontSize="12" fontWeight="600" fill="#737373">
          No d–d transition is possible
        </text>
      )}
    </svg>
  );
}

function Spectrum({ lambda }: { lambda: number }) {
  const x0 = 30;
  const x1 = 610;
  const pos = (l: number) => x0 + ((l - 380) / 400) * (x1 - x0);
  const inside = lambda >= 380 && lambda <= 780;
  return (
    <svg viewBox="0 0 640 120" className="h-auto w-full" role="img">
      <defs>
        <linearGradient id="specGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#6B00D6" />
          <stop offset="15%" stopColor="#0030FF" />
          <stop offset="27%" stopColor="#00C8FF" />
          <stop offset="33%" stopColor="#00E060" />
          <stop offset="50%" stopColor="#FFEE00" />
          <stop offset="60%" stopColor="#FF8000" />
          <stop offset="80%" stopColor="#FF0000" />
          <stop offset="100%" stopColor="#600000" />
        </linearGradient>
      </defs>
      <rect x={x0} y={40} width={x1 - x0} height={30} rx={6} fill="url(#specGrad)" />
      {[400, 450, 500, 550, 600, 650, 700, 750].map((l) => (
        <g key={l}>
          <line x1={pos(l)} x2={pos(l)} y1={70} y2={76} stroke="#737373" />
          <text x={pos(l)} y={92} textAnchor="middle" fontSize="11" fill="#737373">{l}</text>
        </g>
      ))}
      <text x={(x0 + x1) / 2} y={112} textAnchor="middle" fontSize="12" fontWeight="600" fill="#404040">Wavelength (nm)</text>
      {inside ? (
        <g>
          <line x1={pos(lambda)} x2={pos(lambda)} y1={30} y2={70} stroke="#171717" strokeWidth={3} />
          <polygon points={`${pos(lambda) - 6},22 ${pos(lambda) + 6},22 ${pos(lambda)},32`} fill="#171717" />
          <text
            x={pos(lambda)}
            y={16}
            textAnchor={pos(lambda) > 560 ? "end" : pos(lambda) < 80 ? "start" : "middle"}
            fontSize="12"
            fontWeight="700"
            fill="#171717"
          >
            absorbs {Math.round(lambda)} nm
          </text>
        </g>
      ) : (
        <text x={x1} y={22} textAnchor="end" fontSize="12" fontWeight="700" fill="#171717">
          {lambda > 780 ? `absorbs ${Math.round(lambda)} nm → beyond the red end →` : `absorbs ${Math.round(lambda)} nm → ultraviolet`}
        </text>
      )}
    </svg>
  );
}

export default function ColourFromCrystalFieldSplittingPage() {
  const [tab, setTab] = useState<"formula" | "graph">("formula");
  const [d, setD] = useState(1);
  const [delta, setDelta] = useState(243);
  const [spin, setSpin] = useState<"high" | "low">("high");
  const [preset, setPreset] = useState<string | null>("ti");

  const sDelta = useSmooth(delta);
  const { t, e } = occupancy(d, spin);
  const unpT = t - 2 * Math.max(0, t - 3);
  const unpE = e - 2 * Math.max(0, e - 2);
  const n = unpT + unpE;
  const mu = Math.sqrt(n * (n + 2));
  const coef = -0.4 * t + 0.6 * e;
  const lambda = 119627 / delta;
  const sLambda = 119627 / sDelta;
  const coloured = d > 0 && d < 10;
  const band = BANDS.find((b) => lambda < b.max)!;
  const obsColour = coloured ? band.obs : "#F5F5F5";
  const obsName = coloured ? band.obsName : "Colourless (no d–d transition)";
  const spinMatters = d >= 4 && d <= 7;

  const controls = (
    <div>
      <Controls>
        <div>
          <FieldLabel>Real complexes</FieldLabel>
          <ChipGroup
            tone={ACCENT}
            value={preset}
            options={PRESETS.map((p) => ({ value: p.id, label: p.label }))}
            onChange={(v) => {
              const p = PRESETS.find((x) => x.id === v);
              if (p) {
                setD(p.d);
                setDelta(p.delta);
                setSpin(p.spin);
                setPreset(p.id);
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
            setPreset(null);
          }}
        />
        <Slider
          label={<>Splitting <M tex="\Delta_o" /></>}
          unit="kJ/mol"
          value={delta}
          min={100}
          max={420}
          step={1}
          display={String(delta)}
          tone="#7C3AED"
          onChange={(v) => {
            setDelta(Math.round(v));
            setPreset(null);
          }}
        />
        <div>
          <FieldLabel>Electron arrangement</FieldLabel>
          <ChipGroup
            tone="#059669"
            value={spin}
            options={[
              { value: "high", label: "High spin" },
              { value: "low", label: "Low spin" },
            ]}
            onChange={(v) => {
              setSpin(v as "high" | "low");
              setPreset(null);
            }}
          />
          <p className="mt-2 text-xs text-neutral-500">
            {spinMatters ? "Spin choice changes the result for d⁴ to d⁷." : "Spin choice makes no difference for this d count."}
          </p>
        </div>
      </Controls>
      <Readout>
        <Stat label="t₂g / e_g electrons" value={`${t} / ${e}`} />
        <Stat label="Unpaired electrons" value={n} />
        <Stat label="Spin-only μ" value={`${fmt(mu, 2)} BM`} />
      </Readout>
    </div>
  );

  const formulaTab = (
    <div className="space-y-5">
      <FormulaCard
        accent={ACCENT}
        badge={<LiveBadge value={coloured ? `${Math.round(sLambda)} nm` : "none"} unit="absorbed" accent={ACCENT} />}
      >
        <Block tex={String.raw`E = h\nu = \dfrac{hc}{\lambda}\ \Rightarrow\ \lambda\,(\mathrm{nm}) \approx \dfrac{119627}{\Delta_o\,(\mathrm{kJ\,mol^{-1}})}`} />
        <div className="mx-auto h-px w-24 bg-neutral-200" />
        {coloured ? (
          <Block tex={String.raw`\lambda \approx \dfrac{119627}{${Math.round(sDelta)}} = \mathbf{${Math.round(sLambda)}}\ \mathrm{nm}`} />
        ) : (
          <Block tex={String.raw`d^{${d}}:\ \text{no electron can be promoted, so there is no d–d absorption}`} />
        )}
      </FormulaCard>

      <Panel title="Colour absorbed and colour seen">
        <div className="grid gap-4 sm:grid-cols-2">
          <ColourSwatch
            colour={coloured ? band.abs : "#E5E5E5"}
            title="Absorbed"
            caption={coloured ? `${band.absName} (${Math.round(lambda)} nm)` : "Nothing in the visible region"}
          />
          <ColourSwatch colour={obsColour} title="Observed (complementary)" caption={obsName} />
        </div>
      </Panel>

      <Panel title="Crystal field stabilisation energy (octahedral)">
        <Block tex={String.raw`\mathrm{CFSE} = (-0.4\,n_{t_{2g}} + 0.6\,n_{e_g})\,\Delta_o`} />
        <Block tex={String.raw`= (-0.4\times${t} + 0.6\times${e})\,\Delta_o = \mathbf{${fmt(coef, 1)}}\,\Delta_o = ${fmt(coef * delta, 0)}\ \mathrm{kJ\,mol^{-1}}`} />
        <p className="mt-2 text-center text-xs text-neutral-500">Pairing energy is ignored in this simple estimate.</p>
      </Panel>

      <WhatToNotice
        items={[
          <>Colour appears only when an electron can jump from <M tex="t_{2g}" /> to <M tex="e_g" />. This needs a partly filled d-subshell.</>,
          <><M tex="d^0" /> (Sc³⁺, Ti⁴⁺) and <M tex="d^{10}" /> (Zn²⁺, Cd²⁺, Cu⁺) ions are colourless. <M tex="d^9" /> Cu²⁺ is coloured.</>,
          <>The colour you see is the <strong>complementary</strong> colour of the light absorbed.</>,
          <>A stronger ligand gives a larger <M tex="\Delta_o" />, a shorter absorbed wavelength and a different colour.</>,
          <>A large <M tex="\Delta_o" /> with <M tex="d^6" /> favours low spin (<M tex="t_{2g}^6" />), which is why Co(III) complexes are very stable.</>,
        ]}
      />
    </div>
  );

  const graphTab = (
    <div className="space-y-5">
      <Panel title="Where the absorption falls in the visible spectrum">
        {coloured ? (
          <Spectrum lambda={lambda} />
        ) : (
          <p className="py-6 text-center text-sm text-neutral-600">
            With d{d}, no d–d transition exists, so no wavelength is absorbed. The ion looks colourless.
          </p>
        )}
      </Panel>
      <Panel title="Octahedral d-orbital splitting">
        <SplittingDiagram t={t} e={e} coloured={coloured} absColour={band.abs} />
      </Panel>
      <Note tone="blue">
        Red arrows are spin-up and blue arrows are spin-down. The coloured arrow shows the electron absorbing a photon of energy
        <M tex="\Delta_o" /> and jumping to <M tex="e_g" />.
      </Note>
    </div>
  );

  return (
    <PageShell
      title="Colour from Crystal Field Splitting"
      subtitle="Δo sets the wavelength absorbed. You see the complementary colour."
      tab={tab}
      setTab={setTab}
      controls={controls}
      content={tab === "formula" ? formulaTab : graphTab}
    />
  );
}