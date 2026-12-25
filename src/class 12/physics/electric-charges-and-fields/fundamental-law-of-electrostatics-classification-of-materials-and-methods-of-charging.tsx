"use client";

import React from "react";
import { M, Note, Section, Table } from "./topic-ui";

export default function FundamentalLawOfElectrostaticsClassificationOfMaterialsAndMethodsOfCharging() {
  return (
    <div className="space-y-6">
      <Section topic={2} n={1} title="Fundamental Law of Electrostatics">
        <Note>
          <strong>Law:</strong> Like charges repel and unlike charges attract
          each other.
        </Note>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Charge is always associated with mass, i.e.,{" "}
            <strong>charge can&apos;t exist without mass</strong>.
          </li>
        </ul>
      </Section>

      <Section topic={2} n={2} title="Charges and Masses of Particles">
        <Table
          head={["Particle", "Charge", "Mass"]}
          rows={[
            [
              <span key="e">
                Electron (<M tex="e" />)
              </span>,
              <M key="qe" tex={String.raw`q_e = -1.6\times10^{-19}\ \text{C}`} />,
              <M key="me" tex={String.raw`m_e = 9.11\times10^{-31}\ \text{kg}`} />,
            ],
            [
              <span key="p">
                Proton (<M tex="p" />)
              </span>,
              <M key="qp" tex={String.raw`q_p = +1.6\times10^{-19}\ \text{C}`} />,
              <M key="mp" tex={String.raw`m_p = 1.67\times10^{-27}\ \text{kg}`} />,
            ],
            [
              <span key="n">
                Neutron (<M tex="n" />)
              </span>,
              <M key="qn" tex="q_n = 0" />,
              <M key="mn" tex={String.raw`m_n = 1.67\times10^{-27}\ \text{kg}`} />,
            ],
          ]}
        />
      </Section>

      <Section
        topic={2}
        n={3}
        title="Classification of Materials with Respect to Charge"
      >
        <p>
          <strong>(i) Conductors</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Conductors are materials that allow electric charge to flow easily
            through them.
          </li>
          <li>
            They have a large number of <strong>free electrons</strong>, which
            facilitate the easy movement of charge, making them good conductors
            of electricity.
          </li>
          <li>
            <strong>Examples:</strong> metals, human and animal bodies, etc.
          </li>
        </ul>

        <p>
          <strong>(ii) Insulators</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Insulators are materials that resist the flow of electric charge
            because they lack free electrons.
          </li>
          <li>
            As a result, they offer very high electrical resistance and do not
            conduct electricity.
          </li>
          <li>
            <strong>Examples:</strong> non-metals like glass, diamond, plastic.
          </li>
        </ul>

        <p>
          <strong>(iii) Semiconductors</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            A semiconductor behaves like an insulator at low temperatures, but as
            the temperature increases, it starts conducting electricity and acts
            like a conductor.
          </li>
          <li>
            <strong>Examples:</strong> silicon, germanium, etc.
          </li>
        </ul>
      </Section>

      <Section
        topic={2}
        n={4}
        title="Electrical Neutrality and Methods of Charging"
      >
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Most objects are <strong>electrically neutral</strong>, which means
            they have an equal number of positive and negative charges.
          </li>
          <li>
            To charge an object, one has to{" "}
            <strong>alter the charge balance</strong> of positive and negative
            charges.
          </li>
          <li>
            There are <strong>three ways</strong> to do it:
          </li>
        </ul>

        <p>
          <strong>(i) Charging by friction</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The method of charging in which, when two bodies are rubbed against
            each other, one body becomes positively charged and the other
            becomes negatively charged.
          </li>
          <li>
            In this, one body <strong>loses</strong> electrons and the other{" "}
            <strong>gains</strong> electrons.
          </li>
        </ul>

        <p>
          <strong>(ii) Charging by induction</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The process of charging in which a body can be charged{" "}
            <strong>without touching</strong> it.
          </li>
        </ul>

        <p>
          <strong>(iii) Charging by conduction</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The charging by conduction process involves{" "}
            <strong>touching</strong> a charged particle (say a rod, marked{" "}
            <em>+ve charged</em>) to a conductor material (say a sphere).
          </li>
          <li>
            Electrons flow between the rod and the conductor while they are in
            contact. With a positively charged rod, electrons leave the sphere,
            so the sphere is left positively charged.
          </li>
          <li>
            Now, the spheres are <strong>separated before the rod is removed</strong>
            , thus separating the positive and negative charges.
          </li>
          <li>
            Then the rod is removed. The charge on the sphere is rearranged and
            uniformly distributed over it.
          </li>
          <li>
            <strong>This method is useful for charging conductors.</strong>
          </li>
        </ul>
      </Section>
    </div>
  );
}
