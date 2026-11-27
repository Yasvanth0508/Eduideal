import React from "react";
import { Section, M, Formula, Note, Box } from "./topic-ui";

export default function OxidationStatesAndDisproportionationTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 3.1 */}
      <Section topic={3} n={1} title="Why variable oxidation states?">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The energy gap between <M tex="ns" /> and <M tex="(n-1)d" /> is
            very small, so both sets of electrons can participate in bonding.
          </li>
          <li>
            Transition metal oxidation states differ by <strong>unity</strong>{" "}
            (e.g. <M tex="\mathrm{Fe^{2+}}" />, <M tex="\mathrm{Fe^{3+}}" />;{" "}
            <M tex="\mathrm{Cu^+}" />, <M tex="\mathrm{Cu^{2+}}" />
            ). In non-transition (p-block) elements they differ by{" "}
            <strong>two</strong> (e.g. <M tex="\mathrm{Sn^{2+}/Sn^{4+}}" />,{" "}
            <M tex="\mathrm{Pb^{2+}/Pb^{4+}}" />) because of the inert pair
            effect and octet expansion.
          </li>
        </ul>
      </Section>

      {/* 3.2 */}
      <Section topic={3} n={2} title="Trend across the 3d series">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Sc</strong> shows <M tex="+3" /> only. Ti, V, Cr and Mn show
            progressively more states up to <strong>Mn (+2 to +7)</strong>, the
            maximum in the 3d series, because Mn has the maximum number of
            unpaired electrons.
          </li>
          <li>
            After Mn, the number of oxidation states falls: Fe (
            <M tex="+2, +3" />
            ), Co (<M tex="+2, +3" />), Ni (<M tex="+2" />), Cu (
            <M tex="+1, +2" />), Zn (<M tex="+2" /> only).
          </li>
          <li>
            Up to Mn, the maximum oxidation state equals the sum of{" "}
            <M tex="(4s + 3d)" /> electrons. In the 4d/5d series,{" "}
            <strong>Os and Ru</strong> reach <M tex="+8" />.
          </li>
          <li>
            <M tex="+2" /> is the common oxidation state (loss of{" "}
            <M tex="4s^2" />
            ), with the exception of <M tex="\mathrm{Sc^{3+}}" />, which attains
            the stable Ar configuration.
          </li>
          <li>
            Higher oxidation states are generally more stable down the group (4d
            and 5d) than in 3d.
          </li>
        </ul>
      </Section>

      {/* 3.3 */}
      <Section topic={3} n={3} title="Ionic vs covalent character (Fajan's rule)">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Low oxidation state → Ionic" tone="muted">
            <p className="text-neutral-700">
              Lower oxidation states form predominantly ionic compounds, such as{" "}
              <M tex="\mathrm{MnCl_2}" />.
            </p>
          </Box>
          <Box title="High oxidation state → Covalent" tone="muted">
            <p className="text-neutral-700">
              Higher oxidation states form predominantly covalent compounds, such
              as <M tex="\mathrm{KMnO_4}" /> and{" "}
              <M tex="\mathrm{K_2Cr_2O_7}" />.
            </p>
          </Box>
        </div>

        <Note>
          At <M tex="+3" /> and above, the <M tex="(n-1)d" /> electrons begin to
          participate in bonding and are held more tightly, so electron sharing
          (covalency) occurs.
        </Note>
      </Section>

      {/* 3.4 */}
      <Section topic={3} n={4} title="Oxygen vs fluorine for higher oxidation states">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Mn reaches <strong>+7</strong> with oxygen (
            <M tex="\mathrm{MnO_4^-}" />, <M tex="\mathrm{Mn_2O_7}" />) but only{" "}
            <strong>+4</strong> with fluorine (<M tex="\mathrm{MnF_4}" />), even
            though F is more electronegative.
          </li>
          <li>
            <strong>Reason:</strong> oxygen can form multiple bonds (
            <M tex="p\pi\text{–}d\pi" />) with the metal and stabilises high
            oxidation states, whereas fluorine forms only single bonds.
          </li>
          <li>
            Other examples of high oxidation states with fluorine:{" "}
            <M tex="\mathrm{VF_5}" />, <M tex="\mathrm{CrF_6}" />,{" "}
            <M tex="\mathrm{CoF_3}" />. Fluorine gives high lattice energy in
            ionic compounds and high bond enthalpy in covalent compounds.
          </li>
          <li>
            In low oxidation states, fluorides are generally not stable, except{" "}
            <M tex="\mathrm{CuF_2}" />. <M tex="\mathrm{CuI_2}" /> does not
            exist:
          </li>
        </ul>

        <Formula expression="\mathrm{2\,Cu^{2+} + 4\,I^- \longrightarrow Cu_2I_2 + I_2}" />
      </Section>

      {/* 3.5 */}
      <Section topic={3} n={5} title="Disproportionation and the instability of Cu⁺">
        <p>
          <strong>Disproportionation</strong> is a reaction in which the same
          species is simultaneously oxidised and reduced.
        </p>

        <Formula expression="\mathrm{2\,Cu^+(aq) \longrightarrow Cu^{2+}(aq) + Cu(s)}" />

        <Note>
          <M tex="\mathrm{Cu^{2+}}" /> is more stable than{" "}
          <M tex="\mathrm{Cu^+}" /> in aqueous solution because its much more
          negative hydration enthalpy (<M tex="\Delta_{\mathrm{hyd}}H" />) more
          than compensates for the second ionisation enthalpy of Cu.
        </Note>

        <Box title="Other disproportionation examples" tone="muted">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <M tex="\mathrm{Mn^{3+}}" /> also disproportionates easily as it
              changes to the more stable <M tex="d^5" />{" "}
              <M tex="\mathrm{Mn^{2+}}" />.
            </li>
            <li>
              Manganate in acidic/neutral medium:{" "}
              <M tex="\mathrm{3\,MnO_4^{2-} + 4\,H^+ \longrightarrow 2\,MnO_4^- + MnO_2 + 2\,H_2O}" />
            </li>
            <li>
              <M tex="\mathrm{Fe(VI)}" /> (<M tex="\mathrm{FeO_4^{2-}}" />)
              exists but decomposes into <M tex="\mathrm{Fe_2O_3}" /> and{" "}
              <M tex="\mathrm{O_2}" />.
            </li>
          </ul>
        </Box>
      </Section>
    </div>
  );
}
