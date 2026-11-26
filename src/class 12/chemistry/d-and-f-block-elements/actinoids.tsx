import React from "react";
import { Section, M, Note, Table, Box } from "./topic-ui";

export default function ActinoidsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={8} n={1} title="Definition and electronic configuration">
        <p>
          Actinoids are the 14 elements from Th (90) to Lr (103), in which electrons enter the 5f subshell. Ac (89) is the first member of the series. They are also called 5f-block elements.
        </p>
        <Box title="General electronic configuration">
          <M tex="\mathrm{5f^{1-14}\ 6d^{0-1}\ 7s^{2}}" />
        </Box>
        <Box title="Irregularities">
          The configurations are irregular because the 5f, 6d and 7s energy levels are close together. Extra stability of 5f⁰, 5f⁷ and 5f¹⁴ causes further deviations. For example, Bk is 5f⁹ 6d⁰ 7s² and Th is 6d² 7s², with no electrons in the f-subshell.
        </Box>
      </Section>

      <Section topic={8} n={2} title="Radioactivity">
        <p>
          All actinoids are radioactive. Early members have half-lives of about a day or more, while later members have much shorter half-lives. Lr has a half-life of about 3 minutes.
        </p>
      </Section>

      <Section topic={8} n={3} title="Actinoid contraction">
        <Box title="Definition">
          A steady decrease in atomic and ionic radii across the actinoid series. The 5f electrons screen poorly, so the increase in nuclear charge pulls the outer electrons inward.
        </Box>
        <Note>
          Actinoid contraction is greater than lanthanoid contraction, because 5f electrons shield the nucleus more poorly than 4f electrons.
        </Note>
      </Section>

      <Section topic={8} n={4} title="Oxidation states">
        <Box title="Features">
          Actinoids show many oxidation states, because the 5f, 6d and 7s energies are close. +3 is the dominant state of all actinoids. The oxidation states increase up to the middle of the series and then decrease. Higher states such as +4, +5, +6 and +7 are common, for example in UO₂²⁺ and PuO₂²⁺.
        </Box>
      </Section>

      <Section topic={8} n={5} title="Physical properties">
        <Box title="Features">
          Actinoids are silvery in appearance but show a variety of crystal structures, because their metallic radii are irregular. All are radioactive, most have high density (Th and Am are exceptions), and they are strongly paramagnetic. Their cations are coloured because of f–f transitions. They are electropositive, with low ionisation enthalpy, and they are strong reducing agents.
        </Box>
      </Section>

      <Section topic={8} n={6} title="Comparison with lanthanoids">
        <Table
          head={["Property", "Lanthanoids", "Actinoids"]}
          rows={[
            ["Oxidation states", "Mainly +3, with some +2 and +4", "Many, from +3 to +7"],
            ["Colour of ions", "Most are colourless", "Most are coloured"],
            ["Complex formation", "Do not form complexes easily", "Much greater tendency to form complexes"],
            ["Oxo-cations", "Not formed", "Formed, e.g. UO₂²⁺, PuO₂²⁺"],
            ["Basicity of compounds", "Less basic", "More basic"],
            ["Radioactivity", "Non-radioactive (except Pm)", "All radioactive"],
            ["Magnetic properties", "Easy to explain", "Complex, hard to explain"],
            ["Reactivity", "Early members are reactive, like Ca", "Highly reactive, especially when finely divided"],
            ["Structure", "Silvery with a regular trend", "Variety of structures from irregular metallic radii"],
          ]}
        />
        <Note>
          Both series have +3 as their most common oxidation state, and both show similar trends in magnetism and colour.
        </Note>
      </Section>
    </div>
  );
}