import React from "react";
import { Section, M, Formula, Box, Note } from "./topic-ui";

export default function CarboxylicAcidsChemicalReactionsAndUsesTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 10.4 */}
      <Section
        topic={10}
        n={4}
        title="Reactions involving cleavage of the C–O bond / replacement of –OH"
      >
        <div className="space-y-3">
          <Box title="(a) Formation of acid anhydrides (dehydration)" tone="muted">
            <p className="mb-2 text-neutral-700">
              Two molecules of a carboxylic acid undergo dehydration using a
              dehydrating agent such as <M tex="\mathrm{P_2O_5}" /> or by
              heating with a mineral acid, to form an acid anhydride.
            </p>
            <div className="space-y-2">
              <Formula expression="\mathrm{2\,RCOOH \xrightarrow{P_2O_5\,/\,\text{heat}} (RCO)_2O + H_2O}" />
              <Formula expression="\mathrm{2\,CH_3COOH \xrightarrow{P_2O_5,\;\text{heat}} (CH_3CO)_2O + H_2O \quad (\text{ethanoic anhydride})}" />
            </div>
          </Box>

          <Box title="(b) Esterification" tone="muted">
            <p className="mb-2 text-neutral-700">
              A carboxylic acid reacts with an alcohol in the presence of
              concentrated <M tex="\mathrm{H_2SO_4}" /> or dry{" "}
              <M tex="\mathrm{HCl}" /> to form an ester and water. This is a
              reversible reaction.
            </p>
            <Formula expression="\mathrm{RCOOH + R'OH \xrightleftharpoons{\text{conc. }H_2SO_4} RCOOR' + H_2O}" />
          </Box>

          <Box
            title="(c) Reaction with phosphorus halides and thionyl chloride"
            tone="muted"
          >
            <p className="mb-2 text-neutral-700">
              The –OH group of a carboxylic acid is replaced by a halogen to
              form an acyl halide.
            </p>
            <div className="space-y-2">
              <Formula expression="\mathrm{RCOOH + PCl_5 \longrightarrow RCOCl + POCl_3 + HCl}" />
              <Formula expression="\mathrm{3\,RCOOH + PCl_3 \longrightarrow 3\,RCOCl + H_3PO_3}" />
              <Formula expression="\mathrm{RCOOH + SOCl_2 \longrightarrow RCOCl + SO_2\uparrow + HCl\uparrow}" />
            </div>
            <Note>
              With <M tex="\mathrm{SOCl_2}" />, <M tex="\mathrm{SO_2}" /> and{" "}
              <M tex="\mathrm{HCl}" /> are gases and escape, helping drive the
              reaction forward.
            </Note>
          </Box>

          <Box title="(d) Reaction with ammonia" tone="muted">
            <p className="mb-2 text-neutral-700">
              Carboxylic acids react with ammonia to form ammonium carboxylate
              salts. On heating, the salt dehydrates to form an amide.
            </p>
            <Formula expression="\mathrm{RCOOH + NH_3 \longrightarrow RCOO^-NH_4^+ \xrightarrow{\Delta,\;-H_2O} RCONH_2}" />
            <p className="mt-2 text-xs text-neutral-600">
              Example: Ethanoic acid gives ammonium ethanoate, which on heating
              gives ethanamide.
            </p>
          </Box>

          <Box
            title="(e) Formation of amides using ammonia derivatives: phthalimide example"
            tone="muted"
          >
            <p className="text-neutral-700">
              Conversion of ammonium phthalate / phthalic acid derivative to
              phthalamide and then, on strong heating with loss of
              ammonia / water, yields <strong>phthalimide</strong> (a cyclic
              imide preparation example).
            </p>
          </Box>
        </div>
      </Section>

      {/* 10.5 */}
      <Section topic={10} n={5} title="Reactions involving the –COOH group">
        <div className="space-y-3">
          <Box title="(a) Reduction" tone="muted">
            <p className="mb-2 text-neutral-700">
              Carboxylic acids are reduced to primary alcohols using strong
              reducing agents such as <M tex="\mathrm{LiAlH_4}" /> or diborane (
              <M tex="\mathrm{B_2H_6}" />), followed by hydrolysis.
            </p>
            <Formula expression="\mathrm{RCOOH \xrightarrow{LiAlH_4\,/\,\text{ether, then }H_3O^+} RCH_2OH}" />
          </Box>

          <Box title="(b) Decarboxylation" tone="muted">
            <p className="mb-2 text-neutral-700">
              Decarboxylation is the removal of <M tex="\mathrm{CO_2}" /> from a
              carboxylic acid or its salt. Sodium salts of carboxylic acids
              heated with soda lime (<M tex="\mathrm{NaOH + CaO}" />) form
              hydrocarbons containing one carbon atom fewer.
            </p>
            <Formula expression="\mathrm{RCOONa + NaOH \xrightarrow{CaO,\;\Delta} RH + Na_2CO_3}" />
          </Box>

          <Box title="(c) Hell–Volhard–Zelinsky (HVZ) reaction" tone="muted">
            <p className="mb-2 text-neutral-700">
              Carboxylic acids containing an α-hydrogen undergo α-halogenation
              on treatment with chlorine or bromine in the presence of a small
              amount of red phosphorus.
            </p>
            <Formula expression="\mathrm{RCH_2COOH \xrightarrow{X_2\,/\,\text{red P};\;H_2O} RCHXCOOH \qquad (X = Cl\text{ or }Br)}" />
            <p className="mt-2 text-xs text-neutral-600">
              The product is an α-halo carboxylic acid.
            </p>
          </Box>
        </div>
      </Section>

      {/* 10.6 */}
      <Section
        topic={10}
        n={6}
        title="Electrophilic substitution in aromatic carboxylic acids"
      >
        <p>
          The <strong>–COOH</strong> group is deactivating and{" "}
          <strong>meta-directing</strong> in electrophilic aromatic
          substitution.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Friedel–Crafts reactions</strong> do not generally occur
            because the –COOH group strongly deactivates the ring and can
            interact with the Lewis-acid catalyst.
          </li>
          <li>
            <strong>Nitration</strong> gives mainly the meta product (
            <em>m</em>-nitrobenzoic acid):
          </li>
        </ul>
        <Formula expression="\mathrm{C_6H_5COOH \xrightarrow{\text{conc. }HNO_3\,/\,\text{conc. }H_2SO_4} \text{\textit{m}-}NO_2C_6H_4COOH}" />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Bromination</strong> gives mainly the meta product (
            <em>m</em>-bromobenzoic acid):
          </li>
        </ul>
        <Formula expression="\mathrm{C_6H_5COOH \xrightarrow{Br_2\,/\,FeBr_3} \text{\textit{m}-}BrC_6H_4COOH}" />
      </Section>

      {/* 10.7 */}
      <Section
        topic={10}
        n={7}
        title="Uses of carboxylic acids and their derivatives"
      >
        <ul className="list-disc space-y-1.5 pl-5">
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
