// physical-properties-and-reactivity-toward-nucleophilic-addition.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme, Arrow, EqArrow,
} from "./topic-ui";

const bpFactors = [
  {
    name: "vs hydrocarbons & ethers",
    text: "BP of aldehydes and ketones is higher because the polar C=O creates intermolecular dipole–dipole attractions, which are stronger than the van der Waals forces in hydrocarbons or the weak dipole interactions in ethers.",
  },
  {
    name: "vs alcohols",
    text: "BP of aldehydes and ketones is lower than that of alcohols of comparable mass, because alcohols can form strong intermolecular O–H···O hydrogen bonds, whereas aldehydes and ketones have no O–H and cannot form H-bonds among themselves.",
  },
  {
    name: "vs carboxylic acids",
    text: "BP is much lower than that of acids of comparable mass because acids form strongly bound cyclic dimers via two O–H···O hydrogen bonds.",
  },
];

const solubilityPoints = [
  "Lower members (methanal, ethanal, propanone) are miscible with water in all proportions.",
  "The carbonyl oxygen's lone pair forms hydrogen bonds with water O–H groups.",
  "As the alkyl chain length increases, the non-polar hydrocarbon part hinders H-bond formation with water and solubility falls rapidly.",
  "All aldehydes and ketones are freely soluble in common organic solvents: benzene, ether, methanol, chloroform.",
];

const reactivityOrder = [
  {
    compound: String.raw`\mathrm{HCHO}`,
    name: "Methanal",
    reason: "No alkyl group — maximum δ+ on C, no steric shield",
    rank: "Most reactive",
  },
  {
    compound: String.raw`\mathrm{CH_3CHO}`,
    name: "Ethanal",
    reason: "One CH₃ — small +I effect, mild steric crowding",
    rank: "2nd",
  },
  {
    compound: String.raw`\mathrm{CH_3CH_2CHO}`,
    name: "Propanal",
    reason: "One larger alkyl group — slightly more +I than CH₃",
    rank: "3rd",
  },
  {
    compound: String.raw`\mathrm{CH_3COCH_3}`,
    name: "Propanone",
    reason: "Two CH₃ — +I from both sides, moderate steric crowding",
    rank: "4th",
  },
  {
    compound: String.raw`\mathrm{CH_3COC_2H_5}`,
    name: "Butanone",
    reason: "One CH₃ + one C₂H₅ — slightly more steric than propanone",
    rank: "5th",
  },
  {
    compound: String.raw`\mathrm{(CH_3)_3CCOC(CH_3)_3}`,
    name: "Di-tert-butyl ketone",
    reason: "Two bulky t-Bu groups — maximum steric hindrance",
    rank: "Least reactive",
  },
];

export default function PhysicalPropertiesAndReactivityTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 3.1 */}
      <Section topic={3} n={1} title="Physical state">
        <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
          <li><strong>Methanal (formaldehyde)</strong> is a gas at room temperature (bp −21 °C).</li>
          <li><strong>Ethanal (acetaldehyde)</strong> is a volatile liquid (bp 20 °C).</li>
          <li>Other common aldehydes and ketones are liquids or solids at room temperature.</li>
          <li>Lower aldehydes have sharp, pungent odours. As molecular size increases, the odour becomes less pungent and more fragrant. Many naturally occurring carbonyl compounds are used as perfumes and flavouring agents.</li>
        </ul>
      </Section>

      {/* 3.2 */}
      <Section topic={3} n={2} title="Boiling point">
        <p>
          The polar C=O group dominates the physical behaviour of these compounds.
          Comparing boiling points across functional-group families at comparable
          molar mass:
        </p>
        <Box title="Order of boiling points (comparable molar mass)">
          <Formula expression="\text{Hydrocarbons} < \text{Ethers} < \text{Aldehydes/Ketones} < \text{Alcohols} < \text{Carboxylic acids}" />
        </Box>

        <dl className="mt-3 divide-y divide-neutral-200 rounded-lg border border-neutral-200">
          {bpFactors.map((f) => (
            <div key={f.name}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4">
              <dt className="text-sm font-medium text-neutral-900">{f.name}</dt>
              <dd className="text-sm leading-6 text-neutral-700">{f.text}</dd>
            </div>
          ))}
        </dl>

        <Box title="Numerical example (M ≈ 72–74 u)" tone="muted">
          <Table
            minWidth="min-w-[480px]"
            head={["Compound", "Class", "BP (°C)"]}
            rows={[
              [<M key="a" tex="\mathrm{CH_3CH_2CH_2CH_3}" />, "Alkane (n-butane)", "−1"],
              [<M key="b" tex="\mathrm{(C_2H_5)_2O}" />, "Ether (ethoxyethane)", "35"],
              [<M key="c" tex="\mathrm{CH_3CH_2CH_2CHO}" />, "Aldehyde (butanal)", "76"],
              [<M key="d" tex="\mathrm{CH_3CH_2CH_2CH_2OH}" />, "Alcohol (butan-1-ol)", "118"],
            ]}
          />
          <Note>
            Dipole–dipole interaction between aldehyde/ketone molecules is stronger
            than van der Waals forces in hydrocarbons and the weak dipoles in ethers,
            but weaker than the O–H···O hydrogen bonds in alcohols.
          </Note>
        </Box>

        <Example
          title="Example: explain the boiling-point order"
          problem="Arrange in increasing boiling point: CH₃CHO, CH₃COOH, CH₃CH₂OH."
          solution={String.raw`\begin{aligned}
&\text{CH}_3\text{CHO} < \text{CH}_3\text{CH}_2\text{OH} < \text{CH}_3\text{COOH}\\[6pt]
&\text{Ethanal: dipole–dipole only (no O–H)}\\
&\text{Ethanol: strong O–H···O H-bonds}\\
&\text{Ethanoic acid: very strong cyclic dimer H-bonds (two per pair)}
\end{aligned}`}
        />
      </Section>

      {/* 3.3 */}
      <Section topic={3} n={3} title="Solubility">
        <ul className="list-disc space-y-2 pl-5 text-neutral-700">
          {solubilityPoints.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
        <Box title="Why lower members dissolve in water" tone="muted">
          <p className="text-neutral-700">
            The lone pairs on the carbonyl oxygen form hydrogen bonds with the O–H of
            water molecules. This is shown schematically below.
          </p>
          <Formula expression={String.raw`\overset{\delta+}{R_2}\overset{\delta-}{C{=}O}\ \cdots\ H{-}O{-}H\ \cdots\ \overset{\delta-}{O{=}C}\overset{\delta+}{R_2}`} />
          <p className="mt-2 text-neutral-700">
            As the alkyl chain grows, the non-polar hydrocarbon region dominates and the
            molecule becomes increasingly hydrophobic.
          </p>
        </Box>
      </Section>

      {/* 3.4 */}
      <Section topic={3} n={4} title="Structure and polarity of the carbonyl group">
        <p>
          The carbonyl carbon is <strong>sp² hybridised</strong> with trigonal planar
          geometry and bond angles of about <strong>120°</strong>. The C=O bond is
          strongly polar because oxygen is much more electronegative than carbon.
        </p>
        <Box title="Resonance representation">
          <Formula expression={String.raw`\overset{\delta+}{C}{=}\overset{\delta-}{O} \longleftrightarrow\ ^+C{-}O^-`} />
          <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-700">
            <li>Carbon (δ+) is the electrophilic centre — attacked by nucleophiles.</li>
            <li>Oxygen (δ−) is the nucleophilic centre (Lewis base) — donates lone pairs to Lewis acids or picks up H⁺.</li>
          </ul>
        </Box>
        <Table
          minWidth="min-w-[440px]"
          head={["Property", "C=C (alkene)", "C=O (carbonyl)"]}
          rows={[
            ["Polarity", "Non-polar", "Strongly polar"],
            ["Attacked by", "Electrophile", "Nucleophile (at C)"],
            ["Typical reaction", "Electrophilic addition", "Nucleophilic addition"],
          ]}
        />
      </Section>

      {/* 3.5 */}
      <Section topic={3} n={5} title="Mechanism of nucleophilic addition">
        <p>
          Because of the presence of the carbonyl group, aldehydes and ketones
          undergo <strong>nucleophilic addition reactions</strong> as the characteristic
          reaction.
        </p>
        <Box title="Two-step mechanism">
          <p className="mb-2 text-neutral-700">
            <strong>Step 1 (slow, rate-determining):</strong> the nucleophile
            (Nu:⁻) attacks the electrophilic carbon from a direction perpendicular
            to the plane of the sp² system. The hybridisation of carbon changes
            from sp² to sp³ and a tetrahedral alkoxide intermediate is formed.
          </p>
          <ReactionScheme
            label="Step 1 — nucleophilic attack"
            steps={[
              { node: <M tex="\mathrm{Nu^-\ +\ C{=}O}" />,
                arrow: { above: "slow", width: 80 } },
              { node: <M tex="\mathrm{Nu{-}C{-}O^-}" />,
                arrow: { above: "⟶", width: 40 } },
              { node: <span className="text-xs italic text-neutral-500">tetrahedral intermediate</span> },
            ]}
          />
          <p className="mt-2 mb-2 text-neutral-700">
            <strong>Step 2 (fast):</strong> the alkoxide intermediate picks up a
            proton from the reaction medium to give the neutral addition product.
          </p>
          <ReactionScheme
            label="Step 2 — protonation"
            steps={[
              { node: <M tex="\mathrm{Nu{-}C{-}O^-}" />,
                arrow: { above: "H⁺, fast", width: 100 } },
              { node: <M tex="\mathrm{Nu{-}C{-}OH}" /> },
            ]}
          />
        </Box>
        <Note>
          The nucleophile attacks <strong>perpendicular to the molecular plane</strong>
          from the less hindered face (top or bottom of the trigonal carbon). The
          product has sp³ carbon with tetrahedral geometry.
        </Note>
      </Section>

      {/* 3.6 */}
      <Section topic={3} n={6} title="Reactivity toward nucleophilic addition">
        <p>
          The reactivity depends on two factors acting together:
        </p>
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Electronic factor">
            <p className="text-neutral-700">
              The more δ+ the carbonyl carbon, the more readily it is attacked.
              Alkyl groups are electron-donating (+I effect) and reduce the δ+ on
              carbon, lowering reactivity. Electron-withdrawing groups (–NO₂,
              –CX₃) increase reactivity.
            </p>
          </Box>
          <Box title="Steric factor">
            <p className="text-neutral-700">
              Large groups around the carbonyl carbon shield it from nucleophilic
              attack. Aldehydes have only one substituent; ketones have two, so
              ketones are always less reactive than aldehydes of similar electronic
              character.
            </p>
          </Box>
        </div>

        <Box title="Overall reactivity order" tone="muted">
          <Table
            minWidth="min-w-[600px]"
            head={["Compound", "Name", "Reason", "Rank"]}
            rows={reactivityOrder.map((r) => [
              <M key="f" tex={r.compound} />,
              r.name,
              r.reason,
              r.rank,
            ])}
          />
          <Note>
            <strong>Condensed order: </strong>
            HCHO &gt; CH₃CHO &gt; CH₃CH₂CHO &gt; CH₃COCH₃ &gt; CH₃COC₂H₅ &gt;
            (CH₃)₃CCOC(CH₃)₃
          </Note>
        </Box>

        <Box title="Benzaldehyde: a special case">
          <p className="text-neutral-700">
            Benzaldehyde is an aromatic aldehyde but is <strong>less reactive</strong>
            than aliphatic aldehydes toward nucleophilic addition. The lone pair on the
            carbonyl carbon is partly delocalised into the benzene ring by resonance,
            reducing the δ+ on carbon. It therefore does not show nucleophilic addition
            reactions as effectively as aliphatic aldehydes.
          </p>
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: compare CH₃CHO and CH₃COCH₃"
            problem="Why is CH₃CHO more reactive than CH₃COCH₃ toward HCN?"
            solution={String.raw`\begin{aligned}
&\text{In CH}_3\text{CHO: one +I methyl group and one H.}\\
&\text{In CH}_3\text{COCH}_3\text{: two +I methyl groups.}\\[4pt]
&\text{Two methyl groups reduce } \delta+ \text{ on C more,}\\
&\text{and cause more steric hindrance.}\\[4pt]
&\therefore \text{CH}_3\text{CHO is more reactive.}
\end{aligned}`}
          />
          <Example
            title="Example: arrange in increasing reactivity"
            problem="Arrange in increasing reactivity toward nucleophilic addition: ethanal, propanal, propanone, butanone."
            solution={String.raw`\begin{aligned}
&\text{Butanone} < \text{Propanone} < \text{Propanal} < \text{Ethanal}\\[6pt]
&\text{Ketones} < \text{aldehydes (less steric + more }\delta+)\\
&\text{Among aldehydes: smaller alkyl} = \text{less hindrance}
\end{aligned}`}
          />
        </div>
      </Section>
    </div>
  );
}