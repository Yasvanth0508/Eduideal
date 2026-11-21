import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t07";

/* Reusable unit strings (LaTeX) */
const U = {
  s1: String.raw`\mathrm{s^{-1}}`,
  jmol: String.raw`\mathrm{J\,mol^{-1}}`,
  kjmol: String.raw`\mathrm{kJ\,mol^{-1}}`,
  R: String.raw`8.314\ \mathrm{J\,K^{-1}\,mol^{-1}}`,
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
        <span className="mr-2 tabular-nums text-[#C0222E]">7.{n}</span>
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

export default function TemperatureDependenceAndArrheniusTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 7.1 Experimental observation */}
      <Section n={1} title="Effect of temperature on the rate">
        <p>
          The rate of most reactions <strong>increases with temperature</strong>.
          For example, the decomposition of{" "}
          <M tex="\mathrm{N_2O_5}" /> takes very different times at different
          temperatures:
        </p>

        <Table
          minWidth="min-w-[420px]"
          head={["Temperature", "Time taken", "Rate"]}
          rows={[
            ["0 °C", "about 10 days", "Slowest"],
            ["25 °C", "about 5 hours", "Faster"],
            ["50 °C", "about 12 minutes", "Fastest"],
          ]}
        />

        <Note>
          <strong>Rule of thumb:</strong> for many reactions, the rate roughly
          doubles (typically 2 to 3 times) for every 10 °C rise in temperature.
          It is only an approximation. The exact increase depends on the
          activation energy.
        </Note>
      </Section>

      {/* 7.2 Arrhenius equation */}
      <Section n={2} title="The Arrhenius equation">
        <p>
          Arrhenius explained how the rate constant changes with temperature:
        </p>
        <Formula expression="k = A\,e^{-E_a/RT}" />

        <Table
          minWidth="min-w-[480px]"
          head={["Symbol", "Name", "Meaning"]}
          rows={[
            [
              <M key="a" tex="k" />,
              "Rate constant",
              "Changes with temperature.",
            ],
            [
              <M key="b" tex="A" />,
              "Arrhenius constant (frequency factor, pre-exponential factor)",
              "Related to the frequency of binary collisions of the reacting molecules per second per litre.",
            ],
            [
              <M key="c" tex="E_a" />,
              "Activation energy",
              "Minimum extra energy the reactants must gain to react.",
            ],
            [
              <M key="d" tex="R" />,
              "Gas constant",
              <M key="d2" tex={U.R} />,
            ],
            [
              <M key="e" tex="T" />,
              "Absolute temperature",
              "In kelvin.",
            ],
          ]}
        />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Arrhenius parameters" tone="muted">
            <p className="text-neutral-700">
              <M tex="A" /> and <M tex="E_a" /> are together called the{" "}
              <strong>Arrhenius parameters</strong>.
            </p>
          </Box>
          <Box title="The factor e^(−Ea/RT)" tone="muted">
            <p className="text-neutral-700">
              It gives the <strong>fraction of molecules</strong>{" "}
              (<M tex="N_E/N_T" />) that have energy equal to or greater than{" "}
              <M tex="E_a" />. Here <M tex="N_E" /> is the number of such
              molecules and <M tex="N_T" /> is the total number of molecules.
            </p>
          </Box>
        </div>

        <Note>
          A higher temperature makes <M tex="E_a/RT" /> smaller, so{" "}
          <M tex="e^{-E_a/RT}" /> becomes larger and <M tex="k" /> increases.
          A larger <M tex="E_a" /> makes <M tex="k" /> smaller at the same
          temperature.
        </Note>
      </Section>

      {/* 7.3 Maxwell-Boltzmann */}
      <Section n={3} title="Maxwell–Boltzmann picture">
        <p>
          The graph of the fraction of molecules against kinetic energy is a
          curve with a peak. The <strong>peak</strong> corresponds to the{" "}
          <strong>most probable kinetic energy</strong>.
        </p>

        <Table
          minWidth="min-w-[520px]"
          head={["", "At temperature t", "At temperature t + 10 °C"]}
          rows={[
            [
              "Peak (most probable energy)",
              "Lower",
              "Shifts to the right (higher energy)",
            ],
            [
              "Shape of the curve",
              "Taller and narrower",
              "Flatter and broader",
            ],
            [
              <>
                Area beyond <M key="a" tex="E_a" />
              </>,
              "Small. Few molecules can react.",
              "Much larger. Many more molecules can react.",
            ],
            [
              "Rate of reaction",
              "Lower",
              "Higher",
            ],
          ]}
        />

        <Note>
          The total area under both curves is the same, because the total number
          of molecules does not change. Only the distribution moves. The
          fraction of molecules with energy of at least <M tex="E_a" /> grows
          sharply, which is why a small rise in temperature can increase the
          rate by a large factor.
        </Note>
      </Section>

      {/* 7.4 Activation energy and threshold energy */}
      <Section n={4} title="Activation energy and threshold energy">
        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Activation energy (Ea)">
            <p className="text-neutral-700">
              The extra energy that the reactants must gain to reach the
              threshold, so that the intermediate (activated complex) can form
              and the product can be made.
            </p>
          </Box>
          <Box title="Threshold energy">
            <p className="text-neutral-700">
              The minimum energy that the reactants must have for a collision to
              be effective.
            </p>
          </Box>
        </div>

        <Formula expression="\text{Threshold energy} = E_a + \text{average energy of the reactants}" />
        <Formula expression="E_a = \text{Threshold energy} - \text{average energy of the reactants}" />

        <Box title="Example: H₂ + I₂ → 2HI">
          <p className="text-neutral-700">
            The colliding molecules first form an unstable, high-energy
            intermediate (the activated complex), in which the H–H and I–I bonds
            are partly broken and the H–I bonds are partly formed. It then
            breaks down to give two molecules of HI.
          </p>
          <div className="mt-2">
            <Solution
              expression={String.raw`\mathrm{H_2 + I_2 \longrightarrow \left[\begin{matrix} H\cdots I \\ |\quad\ \ | \\ H\cdots I \end{matrix}\right] \longrightarrow 2HI}`}
            />
          </div>
        </Box>

        <Table
          minWidth="min-w-[520px]"
          head={["On the energy profile", "What it shows"]}
          rows={[
            [
              "Height of the hill above the reactants",
              <M key="a" tex="E_a" />,
            ],
            [
              "Top of the hill",
              "Activated complex (highest energy, unstable)",
            ],
            [
              "Difference between reactants and products",
              <M key="b" tex="\Delta H" />,
            ],
            [
              "Height of the hill above the energy of the average reactant molecule",
              "Activation energy needed to reach the threshold",
            ],
          ]}
        />
      </Section>

      {/* 7.5 Forms of the equation */}
      <Section n={5} title="Forms of the Arrhenius equation">
        <p>Taking logarithms of <M tex="k = Ae^{-E_a/RT}" /> gives:</p>
        <Solution
          expression={String.raw`\begin{aligned}
\ln k &= \ln A - \frac{E_a}{RT} \\[6pt]
\log_{10} k &= \log_{10} A - \frac{E_a}{2.303\,RT}
\end{aligned}`}
        />

        <Table
          minWidth="min-w-[560px]"
          head={["Graph", "Slope", "Intercept"]}
          rows={[
            [
              <M key="a" tex="\log k\ \text{vs}\ \dfrac{1}{T}" />,
              <M key="b" tex="-\dfrac{E_a}{2.303\,R}" />,
              <M key="c" tex="\log A" />,
            ],
            [
              <M key="d" tex="\ln k\ \text{vs}\ \dfrac{1}{T}" />,
              <M key="e" tex="-\dfrac{E_a}{R}" />,
              <M key="f" tex="\ln A" />,
            ],
          ]}
        />

        <div className="rounded-lg border border-neutral-200 bg-white p-4 text-sm leading-6">
          <h3 className="font-semibold text-neutral-900">
            Two-temperature form
          </h3>
          <p className="mt-1 text-neutral-700">
            Write the equation at <M tex="T_1" /> and <M tex="T_2" />, then
            subtract. <M tex="A" /> cancels:
          </p>
          <div className="mt-3">
            <Solution
              expression={String.raw`\begin{aligned}
\log k_1 &= \log A - \frac{E_a}{2.303\,R\,T_1} \\[6pt]
\log k_2 &= \log A - \frac{E_a}{2.303\,R\,T_2} \\[6pt]
\log k_2 - \log k_1 &= \frac{E_a}{2.303\,R}\left[\frac{1}{T_1} - \frac{1}{T_2}\right]
\end{aligned}`}
            />
          </div>
          <div className="mt-3">
            <Formula expression="\log\frac{k_2}{k_1} = \frac{E_a}{2.303\,R}\left[\frac{T_2 - T_1}{T_1\,T_2}\right]" />
          </div>
        </div>

        <Note>
          <strong>Before you substitute:</strong> use <M tex="T" /> in kelvin
          (K = °C + 273), <M tex="R = 8.314\ \mathrm{J\,K^{-1}\,mol^{-1}}" />,
          so <M tex="E_a" /> comes out in <M tex={U.jmol} />. Divide by 1000 for{" "}
          <M tex={U.kjmol} />.
        </Note>
      </Section>

      {/* 7.6 Worked problems */}
      <Section n={6} title="Worked problems from board papers">
        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Q70 and Q75: define activation energy"
            problem="Write the definition."
            solution={String.raw`\begin{aligned}
&\text{The minimum extra energy that must be supplied to the reactants} \\
&\text{so that they can cross the energy barrier between reactants and products.} \\[4pt]
&E_a = E_{\text{threshold}} - E_{\text{reactants}}
\end{aligned}`}
          />

          <Example
            title="Q71: effect of temperature on the rate"
            problem="How does temperature affect the rate? How can the effect be shown quantitatively?"
            solution={String.raw`\begin{aligned}
&\text{The rate constant roughly doubles for a 10 °C rise.} \\
&\text{Quantitatively, by the Arrhenius equation: } k = A\,e^{-E_a/RT}
\end{aligned}`}
          />

          <Example
            title="Q80: Ea from the slope of a log k vs 1/T graph"
            problem={
              <>
                A plot of <M tex="\log k" /> against <M tex="1/T" /> is a
                straight line with slope <M tex="-4250\ \mathrm{K}" />. Find{" "}
                <M tex="E_a" />.
              </>
            }
            solution={String.raw`\begin{aligned}
-\frac{E_a}{2.303\,R} &= -4250\ \mathrm{K} \\[6pt]
E_a &= 2.303\times8.314\times4250 \approx 81\,375\ ${U.jmol} \\[4pt]
&\approx 81.4\ ${U.kjmol}
\end{aligned}`}
          />

          <Example
            title="Q74: rate doubles from 298 K to 308 K"
            problem={
              <>
                The rate of a reaction doubles when the temperature is raised
                from 298 K to 308 K. Find <M tex="E_a" />.
              </>
            }
            solution={String.raw`\begin{aligned}
\log 2 &= \frac{E_a}{2.303\times8.314}\times\frac{308-298}{298\times308} \\[6pt]
E_a &= \frac{0.3010\times2.303\times8.314\times298\times308}{10} \\[4pt]
&\approx 52\,900\ ${U.jmol} \approx 52.9\ ${U.kjmol}
\end{aligned}`}
          />

          <Example
            wide
            title="Q86(ii): rate doubles for every 10° rise between 295 K and 305 K"
            problem={
              <>
                If the rate doubles for every 10 degree rise in temperature
                between 295 K and 305 K, find <M tex="E_a" />.
              </>
            }
            solution={String.raw`\begin{aligned}
\log\frac{k_2}{k_1} &= \log 2 = 0.3010,\quad T_1 = 295\ \mathrm{K},\quad T_2 = 305\ \mathrm{K} \\[6pt]
E_a &= \frac{2.303\times8.314\times295\times305\times0.3010}{10} \\[4pt]
&\approx 51\,855\ ${U.jmol} \approx 51.9\ ${U.kjmol}
\end{aligned}`}
            note="Q83 is the same problem as Q86(ii). Q72 and Q86(i) ask for the energy profile diagram: label the reactants, the activated complex, the products, Ea and ΔH."
          />
        </div>

        <Note>
          <strong>Spot-check:</strong> Q74, Q81 and Q86(ii) all assume the rate
          changes by a fixed factor over a temperature range. Only the ratio{" "}
          <M tex="k_2/k_1" /> is needed, never the individual values of{" "}
          <M tex="k" />.
        </Note>
      </Section>
    </div>
  );
}