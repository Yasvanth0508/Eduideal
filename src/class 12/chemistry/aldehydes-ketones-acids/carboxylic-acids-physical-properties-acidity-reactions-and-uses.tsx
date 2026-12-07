"use client";

import React from "react";
import { Formula, Section } from "./topic-ui";

export default function CarboxylicAcidsPhysicalPropertiesAcidityReactionsAndUses() {
  return (
    <div className="space-y-6">
      <Section topic={10} n={1} title="Physical properties">
        <p>
          <strong>Boiling points</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Carboxylic acids have higher boiling points than aldehydes, ketones
            and even alcohols of comparable molecular mass.
          </li>
          <li>
            This is due to extensive intermolecular hydrogen bonding. Two
            carboxylic acid molecules associate as a cyclic{" "}
            <strong>dimer</strong> through two hydrogen bonds, particularly in
            the vapour state and in non-polar solvents.
          </li>
        </ul>

        <p>
          <strong>Solubility</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Simple aliphatic carboxylic acids containing up to four carbon atoms
            are miscible with water because they can form hydrogen bonds with
            water molecules.
          </li>
          <li>
            Solubility decreases as the alkyl group becomes larger because the
            hydrophobic hydrocarbon part becomes more significant.
          </li>
          <li>
            Aromatic acids such as benzoic acid are only slightly
            soluble/relatively insoluble in cold water.
          </li>
        </ul>
      </Section>

      <Section
        topic={10}
        n={2}
        title="Chemical reactions: cleavage of the O–H bond (acidity)"
      >
        <p>
          Carboxylic acids are acidic. They react with active metals such as
          sodium to liberate hydrogen gas and form salts. They also react with
          bases such as NaOH and Na₂CO₃/NaHCO₃ to form salts.
        </p>
        <p>
          <strong>Litmus test:</strong> Turn blue litmus red.
        </p>
        <p>
          <strong>Sodium bicarbonate test:</strong> Carboxylic acids produce
          brisk CO₂ effervescence with sodium bicarbonate. This test
          distinguishes carboxylic acids from phenols.
        </p>
        <Formula expression="RCOOH + NaHCO₃ → RCOONa + H₂O + CO₂↑" />
        <p>Carboxylic acids are stronger acids than alcohols and phenols.</p>
        <p>
          <strong>Reason for acidity:</strong> In water, a carboxylic acid
          releases a proton to form a resonance-stabilised carboxylate ion and a
          hydronium ion.
        </p>
        <Formula expression="RCOOH + H₂O ⇌ RCOO⁻ + H₃O⁺" />
        <p>
          The negative charge in RCOO⁻ is delocalised over the two oxygen atoms
          by resonance.
        </p>
      </Section>

      <Section topic={10} n={3} title="Effect of substituents on acidity">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Electron-withdrawing groups (EWGs)</strong> such as –NO₂,
            –CN and halogens increase acidity by stabilising the carboxylate
            anion.
          </li>
          <li>
            <strong>Electron-donating groups (EDGs)</strong> such as –CH₃,
            –OCH₃ and –NH₂ decrease acidity by destabilising the carboxylate
            anion.
          </li>
        </ul>
        <p>The order of increasing acidity recorded in the notes is:</p>
        <Formula expression="CH₃COOH < HCOOH < ClCH₂COOH < FCH₂COOH < CF₃COOH" />
      </Section>

      <Section
        topic={10}
        n={4}
        title="Reactions involving cleavage of the C–O bond / replacement of –OH"
      >
        <p>
          <strong>(a) Formation of acid anhydrides (dehydration)</strong>
        </p>
        <p>
          Two molecules of a carboxylic acid can undergo dehydration using a
          dehydrating agent such as P₂O₅ or by heating with a mineral acid, to
          form an acid anhydride.
        </p>
        <Formula expression="2 RCOOH  →[P₂O₅ / heat]  (RCO)₂O + H₂O" />
        <p>Example shown:</p>
        <Formula expression="2 CH₃COOH  →[P₂O₅, heat]  (CH₃CO)₂O + H₂O" />
        <p>Ethanoic acid gives ethanoic anhydride.</p>

        <p>
          <strong>(b) Esterification</strong>
        </p>
        <p>
          A carboxylic acid reacts with an alcohol in the presence of
          concentrated H₂SO₄ or dry HCl to form an ester and water. This is a
          reversible reaction.
        </p>
        <Formula expression="RCOOH + R′OH  ⇌[conc. H₂SO₄]  RCOOR′ + H₂O" />

        <p>
          <strong>
            (c) Reaction with phosphorus halides and thionyl chloride
          </strong>
        </p>
        <p>
          The –OH group of a carboxylic acid is replaced by a halogen to form an
          acyl halide.
        </p>
        <p>With PCl₅:</p>
        <Formula expression="RCOOH + PCl₅ → RCOCl + POCl₃ + HCl" />
        <p>With PCl₃:</p>
        <Formula expression="3 RCOOH + PCl₃ → 3 RCOCl + H₃PO₃" />
        <p>With SOCl₂:</p>
        <Formula expression="RCOOH + SOCl₂ → RCOCl + SO₂↑ + HCl↑" />
        <p>
          The notes point out that SO₂ and HCl are gases and escape, helping
          drive the reaction forward.
        </p>

        <p>
          <strong>(d) Reaction with ammonia</strong>
        </p>
        <p>
          Carboxylic acids react with ammonia to form ammonium carboxylate
          salts. On heating, the salt dehydrates to form an amide.
        </p>
        <Formula expression="RCOOH + NH₃ → RCOO⁻NH₄⁺  →[Δ, −H₂O]  RCONH₂" />
        <p>
          Example shown: ethanoic acid gives ammonium ethanoate, which on
          heating gives ethanamide.
        </p>

        <p>
          <strong>
            (e) Formation of amides using ammonia derivatives: phthalimide
            example
          </strong>
        </p>
        <p>
          The notes illustrate conversion of ammonium phthalate/phthalic acid
          derivative to phthalamide and then, on strong heating with loss of
          ammonia/water, to <strong>phthalimide</strong>. The sequence is
          included as a cyclic imide preparation example.
        </p>
      </Section>

      <Section topic={10} n={5} title="Reactions involving the –COOH group">
        <p>
          <strong>(a) Reduction</strong>
        </p>
        <p>
          Carboxylic acids are reduced to primary alcohols using strong reducing
          agents such as LiAlH₄ or diborane (B₂H₆), followed by hydrolysis.
        </p>
        <Formula expression="RCOOH  →[LiAlH₄ / ether, then H₃O⁺]  RCH₂OH" />

        <p>
          <strong>(b) Decarboxylation</strong>
        </p>
        <p>
          Decarboxylation is the removal of CO₂ from a carboxylic acid or its
          salt. Sodium salts of carboxylic acids heated with soda lime (NaOH +
          CaO) form hydrocarbons containing one carbon atom fewer.
        </p>
        <Formula expression="RCOONa + NaOH  →[CaO, Δ]  RH + Na₂CO₃" />

        <p>
          <strong>(c) Hell–Volhard–Zelinsky (HVZ) reaction</strong>
        </p>
        <p>
          Carboxylic acids containing an α-hydrogen undergo α-halogenation on
          treatment with chlorine or bromine in the presence of a small amount
          of red phosphorus.
        </p>
        <Formula expression="RCH₂COOH  →[X₂ / red P; H₂O]  RCHXCOOH" />
        <p>where X = Cl or Br. The product is an α-halo carboxylic acid.</p>
      </Section>

      <Section
        topic={10}
        n={6}
        title="Electrophilic substitution in aromatic carboxylic acids"
      >
        <p>
          The –COOH group is deactivating and <strong>meta-directing</strong> in
          electrophilic aromatic substitution.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Friedel–Crafts reactions do not generally occur because the –COOH
            group strongly deactivates the ring and can interact with the
            Lewis-acid catalyst.
          </li>
          <li>
            <p>Nitration gives mainly the meta product:</p>
            <div className="my-2">
              <Formula expression="C₆H₅COOH  →[conc. HNO₃ / conc. H₂SO₄]  m-NO₂C₆H₄COOH" />
            </div>
            <p>Product: m-nitrobenzoic acid.</p>
          </li>
          <li>
            <p>Bromination gives mainly the meta product:</p>
            <div className="my-2">
              <Formula expression="C₆H₅COOH  →[Br₂ / FeBr₃]  m-BrC₆H₄COOH" />
            </div>
            <p>Product: m-bromobenzoic acid.</p>
          </li>
        </ul>
      </Section>

      <Section
        topic={10}
        n={7}
        title="Uses of carboxylic acids and their derivatives"
      >
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Methanoic acid (formic acid):</strong> used in rubber,
            textile and leather industries.
          </li>
          <li>
            <strong>Ethanoic acid (acetic acid):</strong> used as a solvent and
            as vinegar in the food industry.
          </li>
          <li>
            <strong>Hexanedioic acid (adipic acid):</strong> used in the
            manufacture of nylon-6,6.
          </li>
          <li>
            <strong>Sodium benzoate:</strong> used as a food preservative.
          </li>
          <li>
            <strong>Higher fatty acids:</strong> used in the manufacture of
            soaps and detergents.
          </li>
        </ul>
      </Section>
    </div>
  );
}
