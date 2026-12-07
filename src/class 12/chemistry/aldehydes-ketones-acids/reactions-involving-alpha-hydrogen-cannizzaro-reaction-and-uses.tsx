"use client";

import React from "react";
import { Formula, Section } from "./topic-ui";

export default function ReactionsInvolvingAlphaHydrogenCannizzaroReactionAndUses() {
  return (
    <div className="space-y-6">
      <Section topic={8} n={1} title="α-Hydrogen and acidity">
        <p>
          The hydrogen atom attached to the carbon adjacent to the carbonyl
          carbon is called the <strong>α-hydrogen</strong>.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Aldehydes and ketones that contain at least one α-hydrogen can form
            an enolate ion in the presence of a base.
          </li>
          <li>
            The α-hydrogen is relatively acidic because the conjugate base
            (enolate ion) is stabilised by resonance.
          </li>
          <li>
            The negative charge is delocalised between the α-carbon and oxygen.
          </li>
        </ul>
      </Section>

      <Section topic={8} n={2} title="Aldol condensation">
        <p>
          Aldehydes or ketones containing α-hydrogen undergo aldol reaction in
          dilute base. Two carbonyl molecules combine to form a β-hydroxy
          aldehyde or ketone (aldol). On heating, dehydration may occur to give
          an α,β-unsaturated carbonyl compound.
        </p>
        <p>
          <strong>Example: acetaldehyde</strong>
        </p>
        <Formula expression="2 CH₃CHO  →[dil. NaOH]  CH₃CH(OH)CH₂CHO" />
        <p>The product is 3-hydroxybutanal (aldol). On heating:</p>
        <Formula expression="CH₃CH(OH)CH₂CHO  →[Δ]  CH₃CH=CHCHO + H₂O" />
        <p>The product is but-2-enal (crotonaldehyde).</p>
        <p>
          <strong>Mechanism (as represented in the notes):</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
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
      </Section>

      <Section topic={8} n={3} title="Crossed aldol condensation">
        <p>
          A crossed aldol condensation occurs between two different aldehydes or
          ketones. The notes illustrate the reaction of benzaldehyde and
          acetaldehyde:
        </p>
        <Formula expression="C₆H₅CHO + CH₃CHO  →[dil. NaOH]  C₆H₅CH=CHCHO + H₂O" />
        <p>
          The product is <strong>cinnamaldehyde</strong> (3-phenylprop-2-enal).
          Benzaldehyde has no α-hydrogen, while acetaldehyde supplies the
          enolate.
        </p>
        <p>
          The notes also show crossed aldol examples using acetaldehyde and
          propanal, with possible mixtures of products when both reactants can
          form enolates.
        </p>
      </Section>

      <Section topic={8} n={4} title="Cannizzaro reaction">
        <p>
          Aldehydes that <strong>do not contain an α-hydrogen</strong> undergo
          self-oxidation and self-reduction (disproportionation) when heated
          with concentrated alkali.
        </p>
        <p>
          One molecule is oxidised to a carboxylate salt and another is reduced
          to an alcohol.
        </p>
        <p>General reaction:</p>
        <Formula expression="2 RCHO + OH⁻ → RCH₂OH + RCOO⁻" />
        <p>Examples:</p>
        <p>
          <strong>Formaldehyde:</strong>
        </p>
        <Formula expression="2 HCHO + NaOH → CH₃OH + HCOONa" />
        <p>Products: methanol and sodium formate.</p>
        <p>
          <strong>Benzaldehyde:</strong>
        </p>
        <Formula expression="2 C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa" />
        <p>Products: benzyl alcohol and sodium benzoate.</p>
        <p>
          <strong>Mechanism outline shown:</strong> hydroxide attacks the
          aldehyde to form a tetrahedral alkoxide intermediate; hydride transfer
          from this intermediate to a second aldehyde molecule produces the
          alcohol and carboxylate products.
        </p>
      </Section>

      <Section
        topic={8}
        n={5}
        title="Electrophilic substitution in aromatic aldehydes"
      >
        <p>
          The –CHO group is deactivating and meta-directing in electrophilic
          aromatic substitution because it withdraws electron density from the
          ring.
        </p>
        <p>Example shown:</p>
        <Formula expression="C₆H₅CHO  →[nitration: HNO₃ / H₂SO₄]  m-NO₂C₆H₄CHO" />
        <p>
          The product is <strong>m-nitrobenzaldehyde</strong>.
        </p>
      </Section>

      <Section topic={8} n={6} title="Uses of aldehydes and ketones">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Solvents:</strong> many aldehydes and ketones are used as
            solvents.
          </li>
          <li>
            <strong>Embalming/preserving material:</strong> formalin (aqueous
            formaldehyde, approximately 40%) is used for preservation of
            biological specimens.
          </li>
          <li>
            <strong>Acetic acid manufacture:</strong> acetaldehyde is used as a
            starting material in the manufacture of acetic acid and related
            products.
          </li>
          <li>
            <strong>Perfumes and drugs:</strong> aromatic aldehydes and ketones
            are used in perfumes and pharmaceutical products.
          </li>
          <li>
            <strong>Flavouring and sweetening agents:</strong> selected carbonyl
            compounds are used as flavouring/fragrance materials.
          </li>
        </ul>
      </Section>
    </div>
  );
}
