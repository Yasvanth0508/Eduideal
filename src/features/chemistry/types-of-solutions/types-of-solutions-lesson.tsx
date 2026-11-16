"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  FlaskConical,
  Atom,
  CheckCircle2,
  Sparkles,
  Wind,
  Droplets,
  Box,
} from "lucide-react";
import { SolutionsClassifier } from "./solutions-classifier";
import { TypesOfSolutionsQuiz } from "./types-of-solutions-quiz";

export function TypesOfSolutionsLesson() {
  return (
    <div className="w-full space-y-10 sm:space-y-12">
      {/* ===================================================================== */}
      {/* 1. TYPES OF SOLUTIONS BASED ON PHYSICAL STATES */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>1. Types of Solutions Based on Physical States</span>
        </h2>

        {/* Primary Classification Card */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            Solutions are classified into three main types based on the physical state of the solvent:
          </p>
          <ol className="text-xs sm:text-sm text-[#333333] space-y-1.5 list-decimal list-inside font-medium pl-1">
            <li>Solid solutions</li>
            <li>Liquid solutions</li>
            <li>Gaseous solutions</li>
          </ol>
          <div className="p-3.5 bg-red-50/50 border border-red-100 rounded-xl text-xs sm:text-sm text-[#444444]">
            <strong>Core Principle:</strong> The physical state of the solvent determines the physical state of the solution.
          </div>
          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed pt-1">
            The solute can be present in three physical states:
          </p>
          <ul className="text-xs sm:text-sm text-[#444444] space-y-1 list-disc list-inside pl-1">
            <li>Solid</li>
            <li>Liquid</li>
            <li>Gas</li>
          </ul>
          <p className="text-xs sm:text-sm text-[#222222] font-semibold pt-2 border-t border-[#F0F0F0]">
            Therefore, there are nine possible combinations of solute and solvent.
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. SOLID SOLUTIONS */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>2. Solid Solutions</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A <strong>solid solution</strong> is a solution in which the solvent is solid. The solute can be solid, liquid or gas.
          </p>
          <p className="text-xs sm:text-sm text-[#555555]">
            There are three types of solid solutions:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* A. Solid in Solid */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Box className="w-4 h-4" />
              <span>A. Solid in Solid</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A solid solute is dissolved in a solid solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Copper dissolved in gold.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Copper</strong></div>
                <div>• Solvent: <strong>Gold</strong></div>
              </div>
            </div>
          </div>

          {/* B. Liquid in Solid */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Droplets className="w-4 h-4" />
              <span>B. Liquid in Solid</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A liquid solute is dissolved in a solid solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Amalgam of mercury with sodium.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Mercury</strong></div>
                <div>• Solvent: <strong>Sodium</strong></div>
              </div>
            </div>
          </div>

          {/* C. Gas in Solid */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Wind className="w-4 h-4" />
              <span>C. Gas in Solid</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A gaseous solute is dissolved in a solid solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Hydrogen dissolved in palladium.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Hydrogen</strong></div>
                <div>• Solvent: <strong>Palladium</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. LIQUID SOLUTIONS */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>3. Liquid Solutions</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A <strong>liquid solution</strong> is a solution in which the solvent is liquid. The solute can be solid, liquid or gas.
          </p>
          <p className="text-xs sm:text-sm text-[#555555]">
            There are three types of liquid solutions:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* A. Solid in Liquid */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Box className="w-4 h-4" />
              <span>A. Solid in Liquid</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A solid solute is dissolved in a liquid solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Glucose dissolved in water.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Glucose</strong></div>
                <div>• Solvent: <strong>Water</strong></div>
              </div>
              <div className="pt-2 border-t border-[#F0F0F0] text-[#555555]">
                <span className="font-semibold text-black block">Other examples:</span>
                <div>• Salt dissolved in water.</div>
                <div>• Sugar dissolved in water.</div>
              </div>
            </div>
          </div>

          {/* B. Liquid in Liquid */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Droplets className="w-4 h-4" />
              <span>B. Liquid in Liquid</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A liquid solute is dissolved in a liquid solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Ethanol dissolved in water.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Ethanol</strong></div>
                <div>• Solvent: <strong>Water</strong></div>
              </div>
              <div className="pt-2 border-t border-[#F0F0F0] text-[#555555]">
                <span className="font-semibold text-black block">Other example:</span>
                <div>• Acetone mixed with water.</div>
              </div>
            </div>
          </div>

          {/* C. Gas in Liquid */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Wind className="w-4 h-4" />
              <span>C. Gas in Liquid</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A gaseous solute is dissolved in a liquid solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Oxygen dissolved in water.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Oxygen</strong></div>
                <div>• Solvent: <strong>Water</strong></div>
              </div>
              <div className="pt-2 border-t border-[#F0F0F0] p-2 bg-emerald-50/60 rounded-lg text-emerald-900 font-medium">
                <strong>Importance:</strong> Dissolved oxygen in water is essential for the survival of aquatic organisms.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. GASEOUS SOLUTIONS */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>4. Gaseous Solutions</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-3">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A <strong>gaseous solution</strong> is a solution in which the solvent is gas. The solute can be solid, liquid or gas.
          </p>
          <p className="text-xs sm:text-sm text-[#555555]">
            There are three types of gaseous solutions:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* A. Gas in Gas */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Wind className="w-4 h-4" />
              <span>A. Gas in Gas</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A gaseous solute is mixed with a gaseous solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Oxygen mixed with nitrogen.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Oxygen</strong></div>
                <div>• Solvent: <strong>Nitrogen</strong></div>
              </div>
            </div>
          </div>

          {/* B. Liquid in Gas */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Droplets className="w-4 h-4" />
              <span>B. Liquid in Gas</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A liquid solute is mixed with a gaseous solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Chloroform mixed with nitrogen gas.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Chloroform</strong></div>
                <div>• Solvent: <strong>Nitrogen</strong></div>
              </div>
            </div>
          </div>

          {/* C. Solid in Gas */}
          <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C0222E] uppercase tracking-wider">
              <Box className="w-4 h-4" />
              <span>C. Solid in Gas</span>
            </div>
            <p className="text-xs sm:text-sm text-[#444444]">
              A solid solute is mixed with a gaseous solvent.
            </p>
            <div className="p-3 bg-white rounded-xl border border-[#EDEDED] space-y-1 text-xs">
              <span className="font-semibold text-black block">Example:</span>
              <p className="text-[#333333]">Camphor mixed with nitrogen gas.</p>
              <div className="pt-1.5 border-t border-[#F0F0F0] text-[#666666] space-y-0.5">
                <div>• Solute: <strong>Camphor</strong></div>
                <div>• Solvent: <strong>Nitrogen</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. COMPLETE CLASSIFICATION OF NINE TYPES OF SOLUTIONS */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>5. Complete Classification of Nine Types of Solutions</span>
        </h2>

        {/* Master Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#E5E5E5] bg-white shadow-xs">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-xs font-semibold text-[#555555] uppercase tracking-wider">
                <th className="py-3.5 px-5">Type of solution</th>
                <th className="py-3.5 px-5">Solute</th>
                <th className="py-3.5 px-5">Solvent</th>
                <th className="py-3.5 px-5">Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5] text-[#333333]">
              {/* Gaseous Solutions */}
              <tr className="hover:bg-slate-50/50">
                <td className="py-3.5 px-5 font-semibold text-black">Gas in gas</td>
                <td className="py-3.5 px-5">Gas</td>
                <td className="py-3.5 px-5">Gas</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Oxygen in nitrogen</td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="py-3.5 px-5 font-semibold text-black">Liquid in gas</td>
                <td className="py-3.5 px-5">Liquid</td>
                <td className="py-3.5 px-5">Gas</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Chloroform in nitrogen</td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="py-3.5 px-5 font-semibold text-black">Solid in gas</td>
                <td className="py-3.5 px-5">Solid</td>
                <td className="py-3.5 px-5">Gas</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Camphor in nitrogen</td>
              </tr>

              {/* Liquid Solutions */}
              <tr className="hover:bg-slate-50/50 bg-slate-50/30">
                <td className="py-3.5 px-5 font-semibold text-black">Gas in liquid</td>
                <td className="py-3.5 px-5">Gas</td>
                <td className="py-3.5 px-5">Liquid</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Oxygen in water</td>
              </tr>
              <tr className="hover:bg-slate-50/50 bg-slate-50/30">
                <td className="py-3.5 px-5 font-semibold text-black">Liquid in liquid</td>
                <td className="py-3.5 px-5">Liquid</td>
                <td className="py-3.5 px-5">Liquid</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Ethanol in water</td>
              </tr>
              <tr className="hover:bg-slate-50/50 bg-slate-50/30">
                <td className="py-3.5 px-5 font-semibold text-black">Solid in liquid</td>
                <td className="py-3.5 px-5">Solid</td>
                <td className="py-3.5 px-5">Liquid</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Glucose in water</td>
              </tr>

              {/* Solid Solutions */}
              <tr className="hover:bg-slate-50/50">
                <td className="py-3.5 px-5 font-semibold text-black">Gas in solid</td>
                <td className="py-3.5 px-5">Gas</td>
                <td className="py-3.5 px-5">Solid</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Hydrogen in palladium</td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="py-3.5 px-5 font-semibold text-black">Liquid in solid</td>
                <td className="py-3.5 px-5">Liquid</td>
                <td className="py-3.5 px-5">Solid</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Mercury with sodium</td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="py-3.5 px-5 font-semibold text-black">Solid in solid</td>
                <td className="py-3.5 px-5">Solid</td>
                <td className="py-3.5 px-5">Solid</td>
                <td className="py-3.5 px-5 font-medium text-[#C0222E]">Copper in gold</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ===================================================================== */}
        {/* INTERACTIVE WIDGET: SOLUTIONS CLASSIFIER */}
        {/* ===================================================================== */}
        <div className="pt-4">
          <SolutionsClassifier />
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. BINARY SOLUTION */}
      {/* ===================================================================== */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C0222E] rounded-full inline-block" />
          <span>6. Binary Solution</span>
        </h2>

        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs space-y-4">
          <p className="text-sm sm:text-base text-[#222222] leading-relaxed">
            A <strong>binary solution</strong> is a solution that contains only two components: one solute and one solvent.
          </p>

          {/* Example Box */}
          <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Example:
            </h4>
            <p className="text-xs sm:text-sm text-[#333333] font-medium">
              Sugar dissolved in water.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm pt-2">
              <div className="p-3 rounded-lg bg-white border border-[#E5E5E5]">
                <strong className="text-black block text-xs uppercase text-[#C0222E]">Solute:</strong>
                <span className="text-[#333333]">Sugar</span>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#E5E5E5]">
                <strong className="text-black block text-xs uppercase text-[#C0222E]">Solvent:</strong>
                <span className="text-[#333333]">Water</span>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#E5E5E5]">
                <strong className="text-black block text-xs uppercase text-[#C0222E]">Solution:</strong>
                <span className="text-[#333333]">Sugar solution (Binary solution)</span>
              </div>
            </div>
          </div>

          {/* Characteristics */}
          <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] space-y-2">
            <h4 className="text-xs font-bold text-black uppercase tracking-wider">
              Characteristics:
            </h4>
            <ol className="text-xs sm:text-sm text-[#444444] space-y-1.5 list-decimal list-inside pl-1">
              <li>It contains only two components.</li>
              <li>One component acts as the solute.</li>
              <li>The other component acts as the solvent.</li>
            </ol>
          </div>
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
          <ol className="text-xs sm:text-sm text-[#333333] space-y-2 list-decimal list-inside leading-relaxed font-medium">
            <li>Solutions are classified into three types based on the physical state of the solvent.</li>
            <li>Solid solutions have solid solvents.</li>
            <li>Liquid solutions have liquid solvents.</li>
            <li>Gaseous solutions have gaseous solvents.</li>
            <li>Each type of solution can contain a solid, liquid or gaseous solute.</li>
            <li>There are nine possible combinations of solute and solvent.</li>
            <li>Hydrogen dissolved in palladium is an example of gas in solid.</li>
            <li>Oxygen dissolved in water is an example of gas in liquid.</li>
            <li>Chloroform mixed with nitrogen is an example of liquid in gas.</li>
            <li>Camphor mixed with nitrogen is an example of solid in gas.</li>
            <li>A binary solution contains only two components.</li>
          </ol>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ONE-MARK ASSESSMENT – MULTIPLE CHOICE QUESTIONS */}
      {/* ===================================================================== */}
      <section className="space-y-4 pt-4 border-t border-[#E5E5E5]">
        <TypesOfSolutionsQuiz />
      </section>

      {/* ===================================================================== */}
      {/* BOTTOM NAVIGATION FOOTER */}
      {/* ===================================================================== */}
      <section className="pt-6 border-t border-[#E5E5E5]">
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/chemistry/solutions/introduction-to-solutions"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#555555] hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
            <span>Previous: Topic 1 – Introduction to Solutions</span>
          </Link>

          <Link
            href="/chemistry/solutions/concentration-of-solutions"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs bg-[#C0222E] text-white hover:bg-[#a61a24] transition-all inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-2xs"
          >
            <span>Next Topic: Expressing Concentration of Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
