"use client";

import React, { useState } from "react";
import {
  Wind,
  Droplets,
  Layers,
  Sparkles,
  Info,
  ChevronRight,
  X,
  CheckCircle2,
  Atom,
} from "lucide-react";
import { SubsectionTitle, CaptionText, MetadataText } from "@/components/ui/typography";

type SolutionCategory = "gaseous" | "liquid" | "solid";

interface TableRowData {
  id: string;
  solute: string;
  solvent: string;
  example: string;
  explanation: string;
  molecularDetail: string;
  practicalApplication: string;
}

const TABLE_DATA: Record<
  SolutionCategory,
  {
    title: string;
    description: string;
    solventState: string;
    icon: React.ElementType;
    rows: TableRowData[];
  }
> = {
  gaseous: {
    title: "Gaseous Solutions",
    description:
      "The solvent is in the gaseous state. The resulting homogeneous solution always exists as a gas, regardless of the solute's initial physical state.",
    solventState: "Gas",
    icon: Wind,
    rows: [
      {
        id: "g-g",
        solute: "Gas",
        solvent: "Gas",
        example: "Mixture of oxygen (O₂) and nitrogen (N₂) gases",
        explanation:
          "Both gases interdiffuse completely due to large intermolecular distances and high kinetic energies, forming an ideal homogeneous gaseous solution (clean atmospheric air).",
        molecularDetail:
          "Molecules of O₂ and N₂ move randomly and freely in three dimensions with negligible intermolecular attractions at standard conditions.",
        practicalApplication:
          "Respiratory air, anesthesia gas mixtures (nitrous oxide + oxygen), and industrial inert gas shielding.",
      },
      {
        id: "l-g",
        solute: "Liquid",
        solvent: "Gas",
        example: "Chloroform (CHCl₃) mixed with nitrogen gas",
        explanation:
          "Volatile chloroform liquid vaporizes into nitrogen gas. The chloroform molecules exist as dispersed vapor within the continuous gaseous nitrogen medium.",
        molecularDetail:
          "Evaporated liquid molecules are completely separated and enveloped by nitrogen molecules in the gas phase.",
        practicalApplication:
          "Inhalation anesthetics vaporized in carrier gas stream, atmospheric humidity (water vapor in air).",
      },
      {
        id: "s-g",
        solute: "Solid",
        solvent: "Gas",
        example: "Camphor in nitrogen gas",
        explanation:
          "Camphor undergoes sublimation (direct solid-to-gas transition). Camphor molecules sublime into nitrogen gas to form a uniform vapor phase.",
        molecularDetail:
          "Sublimated camphor molecules disperse individually into the gas phase without forming macroscopic aerosol droplets.",
        practicalApplication:
          "Sublimation purification techniques, aromatic vaporizers, and insect-repellent vapor dispersion.",
      },
    ],
  },
  liquid: {
    title: "Liquid Solutions",
    description:
      "The solvent is in the liquid state. Liquid solutions are the most common in physical chemistry and form the focus of CBSE Class 12 (Raoult's Law & Colligative Properties).",
    solventState: "Liquid",
    icon: Droplets,
    rows: [
      {
        id: "g-l",
        solute: "Gas",
        solvent: "Liquid",
        example: "Oxygen (O₂) dissolved in water",
        explanation:
          "Gas molecules dissolve in liquid solvent. The dissolved oxygen maintains aquatic life. Governed quantitatively by Henry's Law (solubility proportional to partial pressure).",
        molecularDetail:
          "Non-polar O₂ molecules are physically trapped between water molecules and stabilized by weak dipole-induced dipole forces.",
        practicalApplication:
          "Aquatic respiration, carbonated soda beverages (CO₂ in water), and oxygenation in fermentation bioreactors.",
      },
      {
        id: "l-l",
        solute: "Liquid",
        solvent: "Liquid",
        example: "Ethanol (C₂H₅OH) dissolved in water",
        explanation:
          "Two miscible liquids mix in all proportions to form a completely homogeneous single-phase liquid solution with hydrogen bonding.",
        molecularDetail:
          "Ethanol forms strong intermolecular hydrogen bonds with water molecules, completely breaking its self-association to blend uniformly.",
        practicalApplication:
          "Antiseptic sanitizers, pharmaceutical tinctures, antifreeze solutions (ethylene glycol in water).",
      },
      {
        id: "s-l",
        solute: "Solid",
        solvent: "Liquid",
        example: "Glucose (C₆H₁₂O₆) dissolved in water",
        explanation:
          "Solid solute dissolves in liquid solvent. The solid crystal lattice breaks down and solute molecules become solvated by solvent molecules.",
        molecularDetail:
          "Water dipoles surround each hydroxyl (-OH) group on the glucose molecule, forming a multi-layered hydration shell.",
        practicalApplication:
          "Intravenous saline/dextrose drips, cellular cytoplasm, oral rehydration therapy (ORS).",
      },
    ],
  },
  solid: {
    title: "Solid Solutions",
    description:
      "The solvent is in the solid state. Solid solutions exhibit uniform composition and atomic/molecular dispersion throughout the solid crystal lattice.",
    solventState: "Solid",
    icon: Layers,
    rows: [
      {
        id: "g-s",
        solute: "Gas",
        solvent: "Solid",
        example: "Solution of hydrogen (H₂) in palladium (Pd)",
        explanation:
          "Hydrogen gas molecules dissociate into atomic hydrogen and fit into the interstitial voids (empty spaces) of the palladium metal lattice (interstitial solid solution).",
        molecularDetail:
          "Atomic hydrogen atoms occupy tetrahedral and octahedral interstices within the face-centered cubic (FCC) palladium crystal lattice.",
        practicalApplication:
          "Hydrogen storage for fuel cells, ultra-pure hydrogen membrane filtration, and catalytic hydrogenation in organic synthesis.",
      },
      {
        id: "l-s",
        solute: "Liquid",
        solvent: "Solid",
        example: "Amalgam of mercury (Hg) with sodium (Na)",
        explanation:
          "Liquid mercury dissolves into solid sodium metal to form a homogeneous intermetallic solid amalgam.",
        molecularDetail:
          "Mercury atoms form metallic bonds with sodium atoms, creating an ordered solid matrix with reduced chemical reactivity.",
        practicalApplication:
          "Dental amalgams, sodium amalgam (Na-Hg) as a controlled reducing agent in organic laboratory syntheses.",
      },
      {
        id: "s-s",
        solute: "Solid",
        solvent: "Solid",
        example: "Copper (Cu) dissolved in gold (Au)",
        explanation:
          "A substitutional solid solution (alloy). Copper atoms substitute for gold atoms in the face-centered cubic (FCC) crystal lattice without changing the crystal structure.",
        molecularDetail:
          "Copper atoms (solute) replace gold atoms (solvent) at regular crystal lattice points because their atomic radii differ by less than 15% (Hume-Rothery rule).",
        practicalApplication:
          "22-carat gold jewelry (hardened for durability), brass (copper + zinc), bronze (copper + tin), and surgical stainless steels.",
      },
    ],
  },
};

export function TypesTableExplorer() {
  const [activeTab, setActiveTab] = useState<SolutionCategory>("liquid");
  const [selectedRow, setSelectedRow] = useState<TableRowData | null>(null);

  const category = TABLE_DATA[activeTab];
  const Icon = category.icon;

  return (
    <div className="w-full bg-white rounded-3xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 border-b border-[#E5E5E5] bg-[#FAFAFA]">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="type-metadata font-bold px-3 py-1 rounded-full flex items-center gap-1.5"
            style={{
              background: "var(--brand-tint)",
              color: "var(--brand)",
              border: "1px solid var(--brand-border)",
            }}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>NCERT TABLE 1.1 EXPLORER</span>
          </span>
          <MetadataText className="font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#555555] border border-[#E5E5E5]">
            9 Universal Binary Combinations
          </MetadataText>
        </div>
        <SubsectionTitle className="text-black">
          Widget 3: Interactive Types of Solutions Matrix
        </SubsectionTitle>
        <CaptionText className="text-[#555555] mt-1 max-w-2xl">
          Explore the 9 distinct binary solution states classified by NCERT Table 1.1. Notice that the <strong>solvent state always determines the physical state</strong> of the final solution.
        </CaptionText>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 mt-6">
          {(["gaseous", "liquid", "solid"] as SolutionCategory[]).map((cat) => {
            const info = TABLE_DATA[cat];
            const CatIcon = info.icon;
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveTab(cat);
                  setSelectedRow(null);
                }}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#C0222E] text-white shadow-xs"
                    : "bg-white text-[#555555] hover:text-black border border-[#E5E5E5] hover:bg-slate-50"
                }`}
              >
                <CatIcon className="w-4 h-4" />
                <span>{info.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Overview */}
      <div className="px-6 sm:px-8 py-5 bg-slate-50/60 border-b border-[#E5E5E5] flex items-start gap-3">
        <Icon className="w-5 h-5 text-[#C0222E] shrink-0 mt-0.5" />
        <p className="text-sm text-[#555555] leading-relaxed">
          <strong className="text-black">{category.title}:</strong> {category.description}
        </p>
      </div>

      {/* Dynamic Interactive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-[11px] font-bold text-[#555555] uppercase tracking-wider">
              <th className="py-4 px-6">Solute State</th>
              <th className="py-4 px-6">Solvent State</th>
              <th className="py-4 px-6">NCERT Common Example</th>
              <th className="py-4 px-6 text-right">Deep Dive</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {category.rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-red-50/20 transition-colors group cursor-pointer"
                onClick={() => setSelectedRow(row)}
              >
                {/* Solute */}
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
                    {row.solute}
                  </span>
                </td>

                {/* Solvent */}
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200">
                    {row.solvent}
                  </span>
                </td>

                {/* Example */}
                <td className="py-4 px-6">
                  <div className="font-semibold text-black text-sm group-hover:text-[#C0222E] transition-colors">
                    {row.example}
                  </div>
                  <div className="text-xs text-[#555555] line-clamp-1 mt-0.5">
                    {row.explanation}
                  </div>
                </td>

                {/* Action Button */}
                <td className="py-4 px-6 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRow(row);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#C0222E] bg-red-50 hover:bg-red-100 border border-red-200 transition-all cursor-pointer shadow-2xs"
                  >
                    <span>Understand</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal / Slide-out for "Understand this combination" */}
      {selectedRow && (
        <div className="p-6 sm:p-8 border-t border-[#E5E5E5] bg-gradient-to-br from-white to-slate-50 relative animate-fadeIn">
          <button
            onClick={() => setSelectedRow(null)}
            className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-black hover:bg-slate-100 transition-all cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-2">
              <span className="type-metadata font-bold px-3 py-1 rounded-full bg-red-100 text-[#C0222E]">
                DEEP DIVE: {selectedRow.solute.toUpperCase()} IN {selectedRow.solvent.toUpperCase()}
              </span>
              <span className="text-xs text-[#555555]">• {category.title}</span>
            </div>

            <h4 className="type-h3 font-bold text-black">{selectedRow.example}</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] space-y-2">
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-[#C0222E]">
                  <Atom className="w-4 h-4" />
                  <span>Microscopic Mechanism</span>
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {selectedRow.molecularDetail}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E5E5E5] space-y-2">
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Real-World & CBSE Application</span>
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {selectedRow.practicalApplication}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 leading-relaxed">
              <strong>Why is this a {category.title.toLowerCase().slice(0, -1)}?</strong> The solvent is {selectedRow.solvent.toLowerCase()}. Because the solvent constitutes the continuous medium and is present in larger quantity, the overall solution assumes the {selectedRow.solvent.toLowerCase()} state.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
