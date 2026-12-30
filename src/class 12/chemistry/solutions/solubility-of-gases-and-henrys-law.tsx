import React from "react";
import { Section, M, Formula, Note, Box, View3DButton } from "./topic-ui";

export default function SolubilityOfGasesAndHenrysLawTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 7.1 */}
      <Section topic={7} n={1} title="Solubility of gas in a liquid">
        <p>
          The solubility of any gas in a particular liquid is the{" "}
          <strong>volume of gas</strong> that can be dissolved in{" "}
          <strong>unit volume of liquid</strong> to form a saturated solution at
          a particular temperature and pressure of <strong>1 atm</strong>.
        </p>
      </Section>

      {/* 7.2 */}
      <Section topic={7} n={2} title="Factors affecting solubility of gases">
        <ol className="list-decimal space-y-1 pl-5">
          <li>Nature of gas and solvent</li>
          <li>Effect of temperature</li>
          <li>Effect of pressure</li>
        </ol>
      </Section>

      {/* 7.3 */}
      <Section topic={7} n={3} title="Nature of gas and solvent">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The greater solubility of gases in a solvent is due to their{" "}
            <strong>chemical similarity</strong> with the solvent.
          </li>
          <li>
            Gases like <M tex="\mathrm{N_2,\ H_2,\ O_2}" /> etc. dissolve in
            water only to a small extent, whereas{" "}
            <M tex="\mathrm{CO_2,\ HCl,\ NH_3}" /> are{" "}
            <strong>highly soluble</strong>.
          </li>
        </ul>
      </Section>

      {/* 7.4 */}
      <Section topic={7} n={4} title="Effect of temperature">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The solubility of gases <strong>decreases</strong> with increase in
            temperature (<strong>Temperature ↑ : Solubility ↓</strong>).
          </li>
          <li>
            On heating, kinetic energy causes more motion in gas molecules,
            which break intermolecular bonds and escape from the solution.
          </li>
        </ul>
      </Section>

      {/* 7.5 */}
      <Section topic={7} n={5} title="Effect of pressure (Henry's law)">
        <p>
          The solubility of gases <strong>increases</strong> with increase in
          pressure.
        </p>
      </Section>

      {/* 7.6 */}
      <Section topic={7} n={6} title="Henry's law">
        <p>
          <strong>Henry&apos;s law</strong> states that the solubility of a gas
          in a liquid increases with the increase in pressure of that gas over
          the liquid, at constant temperature.
        </p>

        <Formula
          expression="p \propto x \implies p = K_H\,x"
          formulaSlug="henrys-law"
          studioLabel="Formula Studio: Henry's Law"
        />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="K_H" /> is <strong>Henry&apos;s constant</strong>.
          </li>
          <li>
            Different gases have different values of <M tex="K_H" /> at the same
            temperature and in the same solvent.
          </li>
          <li>
            <M tex="K_H" /> is a function of the <strong>nature of gases</strong>.
          </li>
          <li>
            Greater value of <M tex="K_H" />, <strong>lower the solubility</strong>:{" "}
            <M tex="\dfrac{p}{K_H} = x \downarrow" /> → solubility ↓,{" "}
            <M tex="x \downarrow" />.
          </li>
          <li>
            Value of <M tex="K_H" /> increases with increase of temperature,
            implying that solubility decreases with increase in temperature:
            <br />
            <M tex="K_H \uparrow" /> as temperature ↑, so <M tex="x \downarrow" />{" "}
            (solubility ↓) ∵ temperature ↑ : solubility ↓.
          </li>
        </ul>

        <Note>
          That&apos;s why <strong>aquatic life prefers cold water</strong> (more
          dissolved oxygen at lower temperature).
        </Note>
      </Section>

      {/* 7.7 */}
      <Section topic={7} n={7} title="Applications of Henry's law">
        <div className="space-y-3">
          <Box title="1. Production of carbonated beverages" tone="muted">
            <p className="text-neutral-700">
              To increase the solubility of <M tex="\mathrm{CO_2}" />, the
              bottles are sealed under <strong>high pressure</strong>. When
              opened, <M tex="\mathrm{CO_2}" /> bubbles come out because the
              partial pressure of <M tex="\mathrm{CO_2}" /> decreases.
            </p>
            <View3DButton
              modelSlug="carbonated-beverage"
              label="View 3D: Carbonated Beverage"
            />
          </Box>

          <Box title="2. Scuba divers" tone="muted">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                Scuba divers depend on compressed air for their{" "}
                <M tex="\mathrm{O_2}" /> supply. At depth, pressure ↑, so
                solubility ↑.
              </li>
              <li>
                As they come to the upper side of the sea,{" "}
                <M tex="\mathrm{O_2}" /> dissolved in blood is used up in
                metabolic processes, but <M tex="\mathrm{N_2}" /> forms bubbles
                as divers return to atmospheric pressure. This causes{" "}
                <strong>bends</strong> or{" "}
                <strong>decompression sickness</strong>.
              </li>
              <li>
                To avoid this, cylinders are filled with air{" "}
                <strong>diluted with helium</strong>.
              </li>
            </ul>
            <View3DButton
              modelSlug="scuba-divers"
              label="View 3D: Scuba Divers & Bends"
            />
          </Box>

          <Box title="3. Mountain climbers (Anoxia)" tone="muted">
            <p className="text-neutral-700">
              At high altitude, the partial pressure of{" "}
              <M tex="\mathrm{O_2}" /> is less than at ground level. This causes
              low <M tex="\mathrm{O_2}" /> concentration in blood and tissues,
              resulting in <strong>anoxia</strong>, in which climbers feel weak
              and unable to think properly.
            </p>
            <View3DButton
              modelSlug="mountain-climbing-anoxia"
              label="View 3D: Mountain Climbing (Anoxia)"
            />
          </Box>
        </div>
      </Section>
    </div>
  );
}
