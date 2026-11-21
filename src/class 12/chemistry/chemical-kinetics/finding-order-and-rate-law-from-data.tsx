import React from "react";
import { MathFormula } from "@/components/ui/math-formula";

const TOPIC_ID = "chem-c03-t03";

/* Reusable unit strings (LaTeX) */
const U = {
  rate: String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`,
  conc: String.raw`\mathrm{mol\,L^{-1}}`,
  s1: String.raw`\mathrm{s^{-1}}`,
  secondOrder: String.raw`\mathrm{L\,mol^{-1}\,s^{-1}}`,
  rateMin: String.raw`\mathrm{M\,min^{-1}}`,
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
        <span className="mr-2 tabular-nums text-[#C0222E]">3.{n}</span>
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

export default function FindingOrderAndRateLawFromDataTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 3.1 Effect of changing concentration */}
      <Section n={1} title="Effect of changing concentration on the rate">
        <p>
          If the rate depends on a reactant as <M tex="\text{Rate} \propto [A]^{n}" />,
          then multiplying <M tex="[A]" /> by a factor <M tex="f" /> multiplies
          the rate by <M tex="f^{\,n}" />.
        </p>
        <Formula expression="\frac{\text{Rate}_2}{\text{Rate}_1} = \left(\frac{[A]_2}{[A]_1}\right)^{n} = f^{\,n}" />

        <Table
          minWidth="min-w-[480px]"
          head={["Order (n)", "Concentration doubled", "Concentration tripled", "Concentration halved"]}
          rows={[
            [
              "0 (zero)",
              <M key="a" tex="2^{0} = 1" />,
              <M key="b" tex="3^{0} = 1" />,
              <M key="c" tex="(\tfrac{1}{2})^{0} = 1" />,
            ],
            [
              "1 (first)",
              <M key="a" tex="2^{1} = 2" />,
              <M key="b" tex="3^{1} = 3" />,
              <M key="c" tex="(\tfrac{1}{2})^{1} = \tfrac{1}{2}" />,
            ],
            [
              "2 (second)",
              <M key="a" tex="2^{2} = 4" />,
              <M key="b" tex="3^{2} = 9" />,
              <M key="c" tex="(\tfrac{1}{2})^{2} = \tfrac{1}{4}" />,
            ],
            [
              "3 (third)",
              <M key="a" tex="2^{3} = 8" />,
              <M key="b" tex="3^{3} = 27" />,
              <M key="c" tex="(\tfrac{1}{2})^{3} = \tfrac{1}{8}" />,
            ],
          ]}
        />

        <Note>
          <strong>Board example:</strong> for a second-order reaction, doubling
          the concentration makes the rate 4 times, and halving it makes the rate
          one-fourth.
        </Note>
      </Section>

      {/* 3.2 Method of initial rates */}
      <Section n={2} title="Method of initial rates">
        <p>
          Given the rates measured in several experiments, we can find the order
          with respect to each reactant. Assume{" "}
          <M tex="\text{Rate} = k[A]^{m}[B]^{n}" /> and follow these steps.
        </p>

        <Card title="Steps">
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
        </Card>

        {/* Worked example 1 */}
        <Card title="Worked example 1: two reactants">
          <p className="text-neutral-700">
            For <M tex="\mathrm{2A + B \longrightarrow C + D}" />, the initial
            rate of formation of D is:
          </p>
          <div className="my-3">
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
          </div>

          <p className="text-neutral-700">
            <strong>Order in A.</strong> Experiments 1 and 4 have the same{" "}
            <M tex="[B]" />:
          </p>
          <div className="my-2">
            <Formula expression="\frac{\text{Rate}_4}{\text{Rate}_1} = \frac{2.40\times10^{-2}}{6.0\times10^{-3}} = 4 = \left(\frac{0.4}{0.1}\right)^{m} = 4^{m} \;\Rightarrow\; m = 1" />
          </div>

          <p className="text-neutral-700">
            <strong>Order in B.</strong> Experiments 2 and 3 have the same{" "}
            <M tex="[A]" />:
          </p>
          <div className="my-2">
            <Formula expression="\frac{\text{Rate}_3}{\text{Rate}_2} = \frac{2.88\times10^{-1}}{7.2\times10^{-2}} = 4 = \left(\frac{0.4}{0.2}\right)^{n} = 2^{n} \;\Rightarrow\; n = 2" />
          </div>

          <p className="text-neutral-700">
            <strong>Rate law:</strong> <M tex="\text{Rate} = k[A][B]^{2}" />, so
            the overall order is 3.
          </p>
          <div className="my-2">
            <Formula expression={String.raw`k = \frac{\text{Rate}}{[A][B]^{2}} = \frac{6.0\times10^{-3}}{(0.1)(0.1)^{2}} = 6.0\ \mathrm{L^{2}\,mol^{-2}\,min^{-1}}`} />
          </div>

          <p className="text-neutral-700">
            <strong>Rate at [A] = 0.5 M and [B] = 0.2 M:</strong>
          </p>
          <div className="mt-2">
            <Formula expression={String.raw`\text{Rate} = 6.0\,(0.5)(0.2)^{2} = 0.12\ ${U.rateMin}`} />
          </div>
        </Card>

        {/* Worked example 2 */}
        <Card title="Worked example 2: rate law, k and a missing rate">
          <p className="text-neutral-700">
            For <M tex="\mathrm{2NO + Cl_2 \longrightarrow 2NOCl}" /> at 263 K,
            the rate is the initial rate of disappearance of{" "}
            <M tex="\mathrm{Cl_2}" />:
          </p>
          <div className="my-3">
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
          </div>
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Exp. 1 and 2:</strong> <M tex="[\mathrm{NO}]" /> is
              constant, <M tex="[\mathrm{Cl_2}]" /> doubles and the rate doubles
              (<M tex="2^{1}" />). So the order in{" "}
              <M tex="\mathrm{Cl_2}" /> is 1.
            </li>
            <li>
              <strong>Exp. 1 and 3:</strong> <M tex="[\mathrm{Cl_2}]" /> is
              constant, <M tex="[\mathrm{NO}]" /> doubles and the rate becomes 4
              times (<M tex="2^{2}" />). So the order in{" "}
              <M tex="\mathrm{NO}" /> is 2.
            </li>
          </ul>
          <div className="my-3">
            <Formula expression="\text{Rate} = k\,[\mathrm{NO}]^{2}\,[\mathrm{Cl_2}]" />
          </div>
          <div className="space-y-2">
            <Formula expression={String.raw`k = \frac{0.60}{(0.15)^{2}(0.15)} \approx 177.8\ \mathrm{M^{-2}\,min^{-1}}`} />
            <Formula expression={String.raw`\text{Exp. 4: } \text{Rate} = 177.8\,(0.25)^{2}(0.25) \approx 2.78\ ${U.rateMin}`} />
          </div>
        </Card>

        <Note>
          <strong>Common mistakes:</strong> comparing two experiments in which
          both concentrations change, forgetting to take the ratio of rates and
          concentrations in the same order, and giving <M tex="k" /> without
          its unit.
        </Note>
      </Section>

      {/* 3.3 Order from units of k */}
      <Section n={3} title="Order from the unit of k">
        <p>
          From Topic 2, the unit of <M tex="k" /> is{" "}
          <M tex={String.raw`(${U.conc})^{\,1-n}\,${U.s1}`} />. So the power of
          the concentration unit tells us the order.
        </p>

        <Table
          minWidth="min-w-[480px]"
          head={["Unit of k", "Power of concentration (1 − n)", "Order (n)"]}
          rows={[
            [
              <M key="a" tex={U.rate} />,
              <M key="b" tex="1" />,
              "0 (zero order)",
            ],
            [
              <M key="c" tex={U.s1} />,
              <M key="d" tex="0" />,
              "1 (first order)",
            ],
            [
              <M key="e" tex={U.secondOrder} />,
              <M key="f" tex="-1" />,
              "2 (second order)",
            ],
            [
              <M key="g" tex={String.raw`\mathrm{L^{2}\,mol^{-2}\,s^{-1}}`} />,
              <M key="h" tex="-2" />,
              "3 (third order)",
            ],
          ]}
        />

        <Note>
          <strong>Board questions:</strong>{" "}
          <M tex={String.raw`k = 3\times10^{-4}\ ${U.s1}`} /> is first order.{" "}
          <M tex={String.raw`k = 2.3\times10^{-5}\ ${U.secondOrder}`} /> is
          second order. A unit of <M tex="\mathrm{L^{-1}\,mol\,s^{-1}}" /> is
          the same as <M tex={U.rate} />, so it is zero order. Only the power of
          the concentration unit matters, not the time unit.
        </Note>
      </Section>

      {/* 3.4 Writing the rate equation */}
      <Section n={4} title="Writing the rate equation from a description">
        <p>
          If a question gives the order with respect to each reactant, write the
          rate law directly. The overall order is the sum of the powers.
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
          To find how the rate changes when several concentrations change, multiply
          the factors:
        </p>
        <Formula expression="\frac{\text{Rate}_{\text{new}}}{\text{Rate}_{\text{old}}} = f_A^{\,x} \times f_B^{\,y}" />

        <div className="grid gap-3 lg:grid-cols-2">
          <Card title="Rate = k[A]²[B]" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="[A]" /> tripled: <M tex="3^{2} = 9" /> times.
              </li>
              <li>
                Both doubled: <M tex="2^{2}\times 2^{1} = 8" /> times.
              </li>
            </ul>
          </Card>
          <Card title="Rate = k[A][B]²" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="[B]" /> tripled: <M tex="3^{2} = 9" /> times.
              </li>
              <li>
                Both doubled: <M tex="2^{1}\times 2^{2} = 8" /> times.
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* 3.5 Quick checks for one reactant */}
      <Section n={5} title="Quick check when one reactant is involved">
        <p>
          When the rate depends on a single reactant, work out how the rate
          compares with the concentration for each experiment. The ratio that
          stays constant gives the order.
        </p>

        <Table
          minWidth="min-w-[420px]"
          head={["If this stays constant", "Order", "Rate law"]}
          rows={[
            [
              <M key="a" tex="\text{Rate}" />,
              "0",
              <M key="b" tex="\text{Rate} = k" />,
            ],
            [
              <M key="c" tex="\text{Rate}\,/\,[A]" />,
              "1",
              <M key="d" tex="\text{Rate} = k[A]" />,
            ],
            [
              <M key="e" tex="\text{Rate}\,/\,[A]^{2}" />,
              "2",
              <M key="f" tex="\text{Rate} = k[A]^{2}" />,
            ],
          ]}
        />

        <Card title="Worked example 3: decomposition of N₂O₅ at 298 K">
          <div className="mb-3">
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
          </div>
          <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
            <li>
              <strong>Order:</strong> Rate / concentration is nearly constant, so
              the reaction is <strong>first order</strong>.
            </li>
            <li>
              <strong>Rate constant:</strong>{" "}
              <M tex={String.raw`k \approx 3.0\times10^{-2}\ \mathrm{min^{-1}}`} />.
            </li>
            <li>
              <strong>Rate law:</strong>{" "}
              <M tex="\text{Rate} = k[\mathrm{N_2O_5}]" />.
            </li>
          </ul>
        </Card>

        <Note>
          Measured data always has small errors, so the ratio is only{" "}
          <em>nearly</em> constant. Round it to the nearest whole-number order.
        </Note>
      </Section>
    </div>
  );
}