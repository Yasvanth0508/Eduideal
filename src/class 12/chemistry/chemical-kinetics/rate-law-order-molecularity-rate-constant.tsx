import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t02"; // confirm chapter number (c01 was used for Topic 1)

/* Reusable unit strings (LaTeX) */
const U = {
  rate: String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`,
  conc: String.raw`\mathrm{mol\,L^{-1}}`,
  s1: String.raw`\mathrm{s^{-1}}`,
  secondOrder: String.raw`\mathrm{L\,mol^{-1}\,s^{-1}}`,
};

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
        <span className="mr-2 tabular-nums text-[#C0222E]">2.{n}</span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-7 text-neutral-700">
        {children}
      </div>
    </section>
  );
}

/* Inline math: stays on the line, no KaTeX display margins */
function M({ tex }: { tex: string }) {
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula expression={tex} display={false} />
    </span>
  );
}

/* Block formula */
function Formula({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-4 text-center [&_.katex-display]:!my-0">
      <MathFormula expression={expression} display />
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-[#C0222E] pl-4 text-sm leading-6 text-neutral-700">
      {children}
    </div>
  );
}

function Card({
  title,
  children,
  tone = "plain",
}: {
  title?: string;
  children: React.ReactNode;
  tone?: "plain" | "muted";
}) {
  return (
    <div
      className={`rounded-lg border border-neutral-200 p-4 text-sm leading-6 ${
        tone === "muted" ? "bg-neutral-50" : "bg-white"
      }`}
    >
      {title && (
        <h3 className="mb-2 font-semibold text-neutral-900">{title}</h3>
      )}
      {children}
    </div>
  );
}

function Table({
  head,
  rows,
  minWidth = "min-w-[540px]",
}: {
  head: React.ReactNode[];
  rows: React.ReactNode[][];
  minWidth?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200">
      <table className={`w-full ${minWidth} text-left text-sm leading-6`}>
        <thead className="bg-neutral-50 text-neutral-900">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 align-top">
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`px-4 py-3 ${
                    c === 0 ? "font-medium text-neutral-900" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function RateLawOrderMolecularityRateConstantTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 2.1 Rate law */}
      <Section n={1} title="Rate law">
        <p>
          The <strong>rate law</strong> (rate expression) gives the rate of a
          reaction in terms of the molar concentrations of the reactants, each
          raised to some power. These powers may or may not equal the
          stoichiometric coefficients in the balanced equation.
        </p>
        <p>
          For a general reaction <strong>αA + βB → products</strong>:
        </p>
        <Formula expression="\text{Rate} = k\,[A]^{x}\,[B]^{y}" />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="k" /> is the proportionality constant, called the{" "}
            <strong>rate constant</strong>.
          </li>
          <li>
            <M tex="x" /> and <M tex="y" /> show how sensitive the rate is to{" "}
            <M tex="[A]" /> and <M tex="[B]" />.
          </li>
          <li>
            <M tex="x" /> and <M tex="y" /> <strong>may or may not equal</strong>{" "}
            the coefficients <M tex="\alpha" /> and <M tex="\beta" />.
          </li>
        </ul>
        <Note>
          The rate law cannot be deduced from the balanced equation alone. It
          must be determined experimentally.
        </Note>
      </Section>

      {/* 2.2 Rate constant */}
      <Section n={2} title="Rate constant (k)">
        <p>
          The rate constant <M tex="k" /> is the rate of the reaction when the
          molar concentration of each reactant is unity (
          <M tex={`1\\ ${U.conc}`} />
          ). It is therefore also called the <strong>specific reaction rate</strong>.
        </p>
        <Formula expression="\text{If } [A] = [B] = 1\ \mathrm{M}:\quad \text{Rate} = k(1)^{x}(1)^{y} = k" />
        <Card title="Characteristics of the rate constant">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Measure of speed:</strong> a larger <M tex="k" /> means a
              faster reaction.
            </li>
            <li>
              <strong>Independent of concentration:</strong> <M tex="k" /> does
              not change with reactant concentrations.
            </li>
            <li>
              <strong>Depends on temperature:</strong> <M tex="k" /> is fixed at
              a given temperature and increases as temperature rises.
            </li>
            <li>
              <strong>Units depend on order:</strong> the unit of <M tex="k" />{" "}
              is set by the overall order of the reaction.
            </li>
          </ul>
        </Card>
      </Section>

      {/* 2.3 Units of k */}
      <Section n={3} title="Units of the rate constant">
        <p>
          For a reaction of overall order <M tex="n" />, rate ={" "}
          <M tex="k[\text{conc}]^{n}" />, so:
        </p>
        <Formula
          expression={String.raw`\begin{aligned}
k &= \frac{\text{Rate}}{[\text{conc}]^{n}}
  = \frac{${U.rate}}{(${U.conc})^{n}} \\[6pt]
  &= (${U.conc})^{\,1-n}\,${U.s1}
\end{aligned}`}
        />
        <p>
          In molarity, the general unit is{" "}
          <M tex={String.raw`\mathrm{M^{\,1-n}\,s^{-1}}`} />.
        </p>

        <Table
          minWidth="min-w-[520px]"
          head={["Order (n)", "Working", "Unit of k", "Short form"]}
          rows={[
            [
              "0 (zero)",
              <M key="a" tex={String.raw`(${U.conc})^{1}\,${U.s1}`} />,
              <M key="b" tex={U.rate} />,
              <M key="c" tex={String.raw`\mathrm{M\,s^{-1}}`} />,
            ],
            [
              "1 (first)",
              <M key="a" tex={String.raw`(${U.conc})^{0}\,${U.s1}`} />,
              <M key="b" tex={U.s1} />,
              <M key="c" tex={U.s1} />,
            ],
            [
              "2 (second)",
              <M key="a" tex={String.raw`(${U.conc})^{-1}\,${U.s1}`} />,
              <M key="b" tex={U.secondOrder} />,
              <M key="c" tex={String.raw`\mathrm{M^{-1}\,s^{-1}}`} />,
            ],
          ]}
        />

        <Note>
          <strong>Board tip:</strong> to find the order from the unit of{" "}
          <M tex="k" />, read the unit. For example,{" "}
          <M tex={String.raw`k = 2.3\times10^{-5}\ ${U.secondOrder}`} /> means
          second order, and a unit of <M tex={U.s1} /> means first order.
        </Note>
      </Section>

      {/* 2.4 Order */}
      <Section n={4} title="Order of reaction">
        <p>
          The <strong>order of reaction</strong> is the sum of the powers of the
          concentration terms in the rate law.
        </p>
        <p>
          For <M tex="\text{Rate} = k[A]^{x}[B]^{y}" />:
        </p>
        <Formula expression="\text{Overall order } (n) = x + y" />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="x" /> is the order with respect to <M tex="A" />.
          </li>
          <li>
            <M tex="y" /> is the order with respect to <M tex="B" />.
          </li>
        </ul>
        <div className="grid gap-3 sm:grid-cols-2">
          <Card title="Possible values" tone="muted">
            <p className="text-neutral-600">
              Zero, a fraction (such as 1/2 or 3/2) or a whole number. It is
              found by experiment.
            </p>
          </Card>
          <Card title="Where it applies" tone="muted">
            <p className="text-neutral-600">
              Order applies to both <strong>elementary</strong> and{" "}
              <strong>complex</strong> reactions.
            </p>
          </Card>
        </div>
      </Section>

      {/* 2.5 Molecularity */}
      <Section n={5} title="Molecularity">
        <p>
          <strong>Molecularity</strong> is the number of reacting species
          (atoms, ions or molecules) that must collide simultaneously in an
          elementary step to bring about a reaction.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>It is a theoretical idea, taken from the mechanism.</li>
          <li>It is always a whole number (1, 2 or 3).</li>
          <li>It cannot be zero, negative or fractional.</li>
        </ul>

        <h3 className="pt-2 text-sm font-semibold text-neutral-900">
          Types of elementary reactions
        </h3>
        <div className="space-y-3">
          {[
            {
              name: "Unimolecular",
              tag: "1 species",
              text: "One reacting species is involved.",
              eq: String.raw`\mathrm{NH_4NO_2 \longrightarrow N_2 + 2H_2O}`,
            },
            {
              name: "Bimolecular",
              tag: "2 species",
              text: "Two species collide simultaneously.",
              eq: String.raw`\mathrm{2HI \longrightarrow H_2 + I_2}`,
            },
            {
              name: "Termolecular",
              tag: "3 species",
              text: "Three species collide simultaneously.",
              eq: String.raw`\mathrm{2NO + O_2 \longrightarrow 2NO_2}`,
            },
          ].map((t) => (
            <Card key={t.name}>
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-neutral-900">{t.name}</span>
                <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700">
                  {t.tag}
                </span>
              </div>
              <p className="mt-1 text-neutral-600">{t.text}</p>
              <div className="mt-2 overflow-x-auto text-neutral-900">
                <M tex={t.eq} />
              </div>
            </Card>
          ))}
        </div>

        <Note>
          <strong>Why is molecularity above 3 very rare?</strong> The chance of
          more than three molecules colliding at the same instant, with enough
          energy and the right orientation, is extremely small.
        </Note>
      </Section>

      {/* 2.6 Elementary vs complex, RDS */}
      <Section n={6} title="Elementary and complex reactions; rate-determining step">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Elementary reaction:</strong> takes place in a single step.
            Its order equals its molecularity.
          </li>
          <li>
            <strong>Complex reaction:</strong> takes place through two or more
            elementary steps (the mechanism).
          </li>
        </ul>

        <Card title="Rate-determining step" tone="muted">
          <p className="text-neutral-700">
            In a complex reaction, the <strong>slowest elementary step</strong>{" "}
            controls the overall rate. It is called the rate-determining step.
          </p>
        </Card>

        <Card title="Worked example: decomposition of H₂O₂ catalysed by I⁻">
          <div className="overflow-x-auto">
            <M tex={String.raw`\mathrm{2H_2O_2 \xrightarrow{\ I^-\ } 2H_2O + O_2}`} />
          </div>

          <dl className="mt-3 divide-y divide-neutral-200 border-t border-neutral-200">
            <div className="grid gap-1 py-3 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4">
              <dd className="overflow-x-auto">
                <strong>Step 1: </strong>
                <M tex={String.raw`\mathrm{H_2O_2 + I^- \longrightarrow H_2O + IO^-}`} />
              </dd>
              <dt className="text-xs font-semibold text-[#C0222E]">
                Slow (rate-determining)
              </dt>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4">
              <dd className="overflow-x-auto">
                <strong>Step 2: </strong>
                <M tex={String.raw`\mathrm{H_2O_2 + IO^- \longrightarrow H_2O + O_2 + I^-}`} />
              </dd>
              <dt className="text-xs font-semibold text-neutral-600">Fast</dt>
            </div>
          </dl>

          <ul className="mt-3 list-disc space-y-2 border-t border-neutral-200 pt-3 pl-5 text-neutral-700">
            <li>
              <strong>Intermediate:</strong> hypoiodite ion,{" "}
              <M tex="\mathrm{IO^-}" />. It forms in Step 1, is used up in Step
              2 and does not appear in the overall equation.
            </li>
            <li>
              <strong>Catalyst:</strong> <M tex="\mathrm{I^-}" /> is used in
              Step 1 and regenerated in Step 2.
            </li>
            <li>
              <strong>Rate law:</strong> the slow Step 1 decides it.
            </li>
          </ul>
          <div className="mt-3">
            <Formula expression="\text{Rate} = k\,[\mathrm{H_2O_2}]\,[\mathrm{I^-}]" />
          </div>
          <p className="mt-3 text-neutral-700">
            Order = <M tex="1 + 1 = 2" /> (second order). Each step is
            bimolecular.
          </p>
        </Card>
      </Section>

      {/* 2.7 Comparison tables */}
      <Section n={7} title="Comparison tables">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-neutral-900">
            Order of reaction and molecularity
          </h3>
          <Table
            head={["", "Order of reaction", "Molecularity"]}
            rows={[
              [
                "Meaning",
                "Sum of powers of concentration terms in the rate law.",
                "Number of species colliding simultaneously in an elementary step.",
              ],
              [
                "Found by",
                "Experiment. It cannot be read from the balanced equation.",
                "Theory, from the mechanism.",
              ],
              [
                "Values",
                "Zero, fractional or whole number.",
                "Whole number only (1, 2 or 3).",
              ],
              [
                "Applies to",
                "Elementary and complex reactions.",
                "Elementary reactions only.",
              ],
            ]}
          />
        </div>

        <div className="space-y-2 pt-4">
          <h3 className="text-sm font-semibold text-neutral-900">
            Rate of reaction and rate constant
          </h3>
          <Table
            head={["", "Rate of reaction", "Rate constant (k)"]}
            rows={[
              [
                "Meaning",
                "Change in concentration of a reactant or product per unit time.",
                "Proportionality constant in the rate law; equals the rate at unit concentrations.",
              ],
              [
                "Unit",
                <>
                  Always <M key="u" tex={U.rate} />.
                </>,
                <>
                  Depends on order: <M key="u" tex={String.raw`(${U.conc})^{1-n}\,${U.s1}`} />.
                </>,
              ],
              [
                "Concentration",
                "Depends on reactant concentrations and falls as the reaction proceeds.",
                "Does not depend on concentrations.",
              ],
              [
                "Temperature",
                "Changes with temperature and with time.",
                "Constant at a fixed temperature; changes with temperature.",
              ],
            ]}
          />
        </div>
      </Section>
    </div>
  );
}