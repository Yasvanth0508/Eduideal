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
import { PistonCompressionSimulation3D } from "./components/piston-compression-simulation-3d";
import { HenrysLawCalculator } from "./components/henrys-law-calculator";
import { HenrysLawGraph } from "./components/henrys-law-graph";
import { HenrysLawTableViewer } from "./components/henrys-law-table-viewer";
import { SodaBottleSimulation3D } from "./components/soda-bottle-simulation-3d";
import { ScubaBendsSimulation3D } from "./components/scuba-bends-simulation-3d";
import { DivingGasMixtureCard } from "./components/diving-gas-mixture-card";
import { AltitudeAnoxiaSimulation3D } from "./components/altitude-anoxia-simulation-3d";
import { TemperatureGasSolubilitySimulation } from "./components/temperature-gas-solubility-simulation";
import { NumericalPractice } from "./components/numerical-practice";
import { QuickAssessment } from "./quick-assessment";
import {
  Droplets,
  Wind,
  Gauge,
  Thermometer,
  ShieldAlert,
  Mountain,
  Fish,
  Waves,
  Sparkles,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Info,
} from "lucide-react";

export function HenrysLawLesson() {
  return (
    <article className="space-y-8 sm:space-y-10 text-slate-800 leading-relaxed max-w-5xl mx-auto w-full">
      {/* ============================================================== */}
      {/* 1. LESSON HEADER & METADATA */}
      {/* ============================================================== */}
      <header className="space-y-3 pb-6 border-b border-[#E5E5E5]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-[#C0222E] border border-red-100">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C0222E]" />
            NCERT Section 1.3.2
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            CBSE Class 12 Chemistry
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            Chapter 1: Solutions
          </span>
        </div>

        <LessonTitle className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          1.3.2 Solubility of a Gas in a Liquid &amp; Henry&apos;s Law
        </LessonTitle>

        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Explore how gases dissolve in liquids: examine how pressure compresses vapour to increase solubility according to Henry&apos;s law (<MathFormula expression="p = K_{\text{H}} \cdot x" display={false} />), analyze real-world applications in carbonated beverages, scuba diving decompression sickness, and high-altitude anoxia, and discover why gas solubility strictly decreases with rising temperature.
        </p>
      </header>

      {/* ============================================================== */}
      {/* 2. INTRODUCTION & SCIENTIFIC REFERENCE PHOTOGRAPHS */}
      {/* ============================================================== */}
      <section className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-[62fr_38fr] gap-6 items-center">
          {/* Introductory Theory */}
          <div className="space-y-3">
            <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
              Solubility of a Gas in a Liquid
            </SectionTitle>

            <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              Many gases dissolve in water. Oxygen dissolves only to a small extent in water. It is this dissolved oxygen that sustains all aquatic life. On the other hand, hydrogen chloride gas (<MathFormula expression="\text{HCl}" display={false} />) is highly soluble in water because of strong polar-polar and ionic hydration interactions.
            </BodyParagraph>

            <div className="p-4 bg-slate-50 border-l-4 border-[#C0222E] rounded-r-xl space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E] block">
                Two Primary Governing Parameters
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900">
                The solubility of gases in liquids is greatly affected by two physical parameters:
              </p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside pt-1">
                <li>
                  <strong>Pressure:</strong> Gas solubility generally increases with increase of pressure.
                </li>
                <li>
                  <strong>Temperature:</strong> Gas solubility generally decreases with increase of temperature.
                </li>
              </ul>
            </div>
          </div>

          {/* Reference Illustration: Aquatic Dissolved Oxygen Environment */}
          <div className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 text-center">
            <div className="w-full h-44 bg-gradient-to-b from-sky-100 to-blue-200 rounded-xl border border-sky-300 relative flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 200 140" className="w-full h-full">
                {/* Surface */}
                <line x1="0" y1="20" x2="200" y2="20" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 2" />
                <text x="100" y="14" textAnchor="middle" className="text-[8px] fill-sky-800 font-bold">
                  Atmospheric Air Interface
                </text>
                {/* Dissolved O2 particles */}
                {Array.from({ length: 16 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={25 + (i % 4) * 45 + (i % 2) * 12}
                    cy={38 + Math.floor(i / 4) * 22}
                    r="4"
                    fill="#0284C7"
                    opacity="0.8"
                  />
                ))}
                {/* Fish silhouette */}
                <path
                  d="M 120 70 Q 150 55 170 70 Q 150 85 120 70 Z M 170 70 L 185 60 L 185 80 Z"
                  fill="#0369A1"
                  opacity="0.85"
                />
                <circle cx="132" cy="67" r="1.5" fill="#FFFFFF" />
              </svg>
            </div>
            <CaptionText className="text-[11px] text-slate-500">
              Scientific Reference: Dissolved oxygen (<MathFormula expression="\approx 5\text{--}9\text{ mg/L}" display={false} />) sustained by atmospheric equilibrium keeps marine life alive.
            </CaptionText>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. FIGURE 1.1: EFFECT OF PRESSURE ON GAS SOLUBILITY (3D) */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Effect of Pressure on Gas Solubility
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
            For solution of gases in a solvent, consider a system as shown in NCERT Figure 1.1. The lower part is solution and the upper part is a gaseous system at pressure <MathFormula expression="p" display={false} /> and temperature <MathFormula expression="T" display={false} />. Assume this system to be in a state of dynamic equilibrium; under these conditions, the rate of gaseous particles entering and leaving the solution phase is identical.
          </BodyParagraph>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
            Now increase the pressure over the solution phase by compressing the gas to a smaller volume [Fig. 1.1 (b)]. This increases the number of gaseous particles per unit volume over the solution and also the rate at which gaseous particles strike the surface to enter it. The solubility of the gas increases until a new dynamic equilibrium is established.
          </BodyParagraph>
        </div>

        {/* 3D Interactive Simulation of Figure 1.1 */}
        <PistonCompressionSimulation3D />
      </section>

      {/* ============================================================== */}
      {/* 4. HENRY'S LAW FORMULA EXPLANATION */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Henry&apos;s Law Formulation
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
            Henry was the first to give a quantitative relation between pressure and solubility of a gas in a solvent, known as <strong>Henry&apos;s law</strong>. Dalton, a contemporary of Henry, also concluded independently that the solubility of a gas in a liquid solution is a function of the partial pressure of the gas.
          </BodyParagraph>
        </div>

        {/* Formal NCERT Statement Box */}
        <div className="p-5 bg-slate-50 border-l-4 border-[#C0222E] rounded-r-2xl space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#C0222E] block">
            NCERT Statement of Henry&apos;s Law
          </span>
          <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
            &ldquo;The solubility of a gas in a liquid is directly proportional to the partial pressure of the gas present above the surface of liquid or solution.&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            If we use the mole fraction of a gas in the solution as a measure of its solubility, then the most commonly used form of Henry&apos;s law states that:
          </p>
          <p className="text-xs sm:text-sm font-semibold text-slate-900 italic">
            &ldquo;The partial pressure of the gas in vapour phase (p) is proportional to the mole fraction of the gas (x) in the solution.&rdquo;
          </p>

          {/* Mathematical Formula Display */}
          <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-center font-mono text-base font-bold text-[#C0222E]">
            <MathFormula expression="p = K_{\text{H}} \cdot x \qquad (1.11)" display={true} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2">
            <div className="p-2.5 bg-white rounded-lg border border-slate-200">
              <span className="font-bold text-slate-900 block font-mono">p</span>
              <span className="text-[11px] text-slate-600">Partial pressure of the gas in vapour phase</span>
            </div>
            <div className="p-2.5 bg-white rounded-lg border border-slate-200">
              <span className="font-bold text-slate-900 block font-mono">K_H</span>
              <span className="text-[11px] text-slate-600">Henry&apos;s law constant (depends on gas &amp; temperature)</span>
            </div>
            <div className="p-2.5 bg-white rounded-lg border border-slate-200">
              <span className="font-bold text-slate-900 block font-mono">x</span>
              <span className="text-[11px] text-slate-600">Mole fraction of the dissolved gas in solution</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. MAIN INTERACTIVE WIDGET: HENRY'S LAW CALCULATOR */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <HenrysLawCalculator />
      </section>

      {/* ============================================================== */}
      {/* 6. FIGURE 1.2: INTERACTIVE HENRY'S LAW GRAPH */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <HenrysLawGraph />
      </section>

      {/* ============================================================== */}
      {/* 7. TABLE 1.2: HENRY'S LAW CONSTANTS REFERENCE */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <HenrysLawTableViewer />
      </section>

      {/* ============================================================== */}
      {/* 8. APPLICATION 1: SOFT DRINKS AND SODA WATER */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Application 1: Carbonated Soft Drinks &amp; Soda Water
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
            In industrial beverage manufacturing, bottling machines seal soft drinks and soda water under very high carbon dioxide partial pressure (<MathFormula expression="p \approx 3.5\text{--}4.0\text{ atm}" display={false} />). Under this high pressure, Henry&apos;s law forces large quantities of <MathFormula expression="\text{CO}_2" display={false} /> into the aqueous solution.
          </BodyParagraph>
        </div>

        <SodaBottleSimulation3D />
      </section>

      {/* ============================================================== */}
      {/* 9. APPLICATION 2: SCUBA DIVING AND BENDS */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Application 2: Scuba Diving &amp; Decompression Sickness (&apos;The Bends&apos;)
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
            Scuba divers must cope with high concentrations of dissolved gases while breathing air at high pressure underwater. Increased hydrostatic pressure increases the solubility of atmospheric gases in blood. When divers come towards the surface, the pressure gradually decreases. If the ascent is too rapid, the dissolved gases separate abruptly, forming bubbles of nitrogen in the blood. These bubbles occlude capillaries and create a painful, life-threatening medical condition known as <strong>bends</strong>.
          </BodyParagraph>
        </div>

        <ScubaBendsSimulation3D />

        {/* Application 2.1: Diving Gas Mixture */}
        <DivingGasMixtureCard />
      </section>

      {/* ============================================================== */}
      {/* 10. APPLICATION 3: HIGH ALTITUDE AND ANOXIA */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Application 3: High Altitude &amp; Anoxia
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
            At high altitudes, total atmospheric pressure is significantly less than that at ground level. Consequently, the partial pressure of oxygen (<MathFormula expression="p_{\text{O}_2}" display={false} />) is reduced. This leads to low concentrations of dissolved oxygen in the blood and tissues of mountaineers and residents of high-altitude regions. Low blood oxygen causes climbers to become weak and unable to think clearly, symptoms of a physiological condition known as <strong>anoxia</strong>.
          </BodyParagraph>
        </div>

        <AltitudeAnoxiaSimulation3D />
      </section>

      {/* ============================================================== */}
      {/* 11. EFFECT OF TEMPERATURE ON GAS SOLUBILITY */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div className="space-y-2">
          <SectionTitle className="text-xl sm:text-2xl font-bold text-slate-900">
            Effect of Temperature on Gas Solubility
          </SectionTitle>
          <BodyParagraph className="text-slate-700 text-xs sm:text-sm leading-relaxed">
            The solubility of gases in liquids decreases with rise in temperature. When dissolved, the gas molecules are present in the liquid phase; the dissolution process is considered similar to condensation, and heat is evolved (<MathFormula expression="\Delta_{\text{sol}} H < 0" display={false} />). Since dissolution is an exothermic process, it follows <strong>Le Chatelier&apos;s principle</strong>: increasing temperature shifts the equilibrium backward, decreasing gas solubility.
          </BodyParagraph>
        </div>

        <TemperatureGasSolubilitySimulation />
      </section>

      {/* ============================================================== */}
      {/* 12. IMPORTANT NCERT CONCLUSIONS & REVISION SUMMARY */}
      {/* ============================================================== */}
      <section className="p-5 sm:p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C0222E]" />
          <SectionTitle className="text-lg sm:text-xl font-bold text-slate-900">
            Important NCERT Section 1.3.2 Conclusions
          </SectionTitle>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">1. Dissolved Oxygen Sustains Life:</strong>
            Oxygen dissolves in water to a small extent, sustaining all aquatic life.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">2. Pressure Drives Gas Solubility:</strong>
            Gas solubility increases with applied partial pressure (Figure 1.1).
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">3. Henry&apos;s Law Formula:</strong>
            <MathFormula expression="p = K_{\text{H}} \cdot x" display={false} />, relating partial pressure to mole fraction.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">4. Significance of KH:</strong>
            Higher <MathFormula expression="K_{\text{H}}" display={false} /> corresponds to lower gas solubility at a given pressure.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">5. Gas Nature Dependency:</strong>
            Different gases have vastly different <MathFormula expression="K_{\text{H}}" display={false} /> values in the same solvent.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">6. Exothermic Dissolution:</strong>
            Dissolving gas releases heat (<MathFormula expression="\Delta_{\text{sol}} H < 0" display={false} />); heat shifts equilibrium to gas evolution.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">7. Cold Waters Preference:</strong>
            Aquatic species are more comfortable in cold waters because cold water holds more oxygen.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">8. Carbonated Beverages:</strong>
            Sealing under high <MathFormula expression="\text{CO}_2" display={false} /> pressure keeps soft drinks fizzy.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">9. Scuba Decompression &amp; Helium:</strong>
            Diving tanks use 11.7% He, 56.2% N2, 32.1% O2 to prevent the bends.
          </li>
          <li className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
            <strong className="text-slate-900 block">10. High-Altitude Anoxia:</strong>
            Low barometric pressure reduces <MathFormula expression="p_{\text{O}_2}" display={false} />, starving brain and tissues of oxygen.
          </li>
        </ul>
      </section>

      {/* ============================================================== */}
      {/* 13. NUMERICAL PROBLEMS & STUDENT PRACTICE */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <NumericalPractice />
      </section>

      {/* ============================================================== */}
      {/* 14. KNOWLEDGE CHECK & REVISION ASSESSMENT (Single Widget) */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <QuickAssessment />
      </section>

      {/* ============================================================== */}
      {/* 15. LESSON SUMMARY FOOTER */}
      {/* ============================================================== */}
      <footer className="p-4 bg-slate-100 rounded-xl border border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>NCERT Class 12 Chemistry • Unit 1: Solutions • Section 1.3.2 Solubility of a Gas in a Liquid</span>
        <span className="font-mono text-[11px] text-slate-500">Learnova Digital STEM Curriculum</span>
      </footer>
    </article>
  );
}
