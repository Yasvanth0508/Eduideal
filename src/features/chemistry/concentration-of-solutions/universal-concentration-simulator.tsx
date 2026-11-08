"use client";

import React, { useState, useEffect } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { ConcentrationBeaker3D } from "./components/concentration-beaker-3d";
import { ConcentrationMeter } from "./components/concentration-meter";
import { ConcentrationUnitKey } from "./types";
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
  Trash2,
  Plus,
  AlertCircle,
  FlaskConical,
  Scale,
  Thermometer,
  Info,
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

export interface CalculatedState {
  concentration: number;
  formattedValue: string;
  unitLabel: string;
  maxScale: number;
  liquidLevel: number;
  concentrationRatio: number;
  isBinary: boolean;
  moleFractionA?: number;
  isIllustrative: boolean;
  illustrativeNote?: string;
  valueLabel: string;
  // Step-by-Step Calculation items
  givenSteps: { label: string; value: string }[];
  intermediateStep?: { label: string; formula: string; result: string };
  formulaLatex: string;
  substitutionLatex: string;
  finalAnswerLatex: string;
  interpretation: string;
}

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

  useEffect(() => {
    if (selectedUnit) {
      setActiveUnit(selectedUnit);
    }
  }, [selectedUnit]);

  const handleUnitSelect = (unit: ConcentrationUnitKey) => {
    setActiveUnit(unit);
    onUnitChange?.(unit);
    setValidationError(null);
    setIsOutdated(true);
  };

  const [selectedSolute, setSelectedSolute] = useState<SoluteOption>(SOLUTE_PRESETS[0]);
  const [showValues, setShowValues] = useState<boolean>(true);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [isOutdated, setIsOutdated] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [loadedPresetMessage, setLoadedPresetMessage] = useState<string | null>(null);

  // --- Student Input States for all 7 Modes ---
  // Mode 1: Mass % (w/w)
  const [massSoluteStr, setMassSoluteStr] = useState<string>("10");
  const [massSolventStr, setMassSolventStr] = useState<string>("90");

  // Mode 2: Volume % (v/v)
  const [volSoluteStr, setVolSoluteStr] = useState<string>("10");
  const [volSolutionStr, setVolSolutionStr] = useState<string>("100");

  // Mode 3: Mass by Volume % (w/v)
  const [mvSoluteStr, setMvSoluteStr] = useState<string>("5");
  const [mvSolutionStr, setMvSolutionStr] = useState<string>("100");

  // Mode 4: PPM
  const [ppmCompStr, setPpmCompStr] = useState<string>("0.006");
  const [ppmTotalStr, setPpmTotalStr] = useState<string>("1030");
  const [ppmBasis, setPpmBasis] = useState<"mass" | "volume">("mass");

  // Mode 5: Mole Fraction
  const [moleComponents, setMoleComponents] = useState<
    { id: string; name: string; molesStr: string }[]
  >([
    { id: "comp-a", name: "Component A", molesStr: "2.0" },
    { id: "comp-b", name: "Component B", molesStr: "3.0" },
  ]);

  // Mode 6: Molarity (M)
  const [molarityMolesStr, setMolarityMolesStr] = useState<string>("0.25");
  const [molarityVolStr, setMolarityVolStr] = useState<string>("1.0");
  const [molarityVolUnit, setMolarityVolUnit] = useState<"L" | "mL">("L");

  // Mode 7: Molality (m)
  const [molalityMolesStr, setMolalityMolesStr] = useState<string>("1.0");
  const [molalitySolventStr, setMolalitySolventStr] = useState<string>("1.0");
  const [molalitySolventUnit, setMolalitySolventUnit] = useState<"kg" | "g">("kg");

  // Stored Calculation Output
  const [calculatedOutput, setCalculatedOutput] = useState<CalculatedState | null>(null);

  // Mark result as outdated whenever an input changes
  const handleInputChange = () => {
    if (isCalculated) {
      setIsOutdated(true);
    }
    setValidationError(null);
    setLoadedPresetMessage(null);
  };

  // Perform Calculation on clicking "="
  const handleCalculate = () => {
    setValidationError(null);
    setLoadedPresetMessage(null);

    switch (activeUnit) {
      case "mass-percent": {
        const mSolute = parseFloat(massSoluteStr);
        const mSolvent = parseFloat(massSolventStr);

        if (isNaN(mSolute) || isNaN(mSolvent)) {
          setValidationError("Please enter valid numerical values for both solute and solvent mass.");
          return;
        }
        if (mSolute < 0 || mSolvent <= 0) {
          setValidationError("Masses must be positive and solvent mass must be greater than zero.");
          return;
        }

        const totalMass = mSolute + mSolvent;
        const percentage = (mSolute / totalMass) * 100;

        setCalculatedOutput({
          concentration: percentage,
          formattedValue: `${percentage.toFixed(2)}% (w/w)`,
          unitLabel: "% (w/w)",
          maxScale: 100,
          liquidLevel: Math.min(1.0, Math.max(0.2, totalMass / 200)),
          concentrationRatio: percentage / 100,
          isBinary: false,
          isIllustrative: false,
          valueLabel: `Total Solution: ${totalMass.toFixed(1)} g | ${percentage.toFixed(2)}% (w/w)`,
          givenSteps: [
            { label: "Mass of Solute (m_solute)", value: `${mSolute} g` },
            { label: "Mass of Solvent (m_solvent)", value: `${mSolvent} g` },
          ],
          intermediateStep: {
            label: "Calculate Total Mass of Solution",
            formula: "m_{\\text{solution}} = m_{\\text{solute}} + m_{\\text{solvent}}",
            result: `${mSolute} + ${mSolvent} = ${totalMass.toFixed(2)}\\text{ g}`,
          },
          formulaLatex:
            "\\text{Mass } \\% (w/w) = \\frac{\\text{Mass of Solute}}{\\text{Total Mass of Solution}} \\times 100",
          substitutionLatex: `\\text{Mass } \\% = \\frac{${mSolute}}{${totalMass.toFixed(2)}} \\times 100`,
          finalAnswerLatex: `\\mathbf{${percentage.toFixed(2)}\\%\\text{ (w/w)}}`,
          interpretation: `Every 100 g of this solution contains exactly ${percentage.toFixed(2)} g of dissolved ${selectedSolute.name}.`,
        });
        break;
      }

      case "volume-percent": {
        const vSolute = parseFloat(volSoluteStr);
        const vSolution = parseFloat(volSolutionStr);

        if (isNaN(vSolute) || isNaN(vSolution)) {
          setValidationError("Please enter valid numerical values for solute volume and total solution volume.");
          return;
        }
        if (vSolute < 0 || vSolution <= 0) {
          setValidationError("Volumes must be positive and total solution volume must be greater than zero.");
          return;
        }
        if (vSolute > vSolution) {
          setValidationError("Solute volume cannot exceed measured total solution volume.");
          return;
        }

        const percentage = (vSolute / vSolution) * 100;

        setCalculatedOutput({
          concentration: percentage,
          formattedValue: `${percentage.toFixed(2)}% (v/v)`,
          unitLabel: "% (v/v)",
          maxScale: 100,
          liquidLevel: Math.min(1.0, Math.max(0.15, vSolution / 200)),
          concentrationRatio: percentage / 100,
          isBinary: false,
          isIllustrative: false,
          valueLabel: `Solution Volume: ${vSolution.toFixed(1)} mL | ${percentage.toFixed(2)}% (v/v)`,
          givenSteps: [
            { label: "Volume of Solute (V_solute)", value: `${vSolute} mL` },
            { label: "Measured Total Volume (V_solution)", value: `${vSolution} mL` },
          ],
          intermediateStep: {
            label: "Physical Solution Volume Verification",
            formula: "V_{\\text{total}} = \\text{Measured final volume of liquid solution}",
            result: `${vSolution}\\text{ mL}`,
          },
          formulaLatex:
            "\\text{Volume } \\% (v/v) = \\frac{\\text{Volume of Solute}}{\\text{Total Volume of Solution}} \\times 100",
          substitutionLatex: `\\text{Volume } \\% = \\frac{${vSolute}}{${vSolution}} \\times 100`,
          finalAnswerLatex: `\\mathbf{${percentage.toFixed(2)}\\%\\text{ (v/v)}}`,
          interpretation: `Every 100 mL of this solution contains ${percentage.toFixed(2)} mL of dissolved ${selectedSolute.name}.`,
        });
        break;
      }

      case "mass-by-volume": {
        const mSolute = parseFloat(mvSoluteStr);
        const vSolution = parseFloat(mvSolutionStr);

        if (isNaN(mSolute) || isNaN(vSolution)) {
          setValidationError("Please enter valid numerical values for solute mass and solution volume.");
          return;
        }
        if (mSolute < 0 || vSolution <= 0) {
          setValidationError("Mass of solute and solution volume must be positive.");
          return;
        }

        const percentage = (mSolute / vSolution) * 100;

        setCalculatedOutput({
          concentration: percentage,
          formattedValue: `${percentage.toFixed(2)}% (w/v)`,
          unitLabel: "% (w/v)",
          maxScale: Math.max(30, percentage * 1.25),
          liquidLevel: Math.min(1.0, Math.max(0.15, vSolution / 200)),
          concentrationRatio: Math.min(1.0, percentage / 25),
          isBinary: false,
          isIllustrative: false,
          valueLabel: `Volume: ${vSolution.toFixed(1)} mL | ${percentage.toFixed(2)}% (w/v)`,
          givenSteps: [
            { label: "Mass of Solute in grams", value: `${mSolute} g` },
            { label: "Volume of Solution in mL", value: `${vSolution} mL` },
          ],
          intermediateStep: {
            label: "Volumetric Concentration Basis",
            formula: "\\text{Mass by volume specifies grams of solute dissolved per 100 mL of solution}",
            result: `\\frac{${mSolute}\\text{ g}}{${vSolution}\\text{ mL}} \\times 100`,
          },
          formulaLatex:
            "\\text{Mass by Volume } \\% (w/v) = \\frac{\\text{Mass of Solute (g)}}{\\text{Volume of Solution (mL)}} \\times 100",
          substitutionLatex: `\\% (w/v) = \\frac{${mSolute}}{${vSolution}} \\times 100`,
          finalAnswerLatex: `\\mathbf{${percentage.toFixed(2)}\\%\\text{ (w/v)}}`,
          interpretation: `Every 100 mL of this medical/pharmaceutical solution contains exactly ${percentage.toFixed(2)} g of dissolved ${selectedSolute.name}.`,
        });
        break;
      }

      case "ppm": {
        const comp = parseFloat(ppmCompStr);
        const total = parseFloat(ppmTotalStr);

        if (isNaN(comp) || isNaN(total)) {
          setValidationError("Please enter valid numerical values for component and total mixture quantities.");
          return;
        }
        if (comp < 0 || total <= 0) {
          setValidationError("Quantities must be positive and total mixture quantity must be greater than zero.");
          return;
        }
        if (comp > total) {
          setValidationError("Component quantity cannot exceed total mixture quantity.");
          return;
        }

        const ppmValue = (comp / total) * 1_000_000;
        const unitSuffix = ppmBasis === "mass" ? "g" : "mL";

        setCalculatedOutput({
          concentration: ppmValue,
          formattedValue: `${ppmValue.toFixed(2)} ppm`,
          unitLabel: "ppm",
          maxScale: Math.max(20, ppmValue * 1.25),
          liquidLevel: 0.75,
          concentrationRatio: Math.min(1.0, ppmValue / 20),
          isBinary: false,
          isIllustrative: true,
          illustrativeNote: "* Magnified trace-particle representation (1 ppm = 1 in 10⁶)",
          valueLabel: `Sample: ${total} ${unitSuffix} | ${ppmValue.toFixed(2)} ppm`,
          givenSteps: [
            { label: `Component Quantity (${ppmBasis} basis)`, value: `${comp} ${unitSuffix}` },
            { label: `Total Mixture Quantity (${ppmBasis} basis)`, value: `${total} ${unitSuffix}` },
          ],
          intermediateStep: {
            label: "Fractional Abundance Multiplied by 10⁶",
            formula: "\\text{Fraction} = \\frac{q_{\\text{component}}}{q_{\\text{total}}}",
            result: `\\frac{${comp}}{${total}} = ${(comp / total).toExponential(4)}`,
          },
          formulaLatex:
            "\\text{Parts per million (ppm)} = \\frac{\\text{Quantity of Component}}{\\text{Total Quantity of Mixture}} \\times 10^6",
          substitutionLatex: `\\text{ppm} = \\frac{${comp}}{${total}} \\times 10^6`,
          finalAnswerLatex: `\\mathbf{${ppmValue.toFixed(2)}\\text{ ppm}}`,
          interpretation: `There are ${ppmValue.toFixed(2)} parts of trace solute for every 1,000,000 (10⁶) parts of total mixture.`,
        });
        break;
      }

      case "mole-fraction": {
        const parsed = moleComponents.map((c) => ({
          ...c,
          moles: parseFloat(c.molesStr),
        }));

        for (let i = 0; i < parsed.length; i++) {
          if (isNaN(parsed[i].moles) || parsed[i].moles <= 0) {
            setValidationError(`Please enter a valid positive number of moles for ${parsed[i].name}.`);
            return;
          }
        }

        const totalMoles = parsed.reduce((sum, c) => sum + c.moles, 0);
        const fractions = parsed.map((c) => ({
          name: c.name,
          fraction: c.moles / totalMoles,
        }));

        const xA = fractions[0]?.fraction || 0;
        const xB = fractions[1]?.fraction || 0;

        setCalculatedOutput({
          concentration: xA,
          formattedValue: `xA = ${xA.toFixed(3)}`,
          unitLabel: "Mole Fraction",
          maxScale: 1.0,
          liquidLevel: 0.75,
          concentrationRatio: xA,
          isBinary: true,
          moleFractionA: xA,
          isIllustrative: true,
          illustrativeNote: "* Dual-color particles display relative molar abundance",
          valueLabel: `xA: ${xA.toFixed(3)} | xB: ${xB.toFixed(3)} | ∑x = 1.000`,
          givenSteps: parsed.map((c, i) => ({
            label: `Moles of ${c.name} (n_${String.fromCharCode(65 + i)})`,
            value: `${c.moles.toFixed(2)} mol`,
          })),
          intermediateStep: {
            label: "Calculate Total Moles in Mixture",
            formula: "n_{\\text{total}} = n_A + n_B" + (parsed.length > 2 ? " + \\dots" : ""),
            result: `${parsed.map((c) => c.moles.toFixed(2)).join(" + ")} = ${totalMoles.toFixed(2)}\\text{ mol}`,
          },
          formulaLatex:
            "x_i = \\frac{n_i}{\\sum n_j}, \\quad \\sum x_i = 1",
          substitutionLatex: `x_A = \\frac{${parsed[0].moles}}{${totalMoles.toFixed(2)}} = \\mathbf{${xA.toFixed(3)}}, \\quad x_B = \\frac{${parsed[1].moles}}{${totalMoles.toFixed(2)}} = \\mathbf{${xB.toFixed(3)}}`,
          finalAnswerLatex: `x_A = \\mathbf{${xA.toFixed(3)}}, \\quad x_B = \\mathbf{${xB.toFixed(3)}} \\quad (\\sum x = 1.000)`,
          interpretation: `Component A represents ${(xA * 100).toFixed(1)}% of all molecules in the solution. Mole fraction is strictly dimensionless and temperature-independent.`,
        });
        break;
      }

      case "molarity": {
        const moles = parseFloat(molarityMolesStr);
        const rawVol = parseFloat(molarityVolStr);

        if (isNaN(moles) || isNaN(rawVol)) {
          setValidationError("Please enter valid numerical values for moles and solution volume.");
          return;
        }
        if (moles < 0 || rawVol <= 0) {
          setValidationError("Moles must be non-negative and solution volume must be greater than zero.");
          return;
        }

        const volL = molarityVolUnit === "mL" ? rawVol / 1000 : rawVol;
        const M = moles / volL;

        setCalculatedOutput({
          concentration: M,
          formattedValue: `${M.toFixed(2)} M`,
          unitLabel: "Molarity",
          maxScale: Math.max(4.0, M * 1.25),
          liquidLevel: Math.min(1.0, Math.max(0.15, volL / 2.0)),
          concentrationRatio: Math.min(1.0, M / 3.0),
          isBinary: false,
          isIllustrative: false,
          valueLabel: `Volume: ${volL.toFixed(2)} L | ${M.toFixed(2)} M`,
          givenSteps: [
            { label: "Moles of Solute (n)", value: `${moles} mol` },
            { label: "Volume of Solution", value: `${rawVol} ${molarityVolUnit}` },
          ],
          intermediateStep:
            molarityVolUnit === "mL"
              ? {
                  label: "Convert Volume to Litres",
                  formula: "V_{\\text{L}} = \\frac{V_{\\text{mL}}}{1000}",
                  result: `\\frac{${rawVol}}{1000} = ${volL.toFixed(3)}\\text{ L}`,
                }
              : undefined,
          formulaLatex:
            "M = \\frac{\\text{Moles of Solute (mol)}}{\\text{Volume of Solution in Litres (L)}}",
          substitutionLatex: `M = \\frac{${moles}}{${volL.toFixed(2)}}`,
          finalAnswerLatex: `\\mathbf{${M.toFixed(2)}\\text{ mol L}^{-1} (M)}`,
          interpretation: `Every 1.0 litre of this solution contains exactly ${M.toFixed(2)} moles of dissolved ${selectedSolute.name}. Molarity is temperature-dependent because liquid volume expands with temperature.`,
        });
        break;
      }

      case "molality": {
        const moles = parseFloat(molalityMolesStr);
        const rawMass = parseFloat(molalitySolventStr);

        if (isNaN(moles) || isNaN(rawMass)) {
          setValidationError("Please enter valid numerical values for moles and solvent mass.");
          return;
        }
        if (moles < 0 || rawMass <= 0) {
          setValidationError("Moles must be non-negative and solvent mass must be greater than zero.");
          return;
        }

        const massKg = molalitySolventUnit === "g" ? rawMass / 1000 : rawMass;
        const m = moles / massKg;

        setCalculatedOutput({
          concentration: m,
          formattedValue: `${m.toFixed(2)} m`,
          unitLabel: "Molality",
          maxScale: Math.max(4.0, m * 1.25),
          liquidLevel: Math.min(1.0, Math.max(0.15, massKg / 2.0)),
          concentrationRatio: Math.min(1.0, m / 3.0),
          isBinary: false,
          isIllustrative: true,
          illustrativeNote: "* Solvent mass does not dictate beaker volume; particles represent molal concentration",
          valueLabel: `Solvent: ${massKg.toFixed(2)} kg | ${m.toFixed(2)} m`,
          givenSteps: [
            { label: "Moles of Solute (n)", value: `${moles} mol` },
            { label: "Mass of Pure Solvent", value: `${rawMass} ${molalitySolventUnit}` },
          ],
          intermediateStep:
            molalitySolventUnit === "g"
              ? {
                  label: "Convert Solvent Mass to Kilograms",
                  formula: "m_{\\text{kg}} = \\frac{m_{\\text{g}}}{1000}",
                  result: `\\frac{${rawMass}}{1000} = ${massKg.toFixed(3)}\\text{ kg}`,
                }
              : undefined,
          formulaLatex:
            "m = \\frac{\\text{Moles of Solute (mol)}}{\\text{Mass of Solvent in kg}}",
          substitutionLatex: `m = \\frac{${moles}}{${massKg.toFixed(2)}}`,
          finalAnswerLatex: `\\mathbf{${m.toFixed(2)}\\text{ mol kg}^{-1} (m)}`,
          interpretation: `Every 1.0 kg of solvent contains ${m.toFixed(2)} moles of solute. Since mass is invariant under temperature changes, molality is completely temperature-independent!`,
        });
        break;
      }
    }

    setIsCalculated(true);
    setIsOutdated(false);
  };

  // Reset / Clear Button
  const handleClear = () => {
    switch (activeUnit) {
      case "mass-percent":
        setMassSoluteStr("");
        setMassSolventStr("");
        break;
      case "volume-percent":
        setVolSoluteStr("");
        setVolSolutionStr("");
        break;
      case "mass-by-volume":
        setMvSoluteStr("");
        setMvSolutionStr("");
        break;
      case "ppm":
        setPpmCompStr("");
        setPpmTotalStr("");
        break;
      case "mole-fraction":
        setMoleComponents([
          { id: "comp-a", name: "Component A", molesStr: "" },
          { id: "comp-b", name: "Component B", molesStr: "" },
        ]);
        break;
      case "molarity":
        setMolarityMolesStr("");
        setMolarityVolStr("");
        break;
      case "molality":
        setMolalityMolesStr("");
        setMolalitySolventStr("");
        break;
    }
    setValidationError(null);
    setIsCalculated(false);
    setIsOutdated(false);
    setCalculatedOutput(null);
    setLoadedPresetMessage(null);
  };

  // Load Example Dropdown (Populates inputs, DOES NOT calculate automatically)
  const handlePresetChange = (presetKey: string) => {
    setIsCalculated(false);
    setIsOutdated(false);
    setValidationError(null);

    switch (presetKey) {
      case "ncert-glucose-mass":
        handleUnitSelect("mass-percent");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "glucose") || SOLUTE_PRESETS[0]);
        setMassSoluteStr("10");
        setMassSolventStr("90");
        setLoadedPresetMessage("Loaded 10% Glucose by mass: Solute = 10 g, Solvent = 90 g. Click = to evaluate.");
        break;
      case "ncert-ethanol-vol":
        handleUnitSelect("volume-percent");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "drink-mix") || SOLUTE_PRESETS[0]);
        setVolSoluteStr("10");
        setVolSolutionStr("100");
        setLoadedPresetMessage("Loaded 10% Ethanol by volume: Solute = 10 mL, Solution = 100 mL. Click = to evaluate.");
        break;
      case "ncert-antifreeze":
        handleUnitSelect("volume-percent");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "copper-sulfate") || SOLUTE_PRESETS[0]);
        setVolSoluteStr("35");
        setVolSolutionStr("100");
        setLoadedPresetMessage("Loaded 35% Antifreeze by volume: Solute = 35 mL, Solution = 100 mL. Click = to evaluate.");
        break;
      case "ncert-glucose-mv":
        handleUnitSelect("mass-by-volume");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "glucose") || SOLUTE_PRESETS[0]);
        setMvSoluteStr("5");
        setMvSolutionStr("100");
        setLoadedPresetMessage("Loaded 5% Medical Glucose (w/v): Solute = 5 g, Solution = 100 mL. Click = to evaluate.");
        break;
      case "ncert-seawater-ppm":
        handleUnitSelect("ppm");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "copper-sulfate") || SOLUTE_PRESETS[0]);
        setPpmBasis("mass");
        setPpmCompStr("0.006");
        setPpmTotalStr("1030");
        setLoadedPresetMessage("Loaded Seawater Dissolved Oxygen: Component = 0.006 g, Seawater = 1030 g. Click = to evaluate.");
        break;
      case "ncert-mole-fraction":
        handleUnitSelect("mole-fraction");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "drink-mix") || SOLUTE_PRESETS[0]);
        setMoleComponents([
          { id: "comp-a", name: "Component A", molesStr: "2.0" },
          { id: "comp-b", name: "Component B", molesStr: "3.0" },
        ]);
        setLoadedPresetMessage("Loaded Binary Mole Mixture: n_A = 2.0 mol, n_B = 3.0 mol. Click = to evaluate.");
        break;
      case "ncert-naoh-molarity":
        handleUnitSelect("molarity");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "naoh") || SOLUTE_PRESETS[0]);
        setMolarityMolesStr("0.25");
        setMolarityVolStr("1.0");
        setMolarityVolUnit("L");
        setLoadedPresetMessage("Loaded 0.25 M NaOH: Moles = 0.25 mol, Volume = 1.0 L. Click = to evaluate.");
        break;
      case "ncert-kcl-molality":
        handleUnitSelect("molality");
        setSelectedSolute(SOLUTE_PRESETS.find((s) => s.id === "kcl") || SOLUTE_PRESETS[0]);
        setMolalityMolesStr("1.00");
        setMolalitySolventStr("1.0");
        setMolalitySolventUnit("kg");
        setLoadedPresetMessage("Loaded 1.00 m KCl: Moles = 1.00 mol, Solvent = 1.0 kg. Click = to evaluate.");
        break;
    }
  };

  // Helper for adding components in mole fraction mode
  const handleAddComponent = () => {
    if (moleComponents.length >= 4) return;
    const nextChar = String.fromCharCode(65 + moleComponents.length);
    setMoleComponents([
      ...moleComponents,
      { id: `comp-${nextChar.toLowerCase()}`, name: `Component ${nextChar}`, molesStr: "1.0" },
    ]);
    handleInputChange();
  };

  const handleRemoveComponent = (idx: number) => {
    if (moleComponents.length <= 2) return;
    setMoleComponents(moleComponents.filter((_, i) => i !== idx));
    handleInputChange();
  };

  return (
    <div
      id="concentration-simulator"
      className="bg-white border border-[#E5E5E5] rounded-2xl p-5 sm:p-6 space-y-5 shadow-sm scroll-mt-20"
    >
      {/* 1. TOP HEADER & FORMULA TABS */}
      <div className="space-y-3.5 pb-3.5 border-b border-[#E5E5E5]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C0222E] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
                Learnova Student Input Simulator
              </span>
            </div>
            <SubsectionTitle className="mt-1 text-base sm:text-lg font-bold">
              Universal Interactive Concentration Simulator
            </SubsectionTitle>
            <CaptionText className="text-xs text-[#555555]">
              Select a concentration formula, enter your experimental quantities, and press <strong className="text-slate-900">=</strong> to compute results and observe live 3D beaker visual feedback.
            </CaptionText>
          </div>

          {/* Load Example Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <Bookmark className="w-3.5 h-3.5 text-[#C0222E]" />
            <select
              onChange={(e) => handlePresetChange(e.target.value)}
              defaultValue=""
              className="text-xs font-medium px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="" disabled>
                Load Example...
              </option>
              <option value="ncert-glucose-mass">10% Glucose by Mass (w/w)</option>
              <option value="ncert-ethanol-vol">10% Ethanol by Volume (v/v)</option>
              <option value="ncert-antifreeze">35% Ethylene Glycol Antifreeze (v/v)</option>
              <option value="ncert-glucose-mv">5% Medical Glucose (w/v)</option>
              <option value="ncert-seawater-ppm">Dissolved Oxygen in Seawater (5.83 ppm)</option>
              <option value="ncert-mole-fraction">Binary Mole Fraction (xA=0.4, xB=0.6)</option>
              <option value="ncert-naoh-molarity">0.25 M NaOH Solution</option>
              <option value="ncert-kcl-molality">1.00 m KCl Solution (1 kg water)</option>
            </select>
          </div>
        </div>

        {/* 7 Formula Selector Tabs */}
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
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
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

      {/* Preset Loaded Notification Banner */}
      {loadedPresetMessage && (
        <div className="bg-amber-50/80 border border-amber-200 p-3 rounded-xl flex items-center justify-between text-xs text-amber-900 animate-fadeIn">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{loadedPresetMessage}</span>
          </div>
          <button
            onClick={() => setLoadedPresetMessage(null)}
            className="text-[11px] font-bold text-amber-800 hover:underline shrink-0 ml-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 2. THREE-PANEL UNIVERSAL SIMULATION WORKSPACE (36% / 48% / 16%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[36fr_48fr_16fr] gap-4 sm:gap-5 items-stretch">
        {/* ============================================================== */}
        {/* LEFT PANEL: Student Input Workspace (36%) */}
        {/* ============================================================== */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-4 flex flex-col justify-between self-stretch">
          <div className="space-y-3.5">
            {/* Active Formula Mathematical Header */}
            <div className="bg-white border border-slate-200/80 rounded-xl p-2.5 text-center space-y-0.5 shadow-2xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Active Target Formula
              </span>
              <div className="font-mono text-xs text-slate-900 py-0.5">
                {activeUnit === "mass-percent" && (
                  <MathFormula expression="\text{Mass } \% = \frac{\text{Mass of Solute}}{\text{Total Solution Mass}} \times 100" display={true} />
                )}
                {activeUnit === "volume-percent" && (
                  <MathFormula expression="\text{Volume } \% = \frac{\text{Volume of Solute}}{\text{Total Solution Volume}} \times 100" display={true} />
                )}
                {activeUnit === "mass-by-volume" && (
                  <MathFormula expression="\text{Mass/Vol } \% = \frac{\text{Mass of Solute (g)}}{\text{Solution Volume (mL)}} \times 100" display={true} />
                )}
                {activeUnit === "ppm" && (
                  <MathFormula expression="\text{ppm} = \frac{\text{Component Quantity}}{\text{Total Mixture Quantity}} \times 10^6" display={true} />
                )}
                {activeUnit === "mole-fraction" && (
                  <MathFormula expression="x_i = \frac{n_i}{\sum n_j}, \quad x_A + x_B = 1" display={true} />
                )}
                {activeUnit === "molarity" && (
                  <MathFormula expression="M = \frac{\text{Moles of Solute (mol)}}{\text{Volume of Solution (L)}}" display={true} />
                )}
                {activeUnit === "molality" && (
                  <MathFormula expression="m = \frac{\text{Moles of Solute (mol)}}{\text{Mass of Solvent (kg)}}" display={true} />
                )}
              </div>
            </div>

            {/* Solute Preset Picker */}
            <div className="flex items-center justify-between gap-2.5 bg-white border border-slate-200/80 rounded-xl p-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-3.5 h-3.5 rounded-sm shadow-2xs shrink-0"
                  style={{ backgroundColor: selectedSolute.color }}
                />
                <span className="text-xs font-semibold text-slate-700 truncate">
                  Solute:
                </span>
              </div>
              <select
                value={selectedSolute.id}
                onChange={(e) => {
                  const s = SOLUTE_PRESETS.find((item) => item.id === e.target.value);
                if (s) {
                  setSelectedSolute(s);
                  handleInputChange();
                }
              }}
              className="text-xs font-medium px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none cursor-pointer max-w-[200px]"
            >
              {SOLUTE_PRESETS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Dynamic Input Fields depending on activeUnit */}
          <div className="space-y-3.5">
            {/* Mode 1: Mass % (w/w) */}
            {activeUnit === "mass-percent" && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Mass of Solute (m_solute)</span>
                    <span className="text-slate-400 font-normal">grams (g)</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="e.g. 10"
                    value={massSoluteStr}
                    onChange={(e) => {
                      setMassSoluteStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Mass of Solvent Water (m_solvent)</span>
                    <span className="text-slate-400 font-normal">grams (g)</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    placeholder="e.g. 90"
                    value={massSolventStr}
                    onChange={(e) => {
                      setMassSolventStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>

                {/* Auto Calculated Total Solution Mass */}
                <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-center justify-between">
                  <span className="font-medium">Total Solution Mass:</span>
                  <span className="font-mono font-bold">
                    {(parseFloat(massSoluteStr) || 0) + (parseFloat(massSolventStr) || 0)} g
                  </span>
                </div>
              </>
            )}

            {/* Mode 2: Volume % (v/v) */}
            {activeUnit === "volume-percent" && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Volume of Solute (V_solute)</span>
                    <span className="text-slate-400 font-normal">mL</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    placeholder="e.g. 10"
                    value={volSoluteStr}
                    onChange={(e) => {
                      setVolSoluteStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Measured Total Volume of Solution (V_solution)</span>
                    <span className="text-slate-400 font-normal">mL</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="e.g. 100"
                    value={volSolutionStr}
                    onChange={(e) => {
                      setVolSolutionStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                  <p className="text-[10px] text-slate-500 italic mt-0.5">
                    * Measured final volume. Liquid volumes in chemistry are not always strictly additive.
                  </p>
                </div>
              </>
            )}

            {/* Mode 3: Mass by Volume % (w/v) */}
            {activeUnit === "mass-by-volume" && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Mass of Solute in grams</span>
                    <span className="text-slate-400 font-normal">g</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="e.g. 5"
                    value={mvSoluteStr}
                    onChange={(e) => {
                      setMvSoluteStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Final Solution Volume</span>
                    <span className="text-slate-400 font-normal">mL</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="e.g. 100"
                    value={mvSolutionStr}
                    onChange={(e) => {
                      setMvSolutionStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>
              </>
            )}

            {/* Mode 4: PPM */}
            {activeUnit === "ppm" && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 block">
                    Measurement Basis:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPpmBasis("mass");
                        handleInputChange();
                      }}
                      className={`py-1.5 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                        ppmBasis === "mass"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      Mass Basis (g/g)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPpmBasis("volume");
                        handleInputChange();
                      }}
                      className={`py-1.5 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                        ppmBasis === "volume"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      Volume Basis (mL/mL)
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Component Quantity</span>
                    <span className="text-slate-400 font-normal">{ppmBasis === "mass" ? "grams" : "mL"}</span>
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    placeholder="e.g. 0.006"
                    value={ppmCompStr}
                    onChange={(e) => {
                      setPpmCompStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Total Quantity of Mixture</span>
                    <span className="text-slate-400 font-normal">{ppmBasis === "mass" ? "grams" : "mL"}</span>
                  </label>
                  <input
                    type="number"
                    step="1"
                    placeholder="e.g. 1030"
                    value={ppmTotalStr}
                    onChange={(e) => {
                      setPpmTotalStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>
              </>
            )}

            {/* Mode 5: Mole Fraction */}
            {activeUnit === "mole-fraction" && (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-800">
                      Components Moles (n_i)
                    </span>
                    {moleComponents.length < 4 && (
                      <button
                        type="button"
                        onClick={handleAddComponent}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C0222E] hover:underline"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Component</span>
                      </button>
                    )}
                  </div>

                  {moleComponents.map((comp, idx) => (
                    <div key={comp.id} className="flex items-center gap-2">
                      <div className="flex-1 space-y-0.5">
                        <label className="text-[11px] text-slate-500 font-medium">
                          {comp.name} Moles (mol)
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          placeholder="e.g. 2.0"
                          value={comp.molesStr}
                          onChange={(e) => {
                            const val = e.target.value;
                            setMoleComponents(
                              moleComponents.map((c, i) =>
                                i === idx ? { ...c, molesStr: val } : c
                              )
                            );
                            handleInputChange();
                          }}
                          className="w-full text-xs font-mono px-3 py-1.5 bg-white border border-slate-300 rounded-lg focus:border-[#C0222E] focus:outline-none"
                        />
                      </div>
                      {moleComponents.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveComponent(idx)}
                          className="mt-4 p-1.5 text-slate-400 hover:text-red-600 rounded"
                          title="Remove Component"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-emerald-950 flex items-center justify-between">
                  <span className="font-medium">Total Moles (\sum n):</span>
                  <span className="font-mono font-bold">
                    {moleComponents
                      .reduce((sum, c) => sum + (parseFloat(c.molesStr) || 0), 0)
                      .toFixed(2)}{" "}
                    mol
                  </span>
                </div>
              </>
            )}

            {/* Mode 6: Molarity (M) */}
            {activeUnit === "molarity" && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Moles of Solute (n)</span>
                    <span className="text-slate-400 font-normal">mol</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.05"
                    placeholder="e.g. 0.25"
                    value={molarityMolesStr}
                    onChange={(e) => {
                      setMolarityMolesStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 block">
                    Volume of Solution:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="0.01"
                      step="0.1"
                      placeholder="e.g. 1.0"
                      value={molarityVolStr}
                      onChange={(e) => {
                        setMolarityVolStr(e.target.value);
                        handleInputChange();
                      }}
                      className="flex-1 text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                    />
                    <select
                      value={molarityVolUnit}
                      onChange={(e) => {
                        setMolarityVolUnit(e.target.value as "L" | "mL");
                        handleInputChange();
                      }}
                      className="w-20 text-xs font-semibold px-2 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none"
                    >
                      <option value="L">L</option>
                      <option value="mL">mL</option>
                    </select>
                  </div>
                  {molarityVolUnit === "mL" && (
                    <span className="text-[10px] text-slate-500 font-mono block">
                      = {((parseFloat(molarityVolStr) || 0) / 1000).toFixed(3)} L
                    </span>
                  )}
                </div>
              </>
            )}

            {/* Mode 7: Molality (m) */}
            {activeUnit === "molality" && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 flex justify-between">
                    <span>Moles of Solute (n)</span>
                    <span className="text-slate-400 font-normal">mol</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.05"
                    placeholder="e.g. 1.0"
                    value={molalityMolesStr}
                    onChange={(e) => {
                      setMolalityMolesStr(e.target.value);
                      handleInputChange();
                    }}
                    className="w-full text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-800 block">
                    Mass of Pure Solvent:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="0.01"
                      step="0.1"
                      placeholder="e.g. 1.0"
                      value={molalitySolventStr}
                      onChange={(e) => {
                        setMolalitySolventStr(e.target.value);
                        handleInputChange();
                      }}
                      className="flex-1 text-xs font-mono px-3 py-2 bg-white border border-slate-300 rounded-xl focus:border-[#C0222E] focus:outline-none transition-colors"
                    />
                    <select
                      value={molalitySolventUnit}
                      onChange={(e) => {
                        setMolalitySolventUnit(e.target.value as "kg" | "g");
                        handleInputChange();
                      }}
                      className="w-20 text-xs font-semibold px-2 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none"
                    >
                      <option value="kg">kg</option>
                      <option value="g">g</option>
                    </select>
                  </div>
                  {molalitySolventUnit === "g" && (
                    <span className="text-[10px] text-slate-500 font-mono block">
                      = {((parseFloat(molalitySolventStr) || 0) / 1000).toFixed(3)} kg
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Validation Error Message Box */}
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}
          </div>

          {/* Action Buttons: Equals Button & Clear */}
          <div className="pt-1.5 space-y-2">
            <button
              type="button"
              onClick={handleCalculate}
              className="w-full h-11 py-2 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#C0222E] hover:bg-[#a61a24] active:scale-98 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Equal className="w-4 h-4 stroke-[2.5]" />
              <span>Calculate Concentration</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="w-full h-9 py-1.5 px-3 rounded-lg font-semibold text-xs text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              <span>Clear Values</span>
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* CENTRE PANEL: Interactive 3D Beaker (48%) */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center justify-center bg-slate-50/40 border border-slate-200/80 rounded-2xl p-2.5 sm:p-3 self-stretch">
          <ConcentrationBeaker3D
            liquidLevel={calculatedOutput?.liquidLevel ?? 0.6}
            concentrationRatio={calculatedOutput?.concentrationRatio ?? 0.5}
            soluteColor={selectedSolute.color}
            soluteName={selectedSolute.name}
            showValues={showValues}
            valueLabel={calculatedOutput?.valueLabel}
            isBinary={calculatedOutput?.isBinary ?? false}
            moleFractionA={calculatedOutput?.moleFractionA ?? 0.4}
            isCalculated={isCalculated}
            emptyMessage="Enter values and press = to visualise your solution."
            isIllustrative={calculatedOutput?.isIllustrative ?? false}
            illustrativeNote={calculatedOutput?.illustrativeNote}
            isOutdated={isOutdated}
          />
        </div>

        {/* ============================================================== */}
        {/* RIGHT PANEL: Concentration Meter (16%) */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center justify-center bg-slate-50/50 border border-slate-200/80 rounded-2xl p-2.5 sm:p-3 self-stretch">
          <ConcentrationMeter
            value={calculatedOutput?.concentration ?? 0}
            formattedValue={calculatedOutput?.formattedValue ?? "—"}
            unitLabel={
              calculatedOutput?.unitLabel ??
              (activeUnit === "mass-percent"
                ? "% (w/w)"
                : activeUnit === "volume-percent"
                ? "% (v/v)"
                : activeUnit === "mass-by-volume"
                ? "% (w/v)"
                : activeUnit === "ppm"
                ? "ppm"
                : activeUnit === "mole-fraction"
                ? "x"
                : activeUnit === "molarity"
                ? "M"
                : "m")
            }
            maxScale={calculatedOutput?.maxScale ?? 100}
            minScale={0}
            soluteColor={selectedSolute.color}
            showValues={showValues}
            isCalculated={isCalculated}
            isOutdated={isOutdated}
          />
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. STEP-BY-STEP CALCULATION DISPLAY */}
      {/* ============================================================== */}
      <div className="pt-3.5 border-t border-[#E5E5E5]">
        {isCalculated && calculatedOutput ? (
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E5E5E5]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Step-by-Step Calculation Results
                </span>
              </div>
              {isOutdated ? (
                <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 animate-pulse">
                  Values modified (Press = to recalculate)
                </span>
              ) : (
                <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Calculated from entered values
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
              {/* Step 1: Given Values */}
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
                  Step 1 – Given Values:
                </span>
                <ul className="space-y-1 font-mono text-slate-700">
                  {calculatedOutput.givenSteps.map((g, idx) => (
                    <li key={idx} className="flex justify-between">
                      <span className="text-slate-500">{g.label}:</span>
                      <span className="font-bold text-slate-900">{g.value}</span>
                    </li>
                  ))}
                  <li className="flex justify-between border-t border-slate-100 pt-1">
                    <span className="text-slate-500">Selected Solute:</span>
                    <span className="font-semibold text-slate-800">{selectedSolute.name}</span>
                  </li>
                </ul>
              </div>

              {/* Step 2: Intermediate Working */}
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
                  Step 2 – Intermediate Working:
                </span>
                {calculatedOutput.intermediateStep ? (
                  <div className="space-y-1.5 text-slate-700">
                    <p className="font-medium text-slate-600">
                      {calculatedOutput.intermediateStep.label}:
                    </p>
                    <div className="font-mono bg-slate-50 p-2 rounded-lg text-slate-900">
                      <MathFormula expression={calculatedOutput.intermediateStep.result} display={true} />
                    </div>
                  </div>
                ) : (
                  <p className="text-slate-600 italic">
                    Units are already standard. Ready for direct formula substitution.
                  </p>
                )}
              </div>
            </div>

            {/* Step 3: Formula & Numerical Substitution */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
              <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
                Step 3 – Apply Formula & Direct Numerical Substitution:
              </span>
              <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-center font-mono">
                <MathFormula expression={calculatedOutput.substitutionLatex} display={true} />
              </div>
            </div>

            {/* Step 4: Final Answer & Interpretation */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-950 uppercase tracking-wide text-xs">
                  Step 4 – Final Answer:
                </span>
                <span className="font-mono text-base font-extrabold text-emerald-900">
                  {calculatedOutput.formattedValue}
                </span>
              </div>
              <div className="font-mono text-center py-1">
                <MathFormula expression={`\\text{Concentration} = ${calculatedOutput.finalAnswerLatex}`} display={true} />
              </div>
              <p className="text-emerald-900 font-medium pt-1 border-t border-emerald-200/60">
                <strong>Conceptual Interpretation:</strong> {calculatedOutput.interpretation}
              </p>
            </div>
          </div>
        ) : (
          /* Placeholder Guide before calculation */
          <div className="p-4 sm:p-5 bg-slate-50 border border-dashed border-slate-300 rounded-2xl text-center space-y-1">
            <p className="text-xs font-semibold text-slate-700">
              No calculation has been submitted yet.
            </p>
            <p className="text-[11px] text-slate-500 max-w-md mx-auto">
              Enter numerical values in the left workspace and press the <strong className="text-slate-900 font-mono px-1 py-0.5 bg-slate-200 rounded text-xs">=</strong> button to calculate concentration, reveal detailed working, and visualise your 3D solution.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
