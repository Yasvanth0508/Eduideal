// nucleophilic-addition-reactions.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme, EqArrow,
} from "./topic-ui";

const ammoniaDeriv = [
  { z: "H", reagent: "NH₃", product: "Imine (aldimine/alkylimine)", suffix: "none — unstable primary product" },
  { z: "R", reagent: "RNH₂ (primary amine)", product: "Schiff base (N-substituted imine)", suffix: "named as N-alkylimine" },
  { z: "OH", reagent: "NH₂OH (hydroxylamine)", product: "Oxime", suffix: "-oxime" },
  { z: "NH₂", reagent: "NH₂NH₂ (hydrazine)", product: "Hydrazone", suffix: "-hydrazone" },
  { z: "NHCONH₂", reagent: "NH₂NHCONH₂ (semicarbazide)", product: "Semicarbazone", suffix: "-semicarbazone" },
  { z: "NHC₆H₃(NO₂)₂", reagent: "2,4-Dinitrophenylhydrazine (2,4-DNP)", product: "2,4-DNP derivative", suffix: "yellow/orange/red solid — identifies C=O" },
];

export default function NucleophilicAdditionReactionsTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 4.1 */}
      <Section topic={4} n={1} title="Addition of hydrogen cyanide (HCN) → cyanohydrin">
        <p>
          Aldehydes and methyl ketones react with HCN to give{" "}
          <strong>cyanohydrins</strong>. The reaction is base-catalysed: OH⁻ generates
          the CN⁻ nucleophile.
        </p>
        <ReactionScheme
          label="Generation of the nucleophile"
          steps={[
            { node: <M tex="\mathrm{HCN + OH^-}" />,
              arrow: { eq: true, width: 70 } },
            { node: <M tex="\mathrm{CN^- + H_2O}" /> },
          ]}
        />
        <ReactionScheme
          label="CN⁻ attacks the carbonyl carbon"
          steps={[
            { node: <M tex="\mathrm{C{=}O + CN^-}" />,
              arrow: { eq: true, width: 70 } },
            { node: <M tex="\mathrm{C(CN)(O^-)}" />,
              arrow: { above: "H⁺", width: 65 } },
            { node: <M tex="\mathrm{C(CN)(OH)}" /> },
          ]}
        />
        <Box title="Synthetic utility of cyanohydrins" tone="muted">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>Hydrolysis of the CN group gives an α-hydroxy acid. Example: ethanal → lactonitrile → lactic acid.</li>
            <li>Reduction of CN gives an α-amino alcohol.</li>
            <li>Cyanohydrin formation increases the carbon chain by one carbon.</li>
          </ul>
        </Box>
        <Note>
          Ketones with bulky groups (e.g. 2,4,6-trimethylcyclohexanone) give poor yields
          because steric hindrance blocks the CN⁻ attack. Cyclohexanone gives good yields
          because the ring holds the groups back.
        </Note>
        <Example
          title="Example: ethanal to lactic acid"
          problem="How would you convert ethanal to 2-hydroxypropanoic acid (lactic acid)?"
          solution={String.raw`\begin{aligned}
\mathrm{CH_3CHO} &+ \mathrm{HCN}
  \xrightarrow{\ \mathrm{OH^-}\ }
  \mathrm{CH_3CH(OH)CN}\\[6pt]
  &\xrightarrow{\ \mathrm{H_3O^+/\Delta}\ }
  \mathrm{CH_3CH(OH)COOH}\\[4pt]
&\qquad\text{(lactic acid, 2-hydroxypropanoic acid)}
\end{aligned}`}
        />
      </Section>

      {/* 4.2 */}
      <Section topic={4} n={2} title="Addition of sodium hydrogensulphite (NaHSO₃)">
        <p>
          Aldehydes and methyl ketones (and some cyclic ketones) react with a saturated
          solution of NaHSO₃ to give a white crystalline <strong>bisulphite adduct</strong>.
        </p>
        <ReactionScheme
          label="Addition of NaHSO₃"
          steps={[
            { node: <M tex="\mathrm{C{=}O + NaHSO_3}" />,
              arrow: { eq: true, width: 80 } },
            { node: <M tex="\mathrm{C(OH)(SO_3Na)}" />,
              arrow: { above: "proton transfer", width: 120 } },
            { node: <M tex="\mathrm{C(OH)(OSO_2Na)}" /> },
          ]}
        />
        <Box title="Equilibrium direction" tone="muted">
          <ul className="list-disc space-y-1 pl-5 text-neutral-700">
            <li><strong>Aldehydes:</strong> equilibrium lies to the right — good yield of adduct.</li>
            <li><strong>Methyl ketones:</strong> equilibrium lies to the right, but yield is lower.</li>
            <li><strong>Ketones with two large groups:</strong> equilibrium lies to the left due to steric hindrance — no adduct forms.</li>
          </ul>
        </Box>
        <Box title="Uses">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Purification:</strong> the adduct is a solid that can be filtered off.
              Treating with dilute acid or alkali regenerates the pure aldehyde.
            </li>
            <li>
              <strong>Separation:</strong> a mixture of an aldehyde and a ketone (with no
              methyl ketone character) can be separated because only the aldehyde forms the
              adduct.
            </li>
          </ul>
          <ReactionScheme
            label="Regeneration of the carbonyl compound"
            steps={[
              { node: <M tex="\mathrm{adduct}" />,
                arrow: { above: "dil. HCl or NaOH", width: 155 } },
              { node: <M tex="\mathrm{RCHO\ or\ RCOR'}" /> },
            ]}
          />
        </Box>
      </Section>

      {/* 4.3 */}
      <Section topic={4} n={3} title="Addition of Grignard reagents">
        <p>
          Grignard reagents (R′MgX) are strong nucleophiles that add to the carbonyl
          group. After hydrolysis with dilute acid, the product is an alcohol.
        </p>
        <ReactionScheme
          label="General Grignard addition"
          steps={[
            { node: <M tex="\mathrm{C{=}O + R'MgX}" />,
              arrow: { above: "dry ether", width: 110 } },
            { node: <M tex="\mathrm{C(R')(OMgX)}" />,
              arrow: { above: "H₃O⁺", width: 80 } },
            { node: <M tex="\mathrm{C(R')(OH)\ +\ MgXOH}" /> },
          ]}
        />
        <Table
          minWidth="min-w-[520px]"
          head={["Starting carbonyl", "Product", "Class of alcohol"]}
          rows={[
            [<M key="a" tex="\mathrm{HCHO}" />,
             <M key="b" tex="\mathrm{RCH_2OH}" />,
             "Primary (1°)"],
            [<M key="c" tex="\mathrm{RCHO}" />,
             <M key="d" tex="\mathrm{RCH(OH)R'}" />,
             "Secondary (2°)"],
            [<M key="e" tex="\mathrm{RCOR'}" />,
             <M key="f" tex="\mathrm{RC(OH)(R')(R'')}" />,
             "Tertiary (3°)"],
          ]}
        />
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: ethanal + CH₃MgBr"
            problem="Write the product when ethanal reacts with CH₃MgBr followed by H₃O⁺."
            solution={String.raw`\begin{aligned}
\mathrm{CH_3CHO} &+ \mathrm{CH_3MgBr}
  \xrightarrow{\ \text{ether}\ }
  \mathrm{CH_3CH(OMgBr)CH_3}\\[6pt]
  &\xrightarrow{\ \mathrm{H_3O^+}\ }
  \mathrm{CH_3CH(OH)CH_3}\\[4pt]
&\qquad\text{(propan-2-ol, a 2° alcohol)}
\end{aligned}`}
          />
          <Example
            title="Example: propanone + CH₃MgBr"
            problem="Write the product when propanone reacts with CH₃MgBr followed by H₃O⁺."
            solution={String.raw`\begin{aligned}
\mathrm{CH_3COCH_3} &+ \mathrm{CH_3MgBr}
  \to
  \mathrm{(CH_3)_3COMgBr}\\[6pt]
  &\xrightarrow{\ \mathrm{H_3O^+}\ }
  \mathrm{(CH_3)_3COH}\\[4pt]
&\qquad\text{(2-methylpropan-2-ol, a 3° alcohol)}
\end{aligned}`}
          />
        </div>
      </Section>

      {/* 4.4 */}
      <Section topic={4} n={4} title="Addition of alcohols → hemiacetals and acetals">
        <p>
          Aldehydes react with one equivalent of a dry alcohol in the presence of
          dry HCl gas to give a <strong>hemiacetal</strong>. A second equivalent of
          alcohol then gives an <strong>acetal</strong>, with loss of water.
        </p>
        <ReactionScheme
          label="Step 1 — hemiacetal formation (reversible)"
          steps={[
            { node: <M tex="\mathrm{RCHO + R'OH}" />,
              arrow: { above: "dry HCl", eq: true, width: 90 } },
            { node: <M tex="\mathrm{RCH(OH)(OR')}" /> },
          ]}
        />
        <ReactionScheme
          label="Step 2 — acetal formation"
          steps={[
            { node: <M tex="\mathrm{RCH(OH)(OR')\ +\ R'OH}" />,
              arrow: { above: "H⁺", below: "−H₂O", width: 110 } },
            { node: <M tex="\mathrm{RCH(OR')_2\ +\ H_2O}" /> },
          ]}
        />
        <Box title="Ketones + ethylene glycol → cyclic ketal" tone="muted">
          <p className="text-neutral-700">
            Ketones react with ethylene glycol under acid catalysis to give a
            five-membered cyclic ketal (1,3-dioxolane). This is the standard
            method for <strong>protecting a ketone</strong> during a reaction on
            another part of the molecule.
          </p>
          <ReactionScheme
            label="Ketal (cyclic acetal) formation"
            steps={[
              { node: <M tex="\mathrm{RCOR' + HOCH_2CH_2OH}" />,
                arrow: { above: "H⁺, −H₂O", width: 120 } },
              { node: <M tex="\mathrm{cyclic\ ketal}" /> },
            ]}
          />
          <p className="mt-2 text-neutral-700">
            Treating the ketal with dilute aqueous acid regenerates the ketone
            (deprotection).
          </p>
        </Box>
        <Note>
          Acetals and ketals are stable to base and to most nucleophiles, which makes
          them ideal protecting groups in multi-step synthesis.
        </Note>
      </Section>

      {/* 4.5 */}
      <Section topic={4} n={5} title="Addition of ammonia and its derivatives">
        <p>
          Ammonia and compounds of the type H₂N–Z react with the carbonyl group by
          addition-elimination. First, H₂N–Z adds to C=O to give an unstable
          carbinolamine; water is then eliminated to give a C=N–Z product.
        </p>
        <ReactionScheme
          label="General addition-elimination"
          steps={[
            { node: <M tex="\mathrm{C{=}O + H_2N{-}Z}" />,
              arrow: { eq: true, width: 80 } },
            { node: <M tex="\mathrm{C(OH)(NHZ)}" />,
              arrow: { above: "−H₂O", width: 80 } },
            { node: <M tex="\mathrm{C{=}N{-}Z + H_2O}" /> },
          ]}
        />

        <Table
          minWidth="min-w-[640px]"
          head={["Z group (in H₂N–Z)", "Reagent", "Product name", "Notes"]}
          rows={ammoniaDeriv.map((r) => [
            r.z, r.reagent, r.product, r.suffix,
          ])}
        />

        <Box title="2,4-DNP test (identification of carbonyl compounds)">
          <p className="text-neutral-700">
            2,4-Dinitrophenylhydrazine (2,4-DNP or Brady's reagent) gives a bright
            yellow, orange or red precipitate with any aldehyde or ketone. The colour
            deepens with increasing conjugation.
          </p>
          <ReactionScheme
            label="2,4-DNP derivative formation"
            steps={[
              { node: <M tex="\mathrm{C{=}O}" />,
                arrow: { above: "2,4-DNP, H⁺", width: 120 } },
              { node: <M tex="\mathrm{C{=}N{-}NH{-}C_6H_3(NO_2)_2}" /> },
            ]}
          />
          <Note>
            The melting point of the 2,4-DNP derivative is used to identify the
            specific aldehyde or ketone by comparison with known values.
          </Note>
        </Box>

        <Box title="Why only one NH₂ of semicarbazide reacts" tone="muted">
          <p className="text-neutral-700">
            Semicarbazide has three nitrogen atoms. The lone pairs on N-1 and N-2
            are delocalised into the C=O of the semicarbazide's own urea group by
            resonance, leaving only <strong>N-3</strong> (the terminal –NH₂) with
            a free lone pair available to attack a carbonyl compound.
          </p>
          <Formula expression={String.raw`\mathrm{H_2N^{(3)}{-}NH^{(2)}{-}CO{-}NH_2^{(1)}}\ \longrightarrow\ \text{only N-3 is nucleophilic}`} />
        </Box>

        <Box title="pH control is critical">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Too acidic:</strong> the amine reagent (H₂N–Z) is protonated to
              H₃N⁺–Z. It loses its lone pair and cannot act as a nucleophile.
            </li>
            <li>
              <strong>Too basic:</strong> OH⁻ competes with H₂N–Z as a nucleophile
              and the dehydration step (elimination of water) is also suppressed.
            </li>
            <li>
              <strong>Optimal pH ≈ 3.5–5</strong> (mildly acidic): enough H⁺ to
              protonate the leaving OH group in the dehydration step, but the amine is
              still mostly unprotonated.
            </li>
          </ul>
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: oxime and semicarbazone of propanone"
            problem="Draw the structures of propanone oxime and propanone semicarbazone."
            solution={String.raw`\begin{aligned}
&\text{Oxime: }
\mathrm{(CH_3)_2C{=}N{-}OH}\\[6pt]
&\text{Semicarbazone: }
\mathrm{(CH_3)_2C{=}N{-}NH{-}CO{-}NH_2}
\end{aligned}`}
          />
          <Example
            title="Example: semicarbazone of ethanal"
            problem="Write the structure of the semicarbazone of ethanal."
            solution={String.raw`\mathrm{CH_3CH{=}N{-}NH{-}CONH_2}`}
            note="The C=N bond replaces the C=O bond. Water is the other product."
          />
        </div>
      </Section>
    </div>
  );
}