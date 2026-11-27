import React from "react";
import { Section, M, Formula, Note, Table, Box, ReactionScheme } from "./topic-ui";

export default function OxidesAndOxoanionsOfTransitionMetalsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 6.1 */}
      <Section topic={6} n={1} title="Oxides">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            3d metals form oxides with <M tex="\mathrm{O_2}" /> at high
            temperatures, with oxidation states ranging from{" "}
            <strong>+1</strong> (<M tex="\mathrm{Cu_2O}" />) to{" "}
            <strong>+7</strong> (<M tex="\mathrm{Mn_2O_7}" />
            ).
          </li>
          <li>
            Oxides are generally insoluble in water. Basic and amphoteric oxides
            dissolve in non-oxidising acids (e.g. HCl) to form salts. Acidic
            oxides dissolve in bases to form oxometallate salts such as{" "}
            <M tex="\mathrm{KMnO_4}" />, <M tex="\mathrm{K_2Cr_2O_7}" /> and{" "}
            <M tex="\mathrm{K_2CrO_4}" />.
          </li>
        </ul>
      </Section>

      {/* 6.2 */}
      <Section topic={6} n={2} title="Trend with oxidation state">
        <p>
          As the oxidation number increases, ionic character decreases and
          covalent character increases, so the oxide changes from{" "}
          <strong>basic → amphoteric → acidic</strong>.
        </p>

        <Table
          minWidth="min-w-[520px]"
          head={["Metal", "Basic", "Amphoteric", "Acidic"]}
          rows={[
            [
              "Mn",
              <M key="mn-b" tex="\mathrm{MnO}" />,
              <M key="mn-a" tex="\mathrm{Mn_3O_4,\ Mn_2O_3,\ MnO_2}" />,
              <M key="mn-ac" tex="\mathrm{Mn_2O_7}" />,
            ],
            [
              "Cr",
              <M key="cr-b" tex="\mathrm{CrO}" />,
              <M key="cr-a" tex="\mathrm{Cr_2O_3}" />,
              <M key="cr-ac" tex="\mathrm{CrO_3}" />,
            ],
            [
              "V",
              <M key="v-b" tex="\mathrm{V_2O_3}" />,
              <M key="v-a" tex="\mathrm{V_2O_4}" />,
              <M key="v-ac" tex="\mathrm{V_2O_5}\text{ (amphoteric to a degree)}" />,
            ],
          ]}
        />

        <Note>
          <strong>Why?</strong> Lowest oxides can be oxidised to higher states,
          so they are basic; higher oxides can be reduced, so they are acidic
          (e.g. <M tex="\mathrm{MnO}" /> is basic while{" "}
          <M tex="\mathrm{Mn^{7+}}" /> in <M tex="\mathrm{Mn_2O_7}" /> is
          acidic). Remember that “metal oxides are basic” does not hold directly
          for transition metals.
        </Note>
      </Section>

      {/* 6.3 */}
      <Section topic={6} n={3} title="Oxoanions">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Group-number oxidation states" tone="muted">
            <p className="text-neutral-700">
              Metals reach an oxidation state equal to their group number in
              oxoanions: <M tex="\mathrm{CrO_4^{2-}}" /> and{" "}
              <M tex="\mathrm{Cr_2O_7^{2-}}" /> (Cr +6),{" "}
              <M tex="\mathrm{MnO_4^-}" /> (Mn +7), and{" "}
              <M tex="\mathrm{VO_4^{3-}}" /> (V +5).
            </p>
          </Box>
          <Box title="Oxidising power order" tone="muted">
            <p className="text-neutral-700">
              <M tex="\mathrm{VO_2^+ < Cr_2O_7^{2-} < MnO_4^-}" />
            </p>
          </Box>
        </div>
      </Section>

      {/* 6.4 */}
      <Section topic={6} n={4} title="Chromate–dichromate equilibrium">
        <ReactionScheme
          label="pH-dependent equilibrium"
          steps={[
            {
              node: <M tex="\mathrm{2\,CrO_4^{2-}\ (yellow) + 2\,H^+}" />,
              arrow: { eq: true, width: 70 },
            },
            { node: <M tex="\mathrm{Cr_2O_7^{2-}\ (orange) + H_2O}" /> },
          ]}
        />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Lowering pH (adding acid, <M tex="\mathrm{H^+}" />) shifts the
            equilibrium to <strong>orange dichromate</strong>.
          </li>
          <li>
            Raising pH (adding base, <M tex="\mathrm{OH^-}" />) shifts it to{" "}
            <strong>yellow chromate</strong>:
          </li>
        </ul>

        <Formula expression="\mathrm{Cr_2O_7^{2-} + 2\,OH^- \longrightarrow 2\,CrO_4^{2-} + H_2O}" />

        <Note>
          Structurally, dichromate (<M tex="\mathrm{Cr_2O_7^{2-}}" />) consists
          of two <M tex="\mathrm{CrO_4}" /> tetrahedra sharing one corner oxygen
          atom.
        </Note>
      </Section>
    </div>
  );
}
