import React from "react";
import { Section, M, Formula } from "./topic-ui";

function OxalateIonDiagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        Structure of the oxalate ion, <M tex="[\mathrm{C_2O_4}]^{2-}" />
      </p>
      <svg
        viewBox="0 0 320 140"
        className="w-full max-w-[320px]"
        role="img"
        aria-label="Structure of the oxalate ion C2O4 2-"
      >
        {/* Brackets */}
        <path d="M 35 18 L 22 18 L 22 122 L 35 122" fill="none" stroke="#404040" strokeWidth="1.5" />
        <path d="M 268 18 L 281 18 L 281 122 L 268 122" fill="none" stroke="#404040" strokeWidth="1.5" />
        <text x="288" y="28" fontSize="12" fontWeight="600" fill="#C0222E">
          2−
        </text>

        {/* C-C single bond */}
        <line x1="126" y1="70" x2="178" y2="70" stroke="#262626" strokeWidth="1.8" />
        <text x="115" y="75" textAnchor="middle" fontSize="14" fontWeight="600" fill="#262626">
          C
        </text>
        <text x="189" y="75" textAnchor="middle" fontSize="14" fontWeight="600" fill="#262626">
          C
        </text>

        {/* Left C=O (top) */}
        <line x1="106" y1="58" x2="78" y2="36" stroke="#262626" strokeWidth="1.6" />
        <line x1="102" y1="63" x2="74" y2="41" stroke="#262626" strokeWidth="1.6" />
        <text x="64" y="36" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O
        </text>

        {/* Left C-O- (bottom) */}
        <line x1="106" y1="80" x2="76" y2="102" stroke="#262626" strokeWidth="1.6" />
        <text x="64" y="112" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O⁻
        </text>

        {/* Right C=O (top) */}
        <line x1="198" y1="58" x2="226" y2="36" stroke="#262626" strokeWidth="1.6" />
        <line x1="202" y1="63" x2="230" y2="41" stroke="#262626" strokeWidth="1.6" />
        <text x="240" y="36" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O
        </text>

        {/* Right C-O- (bottom) */}
        <line x1="198" y1="80" x2="228" y2="102" stroke="#262626" strokeWidth="1.6" />
        <text x="240" y="112" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O⁻
        </text>
      </svg>
    </div>
  );
}

function CrO5Diagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        Structure of <M tex="\mathrm{CrO_5}" /> (butterfly structure)
      </p>
      <svg
        viewBox="0 0 280 155"
        className="w-full max-w-[280px]"
        role="img"
        aria-label="Butterfly structure of CrO5"
      >
        {/* Central Cr */}
        <text x="140" y="88" textAnchor="middle" fontSize="15" fontWeight="700" fill="#262626">
          Cr
        </text>

        {/* Terminal Cr=O */}
        <line x1="137" y1="70" x2="137" y2="34" stroke="#262626" strokeWidth="1.7" />
        <line x1="143" y1="70" x2="143" y2="34" stroke="#262626" strokeWidth="1.7" />
        <text x="140" y="26" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O
        </text>

        {/* Left peroxo ring */}
        <line x1="126" y1="80" x2="72" y2="62" stroke="#262626" strokeWidth="1.6" />
        <line x1="126" y1="90" x2="78" y2="122" stroke="#262626" strokeWidth="1.6" />
        <line x1="62" y1="70" x2="68" y2="114" stroke="#2563eb" strokeWidth="1.8" />
        <text x="60" y="64" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O
        </text>
        <text x="68" y="132" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O
        </text>

        {/* Right peroxo ring */}
        <line x1="154" y1="80" x2="208" y2="62" stroke="#262626" strokeWidth="1.6" />
        <line x1="154" y1="90" x2="202" y2="122" stroke="#262626" strokeWidth="1.6" />
        <line x1="218" y1="70" x2="212" y2="114" stroke="#2563eb" strokeWidth="1.8" />
        <text x="220" y="64" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O
        </text>
        <text x="212" y="132" textAnchor="middle" fontSize="14" fontWeight="600" fill="#C0222E">
          O
        </text>
      </svg>
    </div>
  );
}

export default function PreparationAndPropertiesOfKMnO4K2Cr2O7AndChromylChlorideTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={9} n={1} title="Potassium permanganate (KMnO₄)">
        <p className="font-semibold text-neutral-900">Preparation</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>(i) From pyrolusite in potassium manganate:</strong> The
            product is green.
          </li>
        </ul>
        <Formula
          expression={String.raw`2\mathrm{MnO_2} + 4\mathrm{KOH} + \mathrm{O_2} \xrightarrow{\Delta} 2\mathrm{K_2MnO_4} + 2\mathrm{H_2O}`}
        />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>
              (ii) Conversion of <M tex="\mathrm{K_2MnO_4}" /> into{" "}
              <M tex="\mathrm{KMnO_4}" />:
            </strong>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <strong>(a) Electrolytic oxidation:</strong> The product is
                purple.
              </li>
            </ul>
          </li>
        </ul>
        <Formula
          expression={String.raw`\begin{aligned}
\mathrm{K_2MnO_4} &\rightleftharpoons 2\mathrm{K}^+ + \mathrm{MnO_4^{2-}} \\
\mathrm{H_2O} &\rightleftharpoons \mathrm{H}^+ + \mathrm{OH}^- \\
\text{At the anode:}\quad \mathrm{MnO_4^{2-}} &\to \mathrm{MnO_4^-} + e^-
\end{aligned}`}
        />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>
              (b) Oxidation by <M tex="\mathrm{Cl_2}" />:
            </strong>
          </li>
        </ul>
        <Formula
          expression={String.raw`2\mathrm{K_2MnO_4} + \mathrm{Cl_2} \to 2\mathrm{KMnO_4} + 2\mathrm{KCl}`}
        />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>(c) Oxidation by ozone:</strong>
          </li>
        </ul>
        <Formula
          expression={String.raw`2\mathrm{K_2MnO_4} + \mathrm{O_3} + \mathrm{H_2O} \to 2\mathrm{KMnO_4} + 2\mathrm{KOH} + \mathrm{O_2}\uparrow`}
        />

        <p className="pt-2 font-semibold text-neutral-900">Properties</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Dark purple needle-like crystals with metallic lustre.</li>
          <li>Melting point: 523 K.</li>
          <li>
            Moderately soluble in <M tex="\mathrm{H_2O}" />.
          </li>
        </ul>
        <Formula
          expression={String.raw`\begin{aligned}
2\mathrm{KMnO_4} &\xrightarrow{\Delta} \mathrm{K_2MnO_4} + \mathrm{MnO_2} + \mathrm{O_2} \\
4\mathrm{KMnO_4} + 4\mathrm{KOH} &\to 4\mathrm{K_2MnO_4} + 2\mathrm{H_2O} + \mathrm{O_2}
\end{aligned}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Strong oxidising agent in all acidic, basic and neutral media.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Reactions in acidic medium
        </p>
        <Formula
          expression={String.raw`2\mathrm{KMnO_4} + 3\mathrm{H_2SO_4} \to \mathrm{K_2SO_4} + 2\mathrm{MnSO_4} + 3\mathrm{H_2O} + 5[\mathrm{O}]`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The nascent oxygen <M tex="[\mathrm{O}]" /> is the oxidising agent.
          </li>
        </ul>
        <OxalateIonDiagram />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{KMnO_4}" /> oxidises:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <M tex="\mathrm{Fe}^{2+} \to \mathrm{Fe}^{3+}" />
              </li>
              <li>
                Oxalates <M tex="\to \mathrm{CO_2}" />
              </li>
              <li>
                Iodides <M tex="\to \mathrm{I_2^0}" />
              </li>
              <li>
                Sulphites (<M tex="\mathrm{S}^{+6}" />) <M tex="\to \mathrm{SO_4^{2-}}" />
              </li>
              <li>
                <M tex="\mathrm{SO_2} \to \mathrm{H_2SO_4}" />
              </li>
              <li>
                <M tex="\mathrm{CH_3CH_2OH} \to \mathrm{CH_3CHO}" />
              </li>
            </ul>
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Reactions in neutral medium
        </p>
        <Formula
          expression={String.raw`2\mathrm{KMnO_4} + \mathrm{H_2O} \to 2\mathrm{KOH} + 2\mathrm{MnO_2} + 3[\mathrm{O}]`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{KMnO_4}" /> reduces:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <M tex="\mathrm{H_2S} \to \mathrm{S}^0" />
              </li>
              <li>
                <M tex="\mathrm{MnSO_4} \to \mathrm{MnO_2}" />
              </li>
              <li>
                <M tex="\mathrm{Na_2S_2O_3} \to \mathrm{Na_2SO_4}" />
              </li>
            </ul>
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Reactions in alkaline medium
        </p>
        <Formula
          expression={String.raw`2\mathrm{KMnO_4} + 2\mathrm{KOH} \to 2\mathrm{K_2MnO_4} + \mathrm{H_2O} + [\mathrm{O}]`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{KMnO_4}" /> oxidises:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <M tex="\mathrm{KI^{-1}} \to \mathrm{KIO_3}\ (\mathrm{I}^{+5})" />
              </li>
              <li>
                <M tex="\mathrm{CH_2=CH_2} \to \mathrm{CH_2OH\text{–}CH_2OH}" />
              </li>
            </ul>
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">Uses</p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Oxidising agent.</li>
          <li>In dry cells.</li>
          <li>Disinfectant.</li>
          <li>Volumetric analysis of salts.</li>
        </ol>
      </Section>

      <Section topic={9} n={2} title="Potassium dichromate (K₂Cr₂O₇)">
        <p className="font-semibold text-neutral-900">Preparation</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>(a) Preparation of sodium chromate:</strong>
          </li>
        </ul>
        <Formula
          expression={String.raw`4\mathrm{FeCr_2O_4} + 16\mathrm{NaOH} + 7\mathrm{O_2} \to 8\mathrm{Na_2CrO_4} + 2\mathrm{Fe_2O_3} + 8\mathrm{H_2O}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Sodium chromate is then converted:</li>
        </ul>
        <Formula
          expression={String.raw`\begin{aligned}
2\mathrm{Na_2CrO_4} + \mathrm{H_2SO_4} &\to \mathrm{Na_2Cr_2O_7} + \mathrm{Na_2SO_4} + \mathrm{H_2O} \\
\mathrm{Na_2Cr_2O_7} + 2\mathrm{KCl} &\to \mathrm{K_2Cr_2O_7} + 2\mathrm{NaCl}
\end{aligned}`}
        />

        <p className="pt-2 font-semibold text-neutral-900">Properties</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Orange colour.</li>
          <li>Melting point: 670 K.</li>
          <li>Appreciably soluble in hot water.</li>
          <li>Moderately soluble in cold water.</li>
        </ul>
        <Formula
          expression={String.raw`4\mathrm{K_2Cr_2O_7} \xrightarrow{\Delta} 4\mathrm{K_2CrO_4} + 2\mathrm{Cr_2O_3} + 3\mathrm{O_2}`}
        />

        <p className="pt-2 font-semibold text-neutral-900">Oxidising nature</p>
        <Formula
          expression={String.raw`\mathrm{Cr_2O_7^{2-}} + 14\mathrm{H}^+ + 6e^- \to 2\mathrm{Cr}^{3+} + 7\mathrm{H_2O}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{K_2Cr_2O_7}" /> oxidises:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                Iodide <M tex="\to \mathrm{I_2}" />
              </li>
              <li>
                <M tex="\mathrm{Fe}^{2+} \to \mathrm{Fe}^{3+}" />
              </li>
              <li>
                <M tex="\mathrm{H_2S} \to \mathrm{S}" />
              </li>
              <li>
                <M tex="\mathrm{SO_3^{2-}} \to \mathrm{SO_4^{2-}}" />
              </li>
              <li>
                <M tex="\mathrm{Sn}^{2+} \to \mathrm{Sn}^{4+}" />
              </li>
              <li>
                <M tex="\mathrm{S_2O_3^{2-}} \to \mathrm{SO_4^{2-}}" />
              </li>
            </ul>
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Uses (from the chromyl chloride section)
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Volumetric estimation.</li>
          <li>Chrome tanning in leather industries.</li>
          <li>Oxidising agent.</li>
        </ul>
      </Section>

      <Section topic={9} n={3} title="Chromyl chloride test">
        <Formula
          expression={String.raw`\mathrm{K_2Cr_2O_7} + 4\mathrm{NaCl} + 6\mathrm{H_2SO_4} \to 2\mathrm{KHSO_4} + 4\mathrm{NaHSO_4} + 2\mathrm{CrO_2Cl_2} + 3\mathrm{H_2O}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The product <M tex="\mathrm{CrO_2Cl_2}" /> is chromyl chloride.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={4} title="Reaction with H₂O₂">
        <Formula
          expression={String.raw`\mathrm{Cr_2O_7^{2-}} + 4\mathrm{H_2O_2} + 2\mathrm{H}^+ \to 2\mathrm{CrO_5} + 5\mathrm{H_2O}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Product: deep blue colour.</li>
        </ul>
        <CrO5Diagram />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{CrO_5}" /> is chromium pentoxide. It is stable only
            in pyridine and ether.
          </li>
        </ul>
      </Section>
    </div>
  );
}
