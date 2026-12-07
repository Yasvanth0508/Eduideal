import React from "react";
import { Section, M, Formula } from "./topic-ui";

export default function PreparationOfAldehydesAndKetonesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={4} n={1} title="Preparation by oxidation of alcohols">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Primary alcohols can be oxidised to aldehydes under controlled
            conditions.
          </li>
          <li>Secondary alcohols are oxidised to ketones.</li>
        </ul>
        <p>General transformations:</p>
        <Formula expression={String.raw`\mathrm{RCH_2OH} \to \mathrm{RCHO}`} />
        <Formula expression={String.raw`\mathrm{R_2CHOH} \to \mathrm{R_2C=O}`} />
      </Section>

      <Section
        topic={4}
        n={2}
        title="Preparation by dehydrogenation of alcohols"
      >
        <p>
          Passing alcohol vapours over a heated catalyst removes hydrogen:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Primary alcohol &rarr; aldehyde</li>
          <li>Secondary alcohol &rarr; ketone</li>
        </ul>
      </Section>

      <Section
        topic={4}
        n={3}
        title="Preparation from hydrocarbons: ozonolysis of alkenes"
      >
        <p>
          Ozonolysis cleaves the carbon–carbon double bond. Reductive work-up
          of the ozonide gives aldehydes and/or ketones, depending on the alkene
          structure.
        </p>
        <p>Examples shown:</p>
        <Formula
          expression={String.raw`\mathrm{CH_3CH=CH_2} \xrightarrow{\mathrm{O_3;\ work\text{-}up}} \mathrm{CH_3CHO} + \mathrm{HCHO}`}
        />
        <p>
          The notes also show ozonolysis of an alkyne/alkene-related example
          leading, after hydrolysis and rearrangement, to carbonyl compounds.
          The key named method on the page is{" "}
          <strong>ozonolysis of alkenes</strong>.
        </p>
      </Section>

      <Section topic={4} n={4} title="Hydration of alkynes">
        <p>
          Addition of water to an alkyne in the presence of dilute{" "}
          <M tex="\mathrm{H_2SO_4}" /> and <M tex="\mathrm{HgSO_4}" />{" "}
          initially forms an enol, which undergoes keto–enol tautomerism to
          give a carbonyl compound.
        </p>
        <p>Examples:</p>
        <Formula
          expression={String.raw`\mathrm{CH_3C\equiv CH} + \mathrm{H_2O} \xrightarrow{\mathrm{HgSO_4\ /\ dil.\ H_2SO_4}} \mathrm{CH_3C(OH)=CH_2} \rightleftharpoons \mathrm{CH_3COCH_3}`}
        />
        <p>Propyne gives propanone (acetone).</p>
        <Formula
          expression={String.raw`\mathrm{HC\equiv CH} + \mathrm{H_2O} \to \mathrm{CH_2=CHOH} \rightleftharpoons \mathrm{CH_3CHO}`}
        />
        <p>Ethyne gives ethanal after enol–keto tautomerism.</p>
      </Section>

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
          expression={String.raw`\mathrm{RCOCl} + \mathrm{H_2} \xrightarrow{\mathrm{Pd/BaSO_4}} \mathrm{RCHO} + \mathrm{HCl}`}
          modelSlug="rosenmund-reduction"
          modelLabel="View 3D: Rosenmund Reduction"
        />
        <p>Example:</p>
        <Formula
          expression={String.raw`\mathrm{C_6H_5COCl} \xrightarrow{\mathrm{H_2,\ Pd/BaSO_4}} \mathrm{C_6H_5CHO}`}
        />
        <p>Benzoyl chloride gives benzaldehyde.</p>
      </Section>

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
        <Formula
          expression={String.raw`\mathrm{RCN} \xrightarrow{\mathrm{SnCl_2/HCl}} \mathrm{RCH=NH\cdot HCl} \xrightarrow{\mathrm{H_2O}} \mathrm{RCHO}`}
        />
        <p>
          The notes also mention <strong>DIBAL-H</strong> (diisobutylaluminium
          hydride) as a reagent for controlled reduction of nitriles/esters to
          aldehydes. Low-temperature control is important to stop at the
          aldehyde stage.
        </p>
      </Section>

      <Section
        topic={4}
        n={7}
        title="Preparation of aldehydes by oxidation of methylbenzene (toluene)"
      >
        <p>
          Aromatic aldehydes can be prepared from methylbenzene by controlled
          oxidation of the side chain.
        </p>
        <p>
          <strong>Etard reaction:</strong> Toluene is treated with chromyl
          chloride (<M tex="\mathrm{CrO_2Cl_2}" />) in a non-aqueous solvent
          such as <M tex="\mathrm{CS_2}" /> to form a chromyl complex;
          hydrolysis gives benzaldehyde.
        </p>
        <Formula
          expression={String.raw`\mathrm{C_6H_5CH_3} \xrightarrow{\mathrm{CrO_2Cl_2\ /\ CS_2}} \text{complex} \xrightarrow{\mathrm{H_3O^+}} \mathrm{C_6H_5CHO}`}
          modelSlug="etard-reaction"
          modelLabel="View 3D: Etard Reaction"
        />
        <p>
          The notes also show oxidation using chromic anhydride/acetic anhydride
          followed by hydrolysis to give benzaldehyde.
        </p>
        <p>Side-chain chlorination followed by hydrolysis is another route shown:</p>
        <Formula
          expression={String.raw`\mathrm{C_6H_5CH_3} \xrightarrow{\mathrm{Cl_2\ /\ h\nu}} \mathrm{C_6H_5CHCl_2} \xrightarrow{\mathrm{H_2O}} \mathrm{C_6H_5CHO}`}
        />
      </Section>

      <Section topic={4} n={8} title="Gattermann–Koch reaction">
        <p>
          Benzene is formylated using carbon monoxide and hydrogen chloride in
          the presence of <M tex="\mathrm{AlCl_3/CuCl}" /> to give benzaldehyde.
        </p>
        <Formula
          expression={String.raw`\mathrm{C_6H_6} + \mathrm{CO} + \mathrm{HCl} \xrightarrow{\mathrm{AlCl_3\ /\ CuCl}} \mathrm{C_6H_5CHO}`}
        />
      </Section>

      <Section topic={4} n={9} title="Preparation of ketones">
        <p>
          <strong>(a) From acid chlorides:</strong> Acid chlorides react with
          dialkyl cadmium reagents to give ketones.
        </p>
        <Formula
          expression={String.raw`2\,\mathrm{RCOCl} + \mathrm{R'_2Cd} \to 2\,\mathrm{RCOR'} + \mathrm{CdCl_2}`}
        />
        <p>
          <strong>(b) From nitriles:</strong> A nitrile reacts with a Grignard
          reagent in dry ether to form an imine magnesium salt. Acidic
          hydrolysis gives a ketone.
        </p>
        <Formula
          expression={String.raw`\mathrm{RCN} + \mathrm{R'MgX} \xrightarrow{\text{dry ether}} \text{imine magnesium salt} \xrightarrow{\mathrm{H_3O^+}} \mathrm{RCOR'}`}
        />
        <p>
          Example shown: a nitrile plus a phenyl Grignard reagent gives an aryl
          ketone (propiophenone / 1-phenylpropan-1-one in the illustrated
          example).
        </p>
      </Section>
    </div>
  );
}
