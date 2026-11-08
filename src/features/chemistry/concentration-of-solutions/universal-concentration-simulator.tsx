"use client";

import React, { useState, useMemo } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { ConcentrationBeaker3D } from "./components/concentration-beaker-3d";
import { ConcentrationMeter } from "./components/concentration-meter";
import { VerticalSlider } from "./components/vertical-slider";
import { ConcentrationUnitKey } from "./types";
import {
  calculateMassPercentage,
  calculateVolumePercentage,
  calculateMassByVolumePercentage,
  calculatePPM,
  calculateMoleFraction,
  calculateMolarity,
  calculateMolality,
} from "./utils/concentration-calculations";
import { SubsectionTitle, CaptionText } from "@/components/ui/typography";
import {
  RotateCcw,
  Sparkles,
  Equal,
  ChevronDown,
  Check,
  Bookmark,
  Layers,
  HelpCircle,
} from "lucide-react";

interface SoluteOption {
  id: string;
  name: string;
  color: string;
  molarMass?: number;
}

const SOLUTE_PRESETS: SoluteOption[] = [
  { id: "drink-mix", name: "Drink mix", color: "#C0222E" },
  { id: "cobalt-nitrate", name: "Cobalt(II) nitrate", color: "#E11D48", molarMass: 182.9 },
  { id: "potassium-dichromate", name: "Potassium dichromate", color: "#EA580C", molarMass: 294.2 },
  { id: "potassium-permanganate", name: "Potassium permanganate", color: "#7E22CE", molarMass: 158.0 },
  { id: "copper-sulfate", name: "Copper(II) sulfate", color: "#0284C7", molarMass: 159.6 },
  { id: "nickel-chloride", name: "Nickel(II) chloride", color: "#059669", molarMass: 129.6 },
  { id: "sodium-chloride", name: "Sodium chloride (NaCl)", color: "#0EA5E9", molarMass: 58.44 },
  { id: "glucose", name: "D-Glucose (C₆H₁₂O₆)", color: "#D97706", molarMass: 180.16 },
  { id: "naoh", name: "Sodium Hydroxide (NaOH)", color: "#475569", molarMass: 40.0 },
  { id: "kcl", name: "Potassium Chloride (KCl)", color: "#059669", molarMass: 74.55 },
];

export function UniversalConcentrationSimulator({
  initialUnit = "molarity",
  selectedUnit,
  onUnitChange,
}: {
  initialUnit?: ConcentrationUnitKey;
  selectedUnit?: ConcentrationUnitKey;
  onUnitChange?: (unit: ConcentrationUnitKey) => void;
}) {
  const [activeUnit, setActiveUnit] = useState<ConcentrationUnitKey>(selectedUnit || initialUnit);

  React.useEffect(() => {
    if (selectedUnit) {
      setActiveUnit(selectedUnit);
    }
  }, [selectedUnit]);

  const handleUnitSelect = (unit: ConcentrationUnitKey) => {
    setActiveUnit(unit);
    onUnitChange?.(unit);
  };
  const [selectedSolute, setSelectedSolute] = useState<SoluteOption>(SOLUTE_PRESETS[0]);
  const [showValues, setShowValues] = useState<boolean>(true);
  const [showDetailedSteps, setShowDetailedSteps] = useState<boolean>(false);

  // --- Live Slider States for all 7 modes ---
  // Mode 1: Mass % (w/w)
  const [massSoluteG, setMassSoluteG] = useState<number>(10);
  const [massSolventG, setMassSolventG] = useState<number>(90);

  // Mode 2: Volume % (v/v)
  const [volSoluteMl, setVolSoluteMl] = useState<number>(10);
  const [volSolutionMl, setVolSolutionMl] = useState<number>(100);

  // Mode 3: Mass by Volume % (w/v)
  const [mvSoluteG, setMvSoluteG] = useState<number>(5);
  const [mvSolutionMl, setMvSolutionMl] = useState<number>(100);

  // Mode 4: PPM
  const [ppmCompQty, setPpmCompQty] = useState<number>(0.006); // 6 mg
  const [ppmTotalQty, setPpmTotalQty] = useState<number>(1030); // 1030 g seawater
  const [ppmMode, setPpmMode] = useState<"mass" | "volume">("mass");

  // Mode 5: Mole Fraction
  const [molesA, setMolesA] = useState<number>(2.0);
  const [molesB, setMolesB] = useState<number>(3.0);

  // Mode 6: Molarity (M)
  const [molarityMoles, setMolarityMoles] = useState<number>(0.5);
  const [molarityVolL, setMolarityVolL] = useState<number>(1.0);

  // Mode 7: Molality (m)
  const [molalityMoles, setMolalityMoles] = useState<number>(1.0);
  const [molalitySolventKg, setMolalitySolventKg] = useState<number>(1.0);

  // --- Dynamic Calculations based on active formula ---
  const currentCalc = useMemo(() => {
    switch (activeUnit) {
      case "mass-percent": {
        const total = massSoluteG + massSolventG;
        const res = calculateMassPercentage({
          soluteMassG: massSoluteG,
          totalSolutionMassG: total,
        });
        const concentration = res.value || 0;
        return {
          concentration,
          formatted: `${concentration.toFixed(2)}% (w/w)`,
          unitLabel: "% (w/w)",
          maxScale: 100,
          liquidLevel: Math.min(1.0, Math.max(0.15, total / 250)),
          concentrationRatio: concentration / 100,
          formulaLatex:
            "\\text{Mass } \\% (w/w) = \\frac{\\text{Mass of Solute}}{\\text{Total Mass of Solution}} \\times 100",
          givenText: `m_{\\text{solute}} = ${massSoluteG}\\text{ g}, \\quad m_{\\text{solvent}} = ${massSolventG}\\text{ g} \\implies m_{\\text{solution}} = ${total}\\text{ g}`,
          substitutionLatex: `\\text{Mass } \\% = \\frac{${massSoluteG}}{${total}} \\times 100 = \\mathbf{${concentration.toFixed(2)}\\%\\text{ (w/w)}}`,
          interpretation: `Every 100 g of this solution contains exactly ${concentration.toFixed(2)} g of ${selectedSolute.name}.`,
          valueLabel: `Total Solution: ${total} g | ${concentration.toFixed(2)}% w/w`,
        };
      }
      case "volume-percent": {
        const res = calculateVolumePercentage({
          soluteVolumeMl: volSoluteMl,
          totalSolutionVolumeMl: volSolutionMl,
        });
        const concentration = res.value || 0;
        return {
          concentration,
          formatted: `${concentration.toFixed(2)}% (v/v)`,
          unitLabel: "% (v/v)",
          maxScale: 100,
          liquidLevel: Math.min(1.0, Math.max(0.15, volSolutionMl / 200)),
          concentrationRatio: concentration / 100,
          formulaLatex:
            "\\text{Volume } \\% (v/v) = \\frac{\\text{Volume of Solute}}{\\text{Total Volume of Solution}} \\times 100",
          givenText: `V_{\\text{solute}} = ${volSoluteMl}\\text{ mL}, \\quad V_{\\text{solution}} = ${volSolutionMl}\\text{ mL}`,
          substitutionLatex: `\\text{Volume } \\% = \\frac{${volSoluteMl}}{${volSolutionMl}} \\times 100 = \\mathbf{${concentration.toFixed(2)}\\%\\text{ (v/v)}}`,
          interpretation: `Every 100 mL of this solution contains ${concentration.toFixed(2)} mL of dissolved ${selectedSolute.name}.`,
          valueLabel: `Volume: ${volSolutionMl} mL | ${concentration.toFixed(2)}% v/v`,
        };
      }
      case "mass-by-volume": {
        const res = calculateMassByVolumePercentage({
          soluteMassG: mvSoluteG,
          solutionVolumeMl: mvSolutionMl,
        });
        const concentration = res.value || 0;
        return {
          concentration,
          formatted: `${concentration.toFixed(2)}% (w/v)`,
          unitLabel: "% (w/v)",
          maxScale: 30, // Normal clinical range (0 to 30%)
          liquidLevel: Math.min(1.0, Math.max(0.15, mvSolutionMl / 200)),
          concentrationRatio: concentration / 30,
          formulaLatex:
            "\\text{Mass by Volume } \\% (w/v) = \\frac{\\text{Mass of Solute in g}}{\\text{Volume of Solution in mL}} \\times 100",
          givenText: `m_{\\text{solute}} = ${mvSoluteG}\\text{ g}, \\quad V_{\\text{solution}} = ${mvSolutionMl}\\text{ mL}`,
          substitutionLatex: `\\% (w/v) = \\frac{${mvSoluteG}}{${mvSolutionMl}} \\times 100 = \\mathbf{${concentration.toFixed(2)}\\%\\text{ (w/v)}}`,
          interpretation: `Every 100 mL of this clinical solution contains ${concentration.toFixed(2)} g of dissolved solute.`,
          valueLabel: `Volume: ${mvSolutionMl} mL | ${concentration.toFixed(2)}% w/v`,
        };
      }
      case "ppm": {
        const res = calculatePPM({
          componentQuantity: ppmCompQty,
          totalQuantity: ppmTotalQty,
          mode: ppmMode,
        });
        const concentration = res.value || 0;
        return {
          concentration,
          formatted: `${concentration.toFixed(2)} ppm`,
          unitLabel: "ppm",
          maxScale: 20, // Trace scale up to 20 ppm
          liquidLevel: 0.8, // Seawater or container fixed representative level
          concentrationRatio: Math.min(1.0, concentration / 15),
          formulaLatex:
            "\\text{ppm} = \\frac{\\text{Parts of Component}}{\\text{Total Parts of Solution}} \\times 10^6",
          givenText: `q_{\\text{solute}} = ${ppmCompQty}\\text{ g}, \\quad q_{\\text{sample}} = ${ppmTotalQty}\\text{ g}`,
          substitutionLatex: `\\text{ppm} = \\frac{${ppmCompQty}}{${ppmTotalQty}} \\times 10^6 = \\mathbf{${concentration.toFixed(2)}\\text{ ppm}}`,
          interpretation: `There are ${concentration.toFixed(2)} parts of solute per one million (10⁶) parts of total sample.`,
          valueLabel: `Sample: ${ppmTotalQty} g | ${concentration.toFixed(2)} ppm`,
        };
      }
      case "mole-fraction": {
        const res = calculateMoleFraction([
          { name: "A", moles: molesA },
          { name: "B", moles: molesB },
        ]);
        const xA = res.value?.components[0]?.fraction || 0;
        const xB = res.value?.components[1]?.fraction || 0;
        return {
          concentration: xA,
          formatted: `xA = ${xA.toFixed(3)}`,
          unitLabel: "Mole Fraction",
          maxScale: 1.0,
          liquidLevel: 0.75,
          concentrationRatio: xA,
          formulaLatex: "x_A = \\frac{n_A}{n_A + n_B}, \\quad x_B = \\frac{n_B}{n_A + n_B}",
          givenText: `n_A = ${molesA.toFixed(2)}\\text{ mol}, \\quad n_B = ${molesB.toFixed(2)}\\text{ mol} \\implies n_{\\text{total}} = ${(molesA + molesB).toFixed(2)}\\text{ mol}`,
          substitutionLatex: `x_A = \\frac{${molesA}}{${(molesA + molesB).toFixed(2)}} = \\mathbf{${xA.toFixed(3)}}, \\quad x_B = \\mathbf{${xB.toFixed(3)}} \\quad (\\sum x = 1.000)`,
          interpretation: `Component A constitutes ${(xA * 100).toFixed(1)}% of total moles in the mixture; sum of fractions is exactly unity (1).`,
          valueLabel: `xA = ${xA.toFixed(3)} | xB = ${xB.toFixed(3)}`,
        };
      }
      case "molarity": {
        const res = calculateMolarity({
          moles: molarityMoles,
          volume: molarityVolL,
          volumeUnit: "L",
        });
        const concentration = res.value || 0;
        return {
          concentration,
          formatted: `${concentration.toFixed(2)} M`,
          unitLabel: "Molarity",
          maxScale: 4.0, // 0 to 4.0 M range
          liquidLevel: Math.min(1.0, Math.max(0.15, molarityVolL / 2.0)),
          concentrationRatio: Math.min(1.0, concentration / 3.0),
          formulaLatex:
            "M = \\frac{\\text{Moles of Solute (mol)}}{\\text{Volume of Solution in Litres (L)}}",
          givenText: `n = ${molarityMoles}\\text{ mol}, \\quad V = ${molarityVolL}\\text{ L}`,
          substitutionLatex: `M = \\frac{${molarityMoles}}{${molarityVolL}} = \\mathbf{${concentration.toFixed(2)}\\text{ mol L}^{-1} (M)}`,
          interpretation: `One litre of this solution contains ${concentration.toFixed(2)} moles of dissolved ${selectedSolute.name}.`,
          valueLabel: `Volume: ${molarityVolL} L | ${concentration.toFixed(2)} M`,
        };
      }
      case "molality": {
        const res = calculateMolality({
          moles: molalityMoles,
          solventMass: molalitySolventKg,
          massUnit: "kg",
        });
        const concentration = res.value || 0;
        return {
          concentration,
          formatted: `${concentration.toFixed(2)} m`,
          unitLabel: "Molality",
          maxScale: 4.0, // 0 to 4.0 m range
          liquidLevel: Math.min(1.0, Math.max(0.15, molalitySolventKg / 2.0)),
          concentrationRatio: Math.min(1.0, concentration / 3.0),
          formulaLatex:
            "m = \\frac{\\text{Moles of Solute (mol)}}{\\text{Mass of Solvent in kg}}",
          givenText: `n = ${molalityMoles}\\text{ mol}, \\quad m_{\\text{solvent}} = ${molalitySolventKg}\\text{ kg}`,
          substitutionLatex: `m = \\frac{${molalityMoles}}{${molalitySolventKg}} = \\mathbf{${concentration.toFixed(2)}\\text{ mol kg}^{-1} (m)}`,
          interpretation: `Every 1.0 kg of solvent contains ${concentration.toFixed(2)} moles of solute. Temperature-independent!`,
          valueLabel: `Solvent: ${molalitySolventKg} kg | ${concentration.toFixed(2)} m`,
        };
      }
    }
  }, [
    activeUnit,
    massSoluteG,
    massSolventG,
    volSoluteMl,
    volSolutionMl,
    mvSoluteG,
    mvSolutionMl,
    ppmCompQty,
    ppmTotalQty,
    ppmMode,
    molesA,
    molesB,
    molarityMoles,
    molarityVolL,
    molalityMoles,
    molalitySolventKg,
    selectedSolute,
  ]);

  // Reset to default
  const handleReset = () => {
    switch (activeUnit) {
      case "mass-percent":
        setMassSoluteG(10);
        setMassSolventG(90);
        break;
      case "volume-percent":
        setVolSoluteMl(10);
        setVolSolutionMl(100);
        break;
      case "mass-by-volume":
        setMvSoluteG(5);
        setMvSolutionMl(100);
        break;
      case "ppm":
        setPpmCompQty(0.006);
        setPpmTotalQty(1030);
        break;
      case "mole-fraction":
        setMolesA(2.0);
        setMolesB(3.0);
        break;
      case "molarity":
        setMolarityMoles(0.5);
        setMolarityVolL(1.0);
        break;
      case "molality":
        setMolalityMoles(1.0);
        setMolalitySolventKg(1.0);
        break;
    }
  };

  // NCERT Preset Loader
  const handlePresetChange = (presetKey: string) => {
    switch (presetKey) {
      case "ncert-glucose-mass":
        handleUnitSelect("mass-percent");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "glucose") || SOLUTE_PRESETS[0]);
        setMassSoluteG(10);
        setMassSolventG(90);
        break;
      case "ncert-ethanol-vol":
        handleUnitSelect("volume-percent");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "drink-mix") || SOLUTE_PRESETS[0]);
        setVolSoluteMl(10);
        setVolSolutionMl(100);
        break;
      case "ncert-antifreeze":
        handleUnitSelect("volume-percent");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "copper-sulfate") || SOLUTE_PRESETS[0]);
        setVolSoluteMl(35);
        setVolSolutionMl(100);
        break;
      case "ncert-glucose-mv":
        handleUnitSelect("mass-by-volume");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "glucose") || SOLUTE_PRESETS[0]);
        setMvSoluteG(5);
        setMvSolutionMl(100);
        break;
      case "ncert-seawater-ppm":
        handleUnitSelect("ppm");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "copper-sulfate") || SOLUTE_PRESETS[0]);
        setPpmCompQty(0.006);
        setPpmTotalQty(1030);
        break;
      case "ncert-mole-fraction":
        handleUnitSelect("mole-fraction");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "drink-mix") || SOLUTE_PRESETS[0]);
        setMolesA(2.0);
        setMolesB(3.0);
        break;
      case "ncert-naoh-molarity":
        handleUnitSelect("molarity");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "naoh") || SOLUTE_PRESETS[0]);
        setMolarityMoles(0.25);
        setMolarityVolL(1.0);
        break;
      case "ncert-kcl-molality":
        handleUnitSelect("molality");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "kcl") || SOLUTE_PRESETS[0]);
        setMolalityMoles(1.0);
        setMolalitySolventKg(1.0);
        break;
    }
  };

  return (
    <div
      id="concentration-simulator"
      className="bg-white border border-[#E5E5E5] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm scroll-mt-20"
    >
      {/* 1. TOP HEADER & FORMULA SELECTOR */}
      <div className="space-y-4 pb-4 border-b border-[#E5E5E5]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C0222E] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#C0222E]">
                Learnova Interactive 3D Simulator
              </span>
            </div>
            <SubsectionTitle className="mt-1">
              Universal Interactive Concentration Simulator
            </SubsectionTitle>
            <CaptionText className="text-[#555555]">
              Directly manipulate solute and solution volumes in 3D. Real-time calculations and visual feedback across all seven concentration units.
            </CaptionText>
          </div>

          {/* NCERT Presets Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <Bookmark className="w-4 h-4 text-[#C0222E]" />
            <select
              onChange={(e) => handlePresetChange(e.target.value)}
              defaultValue=""
              className="text-xs font-medium px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="" disabled>
                Try an NCERT Example...
              </option>
              <option value="ncert-glucose-mass">10% Glucose by Mass (w/w)</option>
              <option value="ncert-ethanol-vol">10% Ethanol by Volume (v/v)</option>
              <option value="ncert-antifreeze">35% Ethylene Glycol Antifreeze (v/v)</option>
              <option value="ncert-glucose-mv">5% Medical Glucose (w/v)</option>
              <option value="ncert-seawater-ppm">Dissolved Oxygen in Seawater (5.83 ppm)</option>
              <option value="ncert-mole-fraction">Binary Mixture Mole Fraction (xA=0.4, xB=0.6)</option>
              <option value="ncert-naoh-molarity">0.25 M NaOH Solution</option>
              <option value="ncert-kcl-molality">1.00 m KCl Solution (1 kg water)</option>
            </select>
          </div>
        </div>

        {/* 7 Formula Selector Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { key: "mass-percent", label: "Mass % (w/w)" },
            { key: "volume-percent", label: "Volume % (v/v)" },
            { key: "mass-by-volume", label: "Mass/Vol % (w/v)" },
            { key: "ppm", label: "Parts Per Million (ppm)" },
            { key: "mole-fraction", label: "Mole Fraction (x)" },
            { key: "molarity", label: "Molarity (M)" },
            { key: "molality", label: "Molality (m)" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => handleUnitSelect(item.key as ConcentrationUnitKey)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                activeUnit === item.key
                  ? "bg-[#C0222E] text-white border-[#C0222E] shadow-2xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. MAIN SIMULATION AREA: LEFT SLIDERS + CENTRE 3D BEAKER + RIGHT METER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* LEFT PANEL: 2 Vertical Sliders (3 cols) */}
        <div className="lg:col-span-3 flex justify-around sm:justify-center sm:gap-6 bg-slate-50/70 border border-slate-200/80 rounded-2xl p-3">
          {activeUnit === "mass-percent" && (
            <>
              <VerticalSlider
                label="Solute Amount"
                sublabel="(grams)"
                topLabel="lots"
                bottomLabel="none"
                value={massSoluteG}
                min={0}
                max={50}
                step={1}
                unit="g"
                onChange={setMassSoluteG}
              />
              <VerticalSlider
                label="Solvent Water"
                sublabel="(grams)"
                topLabel="full"
                bottomLabel="low"
                value={massSolventG}
                min={20}
                max={200}
                step={5}
                unit="g"
                onChange={setMassSolventG}
              />
            </>
          )}

          {activeUnit === "volume-percent" && (
            <>
              <VerticalSlider
                label="Solute Volume"
                sublabel="(mL)"
                topLabel="lots"
                bottomLabel="none"
                value={volSoluteMl}
                min={0}
                max={Math.min(volSolutionMl, 100)}
                step={1}
                unit="mL"
                onChange={setVolSoluteMl}
              />
              <VerticalSlider
                label="Solution Volume"
                sublabel="(mL)"
                topLabel="full"
                bottomLabel="low"
                value={volSolutionMl}
                min={30}
                max={200}
                step={5}
                unit="mL"
                onChange={setVolSolutionMl}
              />
            </>
          )}

          {activeUnit === "mass-by-volume" && (
            <>
              <VerticalSlider
                label="Solute Mass"
                sublabel="(grams)"
                topLabel="lots"
                bottomLabel="none"
                value={mvSoluteG}
                min={0}
                max={30}
                step={0.5}
                unit="g"
                onChange={setMvSoluteG}
              />
              <VerticalSlider
                label="Solution Volume"
                sublabel="(mL)"
                topLabel="full"
                bottomLabel="low"
                value={mvSolutionMl}
                min={30}
                max={200}
                step={5}
                unit="mL"
                onChange={setMvSolutionMl}
              />
            </>
          )}

          {activeUnit === "ppm" && (
            <>
              <VerticalSlider
                label="Trace Solute"
                sublabel="(grams)"
                topLabel="lots"
                bottomLabel="zero"
                value={ppmCompQty}
                min={0.001}
                max={0.02}
                step={0.001}
                unit="g"
                onChange={setPpmCompQty}
              />
              <VerticalSlider
                label="Sample Water"
                sublabel="(grams)"
                topLabel="full"
                bottomLabel="low"
                value={ppmTotalQty}
                min={200}
                max={2000}
                step={20}
                unit="g"
                onChange={setPpmTotalQty}
              />
            </>
          )}

          {activeUnit === "mole-fraction" && (
            <>
              <VerticalSlider
                label="Component A"
                sublabel="(moles)"
                topLabel="lots"
                bottomLabel="zero"
                value={molesA}
                min={0.1}
                max={5.0}
                step={0.1}
                unit="mol"
                onChange={setMolesA}
              />
              <VerticalSlider
                label="Component B"
                sublabel="(moles)"
                topLabel="lots"
                bottomLabel="low"
                value={molesB}
                min={0.5}
                max={8.0}
                step={0.1}
                unit="mol"
                onChange={setMolesB}
              />
            </>
          )}

          {activeUnit === "molarity" && (
            <>
              <VerticalSlider
                label="Solute Amount"
                sublabel="(moles)"
                topLabel="lots"
                bottomLabel="none"
                value={molarityMoles}
                min={0.0}
                max={2.0}
                step={0.05}
                unit="mol"
                onChange={setMolarityMoles}
              />
              <VerticalSlider
                label="Solution Volume"
                sublabel="(Liters)"
                topLabel="full"
                bottomLabel="low"
                value={molarityVolL}
                min={0.2}
                max={2.0}
                step={0.05}
                unit="L"
                onChange={setMolarityVolL}
              />
            </>
          )}

          {activeUnit === "molality" && (
            <>
              <VerticalSlider
                label="Solute Amount"
                sublabel="(moles)"
                topLabel="lots"
                bottomLabel="none"
                value={molalityMoles}
                min={0.0}
                max={2.0}
                step={0.05}
                unit="mol"
                onChange={setMolalityMoles}
              />
              <VerticalSlider
                label="Solvent Mass"
                sublabel="(kg water)"
                topLabel="heavy"
                bottomLabel="light"
                value={molalitySolventKg}
                min={0.2}
                max={2.0}
                step={0.05}
                unit="kg"
                onChange={setMolalitySolventKg}
              />
            </>
          )}
        </div>

        {/* CENTRE: Large 3D Glass Beaker (6 cols) */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <ConcentrationBeaker3D
            liquidLevel={currentCalc.liquidLevel}
            concentrationRatio={currentCalc.concentrationRatio}
            soluteColor={selectedSolute.color}
            soluteName={selectedSolute.name}
            showValues={showValues}
            valueLabel={currentCalc.valueLabel}
            isBinary={activeUnit === "mole-fraction"}
            moleFractionA={currentCalc.concentration}
          />
        </div>

        {/* RIGHT PANEL: Vertical Concentration Meter (3 cols) */}
        <div className="lg:col-span-3 flex justify-center bg-slate-50/70 border border-slate-200/80 rounded-2xl p-3">
          <ConcentrationMeter
            value={currentCalc.concentration}
            formattedValue={currentCalc.formatted}
            unitLabel={currentCalc.unitLabel}
            maxScale={currentCalc.maxScale}
            minScale={0}
            soluteColor={selectedSolute.color}
            showValues={showValues}
          />
        </div>
      </div>

      {/* 3. BOTTOM CONTROL BAR: Values Toggle + Solute Dropdown + Orange Reset Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
        <div className="flex items-center gap-6 flex-wrap">
          {/* Solution Values Checkbox */}
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800 select-none">
            <input
              type="checkbox"
              checked={showValues}
              onChange={(e) => setShowValues(e.target.checked)}
              className="w-4 h-4 rounded text-[#C0222E] focus:ring-0 cursor-pointer"
            />
            <span>Solution Values</span>
          </label>

          {/* Solute Dropdown Selector */}
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-700">Solute:</span>
            <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-3 py-1.5 shadow-2xs">
              <span
                className="w-3.5 h-3.5 rounded-sm shrink-0"
                style={{ backgroundColor: selectedSolute.color }}
              />
              <select
                value={selectedSolute.id}
                onChange={(e) => {
                  const s = SOLUTE_PRESETS.find((p) => p.id === e.target.value);
                  if (s) setSelectedSolute(s);
                }}
                className="font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer"
              >
                {SOLUTE_PRESETS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Circular Orange Reset Button (inspired by reference image) */}
        <button
          onClick={handleReset}
          className="w-10 h-10 rounded-full bg-gradient-to-b from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 border border-amber-600 text-white shadow-md flex items-center justify-center transition-transform active:scale-90"
          title="Reset Sliders to Default"
        >
          <RotateCcw className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>

      {/* 4. MATHEMATICAL EXPLANATION & LIVE STEPS PANEL */}
      <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              Active Formula & Real-Time Arithmetic
            </span>
            <h4 className="text-sm font-bold text-slate-900 mt-0.5">
              Live Evaluation: {currentCalc.formatted}
            </h4>
          </div>

          {/* Equal Button: Show Detailed Steps */}
          <button
            onClick={() => setShowDetailedSteps(!showDetailedSteps)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-slate-300 hover:border-black rounded-xl text-xs font-bold text-slate-800 shadow-2xs transition-colors"
          >
            <Equal className="w-4 h-4 text-[#C0222E]" />
            <span>{showDetailedSteps ? "Hide Detailed Steps" : "= Show Detailed Steps"}</span>
          </button>
        </div>

        {/* KaTeX General Formula & Given Substitution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <span className="text-[10px] text-slate-400 font-sans uppercase font-bold block">
              General Formula:
            </span>
            <MathFormula expression={currentCalc.formulaLatex} display={false} />
          </div>

          <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <span className="text-[10px] text-slate-400 font-sans uppercase font-bold block">
              Current Substitution:
            </span>
            <MathFormula expression={currentCalc.substitutionLatex} display={false} />
          </div>
        </div>

        {/* Detailed Breakdown when "=" is clicked */}
        {showDetailedSteps && (
          <div className="p-4 bg-white border border-blue-200 rounded-xl space-y-2 text-xs font-mono animate-in fade-in duration-200">
            <span className="text-[10px] text-blue-600 font-sans uppercase font-bold block">
              Step-by-Step Dimensional Working:
            </span>
            <div className="space-y-1.5 text-slate-700">
              <div>
                <strong>1. Given:</strong>{" "}
                <MathFormula expression={currentCalc.givenText} display={false} />
              </div>
              <div>
                <strong>2. Arithmetic Operation:</strong>{" "}
                <MathFormula expression={currentCalc.substitutionLatex} display={false} />
              </div>
              <div>
                <strong>3. Final Result:</strong>{" "}
                <span className="font-bold text-[#C0222E] text-sm">
                  {currentCalc.formatted}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Pedagogical Interpretation */}
        <div className="flex items-start gap-2.5 p-3.5 bg-red-50/50 border border-red-200/70 rounded-xl text-xs text-slate-800 leading-relaxed">
          <Sparkles className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-[#C0222E]">Conceptual Meaning: </span>
            <span>{currentCalc.interpretation}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
