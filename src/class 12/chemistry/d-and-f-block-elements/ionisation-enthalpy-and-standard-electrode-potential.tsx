import React from "react";
import { Section, M, Formula, Note, Table, Box } from "./topic-ui";

export default function IonisationEnthalpyTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={3} n={1} title="Ionisation enthalpy and its irregular trend">
        <Box title="Definition">
          The amount of energy required by one mole of gaseous atoms to remove the valence electron from each atom.
        </Box>
        <Table
          head={["Element or change", "Observed trend", "Reason"]}
          rows={[
            ["Sc to V", "Little change; partly decreases up to V", "Atomic radius decreases"],
            ["Cr", "Significant drop", "4s¹ 3d⁵ is stable, so losing a 4s electron is easy"],
            ["Mn to Fe", "Increases", "Atomic radius decreases"],
            ["Fe to Co to Ni", "Partly decreases", "Atomic radius increases partly"],
            ["Cu and Zn", "High", "Stable configurations, and 5d elements have much higher IE than 3d and 4d"],
          ]}
        />
        <Note>
          The irregular trend arises from exchange energy and re-organisation energy. Each atom has a different re-organisation and exchange energy, so atomic radius alone does not predict the trend in ionisation enthalpy.
        </Note>
      </Section>

      <Section topic={3} n={2} title="Standard electrode potential (E°)">
        <p>
          Thermodynamically, the lower the ionisation enthalpy of a metal, the more stable its compound. In solution, stability depends on the electrode potential. E° is measured using a thermodynamic cycle in which the enthalpy change is the sum of three terms:
        </p>
        <Formula expression={String.raw`\Delta_r H = \Delta_{\text{sub}}H + \mathrm{IE} + \Delta_{\text{hyd}}H`} />
        <Box title="Meaning of E° values">
          A more positive E°(M²⁺/M) means the metal is less easily oxidised, and the M²⁺ compound is more stable. A less negative or more positive value means lower stability of the metal in its reduced form.
        </Box>
        <Box title="Trend across the series">
          There is no regular pattern in E°(M²⁺/M) values, because the sums of IE1 + IE2, sublimation enthalpy and hydration enthalpy vary irregularly. In general the values become less negative across the series, with some exceptions.
        </Box>
      </Section>

      <Section topic={3} n={3} title="Key E° values">
        <Table
          head={["Couple", "E° (V)", "Meaning"]}
          rows={[
            ["Cu²⁺/Cu", "+0.34", "Positive, so Cu is hard to oxidise and cannot displace H₂ from acid"],
            ["Fe²⁺/Fe", "−0.44", "Negative, so Fe displaces H₂ from acid"],
            ["Mn²⁺/Mn", "−1.18", "Very negative, because Mn²⁺ (3d⁵) is stable"],
            ["Cr²⁺/Cr", "−0.91", "Negative"],
            ["Co²⁺/Co", "−0.28", "Negative, but less negative than Fe"],
            ["Ni²⁺/Ni", "−0.25", "Negative"],
            ["V³⁺/V²⁺", "−0.26", "V³⁺ is reduced with difficulty"],
            ["Cr³⁺/Cr²⁺", "−0.41", "Cr²⁺ is a strong reducing agent"],
            ["Fe³⁺/Fe²⁺", "+0.77", "Fe²⁺ is hard to oxidise to Fe³⁺"],
            ["Mn³⁺/Mn²⁺", "+1.51", "Mn³⁺ is a strong oxidising agent"],
            ["Co³⁺/Co²⁺", "+1.81", "Co³⁺ is a strong oxidising agent unless stabilised by ligands"],
          ]}
        />
        <Note>
          These values follow the standard CBSE table. Some handwritten notes give Mn³⁺/Mn²⁺ as +1.57 V and Co³⁺/Co²⁺ as +1.97 V.
        </Note>
      </Section>

      <Section topic={3} n={4} title="Key redox comparisons">
        <Box title="Cu⁺ instability">
          Cu⁺ disproportionates: 2Cu⁺ → Cu + Cu²⁺. The high hydration enthalpy of Cu²⁺ makes up for the second ionisation enthalpy of copper.
        </Box>
        <Box title="Mn³⁺ as an oxidising agent">
          Mn³⁺ (3d⁴) gains one electron to form Mn²⁺ (3d⁵, half-filled and stable). This makes Mn³⁺ a strong oxidising agent.
        </Box>
        <Box title="Cr²⁺ as a reducing agent">
          Cr²⁺ (3d⁴) loses one electron to form Cr³⁺ (t₂g³, stable). This makes Cr²⁺ a reducing agent.
        </Box>
        <Box title="Mn²⁺ and Fe²⁺ towards oxidation">
          Mn²⁺ (3d⁵) is more stable than Fe²⁺ (3d⁶) towards oxidation to +3, because removing a third electron from a half-filled subshell is difficult. Fe²⁺ loses one electron to reach the 3d⁵ configuration, so it is oxidised more easily.
        </Box>
      </Section>
    </div>
  );
}