"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  FlaskConical,
  Layers,
  CheckCircle2,
  Info,
  ArrowRight,
  ArrowLeft,
  Award,
} from "lucide-react";
import {
  SectionTitle,
  BodyParagraph,
  KeyTakeaway,
} from "@/components/ui/typography";

import { SolutionSimulator } from "./solution-simulator";
import { SoluteSolventActivity } from "./solute-solvent-activity";
import { TypesTableExplorer } from "./types-table-explorer";
import { Molecular3DExplorer } from "./molecular-3d-explorer";
import { NineTypes3DExplorer } from "./nine-types-3d-explorer";
import { ClassificationGame } from "./classification-game";
import { QuickAssessment } from "./quick-assessment";

export function TypesOfSolutionsLesson() {
  return (
    <div className="w-full space-y-10 sm:space-y-12">
      {/* --------------------------------------------------------------------- */}
      {/* 1. TEXTBOOK EXPLANATION OF SOLUTIONS (SECTION 1) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-md bg-red-100 text-[#C0222E] flex items-center justify-center font-bold text-xs shrink-0">
            01
          </span>
          <SectionTitle>Introduction to Solutions</SectionTitle>
        </div>

        {/* NCERT Direct Reference Callout */}
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/70 border-l-4 border-l-[#C0222E] border border-[#E5E5E5] space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C0222E] uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>NCERT Textbook Definition</span>
          </div>
          <blockquote className="text-base sm:text-lg font-serif italic text-black leading-relaxed">
            &ldquo;Solutions are <strong>homogeneous mixtures</strong> of two or more than two components. By homogeneous mixture we mean that its <strong>composition and properties are uniform throughout the mixture</strong>.&rdquo;
          </blockquote>
          <div className="text-xs text-[#555555] font-sans">
            NCERT Class 12 Chemistry, Chapter 1 &ldquo;Solutions&rdquo;, Page 1
          </div>
        </div>

        <BodyParagraph className="text-[#555555]">
          In our day-to-day lives, we rarely come across pure substances. Almost all materials around us are mixtures:
        </BodyParagraph>

        {/* Real-world Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5">
            <div className="font-bold text-black text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-500 inline-block" />
              <span>Atmospheric Air</span>
            </div>
            <p className="text-xs text-[#555555] leading-relaxed">
              A homogeneous gaseous solution containing nitrogen (~78%), oxygen (~21%), carbon dioxide, and noble gases completely intermixed.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5">
            <div className="font-bold text-black text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
              <span>Brass & Bronze Alloys</span>
            </div>
            <p className="text-xs text-[#555555] leading-relaxed">
              Brass is a solid-in-solid solution of copper and zinc; bronze is copper and tin. Their mechanical properties differ markedly from their pure parent metals.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5">
            <div className="font-bold text-black text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              <span>Saline & IV Drips</span>
            </div>
            <p className="text-xs text-[#555555] leading-relaxed">
              Dissolved sodium chloride ($0.9\%$ NaCl) in water, precisely calibrated to match the osmotic pressure of human blood plasma.
            </p>
          </div>
        </div>

        <KeyTakeaway className="border border-[#E5E5E5] bg-white p-4 sm:p-5 rounded-2xl">
          <div className="flex items-start gap-2.5 text-sm text-[#555555] leading-relaxed">
            <Info className="w-4 h-4 text-[#C0222E] shrink-0 mt-0.5" />
            <div>
              <strong className="text-black">What does &ldquo;Uniformity&rdquo; mean?</strong> If you withdraw a 1 mL droplet from the top, middle, or bottom of a well-stirred sugar solution, every droplet contains the exact same percentage of sugar, identical density, identical refractive index, and identical boiling point.
            </div>
          </div>
        </KeyTakeaway>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 2. SOLUTION FORMATION SIMULATOR (WIDGET 1) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <SolutionSimulator />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 3. SOLUTE AND SOLVENT EXPLANATION (SECTION 2) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-md bg-red-100 text-[#C0222E] flex items-center justify-center font-bold text-xs shrink-0">
            02
          </span>
          <SectionTitle>Solute and Solvent: Core Roles</SectionTitle>
        </div>

        <BodyParagraph className="text-[#555555]">
          A solution is composed of at least two parts. The components are classified as either a <strong>solvent</strong> or a <strong>solute</strong> based on two cardinal NCERT criteria:
        </BodyParagraph>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Solvent Box */}
          <div className="p-5 rounded-2xl bg-sky-50/40 border border-sky-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="type-h3 font-bold text-sky-950 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" />
                <span>The Solvent</span>
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                Bulk Medium
              </span>
            </div>
            <ul className="text-xs sm:text-sm text-[#555555] space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                <span><strong>Present in Largest Quantity:</strong> Generally, the component present in the greatest quantity is the solvent.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                <span><strong>Determines Physical State:</strong> The physical state of the solvent dictates the final macroscopic phase (gas, liquid, or solid).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                <span><strong>Continuous Phase:</strong> Provides the continuous matrix in which solute particles disperse.</span>
              </li>
            </ul>
          </div>

          {/* Solute Box */}
          <div className="p-5 rounded-2xl bg-purple-50/40 border border-purple-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="type-h3 font-bold text-purple-950 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" />
                <span>The Solute</span>
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                Dispersed Species
              </span>
            </div>
            <ul className="text-xs sm:text-sm text-[#555555] space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                <span><strong>Present in Lesser Quantity:</strong> One or more components present other than the solvent.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                <span><strong>Dissolving Component:</strong> The substance that disperses at the molecular or ionic level.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                <span><strong>Controls Colligative Properties:</strong> Solute particle concentration directly governs vapor pressure, boiling point, and osmotic pressure.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Practical Example */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5">
          <div className="font-bold text-sm text-black flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-[#C0222E]" />
            <span>Example: Sugar in Water</span>
          </div>
          <p className="type-body text-[#555555]">
            When solid sugar crystals ($C_{12}H_{22}O_{11}$) dissolve in liquid water, the resulting solution is a <strong>liquid</strong> because water (the solvent) is liquid and present in greater quantity.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 4. SOLUTE VS SOLVENT ACTIVITY (WIDGET 2) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <SoluteSolventActivity />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 5. BINARY SOLUTIONS EXPLANATION (SECTION 3) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-md bg-red-100 text-[#C0222E] flex items-center justify-center font-bold text-xs shrink-0">
            03
          </span>
          <SectionTitle>Binary Solutions in CBSE Class 12</SectionTitle>
        </div>

        <BodyParagraph className="text-[#555555]">
          A solution can contain multiple solutes. However, to build quantitative models for vapor pressure and colligative laws, NCERT restricts our study strictly to <strong>binary solutions</strong>.
        </BodyParagraph>

        {/* Component Classification Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#C0222E] shadow-2xs space-y-1.5">
            <span className="type-metadata font-bold px-2 py-0.5 rounded bg-red-100 text-[#C0222E]">
              FOCUS OF THIS UNIT
            </span>
            <div className="text-sm font-bold text-black mt-1">Binary Solution</div>
            <p className="text-xs text-[#555555] leading-relaxed">
              Contains <strong>exactly 2 components</strong>: 1 Solute + 1 Solvent (e.g. NaCl in water, ethanol in water).
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5 opacity-85">
            <span className="type-metadata font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#555555]">
              3 COMPONENTS
            </span>
            <div className="text-sm font-bold text-black mt-1">Ternary Solution</div>
            <p className="text-xs text-[#555555] leading-relaxed">
              Contains <strong>3 components</strong>: typically 2 Solutes + 1 Solvent (e.g. salt and sugar dissolved in water).
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-1.5 opacity-85">
            <span className="type-metadata font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#555555]">
              4 COMPONENTS
            </span>
            <div className="text-sm font-bold text-black mt-1">Quaternary Solution</div>
            <p className="text-xs text-[#555555] leading-relaxed">
              Contains <strong>4 components</strong>: 3 Solutes + 1 Solvent (e.g. multi-electrolyte medical rehydration salts).
            </p>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 6. TYPES OF SOLUTIONS TABLE 1.1 (WIDGET 3) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <TypesTableExplorer />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 7. 3D MOLECULAR PARTICLE EXPLORER (3D MODEL 1) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <Molecular3DExplorer />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 8. NINE TYPES OF SOLUTIONS 3D EXPLORER (3D MODEL 2) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <NineTypes3DExplorer />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 9. SOLUTION CLASSIFICATION PRACTICE (WIDGET 4) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <ClassificationGame />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 10. QUICK ASSESSMENT (WIDGET 5) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <QuickAssessment />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 11. SUMMARY AND KEY TAKEAWAYS */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-5 pt-3 border-t border-[#E5E5E5]">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">
            04
          </span>
          <SectionTitle>Summary & Key Takeaways</SectionTitle>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <h4 className="type-h4 font-bold text-black flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C0222E]" />
                <span>Foundational Principles</span>
              </h4>
              <ul className="text-xs sm:text-sm text-[#555555] space-y-2">
                <li>• <strong>Homogeneous Mixture:</strong> A solution has uniform composition and physical properties in all parts of its volume.</li>
                <li>• <strong>Solvent Authority:</strong> The solvent is present in the largest quantity and dictates whether the solution exists as a gas, liquid, or solid.</li>
                <li>• <strong>Binary Restriction:</strong> CBSE Class 12 focuses strictly on binary solutions (two components: one solute, one solvent).</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="type-h4 font-bold text-black flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>CBSE Board Exam Alerts</span>
              </h4>
              <ul className="text-xs sm:text-sm text-[#555555] space-y-2">
                <li>• <strong>Air is a Solution:</strong> Air is a gaseous solution with Nitrogen ($N_2$) as the solvent, not a heterogeneous mixture.</li>
                <li>• <strong>Alloys are Solutions:</strong> Solid alloys (e.g. 22-carat gold, brass) are true solid solutions because metal atoms occupy crystal lattice positions uniformly.</li>
                <li>• <strong>Hydrogen in Palladium:</strong> A classic interstitial solid solution where tiny gas atoms fit into metal lattice voids.</li>
              </ul>
            </div>
          </div>

          {/* Quick Navigation Footer */}
          <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/chemistry/solutions"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#555555] hover:text-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
              <span>Back to Chapter 1 Overview</span>
            </Link>

            <Link
              href="/chemistry/solutions/colligative-properties"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-2xs"
            >
              <span>Next Topic: Colligative Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
