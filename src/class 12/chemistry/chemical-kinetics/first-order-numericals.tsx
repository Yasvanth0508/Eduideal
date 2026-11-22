import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example, U } from "./topic-ui";

export default function FirstOrderNumericalsTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 5.1 */}
      <Section topic={5} n={1} title="Formula toolkit">
        <p>
          Almost every first-order numerical uses one of these four relations.
          Pick the one that matches what is given.
        </p>

        <Table
          minWidth="min-w-[560px]"
          head={["Use", "Formula", "When to use it"]}
          rows={[
            [
              "Rate constant",
              <M key="a" tex="k = \dfrac{2.303}{t}\log_{10}\dfrac{[R]_0}{[R]}" />,
              "Concentrations (or % reacted) at a given time are known.",
            ],
            [
              "Half-life",
              <M key="b" tex="t_{1/2} = \dfrac{0.693}{k}" />,
              "Converting between k and t½.",
            ],
            [
              "Fraction left",
              <M key="c" tex="\dfrac{[R]}{[R]_0} = \left(\dfrac{1}{2}\right)^{n},\quad n = \dfrac{t}{t_{1/2}}" />,
              "Time is a number of half-lives.",
            ],
            [
              "Time for fraction f",
              <M key="d" tex="t = \dfrac{2.303}{k}\log_{10}\dfrac{1}{1-f}" />,
              "Time to complete 75%, 90%, 99% and so on.",
            ],
          ]}
        />

        <Note>
          <strong>Quick path:</strong> if k is not given, find it first from the
          data (or from <M tex="t_{1/2}" />), then answer what is asked. Keep the
          same time unit all the way through.
        </Note>
      </Section>

      {/* 5.2 */}
      <Section topic={5} n={2} title="Setting up and solving problems">
        <p>
          Convert the wording of the problem into <M tex="[R]_0" /> and{" "}
          <M tex="[R]" /> (that is, <M tex="a" /> and <M tex="a-x" />) before
          using any formula.
        </p>

        <Table
          minWidth="min-w-[480px]"
          head={["Problem says", "Take [R]₀ = a", "Take [R] = a − x"]}
          rows={[
            ["30% decomposed", <M key="a" tex="100" />, <M key="b" tex="100 - 30 = 70" />],
            ["75% complete", <M key="c" tex="100" />, <M key="d" tex="25" />],
            ["10% remains", <M key="e" tex="100" />, <M key="f" tex="10" />],
            ["Falls from 0.6 to 0.2 mol L⁻¹", <M key="g" tex="0.6" />, <M key="h" tex="0.2" />],
          ]}
        />

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example 1: k from percent reacted"
            problem={
              <>
                A first-order reaction is 30% complete in 40 minutes. Find{" "}
                <M tex="t_{1/2}" />.
              </>
            }
            solution={String.raw`\begin{aligned}
k &= \frac{2.303}{40}\log\frac{100}{70} = \frac{2.303\times0.1549}{40} \approx 8.9\times10^{-3}\ ${U.min1} \\[6pt]
t_{1/2} &= \frac{0.693}{k} = \frac{0.693}{8.9\times10^{-3}} \approx 78\ \mathrm{min}
\end{aligned}`}
          />

          <Example
            title="Example 2: time for 90% from the half-life"
            problem="A first-order reaction takes 30 minutes for 50% completion. Find the time for 90% completion."
            solution={String.raw`\begin{aligned}
k &= \frac{0.693}{30} = 0.0231\ ${U.min1} \\[6pt]
t_{90\%} &= \frac{2.303}{0.0231}\log\frac{100}{10} \approx 99.7\ \mathrm{min}
\end{aligned}`}
          />

          <Example
            title="Example 3: half-life from percent reacted"
            problem={
              <>
                A first-order reaction takes 10 minutes for 25% decomposition.
                Find <M tex="t_{1/2}" /> (
                <M tex="\log 3 = 0.4771,\ \log 4 = 0.6021" />).
              </>
            }
            solution={String.raw`\begin{aligned}
k &= \frac{2.303}{10}\log\frac{100}{75} = 0.2303\,(\log 4 - \log 3) \\[2pt]
  &= 0.2303\times0.1250 \approx 0.0288\ ${U.min1} \\[6pt]
t_{1/2} &= \frac{0.693}{0.0288} \approx 24.1\ \mathrm{min}
\end{aligned}`}
          />

          <Example
            title="Example 4: time for given percentages"
            problem={
              <>
                <M tex={String.raw`k = 1.06\times10^{-3}\ ${U.min1}`} />. How long
                for (i) 15% and (ii) 85% to decompose?
              </>
            }
            solution={String.raw`\begin{aligned}
\text{(i)}\ \ t &= \frac{2.303}{1.06\times10^{-3}}\log\frac{100}{85} = 2173\times0.0706 \approx 153\ \mathrm{min} \\[6pt]
\text{(ii)}\ \ t &= \frac{2.303}{1.06\times10^{-3}}\log\frac{100}{15} = 2173\times0.8239 \approx 1790\ \mathrm{min}
\end{aligned}`}
          />

          <Example
            wide
            title="Example 5: k, later concentration, initial rate and time"
            problem={
              <>
                <M tex="\mathrm{2N_2O_5 \longrightarrow 4NO_2 + O_2}" /> is first
                order at 40 °C. Find (i) k, (ii) [N₂O₅] after 100 min, (iii) the
                initial rate, (iv) the time to reach 0.350 M.
              </>
            }
            extra={
              <Table
                minWidth="min-w-[420px]"
                head={["Time (min)", "0", "20", "40", "60", "80"]}
                rows={[["[N₂O₅] (M)", "0.400", "0.289", "0.209", "0.151", "0.109"]]}
              />
            }
            solution={String.raw`\begin{aligned}
\text{(i)}\ \ k &= \frac{2.303}{20}\log\frac{0.400}{0.289} = \frac{2.303\times0.1412}{20} \approx 1.63\times10^{-2}\ ${U.min1} \\[6pt]
\text{(ii)}\ \ \log\frac{0.400}{[R]} &= \frac{kt}{2.303} = \frac{1.63\times10^{-2}\times100}{2.303} = 0.708 \Rightarrow [R] \approx 0.079\ \mathrm{M} \\[6pt]
\text{(iii)}\ \ \text{Initial rate} &= k[R]_0 = 1.63\times10^{-2}\times0.400 \approx 6.5\times10^{-3}\ ${U.rateMin} \\[6pt]
\text{(iv)}\ \ t &= \frac{2.303}{1.63\times10^{-2}}\log\frac{0.400}{0.350} = 141.3\times0.0580 \approx 8.2\ \mathrm{min}
\end{aligned}`}
            note={
              <>
                Part (iii) is the rate of disappearance of{" "}
                <M tex="\mathrm{N_2O_5}" />. The rate of reaction is half of
                this, because the coefficient of <M tex="\mathrm{N_2O_5}" /> is 2.
              </>
            }
          />

          <Example
            title="Example 6: k and time to a final amount"
            problem={
              <>
                A first-order decomposition takes 15 minutes for 20% to react.
                Find (i) <M tex="k" /> and (ii) the time when 10% remains.
              </>
            }
            solution={String.raw`\begin{aligned}
\text{(i)}\ \ k &= \frac{2.303}{15}\log\frac{100}{80} = 0.1535\times0.0969 \approx 1.49\times10^{-2}\ ${U.min1} \\[6pt]
\text{(ii)}\ \ t &= \frac{2.303}{1.49\times10^{-2}}\log\frac{100}{10} \approx 155\ \mathrm{min}
\end{aligned}`}
          />

          <Example
            title="Example 7: percentage reacted from the half-life"
            problem={
              <>
                <M tex="t_{1/2} = 5\times10^{4}\ \mathrm{s}" />. What percentage
                reacts in 20 hours?
              </>
            }
            solution={String.raw`\begin{aligned}
t &= 20\times3600 = 7.2\times10^{4}\ \mathrm{s} \\[2pt]
n &= \frac{7.2\times10^{4}}{5\times10^{4}} = 1.44 \\[2pt]
\frac{[R]}{[R]_0} &= \left(\tfrac{1}{2}\right)^{1.44} \approx 0.369 \Rightarrow \text{reacted} \approx 63\%
\end{aligned}`}
          />
        </div>
      </Section>

      {/* 5.3 */}
      <Section topic={5} n={3} title="Gas-phase reactions from total pressure">
        <p>
          For gases, the data is often given as total pressure at constant volume
          and temperature. Pressure is proportional to concentration, so it can
          replace concentration in the first-order equation. The total pressure
          changes during the reaction, so first find the pressure of the
          reactant.
        </p>

        <Box title="Derivation for A(g) → B(g) + C(g)">
          <div className="grid gap-3 md:grid-cols-[auto_1fr]">
            <Solution
              expression={String.raw`\begin{array}{lccc}
 & \mathrm{A} & \mathrm{B} & \mathrm{C} \\
t = 0 & P_0 & 0 & 0 \\
t & P_0 - x & x & x
\end{array}`}
            />
            <Solution
              expression={String.raw`\begin{aligned}
P_t &= (P_0 - x) + x + x = P_0 + x \Rightarrow x = P_t - P_0 \\[4pt]
p_A &= P_0 - x = 2P_0 - P_t \\[4pt]
k &= \frac{2.303}{t}\log\frac{P_0}{p_A} = \frac{2.303}{t}\log\frac{P_0}{2P_0 - P_t}
\end{aligned}`}
            />
          </div>
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example 8: C₂H₅Cl decomposition"
            problem={
              <>
                <M tex="\mathrm{C_2H_5Cl \to C_2H_4 + HCl}" />. Total pressure is
                0.30 atm at <M tex="t=0" /> and 0.50 atm at 300 s. Find{" "}
                <M tex="k" /> (<M tex="\log 3 = 0.4771" />).
              </>
            }
            solution={String.raw`\begin{aligned}
p_A &= 2(0.30) - 0.50 = 0.10\ \text{atm} \\[4pt]
k &= \frac{2.303}{300}\log\frac{0.30}{0.10} = \frac{2.303\times0.4771}{300} \approx 3.66\times10^{-3}\ ${U.s1}
\end{aligned}`}
          />

          <Example
            title="Example 9: SO₂Cl₂ decomposition"
            problem={
              <>
                <M tex="\mathrm{SO_2Cl_2 \to SO_2 + Cl_2}" />. Total pressure is
                0.4 atm at <M tex="t=0" /> and 0.7 atm at 100 s. Find{" "}
                <M tex="k" /> (<M tex="\log 4 = 0.6021" />).
              </>
            }
            solution={String.raw`\begin{aligned}
p_A &= 2(0.4) - 0.7 = 0.1\ \text{atm} \\[4pt]
k &= \frac{2.303}{100}\log\frac{0.4}{0.1} = \frac{2.303\times0.6021}{100} \approx 1.39\times10^{-2}\ ${U.s1}
\end{aligned}`}
          />
        </div>

        <Note>
          <strong>Do not use</strong> <M tex="P_t" /> directly in the log term.
          The formula <M tex="p_A = 2P_0 - P_t" /> applies only when one molecule
          gives two (A → B + C) and only A is present at the start. For other
          stoichiometries, rework the table before writing <M tex="p_A" />.
        </Note>
      </Section>

      {/* 5.4 */}
      <Section topic={5} n={4} title="Radioactive decay and carbon dating">
        <p>
          Radioactive decay is a first-order process. The activity (or the
          amount of the isotope) plays the role of concentration. Use{" "}
          <M tex="t_{1/2}" /> to get <M tex="k" />, then use the ratio of
          activities.
        </p>
        <Formula expression="k = \frac{0.693}{t_{1/2}}, \qquad t = \frac{2.303}{k}\log\frac{A_0}{A}" />

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            title="Example 10: age of a wooden artifact"
            problem={
              <>
                The half-life of <M tex="{}^{14}\mathrm{C}" /> is 5730 years. A
                wooden artifact has 80% of the <M tex="{}^{14}\mathrm{C}" />{" "}
                activity of living trees. Find its age.
              </>
            }
            solution={String.raw`\begin{aligned}
k &= \frac{0.693}{5730} = 1.21\times10^{-4}\ \mathrm{yr^{-1}} \\[6pt]
t &= \frac{2.303}{1.21\times10^{-4}}\log\frac{100}{80} = \frac{2.303\times0.0969}{1.21\times10^{-4}} \approx 1845\ \text{years}
\end{aligned}`}
          />
          <div className="flex items-center">
            <Note>
              Living trees are taken as 100% activity. A sample with 80% activity
              means <M tex="A_0 = 100" /> and <M tex="A = 80" />. Do not use 20%.
            </Note>
          </div>
        </div>
      </Section>

      {/* 5.5 */}
      <Section topic={5} n={5} title="Common pitfalls">
        <Table
          minWidth="min-w-[560px]"
          head={["Pitfall", "What to do"]}
          rows={[
            [
              "Mixing time units",
              <>
                Convert hours and minutes to the unit of <M key="a" tex="k" />{" "}
                first. For example, 20 h = 72 000 s, and 3 h = 180 min.
              </>,
            ],
            [
              "Percent used as a − x",
              <>
                &ldquo;30% decomposed&rdquo; means <M key="b" tex="a - x = 70" />,
                not 30. Check which part is left.
              </>,
            ],
            [
              "Unit of k tied to time unit",
              <>
                If you used minutes, <M key="c" tex="k" /> is in{" "}
                <M key="d" tex={U.min1} />. Convert to <M key="e" tex={U.s1} />{" "}
                only if asked, by dividing by 60.
              </>,
            ],
            [
              "Rate of reaction vs rate of disappearance",
              <>
                They differ by the coefficient. For{" "}
                <M key="f" tex="\mathrm{2N_2O_5 \to 4NO_2 + O_2}" />, the rate of
                reaction is half of <M key="g" tex="-d[\mathrm{N_2O_5}]/dt" />.
                Read what is asked.
              </>,
            ],
            [
              "Logs",
              <>
                Use <M key="h" tex="\log_{10}" /> with 2.303, or <M key="i" tex="\ln" />{" "}
                without it. Do not mix them.
              </>,
            ],
          ]}
        />
      </Section>
    </div>
  );
}