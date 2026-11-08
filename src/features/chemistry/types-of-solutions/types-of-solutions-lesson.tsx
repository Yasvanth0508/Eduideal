"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import {
  SectionTitle,
  BodyParagraph,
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
      {/* 1. INTRODUCTION TO SOLUTIONS */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <SectionTitle>Introduction to Solutions</SectionTitle>

        {/* NCERT Direct Reference Definition */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#FAFAFA] border-l-4 border-l-[#C0222E] border border-[#E5E5E5] space-y-2">
          <div className="text-xs font-semibold text-[#C0222E] uppercase tracking-wider">
            NCERT Definition
          </div>
          <blockquote className="text-base sm:text-lg font-serif italic text-black leading-relaxed">
            &ldquo;Solutions are <strong>homogeneous mixtures</strong> of two or more than two components. By homogeneous mixture we mean that its <strong>composition and properties are uniform throughout the mixture</strong>.&rdquo;
          </blockquote>
          <div className="text-xs text-[#666666]">
            NCERT Class 12 Chemistry, Chapter 1 &ldquo;Solutions&rdquo;
          </div>
        </div>

        <BodyParagraph className="text-[#444444]">
          Most materials in nature are mixtures rather than pure chemical substances. Everyday examples of solutions include:
        </BodyParagraph>

        <ul className="text-sm text-[#444444] space-y-2 list-disc list-inside pl-1">
          <li>
            <strong>Atmospheric air:</strong> A homogeneous gaseous solution primarily composed of nitrogen (~78%), oxygen (~21%), carbon dioxide, and noble gases.
          </li>
          <li>
            <strong>Alloys:</strong> Solid solutions such as brass (copper and zinc) or bronze (copper and tin), where atoms of one metal substitute uniformly into the crystal lattice of another.
          </li>
          <li>
            <strong>Saline solution:</strong> 0.9% NaCl (w/v) dissolved in water, prepared to match the osmotic pressure of blood plasma.
          </li>
        </ul>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 2. SOLUTION FORMATION SIMULATOR */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-3">
        <SolutionSimulator />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 3. SOLUTE AND SOLVENT */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <SectionTitle>Solute and Solvent</SectionTitle>

        <BodyParagraph className="text-[#444444]">
          A solution consists of at least two components. In accordance with NCERT principles, the components are classified as either a <strong>solvent</strong> or a <strong>solute</strong>:
        </BodyParagraph>

        {/* Clean Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-[#E5E5E5]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-xs font-semibold text-[#555555] uppercase tracking-wider">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4">Solvent</th>
                <th className="py-3 px-4">Solute</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5] text-[#333333]">
              <tr>
                <td className="py-3 px-4 font-semibold text-black bg-[#FAFAFA]/50">Quantity</td>
                <td className="py-3 px-4">Component present in the largest quantity</td>
                <td className="py-3 px-4">One or more components present in lesser quantity</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-black bg-[#FAFAFA]/50">Physical State</td>
                <td className="py-3 px-4">Determines the physical state in which the solution exists</td>
                <td className="py-3 px-4">May be solid, liquid, or gas; dissolves in the solvent</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-black bg-[#FAFAFA]/50">Role in Mixture</td>
                <td className="py-3 px-4">Continuous medium that surrounds solute particles</td>
                <td className="py-3 px-4">Dispersed phase distributed uniformly at molecular/ionic scale</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-black bg-[#FAFAFA]/50">Example (Sugar in Water)</td>
                <td className="py-3 px-4">Water (liquid solvent, present in larger volume)</td>
                <td className="py-3 px-4">Cane sugar (C₁₂H₂₂O₁₁, solid solute that dissolves)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 4. SOLUTE VS SOLVENT CLASSIFICATION ACTIVITY */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-3">
        <SoluteSolventActivity />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 5. BINARY SOLUTIONS */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <SectionTitle>Binary Solutions</SectionTitle>

        <BodyParagraph className="text-[#444444]">
          A <strong>binary solution</strong> is a homogeneous mixture consisting of <strong>exactly two components</strong>: one solute and one solvent.
        </BodyParagraph>

        <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] text-sm text-[#333333] space-y-1.5">
          <div className="font-semibold text-black">
            Composition Rule:
          </div>
          <p className="text-xs sm:text-sm text-[#444444]">
            1 Solute + 1 Solvent = Binary Solution
          </p>
          <p className="text-xs text-[#555555] pt-1">
            Common examples: sodium chloride dissolved in water, glucose dissolved in water, and ethanol dissolved in water.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 6. TYPES OF SOLUTIONS (TABLE 1.1) */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4">
        <SectionTitle>Types of Solutions</SectionTitle>

        <BodyParagraph className="text-[#444444]">
          Depending on whether the solute and solvent are in the solid, liquid, or gaseous state, nine types of binary solutions are possible. The physical state of the solvent determines the physical state of the final solution.
        </BodyParagraph>

        <TypesTableExplorer />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 7. MOLECULAR PARTICLE EXPLORER */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-3">
        <Molecular3DExplorer />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 8. NINE TYPES OF SOLUTIONS 3D VISUALIZER */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-3">
        <NineTypes3DExplorer />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 9. SOLUTION CLASSIFICATION PRACTICE */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-3">
        <ClassificationGame />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 10. TOPIC MASTERY ASSESSMENT */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-3">
        <QuickAssessment />
      </section>

      {/* --------------------------------------------------------------------- */}
      {/* 11. SUMMARY & KEY TAKEAWAYS */}
      {/* --------------------------------------------------------------------- */}
      <section className="space-y-4 pt-3 border-t border-[#E5E5E5]">
        <SectionTitle>Summary & Key Takeaways</SectionTitle>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-black flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C0222E]" />
                <span>Foundational Principles</span>
              </h4>
              <ul className="text-xs sm:text-sm text-[#555555] space-y-2">
                <li>• <strong>Homogeneous Mixture:</strong> A solution has uniform composition and physical properties in all parts of its volume.</li>
                <li>• <strong>Solvent Authority:</strong> The solvent is present in the largest quantity and dictates whether the solution exists as a gas, liquid, or solid.</li>
                <li>• <strong>Binary Solution:</strong> Consists strictly of two components (one solute and one solvent).</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-black flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C0222E]" />
                <span>NCERT Exam Key Points</span>
              </h4>
              <ul className="text-xs sm:text-sm text-[#555555] space-y-2">
                <li>• <strong>Air is a Gaseous Solution:</strong> Nitrogen (N₂) is the solvent (~78%), and oxygen (O₂) is the solute (~21%).</li>
                <li>• <strong>Alloys are Solid Solutions:</strong> Brass (Cu + Zn) and 22-carat gold (Au + Cu) have uniform atomic dispersion in crystal lattices.</li>
                <li>• <strong>Hydrogen in Palladium:</strong> A classic interstitial solid solution where hydrogen gas dissolves in solid palladium metal.</li>
              </ul>
            </div>
          </div>

          {/* Navigation Footer */}
          <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/chemistry/solutions"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#555555] hover:text-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
              <span>Back to Chapter 1 Overview</span>
            </Link>

            <Link
              href="/chemistry/solutions/concentration-of-solutions"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-2xs"
            >
              <span>Next Topic: Expressing Concentration of Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
