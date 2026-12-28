"use client";

import React from "react";

type OrbitalSlot =
  | { type: "e2" }
  | { type: "e1" }
  | { type: "empty" }
  | { type: "ligand" };

interface OrbitalGroup {
  label: string;
  slots: OrbitalSlot[];
}

function OrbitalBox({ slot }: { slot: OrbitalSlot }) {
  return (
    <div
      className={`flex h-11 w-11 items-center justify-center border text-base font-semibold select-none ${
        slot.type === "ligand"
          ? "border-[#C0222E]/50 bg-[#C0222E]/[0.03]"
          : "border-neutral-300 bg-white"
      }`}
    >
      {slot.type === "e2" && (
        <span className="tracking-tight text-neutral-900">↑↓</span>
      )}
      {slot.type === "e1" && <span className="text-neutral-900">↑</span>}
      {slot.type === "ligand" && (
        <span className="text-[#C0222E]" title="Ligand lone pair">
          ××
        </span>
      )}
    </div>
  );
}

export function VbtOrbitalDiagram({
  complex,
  metalConfig,
  hybridisation,
  geometry,
  groups,
  hybridSpan,
  caption,
}: {
  complex: string;
  metalConfig: string;
  hybridisation: string;
  geometry: string;
  groups: OrbitalGroup[];
  hybridSpan: { startGroup: number; endGroup: number; label: string };
  caption: string;
}) {
  return (
    <figure className="my-4 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-100 pb-3">
        <div className="text-base font-semibold text-neutral-900">
          {complex}{" "}
          <span className="text-sm font-normal text-neutral-600">
            ({metalConfig})
          </span>
        </div>
        <div className="text-sm font-semibold text-[#C0222E]">
          {hybridisation} · {geometry}
        </div>
      </div>

      <div className="flex justify-center py-1">
        <div className="inline-flex min-w-max items-start gap-5">
          {groups.map((g) => {
            return (
              <div key={g.label} className="flex flex-col items-center">
                <span className="mb-2 text-sm font-semibold text-neutral-700">
                  {g.label}
                </span>
                <div className="flex -space-x-px">
                  {g.slots.map((slot, si) => (
                    <OrbitalBox key={si} slot={slot} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-2 text-center text-sm font-semibold text-[#C0222E]">
        {hybridSpan.label}
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 pt-3 text-sm text-neutral-600">
        <span className="text-neutral-800">{caption}</span>
        <span className="text-xs text-neutral-500">
          <span className="font-semibold text-neutral-900">↑↓ / ↑</span> metal
          electrons ·{" "}
          <span className="font-semibold text-[#C0222E]">××</span> ligand pairs
        </span>
      </figcaption>
    </figure>
  );
}

export function OctahedralSplittingDiagram() {
  return (
    <figure className="my-4 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-5">
      <div className="mb-3 text-base font-semibold text-neutral-900">
        Octahedral Crystal Field Splitting (Δₒ)
      </div>
      <svg
        viewBox="0 0 660 320"
        className="mx-auto block h-auto w-full max-w-[680px]"
        role="img"
        aria-label="Octahedral crystal field splitting of d-orbitals into t2g and eg sets"
      >
        {/* Barycentre dashed line */}
        <line
          x1="175"
          y1="150"
          x2="645"
          y2="150"
          stroke="#d4d4d4"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <text x="242" y="182" textAnchor="middle" fontSize="14" fill="#737373">
          Barycentre
        </text>

        {/* Free metal ion */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={20 + i * 24}
            y1="225"
            x2={39 + i * 24}
            y2="225"
            stroke="#171717"
            strokeWidth="3.5"
          />
        ))}
        <text
          x="78"
          y="260"
          textAnchor="middle"
          fontSize="15"
          fontWeight="600"
          fill="#171717"
        >
          Free metal ion
        </text>
        <text x="78" y="281" textAnchor="middle" fontSize="13.5" fill="#737373">
          (5 degenerate d)
        </text>

        {/* Spherical field */}
        <line
          x1="142"
          y1="225"
          x2="180"
          y2="150"
          stroke="#a3a3a3"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={184 + i * 24}
            y1="150"
            x2={203 + i * 24}
            y2="150"
            stroke="#525252"
            strokeWidth="3.5"
          />
        ))}
        <text
          x="242"
          y="124"
          textAnchor="middle"
          fontSize="15"
          fontWeight="600"
          fill="#525252"
        >
          Spherical field
        </text>

        {/* Splitting lines */}
        <line
          x1="305"
          y1="150"
          x2="390"
          y2="90"
          stroke="#a3a3a3"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <line
          x1="305"
          y1="150"
          x2="378"
          y2="190"
          stroke="#a3a3a3"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />

        {/* eg orbitals (top) */}
        <line
          x1="398"
          y1="90"
          x2="438"
          y2="90"
          stroke="#C0222E"
          strokeWidth="4"
        />
        <line
          x1="450"
          y1="90"
          x2="490"
          y2="90"
          stroke="#C0222E"
          strokeWidth="4"
        />
        <text
          x="444"
          y="64"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#C0222E"
        >
          e<tspan dy="3" fontSize="13">g</tspan>
          <tspan dy="-3"> (d</tspan>
          <tspan dy="3" fontSize="12">x²−y²</tspan>
          <tspan dy="-3">, d</tspan>
          <tspan dy="3" fontSize="12">z²</tspan>
          <tspan dy="-3">)</tspan>
        </text>

        {/* t2g orbitals (bottom) */}
        <line
          x1="384"
          y1="190"
          x2="418"
          y2="190"
          stroke="#171717"
          strokeWidth="4"
        />
        <line
          x1="427"
          y1="190"
          x2="461"
          y2="190"
          stroke="#171717"
          strokeWidth="4"
        />
        <line
          x1="470"
          y1="190"
          x2="504"
          y2="190"
          stroke="#171717"
          strokeWidth="4"
        />
        <text
          x="444"
          y="223"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#171717"
        >
          t<tspan dy="3" fontSize="13">2g</tspan>
          <tspan dy="-3"> (d</tspan>
          <tspan dy="3" fontSize="12">xy</tspan>
          <tspan dy="-3">, d</tspan>
          <tspan dy="3" fontSize="12">yz</tspan>
          <tspan dy="-3">, d</tspan>
          <tspan dy="3" fontSize="12">zx</tspan>
          <tspan dy="-3">)</tspan>
        </text>

        {/* Total Delta_o arrow */}
        <line
          x1="364"
          y1="94"
          x2="364"
          y2="186"
          stroke="#525252"
          strokeWidth="2"
        />
        <polygon points="364,90 359,100 369,100" fill="#525252" />
        <polygon points="364,190 359,180 369,180" fill="#525252" />
        <text
          x="354"
          y="144"
          textAnchor="end"
          fontSize="17"
          fontWeight="700"
          fill="#171717"
        >
          Δ<tspan dy="3" fontSize="13">o</tspan>
        </text>

        {/* Energy arrows (+3/5 and -2/5) */}
        <line
          x1="524"
          y1="94"
          x2="524"
          y2="145"
          stroke="#C0222E"
          strokeWidth="2"
        />
        <polygon points="524,90 519,100 529,100" fill="#C0222E" />
        <text x="536" y="114" fontSize="15" fontWeight="600" fill="#C0222E">
          +3/5 Δₒ (+6 Dq)
        </text>

        <line
          x1="524"
          y1="155"
          x2="524"
          y2="186"
          stroke="#171717"
          strokeWidth="2"
        />
        <polygon points="524,190 519,180 529,180" fill="#171717" />
        <text x="536" y="198" fontSize="15" fontWeight="600" fill="#171717">
          −2/5 Δₒ (−4 Dq)
        </text>
      </svg>
    </figure>
  );
}

export function HighLowSpinDiagram() {
  return (
    <figure className="my-4 rounded-lg border border-neutral-200 bg-white p-5">
      <div className="mb-4 text-base font-semibold text-neutral-900">
        d⁴ Configuration in an Octahedral Field: High Spin vs Low Spin
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-neutral-200 bg-neutral-50/50 p-4">
          <div className="text-base font-semibold text-neutral-900">
            Case 1: High Spin{" "}
            <span className="font-normal text-neutral-600">(Δₒ &lt; P)</span>
          </div>
          <p className="mt-1 text-sm text-neutral-600">
            Weak-field ligand · 4th electron enters e<sub>g</sub>
          </p>
          <div className="mt-4 space-y-3 text-base">
            <div className="flex items-center gap-3">
              <span className="w-10 text-sm font-semibold text-[#C0222E]">
                e<sub>g</sub>
              </span>
              <div className="flex gap-1.5">
                <div className="flex h-10 w-10 items-center justify-center border border-[#C0222E]/50 bg-white font-semibold text-[#C0222E]">
                  ↑
                </div>
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-10 text-sm font-semibold text-neutral-800">
                t<sub>2g</sub>
              </span>
              <div className="flex gap-1.5">
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white font-semibold">
                  ↑
                </div>
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white font-semibold">
                  ↑
                </div>
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white font-semibold">
                  ↑
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-neutral-200 bg-neutral-50/50 p-4">
          <div className="text-base font-semibold text-neutral-900">
            Case 2: Low Spin{" "}
            <span className="font-normal text-neutral-600">(Δₒ &gt; P)</span>
          </div>
          <p className="mt-1 text-sm text-neutral-600">
            Strong-field ligand · 4th electron pairs in t<sub>2g</sub>
          </p>
          <div className="mt-4 space-y-3 text-base">
            <div className="flex items-center gap-3">
              <span className="w-10 text-sm font-semibold text-[#C0222E]">
                e<sub>g</sub>
              </span>
              <div className="flex gap-1.5">
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white" />
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-10 text-sm font-semibold text-neutral-800">
                t<sub>2g</sub>
              </span>
              <div className="flex gap-1.5">
                <div className="flex h-10 w-10 items-center justify-center border border-[#C0222E]/50 bg-white font-semibold text-[#C0222E]">
                  ↑↓
                </div>
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white font-semibold">
                  ↑
                </div>
                <div className="flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white font-semibold">
                  ↑
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function TetrahedralSplittingDiagram() {
  return (
    <figure className="my-4 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-5">
      <div className="mb-3 text-base font-semibold text-neutral-900">
        Tetrahedral Crystal Field Splitting (Δₜ)
      </div>
      <svg
        viewBox="0 0 600 270"
        className="mx-auto block h-auto w-full max-w-[640px]"
        role="img"
        aria-label="Tetrahedral crystal field splitting of d-orbitals into e and t2 sets"
      >
        {/* Barycentre dashed line */}
        <line
          x1="160"
          y1="135"
          x2="585"
          y2="135"
          stroke="#d4d4d4"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <text x="198" y="120" fontSize="14" fill="#737373">
          Barycentre
        </text>

        {/* Free metal ion */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={20 + i * 25}
            y1="135"
            x2={39 + i * 25}
            y2="135"
            stroke="#171717"
            strokeWidth="3.5"
          />
        ))}
        <text
          x="80"
          y="175"
          textAnchor="middle"
          fontSize="15"
          fontWeight="600"
          fill="#171717"
        >
          Free metal ion
        </text>
        <text x="80" y="196" textAnchor="middle" fontSize="13.5" fill="#737373">
          (5 degenerate d)
        </text>

        {/* Splitting lines */}
        <line
          x1="198"
          y1="135"
          x2="298"
          y2="95"
          stroke="#a3a3a3"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <line
          x1="198"
          y1="135"
          x2="310"
          y2="195"
          stroke="#a3a3a3"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />

        {/* t2 orbitals (top) */}
        <line
          x1="308"
          y1="95"
          x2="342"
          y2="95"
          stroke="#C0222E"
          strokeWidth="4"
        />
        <line
          x1="351"
          y1="95"
          x2="385"
          y2="95"
          stroke="#C0222E"
          strokeWidth="4"
        />
        <line
          x1="394"
          y1="95"
          x2="428"
          y2="95"
          stroke="#C0222E"
          strokeWidth="4"
        />
        <text
          x="368"
          y="69"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#C0222E"
        >
          t<tspan dy="3" fontSize="13">2</tspan>
          <tspan dy="-3"> (d</tspan>
          <tspan dy="3" fontSize="12">xy</tspan>
          <tspan dy="-3">, d</tspan>
          <tspan dy="3" fontSize="12">yz</tspan>
          <tspan dy="-3">, d</tspan>
          <tspan dy="3" fontSize="12">zx</tspan>
          <tspan dy="-3">)</tspan>
        </text>

        {/* e orbitals (bottom) */}
        <line
          x1="322"
          y1="195"
          x2="362"
          y2="195"
          stroke="#171717"
          strokeWidth="4"
        />
        <line
          x1="374"
          y1="195"
          x2="414"
          y2="195"
          stroke="#171717"
          strokeWidth="4"
        />
        <text
          x="368"
          y="227"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#171717"
        >
          e (d<tspan dy="3" fontSize="12">x²−y²</tspan>
          <tspan dy="-3">, d</tspan>
          <tspan dy="3" fontSize="12">z²</tspan>
          <tspan dy="-3">)</tspan>
        </text>

        {/* Total Delta_t arrow */}
        <line
          x1="282"
          y1="99"
          x2="282"
          y2="191"
          stroke="#525252"
          strokeWidth="2"
        />
        <polygon points="282,95 277,105 287,105" fill="#525252" />
        <polygon points="282,195 277,185 287,185" fill="#525252" />
        <text
          x="272"
          y="141"
          textAnchor="end"
          fontSize="17"
          fontWeight="700"
          fill="#171717"
        >
          Δ<tspan dy="3" fontSize="13">t</tspan>
        </text>

        {/* Energy arrows */}
        <line
          x1="448"
          y1="99"
          x2="448"
          y2="130"
          stroke="#C0222E"
          strokeWidth="2"
        />
        <polygon points="448,95 443,105 453,105" fill="#C0222E" />
        <text x="460" y="106" fontSize="15" fontWeight="600" fill="#C0222E">
          +2/5 Δₜ (+4 Dq)
        </text>

        <line
          x1="448"
          y1="140"
          x2="448"
          y2="191"
          stroke="#171717"
          strokeWidth="2"
        />
        <polygon points="448,195 443,185 453,185" fill="#171717" />
        <text x="460" y="177" fontSize="15" fontWeight="600" fill="#171717">
          −3/5 Δₜ (−6 Dq)
        </text>
      </svg>
    </figure>
  );
}
