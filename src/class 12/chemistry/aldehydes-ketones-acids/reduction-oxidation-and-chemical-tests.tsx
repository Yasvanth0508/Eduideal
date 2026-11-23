// reduction-oxidation-and-chemical-tests.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme,
} from "./topic-ui";

const distinctionTable = [
  {
    pair: "Propanal vs propanone",
    test: "Tollens' test",
    result: "Propanal: silver mirror. Propanone: no reaction.",
  },
  {
    pair: "Ethanal vs propanal",
    test: "Iodoform test (I₂/NaOH)",
    result: "Ethanal: yellow CHI₃↓. Propanal: no yellow precipitate.",
  },
  {
    pair: "Pentan-2-one vs pentan-3-one",
    test: "Iodoform test",
    result: "Pentan-2-one (CH₃CO–): yellow CHI₃↓. Pentan-3-one: no reaction.",
  },
  {
    pair: "Acetophenone vs benzophenone",
    test: "Iodoform test",
    result: "Acetophenone (CH₃CO–): yellow CHI₃↓. Benzophenone: no reaction.",
  },
  {
    pair: "Benzaldehyde vs acetophenone",
    test: "Tollens' test",
    result: "Benzaldehyde: silver mirror. Acetophenone: no reaction.",
  },
  {
    pair: "Acetaldehyde vs benzaldehyde",
    test: "Fehling's test",
    result: "Acetaldehyde: red-brown Cu₂O↓. Benzaldehyde: no reaction.",
  },
  {
    pair: "Benzaldehyde vs benzoic acid",
    test: "NaHCO₃ test",
    result: "Benzoic acid: CO₂ effervescence. Benzaldehyde: no reaction.",
  },
];

export default function ReductionOxidationAndChemicalTestsTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 5.1 */}
      <Section topic={5} n={1} title="Reduction to alcohols">
        <p>
          Both aldehydes and ketones can be reduced to alcohols. Aldehydes give
          primary alcohols; ketones give secondary alcohols.
        </p>
        <div className="grid gap-3 lg:grid-cols-2">
          <ReactionScheme
            label="Catalytic hydrogenation"
            steps={[
              { node: <M tex="\mathrm{RCHO}" />,
                arrow: { above: "H₂, Ni/Pt/Pd", width: 120 } },
              { node: <M tex="\mathrm{RCH_2OH}" /> },
            ]}
          />
          <ReactionScheme
            label="NaBH₄ or LiAlH₄"
            steps={[
              { node: <M tex="\mathrm{RCOR'}" />,
                arrow: { above: "NaBH₄ or LiAlH₄", below: "then H₃O⁺", width: 155 } },
              { node: <M tex="\mathrm{RCH(OH)R'}" /> },
            ]}
          />
        </div>
        <Note>
          NaBH₄ in aqueous methanol is a milder reagent — it reduces C=O but not
          C=C. LiAlH₄ in dry ether is stronger and reduces both. For selective
          reduction of C=O in the presence of C=C, use NaBH₄.
        </Note>
      </Section>

      {/* 5.2 */}
      <Section topic={5} n={2} title="Reduction to hydrocarbons (C=O → CH₂)">

        <Box title="Clemmensen reduction">
          <p className="text-neutral-700">
            The carbonyl group is reduced to –CH₂– using{" "}
            <strong>zinc amalgam (Zn–Hg) with concentrated HCl</strong>.
            Suitable for acid-stable compounds.
          </p>
          <ReactionScheme
            label="Clemmensen reduction"
            steps={[
              { node: <M tex="\mathrm{C{=}O}" />,
                arrow: { above: "Zn–Hg, conc. HCl", width: 155 } },
              { node: <M tex="\mathrm{CH_2 + H_2O}" /> },
            ]}
          />
          <Example
            title="Example: propanone to propane"
            problem="Convert propanone to propane."
            solution={String.raw`\mathrm{CH_3COCH_3} \xrightarrow{\ \mathrm{Zn{-}Hg,\;conc.\;HCl}\ } \mathrm{CH_3CH_2CH_3}`}
          />
        </Box>

        <Box title="Wolff–Kishner reduction">
          <p className="text-neutral-700">
            The carbonyl group is first converted to a hydrazone using{" "}
            <strong>NH₂NH₂</strong>, then the hydrazone is decomposed by{" "}
            <strong>KOH in ethylene glycol at high temperature</strong>, releasing
            N₂ and giving the hydrocarbon. Suitable for base-stable compounds.
          </p>
          <ReactionScheme
            label="Step 1 — hydrazone formation"
            steps={[
              { node: <M tex="\mathrm{C{=}O}" />,
                arrow: { above: "NH₂NH₂, −H₂O", width: 130 } },
              { node: <M tex="\mathrm{C{=}NNH_2}" /> },
            ]}
          />
          <ReactionScheme
            label="Step 2 — Wolff–Kishner decomposition"
            steps={[
              { node: <M tex="\mathrm{C{=}NNH_2}" />,
                arrow: { above: "KOH, ethylene glycol, Δ", width: 180 } },
              { node: <M tex="\mathrm{CH_2 + N_2}" /> },
            ]}
          />
          <Note>
            Clemmensen uses acidic conditions; Wolff–Kishner uses basic conditions.
            Choose the method that is compatible with other functional groups in the
            molecule.
          </Note>
        </Box>
      </Section>

      {/* 5.3 */}
      <Section topic={5} n={3} title="Oxidation">

        <Box title="Oxidation of aldehydes → carboxylic acids">
          <p className="text-neutral-700">
            Aldehydes are <strong>easily oxidised</strong> to carboxylic acids even
            by weak oxidising agents. The aldehyde hydrogen makes this possible.
          </p>
          <ReactionScheme
            label="With a strong oxidant"
            steps={[
              { node: <M tex="\mathrm{RCHO}" />,
                arrow: { above: "[O], strong", width: 115 } },
              { node: <M tex="\mathrm{RCOOH}" /> },
            ]}
          />
        </Box>

        <Box title="Oxidation of ketones" tone="muted">
          <p className="text-neutral-700">
            Ketones are <strong>resistant to mild oxidation</strong>. Under
            vigorous conditions (hot conc. KMnO₄) they undergo C–C bond cleavage on
            both sides of the carbonyl, giving a mixture of carboxylic acids with
            fewer carbons.
          </p>
          <ReactionScheme
            label="Vigorous oxidation of a ketone"
            steps={[
              { node: <M tex="\mathrm{RCOCH_2R'}" />,
                arrow: { above: "[O], vigorous", width: 135 } },
              { node: <M tex="\mathrm{RCOOH + R'CH_2COOH}" /> },
            ]}
          />
          <Note>
            By counting the carbons in the two acid fragments, you can deduce the
            structure of the original ketone — a classic structure-determination
            technique.
          </Note>
        </Box>
      </Section>

      {/* 5.4 */}
      <Section topic={5} n={4} title="Tollens' test (silver mirror test)">
        <p>
          <strong>Tollens' reagent</strong> is an ammoniacal silver nitrate solution
          containing the complex ion [Ag(NH₃)₂]⁺. Aldehydes reduce it; ketones do not.
        </p>
        <Box title="Reaction">
          <Formula expression={String.raw`\mathrm{RCHO + 2[Ag(NH_3)_2]^+ + 3OH^-} \longrightarrow \mathrm{RCOO^- + 2Ag\downarrow + 2H_2O + 4NH_3}`} />
          <p className="mt-2 text-neutral-700">
            Silver deposits as a bright mirror on the inside of the glass (the{" "}
            <strong>silver mirror</strong>).
          </p>
        </Box>
        <Table
          minWidth="min-w-[480px]"
          head={["Compound", "Result with Tollens'"]}
          rows={[
            ["Aliphatic aldehyde", "Silver mirror ✓"],
            ["Aromatic aldehyde (benzaldehyde)", "Silver mirror ✓"],
            ["Ketone", "No reaction ✗"],
            ["Formic acid (HCOOH)", "Silver mirror ✓ (also an aldehyde-like reducing agent)"],
          ]}
        />
        <Note>
          Tollens' reagent must be freshly prepared. The residue, if allowed to dry,
          forms explosive silver nitride. Always add dilute acid to destroy it after use.
        </Note>
      </Section>

      {/* 5.5 */}
      <Section topic={5} n={5} title="Fehling's test">
        <p>
          Fehling's reagent is a mixture of:
        </p>
        <ul className="list-disc space-y-1 pl-5 text-neutral-700">
          <li><strong>Fehling's solution A:</strong> aqueous CuSO₄.</li>
          <li><strong>Fehling's solution B:</strong> alkaline sodium potassium tartrate (Rochelle salt, NaKC₄H₄O₆·4H₂O).</li>
        </ul>
        <Box title="Reaction">
          <Formula expression={String.raw`\mathrm{RCHO + 2Cu^{2+} + 5OH^-} \longrightarrow \mathrm{RCOO^- + Cu_2O\downarrow + 3H_2O}`} />
          <p className="mt-2 text-neutral-700">
            Cu₂O is a <strong>red-brown precipitate</strong>. The blue Cu²⁺ colour
            disappears.
          </p>
        </Box>
        <Table
          minWidth="min-w-[480px]"
          head={["Compound", "Result with Fehling's"]}
          rows={[
            ["Aliphatic aldehyde", "Red-brown Cu₂O precipitate ✓"],
            ["Aromatic aldehyde (benzaldehyde)", "No reaction ✗"],
            ["Ketone", "No reaction ✗"],
          ]}
        />
        <Note>
          Fehling's test distinguishes aliphatic aldehydes from both ketones and
          aromatic aldehydes. Tollens' test does not distinguish aliphatic from
          aromatic aldehydes.
        </Note>
      </Section>

      {/* 5.6 */}
      <Section topic={5} n={6} title="Iodoform (haloform) test">
        <p>
          Methyl ketones (<M tex="\mathrm{CH_3CO{-}R}" />) and ethanal
          (CH₃CHO) react with I₂ in NaOH to give{" "}
          <strong>iodoform (CHI₃)</strong>, a yellow precipitate with a distinctive
          antiseptic smell.
        </p>
        <Formula expression={String.raw`\mathrm{R{-}CO{-}CH_3 + 3I_2 + 4NaOH} \longrightarrow \mathrm{RCOONa + CHI_3\downarrow + 3NaI + 3H_2O}`} />
        <Box title="Compounds that give a positive iodoform test" tone="muted">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>Ethanal (CH₃CHO) — the only aldehyde.</li>
            <li>Methyl ketones: CH₃COCH₃, CH₃COC₂H₅, C₆H₅COCH₃ (acetophenone), etc.</li>
            <li>Secondary alcohols of the type CH₃CH(OH)R — these are oxidised in situ to methyl ketones by NaOI.</li>
            <li>Ethanol (CH₃CH₂OH) — oxidised in situ to ethanal by NaOI.</li>
          </ul>
        </Box>
        <Table
          minWidth="min-w-[520px]"
          head={["Compound", "Contains CH₃CO–?", "Iodoform test"]}
          rows={[
            [<M key="a" tex="\mathrm{CH_3CHO}" />, "Yes (ethanal is CH₃CHO)", "Yellow CHI₃↓ ✓"],
            [<M key="b" tex="\mathrm{CH_3CH_2CHO}" />, "No (propanal)", "No reaction ✗"],
            [<M key="c" tex="\mathrm{CH_3COCH_3}" />, "Yes", "Yellow CHI₃↓ ✓"],
            [<M key="d" tex="\mathrm{CH_3CH_2COCH_2CH_3}" />, "No (pentan-3-one)", "No reaction ✗"],
            [<M key="e" tex="\mathrm{C_6H_5COCH_3}" />, "Yes (acetophenone)", "Yellow CHI₃↓ ✓"],
            [<M key="f" tex="\mathrm{C_6H_5COC_6H_5}" />, "No (benzophenone)", "No reaction ✗"],
          ]}
        />
        <Note>
          The haloform reaction also works with Cl₂/NaOH (chloroform) and
          Br₂/NaOH (bromoform), but the iodoform test is the standard because
          CHI₃ is a distinctive yellow solid with a recognisable smell.
        </Note>
      </Section>

      {/* 5.7 */}
      <Section topic={5} n={7} title="Quick distinction guide">
        <Table
          minWidth="min-w-[600px]"
          head={["Pair to distinguish", "Best test", "Result"]}
          rows={distinctionTable.map((r) => [r.pair, r.test, r.result])}
        />
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: identify an unknown carbonyl"
            problem="Compound X (C₈H₈O) gives an orange precipitate with 2,4-DNP, gives yellow CHI₃ with I₂/NaOH, but does not give a silver mirror with Tollens' reagent and does not decolourise bromine water. On oxidation with chromic acid it gives acid Y (C₇H₆O₂). Identify X and Y."
            solution={String.raw`\begin{aligned}
&\text{2,4-DNP positive} \Rightarrow \text{carbonyl compound}\\
&\text{Tollens' negative} \Rightarrow \text{ketone (not aldehyde)}\\
&\text{Iodoform positive} \Rightarrow \text{CH}_3\text{CO– group}\\
&\text{Oxidation gives C}_7\text{H}_6\text{O}_2 \text{ (benzoic acid)}\\[6pt]
&\therefore X = \mathrm{C_6H_5COCH_3}\ (\text{acetophenone})\\
&Y = \mathrm{C_6H_5COOH}\ (\text{benzoic acid})
\end{aligned}`}
          />
          <Example
            title="Example: use Fehling's to separate"
            problem="How would you separate a mixture of benzaldehyde and acetaldehyde?"
            solution={String.raw`\begin{aligned}
&\text{Add Fehling's reagent and warm:}\\[4pt]
&\text{CH}_3\text{CHO} \to \text{red-brown Cu}_2\text{O}\ (\text{reacts})\\
&\text{C}_6\text{H}_5\text{CHO} \to \text{no reaction}\\[4pt]
&\text{Filter: Cu}_2\text{O} + \text{sodium acetate in filtrate}\\
&\text{Benzaldehyde remains in solution unchanged.}
\end{aligned}`}
          />
        </div>
      </Section>
    </div>
  );
}