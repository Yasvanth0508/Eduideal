// integrated-problem-solving-identification-of-unknown-compounds.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme,
} from "./topic-ui";

const clueTable = [
  { clue: "Forms 2,4-DNP derivative (orange/yellow ppt)", conclusion: "Carbonyl compound (aldehyde or ketone)" },
  { clue: "Reduces Tollens' reagent (silver mirror)", conclusion: "Aldehyde" },
  { clue: "Reduces Fehling's (red-brown ppt)", conclusion: "Aliphatic aldehyde (not aromatic, not ketone)" },
  { clue: "Positive iodoform test (yellow CHI₃)", conclusion: "CH₃CO– group (methyl ketone or ethanal) or CH₃CH(OH)– group" },
  { clue: "Forms NaHSO₃ adduct", conclusion: "Aldehyde or methyl ketone" },
  { clue: "Positive Cannizzaro (with conc. NaOH)", conclusion: "Aldehyde without α-H" },
  { clue: "Vigorous oxidation gives two carboxylic acids", conclusion: "Ketone — count carbons in each acid fragment" },
  { clue: "NaHCO₃ effervescence (CO₂)", conclusion: "Carboxylic acid (not phenol)" },
  { clue: "Dehydration gives but-1-ene", conclusion: "Butan-1-ol" },
  { clue: "Sodium salt + soda lime → hydrocarbon", conclusion: "Decarboxylation; product has one carbon fewer" },
  { clue: "Ester hydrolysis: acid B and alcohol C; oxidation of C gives B", conclusion: "B and C have the same carbon skeleton" },
  { clue: "C₈H₈O, ketone, iodoform +, oxidation → C₇H₆O₂", conclusion: "A = acetophenone; B = benzoic acid" },
];

const nameReactions = [
  { name: "Rosenmund reduction", gives: "Aldehyde", from: "Acyl chloride", reagents: "H₂, Pd–BaSO₄" },
  { name: "Stephen reaction", gives: "Aldehyde", from: "Nitrile", reagents: "SnCl₂ / HCl, then H₃O⁺" },
  { name: "DIBAL-H reduction", gives: "Aldehyde", from: "Nitrile or ester", reagents: "DIBAL-H, −78 °C, then H₃O⁺" },
  { name: "Etard reaction", gives: "Benzaldehyde", from: "Toluene", reagents: "CrO₂Cl₂ / CS₂, then H₃O⁺" },
  { name: "Gattermann–Koch", gives: "Benzaldehyde", from: "Benzene", reagents: "CO + HCl, AlCl₃/CuCl" },
  { name: "Friedel–Crafts acylation", gives: "Aryl ketone", from: "Benzene + RCOCl", reagents: "Anhyd. AlCl₃" },
  { name: "Clemmensen reduction", gives: "Hydrocarbon (C=O → CH₂)", from: "Aldehyde or ketone", reagents: "Zn–Hg, conc. HCl" },
  { name: "Wolff–Kishner reduction", gives: "Hydrocarbon (C=O → CH₂)", from: "Aldehyde or ketone", reagents: "NH₂NH₂, then KOH/ethylene glycol, Δ" },
  { name: "Aldol condensation", gives: "β-Hydroxy carbonyl → α,β-unsaturated", from: "Aldehyde/ketone with α-H", reagents: "Dil. NaOH or dil. acid" },
  { name: "Cannizzaro reaction", gives: "Alcohol + carboxylate salt", from: "Aldehyde without α-H", reagents: "Conc. NaOH (50%)" },
  { name: "Haloform / iodoform", gives: "CHX₃ + RCOONa", from: "Methyl ketone or ethanal", reagents: "X₂ + NaOH (NaOI for iodoform)" },
  { name: "HVZ reaction", gives: "α-Halo acid", from: "Carboxylic acid with α-H", reagents: "X₂ + red P, then H₂O" },
  { name: "Esterification (Fischer)", gives: "Ester", from: "Acid + alcohol", reagents: "Conc. H₂SO₄ or HCl gas, Δ" },
  { name: "Decarboxylation", gives: "Alkane (one C fewer)", from: "Sodium carboxylate", reagents: "Soda lime (NaOH + CaO), Δ" },
];

function EmpiricalBox() {
  return (
    <Box title="Empirical formula from percentage composition">
      <ol className="list-decimal space-y-1.5 pl-5 text-sm text-neutral-700">
        <li>Divide each percentage by the atomic mass to get moles.</li>
        <li>Divide all by the smallest number to get the simplest molar ratio.</li>
        <li>Write the empirical formula. Calculate its mass.</li>
        <li>Divide the given molecular mass by the empirical formula mass. Multiply the formula.</li>
      </ol>
      <Box title="Worked example (Q101-type)" tone="muted">
        <Formula expression="\text{C: } \frac{69.77}{12} = 5.81 \approx 5\quad \text{H: } \frac{11.63}{1} = 11.63 \approx 10\quad \text{O: } \frac{18.60}{16} = 1.16 \approx 1" />
        <Formula expression="\text{Empirical formula: } \mathrm{C_5H_{10}O}\quad M = 86\quad \therefore \text{Molecular formula} = \mathrm{C_5H_{10}O}" />
        <p className="mt-1 text-neutral-700">
          Does not reduce Tollens′ → ketone. Positive iodoform → CH₃CO–. Vigorous
          oxidation → ethanoic + propanoic acids → C=O on C-2 of a 5-carbon chain →
          compound is <strong>pentan-2-one (CH₃COCH₂CH₂CH₃)</strong>.
        </p>
      </Box>
    </Box>
  );
}

export default function IntegratedProblemSolvingTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 10.1 */}
      <Section topic={10} n={1} title="Name-reaction master map">
        <Table
          minWidth="min-w-[700px]"
          head={["Name reaction", "Product", "Starting material", "Reagents"]}
          rows={nameReactions.map((r) => [r.name, r.gives, r.from, r.reagents])}
        />
      </Section>

      {/* 10.2 */}
      <Section topic={10} n={2} title="Clue-to-conclusion reference table">
        <p>
          In identification problems, each experimental observation is a clue.
          Use the table below to map every clue to a structural conclusion, then
          combine the conclusions to identify the compound.
        </p>
        <Table
          minWidth="min-w-[600px]"
          head={["Clue / observation", "Structural conclusion"]}
          rows={clueTable.map((r) => [r.clue, r.conclusion])}
        />
      </Section>

      {/* 10.3 */}
      <Section topic={10} n={3} title="Empirical formula method">
        <EmpiricalBox />
      </Section>

      {/* 10.4 */}
      <Section topic={10} n={4} title="Worked identification examples">

        <Example
          title="Example 1 — acetophenone and benzoic acid (C₈H₈O)"
          problem="A compound X (C₈H₈O) gives an orange precipitate with 2,4-DNP, gives yellow CHI₃ with I₂/NaOH, does not give a silver mirror with Tollens' reagent, does not decolourise bromine water, and on oxidation with chromic acid gives compound Y (C₇H₆O₂). Identify X and Y."
          solution={String.raw`\begin{aligned}
&\text{2,4-DNP positive} \Rightarrow \text{carbonyl}\\
&\text{Tollens' negative} \Rightarrow \text{ketone}\\
&\text{Iodoform positive} \Rightarrow \mathrm{CH_3CO{-}}\\
&\text{No C=C (Br}_2\text{ not decolourised)}\\
&\text{Oxidation C}_8 \to \text{C}_7\text{ acid} \Rightarrow \text{CH}_3\text{ group oxidised}\\[6pt]
&X = \mathrm{C_6H_5COCH_3}\ (\text{acetophenone})\\
&Y = \mathrm{C_6H_5COOH}\ (\text{benzoic acid})
\end{aligned}`}
        />

        <Example
          title="Example 2 — 2-ethylbenzaldehyde (C₉H₁₀O)"
          problem="A compound (C₉H₁₀O) forms a 2,4-DNP derivative, reduces Tollens' reagent and undergoes Cannizzaro's reaction. On vigorous oxidation it gives 1,2-benzenedicarboxylic acid. Identify the compound."
          solution={String.raw`\begin{aligned}
&\text{Reduces Tollens'} \Rightarrow \text{aldehyde}\\
&\text{Cannizzaro positive} \Rightarrow \text{no } \alpha\text{-H}\\
&\text{Oxidation gives phthalic acid (1,2-C}_6\text{H}_4(\text{COOH})_2\text{)}\\
&\Rightarrow \text{two carbon substituents on ortho positions of ring}\\[6pt]
&\mathrm{C_9H_{10}O} = \text{benzene ring (6C) + CHO (1C) + C}_2\text{H}_5\text{ (2C)}\\
&\Rightarrow \text{2-ethylbenzaldehyde (CHO at C-1, C}_2\text{H}_5\text{ at C-2)}
\end{aligned}`}
        />

        <Example
          title="Example 3 — ester identification (C₈H₁₆O₂)"
          problem="Compound A (C₈H₁₆O₂) hydrolyses with dilute H₂SO₄ to give acid B and alcohol C. Oxidation of C with chromic acid also gives B. Dehydration of C gives but-1-ene. Identify A, B and C, and write equations."
          solution={String.raw`\begin{aligned}
&\text{A is an ester (hydrolysis gives acid + alcohol)}\\[4pt]
&\text{Dehydration of C} \to \text{but-1-ene}\\
&\Rightarrow C = \text{butan-1-ol (CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH)}\\[4pt]
&\text{Oxidation of C (1° alcohol)} \to B\\
&\Rightarrow B = \text{butanoic acid (CH}_3\text{CH}_2\text{CH}_2\text{COOH)}\\[4pt]
&A = \text{butyl butanoate}\\
&\quad \mathrm{CH_3(CH_2)_2COOCH_2(CH_2)_2CH_3}\\[6pt]
&A \xrightarrow{H_2O/H^+} B + C
\end{aligned}`}
        />

        <Example
          title="Example 4 — Cannizzaro chain (formaldehyde)"
          problem="Two moles of compound A with strong NaOH give B and C. B on dehydrogenation with Cu gives A. Acidification of C gives carboxylic acid D (CH₂O₂). Identify A–D."
          solution={String.raw`\begin{aligned}
&D\ (\mathrm{CH_2O_2}) = \mathrm{HCOOH}\ (\text{formic acid})\\
&\Rightarrow C = \mathrm{HCOONa}\ (\text{sodium formate})\\[4pt]
&\text{Cannizzaro: 2 mol A + NaOH} \to B + C\\
&B \xrightarrow{\text{Cu, dehydrogenation}} A\\
&\Rightarrow B = \text{primary alcohol, } A = \text{aldehyde}\\[4pt]
&A = \mathrm{HCHO}\ (\text{methanal / formaldehyde})\\
&B = \mathrm{CH_3OH}\ (\text{methanol})\\
&C = \mathrm{HCOONa},\quad D = \mathrm{HCOOH}
\end{aligned}`}
        />

        <Example
          title="Example 5 — full 5-step A→E chain"
          problem="Benzene + CH₃COCl / anhyd. AlCl₃ → A. A with KMnO₄–KOH, Δ, then H₃O⁺ → B. A with Zn–Hg / conc. HCl → C. A with NaOI → D + E. Identify A–E."
          solution={String.raw`\begin{aligned}
&A: \text{Friedel–Crafts acylation} \Rightarrow A = \mathrm{C_6H_5COCH_3}\ (\text{acetophenone})\\[6pt]
&B: \text{KMnO}_4 \text{ oxidises CH}_3\text{CO to COOH}\\
&\Rightarrow B = \mathrm{C_6H_5COOH}\ (\text{benzoic acid})\\[6pt]
&C: \text{Clemmensen: CH}_3\text{CO} \to \text{CH}_2\text{CH}_3\\
&\Rightarrow C = \mathrm{C_6H_5CH_2CH_3}\ (\text{ethylbenzene})\\[6pt]
&D + E: \text{Iodoform (NaOI) on CH}_3\text{CO–}\\
&\Rightarrow D = \mathrm{C_6H_5COONa},\quad E = \mathrm{CHI_3}\ (\text{iodoform})
\end{aligned}`}
        />
      </Section>

      {/* 10.5 */}
      <Section topic={10} n={5} title="Common mistakes and how to avoid them">
        <Table
          minWidth="min-w-[600px]"
          head={["Mistake", "Correct approach"]}
          rows={[
            [
              "Using KMnO₄ to make an aldehyde from a primary alcohol",
              "Use PCC or CrO₃/anhydrous — KMnO₄ over-oxidises to the acid",
            ],
            [
              "Adding Grignard directly to acyl chloride to make a ketone",
              "Use dialkylcadmium (R₂Cd) — Grignard adds twice and gives tertiary alcohol",
            ],
            [
              "Expecting aldehyde from any alkyne hydration",
              "Only ethyne gives an aldehyde (ethanal). All other alkynes give ketones",
            ],
            [
              "Applying Cannizzaro to an aldehyde with α-H",
              "Cannizzaro only works for aldehydes without α-H (HCHO, benzaldehyde)",
            ],
            [
              "Saying Fehling's test is positive for benzaldehyde",
              "Fehling's does NOT react with aromatic aldehydes — only Tollens' does",
            ],
            [
              "Writing locant for aldehyde (e.g. 1-propanal)",
              "Aldehyde carbon is always C-1; the locant is never written",
            ],
            [
              "Numbering a ketone from the wrong end",
              "Number from the end that gives the C=O the lower number",
            ],
            [
              "Using NaBH₄ to reduce a carboxylic acid",
              "NaBH₄ does not reduce COOH; use LiAlH₄ or B₂H₆",
            ],
          ]}
        />
      </Section>
    </div>
  );
}