"use client";

import React, { useState } from "react";
import { HENRY_LAW_CONSTANTS_TABLE, HenryConstantEntry } from "../data/henrys-law-data";
import {
  Search,
  ArrowUpDown,
  Filter,
  Info,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

export function HenrysLawTableViewer() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [tempFilter, setTempFilter] = useState<number | "all">("all");
  const [sortField, setSortField] = useState<"name" | "temp" | "kh">("kh");
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [selectedGas, setSelectedGas] = useState<HenryConstantEntry | null>(null);

  // Filter & sort
  const filteredData = HENRY_LAW_CONSTANTS_TABLE.filter((entry) => {
    const matchesSearch =
      entry.gasName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.formula.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTemp = tempFilter === "all" || entry.temperatureK === tempFilter;
    return matchesSearch && matchesTemp;
  }).sort((a, b) => {
    let diff = 0;
    if (sortField === "name") diff = a.gasName.localeCompare(b.gasName);
    else if (sortField === "temp") diff = a.temperatureK - b.temperatureK;
    else diff = a.kH_kbar - b.kH_kbar;
    return sortAsc ? diff : -diff;
  });

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-7 space-y-6 shadow-xs">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
              NCERT Table 1.2
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
            Values of Henry&apos;s Law Constant (KH) for Selected Gases in Water
          </h3>
          <p className="text-xs text-slate-600">
            Higher KH indicates lower solubility at a given partial pressure. Notice how KH increases with temperature for N2 and O2.
          </p>
        </div>

        {/* Quick Rule Pill */}
        <div className="bg-red-50 border border-red-200 px-3 py-1.5 rounded-xl self-start sm:self-auto shrink-0 text-xs">
          <span className="text-[#C0222E] font-bold block text-[10px] uppercase">
            Fundamental Relationship:
          </span>
          <span className="text-slate-800 font-semibold text-xs">
            Higher KH → Lower Solubility
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search gas by name or formula (e.g. O2, Helium, CO2)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#C0222E]"
          />
        </div>

        {/* Temperature Filter Buttons */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto flex-wrap">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">Temp:</span>
          <button
            onClick={() => setTempFilter("all")}
            className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
              tempFilter === "all"
                ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTempFilter(293)}
            className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
              tempFilter === 293
                ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            293 K (20°C)
          </button>
          <button
            onClick={() => setTempFilter(298)}
            className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
              tempFilter === 298
                ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            298 K (25°C)
          </button>
          <button
            onClick={() => setTempFilter(303)}
            className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
              tempFilter === 303
                ? "bg-[#C0222E] text-white border-[#C0222E] font-bold"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            303 K (30°C)
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
              <th
                onClick={() => {
                  if (sortField === "name") setSortAsc(!sortAsc);
                  else {
                    setSortField("name");
                    setSortAsc(true);
                  }
                }}
                className="py-3 px-4 cursor-pointer hover:text-slate-900 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <span>Gas & Formula</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => {
                  if (sortField === "temp") setSortAsc(!sortAsc);
                  else {
                    setSortField("temp");
                    setSortAsc(true);
                  }
                }}
                className="py-3 px-3 cursor-pointer hover:text-slate-900 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <span>Temperature (K)</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th
                onClick={() => {
                  if (sortField === "kh") setSortAsc(!sortAsc);
                  else {
                    setSortField("kh");
                    setSortAsc(true);
                  }
                }}
                className="py-3 px-3 cursor-pointer hover:text-slate-900 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <span>KH (kbar)</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-3">Equivalent (bar)</th>
              <th className="py-3 px-4">Relative Solubility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredData.map((row) => {
              const isSelected = selectedGas?.id === row.id;
              const isHeatedPair = row.formula === "N2" || row.formula === "O2";

              return (
                <tr
                  key={row.id}
                  onClick={() => setSelectedGas(row)}
                  className={`transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-red-50/40"
                      : isHeatedPair
                      ? "hover:bg-slate-50/80 bg-white"
                      : "hover:bg-slate-50/60 bg-white"
                  }`}
                >
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{row.gasName}</span>
                      <span className="font-mono text-xs text-slate-500 font-semibold">
                        ({row.formula})
                      </span>
                      {isHeatedPair && (
                        <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                          NCERT Pair
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-700">
                    {row.temperatureK} K ({row.temperatureC}°C)
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-slate-900" suppressHydrationWarning>
                    {row.kH_kbar < 0.001
                      ? row.kH_kbar.toExponential(2)
                      : row.kH_kbar.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-600" suppressHydrationWarning>
                    {row.kH_bar.toLocaleString()} bar
                  </td>
                  <td className="py-2.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        row.solubilityRank === "Extremely High"
                          ? "bg-emerald-100 text-emerald-800"
                          : row.solubilityRank === "Moderate"
                          ? "bg-sky-100 text-sky-800"
                          : row.solubilityRank === "Low"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {row.solubilityRank}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Gas Detail Card */}
      {selectedGas && (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900 text-sm">
              {selectedGas.gasName} ({selectedGas.formula}) at {selectedGas.temperatureK} K
            </span>
            <span className="font-mono font-bold text-[#C0222E]">
              KH = {selectedGas.kH_kbar} kbar
            </span>
          </div>
          <p className="text-slate-600 leading-relaxed">{selectedGas.notes}</p>
        </div>
      )}

      {/* Temperature Dependency Insight Box */}
      <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2 text-xs text-amber-950">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="font-bold text-[11px] uppercase tracking-wider text-amber-900">
            Crucial NCERT Temperature Trend (N2 and O2)
          </span>
        </div>
        <p className="leading-relaxed">
          Comparing Nitrogen (N2) and Oxygen (O2) at 293 K vs 303 K:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="p-2.5 bg-white rounded-lg border border-amber-200">
            <span className="font-bold text-slate-900 block">Nitrogen (N2):</span>
            <span className="font-mono text-[11px] text-slate-700 block">
              293 K: KH = 76.48 kbar → 303 K: KH = 88.84 kbar
            </span>
            <span className="text-[10px] text-red-700 font-semibold block mt-0.5">
              16% increase in KH → ~16% drop in dissolved N2
            </span>
          </div>
          <div className="p-2.5 bg-white rounded-lg border border-amber-200">
            <span className="font-bold text-slate-900 block">Oxygen (O2):</span>
            <span className="font-mono text-[11px] text-slate-700 block">
              293 K: KH = 34.86 kbar → 303 K: KH = 46.82 kbar
            </span>
            <span className="text-[10px] text-red-700 font-semibold block mt-0.5">
              34% increase in KH → ~34% drop in dissolved O2
            </span>
          </div>
        </div>
        <p className="text-[11px] text-amber-900 pt-1 font-medium">
          Conclusion: Since KH increases with temperature, the solubility of gases in liquids decreases with rise in temperature. This explains why aquatic species thrive in cold waters rather than warm waters.
        </p>
      </div>
    </div>
  );
}
