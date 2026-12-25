"use client";

import React from "react";
import { Section } from "./topic-ui";

function StructuralIsomerDiagram() {
  const comparisons = [
    {
      title: "Ionisation",
      left: "[Co(NH₃)₅SO₄]Br",
      right: "[Co(NH₃)₅Br]SO₄",
      detail: "SO₄²⁻ and Br⁻ exchange inside and outside the coordination sphere.",
      changed: "SO₄²⁻ / Br⁻",
    },
    {
      title: "Linkage",
      left: "Co—O—N=O",
      right: "Co—N(O)₂",
      detail: "The ambidentate NO₂⁻ ligand attaches through O or N.",
      changed: "O donor / N donor",
    },
    {
      title: "Coordination",
      left: "[Cr(NH₃)₆][Co(CN)₆]",
      right: "[Co(NH₃)₆][Cr(CN)₆]",
      detail: "Ligand sets exchange between the complex cation and anion.",
      changed: "Cr / Co",
    },
    {
      title: "Hydrate (solvate)",
      left: "[Cr(H₂O)₆]Cl₃",
      right: "[Cr(H₂O)₅Cl]Cl₂·H₂O",
      detail: "Water shifts between a coordinated ligand and crystal water.",
      changed: "bound / free H₂O",
    },
  ];

  return (
    <figure className="my-4 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
      <figcaption className="mb-3 text-sm font-semibold text-neutral-900">
        Structural isomerism: what changes?
      </figcaption>
      <div className="grid gap-3 sm:grid-cols-2">
        {comparisons.map((item) => (
          <div key={item.title} className="rounded-lg border border-neutral-200 bg-neutral-50/60 p-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{item.title}</h3>
            <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
              <span className="break-words text-sm font-semibold text-neutral-800">{item.left}</span>
              <span className="text-neutral-400" aria-hidden="true">↔</span>
              <span className="break-words text-sm font-semibold text-neutral-800">{item.right}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-neutral-600">{item.detail}</p>
            <p className="mt-1 text-[11px] font-medium text-[#C0222E]">Key change: {item.changed}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

function SquarePlanarPair({ kind }: { kind: "cis" | "trans" }) {
  const cis = kind === "cis";
  const positions = cis
    ? [
        { x: 105, y: 25, label: "Cl" },
        { x: 165, y: 85, label: "Cl" },
        { x: 105, y: 145, label: "NH₃" },
        { x: 45, y: 85, label: "NH₃" },
      ]
    : [
        { x: 105, y: 25, label: "Cl" },
        { x: 165, y: 85, label: "NH₃" },
        { x: 105, y: 145, label: "Cl" },
        { x: 45, y: 85, label: "NH₃" },
      ];

  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-3">
      <h3 className="text-center text-sm font-semibold text-neutral-900">{cis ? "Cis" : "Trans"}</h3>
      <svg viewBox="0 0 210 170" className="mx-auto mt-1 h-36 w-full max-w-[210px]" role="img" aria-label={`${kind} square-planar [Pt(NH3)2Cl2] isomer`}>
        <line x1="105" y1="85" x2="105" y2="25" stroke="#737373" strokeWidth="2" />
        <line x1="105" y1="85" x2="165" y2="85" stroke="#737373" strokeWidth="2" />
        <line x1="105" y1="85" x2="105" y2="145" stroke="#737373" strokeWidth="2" />
        <line x1="105" y1="85" x2="45" y2="85" stroke="#737373" strokeWidth="2" />
        <circle cx="105" cy="85" r="17" fill="#262626" />
        <text x="105" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="white">Pt</text>
        {positions.map((position, index) => (
          <g key={`${position.label}-${index}`}>
            <circle cx={position.x} cy={position.y} r="18" fill={position.label === "Cl" ? "#FEE2E2" : "#E5E7EB"} stroke={position.label === "Cl" ? "#C0222E" : "#737373"} />
            <text x={position.x} y={position.y + 4} textAnchor="middle" fontSize={position.label === "Cl" ? "12" : "10"} fontWeight="600" fill="#262626">{position.label}</text>
          </g>
        ))}
      </svg>
      <p className="text-center text-xs text-neutral-600">[Pt(NH₃)₂Cl₂]</p>
    </div>
  );
}

function OctahedralIsomerDiagram({ kind }: { kind: "fac" | "mer" }) {
  const nodes = [
    { id: "top", x: 100, y: 18 },
    { id: "bottom", x: 100, y: 162 },
    { id: "left", x: 32, y: 88 },
    { id: "back", x: 100, y: 50 },
    { id: "right", x: 168, y: 88 },
    { id: "front", x: 100, y: 126 },
  ];
  const edges = [
    ["left", "back"], ["back", "right"], ["right", "front"], ["front", "left"],
    ["top", "left"], ["top", "back"], ["top", "right"], ["top", "front"],
    ["bottom", "left"], ["bottom", "back"], ["bottom", "right"], ["bottom", "front"],
  ];
  const aPositions = kind === "fac" ? ["top", "left", "back"] : ["top", "bottom", "left"];

  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-3">
      <h3 className="text-center text-sm font-semibold text-neutral-900">{kind === "fac" ? "fac" : "mer"}</h3>
      <svg viewBox="0 0 200 190" className="mx-auto h-40 w-full max-w-[200px]" role="img" aria-label={`${kind} octahedral MA3B3 arrangement`}>
        {edges.map(([from, to]) => {
          const start = nodes.find((node) => node.id === from)!;
          const end = nodes.find((node) => node.id === to)!;
          return <line key={`${from}-${to}`} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#9CA3AF" strokeWidth="1.4" />;
        })}
        <circle cx="100" cy="88" r="14" fill="#262626" />
        <text x="100" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="white">M</text>
        {nodes.map((node) => {
          const isA = aPositions.includes(node.id);
          return (
            <g key={node.id}>
              <circle cx={node.x} cy={node.y} r="13" fill={isA ? "#FEE2E2" : "#DBEAFE"} stroke={isA ? "#C0222E" : "#2563EB"} strokeWidth="1.5" />
              <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={isA ? "#991B1B" : "#1E40AF"}>{isA ? "A" : "B"}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-center text-xs leading-5 text-neutral-600">
        {kind === "fac" ? "Three A ligands share one face; all A–A pairs are cis." : "The A ligands lie on a meridian; one A–A pair is trans."}
      </p>
    </div>
  );
}

function OpticalPairDiagram() {
  const donorPositions = [
    [45, 30], [135, 30], [155, 80], [135, 130], [45, 130], [25, 80],
  ];
  const chelatePaths = [
    { d: "M45 30 C65 7 115 7 135 30", color: "#C0222E" },
    { d: "M155 80 C177 95 158 123 135 130", color: "#2563EB" },
    { d: "M45 130 C20 125 5 100 25 80", color: "#059669" },
  ];

  const helixSketch = (mirror: boolean) => (
    <svg
      viewBox="0 0 180 160"
      className="mx-auto h-32 w-full max-w-[180px]"
      role="img"
      aria-label={`Schematic ${mirror ? "lambda" : "delta"} chelate arrangement`}
    >
      <g transform={mirror ? "translate(180 0) scale(-1 1)" : undefined}>
        {donorPositions.map(([x, y], index) => (
          <line key={`bond-${index}`} x1="90" y1="80" x2={x} y2={y} stroke="#9CA3AF" strokeWidth="1.3" />
        ))}
        {chelatePaths.map((path, index) => (
          <path key={`chelate-${index}`} d={path.d} fill="none" stroke={path.color} strokeWidth="3" strokeLinecap="round" />
        ))}
        {donorPositions.map(([x, y], index) => (
          <circle key={`donor-${index}`} cx={x} cy={y} r="4.5" fill="#FFFFFF" stroke="#737373" strokeWidth="1.5" />
        ))}
      </g>
      <circle cx="90" cy="80" r="15" fill="#262626" />
      <text x="90" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="white">Co</text>
    </svg>
  );

  return (
    <figure className="my-4 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
      <figcaption className="text-sm font-semibold text-neutral-900">
        Optical isomerism in [Co(en)₃]³⁺
      </figcaption>
      <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-lg border border-neutral-200 bg-neutral-50/50 p-2 text-center">
          {helixSketch(false)}
          <p className="text-sm font-semibold text-neutral-800">Δ</p>
        </div>
        <span className="text-center text-lg text-neutral-400" aria-hidden="true">mirror images</span>
        <div className="rounded-lg border border-neutral-200 bg-neutral-50/50 p-2 text-center">
          {helixSketch(true)}
          <p className="text-sm font-semibold text-neutral-800">Λ</p>
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-neutral-600">
        Same formula and connectivity; opposite chelate-helicity. The pair are non-superimposable mirror images.
      </p>
    </figure>
  );
}

export default function Isomerism() {
  return (
    <div className="space-y-6">
      <Section topic={7} n={1} title="General definition">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Compounds with the same molecular formula but different arrangements
            of atoms, and therefore different properties, are called isomers.
            The phenomenon is called isomerism.
          </li>
          <li>
            Two main types: <strong>structural isomerism</strong> and{" "}
            <strong>stereoisomerism</strong>.
          </li>
        </ul>
      </Section>

      <Section topic={7} n={2} title="Structural isomerism">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <p>
              <strong>(a) Ionisation isomerism:</strong> the counter ion and
              the ligand are exchanged.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                [Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄ differ in their counter ion
                (primary valency).
              </li>
            </ul>
          </li>
          <li>
            <p>
              <strong>(b) Linkage isomerism:</strong> the same ligand is
              attached through different donor atoms. This occurs with
              ambidentate ligands.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                [Co(NH₃)₅(ONO)]Cl₂ (red) and [Co(NH₃)₅(NO₂)]Cl₂ (yellow).
              </li>
            </ul>
          </li>
          <li>
            <p>
              <strong>(c) Coordination isomerism:</strong> the ligands are
              exchanged between the cation and the anion of a coordination
              compound.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>[Cr(NH₃)₆][Co(CN)₆] and [Co(NH₃)₆][Cr(CN)₆].</li>
            </ul>
          </li>
          <li>
            <p>
              <strong>(d) Solvate (hydrate) isomerism:</strong> the solvent
              molecule (water) is either a ligand or a free solvent molecule.
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                [Cr(H₂O)₆]Cl₃ (violet) and [Cr(H₂O)₅Cl]Cl₂·H₂O (grey-green).
              </li>
            </ul>
          </li>
        </ul>
        <StructuralIsomerDiagram />
      </Section>

      <Section topic={7} n={3} title="Stereoisomerism">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Compounds with the same molecular formula but different
            three-dimensional arrangements in space.
          </li>
        </ul>

        <p>
          <strong>(a) Geometrical isomerism</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <p>Occurs in square planar complexes.</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <strong>Trans:</strong> two similar ligands at opposite
                positions (180°).
              </li>
              <li>
                <strong>Cis:</strong> two similar ligands at adjacent positions
                (90°).
              </li>
            </ul>
          </li>
          <li>
            <p>Examples:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>[Pt(NH₃)₂Cl₂]: cis and trans isomers.</li>
              <li>M(AB)₂: cis and trans.</li>
              <li>Ma₂b₂ (square planar): cis and trans.</li>
            </ul>
          </li>
          <li>
            <p>Geometrical isomerism in octahedral complexes:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>[Co(NH₃)₄Cl₂]⁺: cis and trans.</li>
              <li>
                Ma₃b₃: in <strong>facial (fac)</strong>, the three identical
                ligands occupy one face and are mutually cis; in{" "}
                <strong>meridional (mer)</strong>, they lie on a meridian and
                one pair is trans.
              </li>
              <li>M(AB)₃: cis and trans.</li>
              <li>M(AA)₂b₂: cis and trans.</li>
              <li>
                M(AA)₂bc: cis and trans isomers of [Co(en)₂(NH₃)Cl]²⁺ are
                shown.
              </li>
              <li>M(AA)a₂b₂: cis and trans.</li>
              <li>Ma₂b₂c₂: cis and trans.</li>
              <li>[CoCl₂(en)(NH₃)₂]⁺: cis-type isomers are shown.</li>
            </ul>
          </li>
        </ul>
        <div className="my-4 grid gap-3 sm:grid-cols-2">
          <SquarePlanarPair kind="cis" />
          <SquarePlanarPair kind="trans" />
        </div>
        <figure className="my-4 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <figcaption className="mb-3 text-sm font-semibold text-neutral-900">
            Octahedral MA₃B₃ arrangements
          </figcaption>
          <div className="grid gap-3 sm:grid-cols-2">
            <OctahedralIsomerDiagram kind="fac" />
            <OctahedralIsomerDiagram kind="mer" />
          </div>
        </figure>

        <p>
          <strong>(b) Optical isomerism</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Compounds with the same molecular formula but different optical
            activity. They are also called enantiomers because they are
            non-superimposable mirror images.
          </li>
          <li>
            <p>Examples:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Ma b c d e f type: [Pt(Cl)(Br)(I)(Py)(NO₂)(NH₃)]. The d- and
                l-isomers are shown.
              </li>
              <li>
                M(AA)₃: [Co(en)₃]³⁺ has a pair of optical isomers
                (non-superimposable mirror images).
              </li>
              <li>
                Cis M(AA)₂b₂: [RhCl₂(en)₂]⁺. The cis form is optically active.
              </li>
              <li>
                Cis M(AA)b₂c₂: [CoCl₂(en)(NH₃)₂]⁺ has optical isomers.
              </li>
            </ul>
          </li>
        </ul>
        <OpticalPairDiagram />
      </Section>
    </div>
  );
}
