// carboxylic-acids-chemical-reactions-and-uses.tsx
import React from "react";
import {
  Section, M, Formula, Solution, Note, Table, Box, Example,
  ReactionScheme, EqArrow,
} from "./topic-ui";

export default function CarboxylicAcidsChemicalReactionsTopic() {
  return (
    <div className="w-full text-neutral-900">

      {/* 9.1 */}
      <Section topic={9} n={1} title="Reactions involving O–H bond cleavage (acidic reactions)">
        <Box title="With active metals">
          <Formula expression="\mathrm{2\,RCOOH + 2Na \longrightarrow 2\,RCOONa + H_2\uparrow}" />
        </Box>
        <Box title="With bases">
          <ReactionScheme
            label="With NaOH"
            steps={[
              { node: <M tex="\mathrm{RCOOH + NaOH}" />,
                arrow: { above: "", width: 60 } },
              { node: <M tex="\mathrm{RCOONa + H_2O}" /> },
            ]}
          />
          <ReactionScheme
            label="With NaHCO₃ (CO₂ effervescence — key test)"
            steps={[
              { node: <M tex="\mathrm{RCOOH + NaHCO_3}" />,
                arrow: { above: "", width: 65 } },
              { node: <M tex="\mathrm{RCOONa + H_2O + CO_2\uparrow}" /> },
            ]}
          />
        </Box>
      </Section>

      {/* 9.2 */}
      <Section topic={9} n={2} title="Reactions involving C–OH bond cleavage">

        <Box title="1. Formation of acid anhydride">
          <p className="text-neutral-700">
            Two carboxylic acid molecules lose water in the presence of a
            dehydrating agent (P₂O₅ or H₂SO₄) to give an acid anhydride.
          </p>
          <ReactionScheme
            label="Ethanoic acid → ethanoic anhydride"
            steps={[
              { node: <M tex="2\,\mathrm{CH_3COOH}" />,
                arrow: { above: "P₂O₅ or H₂SO₄, Δ", below: "−H₂O", width: 165 } },
              { node: <M tex="\mathrm{(CH_3CO)_2O}" /> },
            ]}
          />
        </Box>

        <Box title="2. Esterification (Fischer esterification)">
          <p className="text-neutral-700">
            Carboxylic acids react with alcohols (or phenols) in the presence of a
            mineral acid catalyst (conc. H₂SO₄ or dry HCl gas) to give an ester.
            The reaction is <strong>reversible</strong>.
          </p>
          <ReactionScheme
            label="General esterification"
            steps={[
              { node: <M tex="\mathrm{RCOOH + R'OH}" />,
                arrow: { above: "H⁺, Δ", eq: true, width: 90 } },
              { node: <M tex="\mathrm{RCOOR' + H_2O}" /> },
            ]}
          />
          <Box title="Mechanism of esterification" tone="muted">
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-neutral-700">
              <li>Protonation of the C=O oxygen of –COOH → activates the carbon.</li>
              <li>Nucleophilic addition of R′OH to the activated carbonyl carbon.</li>
              <li>Proton transfers within the intermediate.</li>
              <li>Loss of water from the intermediate.</li>
              <li>Loss of H⁺ from the oxonium ion gives the ester.</li>
            </ol>
          </Box>
          <Note>
            Yield is improved by using excess alcohol, removing water (anhydrous
            conditions), or removing the ester as it forms (Le Chatelier). The
            equilibrium position is not affected by the catalyst; acid only speeds
            up the approach to equilibrium.
          </Note>
        </Box>

        <Box title="3. Reactions with PCl₃, PCl₅ and SOCl₂ → acyl chlorides">
          <p className="text-neutral-700">
            The –OH of –COOH is replaced by –Cl to give an acyl chloride. SOCl₂
            (thionyl chloride) is preferred because the by-products (SO₂ and HCl)
            are gases that escape, leaving a pure product.
          </p>
          <Table
            minWidth="min-w-[480px]"
            head={["Reagent", "Equation", "By-products"]}
            rows={[
              ["PCl₅",
               <M key="a" tex="\mathrm{RCOOH + PCl_5 \to RCOCl + POCl_3 + HCl}" />,
               "POCl₃ and HCl"],
              ["PCl₃",
               <M key="b" tex="\mathrm{3\,RCOOH + PCl_3 \to 3\,RCOCl + H_3PO_3}" />,
               "H₃PO₃"],
              ["SOCl₂ (preferred)",
               <M key="c" tex="\mathrm{RCOOH + SOCl_2 \to RCOCl + SO_2 + HCl}" />,
               "SO₂ + HCl (both gases — easy removal)"],
            ]}
          />
        </Box>

        <Box title="4. Reaction with ammonia → amide">
          <p className="text-neutral-700">
            Carboxylic acids first form ammonium salts with NH₃, which on strong
            heating lose water to give amides.
          </p>
          <ReactionScheme
            label="Ethanoic acid → ethanamide"
            steps={[
              { node: <M tex="\mathrm{CH_3COOH + NH_3}" />,
                arrow: { above: "", width: 60 } },
              { node: <M tex="\mathrm{CH_3COONH_4}" />,
                arrow: { above: "Δ, −H₂O", width: 100 } },
              { node: <M tex="\mathrm{CH_3CONH_2}" /> },
            ]}
          />
          <Example
            title="Example: phthalamide and phthalimide"
            problem="Phthalic acid + NH₃ → B on heating → C on strong heating. Identify B and C."
            solution={String.raw`\begin{aligned}
&\text{Phthalic acid + NH}_3 \to \text{ammonium phthalate}\\[4pt]
&\xrightarrow{\ \Delta,\;-2\mathrm{H_2O}\ } B = \text{phthalamide}\\[4pt]
&\xrightarrow{\ \text{strong heat},\;-\mathrm{NH_3}\ } C = \text{phthalimide}
\end{aligned}`}
          />
        </Box>
      </Section>

      {/* 9.3 */}
      <Section topic={9} n={3} title="Reactions involving the –COOH group">

        <Box title="1. Reduction to primary alcohols">
          <p className="text-neutral-700">
            Carboxylic acids are reduced to primary alcohols by{" "}
            <strong>LiAlH₄ in dry ether</strong> or <strong>diborane (B₂H₆)</strong>.
            NaBH₄ does not reduce carboxylic acids.
          </p>
          <ReactionScheme
            label="LiAlH₄ reduction"
            steps={[
              { node: <M tex="\mathrm{RCOOH}" />,
                arrow: { above: "(i) LiAlH₄, ether", below: "(ii) H₃O⁺", width: 155 } },
              { node: <M tex="\mathrm{RCH_2OH}" /> },
            ]}
          />
        </Box>

        <Box title="2. Decarboxylation">
          <p className="text-neutral-700">
            Sodium or potassium salts of carboxylic acids lose CO₂ when heated
            with <strong>soda lime (NaOH + CaO)</strong> and give an alkane with
            one fewer carbon.
          </p>
          <ReactionScheme
            label="Decarboxylation — general"
            steps={[
              { node: <M tex="\mathrm{RCOONa}" />,
                arrow: { above: "NaOH + CaO (soda lime), Δ", width: 210 } },
              { node: <M tex="\mathrm{R{-}H + Na_2CO_3}" /> },
            ]}
          />
          <ReactionScheme
            label="Specific example: sodium ethanoate → methane"
            steps={[
              { node: <M tex="\mathrm{CH_3COONa}" />,
                arrow: { above: "soda lime, Δ", width: 125 } },
              { node: <M tex="\mathrm{CH_4 + Na_2CO_3}" /> },
            ]}
          />
          <Note>
            Decarboxylation is used to prepare hydrocarbons. This is also why
            sodium benzoate heated with soda lime gives benzene — a step in many
            identification problems.
          </Note>
        </Box>
      </Section>

      {/* 9.4 */}
      <Section topic={9} n={4} title="Substitution in the hydrocarbon part">

        <Box title="Hell–Volhard–Zelinsky (HVZ) reaction">
          <p className="text-neutral-700">
            Carboxylic acids with an α-H are halogenated at the{" "}
            <strong>α-position</strong> when treated with Cl₂ or Br₂ in the
            presence of a <strong>small amount of red (or yellow) phosphorus</strong>.
          </p>
          <ReactionScheme
            label="HVZ reaction"
            steps={[
              { node: <M tex="\mathrm{RCH_2COOH}" />,
                arrow: { above: "(i) X₂, red P", below: "(ii) H₂O", width: 140 } },
              { node: <M tex="\mathrm{RCHXCOOH}" /> },
            ]}
          />
          <Formula expression="\mathrm{CH_3COOH + Cl_2} \xrightarrow{\ \text{red P}\ } \mathrm{ClCH_2COOH + HCl}" />
          <Note>
            Only α-H is replaced (not any other H), because the enol form of
            the acyl phosphorus intermediate activates specifically the α-carbon.
          </Note>
        </Box>

        <Box title="Ring substitution in aromatic acids" tone="muted">
          <p className="text-neutral-700">
            The –COOH group is a <strong>deactivating and meta-directing</strong>
            group for electrophilic aromatic substitution (same reasoning as for
            –CHO). Friedel–Crafts reactions do not occur because AlCl₃ complexes
            with –COOH.
          </p>
          <Table
            minWidth="min-w-[480px]"
            head={["Reaction", "Reagents", "Product"]}
            rows={[
              ["Nitration",
               "conc. HNO₃ + conc. H₂SO₄",
               <M key="a" tex="\mathrm{m{-}O_2NC_6H_4COOH}" />],
              ["Bromination",
               "Br₂ / FeBr₃",
               <M key="b" tex="\mathrm{m{-}BrC_6H_4COOH}" />],
            ]}
          />
        </Box>
      </Section>

      {/* 9.5 */}
      <Section topic={9} n={5} title="Uses of carboxylic acids">
        <Table
          minWidth="min-w-[480px]"
          head={["Acid", "Use"]}
          rows={[
            ["Methanoic acid (formic acid)", "Rubber, textile and leather industries; insecticide"],
            ["Ethanoic acid (acetic acid)", "Solvent; vinegar (5% solution); manufacture of plastics"],
            ["Hexanedioic acid (adipic acid)", "Manufacture of nylon-6,6"],
            ["Benzoic acid / Sodium benzoate", "Food preservative (sodium benzoate, E211)"],
            ["Higher fatty acids (C₁₂–C₁₈)", "Manufacture of soaps and detergents"],
            ["Ethanoic anhydride", "Manufacture of aspirin (acetylsalicylic acid)"],
          ]}
        />
      </Section>
    </div>
  );
}