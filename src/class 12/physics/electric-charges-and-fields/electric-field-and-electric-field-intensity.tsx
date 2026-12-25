"use client";

import React from "react";
import { Formula, M, Note, Section, Table } from "./topic-ui";

export default function ElectricFieldAndElectricFieldIntensity() {
  return (
    <div className="space-y-6">
      <Section topic={7} n={1} title="Electric Field">
        <Note>
          <strong>Definition:</strong> The region of space around a charge in
          which another charge experiences an electrostatic force of attraction
          or repulsion is known as the <strong>electric field</strong>.
        </Note>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The extension of the electric field of a charge is{" "}
            <strong>up to infinity</strong> <M tex="(\infty)" />.
          </li>
        </ul>
      </Section>

      <Section topic={7} n={2} title="Point Charge and Test Charge">
        <p>
          <strong>Point charge</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            A point charge is an electric charge considered to exist at a{" "}
            <strong>single point</strong>, and thus having neither area nor
            volume.
          </li>
          <li>
            If the size of charged bodies is very small compared to the distance
            between them, then we treat them as point charges.
          </li>
        </ul>

        <p>
          <strong>Test charge</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            A test charge is a charge with a{" "}
            <strong>very small magnitude</strong> that, when placed at a point,
            has a <strong>negligible effect</strong> on the field around it.
          </li>
          <li>
            Its own field is assumed negligible, so it does not disturb the
            field being measured.
          </li>
        </ul>
      </Section>

      <Section topic={7} n={3} title="Electric Field Intensity">
        <Note>
          <strong>Definition:</strong> Electric field intensity is defined as
          the <strong>electrostatic force per unit test charge</strong> acting on
          a <strong>vanishingly small positive test charge</strong> placed at a
          given point.
        </Note>
        <Formula formulaSlug="electric-field"
          expression={String.raw`\vec E = \lim_{q_0 \to 0}\frac{\vec F}{q_0}`}
        />
        <Formula expression={String.raw`\boxed{\vec E = \frac{\vec F}{q_0}}`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            It is a <strong>vector quantity</strong>.
          </li>
          <li>
            Its direction is in the direction of the electrostatic force acting
            on a <strong>positive charge</strong>.
          </li>
          <li>
            <strong>SI unit:</strong> <M tex={String.raw`\text{N C}^{-1}`} /> or{" "}
            <M tex={String.raw`\text{V m}^{-1}`} />
          </li>
          <li>
            <strong>Dimension:</strong>{" "}
            <M tex={String.raw`[MLT^{-3}A^{-1}]`} />
          </li>
        </ul>
      </Section>

      <Section topic={7} n={4} title="Electric Field due to a Point Charge">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The electric field due to a point charge <M tex="q" /> at a distance{" "}
            <M tex="r" /> from it is given by:
          </li>
        </ul>
        <Formula
          expression={String.raw`\boxed{E = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The electric field intensity depends on:
            <ol className="mt-1 list-decimal space-y-0.5 pl-5">
              <li>Magnitude of the point charge</li>
              <li>Distance of the point from the charge</li>
              <li>Permittivity of the medium</li>
            </ol>
          </li>
          <li>
            <strong>Direction:</strong>
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              <li>
                If <M tex="q" /> is <strong>positive</strong>,{" "}
                <M tex={String.raw`\vec E`} /> points{" "}
                <strong>radially outwards</strong>.
              </li>
              <li>
                If <M tex="q" /> is <strong>negative</strong>,{" "}
                <M tex={String.raw`\vec E`} /> points{" "}
                <strong>radially inwards</strong>.
              </li>
            </ul>
          </li>
        </ul>
      </Section>

      <Section
        topic={7}
        n={5}
        title="Electric Field due to a System of Point Charges"
      >
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Consider a system of <M tex="n" /> charges{" "}
            <M tex="q_1, q_2, q_3, \dots, q_n" />. The field is determined at a
            point <M tex="P" />.
          </li>
          <li>
            If <M tex="r_1, r_2, \dots, r_n" /> are the distances of charges{" "}
            <M tex="q_1, q_2, \dots, q_n" /> from point <M tex="P" />, and{" "}
            <M tex={String.raw`\vec E_1, \vec E_2, \dots, \vec E_n`} /> are the
            electric fields, then:
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec E_{net} = \vec E_1 + \vec E_2 + \vec E_3 + \dots`}
        />
        <Formula
          expression={String.raw`\boxed{\vec E_{net} = \frac{1}{4\pi\varepsilon_0}\sum_{i=1}^{n}\frac{q_i}{r_{iP}^2}\,\hat r_{iP}}`}
        />
        <p className="text-center text-sm text-neutral-500">or</p>
        <Formula
          expression={String.raw`\vec E_{net} = \frac{1}{4\pi\varepsilon_0}\sum_{i=1}^{n}\frac{q_i\,(\vec r - \vec r_i)}{|\vec r - \vec r_i|^3}`}
        />
        <Note>
          <strong>Principle:</strong> The electric field at any point due to a
          group of point charges is equal to the <strong>vector sum</strong> of
          the electric fields produced by each charge individually at that point,
          when all other charges are assumed to be absent.
        </Note>
      </Section>

      <Section topic={7} n={6} title="Continuous Charge Distribution">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Whenever charge is given to any conductor, the charge spreads all
            over the body uniformly.
          </li>
        </ul>
        <Table
          head={[
            "Density",
            "Symbol",
            "Definition",
            "SI unit",
          ]}
          rows={[
            [
              "Volume charge density",
              <M key="rho" tex="\rho" />,
              <M key="rhodef" tex={String.raw`\rho = \frac{dq}{dV}`} />,
              <span key="rhou">
                <M tex={String.raw`\text{C m}^{-3}`} />
              </span>,
            ],
            [
              "Surface charge density",
              <M key="sig" tex="\sigma" />,
              <M key="sigdef" tex={String.raw`\sigma = \frac{dq}{dS}`} />,
              <span key="sigu">
                <M tex={String.raw`\text{C m}^{-2}`} />
              </span>,
            ],
            [
              "Linear charge density",
              <M key="lam" tex="\lambda" />,
              <M key="lamdef" tex={String.raw`\lambda = \frac{dq}{d\ell}`} />,
              <span key="lamu">
                <M tex={String.raw`\text{C m}^{-1}`} />
              </span>,
            ],
          ]}
        />
        <Note>
          <strong>Note:</strong> Charge density is written in SI units: C m⁻³,
          C m⁻² and C m⁻¹. The linear density symbol is written as{" "}
          <M tex="dt" /> in the original; the symbol appears to be a length
          element <M tex="d\ell" />, so it is written as <M tex="d\ell" /> here.
        </Note>
      </Section>

      <Section topic={7} n={7} title="Variation of E with q and r">
        <Formula
          expression={String.raw`E = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Also,
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              <li>
                <M tex="E \propto q" />
              </li>
              <li>
                <M tex={String.raw`E \propto \frac{1}{r^2}`} />
              </li>
            </ul>
          </li>
        </ul>
        <p>
          <strong>Graphs</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>
              <M tex="E" /> vs <M tex="q" />:
            </strong>{" "}
            a straight line starting from the origin <M tex="O" /> (E increases
            linearly with <M tex="q" />
            ).
          </li>
          <li>
            <strong>
              <M tex="E" /> vs <M tex="r" />:
            </strong>{" "}
            <em>
              [⚠ Original note: this sketch is not clear enough to reproduce
              exactly. The relation written in the notes is{" "}
              <M tex="E \propto 1/r^2" />, which means E decreases as r
              increases.]
            </em>
          </li>
        </ul>
      </Section>
    </div>
  );
}
