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
      "The solvent is a gas. Examples include: Gas in gas, Liquid in gas, and Solid in gas.",
    solventState: "Gas",
    icon: Wind,
    rows: [
      {
        id: "g-g",
        solute: "Gas",
        solvent: "Gas",
        example: "Mixture of oxygen (O₂) and nitrogen (N₂) gases (Air)",
        explanation:
          "Oxygen and nitrogen gases mix evenly to form clean atmospheric air.",
        molecularDetail:
          "Both gases mix freely in all directions because gas particles are far apart.",
        practicalApplication:
          "Atmospheric air that living organisms breathe.",
      },
      {
        id: "l-g",
        solute: "Liquid",
        solvent: "Gas",
        example: "Chloroform (CHCl₃) mixed with nitrogen gas",
        explanation:
          "Volatile chloroform liquid evaporates into nitrogen gas.",
        molecularDetail:
          "Evaporated chloroform molecules spread evenly throughout the nitrogen gas medium.",
        practicalApplication:
          "Inhalation anesthetic vapors carried by nitrogen gas.",
      },
      {
        id: "s-g",
        solute: "Solid",
        solvent: "Gas",
        example: "Camphor in nitrogen gas",
        explanation:
          "Solid camphor sublimes directly into vapor in nitrogen gas.",
        molecularDetail:
          "Camphor particles change directly from solid to vapor and mix with the gas.",
        practicalApplication:
          "Camphor vaporizers and fragrance dispersion.",
      },
    ],
  },
  liquid: {
    title: "Liquid Solutions",
    description:
      "The solvent is a liquid. Examples include: Gas in liquid, Liquid in liquid, and Solid in liquid. Liquid solutions are especially important in Class 12 Chemistry because topics such as Henry's Law, Raoult's Law and Colligative Properties deal with liquid solutions.",
    solventState: "Liquid",
    icon: Droplets,
    rows: [
      {
        id: "g-l",
        solute: "Gas",
        solvent: "Liquid",
        example: "Oxygen (O₂) dissolved in water",
        explanation:
          "Oxygen gas dissolves in water. This dissolved oxygen is important for aquatic animals because they need oxygen to survive.",
        molecularDetail:
          "Oxygen molecules fit between water molecules.",
        practicalApplication:
          "Important Point: The solubility of gases in liquids is explained using Henry's Law.",
      },
      {
        id: "l-l",
        solute: "Liquid",
        solvent: "Liquid",
        example: "Ethanol (C₂H₅OH) dissolved in water",
        explanation:
          "Ethanol and water can mix completely. They form a uniform liquid solution. The attraction between ethanol and water molecules helps them mix.",
        molecularDetail:
          "Ethanol and water molecules attract each other and blend evenly.",
        practicalApplication:
          "Important Point: Liquids that mix completely with each other are called miscible liquids.",
      },
      {
        id: "s-l",
        solute: "Solid",
        solvent: "Liquid",
        example: "Glucose (C₆H₁₂O₆) dissolved in water",
        explanation:
          "Glucose is a solid substance. When added to water: Glucose particles separate from the solid, water molecules surround the glucose molecules, and glucose spreads throughout the water. A uniform solution is formed.",
        molecularDetail:
          "Water molecules surround each dissolved glucose molecule.",
        practicalApplication:
          "Important Point: The dissolved glucose molecules are distributed throughout the water.",
      },
    ],
  },
  solid: {
    title: "Solid Solutions",
    description:
      "The solvent is a solid. Examples include: Gas in solid, Liquid in solid, and Solid in solid.",
    solventState: "Solid",
    icon: Layers,
    rows: [
      {
        id: "g-s",
        solute: "Gas",
        solvent: "Solid",
        example: "Solution of hydrogen (H₂) in palladium (Pd)",
        explanation:
          "Hydrogen gas dissolves into solid palladium metal.",
        molecularDetail:
          "Small hydrogen atoms fit into the empty spaces of the palladium solid lattice.",
        practicalApplication:
          "Hydrogen purification and clean energy storage.",
      },
      {
        id: "l-s",
        solute: "Liquid",
        solvent: "Solid",
        example: "Amalgam of mercury (Hg) with sodium (Na)",
        explanation:
          "Liquid mercury dissolves into solid sodium metal.",
        molecularDetail:
          "Mercury atoms mix uniformly with sodium atoms to form a solid amalgam.",
        practicalApplication:
          "Used in laboratory chemical reactions.",
      },
      {
        id: "s-s",
        solute: "Solid",
        solvent: "Solid",
        example: "Copper (Cu) dissolved in gold (Au) — 22-Carat Gold",
        explanation:
          "Copper metal mixes with gold metal to form a solid solution (alloy).",
        molecularDetail:
          "Copper atoms take the place of some gold atoms in the solid structure.",
        practicalApplication:
          "Alloys such as 22-carat gold, brass (copper + zinc), and bronze (copper + tin).",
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
    <div className="w-full bg-white rounded-2xl border border-[#E5E5E5] shadow-xs overflow-hidden">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 border-b border-[#E5E5E5] bg-[#FAFAFA]">
        <SubsectionTitle className="text-black">
          Table 1.1: Nine Types of Solutions
        </SubsectionTitle>
        <CaptionText className="text-[#555555] mt-1 max-w-2xl">
          There are nine possible types of binary solutions (3 solute states × 3 solvent states = 9). <strong>Important Rule: The physical state of the solvent determines the physical state of the final solution.</strong>
        </CaptionText>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mt-4 sm:mt-5">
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
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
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
            <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-xs font-semibold text-[#555555] uppercase tracking-wider">
              <th className="py-3 px-4">Solute</th>
              <th className="py-3 px-4">Solvent</th>
              <th className="py-3 px-4">NCERT Common Example</th>
              <th className="py-3 px-4 text-right">Explanation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {category.rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-slate-50 transition-colors group cursor-pointer"
                onClick={() => setSelectedRow(row)}
              >
                {/* Solute */}
                <td className="py-3.5 px-4 font-semibold text-black text-sm">
                  {row.solute}
                </td>

                {/* Solvent */}
                <td className="py-3.5 px-4 text-sm text-[#555555]">
                  {row.solvent}
                </td>

                {/* Example */}
                <td className="py-3.5 px-4">
                  <div className="font-semibold text-black text-sm group-hover:text-[#C0222E] transition-colors">
                    {row.example}
                  </div>
                  <div className="text-xs text-[#666666] line-clamp-1 mt-0.5">
                    {row.explanation}
                  </div>
                </td>

                {/* Action Button */}
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRow(row);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-black bg-white hover:bg-slate-100 border border-[#E5E5E5] transition-all cursor-pointer shadow-2xs"
                  >
                    <span>Details</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#C0222E]" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal / Slide-out for "Understand this combination" */}
      {selectedRow && (
        <div className="p-5 sm:p-6 border-t border-[#E5E5E5] bg-[#FAFAFA] relative animate-fadeIn">
          <button
            onClick={() => setSelectedRow(null)}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-black hover:bg-slate-200 transition-all cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#C0222E] uppercase tracking-wider">
                {selectedRow.solute} in {selectedRow.solvent} ({category.title})
              </span>
            </div>

            <h4 className="text-base font-bold text-black">{selectedRow.example}</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-white border border-[#E5E5E5] space-y-1.5">
                <div className="font-semibold text-xs text-black">
                  Particle Behavior
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {selectedRow.molecularDetail}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-[#E5E5E5] space-y-1.5">
                <div className="font-semibold text-xs text-black">
                  Important Points & Examples
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {selectedRow.practicalApplication}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
