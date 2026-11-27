import React from "react";
import { Section, M, Note, Box } from "./topic-ui";

export default function PhysicalPropertiesAndPeriodicTrendsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 2.1 */}
      <Section topic={2} n={1} title="Metallic character">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            All are metals with high tensile strength, ductility, malleability,
            high thermal and electrical conductivity, and metallic lustre. Most
            adopt typical metallic lattices (<strong>hcp</strong>,{" "}
            <strong>ccp</strong> or <strong>bcc</strong>).
          </li>
          <li>
            <strong>Exceptions:</strong> Zn, Cd, Hg and Mn. Mercury (Hg) is a
            liquid at room temperature.
          </li>
          <li>
            The <M tex="ns" /> electrons are easily donated because the
            ionisation enthalpy is low.
          </li>
          <li>
            More unpaired d-electrons give stronger metallic bonding and harder
            metals: <strong>Cr, Mo and W</strong> are the hardest, whereas{" "}
            <strong>Zn, Cd, Hg and Cn</strong> are soft because they have no
            unpaired d-electrons.
          </li>
          <li>
            Transition metals are much harder than alkali metals because{" "}
            <M tex="(n-1)d" /> electrons join the <M tex="ns" /> electrons in
            metallic bonding.
          </li>
        </ul>
      </Section>

      {/* 2.2 */}
      <Section topic={2} n={2} title="Melting and boiling points">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Melting and boiling points are high. Across a series, melting point
            rises to a maximum in the middle (<strong>Cr, Mo, W</strong>) and
            then falls.
          </li>
          <li>
            <strong>Reason for the trend:</strong> the number of unpaired
            electrons increases up to the middle, strengthening metallic bonding
            and raising atomisation energy; after the middle, the number of
            unpaired electrons decreases.
          </li>
          <li>
            <strong>Sudden dip at Mn, Tc and Re:</strong> Mn has a stable
            half-filled <M tex="d^5" /> configuration, so its electrons are held
            more tightly and metallic bonding is weak.
          </li>
        </ul>

        <Note>
          <strong>Tungsten (W)</strong> has the highest melting point in the
          d-block, which is why it is used for electric bulb filaments.
        </Note>
      </Section>

      {/* 2.3 */}
      <Section topic={2} n={3} title="Enthalpy of atomisation">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Enthalpy of atomisation is high because of the large number of
            unpaired electrons, giving strong interatomic attraction.
          </li>
          <li>
            It peaks in the middle of each series. <strong>Zn</strong> has the
            lowest in the 3d series (<M tex="126\ \mathrm{kJ\,mol^{-1}}" />)
            because its <M tex="d^{10}" /> electrons do not take part in
            bonding.
          </li>
          <li>
            <strong>4d and 5d metals</strong> have higher enthalpies of
            atomisation than 3d metals because their orbitals are more exposed
            and metal–metal bonding is more frequent.
          </li>
        </ul>
      </Section>

      {/* 2.4 */}
      <Section topic={2} n={4} title="Density">
        <p>
          Density increases from <strong>Ti to Cu</strong>. Across the series,
          atomic volume decreases (nuclear charge rises and radius falls) while
          atomic mass increases.
        </p>
      </Section>

      {/* 2.5 */}
      <Section topic={2} n={5} title="Atomic and ionic radii">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Across a transition series">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>Sc → Mn:</strong> radius decreases as{" "}
                <M tex="Z_{\mathrm{eff}}" /> increases and <M tex="(n-1)d" />{" "}
                electrons screen poorly.
              </li>
              <li>
                <strong>Fe – Co – Ni:</strong> stays almost constant because
                d–d repulsion (screening effect) balances{" "}
                <M tex="Z_{\mathrm{eff}}" />.
              </li>
              <li>
                <strong>Cu → Zn:</strong> increases slightly because{" "}
                <M tex="d^{10}" /> gives maximum screening.
              </li>
            </ul>
          </Box>
          <Box title="Down a group & ionic radii">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                Increases from <strong>3d to 4d</strong>, then{" "}
                <strong>4d ≈ 5d</strong> (e.g. <M tex="\mathrm{Zr \approx Hf}" />
                ) due to <strong>lanthanoid contraction</strong> (poor 4f
                shielding).
              </li>
              <li>
                Ionic radius decreases as charge increases (
                <M tex="\mathrm{Fe^{2+} > Fe^{3+}}" /> as{" "}
                <M tex="Z_{\mathrm{eff}}" /> is higher), and ions are smaller
                than neutral atoms.
              </li>
            </ul>
          </Box>
        </div>
      </Section>

      {/* 2.6 */}
      <Section topic={2} n={6} title="Ionisation enthalpy">
        <p>
          Ionisation enthalpy rises slowly across the series and is irregular
          because of <strong>exchange energy</strong> (lost on gaining
          stability) and the energy needed to reorganise electrons between{" "}
          <M tex="ns" /> and <M tex="(n-1)d" />.
        </p>

        <Box title="Important cases to know" tone="muted">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>
                <M tex="\mathrm{IE_3}" /> of Mn
              </strong>{" "}
              is exceptionally high because removing an electron from stable{" "}
              <M tex="\mathrm{Mn^{2+}}\ (d^5)" /> breaks the half-filled shell.
            </li>
            <li>
              <strong>Cu and Zn</strong> have high ionisation enthalpies because
              they are already stable (<M tex="d^{10}" />).
            </li>
            <li>
              The ionisation enthalpy of <strong>5d metals</strong> is much
              higher than 3d and 4d metals (poor 4f shielding gives high{" "}
              <M tex="Z_{\mathrm{eff}}" />
              ). Hence 4d and 5d metals generally do not form stable simple
              cations.
            </li>
          </ul>
        </Box>
      </Section>
    </div>
  );
}
