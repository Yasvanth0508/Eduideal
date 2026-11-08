"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MathFormula } from "@/components/ui/math-formula";
import {
  SectionTitle,
  SubsectionTitle,
  BodyParagraph,
  ReadingColumn,
  CaptionText,
} from "@/components/ui/typography";
import { UniversalConcentrationSimulator } from "./universal-concentration-simulator";
import { FormulaSelectionChallenge } from "./formula-selection-challenge";
import { NumericalPractice } from "./numerical-practice";
import { QuickAssessment } from "./quick-assessment";
import { FormulaRevisionSheet } from "./formula-revision-sheet";
import { ConcentrationUnitKey } from "./types";
import {
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  FlaskConical,
  Thermometer,
  Layers,
  Scale,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export function ConcentrationOfSolutionsLesson() {
  const [simulatorUnit, setSimulatorUnit] = useState<ConcentrationUnitKey>("molarity");

  const handleExploreInSimulator = (unit: ConcentrationUnitKey) => {
    setSimulatorUnit(unit);
    const element = document.getElementById("concentration-simulator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-12 pb-16">
      {/* ============================================================== */}
      {/* SECTION 01: Introduction to Concentration */}
      {/* ============================================================== */}
      <section className="space-y-6">
        <ReadingColumn className="space-y-4">
          <SectionTitle>1. Expressing Concentration of Solutions</SectionTitle>

          <div className="p-4 bg-slate-50 border-l-4 border-[#C0222E] rounded-r-xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E] block mb-1">
              NCERT Core Principle
            </span>
            <p className="text-sm italic font-serif text-slate-800 leading-relaxed">
              “Composition of a solution can be described by expressing its concentration. The latter can be expressed either qualitatively or quantitatively. For example, qualitatively we can say that the solution is dilute (i.e., relatively very small quantity of solute) or it is concentrated (i.e., relatively very large quantity of solute).”
            </p>
            <span className="text-[11px] text-slate-500 block mt-2">
              NCERT Class 12 Chemistry, Chapter 1, Section 1.2
            </span>
          </div>

          <BodyParagraph>
            In everyday speech, qualitative terms like <strong>dilute</strong> and <strong>concentrated</strong> are common. However, in laboratory synthesis, medicine, and environmental monitoring, qualitative descriptions introduce dangerous ambiguity. A medication or water pollutant requires an exact quantitative ratio of solute to solvent or solution to ensure safety and precision.
          </BodyParagraph>

          <BodyParagraph>
            Chemists classify quantitative concentration units into two fundamental thermodynamic categories:
          </BodyParagraph>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 bg-white border border-[#E5E5E5] rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-[#C0222E]">
                <Scale className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Mass-Based Units</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Includes <strong>Mass %</strong>, <strong>ppm</strong>, <strong>Mole Fraction</strong>, and <strong>Molality</strong>. Since mass is invariant under temperature fluctuations, these values remain strictly <strong>constant across temperature changes</strong>.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#E5E5E5] rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-blue-600">
                <Thermometer className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Volume-Based Units</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Includes <strong>Volume %</strong>, <strong>Mass by Volume %</strong>, and <strong>Molarity</strong>. Because liquids undergo thermal expansion and contraction, these concentration values are <strong>functions of temperature</strong>.
              </p>
            </div>
          </div>
        </ReadingColumn>
      </section>

      {/* ============================================================== */}
      {/* THE UNIVERSAL 3D CONCENTRATION SIMULATOR */}
      {/* ============================================================== */}
      <section className="pt-2">
        <UniversalConcentrationSimulator
          selectedUnit={simulatorUnit}
          onUnitChange={setSimulatorUnit}
        />
      </section>

      {/* ============================================================== */}
      {/* SECTION 02: Percentage Concentration */}
      {/* ============================================================== */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5]">
        <ReadingColumn className="space-y-4">
          <SectionTitle>2. Percentage Concentrations</SectionTitle>
          <BodyParagraph>
            Concentration expressed as a percentage represents the parts of solute per 100 parts of solution. NCERT defines three distinct percentage expressions depending on the physical states of solute and solvent.
          </BodyParagraph>

          {/* 2.1 Mass Percentage */}
          <div className="bg-white border border-[#E5E5E5] p-5 rounded-2xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <SubsectionTitle className="text-sm font-bold text-slate-900">
                (i) Mass Percentage (w/w)
              </SubsectionTitle>
              <button
                onClick={() => handleExploreInSimulator("mass-percent")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:text-[#991B24] transition-colors"
              >
                <span>Explore in 3D Simulator</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            <BodyParagraph>
              The <strong>mass percentage</strong> of a component in a solution is defined as the mass of that component divided by the total mass of the solution, multiplied by 100:
            </BodyParagraph>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-sm">
              <MathFormula
                expression="\text{Mass } \% \text{ of a component} = \frac{\text{Mass of the component in the solution}}{\text{Total mass of the solution}} \times 100 \quad \text{--- (1.1)}"
                display={true}
              />
            </div>

            <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-4 rounded-xl space-y-2 text-xs text-slate-700">
              <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
                NCERT Textbook Example & Application:
              </span>
              <p>
                A <strong>10% glucose solution in water by mass</strong> means that <strong>10 g of glucose</strong> is dissolved in <strong>90 g of water</strong>, resulting in exactly <strong>100 g of solution</strong>:
              </p>
              <div className="font-mono text-slate-800 text-center py-1">
                <MathFormula expression="\text{Mass } \% = \frac{10\text{ g}}{10\text{ g} + 90\text{ g}} \times 100 = 10\%" display={true} />
              </div>
              <p className="text-slate-600">
                <strong>Industrial Application:</strong> Commercial bleaching solution contains <strong>3.62 mass percentage</strong> of sodium hypochlorite in water.
              </p>
            </div>
          </div>

          {/* 2.2 Volume Percentage */}
          <div className="bg-white border border-[#E5E5E5] p-5 rounded-2xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <SubsectionTitle className="text-sm font-bold text-slate-900">
                (ii) Volume Percentage (v/v)
              </SubsectionTitle>
              <button
                onClick={() => handleExploreInSimulator("volume-percent")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:text-[#991B24] transition-colors"
              >
                <span>Explore in 3D Simulator</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            <BodyParagraph>
              The <strong>volume percentage</strong> is defined as the volume of the component divided by the total volume of the solution, multiplied by 100. It is universally used for liquid-liquid solutions:
            </BodyParagraph>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-sm">
              <MathFormula
                expression="\text{Volume } \% \text{ of a component} = \frac{\text{Volume of the component}}{\text{Total volume of solution}} \times 100 \quad \text{--- (1.2)}"
                display={true}
              />
            </div>

            <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-4 rounded-xl space-y-2 text-xs text-slate-700">
              <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
                NCERT Applications:
              </span>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  A <strong>10% ethanol solution in water</strong> means that 10 mL of ethanol is dissolved in water such that the total volume of the solution is 100 mL.
                </li>
                <li>
                  <strong>Automobile Antifreeze:</strong> A <strong>35% (v/v) solution of ethylene glycol</strong> is used in car engine cooling systems. At this exact concentration, it depresses the freezing point of water to <strong>255.4 K (-17.6°C)</strong>.
                </li>
              </ul>
            </div>
          </div>

          {/* 2.3 Mass by Volume Percentage */}
          <div className="bg-white border border-[#E5E5E5] p-5 rounded-2xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <SubsectionTitle className="text-sm font-bold text-slate-900">
                (iii) Mass by Volume Percentage (w/v)
              </SubsectionTitle>
              <button
                onClick={() => handleExploreInSimulator("mass-by-volume")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:text-[#991B24] transition-colors"
              >
                <span>Explore in 3D Simulator</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            <BodyParagraph>
              Another unit commonly used in <strong>medicine and pharmacy</strong> is mass by volume percentage. It represents the <strong>mass of solute in grams dissolved in 100 mL of solution</strong>:
            </BodyParagraph>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-sm">
              <MathFormula
                expression="\text{Mass by volume } \% (w/v) = \frac{\text{Mass of solute in grams}}{\text{Volume of solution in mL}} \times 100"
                display={true}
              />
            </div>

            <p className="text-xs text-slate-600">
              For example, standard medical saline for intravenous infusion is <strong>0.9% (w/v) NaCl</strong>, meaning 0.9 g of pharmaceutical-grade sodium chloride is dissolved in sterile water to make 100 mL of solution matching human blood osmolarity.
            </p>
          </div>
        </ReadingColumn>
      </section>

      {/* ============================================================== */}
      {/* SECTION 03: Parts Per Million (ppm) */}
      {/* ============================================================== */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5]">
        <ReadingColumn className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <SectionTitle>3. Parts Per Million (ppm)</SectionTitle>
            <button
              onClick={() => handleExploreInSimulator("ppm")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:text-[#991B24] transition-colors"
            >
              <span>Explore PPM in Simulator</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <BodyParagraph>
            When a solute is present in <strong>trace quantities</strong>, expressing concentration in percentages leads to inconvenient decimals like 0.00058%. In such circumstances, it is convenient to express concentration in <strong>parts per million (ppm)</strong>:
          </BodyParagraph>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-sm">
            <MathFormula
              expression="\text{Parts per million (ppm)} = \frac{\text{Number of parts of the component}}{\text{Total number of parts of all components}} \times 10^6 \quad \text{--- (1.3)}"
              display={true}
            />
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-4 rounded-xl space-y-2 text-xs text-slate-700">
            <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
              NCERT Textbook Seawater Example:
            </span>
            <p>
              A litre of seawater weighs <strong>1030 g</strong> and contains about <strong>6 × 10⁻³ g</strong> of dissolved oxygen (O₂). The mass-based ppm concentration is:
            </p>
            <div className="font-mono text-slate-800 text-center py-1">
              <MathFormula expression="\text{ppm} = \frac{6 \times 10^{-3}\text{ g}}{1030\text{ g}} \times 10^6 \approx 5.83\text{ ppm}" display={true} />
            </div>
            <p className="text-slate-600">
              Such a small concentration is expressed as <strong>5.8 g per 10⁶ g (5.8 ppm)</strong> of seawater. Concentrations of atmospheric pollutants or fluoride in drinking water are commonly reported in µg mL⁻¹ or ppm.
            </p>
          </div>
        </ReadingColumn>
      </section>

      {/* ============================================================== */}
      {/* SECTION 04: Mole Fraction (x) */}
      {/* ============================================================== */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5]">
        <ReadingColumn className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <SectionTitle>4. Mole Fraction (x)</SectionTitle>
            <button
              onClick={() => handleExploreInSimulator("mole-fraction")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:text-[#991B24] transition-colors"
            >
              <span>Explore Mole Fraction in Simulator</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <BodyParagraph>
            The commonly used symbol for mole fraction is <strong>x</strong> (or $\chi$) with a subscript denoting the component. The mole fraction of a component is defined as the number of moles of that component divided by the total number of moles of all components in the solution:
          </BodyParagraph>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-sm">
            <MathFormula
              expression="x_i = \frac{n_i}{n_1 + n_2 + \dots + n_i} = \frac{n_i}{\sum n_j} \quad \text{--- (1.6)}"
              display={true}
            />
          </div>

          <BodyParagraph>
            For a binary mixture containing components A and B with mole numbers $n_A$ and $n_B$ respectively, the mole fraction of A is:
          </BodyParagraph>

          <div className="p-3 bg-white border border-slate-200 rounded-lg text-center font-mono text-xs">
            <MathFormula expression="x_A = \frac{n_A}{n_A + n_B}, \quad x_B = \frac{n_B}{n_A + n_B} \quad \text{--- (1.5)}" display={true} />
          </div>

          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1 text-xs text-emerald-950">
            <span className="font-bold block text-sm text-emerald-900">Fundamental Law of Unity:</span>
            <p>
              In any solution, the sum of all mole fractions is always equal to unity (1):
            </p>
            <div className="font-mono text-center py-1 text-sm font-bold text-emerald-900">
              <MathFormula expression="x_1 + x_2 + \dots + x_i = 1 \quad \text{--- (1.7)}" display={true} />
            </div>
            <p className="text-emerald-800">
              Mole fraction is a dimensionless quantity that is strictly independent of temperature. It plays a pivotal role in formulating Raoult’s Law (vapour pressure) and Henry’s Law (gas solubility).
            </p>
          </div>
        </ReadingColumn>
      </section>

      {/* ============================================================== */}
      {/* SECTION 05: Molarity (M) */}
      {/* ============================================================== */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5]">
        <ReadingColumn className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <SectionTitle>5. Molarity (M)</SectionTitle>
            <button
              onClick={() => handleExploreInSimulator("molarity")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:text-[#991B24] transition-colors"
            >
              <span>Explore Molarity in Simulator</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <BodyParagraph>
            <strong>Molarity (M)</strong> is defined as the number of moles of solute dissolved in <strong>one litre (or one cubic decimetre, dm³) of solution</strong>:
          </BodyParagraph>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-sm">
            <MathFormula
              expression="\text{Molarity } (M) = \frac{\text{Moles of solute (mol)}}{\text{Volume of solution in litre (L)}} \quad \text{--- (1.8)}"
              display={true}
            />
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-4 rounded-xl space-y-2 text-xs text-slate-700">
            <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
              NCERT Textbook Example:
            </span>
            <p>
              A <strong>0.25 mol L⁻¹ (or 0.25 M) solution of NaOH</strong> means that <strong>0.25 mol of NaOH</strong> (0.25 × 40.0 g = 10.0 g) has been dissolved in enough solvent to make exactly one litre of solution.
            </p>
            <p className="text-slate-500 italic">
              Note: Because volume is temperature-dependent, molarity decreases as temperature rises due to thermal expansion of the solvent.
            </p>
          </div>
        </ReadingColumn>
      </section>

      {/* ============================================================== */}
      {/* SECTION 06: Molality (m) */}
      {/* ============================================================== */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5]">
        <ReadingColumn className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <SectionTitle>6. Molality (m)</SectionTitle>
            <button
              onClick={() => handleExploreInSimulator("molality")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C0222E] hover:text-[#991B24] transition-colors"
            >
              <span>Explore Molality in Simulator</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <BodyParagraph>
            <strong>Molality (m)</strong> is defined as the number of moles of solute per <strong>kilogram (kg) of the solvent</strong>:
          </BodyParagraph>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-sm">
            <MathFormula
              expression="\text{Molality } (m) = \frac{\text{Moles of solute (mol)}}{\text{Mass of solvent in kg}} \quad \text{--- (1.9)}"
              display={true}
            />
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-4 rounded-xl space-y-2 text-xs text-slate-700">
            <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
              NCERT Textbook Example:
            </span>
            <p>
              A <strong>1.00 mol kg⁻¹ (or 1.00 m) solution of KCl</strong> means that 1 mol (74.5 g) of KCl is dissolved in <strong>1 kg of pure water solvent</strong>.
            </p>
            <p className="text-slate-600 font-medium">
              Because both moles and solvent mass are independent of temperature, molality is invariant when temperature changes.
            </p>
          </div>
        </ReadingColumn>
      </section>

      {/* ============================================================== */}
      {/* SECTION 07: Temperature Dependence Comparison */}
      {/* ============================================================== */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5]">
        <ReadingColumn className="space-y-4">
          <SectionTitle>7. Temperature Dependence: Molarity vs Molality</SectionTitle>

          <div className="p-4 bg-red-50/60 border border-red-200 rounded-xl space-y-2 text-xs text-red-950">
            <span className="font-bold text-sm text-[#C0222E] block">NCERT Crucial Distinction:</span>
            <p className="leading-relaxed">
              <strong>Mass percentage, ppm, mole fraction, and molality</strong> are strictly <strong>independent of temperature</strong> because they depend solely on mass, which is conserved.
            </p>
            <p className="leading-relaxed">
              In contrast, <strong>molarity, volume percentage, and mass by volume percentage</strong> are <strong>functions of temperature</strong> because liquid volume expands with increasing temperature and contracts when cooled.
            </p>
          </div>

          <BodyParagraph>
            This fundamental thermodynamic distinction explains why physical chemists universally prefer <strong>molality and mole fraction</strong> when studying colligative properties (elevation in boiling point, depression in freezing point) across wide temperature spans.
          </BodyParagraph>

          {/* NCERT Comprehensive Comparison Table */}
          <div className="border border-[#E5E5E5] rounded-2xl overflow-hidden shadow-2xs mt-4">
            <div className="bg-slate-50 px-4 py-3 border-b border-[#E5E5E5] flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                NCERT Comprehensive Concentration Comparison
              </span>
              <span className="text-[11px] text-slate-500 font-mono">Table 1.2 Summary</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAFAFA] border-b border-[#E5E5E5] text-slate-600 font-semibold">
                    <th className="p-3">Concentration Unit</th>
                    <th className="p-3">Symbol</th>
                    <th className="p-3">Mathematical Definition</th>
                    <th className="p-3">SI / Common Unit</th>
                    <th className="p-3">Temp. Dependent?</th>
                    <th className="p-3">Typical Application</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5] text-slate-700">
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900">Mass Percentage</td>
                    <td className="p-3 font-mono">% (w/w)</td>
                    <td className="p-3 font-mono">(m_solute / m_solution) × 100</td>
                    <td className="p-3">% (dimensionless)</td>
                    <td className="p-3 text-emerald-600 font-semibold">No (Independent)</td>
                    <td className="p-3 text-slate-600">Industrial chemical preparations (bleach)</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900">Volume Percentage</td>
                    <td className="p-3 font-mono">% (v/v)</td>
                    <td className="p-3 font-mono">(V_solute / V_solution) × 100</td>
                    <td className="p-3">% (dimensionless)</td>
                    <td className="p-3 text-amber-600 font-semibold">Yes (Dependent)</td>
                    <td className="p-3 text-slate-600">Liquid-liquid mixtures (antifreeze)</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900">Mass by Volume</td>
                    <td className="p-3 font-mono">% (w/v)</td>
                    <td className="p-3 font-mono">(m_solute(g) / V_solution(mL)) × 100</td>
                    <td className="p-3">g / 100 mL</td>
                    <td className="p-3 text-amber-600 font-semibold">Yes (Dependent)</td>
                    <td className="p-3 text-slate-600">Pharmacy & intravenous saline (0.9%)</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900">Parts Per Million</td>
                    <td className="p-3 font-mono">ppm</td>
                    <td className="p-3 font-mono">(parts_solute / parts_total) × 10⁶</td>
                    <td className="p-3">ppm (µg mL⁻¹ / µg g⁻¹)</td>
                    <td className="p-3 text-emerald-600 font-semibold">No (Independent)</td>
                    <td className="p-3 text-slate-600">Trace pollutants, seawater O₂</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900">Mole Fraction</td>
                    <td className="p-3 font-mono">x (χ)</td>
                    <td className="p-3 font-mono">n_i / ∑ n_j</td>
                    <td className="p-3">Dimensionless (∑ x = 1)</td>
                    <td className="p-3 text-emerald-600 font-semibold">No (Independent)</td>
                    <td className="p-3 text-slate-600">Raoult’s Law & Henry’s Law gas solutions</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900">Molarity</td>
                    <td className="p-3 font-mono">M</td>
                    <td className="p-3 font-mono">n_solute / V_solution (L)</td>
                    <td className="p-3">mol L⁻¹ (or mol dm⁻³)</td>
                    <td className="p-3 text-rose-600 font-bold">Yes (Decreases with Temp)</td>
                    <td className="p-3 text-slate-600">Standard volumetric laboratory titrations</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-900">Molality</td>
                    <td className="p-3 font-mono">m</td>
                    <td className="p-3 font-mono">n_solute / m_solvent (kg)</td>
                    <td className="p-3">mol kg⁻¹</td>
                    <td className="p-3 text-emerald-600 font-semibold">No (Independent)</td>
                    <td className="p-3 text-slate-600">Colligative properties & thermodynamics</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ReadingColumn>
      </section>

      {/* ============================================================== */}
      {/* SECTION 08: Practice & Assessment */}
      {/* ============================================================== */}
      <section className="space-y-12 pt-8 border-t border-[#E5E5E5]">
        {/* 8.1 Formula Selection Challenge */}
        <div className="space-y-4">
          <ReadingColumn className="space-y-2">
            <SectionTitle>8.1 Formula Selection Challenge</SectionTitle>
            <BodyParagraph>
              In CBSE Board examinations, you are given experimental parameters and must deduce which concentration formula applies. Test your intuition below.
            </BodyParagraph>
          </ReadingColumn>
          <FormulaSelectionChallenge />
        </div>

        {/* 8.2 CBSE Numerical Practice */}
        <div className="space-y-4 pt-4 border-t border-[#E5E5E5]">
          <ReadingColumn className="space-y-2">
            <SectionTitle>8.2 CBSE Board Numerical Practice</SectionTitle>
            <BodyParagraph>
              Solve step-by-step numerical questions covering all seven concentration units. Enter your answers to verify accuracy and reveal full KaTeX worked solutions.
            </BodyParagraph>
          </ReadingColumn>
          <NumericalPractice />
        </div>

        {/* 8.3 Quick Assessment Quiz */}
        <div className="space-y-4 pt-4 border-t border-[#E5E5E5]">
          <ReadingColumn className="space-y-2">
            <SectionTitle>8.3 Quick Assessment</SectionTitle>
            <BodyParagraph>
              10 multiple-choice questions testing qualitative definitions, percentage formulas, mole fraction unity, and temperature dependence.
            </BodyParagraph>
          </ReadingColumn>
          <QuickAssessment />
        </div>

        {/* 8.4 Comprehensive Revision Sheet */}
        <div className="space-y-4 pt-4 border-t border-[#E5E5E5]">
          <ReadingColumn className="space-y-2">
            <SectionTitle>8.4 Comprehensive Formula Revision Sheet</SectionTitle>
            <BodyParagraph>
              A clean summary card of all seven NCERT concentration formulas, units, and temperature rules for quick exam revision.
            </BodyParagraph>
          </ReadingColumn>
          <FormulaRevisionSheet />
        </div>
      </section>

      {/* ============================================================== */}
      {/* Navigation Footer */}
      {/* ============================================================== */}
      <div className="pt-10 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/chemistry/solutions/types-of-solutions"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold text-black bg-[#FAFAFA] hover:bg-slate-100 border border-[#E5E5E5] transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Previous Topic: Types of Solutions</span>
        </Link>

        <Link
          href="/chemistry/solutions/colligative-properties"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-[#C0222E] hover:bg-[#a61a24] transition-all shadow-2xs"
        >
          <span>Next Topic: Colligative Properties</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
