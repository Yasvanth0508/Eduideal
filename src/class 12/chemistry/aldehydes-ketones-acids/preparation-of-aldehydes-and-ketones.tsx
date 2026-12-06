import React from "react";
import { Section, M, Formula, Box, Note } from "./topic-ui";

export default function PreparationOfAldehydesAndKetonesTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 4.1 */}
      <Section topic={4} n={1} title="Preparation by oxidation of alcohols">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Primary alcohols can be oxidised to aldehydes under controlled
            conditions.
          </li>
          <li>Secondary alcohols are oxidised to ketones.</li>
        </ul>
        <div className="grid gap-3 lg:grid-cols-2">
          <Formula expression="\mathrm{RCH_2OH \longrightarrow RCHO}" />
          <Formula expression="\mathrm{R_2CHOH \longrightarrow R_2C=O}" />
        </div>
      </Section>

      {/* 4.2 */}
      <Section topic={4} n={2} title="Preparation by dehydrogenation of alcohols">
        <p>Passing alcohol vapours over a heated catalyst removes hydrogen:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Primary alcohol → aldehyde</li>
          <li>Secondary alcohol → ketone</li>
        </ul>
      </Section>

      {/* 4.3 */}
      <Section
        topic={4}
        n={3}
        title="Preparation from hydrocarbons: ozonolysis of alkenes"
      >
        <p>
          Ozonolysis cleaves the carbon–carbon double bond. Reductive work-up of
          the ozonide gives aldehydes and/or ketones, depending on the alkene
          structure.
        </p>
        <Formula expression="\mathrm{CH_3CH=CH_2 \xrightarrow{O_3;\text{ work-up}} CH_3CHO + HCHO}" />
        <Note>
          Ozonolysis of an alkyne/alkene-related example also leads, after
          hydrolysis and rearrangement, to carbonyl compounds.
        </Note>
      </Section>

      {/* 4.4 */}
      <Section topic={4} n={4} title="Hydration of alkynes">
        <p>
          Addition of water to an alkyne in the presence of dilute{" "}
          <M tex="\mathrm{H_2SO_4}" /> and <M tex="\mathrm{HgSO_4}" /> initially
          forms an enol, which undergoes <strong>keto–enol tautomerism</strong>{" "}
          to give a carbonyl compound.
        </p>
        <div className="space-y-3">
          <Box title="Propyne → Propanone (Acetone)" tone="muted">
            <Formula expression="\mathrm{CH_3C{\equiv}CH + H_2O \xrightarrow{HgSO_4\,/\,\text{dil. }H_2SO_4} CH_3C(OH)=CH_2 \rightleftharpoons CH_3COCH_3}" />
          </Box>
          <Box title="Ethyne → Ethanal" tone="muted">
            <Formula expression="\mathrm{HC{\equiv}CH + H_2O \longrightarrow CH_2=CHOH \rightleftharpoons CH_3CHO}" />
          </Box>
        </div>
      </Section>

      {/* 4.5 */}
      <Section
        topic={4}
        n={5}
        title="Preparation of aldehydes from acyl chlorides: Rosenmund reduction"
      >
        <p>
          Acid chlorides are hydrogenated over a poisoned palladium catalyst (
          <M tex="\mathrm{Pd/BaSO_4}" />) to give aldehydes. This is called the{" "}
          <strong>Rosenmund reduction</strong>.
        </p>
        <Formula
          expression="\mathrm{RCOCl + H_2 \xrightarrow{Pd/BaSO_4} RCHO + HCl}"
          modelSlug="rosenmund-reduction"
          modelLabel="View 3D: Rosenmund Reduction"
        />
        <Box title="Example: Benzoyl chloride → Benzaldehyde" tone="muted">
          <Formula expression="\mathrm{C_6H_5COCl \xrightarrow{H_2,\;Pd/BaSO_4} C_6H_5CHO}" />
        </Box>
      </Section>

      {/* 4.6 */}
      <Section
        topic={4}
        n={6}
        title="Preparation of aldehydes from nitriles: Stephen reaction"
      >
        <p>
          Nitriles are reduced with <M tex="\mathrm{SnCl_2/HCl}" /> to an
          iminium salt, which on hydrolysis gives an aldehyde. This is the{" "}
          <strong>Stephen reaction</strong>.
        </p>
        <Formula expression="\mathrm{RCN \xrightarrow{SnCl_2/HCl} RCH=NH{\cdot}HCl \xrightarrow{H_2O} RCHO}" />
        <Note>
          <strong>DIBAL-H</strong> (diisobutylaluminium hydride) is also used
          for controlled reduction of nitriles/esters to aldehydes.
          Low-temperature control is important to stop at the aldehyde stage.
        </Note>
      </Section>

      {/* 4.7 */}
      <Section
        topic={4}
        n={7}
        title="Preparation of aldehydes by oxidation of methylbenzene (toluene)"
      >
        <p>
          Aromatic aldehydes can be prepared from methylbenzene by controlled
          oxidation of the side chain.
        </p>
        <div className="space-y-3">
          <Box title="Etard reaction" tone="muted">
            <p className="mb-2 text-neutral-700">
              Toluene is treated with chromyl chloride (
              <M tex="\mathrm{CrO_2Cl_2}" />) in a non-aqueous solvent such as{" "}
              <M tex="\mathrm{CS_2}" /> to form a chromyl complex; hydrolysis
              gives benzaldehyde.
            </p>
            <Formula
              expression="\mathrm{C_6H_5CH_3 \xrightarrow{CrO_2Cl_2\,/\,CS_2} \text{complex} \xrightarrow{H_3O^+} C_6H_5CHO}"
              modelSlug="etard-reaction"
              modelLabel="View 3D: Etard Reaction"
            />
          </Box>
          <Box title="Chromic anhydride / acetic anhydride" tone="muted">
            <p className="text-neutral-700">
              Oxidation of toluene using chromic anhydride / acetic anhydride
              followed by hydrolysis also gives benzaldehyde.
            </p>
          </Box>
          <Box title="Side-chain chlorination followed by hydrolysis" tone="muted">
            <Formula expression="\mathrm{C_6H_5CH_3 \xrightarrow{Cl_2\,/\,h\nu} C_6H_5CHCl_2 \xrightarrow{H_2O} C_6H_5CHO}" />
          </Box>
        </div>
      </Section>

      {/* 4.8 */}
      <Section topic={4} n={8} title="Gattermann–Koch reaction">
        <p>
          Benzene is formylated using carbon monoxide and hydrogen chloride in
          the presence of <M tex="\mathrm{AlCl_3/CuCl}" /> to give
          benzaldehyde.
        </p>
        <Formula expression="\mathrm{C_6H_6 + CO + HCl \xrightarrow{AlCl_3\,/\,CuCl} C_6H_5CHO}" />
      </Section>

      {/* 4.9 */}
      <Section topic={4} n={9} title="Preparation of ketones">
        <div className="space-y-3">
          <Box title="(a) From acid chlorides" tone="muted">
            <p className="mb-2 text-neutral-700">
              Acid chlorides react with dialkyl cadmium reagents to give
              ketones.
            </p>
            <Formula expression="\mathrm{2\,RCOCl + R'_2Cd \longrightarrow 2\,RCOR' + CdCl_2}" />
          </Box>

          <Box title="(b) From nitriles" tone="muted">
            <p className="mb-2 text-neutral-700">
              A nitrile reacts with a Grignard reagent in dry ether to form an
              imine magnesium salt. Acidic hydrolysis gives a ketone.
            </p>
            <Formula expression="\mathrm{RCN + R'MgX \xrightarrow{\text{dry ether}} \text{imine magnesium salt} \xrightarrow{H_3O^+} RCOR'}" />
            <p className="mt-2 text-xs text-neutral-600">
              Example: A nitrile plus a phenyl Grignard reagent gives an aryl
              ketone (propiophenone / 1-phenylpropan-1-one).
            </p>
          </Box>
        </div>
      </Section>
    </div>
  );
}
