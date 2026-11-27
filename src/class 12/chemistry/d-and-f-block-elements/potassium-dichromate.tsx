import React from "react";
import { Section, M, Formula, Note, Table, Box } from "./topic-ui";

export default function PotassiumDichromateTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 8.1 */}
      <Section topic={8} n={1} title="Preparation from chromite ore (FeCr₂O₄)">
        <div className="space-y-3">
          <Box title="Step 1: Fusion with Na₂CO₃ (or NaOH) in air" tone="muted">
            <Formula expression="\mathrm{4\,FeCr_2O_4 + 8\,Na_2CO_3 + 7\,O_2 \longrightarrow 8\,Na_2CrO_4\ (yellow) + 2\,Fe_2O_3 + 8\,CO_2}" />
            <p className="mt-2 text-neutral-700">
              With <M tex="\mathrm{NaOH}" />:{" "}
              <M tex="\mathrm{4\,FeCr_2O_4 + 16\,NaOH + 7\,O_2 \longrightarrow 8\,Na_2CrO_4 + 2\,Fe_2O_3 + 8\,H_2O}" />
            </p>
          </Box>

          <Box title="Step 2: Acidification with H₂SO₄" tone="muted">
            <Formula expression="\mathrm{2\,Na_2CrO_4 + 2\,H^+ \longrightarrow Na_2Cr_2O_7 + 2\,Na^+ + H_2O}" />
          </Box>

          <Box title="Step 3: Treatment with KCl" tone="muted">
            <Formula expression="\mathrm{Na_2Cr_2O_7 + 2\,KCl \longrightarrow K_2Cr_2O_7 + 2\,NaCl}" />
            <p className="mt-2 text-neutral-700">
              The less soluble <M tex="\mathrm{K_2Cr_2O_7}" /> crystallises out.
            </p>
          </Box>
        </div>
      </Section>

      {/* 8.2 */}
      <Section topic={8} n={2} title="Properties">
        <p>
          Orange crystals, m.p. <strong>670 K</strong>, appreciably soluble in
          hot water and moderately soluble in cold water.
        </p>

        <Formula expression="\mathrm{4\,K_2Cr_2O_7 \xrightarrow{\Delta} 4\,K_2CrO_4 + 2\,Cr_2O_3 + 3\,O_2}" />

        <Box title="Oxidising action in acidic medium (orange → green)">
          <Formula expression="\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 6\,e^- \longrightarrow 2\,Cr^{3+} + 7\,H_2O}" />
          <div className="mt-3">
            <Table
              minWidth="min-w-[520px]"
              head={["Reductant", "Balanced ionic equation"]}
              rows={[
                [
                  <M key="i" tex="\mathrm{I^-}" />,
                  <M key="i-eq" tex="\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 6\,I^- \longrightarrow 2\,Cr^{3+} + 3\,I_2 + 7\,H_2O}" />,
                ],
                [
                  <M key="fe" tex="\mathrm{Fe^{2+}}" />,
                  <M key="fe-eq" tex="\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 6\,Fe^{2+} \longrightarrow 2\,Cr^{3+} + 6\,Fe^{3+} + 7\,H_2O}" />,
                ],
                [
                  <M key="hs" tex="\mathrm{H_2S}" />,
                  <M key="hs-eq" tex="\mathrm{Cr_2O_7^{2-} + 8\,H^+ + 3\,H_2S \longrightarrow 2\,Cr^{3+} + 7\,H_2O + 3\,S}" />,
                ],
                [
                  <M key="sn" tex="\mathrm{Sn^{2+}}" />,
                  <M key="sn-eq" tex="\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 3\,Sn^{2+} \longrightarrow 2\,Cr^{3+} + 3\,Sn^{4+} + 7\,H_2O}" />,
                ],
                [
                  <M key="so3" tex="\mathrm{SO_3^{2-},\ S_2O_3^{2-}}" />,
                  <M key="so3-eq" tex="\mathrm{SO_3^{2-} \longrightarrow SO_4^{2-},\quad S_2O_3^{2-} \longrightarrow SO_4^{2-}}" />,
                ],
              ]}
            />
          </div>
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Chromyl chloride test (for Cl⁻)" tone="muted">
            <Formula expression="\mathrm{K_2Cr_2O_7 + 4\,NaCl + 6\,H_2SO_4 \longrightarrow 2\,KHSO_4 + 4\,NaHSO_4 + 2\,CrO_2Cl_2\ (red\ vapours) + 3\,H_2O}" />
          </Box>
          <Box title="Blue peroxide test" tone="muted">
            <Formula expression="\mathrm{Cr_2O_7^{2-} + 4\,H_2O_2 + 2\,H^+ \longrightarrow 2\,CrO_5\ (deep\ blue) + 5\,H_2O}" />
            <p className="mt-2 text-neutral-700">
              <M tex="\mathrm{CrO_5}" /> is stable only in ether or pyridine.
            </p>
          </Box>
        </div>
      </Section>

      {/* 8.3 */}
      <Section topic={8} n={3} title="Uses">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Volumetric analysis (used as a <strong>primary standard</strong>).
          </li>
          <li>Chrome tanning in the leather industry.</li>
          <li>Strong oxidising agent, and in dyes and pigments.</li>
        </ul>
      </Section>

      {/* 8.4 */}
      <Section topic={8} n={4} title="Board application (Q73)">
        <Note>
          <strong>Identification chain:</strong> <strong>A</strong> is{" "}
          <M tex="\mathrm{Na_2CrO_4}" /> (yellow), <strong>B</strong> is{" "}
          <M tex="\mathrm{Na_2Cr_2O_7}" />, and <strong>C</strong> is{" "}
          <M tex="\mathrm{K_2Cr_2O_7}" /> (orange). Uses of{" "}
          <strong>C</strong>: oxidising agent and leather tanning.
        </Note>
      </Section>
    </div>
  );
}
