import React from "react";
import { Section, M, Formula, Note, Table, Box } from "./topic-ui";

export default function PotassiumPermanganateTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 7.1 */}
      <Section topic={7} n={1} title="Preparation (from pyrolusite, MnO₂)">
        <Box title="Step 1: Fusion with KOH in air (or with KNO₃)" tone="muted">
          <Formula expression="\mathrm{2\,MnO_2 + 4\,KOH + O_2 \longrightarrow 2\,K_2MnO_4\ (green) + 2\,H_2O}" />
        </Box>

        <Box title="Step 2: Conversion of K₂MnO₄ to KMnO₄">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Electrolytic oxidation (alkaline):</strong>{" "}
              <M tex="\mathrm{MnO_4^{2-} \longrightarrow MnO_4^- + e^-}" /> at
              the anode (green to purple).
            </li>
            <li>
              <strong>Chlorine:</strong>{" "}
              <M tex="\mathrm{2\,K_2MnO_4 + Cl_2 \longrightarrow 2\,KMnO_4 + 2\,KCl}" />
            </li>
            <li>
              <strong>Ozone:</strong>{" "}
              <M tex="\mathrm{2\,K_2MnO_4 + O_3 + H_2O \longrightarrow 2\,KMnO_4 + 2\,KOH + O_2}" />
            </li>
            <li>
              <strong>Disproportionation (acid/neutral):</strong>{" "}
              <M tex="\mathrm{3\,MnO_4^{2-} + 4\,H^+ \longrightarrow 2\,MnO_4^- + MnO_2 + 2\,H_2O}" />
            </li>
          </ul>
        </Box>
      </Section>

      {/* 7.2 */}
      <Section topic={7} n={2} title="Properties">
        <p>
          Dark purple, almost black, needle-like crystals with metallic lustre.
          Moderately soluble in water; decomposes near <strong>523 K</strong> on
          heating.
        </p>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Thermal decomposition (heating)" tone="muted">
            <Formula expression="\mathrm{2\,KMnO_4 \longrightarrow K_2MnO_4 + MnO_2 + O_2}" />
          </Box>
          <Box title="Reaction with KOH" tone="muted">
            <Formula expression="\mathrm{4\,KMnO_4 + 4\,KOH \longrightarrow 4\,K_2MnO_4 + 2\,H_2O + O_2}" />
          </Box>
        </div>
      </Section>

      {/* 7.3 */}
      <Section topic={7} n={3} title="Oxidising action">
        <Box title="1. Acidic medium (purple → colourless)">
          <Formula expression="\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- \longrightarrow Mn^{2+} + 4\,H_2O}" />
          <div className="mt-3">
            <Table
              minWidth="min-w-[520px]"
              head={["Reductant", "Balanced ionic equation"]}
              rows={[
                [
                  <M key="fe" tex="\mathrm{Fe^{2+}}" />,
                  <M key="fe-eq" tex="\mathrm{MnO_4^- + 5\,Fe^{2+} + 8\,H^+ \longrightarrow Mn^{2+} + 5\,Fe^{3+} + 4\,H_2O}" />,
                ],
                [
                  <M key="ox" tex="\mathrm{C_2O_4^{2-}}\text{ (oxalate)}" />,
                  <M key="ox-eq" tex="\mathrm{2\,MnO_4^- + 5\,C_2O_4^{2-} + 16\,H^+ \longrightarrow 2\,Mn^{2+} + 10\,CO_2 + 8\,H_2O}" />,
                ],
                [
                  <M key="i" tex="\mathrm{I^-}\text{ (iodide)}" />,
                  <M key="i-eq" tex="\mathrm{2\,MnO_4^- + 10\,I^- + 16\,H^+ \longrightarrow 2\,Mn^{2+} + 5\,I_2 + 8\,H_2O}" />,
                ],
                [
                  <M key="no2" tex="\mathrm{NO_2^-}\text{ (nitrite)}" />,
                  <M key="no2-eq" tex="\mathrm{2\,MnO_4^- + 5\,NO_2^- + 6\,H^+ \longrightarrow 2\,Mn^{2+} + 5\,NO_3^- + 3\,H_2O}" />,
                ],
                [
                  <M key="so2" tex="\mathrm{SO_2}" />,
                  <M key="so2-eq" tex="\mathrm{2\,MnO_4^- + 5\,SO_2 + 2\,H_2O \longrightarrow 2\,Mn^{2+} + 5\,SO_4^{2-} + 4\,H^+}" />,
                ],
                [
                  <M key="s" tex="\mathrm{S^{2-} / H_2S}" />,
                  <M key="s-eq" tex="\mathrm{2\,MnO_4^- + 5\,S^{2-} + 16\,H^+ \longrightarrow 2\,Mn^{2+} + 8\,H_2O + 5\,S}" />,
                ],
                ["Ethanol", "Ethanol → ethanal"],
              ]}
            />
          </div>
        </Box>

        <Box title="2. Neutral or faintly alkaline medium">
          <Formula expression="\mathrm{MnO_4^- + 2\,H_2O + 3\,e^- \longrightarrow MnO_2\ (brown) + 4\,OH^-}" />
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Thiosulphate:</strong>{" "}
              <M tex="\mathrm{8\,MnO_4^- + 3\,S_2O_3^{2-} + H_2O \longrightarrow 8\,MnO_2 + 6\,SO_4^{2-} + 2\,OH^-}" />
            </li>
            <li>
              <strong>Iodide:</strong>{" "}
              <M tex="\mathrm{2\,MnO_4^- + H_2O + I^- \longrightarrow 2\,MnO_2 + 2\,OH^- + IO_3^-}" />
            </li>
            <li>
              <strong>Alkene → diol:</strong> e.g. ethene → ethane-1,2-diol (
              <strong>Baeyer&apos;s test</strong>).
            </li>
          </ul>
        </Box>

        <Note>
          <strong>Strongly alkaline medium:</strong>{" "}
          <M tex="\mathrm{MnO_4^- + e^- \longrightarrow MnO_4^{2-}}" /> (green
          manganate ion).
        </Note>
      </Section>

      {/* 7.4 */}
      <Section topic={7} n={4} title="Uses">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Strong oxidising agent in laboratory and organic synthesis.</li>
          <li>
            <strong>Volumetric analysis:</strong> acts as a{" "}
            <strong>self-indicator</strong> (no separate indicator needed).
          </li>
          <li>Disinfectant, and in dry cells (<M tex="\mathrm{MnO_2}" />).</li>
        </ul>
      </Section>
    </div>
  );
}
