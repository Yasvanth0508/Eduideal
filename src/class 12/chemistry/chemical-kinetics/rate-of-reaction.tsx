import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t01";

function Section({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  const id = `${TOPIC_ID}-s0${n}`;
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-neutral-200 py-8 first:border-t-0 first:pt-0"
    >
      <h2 className="text-lg font-semibold text-neutral-900">
        <span className="mr-2 tabular-nums text-[#C0222E]">1.{n}</span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-7 text-neutral-700">
        {children}
      </div>
    </section>
  );
}

function Formula({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-center">
      <MathFormula expression={expression} display />
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-l-2 border-[#C0222E] pl-4 text-sm leading-6 text-neutral-700">
      {children}
    </p>
  );
}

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
      <Section n={1} title="What is chemical kinetics?">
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

      <Section n={2} title="Rate of a reaction">
        <p>
          The rate of a reaction is the change in concentration of any one
          reactant or product per unit time. For R → P:
        </p>
        <Formula expression="\text{Rate} = -\frac{\Delta[R]}{\Delta t} = +\frac{\Delta[P]}{\Delta t}" />
      </Section>

      <Section n={3} title="Sign convention and units">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Reactants decrease, so Δ[R] is negative. The minus sign makes the
            rate positive.
          </li>
          <li>Products increase, so Δ[P] is positive and no sign change is needed.</li>
          <li>
            <strong>The rate of a reaction is always positive.</strong>
          </li>
        </ul>
        <p>
          <strong>Units:</strong> mol L⁻¹ s⁻¹ (M s⁻¹). For gases, pressure units
          may be used, such as atm s⁻¹.
        </p>
      </Section>

      <Section n={4} title="Average rate and instantaneous rate">
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-neutral-50 text-neutral-900">
              <tr>
                <th className="w-1/4 px-4 py-2.5 font-medium" />
                <th className="px-4 py-2.5 font-medium">Average rate</th>
                <th className="px-4 py-2.5 font-medium">Instantaneous rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 align-top">
              <tr>
                <td className="px-4 py-3 font-medium text-neutral-900">Meaning</td>
                <td className="px-4 py-3">Change over a finite time interval</td>
                <td className="px-4 py-3">Rate at one particular instant</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-neutral-900">Formula</td>
                <td className="px-4 py-3">
                  <MathFormula expression="-\frac{C_2 - C_1}{t_2 - t_1}" />
                </td>
                <td className="px-4 py-3">
                  <MathFormula expression="-\frac{d[R]}{dt}\ \ (\Delta t \to 0)" />
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-neutral-900">On the graph</td>
                <td className="px-4 py-3">Slope of the chord joining two points</td>
                <td className="px-4 py-3">Slope of the tangent at a point</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Note>
          The rate is not constant. As reactants are used up, their concentration
          falls, so the rate falls and the curve flattens with time.
        </Note>
      </Section>

      <Section n={5} title="Rate and stoichiometry">
        <p>For a balanced equation αA + βB → γC + δD:</p>
        <Formula expression="\text{Rate} = -\frac{1}{\alpha}\frac{d[A]}{dt} = -\frac{1}{\beta}\frac{d[B]}{dt} = +\frac{1}{\gamma}\frac{d[C]}{dt} = +\frac{1}{\delta}\frac{d[D]}{dt}" />
        <ul className="list-disc space-y-1 pl-5">
          <li>The equation must be balanced.</li>
          <li>
            The rate of disappearance or appearance of one species is just{" "}
            <span className="font-mono text-sm">d[X]/dt</span>, with no coefficient.
          </li>
          <li>
            The rate of reaction divides by the coefficient, giving one value for
            the whole reaction.
          </li>
        </ul>
        <div className="rounded-lg border border-neutral-200 p-4 text-sm">
          <p className="font-medium text-neutral-900">Example: N₂ + 3H₂ → 2NH₃</p>
          <div className="mt-2">
            <MathFormula expression="\text{Rate} = -\frac{d[N_2]}{dt} = -\frac{1}{3}\frac{d[H_2]}{dt} = +\frac{1}{2}\frac{d[NH_3]}{dt}" />
          </div>
          <p className="mt-2 text-neutral-600">
            H₂ disappears 3 times as fast as N₂, and NH₃ forms 2 times as fast as
            N₂ disappears.
          </p>
        </div>
      </Section>

      <Section n={6} title="Factors affecting the rate">
        <dl className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
          {factors.map((f) => (
            <div
              key={f.name}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4"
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