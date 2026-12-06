import React from "react";
import { Section, M, Note, Table, ModelButton } from "./topic-ui";

export default function PositionClassificationAndElectronicConfigurationTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={1} n={1} title="d-block elements">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The elements found in groups 3 to 12 of the modern periodic table
            are called d-block elements.
          </li>
          <li>
            Valence electrons of these elements fall under the{" "}
            <M tex="d" />-orbital.
          </li>
          <li>
            d-block elements are also called transition elements because they
            exhibit transitional (bridging) behaviour between s- and p-block.
          </li>
          <li>
            In d-block elements, the valence shell has a constant number of
            electrons, whereas the number of electrons in the penultimate shell
            goes on increasing.
          </li>
        </ul>
        <ModelButton
          modelSlug="d-block-electron-visualizer"
          label="View 3D: d-Block Elements"
        />
      </Section>

      <Section topic={1} n={2} title="Transition elements">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            An element having a <M tex="d" />-subshell that is partially filled
            with electrons, or an element that has the ability to form stable
            cations with an incompletely filled <M tex="d" />-orbital.
          </li>
        </ul>
      </Section>

      <Section topic={1} n={3} title="Exceptions and pseudo-transition elements">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\mathrm{Zn} \to 4s^2\,3d^{10}" />;{" "}
            <M tex="\mathrm{Zn^{2+}} \to 4s^0\,3d^{10}" />
          </li>
          <li>
            <M tex="\mathrm{Cd} \to 5s^2\,4d^{10}" />;{" "}
            <M tex="\mathrm{Cd^{2+}} \to 5s^0\,4d^{10}" />
          </li>
          <li>
            <M tex="\mathrm{Hg} \to 6s^2\,5d^{10}" />;{" "}
            <M tex="\mathrm{Hg^{2+}} \to 6s^0\,5d^{10}" />
          </li>
          <li>
            <M tex="\mathrm{Cn} \to" /> (configuration not written);{" "}
            <M tex="\mathrm{Cn^{2+}} \to" /> (not written)
          </li>
          <li>
            These three have fully filled <M tex="d" />-orbitals, so they are
            not transition elements and are known as pseudo-transition elements.
          </li>
        </ul>
        <Note>
          &ldquo;All transition elements are d-block elements but all d-block
          elements are not transition elements.&rdquo;
        </Note>
      </Section>

      <Section topic={1} n={4} title="f-block elements">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Also called inner transition elements.</li>
          <li>
            The elements in which the electron enters the{" "}
            <M tex="(n-2)f" /> orbitals are called f-block elements.
          </li>
          <li>
            f-block elements are placed separately at the bottom of the periodic
            table. They are a subset of the 6th and 7th periods.
          </li>
          <li>
            In G-3 and <M tex="n = 6" />, after{" "}
            <M tex="{}_{57}\mathrm{La} - 6s^2\,5d^1" />.
          </li>
          <li>
            <strong>4f series &rarr; lanthanoids:</strong>{" "}
            <M tex="{}_{58}\mathrm{Ce}" /> to <M tex="{}_{71}\mathrm{Lu}" /> (as
            they are found after lanthanum). 14 elements have valence electrons
            in <M tex="4f" />-orbitals.
          </li>
          <li>
            In G-3 and <M tex="n = 7" />, after{" "}
            <M tex="{}_{89}\mathrm{Ac} - 7s^2\,6d^1" />.
          </li>
          <li>
            <strong>5f series &rarr; actinoids:</strong>{" "}
            <M tex="{}_{90}\mathrm{Th}" /> to <M tex="{}_{103}\mathrm{Lr}" />. 14
            elements have valence electrons in <M tex="5f" />-orbitals.
          </li>
          <li>Lanthanoids and actinoids form inner-transitional elements.</li>
        </ul>
        <ModelButton
          modelSlug="f-block-electron-visualizer"
          label="View 3D: f-Block Elements"
        />
      </Section>

      <Section topic={1} n={5} title="Series by principal quantum number">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="n = 4 \to 3d\text{-series}" />
          </li>
          <li>
            <M tex="n = 5 \to 4d\text{-series}" />
          </li>
          <li>
            <M tex="n = 6 \to 5d\text{-series}" />
          </li>
          <li>
            <M tex="n = 7 \to 6d\text{-series}" />
          </li>
        </ul>
      </Section>

      <Section
        topic={1}
        n={6}
        title="General electronic configuration of d-block elements"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            General electronic configuration:{" "}
            <M tex="(n-1)d^{1\text{--}10}\,ns^{1\text{--}2}" />, except for{" "}
            <M tex="\mathrm{Pd}" />, which has E.C.{" "}
            <M tex="4d^{10}5s^0" />.
          </li>
          <li>
            In d-block elements, both the <M tex="ns" />-orbital electrons and
            the <M tex="(n-1)d" />-orbital electrons participate in bonding.
            There is also a very small energy gap between <M tex="ns" /> and{" "}
            <M tex="(n-1)d" /> orbitals, so electrons can easily jump and
            exchange position between orbitals.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          3d-series and 4d-series configurations:
        </p>
        <Table
          minWidth="min-w-[500px]"
          head={["3d-series", "Configuration", "4d-series", "Configuration"]}
          rows={[
            [
              <M key="sc" tex="{}_{21}\mathrm{Sc}" />,
              <M key="sc-c" tex="4s^2\,3d^1" />,
              <M key="y" tex="{}_{39}\mathrm{Y}" />,
              <M key="y-c" tex="5s^2\,4d^1" />,
            ],
            [
              <M key="ti" tex="{}_{22}\mathrm{Ti}" />,
              <M key="ti-c" tex="4s^2\,3d^2" />,
              <M key="zr" tex="{}_{40}\mathrm{Zr}" />,
              <M key="zr-c" tex="5s^2\,4d^2" />,
            ],
            [
              <M key="v" tex="{}_{23}\mathrm{V}" />,
              <M key="v-c" tex="4s^2\,3d^3" />,
              <M key="nb" tex="{}_{41}\mathrm{Nb}" />,
              <M key="nb-c" tex="5s^1\,4d^4" />,
            ],
            [
              <M key="cr" tex="{}_{24}\mathrm{Cr}" />,
              <M key="cr-c" tex="4s^1\,3d^5" />,
              <M key="mo" tex="{}_{42}\mathrm{Mo}" />,
              <M key="mo-c" tex="5s^1\,4d^5" />,
            ],
            [
              <M key="mn" tex="{}_{25}\mathrm{Mn}" />,
              <M key="mn-c" tex="4s^2\,3d^5" />,
              <M key="tc" tex="{}_{43}\mathrm{Tc}" />,
              <M key="tc-c" tex="5s^1\,4d^6" />,
            ],
            [
              <M key="fe" tex="{}_{26}\mathrm{Fe}" />,
              <M key="fe-c" tex="4s^2\,3d^6" />,
              <M key="ru" tex="{}_{44}\mathrm{Ru}" />,
              <M key="ru-c" tex="5s^1\,4d^7" />,
            ],
            [
              <M key="co" tex="{}_{27}\mathrm{Co}" />,
              <M key="co-c" tex="4s^2\,3d^7" />,
              <M key="rh" tex="{}_{45}\mathrm{Rh}" />,
              <M key="rh-c" tex="5s^1\,4d^8" />,
            ],
            [
              <M key="ni" tex="{}_{28}\mathrm{Ni}" />,
              <M key="ni-c" tex="4s^2\,3d^8" />,
              <M key="pd" tex="{}_{46}\mathrm{Pd}" />,
              <M key="pd-c" tex="5s^0\,4d^{10}" />,
            ],
            [
              <M key="cu" tex="{}_{29}\mathrm{Cu}" />,
              <M key="cu-c" tex="4s^1\,3d^{10}" />,
              <M key="ag" tex="{}_{47}\mathrm{Ag}" />,
              <M key="ag-c" tex="5s^1\,4d^{10}" />,
            ],
            [
              <M key="zn" tex="{}_{30}\mathrm{Zn}" />,
              <M key="zn-c" tex="4s^2\,3d^{10}" />,
              <M key="cd" tex="{}_{48}\mathrm{Cd}" />,
              <M key="cd-c" tex="5s^2\,4d^{10}" />,
            ],
          ]}
        />

        <p className="pt-2 font-semibold text-neutral-900">
          5d-series and 6d-series configurations:
        </p>
        <Table
          minWidth="min-w-[500px]"
          head={["5d-series", "Configuration", "6d-series", "Configuration"]}
          rows={[
            [
              <M key="la" tex="{}_{57}\mathrm{La}" />,
              <M key="la-c" tex="6s^2\,5d^1" />,
              <M key="ac" tex="{}_{89}\mathrm{Ac}" />,
              <M key="ac-c" tex="7s^2\,6d^1" />,
            ],
            [
              <M key="hf" tex="{}_{72}\mathrm{Hf}" />,
              <M key="hf-c" tex="6s^2\,5d^2" />,
              <M key="rf" tex="{}_{104}\mathrm{Rf}" />,
              <M key="rf-c" tex="7s^2\,6d^2" />,
            ],
            [
              <M key="ta" tex="{}_{73}\mathrm{Ta}" />,
              <M key="ta-c" tex="6s^2\,5d^3" />,
              <M key="db" tex="{}_{105}\mathrm{Db}" />,
              <M key="db-c" tex="7s^2\,6d^3" />,
            ],
            [
              <M key="w" tex="{}_{74}\mathrm{W}" />,
              <M key="w-c" tex="6s^2\,5d^4" />,
              <M key="sg" tex="{}_{106}\mathrm{Sg}" />,
              <M key="sg-c" tex="7s^2\,6d^4" />,
            ],
            [
              <M key="re" tex="{}_{75}\mathrm{Re}" />,
              <M key="re-c" tex="6s^2\,5d^5" />,
              <M key="bh" tex="{}_{107}\mathrm{Bh}" />,
              <M key="bh-c" tex="7s^2\,6d^5" />,
            ],
            [
              <M key="os" tex="{}_{76}\mathrm{Os}" />,
              <M key="os-c" tex="6s^2\,5d^6" />,
              <M key="hs" tex="{}_{108}\mathrm{Hs}" />,
              <M key="hs-c" tex="7s^2\,6d^6" />,
            ],
            [
              <M key="ir" tex="{}_{77}\mathrm{Ir}" />,
              <M key="ir-c" tex="6s^2\,5d^7" />,
              <M key="mt" tex="{}_{109}\mathrm{Mt}" />,
              <M key="mt-c" tex="7s^2\,6d^7" />,
            ],
            [
              <M key="pt" tex="{}_{78}\mathrm{Pt}" />,
              <M key="pt-c" tex="6s^1\,5d^9" />,
              <M key="ds" tex="{}_{110}\mathrm{Ds}" />,
              <M key="ds-c" tex="7s^2\,6d^8" />,
            ],
            [
              <M key="au" tex="{}_{79}\mathrm{Au}" />,
              <M key="au-c" tex="6s^1\,5d^{10}" />,
              <M key="rg" tex="{}_{111}\mathrm{Rg}" />,
              <M key="rg-c" tex="7s^1\,6d^{10}" />,
            ],
            [
              <M key="hg" tex="{}_{80}\mathrm{Hg}" />,
              <M key="hg-c" tex="6s^2\,5d^{10}" />,
              <M key="cn" tex="{}_{112}\mathrm{Cn}" />,
              <M key="cn-c" tex="7s^2\,6d^{10}" />,
            ],
          ]}
        />
      </Section>
    </div>
  );
}
