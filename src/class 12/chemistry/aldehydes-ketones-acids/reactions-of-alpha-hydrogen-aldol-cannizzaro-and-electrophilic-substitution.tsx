// reactions-of-alpha-hydrogen-aldol-cannizzaro-and-electrophilic.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme, EqArrow,
} from "./topic-ui";

export default function ReactionsOfAlphaHydrogenTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 6.1 */}
      <Section topic={6} n={1} title="Acidity of alpha-hydrogen atoms">
        <p>
          A hydrogen atom on the carbon adjacent to the carbonyl group (the{" "}
          <strong>α-carbon</strong>) is more acidic than an ordinary C–H hydrogen.
          This is because:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
          <li>The strongly electron-withdrawing C=O group (–I effect) weakens the C–H bond at the α-carbon.</li>
          <li>Removal of the α-H gives an <strong>enolate ion</strong>, which is resonance-stabilised: the negative charge is delocalised over the α-carbon and the oxygen atom.</li>
        </ul>
        <Box title="Enolate resonance">
          <Formula expression={String.raw`{-}\overset{\alpha}{C}{-}\mathrm{C{=}O} \xrightarrow{\ \mathrm{OH^-}\ } \left[{=}\overset{\alpha}{C}{-}\mathrm{C{-}O^-} \longleftrightarrow {-}\overset{\alpha}{C}{=}\mathrm{C{-}O^-}\right]\ \text{enolate ion}`} />
          <p className="mt-2 text-neutral-700">
            More easily the proton is donated, the more acidic the substance is. The
            enolate is a powerful nucleophile at the α-carbon.
          </p>
        </Box>
        <Note>
          Only those aldehydes and ketones that have <strong>at least one α-hydrogen</strong>
          can undergo aldol condensation, halogenation and other α-H reactions.
          Compounds without α-H (e.g. HCHO, benzaldehyde, (CH₃)₃CCHO) cannot.
        </Note>
      </Section>

      {/* 6.2 */}
      <Section topic={6} n={2} title="Aldol condensation">
        <p>
          When an aldehyde or ketone with at least one α-H is treated with{" "}
          <strong>dilute NaOH (or dilute acid)</strong>, two molecules condense to
          give a <strong>β-hydroxy carbonyl compound (aldol)</strong>. On heating,
          the aldol loses water to give an <strong>α,β-unsaturated carbonyl
          compound</strong>.
        </p>
        <Box title="Overall equation: ethanal → aldol → but-2-enal">
          <ReactionScheme
            label="Step 1 — aldol formation"
            steps={[
              { node: <M tex="2\,\mathrm{CH_3CHO}" />,
                arrow: { above: "dil. NaOH, 273 K", width: 155 } },
              { node: <M tex="\mathrm{CH_3CH(OH)CH_2CHO}" /> },
            ]}
          />
          <ReactionScheme
            label="Step 2 — dehydration (heating)"
            steps={[
              { node: <M tex="\mathrm{CH_3CH(OH)CH_2CHO}" />,
                arrow: { above: "Δ, −H₂O", width: 110 } },
              { node: <M tex="\mathrm{CH_3CH{=}CHCHO}" /> },
            ]}
          />
          <p className="mt-1 text-neutral-500 text-xs">3-Hydroxybutanal (aldol) → but-2-enal (crotonaldehyde)</p>
        </Box>
        <Box title="Mechanism of aldol condensation" tone="muted">
          <p className="mb-2 font-medium text-neutral-800">Step 1 — enolate formation (slow)</p>
          <ReactionScheme
            steps={[
              { node: <M tex="\mathrm{OH^- + CH_3CHO}" />,
                arrow: { eq: true, width: 80 } },
              { node: <M tex="\mathrm{^-CH_2CHO + H_2O}" /> },
            ]}
          />
          <p className="mb-2 mt-3 font-medium text-neutral-800">Step 2 — nucleophilic attack of enolate on another aldehyde molecule</p>
          <ReactionScheme
            steps={[
              { node: <M tex="\mathrm{^-CH_2CHO + CH_3CHO}" />,
                arrow: { above: "nucleophilic attack", width: 165 } },
              { node: <M tex="\mathrm{CH_3C(O^-)HCH_2CHO}" /> },
            ]}
          />
          <p className="mb-2 mt-3 font-medium text-neutral-800">Step 3 — protonation</p>
          <ReactionScheme
            steps={[
              { node: <M tex="\mathrm{CH_3C(O^-)HCH_2CHO + H_2O}" />,
                arrow: { eq: true, width: 90 } },
              { node: <M tex="\mathrm{CH_3CH(OH)CH_2CHO + OH^-}" /> },
            ]}
          />
        </Box>
      </Section>

      {/* 6.3 */}
      <Section topic={6} n={3} title="Cross aldol condensation">
        <p>
          When two <strong>different</strong> carbonyl compounds are mixed with dilute
          alkali, up to <strong>four products</strong> can form (two self-aldols + two
          crossed-aldols). The reaction is useful only when one of the two reactants has
          no α-H (and so cannot act as the nucleophile).
        </p>
        <Box title="Useful case: benzaldehyde + ethanal → cinnamaldehyde">
          <p className="text-neutral-700 mb-2">
            Benzaldehyde has <strong>no α-H</strong> (the ring carbon next to CHO has no H),
            so it can only act as the electrophile. Ethanal acts as the nucleophile (through
            its enolate).
          </p>
          <ReactionScheme
            label="Cross aldol: benzaldehyde + ethanal"
            steps={[
              { node: <M tex="\mathrm{C_6H_5CHO + CH_3CHO}" />,
                arrow: { above: "dil. NaOH, 273 K", width: 165 } },
              { node: <M tex="\mathrm{C_6H_5CH(OH)CH_2CHO}" />,
                arrow: { above: "−H₂O, Δ", width: 100 } },
              { node: <M tex="\mathrm{C_6H_5CH{=}CHCHO}" /> },
            ]}
          />
          <p className="mt-1 text-neutral-500 text-xs">
            Product: 3-phenylprop-2-enal (cinnamaldehyde)
          </p>
        </Box>
        <Note>
          When both reactants have α-H atoms (e.g. ethanal + propanal), four
          products form and the reaction is not synthetically useful. Always choose
          one reactant without α-H for a clean crossed aldol.
        </Note>
        <Example
          title="Example: convert ethanal to but-2-enal"
          problem="Starting from ethanal, how would you prepare but-2-enal?"
          solution={String.raw`\begin{aligned}
2\,\mathrm{CH_3CHO}
  &\xrightarrow{\ \text{dil. NaOH, 273 K}\ }
  \mathrm{CH_3CH(OH)CH_2CHO}\\[6pt]
  &\xrightarrow{\ \Delta,\;-\mathrm{H_2O}\ }
  \mathrm{CH_3CH{=}CHCHO}\\[4pt]
&\qquad\text{(but-2-enal / crotonaldehyde)}
\end{aligned}`}
        />
      </Section>

      {/* 6.4 */}
      <Section topic={6} n={4} title="Cannizzaro reaction">
        <p>
          Aldehydes <strong>without any α-H</strong>, when heated with{" "}
          <strong>concentrated (50%) NaOH</strong>, undergo a simultaneous
          oxidation-reduction (disproportionation). One molecule is oxidised to the
          carboxylic acid salt; the other is reduced to the primary alcohol.
        </p>
        <Box title="Examples">
          <ReactionScheme
            label="Formaldehyde (methanal)"
            steps={[
              { node: <M tex="2\,\mathrm{HCHO}" />,
                arrow: { above: "conc. NaOH (50%)", width: 165 } },
              { node: <M tex="\mathrm{CH_3OH + HCOONa}" /> },
            ]}
          />
          <ReactionScheme
            label="Benzaldehyde"
            steps={[
              { node: <M tex="2\,\mathrm{C_6H_5CHO}" />,
                arrow: { above: "conc. NaOH (50%)", width: 165 } },
              { node: <M tex="\mathrm{C_6H_5CH_2OH + C_6H_5COONa}" /> },
            ]}
          />
        </Box>
        <Box title="Mechanism" tone="muted">
          <p className="text-neutral-700 mb-2">
            <strong>Step 1 (fast):</strong> OH⁻ makes nucleophilic addition to one
            aldehyde molecule to give an alkoxide.
          </p>
          <ReactionScheme
            steps={[
              { node: <M tex="\mathrm{C_6H_5CHO + NaOH}" />,
                arrow: { above: "fast", width: 90 } },
              { node: <M tex="\mathrm{C_6H_5CH(OH)ONa}" /> },
            ]}
          />
          <p className="text-neutral-700 mb-2 mt-3">
            <strong>Step 2 (slow, rate-determining):</strong> hydride transfer from the
            alkoxide to a second molecule of aldehyde.
          </p>
          <ReactionScheme
            steps={[
              { node: <M tex="\mathrm{C_6H_5CH(OH)ONa + C_6H_5CHO}" />,
                arrow: { above: "H⁻ transfer, slow", width: 165 } },
              { node: <M tex="\mathrm{C_6H_5CH_2ONa + C_6H_5COONa}" /> },
            ]}
          />
          <p className="text-neutral-700 mt-2">
            <strong>Step 3 (fast):</strong> proton transfer from water regenerates
            benzyl alcohol and sodium benzoate.
          </p>
        </Box>
        <Example
          title="Example: deduce the structure"
          problem="Compound A (characteristic odour) with conc. NaOH gives B (C₇H₈O) and C (sodium salt of an acid). B oxidises with CrO₃ back to A. C heated with soda lime gives benzene. Identify A, B, C."
          solution={String.raw`\begin{aligned}
&\text{Cannizzaro reaction with NaOH}\\
&\Rightarrow A \text{ has no } \alpha\text{-H and is an aromatic aldehyde}\\[4pt]
&B\ (\text{C}_7\text{H}_8\text{O}) \text{ oxidises back to A}\\
&\Rightarrow B = \text{benzyl alcohol, C}_6\text{H}_5\text{CH}_2\text{OH}\\[4pt]
&A = \text{benzaldehyde, C}_6\text{H}_5\text{CHO}\\
&C = \text{sodium benzoate, C}_6\text{H}_5\text{COONa}\\[4pt]
&\text{Soda lime on C} \Rightarrow \text{benzene (decarboxylation)}
\end{aligned}`}
        />
      </Section>

      {/* 6.5 */}
      <Section topic={6} n={5} title="Electrophilic substitution reactions of benzaldehyde">
        <p>
          The –CHO group is a <strong>deactivating and meta-directing</strong> group for
          electrophilic aromatic substitution. The carbonyl group withdraws electron
          density from the ortho and para positions by resonance, leaving the meta
          position relatively electron-rich.
        </p>
        <Box title="Resonance explanation">
          <Formula expression={String.raw`\mathrm{C_6H_5CHO} \longleftrightarrow\ ^+\mathrm{C_6H_4(CHO)^-}\ \text{at o/p}\ \Rightarrow \text{meta attack preferred}`} />
        </Box>
        <Table
          minWidth="min-w-[480px]"
          head={["Reaction", "Reagents", "Product"]}
          rows={[
            ["Nitration", "conc. HNO₃ + conc. H₂SO₄",
              <M key="a" tex="\mathrm{m{-}O_2NC_6H_4CHO}" />],
            ["Bromination", "Br₂, FeBr₃",
              <M key="b" tex="\mathrm{m{-}BrC_6H_4CHO}" />],
            ["Friedel–Crafts acylation", "Does not occur easily — ring too deactivated", "—"],
          ]}
        />
        <Note>
          Friedel–Crafts reactions (both acylation and alkylation) fail with
          benzaldehyde because the ring is deactivated by –CHO and AlCl₃ complexes
          with the carbonyl oxygen.
        </Note>
      </Section>

      {/* 6.6 */}
      <Section topic={6} n={6} title="Uses of aldehydes and ketones">
        <Table
          minWidth="min-w-[480px]"
          head={["Compound", "Use"]}
          rows={[
            ["Methanal (40% aq. = formalin)", "Preserving biological specimens; making bakelite"],
            ["Methanal (HCHO)", "Manufacture of plastics, resins and disinfectants"],
            ["Ethanal (CH₃CHO)", "Precursor for acetic acid, ethyl acetate, vinyl acetate, drugs"],
            ["Propanone (acetone)", "Common solvent; nail-polish remover; making Plexiglas"],
            ["Benzaldehyde (C₆H₅CHO)", "Perfumes, flavours, dyes"],
            ["Cinnamaldehyde", "Flavouring (cinnamon)"],
            ["Vanillin", "Flavouring (vanilla)"],
            ["Higher aldehydes/ketones", "Flavouring and sweetening agents"],
          ]}
        />
      </Section>
    </div>
  );
}