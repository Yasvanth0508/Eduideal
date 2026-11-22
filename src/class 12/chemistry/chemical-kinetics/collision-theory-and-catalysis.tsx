import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box } from "./topic-ui";

export default function CollisionTheoryAndCatalysisTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 9.1 */}
      <Section topic={9} n={1} title="Collision theory">
        <p>
          Collision theory explains <em>why</em> reactions have a rate and why the
          rate depends on concentration and temperature. It treats the reactant
          molecules as <strong>hard spheres</strong>. A reaction occurs only when
          these spheres <strong>collide</strong> with suitable kinetic energy. The
          colliding molecules form an <strong>intermediate</strong>, which then
          goes on to form the product.
        </p>
        <Formula expression="\text{Reactants} \xrightarrow{\ \text{collision}\ } [\text{Intermediate}] \longrightarrow \text{Products}" />

        <Box title="Example: the activated complex in H₂ + I₂ → 2HI">
          <p className="text-neutral-700">
            Molecules colliding with energy equal to <M tex="E_a" /> form an
            unstable, high-energy arrangement called the{" "}
            <strong>activated complex</strong>. In it, the H–H and I–I bonds are
            breaking while the H–I bonds are forming.
          </p>
          <div className="mt-2">
            <Solution expression={String.raw`\mathrm{H_2 + I_2 \longrightarrow [\,H\cdots I\ \cdots\ H\cdots I\,] \longrightarrow 2HI}`} />
          </div>
        </Box>
      </Section>

      {/* 9.2 */}
      <Section topic={9} n={2} title="Collision frequency (Z)">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Definition" tone="muted">
            <p className="text-neutral-700">
              The number of collisions per second in a given volume is called the{" "}
              <strong>collision frequency</strong>, <M tex="Z" />.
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
            ["Effective", "The molecules form the product after colliding.", "Very short"],
            ["Ineffective", "The molecules collide and rebound without reacting.", "Reaction is slow"],
          ]}
        />

        <Note>
          If every collision were effective, gas-phase reactions would finish in
          a tiny fraction of a second. The actual rate is far lower, so only a
          small fraction of collisions are effective.
        </Note>
      </Section>

      {/* 9.3 */}
      <Section topic={9} n={3} title="Two barriers to an effective collision">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="1. Energy barrier">
            <p className="text-neutral-700">
              The colliding molecules must have{" "}
              <strong>at least the threshold energy</strong>. Below it there is no
              effective collision.
            </p>
            <div className="mt-2">
              <Solution expression={String.raw`\begin{aligned}
E < E_{\text{threshold}}&:\ \text{no effective collision} \\
E \ge E_{\text{threshold}}&:\ \text{effective collision possible}
\end{aligned}`} />
            </div>
          </Box>

          <Box title="2. Orientation barrier">
            <p className="text-neutral-700">
              The molecules must approach each other in the{" "}
              <strong>right geometry</strong>. A collision with enough energy but
              the wrong orientation is still ineffective.
            </p>
          </Box>
        </div>

        <Box title="Example: CH₃Cl + OH⁻ → CH₃OH + Cl⁻">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Wrong orientation:</strong> <M tex="\mathrm{OH^-}" />{" "}
              approaches the <M tex="\mathrm{Cl}" /> side. Both carry a negative
              or partial negative charge, so they <strong>repel</strong>. There is
              no product.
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
            <Solution expression={String.raw`\mathrm{CH_3Cl + OH^- \longrightarrow [\,Cl\cdots CH_3\cdots OH\,]^{-} \longrightarrow CH_3OH + Cl^-}`} />
          </div>
        </Box>

        <Note>
          <strong>Both conditions must be met.</strong> Enough energy and the
          correct orientation are the two factors responsible for a reaction to
          occur.
        </Note>
      </Section>

      {/* 9.4 */}
      <Section topic={9} n={4} title="Rate expression from collision theory">
        <p>
          The rate depends on how often molecules collide, and on the fraction of
          collisions that have enough energy:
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
            [<M key="a" tex="Z_{AB}" />, "Collision frequency", "Collisions per second between A and B."],
            [<M key="b" tex="e^{-E_a/RT}" />, "Energy factor", "Fraction of collisions with energy of at least Ea."],
            [<M key="c" tex="P" />, "Probability (steric) factor", "Fraction of collisions with the correct orientation."],
          ]}
        />

        <Note>
          <strong>Why can a reaction be slow even when many molecules have more
          than the threshold energy?</strong> The orientation of the colliding
          molecules is improper, so <M tex="P" /> is small and few collisions are
          effective.
        </Note>
      </Section>

      {/* 9.5 */}
      <Section topic={9} n={5} title="Catalyst">
        <p>
          A <strong>catalyst</strong> is a substance that changes the rate of a
          reaction without being consumed overall. It takes part in the mechanism
          but is <strong>regenerated at the end</strong>.
        </p>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Positive catalyst">
            <p className="text-neutral-700">
              <strong>Lowers</strong> the activation energy <M tex="E_a" />. A
              lower barrier is crossed earlier and by more molecules, so the{" "}
              <strong>rate increases</strong>.
            </p>
          </Box>
          <Box title="Negative catalyst (inhibitor)">
            <p className="text-neutral-700">
              <strong>Raises</strong> the activation energy <M tex="E_a" />. A
              higher barrier is crossed more slowly, so the{" "}
              <strong>rate decreases</strong>.
            </p>
          </Box>
        </div>

        <Table
          minWidth="min-w-[520px]"
          head={["Quantity", "Effect of a catalyst"]}
          rows={[
            [<M key="a" tex="E_a" />, "Changed (lowered by a positive catalyst, raised by a negative one)."],
            [<M key="b" tex="\Delta G" />, "Not changed. A catalyst cannot start a non-spontaneous reaction."],
            [<M key="c" tex="\Delta H" />, "Not changed. Energy of reactants and products stays the same."],
            ["Equilibrium yield", "Not changed. It only helps equilibrium to be reached sooner."],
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
            <M tex="\mathrm{I^-}" /> is used in Step 1 and regenerated in Step 2,
            so it does not appear in the overall equation. This is the same
            two-step mechanism as in Topic 2.
          </p>
        </Box>
      </Section>
    </div>
  );
}