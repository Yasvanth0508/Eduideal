import React from "react";
import { Section, M, Note, Table, Box } from "./topic-ui";

export default function PositionClassificationAndElectronicConfigurationTopic() {
  return (
    <div className="w-full text-neutral-900">
      {/* 1.1 */}
      <Section topic={1} n={1} title="The d-block">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Covers <strong>groups 3–12</strong> of the modern periodic table. The
            last electron enters the <M tex="(n-1)d" /> orbital.
          </li>
          <li>
            Called <strong>transition elements</strong> because they show
            bridging behaviour between the highly electropositive{" "}
            <strong>s-block</strong> and the electronegative{" "}
            <strong>p-block</strong>.
          </li>
          <li>
            Across a series, the valence shell (<M tex="ns" />) stays constant
            while the penultimate shell (<M tex="(n-1)d" />) keeps filling.
          </li>
        </ul>

        <Table
          minWidth="min-w-[460px]"
          head={["Series", "Period (n)", "Elements"]}
          rows={[
            ["3d series", "n = 4", "Sc (21) to Zn (30)"],
            ["4d series", "n = 5", "Y (39) to Cd (48)"],
            ["5d series", "n = 6", "La (57), Hf (72) to Hg (80)"],
            ["6d series", "n = 7", "Ac (89), Rf (104) to Cn (112)"],
          ]}
        />
      </Section>

      {/* 1.2 */}
      <Section topic={1} n={2} title="What is a transition element?">
        <p>
          A <strong>transition element</strong> is an element with a{" "}
          <strong>partially filled d-subshell</strong> in its ground state or in
          any of its common oxidation states (ability to form stable cations with
          incompletely filled d-orbitals).
        </p>

        <div className="grid gap-3 lg:grid-cols-3">
          <Box title="Scandium (Sc)" tone="muted">
            <p className="text-neutral-700">
              Is a transition element because the neutral atom has{" "}
              <M tex="3d^1" />.
            </p>
          </Box>
          <Box title="Copper (Cu)" tone="muted">
            <p className="text-neutral-700">
              Is a transition element because <M tex="\mathrm{Cu^{2+}}" /> has{" "}
              <M tex="3d^9" />.
            </p>
          </Box>
          <Box title="Calcium (Ca)" tone="muted">
            <p className="text-neutral-700">
              Is <strong>not</strong> a transition element because it has no
              d-electrons in any state.
            </p>
          </Box>
        </div>

        <Note>
          <strong>Characteristic properties (for 2-mark answers):</strong>{" "}
          variable oxidation states and catalytic activity. Coloured compounds
          and paramagnetism also qualify.
        </Note>
      </Section>

      {/* 1.3 */}
      <Section topic={1} n={3} title="Pseudo-transition elements: Zn, Cd, Hg (and Cn)">
        <p>
          Zinc, cadmium and mercury have a completely filled <M tex="d^{10}" />{" "}
          configuration in both their ground state and their common{" "}
          <M tex="+2" /> oxidation state:
        </p>

        <Table
          minWidth="min-w-[440px]"
          head={["Element", "Ground state", "Common +2 ion"]}
          rows={[
            ["Zn", <M key="a1" tex="3d^{10}\,4s^2" />, <M key="a2" tex="\mathrm{Zn^{2+}}: 3d^{10}" />],
            ["Cd", <M key="b1" tex="4d^{10}\,5s^2" />, <M key="b2" tex="\mathrm{Cd^{2+}}: 4d^{10}" />],
            ["Hg", <M key="c1" tex="5d^{10}\,6s^2" />, <M key="c2" tex="\mathrm{Hg^{2+}}: 5d^{10}" />],
          ]}
        />

        <Note>
          They are d-block elements, <strong>not</strong> transition elements:{" "}
          <em>
            “All transition elements are d-block, but not all d-block elements
            are transition elements.”
          </em>
        </Note>
      </Section>

      {/* 1.4 */}
      <Section topic={1} n={4} title="The f-block (inner transition elements)">
        <p>
          Electrons enter the <M tex="(n-2)f" /> orbitals. They are placed
          separately at the bottom of the periodic table and belong to periods 6
          and 7.
        </p>

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="Lanthanoids (4f series)">
            <p className="text-neutral-700">
              Cerium, <M tex="\mathrm{Ce}\ (58)" />, to Lutetium,{" "}
              <M tex="\mathrm{Lu}\ (71)" /> — 14 elements after Lanthanum (La).
            </p>
          </Box>
          <Box title="Actinoids (5f series)">
            <p className="text-neutral-700">
              Thorium, <M tex="\mathrm{Th}\ (90)" />, to Lawrencium,{" "}
              <M tex="\mathrm{Lr}\ (103)" /> — 14 elements after Actinium (Ac).
            </p>
          </Box>
        </div>
      </Section>

      {/* 1.5 */}
      <Section topic={1} n={5} title="General electronic configuration">
        <p>
          For the d-block, the general configuration is{" "}
          <M tex="(n-1)d^{1\text{–}10}\,ns^{1\text{–}2}" />. The energy gap
          between <M tex="ns" /> and <M tex="(n-1)d" /> is very small, so
          electrons can shift between them. Exceptions arise from the extra
          stability of half-filled (<M tex="d^5" />) and fully filled (
          <M tex="d^{10}" />) sets.
        </p>

        <Table
          minWidth="min-w-[420px]"
          head={["3d series element", "Configuration", "Remark"]}
          rows={[
            ["Sc (21)", <M key="sc" tex="[\mathrm{Ar}]\,3d^1\,4s^2" />, "—"],
            ["Ti (22)", <M key="ti" tex="[\mathrm{Ar}]\,3d^2\,4s^2" />, "—"],
            ["V (23)", <M key="v" tex="[\mathrm{Ar}]\,3d^3\,4s^2" />, "—"],
            [
              <strong key="cr-n">Cr (24)</strong>,
              <strong key="cr-c">
                <M tex="[\mathrm{Ar}]\,3d^5\,4s^1" />
              </strong>,
              "Exception (half-filled 3d⁵ stability)",
            ],
            ["Mn (25)", <M key="mn" tex="[\mathrm{Ar}]\,3d^5\,4s^2" />, "—"],
            ["Fe (26)", <M key="fe" tex="[\mathrm{Ar}]\,3d^6\,4s^2" />, "—"],
            ["Co (27)", <M key="co" tex="[\mathrm{Ar}]\,3d^7\,4s^2" />, "—"],
            ["Ni (28)", <M key="ni" tex="[\mathrm{Ar}]\,3d^8\,4s^2" />, "—"],
            [
              <strong key="cu-n">Cu (29)</strong>,
              <strong key="cu-c">
                <M tex="[\mathrm{Ar}]\,3d^{10}\,4s^1" />
              </strong>,
              "Exception (fully filled 3d¹⁰ stability)",
            ],
            ["Zn (30)", <M key="zn" tex="[\mathrm{Ar}]\,3d^{10}\,4s^2" />, "—"],
          ]}
        />

        <div className="grid gap-3 lg:grid-cols-2">
          <Box title="4d and 5d exceptions" tone="muted">
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <strong>4d:</strong> Nb (<M tex="4d^4\,5s^1" />), Mo (
                <M tex="4d^5\,5s^1" />), Ru, Rh, Ag (<M tex="5s^1" />), and{" "}
                <strong>
                  Pd (<M tex="4d^{10}\,5s^0" />)
                </strong>
                .
              </li>
              <li>
                <strong>5d:</strong> Pt (<M tex="5d^9\,6s^1" />), Au (
                <M tex="5d^{10}\,6s^1" />).
              </li>
            </ul>
          </Box>
          <Box title="Ion formation (ns lost first)" tone="muted">
            <p className="mb-1.5 text-neutral-700">
              Ions lose the <M tex="ns" /> electrons first, then{" "}
              <M tex="(n-1)d" />:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-neutral-700">
              <li>
                <M tex="\mathrm{Cr^{3+}} = [\mathrm{Ar}]\,3d^3" />
              </li>
              <li>
                <M tex="\mathrm{Cu^+} = [\mathrm{Ar}]\,3d^{10}" />
              </li>
              <li>
                <M tex="\mathrm{Co^{2+}} = [\mathrm{Ar}]\,3d^7" />
              </li>
              <li>
                <M tex="\mathrm{Mn^{2+}} = [\mathrm{Ar}]\,3d^5" />
              </li>
            </ul>
          </Box>
        </div>
      </Section>
    </div>
  );
}
