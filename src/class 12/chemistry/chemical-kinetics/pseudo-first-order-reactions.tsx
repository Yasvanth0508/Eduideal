import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t06";

/* Reusable unit strings (LaTeX) */
const U = {
  s1: String.raw`\mathrm{s^{-1}}`,
  rate: String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`,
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
      className="scroll-mt-24 border-t border-neutral-200 py-6 first:border-t-0 first:pt-0"
    >
      <h2 className="text-lg font-semibold text-neutral-900">
        <span className="mr-2 tabular-nums text-[#C0222E]">6.{n}</span>
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-7 text-neutral-700">
        {children}
      </div>
    </section>
  );
}

/* Inline math */
function M({ tex }: { tex: string }) {
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula expression={tex} display={false} />
    </span>
  );
}

/* Block formula (standalone results only) */
function Formula({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-center [&_.katex-display]:!my-0">
      <MathFormula expression={expression} display />
    </div>
  );
}

/* Compact, left-aligned solution block */
function Solution({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto rounded-md bg-neutral-50 px-3 py-2 [&_.katex-display]:!my-0 [&_.katex-display>.katex]:!text-left">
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
              <th key={i} className="px-4 py-2 font-medium">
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
                  className={`px-4 py-2 ${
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

/* Plain content card */
function Box({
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
      {title && <h3 className="mb-1.5 font-semibold text-neutral-900">{title}</h3>}
      {children}
    </div>
  );
}

/* One worked example: title, problem, optional extra content, one solution block */
function Example({
  title,
  problem,
  solution,
  extra,
  note,
  wide = false,
}: {
  title: string;
  problem: React.ReactNode;
  solution: string;
  extra?: React.ReactNode;
  note?: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={`flex flex-col rounded-lg border border-neutral-200 bg-white p-4 text-sm leading-6 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <h3 className="font-semibold text-neutral-900">{title}</h3>
      <div className="mt-1 text-neutral-700">{problem}</div>
      {extra && <div className="mt-2">{extra}</div>}
      <div className="mt-3">
        <Solution expression={solution} />
      </div>
      {note && <p className="mt-2 text-neutral-600">{note}</p>}
    </div>
  );
}

export default function PseudoFirstOrderReactionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 6.1 Definition */}
      <Section n={1} title="What is a pseudo first-order reaction?">
        <p>
          A <strong>pseudo first-order reaction</strong> is a reaction that is
          not truly first order (its molecularity is more than 1) but{" "}
          <strong>follows a first-order rate law</strong>. This happens when one
          reactant is present in such large excess that its concentration stays
          practically constant during the reaction.
        </p>

        <Formula expression="\text{Rate} = k'[A][B] \quad\xrightarrow{\ [B]\ \text{constant}\ }\quad \text{Rate} = k[A], \qquad k = k'[B]" />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Why does the order drop?" tone="muted">
            <p className="text-neutral-700">
              The order counts only the concentrations that <em>change</em>{" "}
              enough to affect the rate. The reactant in large excess barely
              changes, so it is absorbed into the constant{" "}
              <M tex="k" />.
            </p>
          </Box>
          <Box title="Where does the excess come from?" tone="muted">
            <p className="text-neutral-700">
              Usually the <strong>solvent</strong>. Water in a dilute aqueous
              solution is about 55.5 mol L⁻¹, whereas the reactant is often
              below 1 mol L⁻¹.
            </p>
          </Box>
        </div>
      </Section>

      {/* 6.2 Ester hydrolysis */}
      <Section n={2} title="Example 1: hydrolysis of an ester">
        <Formula expression="\mathrm{CH_3COOC_2H_5 + H_2O \xrightarrow{H^+} CH_3COOH + C_2H_5OH}" />
        <p>
          Water is the solvent and is in large excess, so{" "}
          <M tex="[\mathrm{H_2O}]" /> is practically constant.
        </p>
        <Solution
          expression={String.raw`\begin{aligned}
\text{Rate} &= k'\,[\mathrm{CH_3COOC_2H_5}]\,[\mathrm{H_2O}] \\[4pt]
k &= k'\,[\mathrm{H_2O}] \\[4pt]
\text{Rate} &= k\,[\mathrm{CH_3COOC_2H_5}]
\end{aligned}`}
        />
        <p>
          <strong>Molecularity = 2</strong> (ester and water collide) but{" "}
          <strong>order = 1</strong>.
        </p>
      </Section>

      {/* 6.3 Cane sugar */}
      <Section n={3} title="Example 2: inversion of cane sugar">
        <Formula expression="\mathrm{C_{12}H_{22}O_{11} + H_2O \xrightarrow{H^+} C_6H_{12}O_6\ (glucose) + C_6H_{12}O_6\ (fructose)}" />
        <Solution
          expression={String.raw`\begin{aligned}
\text{Rate} &= k'\,[\mathrm{C_{12}H_{22}O_{11}}]\,[\mathrm{H_2O}] \\[4pt]
\text{Rate} &= k\,[\mathrm{C_{12}H_{22}O_{11}}], \qquad k = k'[\mathrm{H_2O}]
\end{aligned}`}
        />
        <p>
          Same logic: <strong>molecularity = 2</strong>,{" "}
          <strong>order = 1</strong>. Because the products rotate polarised
          light differently from cane sugar (the rotation changes from positive
          to negative), the reaction is called <em>inversion</em>.
        </p>
      </Section>

      {/* 6.4 Acetic anhydride */}
      <Section n={4} title="Example 3: acetic anhydride and excess ethanol">
        <Formula expression="\mathrm{(CH_3CO)_2O + 2C_2H_5OH \longrightarrow 2CH_3COOC_2H_5 + H_2O}" />
        <p>
          Ethanol is taken in large excess, so{" "}
          <M tex="[\mathrm{C_2H_5OH}]" /> is practically constant.
        </p>
        <Solution
          expression={String.raw`\begin{aligned}
\text{Rate} &= k'\,[(\mathrm{CH_3CO})_2\mathrm{O}]\,[\mathrm{C_2H_5OH}]^{2} \\[4pt]
k &= k'\,[\mathrm{C_2H_5OH}]^{2} \\[4pt]
\text{Rate} &= k\,[(\mathrm{CH_3CO})_2\mathrm{O}]
\end{aligned}`}
        />
        <p>
          Here <strong>molecularity = 3</strong> (one anhydride and two ethanol)
          but <strong>order = 1</strong>.
        </p>
        <Note>
          This example is written the way the class notes present it, with the
          rate law taken from the overall equation. For board answers, state the
          molecularity as given in your textbook or notes.
        </Note>
      </Section>

      {/* 6.5 Key idea + comparison */}
      <Section n={5} title="Key idea and comparison">
        <p>
          The <strong>order</strong> depends on which concentrations actually
          change during the reaction, so it is found by experiment. The{" "}
          <strong>molecularity</strong> counts the species that react in the
          step, so it does not have to match the order.
        </p>

        <Table
          minWidth="min-w-[520px]"
          head={["", "True first order", "Pseudo first order"]}
          rows={[
            [
              "Reacting species",
              "One reactant (molecularity 1).",
              "Two or more reactants (molecularity 2 or more).",
            ],
            [
              "Why order is 1",
              "Only one concentration is involved.",
              "Other reactant(s) in large excess, so effectively constant.",
            ],
            [
              "Rate law",
              <M key="a" tex="\text{Rate} = k[A]" />,
              <M key="b" tex="\text{Rate} = k'[A][B] \approx k[A]" />,
            ],
            [
              "Example",
              <M key="c" tex="\mathrm{N_2O_5 \to 2NO_2 + \tfrac{1}{2}O_2}" />,
              "Ester hydrolysis, inversion of cane sugar.",
            ],
          ]}
        />

        <Note>
          <strong>Check for a pseudo first-order case:</strong> if the
          integrated first-order equation gives the same{" "}
          <M tex="k" /> at every time, the reaction is first order in the
          reactant being followed, even if water or another reagent is
          involved.
        </Note>
      </Section>

      {/* 6.6 Worked problems */}
      <Section n={6} title="Worked problems from board papers">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Q67: define pseudo first-order reaction"
            problem="Write the definition with one example."
            solution={String.raw`\begin{aligned}
&\text{A reaction that is not first order but obeys a first-order rate law,} \\
&\text{because one reactant is in large excess.} \\[4pt]
&\text{e.g. } \text{Rate} = k[\mathrm{C_{12}H_{22}O_{11}}][\mathrm{H_2O}]^{0}
\end{aligned}`}
          />

          <Example
            title="Q18: effect of concentration and excess reactant"
            problem={
              <>
                For <M tex="A + B \to P" />, rate = <M tex="k[A][B]^{2}" />.
                (i) How does the rate change if <M tex="[B]" /> is doubled?
                (ii) What is the overall order if A is in large excess?
              </>
            }
            solution={String.raw`\begin{aligned}
\text{(i)}\ \ &\text{Rate becomes } 2^{2} = 4 \text{ times} \\[4pt]
\text{(ii)}\ \ &[A] \text{ is constant, so Rate} = k''[B]^{2} \;\Rightarrow\; \text{order} = 2
\end{aligned}`}
          />

          <Example
            wide
            title="Q68: ester hydrolysis data (3 marks)"
            problem={
              <>
                In a pseudo first-order hydrolysis of an ester in water, the
                results are given below. (i) Find the average rate between 30
                and 60 s. (ii) Find the pseudo first-order rate constant.
              </>
            }
            extra={
              <Table
                minWidth="min-w-[420px]"
                head={["t (s)", "0", "30", "60", "90"]}
                rows={[["[Ester] (M)", "0.55", "0.31", "0.17", "0.085"]]}
              />
            }
            solution={String.raw`\begin{aligned}
\text{(i)}\ \ r_{av} &= -\frac{\Delta[\text{Ester}]}{\Delta t} = \frac{0.31 - 0.17}{60 - 30} = \frac{0.14}{30} \approx 4.67\times10^{-3}\ \mathrm{M\,s^{-1}} \\[8pt]
\text{(ii)}\ \ k_{30} &= \frac{2.303}{30}\log\frac{0.55}{0.31} \approx 1.91\times10^{-2}\ ${U.s1} \\[4pt]
k_{60} &= \frac{2.303}{60}\log\frac{0.55}{0.17} \approx 1.96\times10^{-2}\ ${U.s1} \\[4pt]
k_{90} &= \frac{2.303}{90}\log\frac{0.55}{0.085} \approx 2.07\times10^{-2}\ ${U.s1} \\[6pt]
k_{av} &= \frac{(1.91 + 1.96 + 2.07)\times10^{-2}}{3} \approx 1.98\times10^{-2}\ ${U.s1}
\end{aligned}`}
            note="The unit of an average rate is M s⁻¹ (concentration per time), not s⁻¹."
          />

          <Example
            wide
            title="Q69: methyl acetate hydrolysis (5 marks)"
            problem={
              <>
                For the hydrolysis of methyl acetate in aqueous solution, the
                results are given below. (i) Show that it follows pseudo
                first-order kinetics, as the concentration of water remains
                constant. (ii) Find the average rate between 30 and 60 s (
                <M tex="\log 2 = 0.3010,\ \log 4 = 0.6021" />).
              </>
            }
            extra={
              <Table
                minWidth="min-w-[380px]"
                head={["t (s)", "0", "30", "60"]}
                rows={[["[CH₃COOCH₃] (mol L⁻¹)", "0.60", "0.30", "0.15"]]}
              />
            }
            solution={String.raw`\begin{aligned}
\text{(i)}\ \ k_{30} &= \frac{2.303}{30}\log\frac{0.60}{0.30} = \frac{2.303\times0.3010}{30} \approx 0.0231\ ${U.s1} \\[4pt]
k_{60} &= \frac{2.303}{60}\log\frac{0.60}{0.15} = \frac{2.303\times0.6021}{60} \approx 0.0231\ ${U.s1} \\[4pt]
&\text{k is constant, so the reaction is first order in the ester.} \\[4pt]
&\text{Water is in large excess (constant), so it is pseudo first order.} \\[8pt]
\text{(ii)}\ \ r_{av} &= \frac{0.30 - 0.15}{60 - 30} = \frac{0.15}{30} = 5\times10^{-3}\ ${U.rate}
\end{aligned}`}
          />
        </div>
      </Section>
    </div>
  );
}