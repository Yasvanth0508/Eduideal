import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example } from "./topic-ui";

/* ------------------------------------------------------------------ */
/* Arrow primitives                                                     */
/* ------------------------------------------------------------------ */

function Arrow({
  above,
  below,
  width = 120,
}: {
  above: React.ReactNode;
  below?: React.ReactNode;
  width?: number;
}) {
  return (
    <span
      className="inline-flex flex-col items-center"
      style={{ width, verticalAlign: "middle" }}
    >
      {/* label above */}
      <span
        className="w-full text-center whitespace-nowrap leading-5"
        style={{ fontSize: 11, color: "#6b7280" }}
      >
        {above}
      </span>

      {/* arrow line */}
      <svg
        viewBox={`0 0 ${width} 16`}
        style={{ width, height: 16, display: "block", overflow: "visible" }}
        aria-hidden
      >
        <defs>
          <marker
            id={`arr-${width}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10z" fill="currentColor" />
          </marker>
        </defs>
        <line
          x1="4"
          y1="8"
          x2={width - 8}
          y2="8"
          stroke="currentColor"
          strokeWidth="1.6"
          markerEnd={`url(#arr-${width})`}
        />
      </svg>

      {/* label below */}
      {below && (
        <span
          className="w-full text-center whitespace-nowrap leading-5"
          style={{ fontSize: 11, color: "#6b7280" }}
        >
          {below}
        </span>
      )}
    </span>
  );
}

function EqArrow({ width = 80 }: { width?: number }) {
  return (
    <svg
      viewBox={`0 0 ${width} 20`}
      style={{
        width,
        height: 20,
        display: "inline-block",
        verticalAlign: "middle",
      }}
      aria-hidden
    >
      <defs>
        <marker
          id="eq-r"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8z" fill="currentColor" />
        </marker>
        <marker
          id="eq-l"
          viewBox="0 0 8 8"
          refX="1"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M8 0L0 4L8 8z" fill="currentColor" />
        </marker>
      </defs>
      <line
        x1="4"
        y1="6"
        x2={width - 4}
        y2="6"
        stroke="currentColor"
        strokeWidth="1.4"
        markerEnd="url(#eq-r)"
      />
      <line
        x1="4"
        y1="14"
        x2={width - 4}
        y2="14"
        stroke="currentColor"
        strokeWidth="1.4"
        markerStart="url(#eq-l)"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* ReactionScheme                                                       */
/* ------------------------------------------------------------------ */

type StepNode = {
  node: React.ReactNode;
  arrow?: {
    above: React.ReactNode;
    below?: React.ReactNode;
    eq?: boolean;
    width?: number;
  };
};

function ReactionScheme({
  steps,
  label,
}: {
  steps: StepNode[];
  label?: string;
}) {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white px-4 py-4">
      {label && (
        <p
          className="mb-3 font-medium uppercase tracking-wide text-neutral-500"
          style={{ fontSize: 11 }}
        >
          {label}
        </p>
      )}
      <div
        className="flex flex-wrap items-center gap-x-1 gap-y-3"
        style={{ lineHeight: 1 }}
      >
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            {/* molecule / species node */}
            <span
              className="inline-flex items-center text-sm text-neutral-900"
              style={{ verticalAlign: "middle" }}
            >
              {s.node}
            </span>

            {/* arrow */}
            {s.arrow &&
              (s.arrow.eq ? (
                <EqArrow width={s.arrow.width ?? 80} />
              ) : (
                <Arrow
                  above={s.arrow.above}
                  below={s.arrow.below}
                  width={s.arrow.width ?? 120}
                />
              ))}
          </React.Fragment>
        ))}
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Data tables                                                          */
/* ------------------------------------------------------------------ */

const aldehydeMethods = [
  {
    method: "Rosenmund reduction",
    reagents: "RCOCl + H₂, Pd–BaSO₄ (poisoned), boiling xylene",
    source: "Acyl chloride",
    note: "Poison stops reduction at the aldehyde stage",
  },
  {
    method: "Stephen reaction",
    reagents: "RCN + SnCl₂ + HCl, then H₃O⁺",
    source: "Nitrile",
    note: "Gives aliphatic and aryl aldehydes",
  },
  {
    method: "DIBAL-H reduction",
    reagents: "DIBAL-H, −78 °C, then H₃O⁺",
    source: "Nitrile or ester",
    note: "Very selective; stops at the imine/aldehyde stage",
  },
  {
    method: "Etard reaction",
    reagents: "CrO₂Cl₂ in CS₂, then H₃O⁺",
    source: "Toluene",
    note: "Chromyl chloride oxidises the side-chain CH₃ only",
  },
  {
    method: "CrO₃ / acetic anhydride",
    reagents: "(CH₃CO)₂O + CrO₃, then H₃O⁺, Δ",
    source: "Toluene",
    note: "Goes via benzal diacetate",
  },
  {
    method: "Side-chain chlorination",
    reagents: "Cl₂/hν, then H₂O at 373 K",
    source: "Toluene",
    note: "Commercial method for benzaldehyde",
  },
  {
    method: "Gattermann–Koch reaction",
    reagents: "CO + HCl, anhyd. AlCl₃/CuCl",
    source: "Benzene or substituted benzene",
    note: "Cannot be used with phenol or naphthalene",
  },
];

const ketoneMethods = [
  {
    method: "From acyl chlorides",
    reagents: "R′COCl + R₂Cd (from RMgX + CdCl₂)",
    note: "Cadmium dialkyl is mild enough to stop at the ketone",
  },
  {
    method: "From nitriles",
    reagents: "RCN + R′MgX (dry ether), then H₃O⁺",
    note: "The Grignard attacks C≡N; hydrolysis gives the ketone",
  },
  {
    method: "Friedel–Crafts acylation",
    reagents: "RCOCl + benzene, anhyd. AlCl₃",
    note: "Gives aryl ketones; product is not further acylated",
  },
];

/* ------------------------------------------------------------------ */
/* Topic component                                                      */
/* ------------------------------------------------------------------ */

export default function PreparationOfAldehydesAndKetonesTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 2.1 -------------------------------------------------------- */}
      <Section topic={2} n={1} title="Overview of preparation methods">
        <p>
          Aldehydes and ketones can be made by four broad strategies. The first
          two work for both classes; the remaining ones give either aldehydes or
          ketones selectively.
        </p>
        <Table
          minWidth="min-w-[520px]"
          head={["Strategy", "Gives", "Key reagent"]}
          rows={[
            [
              "Oxidation of alcohols",
              "Aldehyde from 1°, ketone from 2°",
              "PCC, CrO₃ (anhydrous), Mn₂O₇",
            ],
            [
              "Dehydrogenation of alcohols",
              "Aldehyde from 1°, ketone from 2°",
              "Cu at 573 K",
            ],
            [
              "From hydrocarbons",
              "Aldehydes or ketones depending on the substrate",
              "O₃/Zn, H₂SO₄/Hg²⁺",
            ],
            [
              "Specific aldehyde routes",
              "Aldehydes only",
              "Rosenmund, Stephen, DIBAL-H, Etard, Gattermann–Koch",
            ],
            [
              "Specific ketone routes",
              "Ketones only",
              "Acyl chloride + R₂Cd, RMgX + RCN, Friedel–Crafts acylation",
            ],
          ]}
        />
      </Section>

      {/* 2.2 -------------------------------------------------------- */}
      <Section topic={2} n={2} title="From alcohols: oxidation and dehydrogenation">

        <Box title="Oxidation of primary alcohols → aldehydes">
          <p className="text-neutral-700">
            Strong oxidants (KMnO₄, K₂Cr₂O₇) over-oxidise an aldehyde to the
            carboxylic acid. <strong>Milder, selective reagents</strong> must be
            used to stop at the aldehyde.
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>PCC (pyridinium chlorochromate)</strong> in CH₂Cl₂ at room
              temperature — no water present so the acid stage is never reached.
            </li>
            <li>
              <strong>CrO₃ in anhydrous</strong> conditions (Collins reagent).
            </li>
            <li>
              <strong>Mn₂O₇</strong> for allylic and benzylic alcohols.
            </li>
          </ul>
          <ReactionScheme
            label="PCC oxidation — stops at the aldehyde"
            steps={[
              {
                node: <M tex="\mathrm{RCH_2OH}" />,
                arrow: { above: "PCC, CH₂Cl₂", width: 120 },
              },
              { node: <M tex="\mathrm{RCHO}" /> },
            ]}
          />
          <ReactionScheme
            label="KMnO₄ over-oxidises — gives the acid"
            steps={[
              {
                node: <M tex="\mathrm{RCH_2OH}" />,
                arrow: { above: "KMnO₄, H⁺", width: 120 },
              },
              { node: <M tex="\mathrm{RCHO}" />, arrow: { above: "KMnO₄, H⁺", width: 120 } },
              { node: <M tex="\mathrm{RCOOH}" /> },
            ]}
          />
        </Box>

        <Box title="Oxidation of secondary alcohols → ketones">
          <p className="text-neutral-700">
            Any common chromium reagent (PCC, Jones reagent CrO₃–H₂SO₄,
            K₂Cr₂O₇/H⁺) works because there is no further oxidation stage after
            a ketone.
          </p>
          <ReactionScheme
            label="Oxidation of a secondary alcohol"
            steps={[
              {
                node: <M tex="\mathrm{R{-}CHOH{-}R'}" />,
                arrow: { above: "[O], CrO₃ or PCC", width: 160 },
              },
              { node: <M tex="\mathrm{R{-}CO{-}R'}" /> },
            ]}
          />
        </Box>

        <Box title="Dehydrogenation over copper at 573 K" tone="muted">
          <p className="text-neutral-700">
            Passing the alcohol vapour over <strong>Cu at 573 K</strong> removes
            H₂ and gives the carbonyl compound directly. No water or acid is
            involved.
          </p>
          <ReactionScheme
            label="1° alcohol → aldehyde"
            steps={[
              {
                node: <M tex="\mathrm{RCH_2OH}" />,
                arrow: { above: "Cu, 573 K", below: "−H₂", width: 110 },
              },
              { node: <M tex="\mathrm{RCHO}" /> },
            ]}
          />
          <ReactionScheme
            label="2° alcohol → ketone (propan-2-ol → propanone)"
            steps={[
              {
                node: <M tex="\mathrm{(CH_3)_2CHOH}" />,
                arrow: { above: "Cu, 573 K", below: "−H₂", width: 125 },
              },
              { node: <M tex="\mathrm{CH_3COCH_3}" /> },
            ]}
          />
          <Note>
            Dehydrogenation is the reverse of hydrogenation. Because it is
            endothermic, a high temperature is needed.
          </Note>
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: choose the right oxidant"
            problem="Which reagent converts butan-1-ol to butanal without giving butanoic acid?"
            solution={String.raw`\begin{aligned}
&\text{PCC in CH}_2\text{Cl}_2 \text{ (anhydrous).} \\[4pt]
&\text{KMnO}_4 \text{ or } \mathrm{CrO_3/H_2SO_4} \text{ over-oxidise}\\
&\text{the aldehyde to the acid.}
\end{aligned}`}
          />
          <Example
            title="Example: identify from dehydrogenation"
            problem="Compound A (C₃H₈O) passed over Cu at 573 K gives B. B does not reduce Fehling's solution but gives a yellow precipitate with I₂/NaOH. Identify A and B."
            solution={String.raw`\begin{aligned}
&B \text{ does not reduce Fehling's} \Rightarrow B \text{ is a ketone.}\\[4pt]
&\text{Positive iodoform} \Rightarrow B \text{ contains } \mathrm{CH_3CO{-}}.\\[4pt]
&B = \mathrm{CH_3COCH_3}\ (\text{propanone})\\[4pt]
&A = \mathrm{CH_3CH(OH)CH_3}\ (\text{propan-2-ol, a 2° alcohol})
\end{aligned}`}
          />
        </div>
      </Section>

      {/* 2.3 -------------------------------------------------------- */}
      <Section topic={2} n={3} title="From hydrocarbons">

        <Box title="2.3.1  Ozonolysis of alkenes">
          <p className="text-neutral-700">
            An alkene reacts with ozone to give an unstable{" "}
            <strong>ozonide</strong>, which is then cleaved by Zn and water
            (reductive work-up). Each carbon of the original C=C becomes a
            carbonyl carbon.
          </p>
          <Formula expression="\text{Alkene} \xrightarrow{\ \mathrm{O_3}\ } \text{ozonide} \xrightarrow{\ \mathrm{Zn/H_2O}\ } \text{carbonyl compounds}" />

          <ReactionScheme
            label="Propene → ethanal + methanal"
            steps={[
              {
                node: <M tex="\mathrm{CH_3{-}CH{=}CH_2}" />,
                arrow: { above: "O₃", width: 55 },
              },
              {
                node: (
                  <span className="text-neutral-500 text-xs italic">ozonide</span>
                ),
                arrow: { above: "Zn / H₂O", width: 100 },
              },
              { node: <M tex="\mathrm{CH_3CHO\ +\ HCHO}" /> },
            ]}
          />

          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              If the C=C carbon bears one H, the product is an{" "}
              <strong>aldehyde</strong>.
            </li>
            <li>
              If the C=C carbon bears no H (both groups are carbon), the product
              is a <strong>ketone</strong>.
            </li>
            <li>
              Oxidative work-up (H₂O₂ instead of Zn) converts any aldehyde
              fragment to a carboxylic acid — useful for structure determination.
            </li>
          </ul>

          <div className="grid gap-3 lg:grid-cols-2">
            <Example
              title="Example: identify the alkene"
              problem="Ozonolysis of alkene X followed by Zn/H₂O gives only acetaldehyde. Identify X."
              solution={String.raw`\begin{aligned}
&\text{Both fragments are } \mathrm{CH_3CHO.} \\[4pt]
&\text{Join the two CHO carbons with a double bond:}\\[4pt]
&X = \mathrm{CH_3{-}CH{=}CH{-}CH_3}\ (\text{but-2-ene})
\end{aligned}`}
            />
            <Example
              title="Example: mixed fragments"
              problem="Ozonolysis of (CH₃)₂C=CHCH₃ gives which products?"
              solution={String.raw`\begin{aligned}
&\text{Left C (no H): ketone } \mathrm{(CH_3)_2CO}\ (\text{acetone})\\[4pt]
&\text{Right C (one H): aldehyde } \mathrm{CH_3CHO}\ (\text{ethanal})
\end{aligned}`}
            />
          </div>
        </Box>

        <Box title="2.3.2  Hydration of alkynes" tone="muted">
          <p className="text-neutral-700">
            Alkynes react with water in the presence of{" "}
            <strong>dilute H₂SO₄</strong> and <strong>HgSO₄</strong> (Markovnikov
            addition) to give an enol, which immediately tautomerises to the
            carbonyl compound.
          </p>
          <Formula expression="\mathrm{RC{\equiv}CH} + \mathrm{H_2O} \xrightarrow{\ \mathrm{H_2SO_4/HgSO_4}\ } \underbrace{\mathrm{RC{=}CH_2}}_{\text{enol (vinyl alcohol)}} \xrightarrow{\ \text{tautomerism}\ } \text{carbonyl compound}" />

          <div className="grid gap-3 lg:grid-cols-2">
            <ReactionScheme
              label="Ethyne → ethanal (the only alkyne that gives an aldehyde)"
              steps={[
                {
                  node: <M tex="\mathrm{CH{\equiv}CH}" />,
                  arrow: {
                    above: "H₂O, dil. H₂SO₄",
                    below: "HgSO₄",
                    width: 145,
                  },
                },
                {
                  node: <M tex="\mathrm{CH_2{=}CHOH}" />,
                  arrow: { above: "tautomerism", width: 110 },
                },
                { node: <M tex="\mathrm{CH_3CHO}" /> },
              ]}
            />
            <ReactionScheme
              label="Propyne → propanone (all higher alkynes give ketones)"
              steps={[
                {
                  node: <M tex="\mathrm{CH_3C{\equiv}CH}" />,
                  arrow: {
                    above: "H₂O, H₂SO₄",
                    below: "HgSO₄",
                    width: 115,
                  },
                },
                {
                  node: <M tex="\mathrm{CH_3C{=}CH_2}" />,
                  arrow: { above: "tautomerism", width: 110 },
                },
                { node: <M tex="\mathrm{CH_3COCH_3}" /> },
              ]}
            />
          </div>

          <Table
            minWidth="min-w-[400px]"
            head={["Alkyne", "Product", "Class"]}
            rows={[
              [
                <M key="a" tex="\mathrm{HC{\equiv}CH}" />,
                <M key="b" tex="\mathrm{CH_3CHO}" />,
                "Aldehyde (only exception)",
              ],
              [
                <M key="c" tex="\mathrm{CH_3C{\equiv}CH}" />,
                <M key="d" tex="\mathrm{CH_3COCH_3}" />,
                "Ketone",
              ],
              [
                <M key="e" tex="\mathrm{RC{\equiv}CH}\ (R \neq H)" />,
                <M key="f" tex="\mathrm{RCOCH_3}" />,
                "Ketone",
              ],
              [
                <M key="g" tex="\mathrm{RC{\equiv}CR'}" />,
                <M key="h" tex="\mathrm{RCOR'}" />,
                "Ketone",
              ],
            ]}
          />

          <Note>
            Ethyne is the <strong>only</strong> alkyne that yields an aldehyde on
            hydration. Every other terminal alkyne gives a methyl ketone
            (Markovnikov addition places OH on the internal carbon).
          </Note>

          <Example
            title="Example: convert ethyne to ethanal"
            problem="Write the reagents and equation for the conversion of ethyne to ethanal."
            solution={String.raw`\begin{aligned}
\mathrm{CH{\equiv}CH} &+ \mathrm{H_2O}
  \xrightarrow{\mathrm{dil.\,H_2SO_4,\;HgSO_4}}
  \mathrm{CH_2{=}CHOH}\\[6pt]
&\xrightarrow{\text{tautomerism}} \mathrm{CH_3CHO}
\end{aligned}`}
          />
        </Box>
      </Section>

      {/* 2.4 -------------------------------------------------------- */}
      <Section topic={2} n={4} title="Aldehydes only: specific methods">
        <p>
          The seven methods below give <strong>aldehydes selectively</strong>.
          The first three start from acyl chlorides or nitriles. The last four
          are aromatic routes that all produce benzaldehyde or its substituted
          derivatives.
        </p>

        <Table
          minWidth="min-w-[640px]"
          head={["Method", "Starting material", "Reagents", "Key point"]}
          rows={aldehydeMethods.map((r) => [
            r.method,
            r.source,
            r.reagents,
            r.note,
          ])}
        />

        {/* Rosenmund */}
        <Box title="2.4.1  Rosenmund reduction">
          <p className="text-neutral-700">
            An acyl chloride is reduced with H₂ over a{" "}
            <strong>palladium on barium sulphate</strong> catalyst. Sulphur or
            quinoline is added to <strong>partially poison</strong> the catalyst
            so that it reduces acyl chloride to aldehyde but cannot go further to
            the alcohol.
          </p>
          <ReactionScheme
            label="Rosenmund reduction — general"
            steps={[
              {
                node: <M tex="\mathrm{RCOCl}" />,
                arrow: {
                  above: "H₂, Pd–BaSO₄",
                  below: "S or quinoline",
                  width: 140,
                },
              },
              { node: <M tex="\mathrm{RCHO\ +\ HCl}" /> },
            ]}
          />
          <ReactionScheme
            label="Benzoyl chloride → benzaldehyde"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_5COCl}" />,
                arrow: {
                  above: "H₂, Pd–BaSO₄",
                  below: "S or quinoline",
                  width: 150,
                },
              },
              { node: <M tex="\mathrm{C_6H_5CHO\ +\ HCl}" /> },
            ]}
          />
          <Note>
            Without the poison, Pd would over-reduce benzaldehyde to benzyl
            alcohol. The partially active catalyst is said to have{" "}
            <em>selective activity</em>.
          </Note>
          <Example
            title="Example: benzoic acid to benzaldehyde"
            problem="How would you convert benzoic acid to benzaldehyde?"
            solution={String.raw`\begin{aligned}
\mathrm{C_6H_5COOH}
  &\xrightarrow{\ \mathrm{SOCl_2}\ }
  \mathrm{C_6H_5COCl}\\[6pt]
\mathrm{C_6H_5COCl}
  &\xrightarrow{\ \mathrm{H_2,\;Pd\text{–}BaSO_4}\ }
  \mathrm{C_6H_5CHO}
\end{aligned}`}
            note="SOCl₂ is preferred because the by-products SO₂ and HCl escape as gases, making purification simple."
          />
        </Box>

        {/* Stephen */}
        <Box title="2.4.2  Stephen reaction">
          <p className="text-neutral-700">
            A nitrile is treated with <strong>SnCl₂ in HCl</strong>. SnCl₂ acts
            as a reducing agent and converts C≡N to an aldimine salt (RCH=NH).
            Hydrolysis with water then gives the aldehyde and NH₃.
          </p>
          <ReactionScheme
            label="Stephen reaction"
            steps={[
              {
                node: <M tex="\mathrm{RCN}" />,
                arrow: {
                  above: "SnCl₂ / HCl",
                  below: "(reducing agent)",
                  width: 135,
                },
              },
              {
                node: <M tex="\mathrm{RCH{=}NH}" />,
                arrow: { above: "H₃O⁺", width: 80 },
              },
              { node: <M tex="\mathrm{RCHO\ +\ NH_3}" /> },
            ]}
          />
          <Note>
            The imine intermediate RCH=NH is called an <em>aldimine</em>. It is
            not isolated — it hydrolyses in the same pot to give the aldehyde.
            Stephen reduction works for aliphatic and aryl nitriles.
          </Note>
        </Box>

        {/* DIBAL-H */}
        <Box title="2.4.3  DIBAL-H reduction">
          <p className="text-neutral-700">
            <strong>DIBAL-H</strong> (diisobutylaluminium hydride,{" "}
            <M tex="\mathrm{[(CH_3)_2CHCH_2]_2AlH}" />) delivers a hydride ion to
            the electrophilic carbon of a nitrile or ester at{" "}
            <strong>−78 °C</strong>. At this temperature the aluminium–imine
            complex is stable and does not react further. Warm-up with aqueous
            acid releases the aldehyde.
          </p>
          <ReactionScheme
            label="DIBAL-H: nitrile route"
            steps={[
              {
                node: <M tex="\mathrm{RCN}" />,
                arrow: { above: "DIBAL-H, −78 °C", width: 145 },
              },
              {
                node: <M tex="\mathrm{RCH{=}N{\cdot}Al}" />,
                arrow: { above: "H⁺ / H₂O", width: 95 },
              },
              { node: <M tex="\mathrm{RCHO\ +\ NH_3}" /> },
            ]}
          />
          <ReactionScheme
            label="DIBAL-H: ester route"
            steps={[
              {
                node: <M tex="\mathrm{RCOOR'}" />,
                arrow: { above: "DIBAL-H, −78 °C", width: 145 },
              },
              {
                node: <M tex="\mathrm{RCH{=}O{\cdot}Al}" />,
                arrow: { above: "H⁺ / H₂O", width: 95 },
              },
              { node: <M tex="\mathrm{RCHO\ +\ R'OH}" /> },
            ]}
          />
          <Note>
            DIBAL-H attacks only the C≡N (or ester carbonyl) position. It does
            not touch isolated C=C bonds or most other functional groups, making
            it highly selective.
          </Note>
        </Box>

        {/* Etard */}
        <Box title="2.4.4  Etard reaction">
          <p className="text-neutral-700">
            <strong>Chromyl chloride (CrO₂Cl₂)</strong> in CS₂ selectively
            oxidises the methyl group of toluene to a chromium complex. Treatment
            with water releases benzaldehyde.
          </p>
          <ReactionScheme
            label="Etard reaction: toluene → benzaldehyde"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_5CH_3}" />,
                arrow: { above: "CrO₂Cl₂, CS₂", width: 130 },
              },
              {
                node: (
                  <span className="text-neutral-500 text-xs italic">
                    Cr-complex
                  </span>
                ),
                arrow: { above: "H₃O⁺", width: 80 },
              },
              { node: <M tex="\mathrm{C_6H_5CHO}" /> },
            ]}
          />
          <Note>
            Chromyl chloride is a strong electrophilic oxidant but attacks only
            the <em>benzylic</em> CH₃. The aromatic ring itself is unaffected.
          </Note>
        </Box>

        {/* CrO3 / Ac2O */}
        <Box title="2.4.5  CrO₃ / acetic anhydride method" tone="muted">
          <p className="text-neutral-700">
            Toluene reacts with CrO₃ in the presence of acetic anhydride to give{" "}
            <strong>benzal diacetate</strong>. Acid hydrolysis followed by heating
            releases benzaldehyde.
          </p>
          <ReactionScheme
            label="Via benzal diacetate"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_5CH_3}" />,
                arrow: {
                  above: "CrO₃, (CH₃CO)₂O",
                  width: 155,
                },
              },
              {
                node: <M tex="\mathrm{C_6H_5CH(OCOCH_3)_2}" />,
                arrow: { above: "H₃O⁺, Δ", width: 100 },
              },
              { node: <M tex="\mathrm{C_6H_5CHO}" /> },
            ]}
          />
        </Box>

        {/* Side-chain chlorination */}
        <Box title="2.4.6  Side-chain chlorination of toluene (commercial method)">
          <p className="text-neutral-700">
            Toluene undergoes free-radical chlorination (Cl₂/hν) at the methyl
            group. Controlled chlorination gives{" "}
            <strong>benzal chloride</strong> (C₆H₅CHCl₂), which is hydrolysed
            with water at 373 K to give benzaldehyde.
          </p>
          <ReactionScheme
            label="Step 1: free-radical chlorination at the benzylic position"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_5CH_3}" />,
                arrow: { above: "Cl₂ / hν", width: 90 },
              },
              {
                node: <M tex="\mathrm{C_6H_5CH_2Cl}" />,
                arrow: { above: "Cl₂ / hν", width: 90 },
              },
              { node: <M tex="\mathrm{C_6H_5CHCl_2}" /> },
            ]}
          />
          <ReactionScheme
            label="Step 2: hydrolysis of benzal chloride"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_5CHCl_2}" />,
                arrow: { above: "H₂O, 373 K", width: 125 },
              },
              { node: <M tex="\mathrm{C_6H_5CHO\ +\ 2HCl}" /> },
            ]}
          />
          <Note>
            This is the principal <strong>industrial route</strong> to
            benzaldehyde. Over-chlorination gives benzotrichloride
            (C₆H₅CCl₃), which hydrolyses to benzoic acid instead.
          </Note>
        </Box>

        {/* Gattermann-Koch */}
        <Box title="2.4.7  Gattermann–Koch reaction">
          <p className="text-neutral-700">
            Benzene reacts with a mixture of <strong>CO and HCl</strong> in the
            presence of anhydrous AlCl₃ (Lewis acid) and CuCl (co-catalyst). The
            electrophile is the formyl cation{" "}
            <M tex="\mathrm{^+CHO}" /> generated in situ from CO and HCl.
          </p>
          <ReactionScheme
            label="Formation of the formyl cation"
            steps={[
              {
                node: <M tex="\mathrm{CO + HCl}" />,
                arrow: { above: "AlCl₃", width: 80 },
              },
              {
                node: <M tex="\mathrm{^+CHO\ +\ AlCl_4^-}" />,
              },
            ]}
          />
          <ReactionScheme
            label="Gattermann–Koch: benzene → benzaldehyde"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_6}" />,
                arrow: {
                  above: "CO + HCl",
                  below: "AlCl₃ / CuCl",
                  width: 130,
                },
              },
              { node: <M tex="\mathrm{C_6H_5CHO}" /> },
            ]}
          />
          <Note>
            This reaction does <strong>not</strong> work with phenol or
            naphthalene because the Lewis acid complexes with the electron-rich
            substrates. CuCl is needed to solubilise CO by forming Cu(CO)Cl.
          </Note>
        </Box>
      </Section>

      {/* 2.5 -------------------------------------------------------- */}
      <Section topic={2} n={5} title="Ketones only: specific methods">
        <Table
          minWidth="min-w-[600px]"
          head={["Method", "Reagents", "Key point"]}
          rows={ketoneMethods.map((r) => [r.method, r.reagents, r.note])}
        />

        {/* Acyl chloride + R2Cd */}
        <Box title="2.5.1  From acyl chlorides using dialkylcadmium">
          <p className="text-neutral-700">
            A Grignard reagent reacts with CdCl₂ to give a dialkylcadmium
            compound. Dialkylcadmium is a milder nucleophile than the Grignard
            itself — mild enough to react with an acyl chloride but not reactive
            enough to add again to the ketone product.
          </p>
          <ReactionScheme
            label="Step 1: prepare dialkylcadmium"
            steps={[
              {
                node: <M tex="2\,\mathrm{RMgX}" />,
                arrow: { above: "CdCl₂", width: 80 },
              },
              { node: <M tex="\mathrm{R_2Cd\ +\ 2\,MgXCl}" /> },
            ]}
          />
          <ReactionScheme
            label="Step 2: react with acyl chloride"
            steps={[
              {
                node: <M tex="2\,\mathrm{R'COCl}" />,
                arrow: { above: "+ R₂Cd", width: 95 },
              },
              { node: <M tex="2\,\mathrm{R'COR\ +\ CdCl_2}" /> },
            ]}
          />
          <Note>
            The Grignard reagent itself would not stop at the ketone — it would
            add again to give a tertiary alcohol. Cadmium is used precisely
            because its C–Cd bond is weaker and less reactive toward ketone
            carbonyl groups.
          </Note>
          <Example
            title="Example: prepare propiophenone"
            problem="Starting from C₂H₅MgBr and C₆H₅COCl, write the steps to make propiophenone."
            solution={String.raw`\begin{aligned}
&\textbf{Step 1:}\\
&2\,\mathrm{C_2H_5MgBr} + \mathrm{CdCl_2}
  \to \mathrm{(C_2H_5)_2Cd} + 2\,\mathrm{MgBrCl}\\[8pt]
&\textbf{Step 2:}\\
&2\,\mathrm{C_6H_5COCl} + \mathrm{(C_2H_5)_2Cd}\\
&\quad\to 2\,\mathrm{C_6H_5COC_2H_5} + \mathrm{CdCl_2}\\[6pt]
&\text{Product: propiophenone (1-phenylpropan-1-one)}
\end{aligned}`}
          />
        </Box>

        {/* From nitriles */}
        <Box title="2.5.2  From nitriles using Grignard reagents">
          <p className="text-neutral-700">
            A Grignard reagent adds to the C≡N of a nitrile to give a metalated
            imine salt. Aqueous acid hydrolysis converts the imine to a ketone.
          </p>
          <ReactionScheme
            label="Grignard addition to a nitrile"
            steps={[
              {
                node: <M tex="\mathrm{RCN}" />,
                arrow: { above: "R′MgX, dry ether", width: 145 },
              },
              {
                node: <M tex="\mathrm{RC({=}NMgX)R'}" />,
                arrow: { above: "H₃O⁺", width: 85 },
              },
              { node: <M tex="\mathrm{RCOR'\ +\ NH_3}" /> },
            ]}
          />
          <Example
            title="Example: propiononitrile → propiophenone"
            problem="Write the equation for the preparation of propiophenone from propionitrile (CH₃CH₂CN) and phenylmagnesium bromide."
            solution={String.raw`\begin{aligned}
\mathrm{CH_3CH_2CN}
  &+ \mathrm{C_6H_5MgBr}
  \xrightarrow{\ \text{dry ether}\ }
  \mathrm{CH_3CH_2C({=}NMgBr)C_6H_5}\\[8pt]
  &\xrightarrow{\ \mathrm{H_3O^+}\ }
  \underbrace{\mathrm{CH_3CH_2COC_6H_5}}_{\text{propiophenone}}
  + \mathrm{NH_3}
\end{aligned}`}
          />
        </Box>

        {/* Friedel-Crafts */}
        <Box title="2.5.3  Friedel–Crafts acylation">
          <p className="text-neutral-700">
            An acyl chloride reacts with benzene in the presence of anhydrous
            AlCl₃ to generate an <strong>acylium ion</strong>{" "}
            <M tex="\mathrm{RCO^+}" />, which attacks the ring to give an aryl
            ketone.
          </p>
          <ReactionScheme
            label="Formation of the acylium ion"
            steps={[
              {
                node: <M tex="\mathrm{RCOCl\ +\ AlCl_3}" />,
                arrow: { above: "", width: 60 },
              },
              {
                node: <M tex="\mathrm{^+COR\ +\ AlCl_4^-}" />,
              },
            ]}
          />
          <ReactionScheme
            label="Friedel–Crafts acylation — general"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_6}" />,
                arrow: { above: "RCOCl, anhyd. AlCl₃", width: 165 },
              },
              { node: <M tex="\mathrm{C_6H_5COR\ +\ HCl}" /> },
            ]}
          />
          <ReactionScheme
            label="Specific example: benzene → acetophenone"
            steps={[
              {
                node: <M tex="\mathrm{C_6H_6}" />,
                arrow: { above: "CH₃COCl, AlCl₃", width: 155 },
              },
              { node: <M tex="\mathrm{C_6H_5COCH_3\ +\ HCl}" /> },
            ]}
          />
          <Table
            minWidth="min-w-[520px]"
            head={["Acyl chloride", "Aryl ketone product", "Common name"]}
            rows={[
              [
                <M key="a" tex="\mathrm{CH_3COCl}" />,
                <M key="b" tex="\mathrm{C_6H_5COCH_3}" />,
                "Acetophenone",
              ],
              [
                <M key="c" tex="\mathrm{CH_3CH_2COCl}" />,
                <M key="d" tex="\mathrm{C_6H_5COCH_2CH_3}" />,
                "Propiophenone",
              ],
              [
                <M key="e" tex="\mathrm{C_6H_5COCl}" />,
                <M key="f" tex="\mathrm{C_6H_5COC_6H_5}" />,
                "Benzophenone",
              ],
            ]}
          />
          <Note>
            Friedel–Crafts <strong>acylation</strong> is preferred over{" "}
            <strong>alkylation</strong> in synthesis because: (1) the acyl group
            deactivates the ring, so the product is not further acylated, and (2)
            no rearrangement of the acyl group occurs. Alkylation suffers from
            both problems.
          </Note>
          <Example
            title="Example: benzene to acetophenone"
            problem="How would you convert benzene to acetophenone? Name the reaction."
            solution={String.raw`\begin{aligned}
\mathrm{C_6H_6} + \mathrm{CH_3COCl}
  &\xrightarrow{\ \text{anhyd. AlCl}_3\ }
  \mathrm{C_6H_5COCH_3} + \mathrm{HCl}
\end{aligned}`}
            note="This is Friedel–Crafts acylation. AlCl₃ generates the acylium ion CH₃CO⁺, which attacks the benzene ring."
          />
        </Box>
      </Section>

      {/* 2.6 -------------------------------------------------------- */}
      <Section topic={2} n={6} title="Choosing a method: decision guide">
        <Box title="Aldehyde or ketone? A quick decision map" tone="muted">
          <Table
            minWidth="min-w-[600px]"
            head={["Target compound", "Best starting material", "Method"]}
            rows={[
              [
                "Aliphatic aldehyde RCHO",
                "1° alcohol RCH₂OH",
                "PCC or CrO₃ (anhydrous) or Cu/573 K",
              ],
              [
                "Aliphatic aldehyde RCHO",
                "Acyl chloride RCOCl",
                "Rosenmund (H₂, Pd–BaSO₄)",
              ],
              [
                "Aliphatic aldehyde RCHO",
                "Nitrile RCN",
                "Stephen (SnCl₂/HCl) or DIBAL-H",
              ],
              [
                "Ethanal only",
                "Ethyne",
                "Hydration: dil. H₂SO₄, HgSO₄",
              ],
              [
                "Benzaldehyde",
                "Toluene",
                "Etard (CrO₂Cl₂) or side-chain Cl₂/hν then H₂O (commercial)",
              ],
              [
                "Benzaldehyde",
                "Benzene",
                "Gattermann–Koch (CO + HCl, AlCl₃/CuCl)",
              ],
              [
                "Aliphatic ketone RCOR′",
                "2° alcohol R-CHOH-R′",
                "PCC or CrO₃ or Cu/573 K",
              ],
              [
                "Methyl ketone RCOCH₃",
                "Terminal alkyne RC≡CH",
                "Hydration: dil. H₂SO₄, HgSO₄",
              ],
              [
                "Aryl ketone ArCOR",
                "Benzene + acyl chloride",
                "Friedel–Crafts acylation (AlCl₃)",
              ],
              [
                "Aryl ketone ArCOR",
                "Nitrile RCN + ArMgX",
                "Grignard addition to nitrile, then H₃O⁺",
              ],
            ]}
          />
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: ethanol to acetone"
            problem="How would you convert ethanol to acetone?"
            solution={String.raw`\begin{aligned}
&\textbf{Step 1: oxidise ethanol to ethanoic acid}\\
&\mathrm{CH_3CH_2OH} \xrightarrow{[\mathrm{O}]} \mathrm{CH_3COOH}\\[6pt]
&\textbf{Step 2: form calcium ethanoate}\\
&2\,\mathrm{CH_3COOH} + \mathrm{Ca(OH)_2}
  \to (\mathrm{CH_3COO})_2\mathrm{Ca}\\[6pt]
&\textbf{Step 3: dry distillation of the calcium salt}\\
&(\mathrm{CH_3COO})_2\mathrm{Ca}
  \xrightarrow{\ \Delta\ }
  \mathrm{CH_3COCH_3} + \mathrm{CaCO_3}
\end{aligned}`}
          />
          <Example
            title="Example: conversion chain summary"
            problem="Starting from benzene, how would you make benzaldehyde in one step?"
            solution={String.raw`\begin{aligned}
&\text{Use the Gattermann–Koch reaction:}\\[6pt]
&\mathrm{C_6H_6}
  \xrightarrow{\mathrm{CO + HCl,\;AlCl_3/CuCl}}
  \mathrm{C_6H_5CHO}\\[6pt]
&\text{(Friedel–Crafts acylation gives acetophenone,}\\
&\text{not benzaldehyde — a common mistake.)}
\end{aligned}`}
          />
        </div>

        <Note>
          <strong>Three common mistakes to avoid:</strong> (1) using KMnO₄ to
          make an aldehyde from a primary alcohol — it over-oxidises to the acid;
          (2) adding the Grignard reagent directly to an acyl chloride to make a
          ketone — it over-adds to give a tertiary alcohol; (3) expecting alkyne
          hydration to give an aldehyde from any alkyne other than ethyne.
        </Note>
      </Section>
    </div>
  );
}