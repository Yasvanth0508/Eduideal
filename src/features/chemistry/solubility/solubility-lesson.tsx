"use client";

import React from "react";
import {
  LessonTitle,
  SectionTitle,
  SubsectionTitle,
  BodyParagraph,
  CaptionText,
  KeyTakeaway,
} from "@/components/ui/typography";
import { MathFormula } from "@/components/ui/math-formula";
import { LikeDissolvesLikePouringSimulator } from "./components/like-dissolves-like-pouring-simulator";
import { DissolutionSimulation3D } from "./components/dissolution-simulation-3d";
import { DynamicEquilibriumVisualizer } from "./components/dynamic-equilibrium-visualizer";
import { SaturationComparisonSimulator } from "./components/saturation-comparison-simulator";
import { TemperatureSolubilityExplorer } from "./components/temperature-solubility-explorer";
import { PressureComparisonViewer } from "./components/pressure-comparison-viewer";
import { QuickAssessment } from "./quick-assessment";
import {
  FlaskConical,
  Layers,
  Thermometer,
  Gauge,
  Droplets,
  Scale,
  Sparkles,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Info,
} from "lucide-react";

export function SolubilityLesson() {
  return (
    <article className="space-y-8 sm:space-y-10 text-slate-800 leading-relaxed max-w-5xl mx-auto w-full">
      {/* ============================================================== */}
      {/* 1. LESSON HEADER & METADATA */}
      {/* ============================================================== */}
      <header className="space-y-3 pb-6 border-b border-[#E5E5E5]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#C0222E] border border-red-100">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E]" />
            NCERT Section 1.3
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            CBSE Class 12 Chemistry
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            Chapter 1: Solutions
          </span>
        </div>

        <LessonTitle className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          1.3 Solubility
        </LessonTitle>

        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Master the foundational principles governing the dissolution of substances: explore why &apos;like dissolves like&apos; at the molecular scale, visualize dynamic equilibrium in 3D, compare saturated and unsaturated systems, and understand the thermodynamic effects of temperature and pressure.
        </p>
      </header>

      {/* ============================================================== */}
      {/* 2. DEFINITION & FACTORS DETERMINING SOLUBILITY */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-[62fr_38fr] gap-6 items-center">
          {/* Definition Box */}
          <div className="space-y-3">
            <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
              Definition of Solubility
            </SectionTitle>

            <div className="p-4 bg-slate-50 border-l-4 border-[#C0222E] rounded-r-xl space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E] block">
                NCERT Core Definition
              </span>
              <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                Solubility of a substance is its maximum amount that can be dissolved in a specified amount of solvent at a specified temperature.
              </p>
            </div>

            <BodyParagraph className="text-slate-700 text-xs sm:text-sm">
              Solubility represents a quantitative limit under specified physical conditions. Every chemical system reaches a point where the solvent cannot hold additional dissolved solute, creating a dynamic state between dissolved and undissolved phases.
            </BodyParagraph>
          </div>

          {/* Scientific Reference Illustration: Saturated Beaker */}
          <div className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 text-center">
            <div className="w-full h-44 flex items-center justify-center">
              <svg viewBox="0 0 160 180" className="w-36 h-full drop-shadow-xs">
                {/* Glass Beaker */}
                <rect x="30" y="40" width="100" height="120" fill="#0284C7" opacity="0.18" />
                <path
                  d="M 22 25 Q 26 28 30 32 L 30 160 Q 30 168 38 168 L 122 168 Q 130 168 130 160 L 130 32 Q 134 28 138 25"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2.2"
                />
                {/* Meniscus */}
                <ellipse cx="80" cy="40" rx="50" ry="6" fill="#0284C7" opacity="0.35" />
                {/* Dissolved Solute Dots */}
                {Array.from({ length: 18 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={40 + (i * 23) % 80}
                    cy={55 + (i * 31) % 90}
                    r="2"
                    fill="#6366f1"
                    opacity="0.8"
                  />
                ))}
                {/* Excess Solid Crystal Bed */}
                <ellipse cx="80" cy="162" rx="42" ry="6" fill="#4338ca" />
                <ellipse cx="80" cy="160" rx="35" ry="4" fill="#6366f1" />
              </svg>
            </div>
            <span className="text-[11px] font-semibold text-slate-800 block">
              Reference: Saturated Solution with Undissolved Crystals
            </span>
            <CaptionText className="text-[10px] text-slate-500">
              Clear solution in dynamic equilibrium with excess solid at the bottom.
            </CaptionText>
          </div>
        </div>

        {/* Small Concept Card: What Determines Solubility? (4 compact blocks) */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            What Determines Solubility? Four Key Parameters:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-red-50 text-[#C0222E] flex items-center justify-center font-bold text-xs border border-red-100">
                  1
                </span>
                <span className="text-xs font-bold text-slate-900">Nature of Solute</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Ionic, polar covalent, or non-polar molecular structure dictates lattice enthalpy and bond characteristics.
              </p>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-red-50 text-[#C0222E] flex items-center justify-center font-bold text-xs border border-red-100">
                  2
                </span>
                <span className="text-xs font-bold text-slate-900">Nature of Solvent</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Dielectric constant, dipole moment, and ability to form hydrogen bonds determine solvation enthalpy.
              </p>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-red-50 text-[#C0222E] flex items-center justify-center font-bold text-xs border border-red-100">
                  3
                </span>
                <span className="text-xs font-bold text-slate-900">Temperature</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Governed by Le Chatelier&apos;s principle: increases solubility for endothermic systems, decreases for exothermic.
              </p>
            </div>

            <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-red-50 text-[#C0222E] flex items-center justify-center font-bold text-xs border border-red-100">
                  4
                </span>
                <span className="text-xs font-bold text-slate-900">Pressure</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Virtually zero effect on solids in liquids due to incompressibility, but critical for gases in liquids.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. SOLUBILITY OF SOLIDS IN LIQUIDS – LIKE DISSOLVES LIKE */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            1.3.1 Solubility of a Solid in a Liquid
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm">
            Every solid does not dissolve in a given liquid. While sodium chloride and sugar dissolve readily in water, naphthalene and anthracene do not. Conversely, naphthalene and anthracene dissolve readily in benzene, whereas sodium chloride and sugar do not.
          </BodyParagraph>
        </div>

        {/* Fundamental Principle Banner */}
        <div className="p-4 bg-red-50/70 border border-red-200 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#C0222E] block">
              Fundamental Rule of Solubility
            </span>
            <span className="text-sm sm:text-base font-extrabold text-slate-900">
              &quot;Like Dissolves Like&quot;
            </span>
            <p className="text-xs text-slate-700">
              Polar solutes dissolve in polar solvents, and non-polar solutes dissolve in non-polar solvents. A solute dissolves if intermolecular interactions are similar in both components.
            </p>
          </div>
        </div>

        {/* WIDGET 1: Like Dissolves Like Laboratory Pouring Simulator */}
        <LikeDissolvesLikePouringSimulator />

        {/* Reference Photographs Comparison Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-3 text-center space-y-1.5">
            <div className="h-28 bg-white border border-slate-200 rounded-lg flex flex-col items-center justify-center p-2">
              <div className="w-16 h-10 bg-amber-100 border border-amber-300 rounded-t-sm flex items-center justify-center text-[10px] font-bold text-amber-900">
                Oil Layer
              </div>
              <div className="w-16 h-12 bg-sky-100 border border-sky-300 rounded-b-sm flex items-center justify-center text-[10px] font-bold text-sky-900">
                Water Layer
              </div>
            </div>
            <span className="text-xs font-bold text-slate-800 block">
              Polar vs Non-Polar Immiscibility
            </span>
            <CaptionText className="text-[10px] text-slate-500">
              Water and oil form two distinct phases due to hydrogen bond exclusion.
            </CaptionText>
          </div>

          <div className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-3 text-center space-y-1.5">
            <div className="h-28 bg-white border border-slate-200 rounded-lg flex items-center justify-center p-2">
              <div className="w-20 h-20 rounded-full bg-indigo-50 border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center">
                <span className="text-xs font-bold text-indigo-700">NaCl</span>
                <span className="text-[9px] text-slate-500">⟶ Na⁺ + Cl⁻</span>
              </div>
            </div>
            <span className="text-xs font-bold text-slate-800 block">
              NaCl Dissolution in Water
            </span>
            <CaptionText className="text-[10px] text-slate-500">
              Ion-dipole hydration forces overcome ionic lattice energy.
            </CaptionText>
          </div>

          <div className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-3 text-center space-y-1.5">
            <div className="h-28 bg-white border border-slate-200 rounded-lg flex items-center justify-center p-2">
              <div className="flex items-center gap-1">
                <div className="w-9 h-9 rounded-full border-2 border-slate-700 flex items-center justify-center text-[9px] font-mono font-bold">
                  C₁₀H₈
                </div>
                <span className="text-xs font-bold text-slate-400">+</span>
                <div className="w-9 h-9 rounded-full border-2 border-stone-600 flex items-center justify-center text-[9px] font-mono font-bold">
                  C₆H₆
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-slate-800 block">
              Naphthalene in Benzene
            </span>
            <CaptionText className="text-[10px] text-slate-500">
              Non-polar aromatic dispersion interactions drive rapid dissolution.
            </CaptionText>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. DISSOLUTION AND CRYSTALLISATION – MAIN 3D SIMULATOR */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Dissolution & Crystallisation
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm">
            When a solid solute is added to a solvent, solute particles enter solution and its concentration increases — a process called <strong>dissolution</strong>. Simultaneously, dissolved solute particles collide with undissolved solid solute particles and separate out of solution — a process called <strong>crystallisation</strong>.
          </BodyParagraph>
        </div>

        {/* Dynamic Equilibrium Chemical Equation Display */}
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            NCERT Equation 1.10 – Dynamic Equilibrium
          </span>
          <div className="py-1">
            <MathFormula expression="\text{Solute} + \text{Solvent} \rightleftharpoons \text{Solution}" display={true} />
          </div>
          <span className="text-[11px] text-slate-500 font-sans block">
            At dynamic equilibrium, Rate of Dissolution = Rate of Crystallisation
          </span>
        </div>

        {/* WIDGET 2: Core 3D Dissolution Simulator */}
        <DissolutionSimulation3D />
      </section>

      {/* ============================================================== */}
      {/* 5. DYNAMIC EQUILIBRIUM & RATE GRAPH */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Dynamic Equilibrium: A Continuous Two-Way Process
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm">
            Dynamic equilibrium does not mean that dissolution and crystallisation have stopped. Both forward and reverse processes continue at exactly equal rates: the number of solute particles going into solution per second equals the number of particles separating out per second.
          </BodyParagraph>
        </div>

        {/* WIDGET 3: Dynamic Equilibrium Rate Visualiser */}
        <DynamicEquilibriumVisualizer />
      </section>

      {/* ============================================================== */}
      {/* 6. SATURATED AND UNSATURATED SOLUTIONS */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Saturated & Unsaturated Solutions
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm">
            A solution in which no more solute can be dissolved at the same temperature and pressure is called a <strong>saturated solution</strong>. An <strong>unsaturated solution</strong> is one in which more solute can be dissolved at the same temperature.
          </BodyParagraph>
        </div>

        {/* WIDGET 4: Saturated vs Unsaturated Comparison Simulator */}
        <SaturationComparisonSimulator />
      </section>

      {/* ============================================================== */}
      {/* 7. EFFECT OF TEMPERATURE & LE CHATELIER'S PRINCIPLE */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Effect of Temperature: Le Chatelier&apos;s Principle
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm">
            The solubility of a solid in a liquid is significantly affected by temperature changes. Because the solution is in dynamic equilibrium, it must strictly follow <strong>Le Chatelier&apos;s Principle</strong>:
          </BodyParagraph>
        </div>

        {/* Le Chatelier Rules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-emerald-950 uppercase">
                Endothermic Dissolution
              </span>
              <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                Δ_sol H &gt; 0
              </span>
            </div>
            <p className="text-xs text-emerald-900 leading-relaxed">
              If the dissolution process is endothermic, thermal energy is absorbed. According to Le Chatelier&apos;s principle, <strong>increasing temperature shifts the equilibrium forward</strong>, causing solubility to increase with rise in temperature.
            </p>
          </div>

          <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-amber-950 uppercase">
                Exothermic Dissolution
              </span>
              <span className="font-mono text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                Δ_sol H &lt; 0
              </span>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              If the dissolution process is exothermic, heat is released as a product. Increasing temperature shifts the equilibrium in reverse, causing <strong>solubility to decrease</strong> with rise in temperature.
            </p>
          </div>
        </div>

        {/* WIDGET 5: Temperature & Solubility Explorer */}
        <TemperatureSolubilityExplorer />
      </section>

      {/* ============================================================== */}
      {/* 8. EFFECT OF PRESSURE */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Effect of Pressure on Solid Solubility
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm">
            Pressure does not have any significant effect on the solubility of solids in liquids. It is so because <strong>solids and liquids are highly incompressible</strong> and practically remain unaffected by changes in pressure.
          </BodyParagraph>
        </div>

        {/* WIDGET 6: Pressure Comparison Viewer */}
        <PressureComparisonViewer />
      </section>

      {/* ============================================================== */}
      {/* 9. IMPORTANT POINTS TO REMEMBER */}
      {/* ============================================================== */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3.5">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#C0222E]" />
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            Important Points to Remember (NCERT Section 1.3 Review)
          </h4>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E] mt-2 shrink-0" />
            <span>
              <strong>Solubility Definition:</strong> Maximum mass of solute that can dissolve in a specified quantity of solvent at a given temperature and pressure.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E] mt-2 shrink-0" />
            <span>
              <strong>Like Dissolves Like:</strong> Polar/ionic solutes (e.g. NaCl, sugar) dissolve in polar solvents (water); non-polar solutes (naphthalene, anthracene) dissolve in non-polar solvents (benzene).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E] mt-2 shrink-0" />
            <span>
              <strong>Dynamic Equilibrium:</strong> Established when Rate(dissolution) = Rate(crystallisation). The concentration remains strictly constant, but solute exchange continues.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E] mt-2 shrink-0" />
            <span>
              <strong>Saturated Solution:</strong> Contains the maximum solute quantity in equilibrium with undissolved solid at given T and P.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E] mt-2 shrink-0" />
            <span>
              <strong>Le Chatelier Temperature Effect:</strong> If{" "}
              <MathFormula expression="\Delta_{\text{sol}} H > 0" display={false} />{" "}
              (endothermic), solubility increases with temperature. If{" "}
              <MathFormula expression="\Delta_{\text{sol}} H < 0" display={false} />{" "}
              (exothermic), solubility decreases.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E] mt-2 shrink-0" />
            <span>
              <strong>Pressure Invariance:</strong> Pressure has negligible effect on solids dissolving in liquids due to high incompressibility of both phases.
            </span>
          </li>
        </ul>
      </section>

      {/* ============================================================== */}
      {/* 10. KNOWLEDGE CHECK & REVISION ASSESSMENT */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <QuickAssessment />
      </section>

      {/* ============================================================== */}
      {/* 11. LESSON SUMMARY FOOTER */}
      {/* ============================================================== */}
      <footer className="p-4 bg-slate-100 rounded-xl border border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>NCERT Class 12 Chemistry • Unit 1: Solutions • Section 1.3 Solubility</span>
        <span className="font-mono text-[11px] text-slate-500">Learnova Digital STEM Curriculum</span>
      </footer>
    </article>
  );
}
