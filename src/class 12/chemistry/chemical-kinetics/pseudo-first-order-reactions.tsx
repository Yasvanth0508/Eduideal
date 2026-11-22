import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example, U } from "./topic-ui";

export default function PseudoFirstOrderReactionsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 6.1 */}
      <Section topic={6} n={1} title="What is a pseudo first-order reaction?">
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
              changes, so it is absorbed into the constant <M tex="k" />.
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

      {/* 6.2 */}
      <Section topic={6} n={2} title="Example 1: hydrolysis of an ester">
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

      {/* 6.3 */}
      <Section topic={6} n={3} title="Example 2: inversion of cane sugar">
        <Formula expression="\mathrm{C_{12}H_{22}O_{11} + H_2O \xrightarrow{H^+} C_6H_{12}O_6\ (glucose) + C_6H_{12}O_6\ (fructose)}" />
        <Solution
          expression={String.raw`\begin{aligned}
\text{Rate} &= k'\,[\mathrm{C_{12}H_{22}O_{11}}]\,[\mathrm{H_2O}] \\[4pt]
\text{Rate} &= k\,[\mathrm{C_{12}H_{22}O_{11}}], \qquad k = k'[\mathrm{H_2O}]
\end{aligned}`}
        />
        <p>
          Same logic: <strong>molecularity = 2</strong>,{" "}
          <strong>order = 1</strong>. The products rotate polarised light
          differently from cane sugar (the rotation changes from positive to
          negative), so the reaction is called <em>inversion</em>.
        </p>
      </Section>

      {/* 6.4 */}
      <Section topic={6} n={4} title="Example 3: acetic anhydride and excess ethanol">
        <Formula expression="\mathrm{(CH_3CO)_2O + 2C_2H_5OH \longrightarrow 2CH_3COOC_2H_5 + H_2O}" />
        <p>
          Ethanol is taken in large excess, so <M tex="[\mathrm{C_2H_5OH}]" /> is
          practically constant.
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
          This example follows the class notes, with the rate law taken from the
          overall equation. State the molecularity as given in your textbook or
          notes.
        </Note>
      </Section>

      {/* 6.5 */}
      <Section topic={6} n={5} title="Key idea and comparison">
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
          <strong>How to check:</strong> if the first-order equation gives the
          same <M tex="k" /> at every time, the reaction is first order in the
          reactant being followed, even if water or another reagent is involved.
        </Note>
      </Section>

      {/* 6.6 */}
      <Section topic={6} n={6} title="Worked examples">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            wide
            title="Example 4: show that a reaction is pseudo first order"
            problem={
              <>
                For the hydrolysis of methyl acetate in water, show that the
                reaction is pseudo first order, and find the average rate between
                30 s and 60 s (<M tex="\log 2 = 0.3010,\ \log 4 = 0.6021" />).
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
k_{30} &= \frac{2.303}{30}\log\frac{0.60}{0.30} = \frac{2.303\times0.3010}{30} \approx 0.0231\ ${U.s1} \\[4pt]
k_{60} &= \frac{2.303}{60}\log\frac{0.60}{0.15} = \frac{2.303\times0.6021}{60} \approx 0.0231\ ${U.s1} \\[4pt]
&k \text{ is constant, so the reaction is first order in the ester.} \\
&\text{Water is in large excess, so it is pseudo first order.} \\[8pt]
r_{av} &= \frac{0.30 - 0.15}{60 - 30} = \frac{0.15}{30} = 5\times10^{-3}\ ${U.rate}
\end{aligned}`}
            note="The unit of an average rate is concentration per time (mol L⁻¹ s⁻¹), not s⁻¹."
          />

          <Example
            title="Example 5: effect of an excess reactant"
            problem={
              <>
                For <M tex="A + B \to P" />, rate = <M tex="k[A][B]^{2}" />. How
                does the rate change if <M tex="[B]" /> is doubled? What is the
                order if A is in large excess?
              </>
            }
            solution={String.raw`\begin{aligned}
[B]\ \text{doubled:}\ & 2^{2} = 4 \text{ times} \\[4pt]
[A]\ \text{constant:}\ & \text{Rate} = k''[B]^{2} \Rightarrow \text{order} = 2
\end{aligned}`}
          />
        </div>
      </Section>
    </div>
  );
}