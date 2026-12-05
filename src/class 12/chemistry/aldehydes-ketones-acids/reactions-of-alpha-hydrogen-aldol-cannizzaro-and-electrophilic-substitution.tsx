import React from "react";
import { Section, M, Formula, Box, Note } from "./topic-ui";

export default function ReactionsOfAlphaHydrogenTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 8.1 */}
      <Section topic={8} n={1} title="α-Hydrogen and acidity">
        <p>
          The hydrogen atom attached to the carbon adjacent to the carbonyl
          carbon is called the <strong>α-hydrogen</strong>.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Aldehydes and ketones that contain at least one α-hydrogen can form
            an <strong>enolate ion</strong> in the presence of a base.
          </li>
          <li>
            The α-hydrogen is relatively acidic because the conjugate base
            (enolate ion) is <strong>stabilised by resonance</strong>.
          </li>
          <li>
            The negative charge is delocalised between the α-carbon and oxygen.
          </li>
        </ul>
      </Section>

      {/* 8.2 */}
      <Section topic={8} n={2} title="Aldol condensation">
        <p>
          Aldehydes or ketones containing α-hydrogen undergo aldol reaction in
          dilute base. Two carbonyl molecules combine to form a β-hydroxy
          aldehyde or ketone (<strong>aldol</strong>). On heating, dehydration
          occurs to give an α,β-unsaturated carbonyl compound.
        </p>

        <Box title="Example: Acetaldehyde" tone="muted">
          <div className="space-y-2.5">
            <Formula expression="\mathrm{2\,CH_3CHO \xrightarrow{\text{dil. }NaOH} CH_3CH(OH)CH_2CHO \quad (\text{3-hydroxybutanal / aldol})}" />
            <Formula expression="\mathrm{CH_3CH(OH)CH_2CHO \xrightarrow{\Delta} CH_3CH=CHCHO + H_2O \quad (\text{but-2-enal / crotonaldehyde})}" />
          </div>
        </Box>

        <Box title="Mechanism outline" tone="muted">
          <ol className="list-decimal space-y-1 pl-5 text-neutral-700">
            <li>
              Base removes an α-hydrogen from acetaldehyde, forming the
              resonance-stabilised enolate ion.
            </li>
            <li>
              The enolate carbon attacks the carbonyl carbon of a second
              acetaldehyde molecule, producing an alkoxide.
            </li>
            <li>Protonation gives the β-hydroxy aldehyde (aldol).</li>
            <li>
              Heating causes dehydration to form the α,β-unsaturated aldehyde.
            </li>
          </ol>
        </Box>
      </Section>

      {/* 8.3 */}
      <Section topic={8} n={3} title="Crossed aldol condensation">
        <p>
          A crossed aldol condensation occurs between two different aldehydes or
          ketones.
        </p>

        <Box title="Example: Benzaldehyde + Acetaldehyde → Cinnamaldehyde" tone="muted">
          <Formula expression="\mathrm{C_6H_5CHO + CH_3CHO \xrightarrow{\text{dil. }NaOH} C_6H_5CH=CHCHO + H_2O}" />
          <p className="mt-2 text-xs text-neutral-600">
            The product is <strong>cinnamaldehyde</strong> (3-phenylprop-2-enal).
            Benzaldehyde has no α-hydrogen, while acetaldehyde supplies the
            enolate.
          </p>
        </Box>

        <Note>
          Crossed aldol condensation between two reactants that can both form
          enolates (such as acetaldehyde and propanal) gives a mixture of
          products.
        </Note>
      </Section>

      {/* 8.4 */}
      <Section topic={8} n={4} title="Cannizzaro reaction">
        <p>
          Aldehydes that <strong>do not contain an α-hydrogen</strong> undergo
          self-oxidation and self-reduction (<strong>disproportionation</strong>)
          when heated with concentrated alkali. One molecule is oxidised to a
          carboxylate salt and another is reduced to an alcohol.
        </p>

        <Formula expression="\mathrm{2\,RCHO + OH^- \longrightarrow RCH_2OH + RCOO^-}" />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Formaldehyde → Methanol + Sodium formate" tone="muted">
            <Formula expression="\mathrm{2\,HCHO + NaOH \longrightarrow CH_3OH + HCOONa}" />
          </Box>
          <Box title="Benzaldehyde → Benzyl alcohol + Sodium benzoate" tone="muted">
            <Formula expression="\mathrm{2\,C_6H_5CHO + NaOH \longrightarrow C_6H_5CH_2OH + C_6H_5COONa}" />
          </Box>
        </div>

        <Note>
          <strong>Mechanism outline:</strong> Hydroxide attacks the aldehyde to
          form a tetrahedral alkoxide intermediate; hydride transfer from this
          intermediate to a second aldehyde molecule produces the alcohol and
          carboxylate products.
        </Note>
      </Section>

      {/* 8.5 */}
      <Section
        topic={8}
        n={5}
        title="Electrophilic substitution in aromatic aldehydes"
      >
        <p>
          The <strong>–CHO</strong> group is <strong>deactivating</strong> and{" "}
          <strong>meta-directing</strong> in electrophilic aromatic substitution
          because it withdraws electron density from the ring.
        </p>
        <Formula expression="\mathrm{C_6H_5CHO \xrightarrow{HNO_3\,/\,H_2SO_4} \text{\textit{m}-}NO_2C_6H_4CHO \quad (\text{\textit{m}-nitrobenzaldehyde})}" />
      </Section>

      {/* 8.6 */}
      <Section topic={8} n={6} title="Uses of aldehydes and ketones">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Solvents:</strong> Many aldehydes and ketones are used as
            solvents.
          </li>
          <li>
            <strong>Embalming / preserving material:</strong> Formalin (aqueous
            formaldehyde, approximately 40%) is used for preservation of
            biological specimens.
          </li>
          <li>
            <strong>Acetic acid manufacture:</strong> Acetaldehyde is used as a
            starting material in the manufacture of acetic acid and related
            products.
          </li>
          <li>
            <strong>Perfumes and drugs:</strong> Aromatic aldehydes and ketones
            are used in perfumes and pharmaceutical products.
          </li>
          <li>
            <strong>Flavouring and sweetening agents:</strong> Selected carbonyl
            compounds are used as flavouring/fragrance materials.
          </li>
        </ul>
      </Section>
    </div>
  );
}
