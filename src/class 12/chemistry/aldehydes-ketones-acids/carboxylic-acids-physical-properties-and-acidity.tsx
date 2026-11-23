// carboxylic-acids-physical-properties-and-acidity.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme, EqArrow,
} from "./topic-ui";

export default function CarboxylicAcidsPhysicalPropertiesAndAcidityTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 8.1 */}
      <Section topic={8} n={1} title="Physical state and odour">
        <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
          <li>C₁–C₃ acids are colourless liquids with pungent, vinegar-like odours.</li>
          <li>C₄–C₉ acids are oily liquids with unpleasant rancid smells.</li>
          <li>C₁₀ and above are waxy solids and are nearly odourless.</li>
          <li>Benzoic acid is a white crystalline solid.</li>
        </ul>
      </Section>

      {/* 8.2 */}
      <Section topic={8} n={2} title="Boiling point">
        <p>
          Carboxylic acids have <strong>higher boiling points</strong> than alcohols,
          aldehydes, ketones and even alcohols of comparable molar mass.
        </p>
        <Box title="Reason: cyclic hydrogen-bonded dimer">
          <p className="text-neutral-700">
            In the vapour phase and in non-polar solvents, most carboxylic acids exist
            as <strong>cyclic dimers</strong> held together by two O–H···O hydrogen
            bonds. This doubles the effective molar mass and raises the boiling point
            dramatically.
          </p>
          <Formula expression={String.raw`\mathrm{R{-}C{\overset{\displaystyle O\cdots H{-}O}{=}O\;{-}H\cdots O{=}}C{-}R}\ \text{(cyclic dimer)}`} />
        </Box>
        <Table
          minWidth="min-w-[480px]"
          head={["Compound", "M (g mol⁻¹)", "BP (°C)"]}
          rows={[
            [<M key="a" tex="\mathrm{CH_3CHO}" />, "44", "20"],
            [<M key="b" tex="\mathrm{CH_3CH_2OH}" />, "46", "78"],
            [<M key="c" tex="\mathrm{CH_3COOH}" />, "60", "118"],
          ]}
        />
        <Note>
          Increasing boiling point order: aldehydes/ketones &lt; alcohols &lt; carboxylic acids
          (for comparable molar mass).
        </Note>
      </Section>

      {/* 8.3 */}
      <Section topic={8} n={3} title="Solubility">
        <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
          <li>Simple aliphatic acids up to <strong>4 carbons</strong> (C₄) are <strong>miscible with water</strong> in all proportions due to H-bonding of –COOH with water.</li>
          <li>Solubility falls as the alkyl group grows (larger hydrophobic part).</li>
          <li>Benzoic acid is nearly insoluble in cold water but dissolves in hot water.</li>
          <li>All are soluble in common organic solvents.</li>
        </ul>
      </Section>

      {/* 8.4 */}
      <Section topic={8} n={4} title="Acidity: chemical tests">
        <Box title="Acids vs bases">
          <ul className="list-disc space-y-1 pl-5 text-neutral-700">
            <li>Turn blue litmus <strong>red</strong>.</li>
            <li>React with active metals (Na) to liberate H₂.</li>
            <li>React with NaOH and Na₂CO₃ to form salts.</li>
          </ul>
        </Box>
        <Box title="NaHCO₃ (bicarbonate) test — key test for CBSE">
          <p className="text-neutral-700">
            Carboxylic acids react with NaHCO₃ to give CO₂ effervescence. Phenols
            do not react with NaHCO₃. This test distinguishes carboxylic acids
            from phenols.
          </p>
          <Formula expression="\mathrm{RCOOH + NaHCO_3 \longrightarrow RCOONa + H_2O + CO_2\uparrow}" />
        </Box>
      </Section>

      {/* 8.5 */}
      <Section topic={8} n={5} title="Why carboxylic acids are stronger than alcohols and phenols">
        <p>
          When a carboxylic acid loses H⁺, the resulting <strong>carboxylate
          anion</strong> is resonance-stabilised:
        </p>
        <Formula expression={String.raw`\mathrm{RCOO^-}:\ \ \mathrm{R{-}C\!\!\begin{pmatrix}=O\\{-}O^-\end{pmatrix}} \longleftrightarrow \mathrm{R{-}C\!\!\begin{pmatrix}^-O\\{=}O\end{pmatrix}}`} />
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-neutral-700">
          <li>The two C–O bonds become equal in length (intermediate between single and double).</li>
          <li>The negative charge is shared equally between two electronegative oxygen atoms.</li>
          <li>This stabilisation makes the anion highly stable and shifts equilibrium towards dissociation.</li>
        </ul>
        <Box title="Comparison: phenoxide vs carboxylate" tone="muted">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>Phenoxide (C₆H₅O⁻) has more resonance structures (five in total) but the negative charge in some of them resides on carbon atoms (less electronegative), making those structures less stable.</li>
            <li>Carboxylate has only two resonance structures, but the negative charge is always on oxygen in both — giving higher overall stability.</li>
            <li>Therefore: carboxylic acid &gt; phenol &gt; alcohol in acidity.</li>
          </ul>
        </Box>
        <Note>
          Carboxylic acids do not show carbonyl reactions (nucleophilic addition)
          because the C=O carbon is much less electrophilic — the lone pair of the
          –OH oxygen is delocalised into C=O by resonance, reducing the δ+ on carbon.
        </Note>
      </Section>

      {/* 8.6 */}
      <Section topic={8} n={6} title="Effect of substituents on acidity">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Electron-withdrawing groups (EWGs) increase acidity">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>–NO₂, –CN, –X (halogens), –CF₃ withdraw electron density toward themselves.</li>
              <li>This stabilises the carboxylate anion further and increases Ka (decreases pKa).</li>
              <li>More EWGs = stronger acid. Closer to –COOH = stronger effect.</li>
            </ul>
          </Box>
          <Box title="Electron-donating groups (EDGs) decrease acidity">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>–CH₃, –OCH₃, –NH₂ push electrons toward –COOH.</li>
              <li>This destabilises the carboxylate anion (increases negative charge) and decreases Ka.</li>
            </ul>
          </Box>
        </div>

        <Box title="Order of increasing acidity" tone="muted">
          <Formula expression="\mathrm{CH_3COOH < HCOOH < ClCH_2COOH < FCH_2COOH < CF_3COOH}" />
          <Formula expression="\mathrm{(CH_3)_2CHCOOH < CH_3COOH < C_6H_5COOH}" />
          <p className="mt-2 text-neutral-700">
            Benzoic acid is stronger than acetic acid because the –COOH is attached to
            an sp² carbon of the ring (greater –I effect than the sp³ carbon of CH₃).
          </p>
        </Box>

        <Box title="Effect of distance: α-halogen acids">
          <p className="text-neutral-700 mb-2">
            The –I effect of a halogen weakens with distance from –COOH:
          </p>
          <Formula expression="\mathrm{CH_3CH_2CH(Br)COOH > CH_3CH(Br)CH_2COOH > (CH_3)_2CHCOOH}" />
          <p className="mt-1 text-neutral-500 text-xs">
            (α-Br &gt; β-Br &gt; no Br — acid strength decreases as Br moves away from COOH)
          </p>
        </Box>

        <Box title="Multiple halogens: cumulative effect">
          <Formula expression="\mathrm{CH_3COOH < ClCH_2COOH < Cl_2CHCOOH < Cl_3CCOOH}" />
          <p className="mt-1 text-neutral-500 text-xs">
            Each additional Cl withdraws more electron density, stabilising the anion
            more. So pKa falls with each Cl added.
          </p>
        </Box>

        <Box title="Aromatic acids: ring substituents">
          <Formula expression="\mathrm{4{-}OCH_3C_6H_4COOH < C_6H_5COOH < 4{-}NO_2C_6H_4COOH < 3{,}4{-}(NO_2)_2C_6H_3COOH}" />
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: compare chloroacetic acids"
            problem="Arrange in increasing acid strength: CH₃COOH, ClCH₂COOH, Cl₂CHCOOH."
            solution={String.raw`\begin{aligned}
&\mathrm{CH_3COOH < ClCH_2COOH < Cl_2CHCOOH}\\[6pt]
&\text{Each Cl is –I; more Cl atoms pull more}\\
&\text{electron density away, further stabilising}\\
&\text{the carboxylate anion.}
\end{aligned}`}
          />
          <Example
            title="Example: pKa reasoning"
            problem="Monochloroethanoic acid has a higher pKa than dichloroethanoic acid. Explain."
            solution={String.raw`\begin{aligned}
&\text{Higher pKa} = \text{lower Ka} = \text{weaker acid.}\\[4pt]
&\text{Dichloroacetic acid (Cl}_2\text{CHCOOH) has}\\
&\text{two –I Cl atoms, stabilising the anion more.}\\[4pt]
&\therefore \text{Dichloroacetic acid is stronger (lower pKa)}\\
&\text{and monochloroacetic acid is weaker (higher pKa).}
\end{aligned}`}
          />
        </div>
      </Section>
    </div>
  );
}