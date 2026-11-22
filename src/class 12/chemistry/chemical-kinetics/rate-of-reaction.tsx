import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example, U } from "./topic-ui";

const factors = [
  {
    name: "Nature of reactants",
    text: "Ionic reactions are generally fast. Covalent reactions need bonds to break, so they are slower.",
  },
  {
    name: "Concentration",
    text: "Higher concentration means more collisions per unit time, so a faster reaction.",
  },
  {
    name: "Temperature",
    text: "Rate increases with temperature, roughly 2 to 3 times for every 10 °C rise in many reactions.",
  },
  {
    name: "Catalyst",
    text: "Provides a path with lower activation energy and is not consumed overall.",
  },
  {
    name: "Surface area",
    text: "For solid reactants, a finer powder exposes more surface and reacts faster.",
  },
  {
    name: "Light",
    text: "For photochemical reactions such as H₂ + Cl₂ → 2HCl, rate increases with light intensity.",
  },
];

export default function RateOfReactionTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 1.1 */}
      <Section topic={1} n={1} title="What is chemical kinetics?">
        <p>
          Chemical kinetics is the study of the <strong>rate</strong> of chemical
          reactions, the <strong>factors</strong> that affect it, and the{" "}
          <strong>mechanism</strong> by which a reaction proceeds.
        </p>
        <Note>
          Thermodynamics tells us whether a reaction can occur. Kinetics tells us
          how fast it occurs.
        </Note>
      </Section>

      {/* 1.2 */}
      <Section topic={1} n={2} title="Rate of a reaction">
        <p>
          The rate of a reaction is the change in concentration of any one
          reactant or product per unit time. For R → P:
        </p>
        <Formula expression="\text{Rate} = -\frac{\Delta[R]}{\Delta t} = +\frac{\Delta[P]}{\Delta t}" />
      </Section>

      {/* 1.3 */}
      <Section topic={1} n={3} title="Sign convention and units">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Reactants decrease, so <M tex="\Delta[R]" /> is negative. The minus
            sign makes the rate positive.
          </li>
          <li>
            Products increase, so <M tex="\Delta[P]" /> is positive and no sign
            change is needed.
          </li>
          <li>
            <strong>The rate of a reaction is always positive.</strong>
          </li>
        </ul>
        <p>
          <strong>Units:</strong> <M tex={U.rate} /> (or M s⁻¹). For gases,
          pressure units may be used, such as atm s⁻¹.
        </p>
      </Section>

      {/* 1.4 */}
      <Section topic={1} n={4} title="Average rate and instantaneous rate">
        <Table
          minWidth="min-w-[480px]"
          head={["", "Average rate", "Instantaneous rate"]}
          rows={[
            [
              "Meaning",
              "Change over a finite time interval.",
              "Rate at one particular instant.",
            ],
            [
              "Formula",
              <M key="a" tex="-\dfrac{C_2 - C_1}{t_2 - t_1}" />,
              <M key="b" tex="-\dfrac{d[R]}{dt}\ \ (\Delta t \to 0)" />,
            ],
            [
              "On the graph",
              "Slope of the chord joining two points.",
              "Slope of the tangent at a point.",
            ],
          ]}
        />
        <Note>
          The rate is not constant. As reactants are used up, their concentration
          falls, so the rate falls and the curve flattens with time.
        </Note>
      </Section>

      {/* 1.5 */}
      <Section topic={1} n={5} title="Rate and stoichiometry">
        <p>
          For a balanced equation <M tex="\alpha A + \beta B \to \gamma C + \delta D" />:
        </p>
        <Formula expression="\text{Rate} = -\frac{1}{\alpha}\frac{d[A]}{dt} = -\frac{1}{\beta}\frac{d[B]}{dt} = +\frac{1}{\gamma}\frac{d[C]}{dt} = +\frac{1}{\delta}\frac{d[D]}{dt}" />
        <ul className="list-disc space-y-1 pl-5">
          <li>The equation must be balanced.</li>
          <li>
            The rate of disappearance or appearance of one species is just{" "}
            <M tex="d[X]/dt" />, with no coefficient.
          </li>
          <li>
            The rate of reaction divides by the coefficient, giving one value for
            the whole reaction.
          </li>
        </ul>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example: N₂ + 3H₂ → 2NH₃"
            problem="Write the rate in terms of each species."
            solution={String.raw`\begin{aligned}
\text{Rate} &= -\frac{d[\mathrm{N_2}]}{dt} = -\frac{1}{3}\frac{d[\mathrm{H_2}]}{dt} = +\frac{1}{2}\frac{d[\mathrm{NH_3}]}{dt}
\end{aligned}`}
            note="H₂ disappears 3 times as fast as N₂, and NH₃ forms 2 times as fast as N₂ disappears."
          />
          <Example
            title="Example: A + 2B → 3C + 2D"
            problem={
              <>
                B disappears at <M tex={String.raw`1\times10^{-2}\ ${U.rate}`} />.
                Find the rate of reaction and the rate of change of{" "}
                <M tex="[A]" /> and <M tex="[C]" />.
              </>
            }
            solution={String.raw`\begin{aligned}
\text{Rate} &= -\frac{1}{2}\frac{d[B]}{dt} = 0.5\times10^{-2}\ ${U.rate} \\[4pt]
-\frac{d[A]}{dt} &= \text{Rate} = 0.5\times10^{-2}\ ${U.rate} \\[4pt]
+\frac{d[C]}{dt} &= 3\times\text{Rate} = 1.5\times10^{-2}\ ${U.rate}
\end{aligned}`}
          />
        </div>

        <Note>
          For a <strong>zero-order</strong> reaction such as{" "}
          <M tex="\mathrm{2NH_3 \to N_2 + 3H_2}" />, the rate of reaction equals{" "}
          <M tex="k" />. Then <M tex="N_2" /> forms at <M tex="k" />,{" "}
          <M tex="H_2" /> forms at <M tex="3k" />, and <M tex="NH_3" />{" "}
          disappears at <M tex="2k" />.
        </Note>
      </Section>

      {/* 1.6 */}
      <Section topic={1} n={6} title="Factors affecting the rate">
        <dl className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
          {factors.map((f) => (
            <div
              key={f.name}
              className="grid gap-1 px-4 py-2.5 sm:grid-cols-[10rem_1fr] sm:gap-4"
            >
              <dt className="text-sm font-medium text-neutral-900">{f.name}</dt>
              <dd className="text-sm leading-6 text-neutral-700">{f.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}