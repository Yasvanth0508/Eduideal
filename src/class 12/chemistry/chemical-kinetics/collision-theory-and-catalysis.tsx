import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t09";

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
        <span className="mr-2 tabular-nums text-[#C0222E]">9.{n}</span>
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

export default function CollisionTheoryAndCatalysisTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 9.1 Collision theory */}
      <Section n={1} title="Collision theory">
        <p>
          Collision theory explains <em>why</em> reactions have a rate and why
          the rate depends on concentration and temperature. It treats the
          reactant molecules as <strong>hard spheres</strong>. A reaction occurs
          only when these spheres <strong>collide</strong> with suitable kinetic
          energy. The colliding molecules form an{" "}
          <strong>intermediate</strong>, which then goes on to form the product.
        </p>
        <Formula expression="\text{Reactants} \xrightarrow{\ \text{collision}\ } [\text{Intermediate}] \longrightarrow \text{Products}" />
      </Section>

      {/* 9.2 Collision frequency */}
      <Section n={2} title="Collision frequency (Z)">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Definition" tone="muted">
            <p className="text-neutral-700">
              The number of collisions per second in a given volume is called
              the <strong>collision frequency</strong>, <M tex="Z" />.
            </p>
          </Box>
          <Box title="Typical value" tone="muted">
            <p className="text-neutral-700">
              For binary collisions in the gas phase, <M tex="Z" /> is in the
              range <M tex="10^{25}" /> to <M tex="10^{28}" />.
            </p>
          </Box>
        </div>

        <Table
          minWidth="min-w-[480px]"
          head={["Type of collision", "What happens", "Time for reaction"]}
          rows={[
            [
              "Effective",
              "The molecules form the product after colliding.",
              "Very short",
            ],
            [
              "Ineffective",
              "The molecules collide and rebound without reacting.",
              "Reaction is slow",
            ],
          ]}
        />

        <Note>
          If every collision were effective, gas-phase reactions would finish in
          a tiny fraction of a second. The actual rate is far lower, so only a
          small fraction of collisions must be effective.
        </Note>
      </Section>

      {/* 9.3 Two barriers */}
      <Section n={3} title="Two barriers to an effective collision">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="1. Energy barrier">
            <p className="text-neutral-700">
              The colliding molecules must have <strong>at least the threshold
              energy</strong>. Below it there is no effective collision.
            </p>
            <div className="mt-2">
              <Solution expression="E < E_{\text{threshold}}:\ \text{no effective collision} \qquad E \ge E_{\text{threshold}}:\ \text{effective collision possible}" />
            </div>
          </Box>

          <Box title="2. Orientation barrier">
            <p className="text-neutral-700">
              The molecules must approach each other in the <strong>right
              geometry</strong>. A collision with enough energy but the wrong
              orientation is still ineffective.
            </p>
          </Box>
        </div>

        <Box title="Example: CH₃Cl + OH⁻ → CH₃OH + Cl⁻">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Wrong orientation:</strong> <M tex="\mathrm{OH^-}" />{" "}
              approaches the <M tex="\mathrm{Cl}" /> side. Both carry a negative
              charge or partial negative charge, so they{" "}
              <strong>repel</strong>. There is no product.
            </li>
            <li>
              <strong>Right orientation:</strong> <M tex="\mathrm{OH^-}" />{" "}
              attacks the carbon from the side <strong>opposite to Cl</strong>.
              The carbon carries a partial positive charge, so there is{" "}
              <strong>attraction</strong>. The molecules pass through the
              intermediate and form the product.
            </li>
          </ul>
          <div className="mt-2">
            <Solution
              expression={String.raw`\mathrm{CH_3Cl + OH^- \longrightarrow \left[\,Cl\cdots CH_3\cdots OH\,\right]^{-} \longrightarrow CH_3OH + Cl^-}`}
            />
          </div>
        </Box>

        <Note>
          <strong>Both conditions must be met.</strong> Enough energy and the
          correct orientation are the two factors responsible for a reaction to
          occur.
        </Note>
      </Section>

      {/* 9.4 Rate expression */}
      <Section n={4} title="Rate expression from collision theory">
        <p>
          The rate depends on how often molecules collide, and on the fraction
          of collisions that have enough energy:
        </p>
        <Formula expression="\text{Rate} = Z_{AB}\,e^{-E_a/RT}" />
        <p>
          Not every high-energy collision is effective, because the orientation
          must also be right. This is included through the{" "}
          <strong>probability factor</strong> (steric factor) <M tex="P" />:
        </p>
        <Formula expression="\text{Rate} = P\,Z_{AB}\,e^{-E_a/RT}" />

        <Table
          minWidth="min-w-[480px]"
          head={["Symbol", "Name", "Meaning"]}
          rows={[
            [
              <M key="a" tex="Z_{AB}" />,
              "Collision frequency",
              "Collisions per second between A and B.",
            ],
            [
              <M key="b" tex="e^{-E_a/RT}" />,
              "Energy factor",
              "Fraction of collisions with energy of at least Ea.",
            ],
            [
              <M key="c" tex="P" />,
              "Probability (steric) factor",
              "Fraction of collisions with the correct orientation.",
            ],
          ]}
        />

        <Note>
          <strong>Why can a reaction be slow even when many molecules have more
          than the threshold energy?</strong> The orientation of the colliding
          molecules is improper, so <M tex="P" /> is small and few collisions
          are effective.
        </Note>
      </Section>

      {/* 9.5 Catalyst */}
      <Section n={5} title="Catalyst">
        <p>
          A <strong>catalyst</strong> is a substance that changes the rate of a
          reaction without being consumed overall. It takes part in the
          mechanism but is <strong>regenerated at the end</strong>.
        </p>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Positive catalyst">
            <p className="text-neutral-700">
              <strong>Lowers</strong> the activation energy{" "}
              <M tex="E_a" />. A lower barrier is crossed earlier and by more
              molecules, so the <strong>rate increases</strong>.
            </p>
          </Box>
          <Box title="Negative catalyst (inhibitor)">
            <p className="text-neutral-700">
              <strong>Raises</strong> the activation energy{" "}
              <M tex="E_a" />. A higher barrier is crossed more slowly, so the{" "}
              <strong>rate decreases</strong>.
            </p>
          </Box>
        </div>

        <Table
          minWidth="min-w-[520px]"
          head={["Quantity", "Effect of a catalyst"]}
          rows={[
            [
              <M key="a" tex="E_a" />,
              "Changed (lowered by a positive catalyst, raised by a negative one).",
            ],
            [
              <M key="b" tex="\Delta G" />,
              "Not changed. A catalyst cannot start a non-spontaneous reaction.",
            ],
            [
              <M key="c" tex="\Delta H" />,
              "Not changed. Energy of reactants and products stays the same.",
            ],
            [
              "Final yield / equilibrium",
              "Not changed. It only helps equilibrium to be reached sooner.",
            ],
          ]}
        />

        <Table
          minWidth="min-w-[420px]"
          head={[
            <>
              <M key="h" tex="\Delta G" /> value
            </>,
            "Meaning",
          ]}
          rows={[
            [<M key="a" tex="\Delta G < 0" />, "Spontaneous reaction"],
            [<M key="b" tex="\Delta G > 0" />, "Non-spontaneous reaction"],
            [<M key="c" tex="\Delta G = 0" />, "Reaction at equilibrium"],
          ]}
        />
        <Formula expression="\Delta G = \Delta H - T\,\Delta S" />

        <Box title="Example: I⁻ in the decomposition of H₂O₂">
          <Solution
            expression={String.raw`\begin{aligned}
\text{Step 1: } &\mathrm{H_2O_2 + I^- \longrightarrow H_2O + IO^-} \\[4pt]
\text{Step 2: } &\mathrm{H_2O_2 + IO^- \longrightarrow H_2O + O_2 + I^-} \\[4pt]
\text{Overall: } &\mathrm{2H_2O_2 \longrightarrow 2H_2O + O_2}
\end{aligned}`}
          />
          <p className="mt-2 text-neutral-700">
            <M tex="\mathrm{I^-}" /> is used in Step 1 and regenerated in Step
            2, so it does not appear in the overall equation. This is the same
            two-step mechanism as in Topic 2.
          </p>
        </Box>
      </Section>

      {/* 9.6 Board questions */}
      <Section n={6} title="Board questions">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Q87: reaction is slow although many molecules have enough energy"
            problem="In some cases a large number of colliding molecules have energy more than the threshold energy, yet the reaction is slow. Why?"
            solution={String.raw`\begin{aligned}
&\text{Because of improper orientation of the colliding molecules.} \\[4pt]
&\text{Energy above the threshold and proper orientation are the two} \\
&\text{factors needed for an effective collision.}
\end{aligned}`}
          />

          <Example
            title="Q73: role of the activated complex"
            problem="With the help of a labelled diagram, explain the role of the activated complex in a reaction."
            solution={String.raw`\begin{aligned}
&\text{Colliding molecules with energy equal to } E_a \text{ form an unstable,} \\
&\text{high-energy arrangement called the activated complex.} \\[4pt]
&\mathrm{H_2 + I_2 \longrightarrow \left[\,H\cdots H\ \cdots\ I\cdots I\,\right] \longrightarrow 2HI} \\[4pt]
&\text{In it, the H–H and I–I bonds are breaking while the H–I bonds are forming.}
\end{aligned}`}
            note="Diagram to draw: potential energy against reaction coordinate. Label the reactants, the peak (activated complex), the products, Ea and ΔH."
          />
        </div>
      </Section>

      {/* 9.7 Check yourself (authored) */}
      <Section n={7} title="Check yourself">
        <p>
          These practice questions are <strong>not from the board question
          bank</strong>. Try each one before reading the answer.
        </p>
        <Table
          minWidth="min-w-[560px]"
          head={["Question", "Answer"]}
          rows={[
            [
              <>
                A catalyst increases the rate of a reaction. Which quantity does
                it <em>not</em> change: <M key="a" tex="E_a" />,{" "}
                <M key="b" tex="\Delta G" />, or the rate constant?
              </>,
              <>
                <M key="c" tex="\Delta G" />. The catalyst changes{" "}
                <M key="d" tex="E_a" />, and so the rate constant.
              </>,
            ],
            [
              "Can a catalyst make a non-spontaneous reaction go?",
              <>
                No. A catalyst does not change <M key="e" tex="\Delta G" />. If
                the reaction is non-spontaneous (<M key="f" tex="\Delta G > 0" />
                ), a catalyst will not make it occur.
              </>,
            ],
            [
              <>
                Assertion: A negative catalyst decreases the rate. Reason: It
                increases the activation energy.
              </>,
              "Both are true, and the reason explains the assertion.",
            ],
            [
              <>
                Two reactions have the same collision frequency and the same{" "}
                <M key="g" tex="E_a" />, but different <M key="h" tex="P" />.
                Which is faster?
              </>,
              <>
                The one with the larger <M key="i" tex="P" />, because more of
                its collisions have the correct orientation.
              </>,
            ],
            [
              "Why does the rate go up when temperature rises, according to collision theory?",
              <>
                More molecules have energy of at least <M key="j" tex="E_a" />,
                so the fraction <M key="k" tex="e^{-E_a/RT}" /> increases. There
                are also slightly more collisions per second.
              </>,
            ],
          ]}
        />
      </Section>
    </div>
  );
}