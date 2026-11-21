import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t04";

/* Reusable unit strings (LaTeX) */
const U = {
  rate: String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`,
  conc: String.raw`\mathrm{mol\,L^{-1}}`,
  s1: String.raw`\mathrm{s^{-1}}`,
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
        <span className="mr-2 tabular-nums text-[#C0222E]">4.{n}</span>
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

export default function IntegratedRateEquationsAndHalfLifeTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 4.1 Zero order */}
      <Section n={1} title="Zero-order reactions">
        <p>
          In a zero-order reaction, the rate is{" "}
          <strong>independent of the concentration</strong> of the reactant. For
          R → P:
        </p>
        <Formula expression="\text{Rate} = -\frac{d[R]}{dt} = k[R]^{0} = k" />

        <Card title="Integrated rate equation">
          <Formula
            expression={String.raw`\begin{aligned}
d[R] &= -k\,dt \\[4pt]
\int_{[R]_0}^{[R]} d[R] &= -k\int_{0}^{t} dt \\[4pt]
[R] &= [R]_0 - kt
\end{aligned}`}
          />
          <p className="mt-3 text-neutral-700">Rearranging for the rate constant:</p>
          <div className="mt-2">
            <Formula expression="k = \frac{[R]_0 - [R]}{t}" />
          </div>
          <p className="mt-3 text-neutral-600">
            Here <M tex="[R]_0" /> is the initial concentration and{" "}
            <M tex="[R]" /> is the concentration at time <M tex="t" />.
          </p>
        </Card>

        <p>
          Comparing <M tex="[R] = -kt + [R]_0" /> with{" "}
          <M tex="y = mx + c" />, the graphs are:
        </p>
        <Table
          minWidth="min-w-[480px]"
          head={["Graph", "Shape", "Slope", "Intercept"]}
          rows={[
            [
              <M key="a" tex="[R]\ \text{vs}\ t" />,
              "Straight line, falling",
              <M key="b" tex="-k" />,
              <M key="c" tex="[R]_0" />,
            ],
            [
              <M key="d" tex="\text{Rate vs }[R]" />,
              "Horizontal line",
              <M key="e" tex="0" />,
              <M key="f" tex="k" />,
            ],
          ]}
        />

        <Card title="Half-life of a zero-order reaction" tone="muted">
          <p className="text-neutral-700">
            At <M tex="t = t_{1/2}" />, <M tex="[R] = [R]_0/2" />. Putting this
            in <M tex="k = ([R]_0 - [R])/t" />:
          </p>
          <div className="mt-2">
            <Formula expression="t_{1/2} = \frac{[R]_0 - [R]_0/2}{k} = \frac{[R]_0}{2k}" />
          </div>
          <p className="mt-3 text-neutral-700">
            So <M tex="t_{1/2} \propto [R]_0" />. A plot of{" "}
            <M tex="t_{1/2}" /> against <M tex="[R]_0" /> is a straight line
            through the origin with slope <M tex="\tfrac{1}{2k}" />. A larger
            starting concentration takes longer to halve.
          </p>
        </Card>

        <Card title="Examples">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              Enzyme-catalysed reactions with the substrate in large excess.
            </li>
            <li>
              Photochemical reaction{" "}
              <M tex="\mathrm{H_2 + Cl_2 \xrightarrow{h\nu} 2HCl}" />.
            </li>
            <li>
              Decomposition on a hot metal surface at high pressure:{" "}
              <M tex="\mathrm{NH_3 \xrightarrow{Pt} \tfrac{1}{2}N_2 + \tfrac{3}{2}H_2}" />
              , <M tex="\mathrm{N_2O}" /> on hot Pt, <M tex="\mathrm{2HI \xrightarrow{Au} H_2 + I_2}" />.
            </li>
            <li>
              Acid-catalysed iodination of acetone,{" "}
              <M tex="\mathrm{CH_3COCH_3 + I_2 \xrightarrow{H^+} CH_3COCH_2I + HI}" />
              .
            </li>
          </ul>
        </Card>

        <Note>
          Reactions on metal surfaces are zero order only when the surface is
          saturated with gas (high pressure). Then adding more gas does not
          change the rate.
        </Note>
      </Section>

      {/* 4.2 First order */}
      <Section n={2} title="First-order reactions">
        <p>
          In a first-order reaction, the rate depends on the concentration of
          <strong> one</strong> reactant raised to the power 1. For R → P:
        </p>
        <Formula expression="\text{Rate} = -\frac{d[R]}{dt} = k[R]" />

        <Card title="Integrated rate equation">
          <Formula
            expression={String.raw`\begin{aligned}
\frac{d[R]}{[R]} &= -k\,dt \\[6pt]
\int_{[R]_0}^{[R]} \frac{d[R]}{[R]} &= -k\int_{0}^{t} dt \\[6pt]
\ln [R] - \ln [R]_0 &= -kt \\[4pt]
\ln [R] &= \ln [R]_0 - kt
\end{aligned}`}
          />
          <p className="mt-3 text-neutral-700">
            Rearranging, and using <M tex="\ln = 2.303\log_{10}" />:
          </p>
          <div className="mt-2">
            <Formula expression="k = \frac{1}{t}\ln\frac{[R]_0}{[R]} = \frac{2.303}{t}\log_{10}\frac{[R]_0}{[R]}" />
          </div>
        </Card>

        <p>
          If <M tex="a" /> is the initial amount and <M tex="x" /> is the amount
          reacted at time <M tex="t" />, then <M tex="[R]_0 = a" /> and{" "}
          <M tex="[R] = a - x" />. The same equation is written as:
        </p>
        <Formula expression="k = \frac{2.303}{t}\log_{10}\frac{a}{a - x}" />

        <Table
          minWidth="min-w-[520px]"
          head={["Graph", "Shape", "Slope", "Intercept"]}
          rows={[
            [
              <M key="a" tex="\ln[R]\ \text{vs}\ t" />,
              "Straight line, falling",
              <M key="b" tex="-k" />,
              <M key="c" tex="\ln[R]_0" />,
            ],
            [
              <M key="d" tex="\log_{10}\dfrac{[R]_0}{[R]}\ \text{vs}\ t" />,
              "Straight line, rising, through the origin",
              <M key="e" tex="\dfrac{k}{2.303}" />,
              <M key="f" tex="0" />,
            ],
            [
              <M key="g" tex="[R]\ \text{vs}\ t" />,
              "Exponential decay curve",
              "Changes with time",
              "-",
            ],
          ]}
        />

        <Card title="Half-life of a first-order reaction" tone="muted">
          <p className="text-neutral-700">
            At <M tex="t = t_{1/2}" />, <M tex="[R] = [R]_0/2" />:
          </p>
          <div className="mt-2">
            <Formula expression="t_{1/2} = \frac{2.303}{k}\log_{10}\frac{[R]_0}{[R]_0/2} = \frac{2.303}{k}\log_{10}2 = \frac{0.693}{k}" />
          </div>
          <p className="mt-3 text-neutral-700">
            <M tex="[R]_0" /> cancels out, so the half-life of a first-order
            reaction is <strong>independent of the initial concentration</strong>.
            Every half-life removes half of what is left.
          </p>
        </Card>

        <Card title="Examples">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <M tex="\mathrm{N_2O_5 \xrightarrow{\Delta} 2NO_2 + \tfrac{1}{2}O_2}" />
            </li>
            <li>
              Hydrogenation of ethene with <M tex="\mathrm{H_2}" /> in excess:{" "}
              <M tex="\mathrm{C_2H_4 + H_2 \xrightarrow{Pt/Pd/Ni} C_2H_6}" />
            </li>
            <li>
              Radioactive decay, such as{" "}
              <M tex="{}^{226}_{88}\mathrm{Ra} \longrightarrow {}^{222}_{86}\mathrm{Rn} + {}^{4}_{2}\mathrm{He}" />
            </li>
            <li>
              <M tex="\mathrm{NH_4NO_2 \xrightarrow{\Delta} N_2 + 2H_2O}" />
            </li>
          </ul>
        </Card>
      </Section>

      {/* 4.3 Useful results */}
      <Section n={3} title="Useful results for first-order reactions">
        <p>
          The time to complete a fraction <M tex="f" /> of the reaction follows
          from the integrated equation. If a fraction <M tex="f" /> has reacted,
          then <M tex="[R] = [R]_0(1 - f)" />:
        </p>
        <Formula expression="t_f = \frac{2.303}{k}\log_{10}\frac{1}{1 - f}" />

        <Table
          minWidth="min-w-[480px]"
          head={["Completion", "Remaining", "Time in terms of k", "Time in terms of t½"]}
          rows={[
            [
              "50% (half-life)",
              "1/2",
              <M key="a" tex="\dfrac{2.303}{k}\log 2 = \dfrac{0.693}{k}" />,
              <M key="b" tex="t_{1/2}" />,
            ],
            [
              "75% (3/4th life)",
              "1/4",
              <M key="c" tex="\dfrac{2.303}{k}\log 4 = \dfrac{1.386}{k}" />,
              <M key="d" tex="2\,t_{1/2}" />,
            ],
            [
              "90%",
              "1/10",
              <M key="e" tex="\dfrac{2.303}{k}\log 10 = \dfrac{2.303}{k}" />,
              <M key="f" tex="\approx 3.32\,t_{1/2}" />,
            ],
            [
              "99%",
              "1/100",
              <M key="g" tex="\dfrac{2.303}{k}\log 100 = \dfrac{4.606}{k}" />,
              <M key="h" tex="2\times t_{90\%}" />,
            ],
          ]}
        />

        <div className="grid gap-3 lg:grid-cols-2">
          <Card title="Result 1: t₃/₄ = 2 × t½" tone="muted">
            <p className="text-neutral-700">
              When 3/4 has reacted, <M tex="[R] = [R]_0/4" />. Since{" "}
              <M tex="\log 4 = 2\log 2" />:
            </p>
            <div className="mt-2">
              <Formula expression="t_{3/4} = \frac{2.303}{k}\log 4 = 2\times\frac{2.303}{k}\log 2 = 2\,t_{1/2}" />
            </div>
          </Card>
          <Card title="Result 2: t₉₉% = 2 × t₉₀%" tone="muted">
            <p className="text-neutral-700">
              Remaining is 1/100 for 99% and 1/10 for 90%. Since{" "}
              <M tex="\log 100 = 2\log 10" />:
            </p>
            <div className="mt-2">
              <Formula expression="t_{99\%} = \frac{2.303}{k}\log 100 = 2\times\frac{2.303}{k}\log 10 = 2\,t_{90\%}" />
            </div>
          </Card>
        </div>

        <Card title="Worked example 1: 3/4th life">
          <p className="text-neutral-700">
            For a first-order reaction,{" "}
            <M tex={String.raw`k = 2.54\times10^{-3}\ ${U.s1}`} />. Find the 3/4th
            life (<M tex="\log 4 = 0.6020" />).
          </p>
          <div className="mt-2">
            <Formula expression={String.raw`t_{3/4} = \frac{2.303}{k}\log 4 = \frac{2.303\times0.6020}{2.54\times10^{-3}} \approx 546\ \mathrm{s}`} />
          </div>
        </Card>

        <Card title="Worked example 2: fraction left after several half-lives">
          <p className="text-neutral-700">
            A first-order reaction has <M tex="t_{1/2} = 10\ \mathrm{min}" />.
            Find <M tex="k" /> and the fraction left after 1 hour.
          </p>
          <div className="mt-2 space-y-2">
            <Formula expression={String.raw`k = \frac{0.693}{t_{1/2}} = \frac{0.693}{10} = 0.0693\ \mathrm{min^{-1}}`} />
            <Formula expression="n = \frac{60}{10} = 6 \;\Rightarrow\; \frac{[R]}{[R]_0} = \left(\frac{1}{2}\right)^{6} = \frac{1}{64}" />
          </div>
        </Card>

        <Card title="Worked example 3: finding k from concentrations">
          <p className="text-neutral-700">
            The concentration of a reactant falls from 0.6 to 0.2 mol L⁻¹ in 5
            minutes in a first-order reaction. Find <M tex="k" /> (
            <M tex="\log 3 = 0.4771" />).
          </p>
          <div className="mt-2">
            <Formula expression={String.raw`k = \frac{2.303}{5}\log\frac{0.6}{0.2} = \frac{2.303}{5}\times0.4771 \approx 0.22\ \mathrm{min^{-1}}`} />
          </div>
        </Card>

        <Note>
          <strong>Common mistakes:</strong> using minutes in the formula but
          reporting <M tex={U.s1} />, and using <M tex="[R]_0 - [R]" /> in
          place of the ratio <M tex="[R]_0/[R]" /> in the first-order equation.
        </Note>
      </Section>

      {/* 4.4 Half-life definition */}
      <Section n={4} title="Half-life of a reaction">
        <p>
          The <strong>half-life</strong> <M tex="(t_{1/2})" /> of a reaction is
          the time in which the concentration of a reactant falls to half of its
          initial value.
        </p>
        <Formula expression="t = t_{1/2} \quad\text{when}\quad [R] = \frac{[R]_0}{2}" />
        <Note>
          It is also the time taken for the reaction to be half complete.
        </Note>
      </Section>

      {/* 4.5 Comparison */}
      <Section n={5} title="Zero order and first order compared">
        <Table
          minWidth="min-w-[560px]"
          head={["", "Zero order", "First order"]}
          rows={[
            [
              "Rate law",
              <M key="a" tex="\text{Rate} = k" />,
              <M key="b" tex="\text{Rate} = k[R]" />,
            ],
            [
              "Integrated equation",
              <M key="c" tex="[R] = [R]_0 - kt" />,
              <M key="d" tex="\ln[R] = \ln[R]_0 - kt" />,
            ],
            [
              "Unit of k",
              <M key="e" tex={U.rate} />,
              <M key="f" tex={U.s1} />,
            ],
            [
              "Straight-line plot",
              <>
                <M key="g" tex="[R]\ \text{vs}\ t" />, slope <M key="h" tex="-k" />
              </>,
              <>
                <M key="i" tex="\ln[R]\ \text{vs}\ t" />, slope <M key="j" tex="-k" />
              </>,
            ],
            [
              "Half-life",
              <M key="k" tex="t_{1/2} = \dfrac{[R]_0}{2k}" />,
              <M key="l" tex="t_{1/2} = \dfrac{0.693}{k}" />,
            ],
            [
              "Depends on [R]₀?",
              "Yes. Directly proportional.",
              "No. Independent.",
            ],
          ]}
        />
      </Section>
    </div>
  );
}