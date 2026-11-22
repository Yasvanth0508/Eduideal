import React from "react";
import { Section, M, Formula, Solution, Note, Table, Box, Example, U } from "./topic-ui";

export default function FindingOrderAndRateLawFromDataTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 3.1 */}
      <Section topic={3} n={1} title="Effect of changing concentration on the rate">
        <p>
          If <M tex="\text{Rate} \propto [A]^{n}" />, then multiplying{" "}
          <M tex="[A]" /> by a factor <M tex="f" /> multiplies the rate by{" "}
          <M tex="f^{\,n}" />.
        </p>
        <Formula expression="\frac{\text{Rate}_2}{\text{Rate}_1} = \left(\frac{[A]_2}{[A]_1}\right)^{n} = f^{\,n}" />

        <Table
          minWidth="min-w-[480px]"
          head={["Order (n)", "Concentration doubled", "Concentration tripled", "Concentration halved"]}
          rows={[
            [
              "0 (zero)",
              <M key="a1" tex="2^{0} = 1" />,
              <M key="a2" tex="3^{0} = 1" />,
              <M key="a3" tex="(\tfrac{1}{2})^{0} = 1" />,
            ],
            [
              "1 (first)",
              <M key="b1" tex="2^{1} = 2" />,
              <M key="b2" tex="3^{1} = 3" />,
              <M key="b3" tex="(\tfrac{1}{2})^{1} = \tfrac{1}{2}" />,
            ],
            [
              "2 (second)",
              <M key="c1" tex="2^{2} = 4" />,
              <M key="c2" tex="3^{2} = 9" />,
              <M key="c3" tex="(\tfrac{1}{2})^{2} = \tfrac{1}{4}" />,
            ],
            [
              "3 (third)",
              <M key="d1" tex="2^{3} = 8" />,
              <M key="d2" tex="3^{3} = 27" />,
              <M key="d3" tex="(\tfrac{1}{2})^{3} = \tfrac{1}{8}" />,
            ],
          ]}
        />

        <Note>
          For a second-order reaction, doubling the concentration makes the rate
          4 times, and halving it makes the rate one-fourth.
        </Note>
      </Section>

      {/* 3.2 */}
      <Section topic={3} n={2} title="Method of initial rates">
        <p>
          Given the rates measured in several experiments, we can find the order
          with respect to each reactant. Assume{" "}
          <M tex="\text{Rate} = k[A]^{m}[B]^{n}" /> and follow these steps.
        </p>

        <Box title="Steps">
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>
              Pick two experiments in which <strong>only one</strong>{" "}
              concentration changes.
            </li>
            <li>
              Divide the larger rate by the smaller rate. The constant{" "}
              <M tex="k" /> and the unchanged concentration cancel.
            </li>
            <li>Solve for the exponent of the changed reactant.</li>
            <li>Repeat for the other reactant.</li>
            <li>
              Add the exponents to get the overall order, then find{" "}
              <M tex="k" /> from any one experiment.
            </li>
            <li>Check the rate law against a different experiment.</li>
          </ol>
        </Box>

        <div className="grid gap-3 lg:grid-cols-2">
          <Example
            wide
            title="Example 1: two reactants"
            problem={
              <>
                For <M tex="\mathrm{2A + B \longrightarrow C + D}" />, the initial
                rate of formation of D is given below. Find the rate law, k, and
                the rate when <M tex="[A] = 0.5\ \mathrm{M}" /> and{" "}
                <M tex="[B] = 0.2\ \mathrm{M}" />.
              </>
            }
            extra={
              <Table
                minWidth="min-w-[460px]"
                head={["Exp.", "[A] (M)", "[B] (M)", "Initial rate (M min⁻¹)"]}
                rows={[
                  ["1", "0.1", "0.1", <M key="r1" tex="6.0\times10^{-3}" />],
                  ["2", "0.3", "0.2", <M key="r2" tex="7.2\times10^{-2}" />],
                  ["3", "0.3", "0.4", <M key="r3" tex="2.88\times10^{-1}" />],
                  ["4", "0.4", "0.1", <M key="r4" tex="2.40\times10^{-2}" />],
                ]}
              />
            }
            solution={String.raw`\begin{aligned}
\text{Order in A (Exp. 1, 4):}\ \ & \frac{2.40\times10^{-2}}{6.0\times10^{-3}} = 4 = \left(\frac{0.4}{0.1}\right)^{m} = 4^{m} \Rightarrow m = 1 \\[8pt]
\text{Order in B (Exp. 2, 3):}\ \ & \frac{2.88\times10^{-1}}{7.2\times10^{-2}} = 4 = \left(\frac{0.4}{0.2}\right)^{n} = 2^{n} \Rightarrow n = 2 \\[8pt]
\text{Rate law:}\ \ & \text{Rate} = k[A][B]^{2}, \quad \text{overall order} = 3 \\[8pt]
k &= \frac{6.0\times10^{-3}}{(0.1)(0.1)^{2}} = 6.0\ \mathrm{L^{2}\,mol^{-2}\,min^{-1}} \\[8pt]
\text{Rate} &= 6.0\,(0.5)(0.2)^{2} = 0.12\ ${U.rateMin.replace("mol\\,L^{-1}", "M").replace("\\,min", "\\,min")}
\end{aligned}`}
          />

          <Example
            wide
            title="Example 2: rate law, k and a missing rate"
            problem={
              <>
                For <M tex="\mathrm{2NO + Cl_2 \longrightarrow 2NOCl}" /> at
                263 K, the rate is the initial rate of disappearance of{" "}
                <M tex="\mathrm{Cl_2}" />.
              </>
            }
            extra={
              <Table
                minWidth="min-w-[460px]"
                head={["Exp.", "[NO] (M)", "[Cl₂] (M)", "Initial rate (M min⁻¹)"]}
                rows={[
                  ["1", "0.15", "0.15", "0.60"],
                  ["2", "0.15", "0.30", "1.20"],
                  ["3", "0.30", "0.15", "2.40"],
                  ["4", "0.25", "0.25", "?"],
                ]}
              />
            }
            solution={String.raw`\begin{aligned}
\text{Exp. 1, 2:}\ \ & [\mathrm{Cl_2}] \text{ doubles, rate doubles } (2^{1}) \Rightarrow \text{order in Cl}_2 = 1 \\[6pt]
\text{Exp. 1, 3:}\ \ & [\mathrm{NO}] \text{ doubles, rate becomes 4 times } (2^{2}) \Rightarrow \text{order in NO} = 2 \\[6pt]
\text{Rate law:}\ \ & \text{Rate} = k[\mathrm{NO}]^{2}[\mathrm{Cl_2}] \\[6pt]
k &= \frac{0.60}{(0.15)^{2}(0.15)} \approx 177.8\ \mathrm{M^{-2}\,min^{-1}} \\[6pt]
\text{Exp. 4:}\ \ & \text{Rate} = 177.8\,(0.25)^{2}(0.25) \approx 2.78\ \mathrm{M\,min^{-1}}
\end{aligned}`}
          />
        </div>

        <Note>
          <strong>Common mistakes:</strong> comparing two experiments in which
          both concentrations change, taking the ratio of rates and of
          concentrations in different orders, and giving <M tex="k" /> without its
          unit.
        </Note>
      </Section>

      {/* 3.3 */}
      <Section topic={3} n={3} title="Order from the unit of k">
        <p>
          The unit of <M tex="k" /> is{" "}
          <M tex={String.raw`(${U.conc})^{\,1-n}\,${U.s1}`} />, so the power of
          the concentration unit tells us the order.
        </p>

        <Table
          minWidth="min-w-[480px]"
          head={["Unit of k", "Power of concentration (1 − n)", "Order (n)"]}
          rows={[
            [<M key="a" tex={U.rate} />, <M key="b" tex="1" />, "0 (zero order)"],
            [<M key="c" tex={U.s1} />, <M key="d" tex="0" />, "1 (first order)"],
            [<M key="e" tex={U.secondOrder} />, <M key="f" tex="-1" />, "2 (second order)"],
            [
              <M key="g" tex={String.raw`\mathrm{L^{2}\,mol^{-2}\,s^{-1}}`} />,
              <M key="h" tex="-2" />,
              "3 (third order)",
            ],
          ]}
        />

        <Note>
          <strong>Examples:</strong> <M tex={String.raw`k = 3\times10^{-4}\ ${U.s1}`} />{" "}
          is first order. <M tex={String.raw`k = 2.3\times10^{-5}\ ${U.secondOrder}`} />{" "}
          is second order. A unit of <M tex="\mathrm{L^{-1}\,mol\,s^{-1}}" /> is
          the same as <M tex={U.rate} />, so it is zero order. Only the power of
          the concentration unit matters, not the time unit.
        </Note>
      </Section>

      {/* 3.4 */}
      <Section topic={3} n={4} title="Writing the rate equation from a description">
        <p>
          If the order with respect to each reactant is given, write the rate law
          directly. The overall order is the sum of the powers.
        </p>

        <Table
          minWidth="min-w-[480px]"
          head={["Description", "Rate law", "Overall order"]}
          rows={[
            [
              "First order in A, second order in B",
              <M key="a" tex="\text{Rate} = k[A][B]^{2}" />,
              "3",
            ],
            [
              "Second order in A, first order in B",
              <M key="b" tex="\text{Rate} = k[A]^{2}[B]" />,
              "3",
            ],
            [
              "Order ½ in A, second order in B",
              <M key="c" tex="\text{Rate} = k[A]^{1/2}[B]^{2}" />,
              "2.5",
            ],
            [
              "First order in Cl₂, second order in NO",
              <M key="d" tex="\text{Rate} = k[\mathrm{Cl_2}][\mathrm{NO}]^{2}" />,
              "3",
            ],
          ]}
        />

        <p>
          When several concentrations change, multiply the factors:
        </p>
        <Formula expression="\frac{\text{Rate}_{\text{new}}}{\text{Rate}_{\text{old}}} = f_A^{\,x} \times f_B^{\,y}" />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Rate = k[A]²[B]" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="[A]" /> tripled: <M tex="3^{2} = 9" /> times.
              </li>
              <li>
                Both doubled: <M tex="2^{2}\times 2^{1} = 8" /> times.
              </li>
            </ul>
          </Box>
          <Box title="Rate = k[A][B]²" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="[B]" /> tripled: <M tex="3^{2} = 9" /> times.
              </li>
              <li>
                Both doubled: <M tex="2^{1}\times 2^{2} = 8" /> times.
              </li>
            </ul>
          </Box>
        </div>
      </Section>

      {/* 3.5 */}
      <Section topic={3} n={5} title="Quick check when one reactant is involved">
        <p>
          When the rate depends on a single reactant, work out the rate divided
          by a power of the concentration for each experiment. The ratio that
          stays constant gives the order.
        </p>

        <Table
          minWidth="min-w-[420px]"
          head={["If this stays constant", "Order", "Rate law"]}
          rows={[
            [<M key="a" tex="\text{Rate}" />, "0", <M key="b" tex="\text{Rate} = k" />],
            [<M key="c" tex="\text{Rate}\,/\,[A]" />, "1", <M key="d" tex="\text{Rate} = k[A]" />],
            [<M key="e" tex="\text{Rate}\,/\,[A]^{2}" />, "2", <M key="f" tex="\text{Rate} = k[A]^{2}" />],
          ]}
        />

        <Example
          wide
          title="Example 3: decomposition of N₂O₅ at 298 K"
          problem="Find the order, the rate constant and the rate law."
          extra={
            <Table
              minWidth="min-w-[480px]"
              head={["Exp.", "[N₂O₅] (mol L⁻¹)", "Rate (mol L⁻¹ min⁻¹)", "Rate / [N₂O₅] (min⁻¹)"]}
              rows={[
                [
                  "1",
                  <M key="a1" tex="1.13\times10^{-2}" />,
                  <M key="b1" tex="34\times10^{-5}" />,
                  <M key="c1" tex="3.01\times10^{-2}" />,
                ],
                [
                  "2",
                  <M key="a2" tex="0.84\times10^{-2}" />,
                  <M key="b2" tex="25\times10^{-5}" />,
                  <M key="c2" tex="2.98\times10^{-2}" />,
                ],
                [
                  "3",
                  <M key="a3" tex="0.62\times10^{-2}" />,
                  <M key="b3" tex="18\times10^{-5}" />,
                  <M key="c3" tex="2.90\times10^{-2}" />,
                ],
              ]}
            />
          }
          solution={String.raw`\begin{aligned}
&\text{Rate}/[\mathrm{N_2O_5}] \text{ is nearly constant} \Rightarrow \text{first order} \\[6pt]
&k \approx 3.0\times10^{-2}\ ${U.min1} \\[6pt]
&\text{Rate} = k[\mathrm{N_2O_5}]
\end{aligned}`}
        />

        <Note>
          Measured data always has small errors, so the ratio is only{" "}
          <em>nearly</em> constant. Round it to the nearest whole-number order.
        </Note>
      </Section>
    </div>
  );
}