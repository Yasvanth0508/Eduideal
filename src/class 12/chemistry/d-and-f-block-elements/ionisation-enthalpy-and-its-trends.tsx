import React from "react";
import { Section, M } from "./topic-ui";

export default function IonisationEnthalpyAndItsTrendsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={4} n={1} title="Definition">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            ★ <strong>Ionisation enthalpy (I.E):</strong> the amount of energy
            required by one mole of gaseous atoms to remove a valence electron
            from it.
          </li>
          <li>
            <M tex="\text{Atomic radius} \propto \frac{1}{\text{I.E.}}" />{" "}
            However, the I.E. trend is very irregular.
          </li>
        </ul>
      </Section>

      <Section topic={4} n={2} title="Reason for the irregular trend">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Exchange and reorganisation energies are irregular.</li>
          <li>
            As soon as the atom gains stability, it loses some energy; this
            energy is called <strong>exchange energy</strong>.
          </li>
          <li>
            Energy required by electrons to reorganise themselves between{" "}
            <M tex="ns" /> and <M tex="(n-1)d" /> orbitals is called{" "}
            <strong>reorganisation energy</strong>.
          </li>
          <li>
            Every atom therefore has a different type of reorganisation and
            exchange energy. Since atomic radius does not have a direct impact
            on I.E., an irregular trend in I.E. is observed.
          </li>
        </ul>
      </Section>

      <Section topic={4} n={3} title="Trends">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            <strong>
              <M tex="\mathrm{Sc} \to \mathrm{Ti} \to \mathrm{V}" />:
            </strong>{" "}
            no significant change in I.E. I.E. partially decreases up to{" "}
            <M tex="\mathrm{V}" />, along with a decrease in atomic radius.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{Cr}" />:
            </strong>{" "}
            significant decrease in I.E., along with a decrease in atomic
            radius.
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <M tex="{}_{24}\mathrm{Cr}: 4s^1" /> with <M tex="3d^5" /> is
                stable. Losing <M tex="1e^-" /> from <M tex="4s" /> gives{" "}
                <M tex="4s^0\,3d^5" />, which is also stable.
              </li>
            </ul>
          </li>
          <li>
            <strong>
              <M tex="\mathrm{Mn} \to \mathrm{Fe}" />:
            </strong>{" "}
            I.E. rises, because of decrease in atomic radius.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{Fe} \to \mathrm{Co} \to \mathrm{Ni}" />:
            </strong>{" "}
            I.E. partially decreases, because atomic radius increases
            partially.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{Cu}" /> and <M tex="\mathrm{Zn}" />:
            </strong>{" "}
            I.E. rises with a rise in atomic radius. <M tex="\mathrm{Cu}" />{" "}
            and <M tex="\mathrm{Zn}" /> already have stable electronic
            configurations.
          </li>
        </ol>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The I.E. of the <M tex="5d" /> series is much higher than the{" "}
            <M tex="3d" /> and <M tex="4d" /> series.
          </li>
          <li>
            <strong>Reason (5d series):</strong>{" "}
            <M tex="6s^{1\text{--}2}\,5d^{1\text{--}10} \to 4f^{14}" /> is the
            configuration pattern. The electrons present in the inner{" "}
            <M tex="4f" />-orbital give a low screening effect, but{" "}
            <M tex="Z_{\text{eff}}" /> is higher and atomic radius is lower, so
            I.E. increases.
          </li>
        </ul>
      </Section>
    </div>
  );
}
