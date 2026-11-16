"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  Sparkles,
  FlaskConical,
  Droplets,
  Scale,
  Beaker,
  Thermometer,
} from "lucide-react";
import { IntroductionQuiz } from "./introduction-quiz";

export function IntroductionToSolutionsLesson() {
  return (
    <div className="w-full space-y-10 sm:space-y-12">
      {/* ===================================================================== */}
      {/* 1. SOLUTION */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>1. Solution</span>
        </h2>

        {/* Primary Definition Card */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A <strong>solution</strong> is a homogeneous mixture of two or more substances in which the solute is uniformly dispersed at the molecular or ionic level within the solvent.
          </p>
          <div className="p-3.5 bg-red-50/50 border border-red-100 rounded-xl text-xs sm:text-sm text-[#444444]">
            A solution can contain more than one solute, but the solvent must be unique.
          </div>
        </div>

        {/* Examples and Characteristics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Examples */}
          <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>Examples</span>
            </h4>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1.5 list-disc list-inside">
              <li>Sugar dissolved in water.</li>
              <li>Salt dissolved in water.</li>
              <li>Ethanol mixed with water.</li>
              <li>Air (mixture of gases).</li>
            </ul>
          </div>

          {/* Characteristics */}
          <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Characteristics of a Solution</span>
            </h4>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1.5 list-disc list-inside">
              <li>A solution is a homogeneous mixture.</li>
              <li>It contains two or more substances.</li>
              <li>The solute is uniformly distributed throughout the solvent.</li>
              <li>The components are mixed at the molecular or ionic level.</li>
              <li>A solution can contain more than one solute.</li>
            </ul>
          </div>
        </div>

        {/* Visual Diagram: Formation of a Solution */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#555555] pb-2 border-b border-[#F0F0F0]">
            <span className="flex items-center gap-1.5 font-bold text-black uppercase tracking-wider text-[11px]">
              <Sparkles className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>Visual Concept: Formation of a Solution</span>
            </span>
            <span className="text-[#888888] text-[11px] font-mono">Solute + Solvent = Solution</span>
          </div>
          <div className="flex justify-center bg-[#F9FAFB] rounded-xl p-3 sm:p-5 border border-[#F0F0F0] overflow-hidden">
            <Image
              src="/images/chemistry/introduction-to-solutions/solute-solvent-solution.jpg"
              alt="Solubility diagram: Solute (sugar cube) on spoon + Solvent (water) dissolving to form Solution (sweet water)"
              width={766}
              height={535}
              className="w-full max-w-lg h-auto rounded-lg object-contain shadow-2xs"
              priority
            />
          </div>
          <p className="text-center text-xs text-[#555555] leading-relaxed">
            <strong className="text-black">Figure 1.1:</strong> When a solute (sugar) is added to a solvent (water) and dissolves completely, a uniform, single-phase solution (sweet water) is produced.
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. HOMOGENEOUS MIXTURE */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>2. Homogeneous Mixture</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A mixture that has a uniform composition throughout is called a <strong>homogeneous mixture</strong>.
          </p>
          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
            In a homogeneous mixture, all the components are evenly distributed. Every portion of the mixture has the same composition.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
          <h4 className="text-xs font-bold text-black uppercase tracking-wider">
            Examples:
          </h4>
          <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside">
            <li>Salt dissolved in water.</li>
            <li>Sugar dissolved in water.</li>
            <li>Air.</li>
            <li>Ethanol mixed with water.</li>
          </ul>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. HETEROGENEOUS MIXTURE */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>3. Heterogeneous Mixture</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A mixture in which the composition is not uniform throughout is called a <strong>heterogeneous mixture</strong>.
          </p>
          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
            In a heterogeneous mixture, the components are not evenly distributed. Different portions may have different compositions.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
          <h4 className="text-xs font-bold text-black uppercase tracking-wider">
            Examples:
          </h4>
          <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside">
            <li>Oil and water.</li>
            <li>Sand and water.</li>
            <li>Soil.</li>
          </ul>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. DIFFERENCE BETWEEN HOMOGENEOUS AND HETEROGENEOUS MIXTURES */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>4. Difference Between Homogeneous and Heterogeneous Mixtures</span>
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-[#E5E5E5] bg-white shadow-xs">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-xs font-semibold text-[#555555] uppercase tracking-wider">
                <th className="py-3.5 px-5">Homogeneous mixture</th>
                <th className="py-3.5 px-5">Heterogeneous mixture</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5] text-[#333333]">
              <tr>
                <td className="py-3.5 px-5">Composition is uniform throughout.</td>
                <td className="py-3.5 px-5">Composition is not uniform throughout.</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5">Components are evenly distributed.</td>
                <td className="py-3.5 px-5">Components are not evenly distributed.</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5">Usually consists of a single phase.</td>
                <td className="py-3.5 px-5">May consist of two or more phases.</td>
              </tr>
              <tr className="bg-slate-50/50">
                <td className="py-3.5 px-5 font-medium">
                  <strong>Example:</strong> Salt water.
                </td>
                <td className="py-3.5 px-5 font-medium">
                  <strong>Example:</strong> Oil and water.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Visual Diagram: Classification of Mixtures */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#555555] pb-2 border-b border-[#F0F0F0]">
            <span className="flex items-center gap-1.5 font-bold text-black uppercase tracking-wider text-[11px]">
              <Layers className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>Classification of Mixtures: Particle Distribution</span>
            </span>
            <span className="text-[#888888] text-[11px]">Homogeneous vs Heterogeneous</span>
          </div>
          <div className="flex justify-center bg-[#F9FAFB] rounded-xl p-3 sm:p-5 border border-[#F0F0F0] overflow-hidden">
            <Image
              src="/images/chemistry/introduction-to-solutions/homogeneous-vs-heterogeneous-mixtures.jpg"
              alt="Classification of mixtures: Homogeneous mixtures (rock salt solution) vs Heterogeneous mixtures (water and sand, water and oil, fog/foam, milk)"
              width={767}
              height={405}
              className="w-full max-w-xl h-auto rounded-lg object-contain shadow-2xs"
              loading="eager"
            />
          </div>
          <p className="text-center text-xs text-[#555555] leading-relaxed">
            <strong className="text-black">Figure 1.2:</strong> Visual comparison of particle distribution in homogeneous mixtures (e.g., rock salt in water with uniform distribution) versus heterogeneous mixtures (e.g., sand in water, oil in water, foam, and milk with non-uniform distribution).
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. SOLUTE */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>5. Solute</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            The substance that is dissolved in a solvent to form a solution is called the <strong>solute</strong>. It is generally present in a smaller amount.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Examples:
            </h4>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside">
              <li>Sugar in sugar solution.</li>
              <li>Salt in salt solution.</li>
              <li>Glucose in glucose solution.</li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Characteristics:
            </h4>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside">
              <li>It is the substance that gets dissolved.</li>
              <li>It is generally present in a smaller amount than the solvent.</li>
              <li>More than one solute can be present in a solution.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. SOLVENT */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>6. Solvent</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            The substance that dissolves the solute and determines the physical state of the solution is called the <strong>solvent</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Examples:
            </h4>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside">
              <li>Water in sugar solution.</li>
              <li>Water in salt solution.</li>
              <li>Water in glucose solution.</li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Characteristics:
            </h4>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside">
              <li>It acts as the medium in which the solute dissolves.</li>
              <li>It generally exists in a larger amount.</li>
              <li>It determines the physical state of the solution.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. SOLUTE, SOLVENT AND SOLUTION */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>7. Solute, Solvent and Solution</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-4">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            Consider a glass containing water. When sugar is added and stirred, the sugar dissolves in the water.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div className="p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]">
              <strong className="text-black block text-xs uppercase text-[#C0222E]">Solute:</strong>
              <span className="text-[#333333] font-medium">Sugar</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]">
              <strong className="text-black block text-xs uppercase text-[#C0222E]">Solvent:</strong>
              <span className="text-[#333333] font-medium">Water</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]">
              <strong className="text-black block text-xs uppercase text-[#C0222E]">Solution:</strong>
              <span className="text-[#333333] font-medium">Sugar solution</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] text-center">
            <span className="font-mono text-sm sm:text-base font-bold text-[#C0222E]">
              Solute + Solvent = Solution
            </span>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. CONCENTRATED SOLUTION */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>8. Concentrated Solution</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-4">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A solution containing a relatively large amount of dissolved solute is called a <strong>concentrated solution</strong>.
          </p>

          <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Example:
            </h4>
            <p className="text-xs sm:text-sm text-[#444444]">
              Consider two glasses containing equal amounts of water.
            </p>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside pl-1">
              <li>Glass A contains 2 spoons of sugar.</li>
              <li>Glass B contains 5 spoons of sugar.</li>
            </ul>
            <p className="text-xs sm:text-sm text-[#333333] pt-1.5 border-t border-[#EAEAEA] font-medium">
              Assuming all the sugar dissolves, Glass B has a higher concentration than Glass A.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 9. CONCENTRATION OF A SOLUTION */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>9. Concentration of a Solution</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-4">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            The amount of solute present in a solution is called the <strong>concentration of the solution</strong>.
          </p>
          <p className="text-xs sm:text-sm text-[#555555]">
            Concentration indicates how much solute is present in a given amount of solution.
          </p>

          <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Example:
            </h4>
            <p className="text-xs sm:text-sm text-[#444444]">
              Consider two solutions:
            </p>
            <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside pl-1">
              <li>Solution A: 5 g of sugar in 100 mL of solution.</li>
              <li>Solution B: 15 g of sugar in 100 mL of solution.</li>
            </ul>
            <p className="text-xs sm:text-sm text-[#333333] pt-1.5 border-t border-[#EAEAEA] font-medium">
              Solution B has a higher concentration because it contains more sugar in the same volume of solution.
            </p>
          </div>
        </div>

        {/* Visual Diagram: Dilute and Concentrated Solutions */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#555555] pb-2 border-b border-[#F0F0F0]">
            <span className="flex items-center gap-1.5 font-bold text-black uppercase tracking-wider text-[11px]">
              <Beaker className="w-3.5 h-3.5 text-[#C0222E]" />
              <span>Visualizing Concentration: Dilute vs. Concentrated</span>
            </span>
            <span className="text-[#888888] text-[11px]">Solute-to-Solvent Ratio</span>
          </div>
          <div className="flex justify-center bg-[#F9FAFB] rounded-xl p-3 sm:p-5 border border-[#F0F0F0] overflow-hidden">
            <Image
              src="/images/chemistry/introduction-to-solutions/dilute-vs-concentrated-solutions.jpg"
              alt="Comparison of dilute and concentrated solutions: Dilute solution with less solute in more solvent vs Concentrated solution with more solute in less solvent"
              width={767}
              height={532}
              className="w-full max-w-lg h-auto rounded-lg object-contain shadow-2xs"
              loading="eager"
            />
          </div>
          <p className="text-center text-xs text-[#555555] leading-relaxed">
            <strong className="text-black">Figure 1.3:</strong> Dilute solution (left) has a lower concentration with less solute dissolved in more solvent, whereas a concentrated solution (right) has a higher concentration with more solute dissolved in less solvent.
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 10. CONCENTRATION TERMS */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>10. Concentration Terms</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-2">
          <p className="text-sm sm:text-base text-[#222222]">
            Concentration can be expressed in different ways.
          </p>
          <p className="text-xs sm:text-sm text-[#555555]">
            These terms are classified into two groups:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* A. Volume-Related Terms */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Thermometer className="w-4 h-4" />
              <span>A. Volume-Related Terms (Temperature Dependent)</span>
            </div>
            <p className="text-xs text-[#555555]">
              These terms involve volume measurements.
            </p>
            <ol className="text-xs sm:text-sm text-[#333333] space-y-1.5 list-decimal list-inside font-medium">
              <li>Percentage by volume (V/V %)</li>
              <li>Weight by volume (W/V %)</li>
              <li>Molarity (M)</li>
              <li>Normality (N)</li>
            </ol>
          </div>

          {/* B. Mass-Related Terms */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
              <Scale className="w-4 h-4" />
              <span>B. Mass-Related Terms (Temperature Independent)</span>
            </div>
            <p className="text-xs text-[#555555]">
              These terms involve mass-based measurements.
            </p>
            <ol className="text-xs sm:text-sm text-[#333333] space-y-1.5 list-decimal list-inside font-medium">
              <li>Weight by weight (W/W %)</li>
              <li>Mole fraction</li>
              <li>Molality (m)</li>
              <li>PPM (Parts Per Million)</li>
              <li>PPB (Parts Per Billion)</li>
            </ol>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-[#444444]">
          The mathematical expressions and calculations of these concentration terms are discussed in the topic{" "}
          <Link
            href="/chemistry/solutions/types-of-solutions"
            className="font-bold text-[#C0222E] hover:underline"
          >
            Concentration of Solutions
          </Link>
          .
        </div>
      </section>

      {/* ===================================================================== */}
      {/* IMPORTANT POINTS TO REMEMBER */}
      {/* ===================================================================== */}
      <section className="space-y-4 pt-4 border-t border-[#E5E5E5]">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>Important Points to Remember</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
          <ol className="text-xs sm:text-sm text-[#333333] space-y-2 list-decimal list-inside leading-relaxed">
            <li>A solution is a homogeneous mixture of two or more substances.</li>
            <li>The substance that gets dissolved is called the solute.</li>
            <li>The substance that dissolves the solute is called the solvent.</li>
            <li>The solvent determines the physical state of the solution.</li>
            <li>A solution can contain more than one solute.</li>
            <li>Homogeneous mixtures have uniform composition.</li>
            <li>Heterogeneous mixtures have non-uniform composition.</li>
            <li>Concentration represents the amount of solute present in a solution.</li>
            <li>Concentration terms are classified into volume-related and mass-related terms.</li>
          </ol>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* PRACTICE QUESTIONS – 10 ONE-MARK MCQS */}
      {/* ===================================================================== */}
      <section className="space-y-4 pt-4 border-t border-[#E5E5E5]">
        <IntroductionQuiz />
      </section>

      {/* ===================================================================== */}
      {/* BOTTOM NAVIGATION FOOTER */}
      {/* ===================================================================== */}
      <section className="pt-6 border-t border-[#E5E5E5]">
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/chemistry/solutions"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#555555] hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
            <span>Back to Chapter 1 Overview</span>
          </Link>

          <Link
            href="/chemistry/solutions/types-of-solutions"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-2xs"
          >
            <span>Next Topic: Types of Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
