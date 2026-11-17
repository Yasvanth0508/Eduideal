"use client";

import React, { useState } from "react";
import { MathFormula } from "@/components/ui/math-formula";
import { DualLayerConcept } from "@/components/ui/dual-layer-concept";
import { TeachingCallout } from "@/components/ui/teaching-callout";
import { RaoultsLawCalculator } from "./components/raoults-law-calculator";
import { RaoultsLawGraph } from "./components/raoults-law-graph";
import { SolidInLiquidVisualizer } from "./components/solid-in-liquid-visualizer";
import { BookOpen, Sparkles, HelpCircle } from "lucide-react";
import { TopicQuizLayout } from "@/components/quiz";
import { VAPOUR_PRESSURE_QUIZ_QUESTIONS } from "./data/vapour-pressure-quiz-data";

export function VapourPressureLesson() {
  // Shared state between the Calculator and Graph (single source of truth)
  const [p1Pure, setP1Pure] = useState<number>(100); // Demonstration default: 100 kPa
  const [p2Pure, setP2Pure] = useState<number>(150); // Demonstration default: 150 kPa
  const [x1, setX1] = useState<number>(0.4); // Mole fraction Component 1
  const [x2, setX2] = useState<number>(0.6); // Mole fraction Component 2 (x1 + x2 = 1)
  const [unit, setUnit] = useState<string>("kPa"); // Default unit: kPa

  return (
    <div className="w-full px-4 sm:px-8 py-2 space-y-10 sm:space-y-12 text-black">
      {/* ========================================================
          TOPIC TITLE & DUAL-LAYER SYSTEM NOTICE BANNER
          ======================================================== */}
      <div className="border-b border-[#E5E5E5] pb-6 space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C0222E]" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E]">
            Topic 5 • NCERT Class 12 Chemistry • Solutions
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
          Vapour Pressure of Liquid Solutions
        </h1>
        <p className="text-sm text-black max-w-3xl leading-relaxed">
          Master the thermodynamics of binary volatile liquid solutions, dynamic vapour-liquid equilibrium, Raoult&apos;s Law, Dalton&apos;s law of partial pressures, and vapour-phase composition.
        </p>

        {/* System Architecture Indicator */}
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-black flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C0222E]" />
              Dual-Layer Pedagogical Architecture:
            </span>
            <span className="text-black">
              Preserving original NCERT textbook sentences paired with intuitive beginner explanations.
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-bold text-[10px]">
              📖 Original NCERT
            </span>
            <span className="text-slate-300">+</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold text-[10px]">
              💡 Understand It Simply
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================
          SECTION 1: INTRODUCTION TO LIQUID SOLUTIONS (NCERT 1.4)
          ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#C0222E] font-bold text-xs">
            01
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black">
              Section 1: Introduction to Liquid Solutions
            </h2>
            <p className="text-xs text-black">
              NCERT Section 1.4 • Classification and properties of binary liquid systems
            </p>
          </div>
        </div>

        <DualLayerConcept
          title="1.4 Vapour Pressure of Liquid Solutions"
          ncertReference="NCERT Class 12 • Section 1.4 • Page 9"
          originalContent={
            <>
              <p>
                &quot;Liquid solutions are formed when solvent is a liquid. The solute can be a gas, a liquid or a solid. Solutions of gases in liquids have already been discussed in Section 1.3.2. In this Section, we shall discuss the solutions of liquids and solids in a liquid.&quot;
              </p>
              <p>
                &quot;Such solutions may contain one or more volatile components. Generally, the liquid solvent is volatile. The solute may or may not be volatile. We shall discuss the properties of only binary solutions, that is, the solutions containing two components, namely, the solutions of (i) liquids in liquids and (ii) solids in liquids.&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>
                Let&apos;s break down what this opening paragraph means for a student learning this for the first time:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-black">
                <li>
                  <strong>Solvent is always a liquid:</strong> Whenever we talk about &quot;liquid solutions&quot;, the bulk liquid doing the dissolving is always liquid water, alcohol, benzene, etc.
                </li>
                <li>
                  <strong>What is a solute?</strong> The substance dissolved inside can be anything: a gas (like oxygen in water), a liquid (like ethanol in water), or a solid (like table sugar dissolved in tea).
                </li>
                <li>
                  <strong>What does &quot;Volatile&quot; mean?</strong> A volatile liquid is one whose molecules easily escape into the air as vapour at room temperature (think of petrol, acetone/nail polish remover, or perfume).
                </li>
                <li>
                  <strong>Focus on Binary Solutions:</strong> To keep calculations clean and clear, NCERT focuses exclusively on <em>binary solutions</em>—which means mixtures of exactly <strong>two components</strong> (Component 1 and Component 2).
                </li>
              </ul>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <strong className="text-teal-800 block mb-1">1. Liquids in Liquids:</strong>
                  <span className="text-black">Both components are volatile liquids (e.g., Benzene + Toluene). Both can evaporate and create vapour pressure.</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <strong className="text-indigo-800 block mb-1">2. Solids in Liquids:</strong>
                  <span className="text-black">A non-volatile solid (like glucose or salt) dissolved in a liquid (water). The solid cannot evaporate!</span>
                </div>
              </div>
            </div>
          }
          terminology={[
            { term: "Volatile", meaning: "Readily evaporates and changes from liquid into vapour at normal temperatures." },
            { term: "Binary Solution", meaning: "A homogeneous mixture containing exactly two substances (one solvent + one solute)." },
            { term: "Solvent", meaning: "The component present in the largest quantity that determines the physical state of the solution." },
            { term: "Solute", meaning: "The substance present in smaller quantity that dissolves within the solvent." },
          ]}
          keyTakeaway="Liquid solutions always have a liquid solvent. We focus on binary mixtures of two components: either two volatile liquids or a non-volatile solid in a volatile liquid."
        />
      </section>

      {/* ========================================================
          SECTION 2: VAPOUR PRESSURE & DYNAMIC EQUILIBRIUM (NCERT 1.4.1)
          ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#C0222E] font-bold text-xs">
            02
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black">
              Section 2: Vapour Pressure of Liquid-Liquid Solutions
            </h2>
            <p className="text-xs text-black">
              NCERT Section 1.4.1 • Closed vessel dynamics, equilibrium, and fundamental variables
            </p>
          </div>
        </div>

        <DualLayerConcept
          title="1.4.1 Dynamic Equilibrium &amp; Fundamental Variables"
          ncertReference="NCERT Class 12 • Section 1.4.1 • Page 9"
          originalContent={
            <>
              <p>
                &quot;Let us consider a binary solution of two volatile liquids and denote the two components as 1 and 2. When taken in a closed vessel, both the components would evaporate and eventually an equilibrium would be established between vapour phase and the liquid phase.&quot;
              </p>
              <p>
                &quot;Let the total vapour pressure at this stage be <MathFormula expression="p_{\text{total}}" display={false} /> and <MathFormula expression="p_1" display={false} /> and <MathFormula expression="p_2" display={false} /> be the partial vapour pressures of the two components 1 and 2 respectively. These partial pressures are related to the mole fractions <MathFormula expression="x_1" display={false} /> and <MathFormula expression="x_2" display={false} /> of the two components 1 and 2 respectively.&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>
                Imagine pouring two liquids (Liquid 1 and Liquid 2) into a flask, sealing the cap tightly, and watching what happens:
              </p>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs text-black">
                <li>
                  <strong>Evaporation starts:</strong> Molecules at the surface of both liquids absorb thermal energy and break away into the empty space above as vapour.
                </li>
                <li>
                  <strong>Condensation begins:</strong> As more vapour gathers in the space, gas molecules bounce around, strike the liquid surface, and get trapped back as liquid.
                </li>
                <li>
                  <strong>Dynamic Equilibrium:</strong> Eventually, the rate of evaporation matches the rate of condensation. At this moment, the amount of vapour stops changing, and the pressure becomes constant.
                </li>
                <li>
                  <strong>Partial Pressures:</strong> Each volatile liquid contributes its own portion of the pressure. Liquid 1 creates partial pressure <MathFormula expression="p_1" display={false} />, and Liquid 2 creates partial pressure <MathFormula expression="p_2" display={false} />.
                </li>
              </ol>
              <p className="text-xs text-black">
                How much pressure each liquid produces depends directly on how many molecules of that liquid are present in the mixture—measured by its liquid mole fraction (<MathFormula expression="x_1" display={false} /> and <MathFormula expression="x_2" display={false} />).
              </p>
            </div>
          }
          terminology={[
            { term: "Dynamic Equilibrium", meaning: "A balanced state where evaporation and condensation occur simultaneously at the exact same speed." },
            { term: "Partial Vapour Pressure (p₁)", meaning: "The pressure exerted by molecules of only Component 1 in the vapour above the solution." },
            { term: "Total Vapour Pressure (p_total)", meaning: "The entire pressure exerted by all vapour molecules together inside the closed vessel." },
            { term: "Mole Fraction (x₁)", meaning: "The fraction of total molecules in the liquid belonging to Component 1 (x₁ = moles of 1 / total moles)." },
          ]}
          formulaBreakdown={{
            equation: "p(\\text{total}) = p_1 + p_2",
            equationNumber: "NCERT Eq 1.14",
            variables: [
              { symbol: "p(\\text{total})", name: "Total Vapour Pressure", description: "Combined pressure exerted by vapours of both liquids at equilibrium." },
              { symbol: "p_1", name: "Partial Pressure 1", description: "Vapour pressure contributed solely by Component 1." },
              { symbol: "p_2", name: "Partial Pressure 2", description: "Vapour pressure contributed solely by Component 2." },
            ],
            physicalMeaning: "At equilibrium in a closed vessel, the total pressure registered on a pressure gauge is the direct sum of the individual pressures of Component 1 and Component 2.",
            numericalExample: {
              title: "Summing partial vapour pressures",
              givens: "p₁ = 40.0 kPa, p₂ = 90.0 kPa",
              steps: [
                { label: "State total pressure formula", formula: "p(total) = p₁ + p₂", result: "40.0 + 90.0" },
                { label: "Add partial pressures", formula: "40.0 + 90.0", result: "130.0 kPa" },
              ],
              finalAnswer: "p(total) = 130.0 kPa",
            },
          }}
          keyTakeaway="In a sealed container, evaporation and condensation balance at equilibrium. The total vapour pressure equals the sum of the partial pressures: p(total) = p₁ + p₂."
        />
      </section>

      {/* ========================================================
          SECTION 3: RAOULT'S LAW & DALTON'S LAW (NCERT 1.4.1)
          ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#C0222E] font-bold text-xs">
            03
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black">
              Section 3: Raoult&apos;s Law &amp; Dalton&apos;s Law
            </h2>
            <p className="text-xs text-black">
              NCERT Equations 1.12 to 1.16 • Quantitative proportionality and total pressure derivation
            </p>
          </div>
        </div>

        {/* Dual-Layer for Raoult's Law Statement */}
        <DualLayerConcept
          title="Raoult's Law Statement &amp; Equations (1.12 &amp; 1.13)"
          ncertReference="NCERT Class 12 • Section 1.4.1 • Pages 9 &amp; 10"
          originalContent={
            <>
              <p>
                &quot;The French chemist, Francois Marte Raoult (1886) gave the quantitative relationship between them. The relationship is known as the <strong>Raoult&apos;s law</strong> which states that <strong>for a solution of volatile liquids, the partial vapour pressure of each component of the solution is directly proportional to its mole fraction present in solution.</strong>&quot;
              </p>
              <p>
                &quot;Thus, for component 1:
                <br />
                <MathFormula expression="p_1 \propto x_1" display={false} />
                <br />
                and
                <br />
                <MathFormula expression="p_1 = p_1^0 x_1 \quad (1.12)" display={false} />
                <br />
                where <MathFormula expression="p_1^0" display={false} /> is the vapour pressure of pure component 1 at the same temperature.&quot;
              </p>
              <p>
                &quot;Similarly, for component 2:
                <br />
                <MathFormula expression="p_2 = p_2^0 x_2 \quad (1.13)" display={false} />
                <br />
                where <MathFormula expression="p_2^0" display={false} /> represents the vapour pressure of the pure component 2.&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>Let&apos;s break down this fundamental law step by step:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-black">
                <li>
                  <strong>What Raoult discovered:</strong> If you double the concentration of Liquid 1 in the solution (doubling its mole fraction <MathFormula expression="x_1" display={false} />), you double the number of its molecules on the liquid surface. As a result, twice as many molecules escape into the vapour, doubling its partial pressure <MathFormula expression="p_1" display={false} />!
                </li>
                <li>
                  <strong>Proportionality constant is pure vapour pressure (<MathFormula expression="p_1^0" display={false} />):</strong> If the liquid is 100% pure (<MathFormula expression="x_1 = 1" display={false} />), then <MathFormula expression="p_1 = p_1^0 \times 1 = p_1^0" display={false} />. So <MathFormula expression="p_1^0" display={false} /> is simply the pressure the liquid exerts when it is completely alone.
                </li>
                <li>
                  <strong>Dilution rule:</strong> If you dilute Component 1 so that it only makes up 40% of the liquid (<MathFormula expression="x_1 = 0.40" display={false} />), it produces only 40% of its pure vapour pressure: <MathFormula expression="p_1 = 0.40 \times p_1^0" display={false} />.
                </li>
              </ul>
            </div>
          }
          terminology={[
            { term: "Proportional (∝)", meaning: "When one quantity increases, the other increases by the exact same proportion." },
            { term: "p₁⁰ (Pure Vapour Pressure)", meaning: "The vapour pressure exerted by 100% pure liquid 1 when alone at that temperature." },
            { term: "p₁ (Partial Pressure)", meaning: "The reduced vapour pressure liquid 1 exerts when mixed with other liquids." },
          ]}
          formulaBreakdown={{
            equation: "p_1 = p_1^0 \\times x_1 \\quad \\text{and} \\quad p_2 = p_2^0 \\times x_2",
            equationNumber: "NCERT Eq 1.12 & 1.13",
            variables: [
              { symbol: "p_1", name: "Partial Vapour Pressure 1", description: "Vapour pressure of Component 1 in the solution." },
              { symbol: "p_1^0", name: "Pure Vapour Pressure 1", description: "Vapour pressure of pure Component 1 alone." },
              { symbol: "x_1", name: "Mole Fraction 1", description: "Mole fraction of Component 1 in the liquid phase." },
            ],
            physicalMeaning: "The partial vapour pressure of each volatile liquid equals its pure vapour pressure scaled by its mole fraction in the liquid.",
            numericalExample: {
              title: "Calculating partial pressure of Component 1",
              givens: "p₁⁰ = 100 kPa, x₁ = 0.40",
              steps: [
                { label: "Formula", formula: "p₁ = p₁⁰ × x₁", result: "100 × 0.40" },
                { label: "Compute product", formula: "100 × 0.40", result: "40.0 kPa" },
              ],
              finalAnswer: "p₁ = 40.0 kPa",
            },
          }}
          keyTakeaway="More mole fraction = More partial vapour pressure. Partial pressure is simply the pure component vapour pressure multiplied by its liquid mole fraction."
        />

        {/* Dual-Layer for Total Pressure Derivation (1.14 to 1.16) */}
        <DualLayerConcept
          title="Dalton's Law &amp; Total Pressure Equation (1.14 to 1.16)"
          ncertReference="NCERT Class 12 • Section 1.4.1 • Page 10"
          originalContent={
            <>
              <p>
                &quot;According to <strong>Dalton&apos;s law of partial pressures</strong>, the total pressure (<MathFormula expression="p_{\text{total}}" display={false} />) over the solution phase in the container will be the sum of the partial pressures of the components of the solution and is given as:
                <br />
                <MathFormula expression="p_{\text{total}} = p_1 + p_2 \quad (1.14)" display={false} />
                <br />
                Substituting the values of <MathFormula expression="p_1" display={false} /> and <MathFormula expression="p_2" display={false} />, we get
                <br />
                <MathFormula expression="p_{\text{total}} = x_1 p_1^0 + x_2 p_2^0" display={false} />
                <br />
                <MathFormula expression="= (1 - x_2) p_1^0 + x_2 p_2^0 \quad (1.15)" display={false} />
                <br />
                <MathFormula expression="= p_1^0 + (p_2^0 - p_1^0) x_2 \quad (1.16)" display={false} />&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>Here is how the textbook derives the total vapour pressure formula step by step:</p>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs text-black">
                <li>
                  <strong>Start with Dalton&apos;s Law:</strong> Total pressure is simply the sum of individual pressures: <MathFormula expression="p(\text{total}) = p_1 + p_2" display={false} />.
                </li>
                <li>
                  <strong>Substitute Raoult&apos;s Law:</strong> Replace <MathFormula expression="p_1" display={false} /> with <MathFormula expression="x_1 p_1^0" display={false} /> and <MathFormula expression="p_2" display={false} /> with <MathFormula expression="x_2 p_2^0" display={false} />.
                </li>
                <li>
                  <strong>Use the mole fraction rule:</strong> In any two-component mixture, <MathFormula expression="x_1 + x_2 = 1" display={false} />, which means <MathFormula expression="x_1 = 1 - x_2" display={false} />.
                </li>
                <li>
                  <strong>Rearrange algebraically:</strong>
                  <br />
                  <MathFormula expression="p(\text{total}) = p_1^0(1 - x_2) + p_2^0 x_2 = p_1^0 - p_1^0 x_2 + p_2^0 x_2 = p_1^0 + (p_2^0 - p_1^0)x_2" display={false} />.
                </li>
              </ol>
              <p className="text-xs text-black">
                Notice that this has the standard straight-line equation form <MathFormula expression="y = c + m x" display={false} />: the y-intercept is <MathFormula expression="p_1^0" display={false} />, the slope is <MathFormula expression="(p_2^0 - p_1^0)" display={false} />, and the variable is <MathFormula expression="x_2" display={false} />.
              </p>
            </div>
          }
          formulaBreakdown={{
            equation: "p(\\text{total}) = p_1^0 + (p_2^0 - p_1^0)x_2",
            equationNumber: "NCERT Eq 1.16",
            variables: [
              { symbol: "p(\\text{total})", name: "Total Vapour Pressure", description: "Total pressure exerted by both volatile components." },
              { symbol: "p_1^0", name: "Pure Pressure 1", description: "Vapour pressure when only Component 1 is present (x₂ = 0)." },
              { symbol: "p_2^0", name: "Pure Pressure 2", description: "Vapour pressure when only Component 2 is present (x₂ = 1)." },
              { symbol: "x_2", name: "Mole Fraction 2", description: "Mole fraction of Component 2 in the liquid solution." },
            ],
            physicalMeaning: "Total vapour pressure varies as a straight line across all compositions, starting at p₁⁰ (when x₂=0) and ending at p₂⁰ (when x₂=1).",
            numericalExample: {
              title: "Calculating total vapour pressure from mole fraction x₂",
              givens: "p₁⁰ = 100 kPa, p₂⁰ = 150 kPa, x₂ = 0.60",
              steps: [
                { label: "Step 1: Calculate pressure difference (p₂⁰ - p₁⁰)", formula: "150 - 100", result: "50 kPa" },
                { label: "Step 2: Multiply by x₂ (0.60)", formula: "50 × 0.60", result: "30 kPa" },
                { label: "Step 3: Add to pure p₁⁰ (100)", formula: "100 + 30", result: "130 kPa" },
              ],
              finalAnswer: "p(total) = 130.0 kPa",
            },
          }}
          keyTakeaway="Total vapour pressure varies strictly linearly with the mole fraction of Component 2, ranging from p₁⁰ to p₂⁰."
        />

        <TeachingCallout type="COMMON MISTAKE" title="Liquid Mole Fraction (x) vs Vapour Mole Fraction (y)">
          <p>
            Students frequently confuse the liquid mole fraction (<MathFormula expression="x_i" display={false} />) with the vapour mole fraction (<MathFormula expression="y_i" display={false} />).
            Always remember: <strong>x</strong> represents molecules dissolved in the liquid mixture, whereas <strong>y</strong> represents gaseous molecules floating in the vapour above.
          </p>
        </TeachingCallout>
      </section>

      {/* ========================================================
          INTERACTIVE WIDGET 1: RAOULT'S LAW CALCULATOR
          ======================================================== */}
      <section>
        <RaoultsLawCalculator
          p1Pure={p1Pure}
          setP1Pure={setP1Pure}
          p2Pure={p2Pure}
          setP2Pure={setP2Pure}
          x1={x1}
          setX1={setX1}
          x2={x2}
          setX2={setX2}
          unit={unit}
          setUnit={setUnit}
        />
      </section>

      {/* ========================================================
          SECTION 4: CONCLUSIONS FROM RAOULT'S LAW (NCERT 1.4.1)
          ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#C0222E] font-bold text-xs">
            04
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black">
              Section 4: Conclusions from Raoult&apos;s Law
            </h2>
            <p className="text-xs text-black">
              NCERT Section 1.4.1 Page 10 • Three essential textbook deductions from Equation 1.16
            </p>
          </div>
        </div>

        <DualLayerConcept
          title="Three Core Deductions from Equation 1.16"
          ncertReference="NCERT Class 12 • Section 1.4.1 • Page 10"
          originalContent={
            <>
              <p>&quot;Following conclusions can be drawn from equation (1.16):</p>
              <p>
                <strong>(i)</strong> Total vapour pressure over the solution can be related to the mole fraction of any one component.
              </p>
              <p>
                <strong>(ii)</strong> Total vapour pressure over the solution varies linearly with the mole fraction of component 2.
              </p>
              <p>
                <strong>(iii)</strong> Depending on the vapour pressures of the pure components 1 and 2, total vapour pressure over the solution decreases or increases with the increase of the mole fraction of component 1.&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>Here is what these three textbook conclusions mean in plain English:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-bold text-black block text-xs">Conclusion (i): Only 1 Value Needed</span>
                  <p className="text-black leading-relaxed">
                    You don&apos;t need to measure both mole fractions! Because <MathFormula expression="x_1 + x_2 = 1" display={false} />, if you know just <MathFormula expression="x_2" display={false} />, you automatically know the total vapour pressure.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-bold text-black block text-xs">Conclusion (ii): Straight-Line Plot</span>
                  <p className="text-black leading-relaxed">
                    On a graph of total vapour pressure vs. mole fraction, the plot is a perfectly straight line with no curve, because <MathFormula expression="x_2" display={false} /> appears only to the first power.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-bold text-black block text-xs">Conclusion (iii): Up or Down Slope</span>
                  <p className="text-black leading-relaxed">
                    If Liquid 2 is more volatile (<MathFormula expression="p_2^0 > p_1^0" display={false} />), adding more Liquid 2 pushes total pressure up. Adding more of the less volatile liquid pushes total pressure down.
                  </p>
                </div>
              </div>
            </div>
          }
          keyTakeaway="Total vapour pressure can be calculated from a single mole fraction, and it forms a straight line connecting p₁⁰ and p₂⁰ on a graph."
        />
      </section>

      {/* ========================================================
          INTERACTIVE WIDGET 2: RAOULT'S LAW GRAPH (NCERT FIG 1.3)
          ======================================================== */}
      <section className="space-y-4">
        <DualLayerConcept
          title="NCERT Figure 1.3: Vapour Pressure vs. Mole Fraction Graph"
          ncertReference="NCERT Class 12 • Section 1.4.1 • Page 10"
          originalContent={
            <>
              <p>
                &quot;A plot of <MathFormula expression="p_1" display={false} /> or <MathFormula expression="p_2" display={false} /> versus the mole fractions <MathFormula expression="x_1" display={false} /> and <MathFormula expression="x_2" display={false} /> for a solution gives a linear plot as shown in Fig. 1.3. These lines (I and II) pass through the points for which <MathFormula expression="x_1" display={false} /> and <MathFormula expression="x_2" display={false} /> are equal to unity.&quot;
              </p>
              <p>
                &quot;Similarly the plot (line III) of <MathFormula expression="p_{\text{total}}" display={false} /> versus <MathFormula expression="x_2" display={false} /> is also linear (Fig. 1.3). The minimum value of <MathFormula expression="p_{\text{total}}" display={false} /> is <MathFormula expression="p_1^0" display={false} /> and the maximum value is <MathFormula expression="p_2^0" display={false} />, assuming that component 1 is less volatile than component 2, i.e., <MathFormula expression="p_1^0 < p_2^0" display={false} />.&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-2 text-xs text-black">
              <p>Look at the three lines plotted on the graph below:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Line I (Teal):</strong> Partial pressure of Component 1 (<MathFormula expression="p_1 = p_1^0 x_1" display={false} />). Starts high at <MathFormula expression="p_1^0" display={false} /> (when <MathFormula expression="x_1 = 1" display={false} />) and slopes down to zero (when <MathFormula expression="x_1 = 0" display={false} />).
                </li>
                <li>
                  <strong>Line II (Indigo):</strong> Partial pressure of Component 2 (<MathFormula expression="p_2 = p_2^0 x_2" display={false} />). Starts at zero (when <MathFormula expression="x_2 = 0" display={false} />) and slopes up to <MathFormula expression="p_2^0" display={false} /> (when <MathFormula expression="x_2 = 1" display={false} />).
                </li>
                <li>
                  <strong>Line III (Green):</strong> Total pressure (<MathFormula expression="p(\text{total}) = p_1 + p_2" display={false} />). Directly connects <MathFormula expression="p_1^0" display={false} /> on the left to <MathFormula expression="p_2^0" display={false} /> on the right. Every point on Line III is the exact height sum of Lines I and II!
                </li>
              </ul>
            </div>
          }
          keyTakeaway="Lines I and II show individual component partial pressures. Line III is their sum, forming a straight bridge from p₁⁰ to p₂⁰."
        />

        <RaoultsLawGraph
          p1Pure={p1Pure}
          setP1Pure={setP1Pure}
          p2Pure={p2Pure}
          setP2Pure={setP2Pure}
          x1={x1}
          setX1={setX1}
          x2={x2}
          setX2={setX2}
          unit={unit}
          setUnit={setUnit}
        />
      </section>

      {/* ========================================================
          SECTION 5: COMPOSITION OF VAPOUR PHASE (NCERT 1.17 TO 1.19)
          ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#C0222E] font-bold text-xs">
            05
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black">
              Section 5: Composition of Vapour Phase
            </h2>
            <p className="text-xs text-black">
              NCERT Equations 1.17 to 1.19 Pages 10-11 • Vapour mole fractions and Konovalov&apos;s Rule
            </p>
          </div>
        </div>

        <DualLayerConcept
          title="Composition of Vapour Phase &amp; Dalton's Law (Eq 1.17 to 1.19)"
          ncertReference="NCERT Class 12 • Section 1.4.1 • Pages 10 &amp; 11"
          originalContent={
            <>
              <p>
                &quot;The composition of vapour phase in equilibrium with the solution is determined by the partial pressures of the components. If <MathFormula expression="y_1" display={false} /> and <MathFormula expression="y_2" display={false} /> are the mole fractions of the components 1 and 2 respectively in the vapour phase then, using Dalton&apos;s law of partial pressures:
                <br />
                <MathFormula expression="p_1 = y_1 p_{\text{total}} \quad (1.17)" display={false} />
                <br />
                <MathFormula expression="p_2 = y_2 p_{\text{total}} \quad (1.18)" display={false} />
                <br />
                In general
                <br />
                <MathFormula expression="p_i = y_i p_{\text{total}} \quad (1.19)" display={false} />&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>Here is one of the most important conceptual distinctions in chemistry:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-teal-50 border border-teal-200">
                  <span className="font-bold text-teal-900 block mb-0.5">Liquid Mole Fraction (x)</span>
                  <span className="text-teal-800">What fraction of the liquid mixture belongs to component 1. Governs Raoult&apos;s Law: <MathFormula expression="p_1 = p_1^0 x_1" display={false} />.</span>
                </div>
                <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200">
                  <span className="font-bold text-indigo-900 block mb-0.5">Vapour Mole Fraction (y)</span>
                  <span className="text-indigo-800">What fraction of the gaseous molecules floating above belongs to component 1. Governs Dalton&apos;s Law: <MathFormula expression="y_1 = p_1 / p_{\text{total}}" display={false} />.</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border-l-4 border-indigo-600 rounded-r-lg space-y-1 text-xs">
                <span className="font-bold text-indigo-950 uppercase tracking-wider text-[10px] block">
                  Konovalov&apos;s Rule (Crucial for Competitive Exams):
                </span>
                <p className="text-black leading-relaxed">
                  The vapour phase is <strong>always richer in the more volatile component</strong> than the liquid phase!
                  <br />
                  For instance, if Liquid 2 is more volatile (<MathFormula expression="p_2^0 > p_1^0" display={false} />), its mole fraction in the vapour will always be higher than its mole fraction in the liquid (<MathFormula expression="y_2 > x_2" display={false} />). This is the exact principle that makes fractional distillation possible.
                </p>
              </div>
            </div>
          }
          terminology={[
            { term: "x (Liquid Mole Fraction)", meaning: "Proportion of a component present in the liquid solution." },
            { term: "y (Vapour Mole Fraction)", meaning: "Proportion of a component present in the gaseous vapour phase above the liquid." },
            { term: "Konovalov's Rule", meaning: "The physical rule stating that vapour is always enriched in the more volatile substance." },
          ]}
          formulaBreakdown={{
            equation: "y_1 = \\frac{p_1}{p(\\text{total})}, \\quad y_2 = \\frac{p_2}{p(\\text{total})}, \\quad y_i = \\frac{p_i}{p(\\text{total})}",
            equationNumber: "NCERT Eq 1.17, 1.18 & 1.19",
            variables: [
              { symbol: "y_i", name: "Vapour Mole Fraction", description: "Mole fraction of component i in the vapour phase." },
              { symbol: "p_i", name: "Partial Pressure", description: "Partial vapour pressure of component i." },
              { symbol: "p(\\text{total})", name: "Total Vapour Pressure", description: "Total pressure over the solution." },
            ],
            physicalMeaning: "The percentage of a component in the vapour equals its share of the total vapour pressure.",
            numericalExample: {
              title: "Calculating vapour composition from partial pressures",
              givens: "p₁ = 40.0 kPa, p₂ = 90.0 kPa, p(total) = 130.0 kPa",
              steps: [
                { label: "Step 1: Compute y₁", formula: "y₁ = 40.0 / 130.0", result: "0.308 (30.8%)" },
                { label: "Step 2: Compute y₂", formula: "y₂ = 90.0 / 130.0", result: "0.692 (69.2%)" },
                { label: "Step 3: Verify sum", formula: "0.308 + 0.692", result: "1.000 (100%)" },
              ],
              finalAnswer: "y₁ = 0.308, y₂ = 0.692",
            },
          }}
          keyTakeaway="Liquid composition is x; vapour composition is y. The vapour phase is always enriched in the more volatile component (Konovalov's Rule)."
        />

        <TeachingCallout type="EXAM TIP" title="Konovalov's Rule in Competitive Examinations (NEET / JEE)">
          <p>
            Questions frequently ask: <em>&quot;If an ideal solution contains 0.40 mole fraction of A and 0.60 of B, where A is more volatile than B, what can be deduced about the vapour phase?&quot;</em>
          </p>
          <p className="font-semibold text-purple-950">
            Deduction: In the vapour phase, <MathFormula expression="y_A > x_A" display={false} /> (i.e. <MathFormula expression="y_A > 0.40" display={false} />). The vapour phase will always be enriched with whichever component is more volatile!
          </p>
        </TeachingCallout>
      </section>

      {/* ========================================================
          SECTION 6: RAOULT'S LAW AS SPECIAL CASE OF HENRY'S LAW
          ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#C0222E] font-bold text-xs">
            06
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black">
              Section 6: Raoult&apos;s Law as a Special Case of Henry&apos;s Law
            </h2>
            <p className="text-xs text-black">
              NCERT Section 1.4.2 Page 12 • Unification of gas-liquid and liquid-liquid solution equilibria
            </p>
          </div>
        </div>

        <DualLayerConcept
          title="1.4.2 Raoult's Law as a Special Case of Henry's Law"
          ncertReference="NCERT Class 12 • Section 1.4.2 • Page 12"
          originalContent={
            <>
              <p>
                &quot;According to Raoult&apos;s law, the vapour pressure of a volatile component in a given solution is given by <MathFormula expression="p_1 = x_1 p_1^0" display={false} />. In the solution of a gas in a liquid, one of the components is so volatile that it exists as a gas and we have already seen that its solubility is given by Henry&apos;s law which states that
                <br />
                <MathFormula expression="p = K_H x" display={false} />&quot;
              </p>
              <p>
                &quot;If we compare the equations for Raoult&apos;s law and Henry&apos;s law, it can be seen that the partial pressure of the volatile component or gas is directly proportional to its mole fraction in solution. Only the proportionality constant <MathFormula expression="K_H" display={false} /> differs from <MathFormula expression="p_1^0" display={false} />. Thus, Raoult&apos;s law becomes a special case of Henry&apos;s law in which <MathFormula expression="K_H" display={false} /> becomes equal to <MathFormula expression="p_1^0" display={false} />.&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>Let&apos;s compare both equations side by side:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-teal-50 border border-teal-200">
                  <span className="font-bold text-teal-900 block mb-1">Raoult&apos;s Law (Volatile Liquid):</span>
                  <div className="p-1.5 bg-white rounded border border-teal-200 text-center font-mono font-bold mb-1">
                    <MathFormula expression="p_1 = p_1^0 \cdot x_1" display={false} />
                  </div>
                  <span className="text-teal-800">Proportionality constant is <MathFormula expression="p_1^0" display={false} /> (pure liquid vapour pressure).</span>
                </div>
                <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200">
                  <span className="font-bold text-indigo-900 block mb-1">Henry&apos;s Law (Dissolved Gas):</span>
                  <div className="p-1.5 bg-white rounded border border-indigo-200 text-center font-mono font-bold mb-1">
                    <MathFormula expression="p = K_H \cdot x" display={false} />
                  </div>
                  <span className="text-indigo-800">Proportionality constant is <MathFormula expression="K_H" display={false} /> (Henry&apos;s Law constant).</span>
                </div>
              </div>

              <p className="text-xs text-black">
                Notice that both laws state the exact same physical relationship: <strong>Pressure is directly proportional to liquid mole fraction (<MathFormula expression="p \propto x" display={false} />)</strong>. The only distinction is what constant is used in front!
              </p>
              <p className="text-xs text-black">
                If the proportionality constant <MathFormula expression="K_H" display={false} /> equals the pure component vapour pressure <MathFormula expression="p_1^0" display={false} />, Henry&apos;s Law turns directly into Raoult&apos;s Law.
              </p>
            </div>
          }
          terminology={[
            { term: "K_H (Henry's Constant)", meaning: "A temperature-dependent constant reflecting how soluble a specific gas is in a specific liquid." },
            { term: "p₁⁰ (Pure Vapour Pressure)", meaning: "The pressure exerted by pure liquid 1 at that same temperature." },
          ]}
          keyTakeaway="Raoult's Law is simply a special case of Henry's Law where the proportionality constant K_H equals the pure vapour pressure p₁⁰."
        />

        <TeachingCallout type="IMPORTANT CONCEPT" title="Why Raoult's Law is a Special Case of Henry's Law">
          <p>
            Both laws express direct proportionality between partial pressure and dissolved mole fraction (<MathFormula expression="p \propto x" display={false} />).
            When a gas dissolves in a liquid, its volatility is governed by Henry&apos;s constant <MathFormula expression="K_H" display={false} />. If that dissolved component is replaced by a volatile liquid whose pure vapour pressure is <MathFormula expression="p_1^0" display={false} />, then substituting <MathFormula expression="K_H = p_1^0" display={false} /> into Henry&apos;s Law yields Raoult&apos;s Law!
          </p>
        </TeachingCallout>
      </section>

      {/* ========================================================
          SECTION 7: SOLUTIONS OF SOLIDS IN LIQUIDS (NCERT 1.4.3)
          ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#C0222E] font-bold text-xs">
            07
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-black">
              Section 7: Vapour Pressure of Solutions of Solids in Liquids
            </h2>
            <p className="text-xs text-black">
              NCERT Section 1.4.3 Pages 12-13 • Non-volatile solutes, surface area blockage, and Equation 1.20
            </p>
          </div>
        </div>

        {/* Dual-Layer Concept for Surface Blockage & Vapour Pressure Lowering */}
        <DualLayerConcept
          title="1.4.3 Surface Area Reduction &amp; Vapour Pressure Lowering"
          ncertReference="NCERT Class 12 • Section 1.4.3 • Page 12"
          originalContent={
            <>
              <p>
                &quot;Another important class of solutions consists of solids dissolved in liquid, for example, sodium chloride, glucose, urea and cane sugar in water and iodine and sulphur dissolved in carbon disulphide. Some physical properties of these solutions are quite different from those of pure solvents. For example, vapour pressure. Liquids at a given temperature vapourise and under equilibrium conditions the pressure exerted by the vapours of the liquid over the liquid phase is called vapour pressure [Fig. 1.4 (a)].&quot;
              </p>
              <p>
                &quot;In a pure liquid the entire surface is occupied by the molecules of the liquid. If a non-volatile solute is added to a solvent to give a solution [Fig. 1.4.(b)], the vapour pressure of the solution is solely from the solvent alone. This vapour pressure of the solution at a given temperature is found to be lower than the vapour pressure of the pure solvent at the same temperature. In the solution, the surface has both solute and solvent molecules; thereby the fraction of the surface covered by the solvent molecules gets reduced. Consequently, the number of solvent molecules escaping from the surface is correspondingly reduced, thus, the vapour pressure is also reduced.&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>
                <strong>Why does adding sugar or salt to water lower its vapour pressure?</strong>
              </p>
              <p className="text-xs text-black">
                Think of the surface of the liquid as an exit doorway:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-black">
                <li>
                  <strong>In pure water:</strong> 100% of the surface doorway is made of water molecules. Water molecules are free to jump out into the air at full speed.
                </li>
                <li>
                  <strong>When solute is dissolved:</strong> Solute particles (like glucose or salt) also take up space at the surface doorway.
                </li>
                <li>
                  <strong>Solute cannot evaporate:</strong> Because the solute is non-volatile, it cannot jump into the air. It just sits there, physically blocking water molecules from escaping.
                </li>
                <li>
                  <strong>Fewer escapes = Lower pressure:</strong> With fewer exit spots available, fewer water molecules escape into the vapour phase every second. Thus, the vapour pressure above the liquid is strictly lower!
                </li>
              </ul>
            </div>
          }
          terminology={[
            { term: "Non-Volatile Solute", meaning: "A solid substance that does not evaporate at all at normal temperatures (e.g. glucose, urea, NaCl, sucrose)." },
            { term: "Surface Fraction", meaning: "The percentage of surface area occupied by solvent molecules capable of evaporating." },
            { term: "Lowering of Vapour Pressure", meaning: "The drop in vapour pressure when a non-volatile solute is dissolved in a pure solvent." },
          ]}
          keyTakeaway="Adding a non-volatile solute lowers vapour pressure because solute particles occupy surface area and physically block solvent molecules from evaporating."
        />

        {/* Dual-Layer Concept for Raoult's Law General Form & Equation 1.20 */}
        <DualLayerConcept
          title="Raoult's Law General Form &amp; Quantity Dependence (Eq 1.20)"
          ncertReference="NCERT Class 12 • Section 1.4.3 • Pages 12 &amp; 13"
          originalContent={
            <>
              <p>
                &quot;The decrease in the vapour pressure of solvent depends on the quantity of non-volatile solute present in the solution, irrespective of its nature. For example, decrease in the vapour pressure of water by adding 1.0 mol of sucrose to one kg of water is nearly similar to that produced by adding 1.0 mol of urea to the same quantity of water at the same temperature.&quot;
              </p>
              <p>
                &quot;Raoult&apos;s law in its general form can be stated as, <strong>for any solution the partial vapour pressure of each volatile component in the solution is directly proportional to its mole fraction.</strong>&quot;
              </p>
              <p>
                &quot;In a binary solution, let us denote the solvent by 1 and solute by 2. When the solute is non-volatile, only the solvent molecules are present in vapour phase and contribute to vapour pressure. Let <MathFormula expression="p_1" display={false} /> be the vapour pressure of the solvent, <MathFormula expression="x_1" display={false} /> be its mole fraction, <MathFormula expression="p_1^0" display={false} /> be its vapour pressure in the pure state. Then according to Raoult&apos;s law:
                <br />
                <MathFormula expression="p_1 \propto x_1" display={false} />
                <br />
                and
                <br />
                <MathFormula expression="p_1 = x_1 p_1^0 \quad (1.20)" display={false} />
                <br />
                The proportionality constant is equal to the vapour pressure of pure solvent, <MathFormula expression="p_1^0" display={false} />. A plot between the vapour pressure and the mole fraction of the solvent is linear (Fig. 1.5).&quot;
              </p>
            </>
          }
          simpleExplanation={
            <div className="space-y-3">
              <p>
                <strong>Two profound rules to remember:</strong>
              </p>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs text-black">
                <li>
                  <strong>Identity doesn&apos;t matter, only count matters!</strong> Adding 1 mole of sugar molecules or 1 mole of urea molecules lowers water&apos;s vapour pressure by the exact same amount. The water molecules only care about how many surface spots are blocked, not what the blocking molecule is called! This introduces the concept of <em>colligative properties</em>.
                </li>
                <li>
                  <strong>Equation 1.20:</strong> Since the solute doesn&apos;t evaporate, the solution&apos;s vapour pressure is simply the solvent&apos;s pure vapour pressure multiplied by the fraction of solvent remaining: <MathFormula expression="p_1 = x_1 \times p_1^0" display={false} />.
                </li>
                <li>
                  <strong>NCERT Fig 1.5 Straight Line:</strong> If you plot <MathFormula expression="p_1" display={false} /> against solvent mole fraction <MathFormula expression="x_1" display={false} />, it draws a straight line starting at zero <MathFormula expression="(0, 0)" display={false} /> and ending at pure solvent pressure <MathFormula expression="(1, p_1^0)" display={false} />.
                </li>
              </ol>
            </div>
          }
          formulaBreakdown={{
            equation: "p_1 = x_1 \\times p_1^0 \\quad \\text{(NCERT Equation 1.20)}",
            equationNumber: "NCERT Eq 1.20",
            variables: [
              { symbol: "p_1", name: "Solution Vapour Pressure", description: "Vapour pressure of the solution containing non-volatile solute." },
              { symbol: "x_1", name: "Solvent Mole Fraction", description: "Mole fraction of volatile solvent in the solution (x₁ = 1 - x₂)." },
              { symbol: "p_1^0", name: "Pure Solvent Vapour Pressure", description: "Vapour pressure of the pure solvent at that temperature." },
            ],
            physicalMeaning: "The vapour pressure of a solution containing a non-volatile solute is directly proportional to the mole fraction of the solvent, starting at 0 and rising linearly to p₁⁰.",
            numericalExample: {
              title: "Calculating vapour pressure lowering with urea solute",
              givens: "Pure water p₁⁰ = 100 kPa, solvent mole fraction x₁ = 0.85 (solute x₂ = 0.15)",
              steps: [
                { label: "Step 1: Calculate solution vapour pressure", formula: "p₁ = x₁ × p₁⁰ = 0.85 × 100", result: "85.0 kPa" },
                { label: "Step 2: Calculate vapour pressure lowering (Δp)", formula: "Δp = p₁⁰ - p₁ = 100 - 85.0", result: "15.0 kPa" },
              ],
              finalAnswer: "p₁ = 85.0 kPa (15.0 kPa lower than pure water)",
            },
          }}
          keyTakeaway="Vapour pressure lowering depends only on the quantity of non-volatile solute particles, irrespective of their chemical nature. The graph of p₁ vs x₁ is a straight line through the origin."
        />

        <TeachingCallout type="REMEMBER" title="Colligative Property Preview: Particle Count Matters, Not Identity">
          <p>
            The decrease in the vapour pressure of a solvent depends <strong>solely on the total number of non-volatile solute particles present</strong>, irrespective of whether they are sucrose, glucose, or urea molecules.
          </p>
          <p className="text-amber-900 font-medium">
            Adding 1.0 mole of sucrose to 1 kg of water produces virtually the identical vapour pressure reduction as adding 1.0 mole of urea to 1 kg of water!
          </p>
        </TeachingCallout>

        {/* Interactive Fig 1.4 Beaker Simulation and Fig 1.5 Linear Graph */}
        <SolidInLiquidVisualizer />
      </section>

      {/* ========================================================
          PRACTICE QUESTIONS – TOPIC MULTIPLE CHOICE ASSESSMENT
          ======================================================== */}
      <section className="pt-8 border-t border-[#E5E5E5]">
        <TopicQuizLayout
          title="Topic 6 Practice: Vapour Pressure & Raoult's Law"
          subtitle="8 multiple-choice questions on volatile binary solutions, Raoult's law equations, vapour phase compositions, and colligative lowering."
          questions={VAPOUR_PRESSURE_QUIZ_QUESTIONS}
        />
      </section>
    </div>
  );
}
