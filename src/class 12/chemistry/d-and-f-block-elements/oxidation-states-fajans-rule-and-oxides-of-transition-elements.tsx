import React from "react";
import { Section, Note, Table, Box } from "./topic-ui";

export default function OxidationStatesTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={4} n={1} title="Variable oxidation states">
        <p>
          Transition elements show variable oxidation states because both ns and (n−1)d electrons are available for bonding. Oxidation states usually differ from each other by one unit. Non-transition elements usually differ by two.
        </p>
        <Table
          head={["Element", "Oxidation states"]}
          rows={[
            ["Sc", "+3 only"],
            ["Ti", "+2, +3, +4"],
            ["V", "+2 to +5"],
            ["Cr", "+2, +3, +6"],
            ["Mn", "+2 to +7 (the largest number in the series)"],
            ["Fe", "+2, +3"],
            ["Co", "+2, +3"],
            ["Ni", "+2"],
            ["Cu", "+1, +2"],
            ["Zn", "+2 only"],
          ]}
        />
        <Note>
          The oxidation state rises from Sc (+3) to Mn (+7) and then falls. The number of unpaired electrons is largest in the middle of the series, which is why Mn shows the most oxidation states.
        </Note>
      </Section>

      <Section topic={4} n={2} title="Highest oxidation states with oxygen and fluorine">
        <Box title="Why oxygen and fluorine stabilise high states">
          Oxygen forms pπ–dπ bonds with the metal, which allows very high states such as Mn +7 in Mn₂O₇. Fluorine is the most electronegative element. It forms very strong bonds, so it stabilises high states in compounds such as VF₅ and CrF₆.
        </Box>
        <Note>
          Mn does not show +7 with halogens. With fluorine its highest state is +4 (MnF₄), while with oxygen it reaches +7 (Mn₂O₇ and MnO₃F).
        </Note>
      </Section>

      <Section topic={4} n={3} title="Fajan rule and bond character">
        <Box title="Rule">
          A lower oxidation state gives a more ionic compound. A higher oxidation state gives a more covalent compound. Once the oxidation state reaches +3 or more, the (n−1)d electrons take part in bonding, which makes the bond covalent.
        </Box>
        <Table
          head={["Compound", "Oxidation state of metal", "Bond character"]}
          rows={[
            ["MnCl₂", "+2", "Ionic"],
            ["KMnO₄", "+7", "Covalent"],
            ["K₂Cr₂O₇", "+6", "Covalent"],
          ]}
        />
      </Section>

      <Section topic={4} n={4} title="Oxides: basic, amphoteric and acidic">
        <Table
          head={["Metal", "Basic (low OS)", "Amphoteric", "Acidic (high OS)"]}
          rows={[
            ["Mn", "MnO (+2)", "Mn₃O₄, Mn₂O₃, MnO₂ (+8/3, +3, +4)", "Mn₂O₇ (+7)"],
            ["V", "V₂O₃ (+3)", "V₂O₄ (+4)", "V₂O₅ (+5)"],
            ["Cr", "CrO (+2)", "Cr₂O₃ (+3)", "CrO₃ (+6)"],
          ]}
        />
        <Box title="Trend">
          As the oxidation number increases, ionic character falls and covalent character rises. Oxides change from basic to amphoteric to acidic. The higher oxides dissolve in bases to form oxometallate salts such as KMnO₄ and K₂Cr₂O₇, which are coloured.
        </Box>
        <Note>
          Lower oxidation state oxides are basic because the metal can give up electrons easily. Higher oxidation state oxides are acidic because the metal holds its electrons tightly and the oxide accepts electrons.
        </Note>
      </Section>

      <Section topic={4} n={5} title="Disproportionation and stability">
        <Box title="Disproportionation">
          A redox reaction in which the same species is both oxidised and reduced. Examples: 2Cu⁺ → Cu + Cu²⁺, and 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O.
        </Box>
        <Box title="Ferrate(VI) ion">
          The ion FeO₄²⁻ contains iron in the +6 state. It is unstable and decomposes to Fe₂O₃ and O₂.
        </Box>
      </Section>
    </div>
  );
}