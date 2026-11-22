import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example, U } from "./topic-ui";

export default function IntegratedRateEquationsAndHalfLifeTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 4.1 Zero order */}
      <Section topic={4} n={1} title="Zero-order reactions">
        <p>
          In a zero-order reaction, the rate is{" "}
          <strong>independent of the concentration</strong> of the reactant. For
          R → P:
        </p>
        <Formula expression="\text{Rate} = -\frac{d[R]}{dt} = k[R]^{0} = k" />

        <Box title="Integrated rate equation">
          <Solution
            expression={String.raw`\begin{aligned}
d[R] &= -k\,dt \\[4pt]
\int_{[R]_0}^{[R]} d[R] &= -k\int_{0}^{t} dt \\[4pt]
[R] &= [R]_0 - kt \\[4pt]
k &= \frac{[R]_0 - [R]}{t}
\end{aligned}`}
          />
          <p className="mt-2 text-neutral-600">
            Here <M tex="[R]_0" /> is the initial concentration and{" "}
            <M tex="[R]" /> is the concentration at time <M tex="t" />.
          </p>
        </Box>

        <p>
          Comparing <M tex="[R] = -kt + [R]_0" /> with <M tex="y = mx + c" />:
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

        <Box title="Half-life of a zero-order reaction" tone="muted">
          <Solution
            expression={String.raw`\begin{aligned}
&\text{At } t = t_{1/2},\ [R] = [R]_0/2 \\[4pt]
t_{1/2} &= \frac{[R]_0 - [R]_0/2}{k} = \frac{[R]_0}{2k}
\end{aligned}`}
          />
          <p className="mt-2 text-neutral-700">
            So <M tex="t_{1/2} \propto [R]_0" />. A plot of <M tex="t_{1/2}" />{" "}
            against <M tex="[R]_0" /> is a straight line through the origin with
            slope <M tex="\tfrac{1}{2k}" />. A larger starting concentration
            takes longer to halve.
          </p>
        </Box>

        <Box title="Examples of zero-order reactions">
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>Enzyme-catalysed reactions with the substrate in large excess.</li>
            <li>
              Photochemical reaction{" "}
              <M tex="\mathrm{H_2 + Cl_2 \xrightarrow{h\nu} 2HCl}" />.
            </li>
            <li>
              Decomposition on a hot metal surface at high pressure:{" "}
              <M tex="\mathrm{NH_3 \xrightarrow{Pt} \tfrac{1}{2}N_2 + \tfrac{3}{2}H_2}" />
              , <M tex="\mathrm{N_2O}" /> on hot Pt,{" "}
              <M tex="\mathrm{2HI \xrightarrow{Au} H_2 + I_2}" />.
            </li>
            <li>
              Acid-catalysed iodination of acetone:{" "}
              <M tex="\mathrm{CH_3COCH_3 + I_2 \xrightarrow{H^+} CH_3COCH_2I + HI}" />.
            </li>
          </ul>
        </Box>

        <Note>
          Reactions on metal surfaces are zero order only when the surface is
          saturated with gas (high pressure). Then adding more gas does not
          change the rate.
        </Note>
      </Section>

      {/* 4.2 First order */}
      <Section topic={4} n={2} title="First-order reactions">
        <p>
          In a first-order reaction, the rate depends on the concentration of{" "}
          <strong>one</strong> reactant raised to the power 1. For R → P:
        </p>
        <Formula expression="\text{Rate} = -\frac{d[R]}{dt} = k[R]" />

        <Box title="Integrated rate equation">
          <Solution
            expression={String.raw`\begin{aligned}
\frac{d[R]}{[R]} &= -k\,dt \\[6pt]
\int_{[R]_0}^{[R]} \frac{d[R]}{[R]} &= -k\int_{0}^{t} dt \\[6pt]
\ln [R] &= \ln [R]_0 - kt \\[6pt]
k &= \frac{1}{t}\ln\frac{[R]_0}{[R]} = \frac{2.303}{t}\log_{10}\frac{[R]_0}{[R]}
\end{aligned}`}
          />
        </Box>

        <p>
          If <M tex="a" /> is the initial amount and <M tex="x" /> is the amount
          reacted at time <M tex="t" />, then <M tex="[R]_0 = a" /> and{" "}
          <M tex="[R] = a - x" />:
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

        <Box title="Half-life of a first-order reaction" tone="muted">
          <Solution
            expression={String.raw`t_{1/2} = \frac{2.303}{k}\log_{10}\frac{[R]_0}{[R]_0/2} = \frac{2.303}{k}\log_{10}2 = \frac{0.693}{k}`}
          />
          <p className="mt-2 text-neutral-700">
            <M tex="[R]_0" /> cancels out, so the half-life of a first-order
            reaction is <strong>independent of the initial concentration</strong>.
            Every half-life removes half of what is left.
          </p>
        </Box>

        <Box title="Examples of first-order reactions">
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
        </Box>
      </Section>

      {/* 4.3 Useful results */}
      <Section topic={4} n={3} title="Useful results for first-order reactions">
        <p>
          If a fraction <M tex="f" /> has reacted, then{" "}
          <M tex="[R] = [R]_0(1 - f)" />, so the time to complete that fraction
          is:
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
          <Box title="Result 1: t₃/₄ = 2 × t½" tone="muted">
            <p className="text-neutral-700">
              When 3/4 has reacted, <M tex="[R] = [R]_0/4" />. Since{" "}
              <M tex="\log 4 = 2\log 2" />:
            </p>
            <div className="mt-2">
              <Solution expression="t_{3/4} = \frac{2.303}{k}\log 4 = 2\times\frac{2.303}{k}\log 2 = 2\,t_{1/2}" />
            </div>
          </Box>
          <Box title="Result 2: t₉₉% = 2 × t₉₀%" tone="muted">
            <p className="text-neutral-700">
              Remaining is 1/100 for 99% and 1/10 for 90%. Since{" "}
              <M tex="\log 100 = 2\log 10" />:
            </p>
            <div className="mt-2">
              <Solution expression="t_{99\%} = \frac{2.303}{k}\log 100 = 2\times\frac{2.303}{k}\log 10 = 2\,t_{90\%}" />
            </div>
          </Box>
        </div>

        <div className="grid gap-3 lg:grid-cols-3">
          <Example
            title="Example: 3/4th life"
            problem={
              <>
                <M tex={String.raw`k = 2.54\times10^{-3}\ ${U.s1}`} />. Find the
                3/4th life (<M tex="\log 4 = 0.6020" />).
              </>
            }
            solution={String.raw`t_{3/4} = \frac{2.303\times0.6020}{2.54\times10^{-3}} \approx 546\ \mathrm{s}`}
          />
          <Example
            title="Example: fraction left"
            problem={
              <>
                <M tex="t_{1/2} = 10\ \mathrm{min}" />. Find <M tex="k" /> and the
                fraction left after 1 hour.
              </>
            }
            solution={String.raw`\begin{aligned}
k &= \frac{0.693}{10} = 0.0693\ ${U.min1} \\[4pt]
n &= \frac{60}{10} = 6 \Rightarrow \frac{[R]}{[R]_0} = \left(\tfrac{1}{2}\right)^{6} = \tfrac{1}{64}
\end{aligned}`}
          />
          <Example
            title="Example: k from concentrations"
            problem={
              <>
                Concentration falls from 0.6 to 0.2 mol L⁻¹ in 5 min. Find{" "}
                <M tex="k" /> (<M tex="\log 3 = 0.4771" />).
              </>
            }
            solution={String.raw`k = \frac{2.303}{5}\log\frac{0.6}{0.2} = \frac{2.303\times0.4771}{5} \approx 0.22\ ${U.min1}`}
          />
        </div>

        <Note>
          <strong>Common mistakes:</strong> using minutes in the formula but
          reporting <M tex={U.s1} />, and using <M tex="[R]_0 - [R]" /> in place
          of the ratio <M tex="[R]_0/[R]" /> in the first-order equation.
        </Note>
      </Section>

      {/* 4.4 */}
      <Section topic={4} n={4} title="Half-life of a reaction">
        <p>
          The <strong>half-life</strong> <M tex="(t_{1/2})" /> of a reaction is
          the time in which the concentration of a reactant falls to half of its
          initial value.
        </p>
        <Formula expression="t = t_{1/2} \quad\text{when}\quad [R] = \frac{[R]_0}{2}" />
        <Note>It is also the time taken for the reaction to be half complete.</Note>
      </Section>

      {/* 4.5 */}
      <Section topic={4} n={5} title="Zero order and first order compared">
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
            ["Unit of k", <M key="e" tex={U.rate} />, <M key="f" tex={U.s1} />],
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
            ["Depends on [R]₀?", "Yes. Directly proportional.", "No. Independent."],
          ]}
        />
      </Section>
    </div>
  );
}