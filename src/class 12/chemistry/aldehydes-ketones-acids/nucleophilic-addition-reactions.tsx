import React from "react";
import { Section, M, Formula } from "./topic-ui";

export default function NucleophilicAdditionReactionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={6} n={1} title="General mechanism">
        <p>
          Because the <M tex="\mathrm{C=O}" /> bond is polar, a nucleophile
          attacks the electrophilic carbonyl carbon. The <M tex="\pi" />{" "}
          electrons shift to oxygen, producing an alkoxide intermediate.
          Protonation then gives the addition product.
        </p>
        <p>General scheme:</p>
        <Formula
          expression={String.raw`\mathrm{R_2C=O} + \mathrm{Nu^-} \to \mathrm{R_2C(O^-)(Nu)} \xrightarrow{\mathrm{H^+}} \mathrm{R_2C(OH)(Nu)}`}
        />
        <p>The reaction occurs in two broad steps:</p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Nucleophilic attack on the carbonyl carbon and formation of a
            tetrahedral alkoxide intermediate.
          </li>
          <li>
            Protonation of the oxygen atom to form the addition product.
          </li>
        </ol>
      </Section>

      <Section topic={6} n={2} title="Reactivity of aldehydes and ketones">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Aldehydes are generally more reactive towards nucleophilic addition
            than ketones.
          </li>
          <li>
            Aldehydes have less steric hindrance and only one alkyl/aryl
            substituent attached to the carbonyl carbon; ketones have two.
          </li>
          <li>
            Alkyl groups donate electron density, reducing the positive
            character of the carbonyl carbon. Therefore, increasing alkyl
            substitution generally decreases reactivity.
          </li>
          <li>
            Benzaldehyde is relatively less reactive than expected because
            resonance with the aromatic ring reduces the electrophilic character
            of its carbonyl carbon.
          </li>
          <li>
            Electron-withdrawing groups (for example,{" "}
            <M tex="\mathrm{\text{–}NO_2}" /> and halogens) increase carbonyl
            reactivity; electron-releasing groups (such as alkyl groups)
            decrease it.
          </li>
        </ul>
        <p>The reactivity sequence written in the notes is:</p>
        <Formula
          expression={String.raw`\mathrm{HCHO} > \mathrm{CH_3CHO} > \mathrm{CH_3CH_2CHO} > \mathrm{CH_3COCH_3} > \mathrm{CH_3COC_2H_5} > \text{(more substituted ketones)}`}
        />
      </Section>

      <Section topic={6} n={3} title="Addition of hydrogen cyanide (HCN)">
        <p>
          HCN adds to aldehydes and ketones to form{" "}
          <strong>cyanohydrins</strong>.
        </p>
        <Formula
          expression={String.raw`\mathrm{R_2C=O} + \mathrm{HCN} \rightleftharpoons \mathrm{R_2C(OH)CN}`}
        />
        <p>
          The cyanide ion attacks the carbonyl carbon, and the resulting
          alkoxide is protonated.
        </p>
      </Section>

      <Section
        topic={6}
        n={4}
        title="Addition of sodium hydrogen sulphite (NaHSO₃)"
      >
        <p>
          Aldehydes and many ketones react with sodium hydrogen sulphite to form
          crystalline bisulphite addition compounds.
        </p>
        <Formula
          expression={String.raw`\mathrm{R_2C=O} + \mathrm{NaHSO_3} \rightleftharpoons \mathrm{R_2C(OH)SO_3Na}`}
        />
        <p>
          The notes state that the equilibrium generally favours the product for
          aldehydes; for ketones it may lie more towards the reactants because
          of steric hindrance.
        </p>
      </Section>

      <Section topic={6} n={5} title="Addition of Grignard reagents">
        <p>
          Grignard reagents (<M tex="\mathrm{R'MgX}" />) add to the carbonyl
          group. Hydrolysis of the magnesium alkoxide gives an alcohol.
        </p>
        <Formula
          expression={String.raw`\mathrm{R_2C=O} + \mathrm{R'MgX} \to \mathrm{R_2C(OMgX)R'} \xrightarrow{\mathrm{H_2O\ /\ H^+}} \mathrm{R_2C(OH)R'}`}
        />
        <p>Product depends on the carbonyl compound:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Formaldehyde gives a primary alcohol.</li>
          <li>Other aldehydes give secondary alcohols.</li>
          <li>Ketones give tertiary alcohols.</li>
        </ul>
      </Section>

      <Section
        topic={6}
        n={6}
        title="Addition of alcohols: hemiacetals, acetals and ketals"
      >
        <p>
          In the presence of acid, one molecule of alcohol adds to an
          aldehyde/ketone to form a hemiacetal/hemiketal. Further reaction with
          alcohol gives an acetal/ketal with elimination of water.
        </p>
        <Formula
          expression={String.raw`\mathrm{RCHO} + \mathrm{ROH} \stackrel{\mathrm{H^+}}{\rightleftharpoons} \mathrm{RCH(OH)(OR)}\ \text{(hemiacetal)}`}
        />
        <Formula
          expression={String.raw`\mathrm{RCH(OH)(OR)} + \mathrm{ROH} \stackrel{\mathrm{H^+}}{\rightleftharpoons} \mathrm{RCH(OR)_2} + \mathrm{H_2O}\ \text{(acetal)}`}
        />
        <p>
          The notes also show ethylene glycol reacting with a carbonyl compound
          to form a cyclic acetal/ketal. This is used as a carbonyl protecting
          group.
        </p>
      </Section>

      <Section topic={6} n={7} title="Addition of ammonia and its derivatives">
        <p>
          Aldehydes and ketones react with ammonia and ammonia derivatives to
          form compounds containing a <M tex="\mathrm{C=N}" /> bond, with loss
          of water.
        </p>
        <p>General reaction:</p>
        <Formula
          expression={String.raw`\mathrm{R_2C=O} + \mathrm{H_2N\text{–}Z} \to \mathrm{R_2C=N\text{–}Z} + \mathrm{H_2O}`}
        />
        <p>Examples of Z and products:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{Z = H}" />: imine (with ammonia)
          </li>
          <li>
            <M tex="\mathrm{Z = OH}" />: oxime (with hydroxylamine,{" "}
            <M tex="\mathrm{NH_2OH}" />)
          </li>
          <li>
            <M tex="\mathrm{Z = NH_2}" />: hydrazone (with hydrazine,{" "}
            <M tex="\mathrm{NH_2NH_2}" />)
          </li>
          <li>
            <M tex="\mathrm{Z = \text{–}NH\text{–}C_6H_5}" />: phenylhydrazone
            (with phenylhydrazine)
          </li>
          <li>
            <M tex="\mathrm{Z = \text{–}NH\text{–}CONH_2}" />: semicarbazone
            (with semicarbazide)
          </li>
          <li>
            <M tex="\mathrm{Z = \text{–}NH\text{–}NH\text{–}C_6H_3(NO_2)_2}" />
            : 2,4-dinitrophenylhydrazone (with 2,4-DNPH)
          </li>
        </ul>
        <p>
          <strong>Schiff base:</strong> The notes identify the product as a
          Schiff base/substituted imine for the relevant primary-amine
          derivative.
        </p>
        <p>
          <strong>2,4-DNP test:</strong> 2,4-dinitrophenylhydrazine gives
          yellow, orange or red solid derivatives (2,4-DNP hydrazones). These
          are useful for characterising aldehydes and ketones.
        </p>
      </Section>

      <Section topic={6} n={8} title="Other addition reaction shown: hydration">
        <p>
          Water adds to a carbonyl group under acid catalysis to form a hydrate
          (gem-diol):
        </p>
        <Formula
          expression={String.raw`\mathrm{R_2C=O} + \mathrm{H_2O} \stackrel{\mathrm{H^+}}{\rightleftharpoons} \mathrm{R_2C(OH)_2}`}
        />
        <p>
          The notes depict the hydrate formation as an addition reaction of the
          carbonyl group.
        </p>
      </Section>
    </div>
  );
}
