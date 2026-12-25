"use client";

import React from "react";
import { GaussSphereDiagram } from "./diagrams";
import { Formula, M, Note, Section } from "./topic-ui";

export default function ElectricFluxGausssTheoremAndItsApplications() {
  return (
    <div className="space-y-6">
      <Section topic={10} n={1} title="Area Vector">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            An area vector is a <strong>vector quantity</strong> which acts{" "}
            <strong>outward, perpendicular</strong> to the surface.
          </li>
          <li>
            The direction of a planar area vector is{" "}
            <strong>perpendicular (normal) to the plane</strong>.
          </li>
        </ul>
        <Formula expression={String.raw`\vec{dS} = dS\,\hat n`} />
      </Section>

      <Section topic={10} n={2} title="Electric Flux">
        <Note>
          <strong>Definition:</strong> The electric flux through a given area
          held inside an electric field is the measure of the{" "}
          <strong>
            total number of electric lines of force passing normally
          </strong>{" "}
          through that area.
        </Note>
        <Formula formulaSlug="electric-flux"
          expression={String.raw`\boxed{\phi_E = \vec E\cdot\vec A \quad\text{or}\quad \phi_E = EA\cos\theta}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Type:</strong> scalar quantity
          </li>
          <li>
            <strong>SI unit:</strong> <M tex={String.raw`\text{N m}^2\text{C}^{-1}`} />{" "}
            or <M tex={String.raw`\text{V m}`} />{" "}
            <em>(written as &quot;Nm²C⁻¹ / Vm&quot; in the original)</em>
          </li>
          <li>
            <strong>Dimension:</strong>{" "}
            <M tex={String.raw`[ML^3T^{-3}A^{-1}]`} />
          </li>
        </ul>
      </Section>

      <Section topic={10} n={3} title="Gauss's Theorem">
        <Note>
          <strong>Statement:</strong> Gauss&apos;s theorem gives a relationship
          between the{" "}
          <strong>total flux passing through any closed surface</strong> and the{" "}
          <strong>net charge enclosed by that closed surface</strong>. It states
          that the total flux through a closed surface is{" "}
          <M tex={String.raw`\frac{1}{\varepsilon_0}`} /> times the net charge
          enclosed by the closed surface.
        </Note>
        <Formula
          expression={String.raw`\boxed{\phi_E = \oint_S \vec E\cdot d\vec S = \frac{q}{\varepsilon_0}}`}
        />
      </Section>

      <Section topic={10} n={4} title="Proof of Gauss's Theorem">
        <GaussSphereDiagram />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Let a <strong>spherical Gaussian surface <M tex="S" /></strong> with
            radius <M tex="r" /> be centred on <M tex="q" />.
          </li>
          <li>
            The electric field at any point on <M tex="S" /> is:
          </li>
        </ul>
        <Formula
          expression={String.raw`E = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The area element points radially outwards, so it is parallel to{" "}
            <M tex={String.raw`\vec E`} />: <M tex={String.raw`\theta = 0^\circ`} />
            .
          </li>
          <li>
            Flux through area <M tex={String.raw`d\vec S`} />:
          </li>
        </ul>
        <Formula
          expression={String.raw`d\phi_E = \vec E\cdot d\vec S = E\,dS\cos 0^\circ = E\,dS`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Total flux through surface <M tex="S" />:
          </li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \oint_S d\phi_E = \oint_S E\,dS = E\oint_S dS`}
        />
        <Formula
          expression={String.raw`\phi_E = E \times \text{total area of sphere}`}
        />
        <Formula
          expression={String.raw`\phi_E = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2}\cdot 4\pi r^2 = \frac{q}{\varepsilon_0}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>This proves Gauss&apos;s theorem.</strong>
          </li>
        </ul>
      </Section>

      <Section topic={10} n={5} title="Gaussian Surface">
        <Note>
          <strong>Definition:</strong> Any hypothetical closed surface enclosing
          a charge is a <strong>closed Gaussian surface</strong>.
        </Note>
      </Section>

      <Section topic={10} n={6} title="Coulomb's Law from Gauss's Theorem">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex={String.raw`\vec E`} /> and <M tex={String.raw`d\vec S`} />{" "}
            at any point on <M tex="S" /> are directed{" "}
            <strong>radially outward</strong>.
          </li>
          <li>
            Flux through area <M tex="S" />:
          </li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \vec E\cdot d\vec S = E\,dS\cos 0^\circ = E\,dS`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Net flux through closed surface <M tex="S" />:
          </li>
        </ul>
        <Formula
          expression={String.raw`d\phi_E = \oint_S \vec E\cdot d\vec S = \oint_S E\,dS = E\oint_S dS`}
        />
        <Formula expression={String.raw`d\phi_E = E \times 4\pi r^2`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>By Gauss&apos;s theorem:</li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E\times 4\pi r^2 = \frac{q}{\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`E = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Force on a point charge <M tex="q_0" /> placed on surface{" "}
            <M tex="S" />:
          </li>
        </ul>
        <Formula
          expression={String.raw`F = q_0 E = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q\,q_0}{r^2}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>This proves Coulomb&apos;s law.</strong>
          </li>
        </ul>
      </Section>

      <Section topic={10} n={7} title="Applications of Gauss's Theorem">
        <p>
          <strong>
            (a) Field due to an infinitely long straight uniformly charged wire
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Consider a thin, infinitely long straight wire having uniform linear
            charge density <M tex={String.raw`\lambda\ \text{C m}^{-1}`} />{" "}
            <em>(written as &quot;C m⁻¹&quot; in the original)</em>.
          </li>
          <li>
            To determine the field at a distance <M tex="r" /> from the line
            charge, a <strong>cylindrical Gaussian surface</strong> is chosen.
          </li>
          <li>
            Flux through the curved surface <M tex="S_1" /> (where{" "}
            <M tex={String.raw`\vec E`} /> is parallel to{" "}
            <M tex={String.raw`d\vec S`} />):
          </li>
          <li>
            Flux through the flat ends <M tex="S_2" /> and <M tex="S_3" />{" "}
            (where <M tex={String.raw`\cos 90^\circ = 0`} />): zero.
          </li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \oint_{S_1}\vec E\cdot d\vec S + \oint_{S_2}\vec E\cdot d\vec S + \oint_{S_3}\vec E\cdot d\vec S`}
        />
        <Formula
          expression={String.raw`= \oint E\,ds_1\cos 0^\circ + \oint E\,ds_2\cos 90^\circ + \oint E\,ds_3\cos 90^\circ`}
        />
        <Formula expression={String.raw`= E\int ds_1 + 0 + 0`} />
        <Formula
          expression={String.raw`= E \times \text{area of curved surface}`}
        />
        <Formula
          expression={String.raw`\phi_E = E \times 2\pi r l \qquad \text{..... (1)}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Using Gauss&apos;s theorem,{" "}
            <M tex={String.raw`\phi_E = \frac{q}{\varepsilon_0}`} /> ..... (2)
          </li>
        </ul>
        <Formula
          expression={String.raw`E\cdot 2\pi r l = \frac{q}{\varepsilon_0} \qquad [\because\ q = \lambda l]`}
        />
        <Formula
          expression={String.raw`E\cdot 2\pi r l = \frac{\lambda l}{\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`\boxed{E = \frac{\lambda}{2\pi\varepsilon_0\, r}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The graph of <M tex="E" /> against <M tex="r" /> is a{" "}
            <strong>decreasing curve</strong>: <M tex="E" /> falls as{" "}
            <M tex="r" /> increases.
          </li>
        </ul>

        <p>
          <strong>
            (b) Electric field due to a uniformly charged infinite plane sheet
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Consider a thin plane sheet of charge with uniform surface charge
            density <M tex="\sigma" />. The field at a perpendicular distance{" "}
            <M tex="r" /> from the sheet, at point P, is to be calculated.
          </li>
          <li>
            A <strong>cylindrical Gaussian surface</strong> is chosen, with
            cross-sectional area <M tex="A" /> and length <M tex="2r" />, with
            its axis perpendicular to the sheet.
          </li>
          <li>
            Since the lines of force are parallel to the curved surface of the
            cylinder, the flux through the curved surface is{" "}
            <strong>zero</strong>.
          </li>
          <li>Flux through the plane ends:</li>
        </ul>
        <Formula expression={String.raw`\phi_E = EA + EA = 2EA`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Charge enclosed by the Gaussian surface:{" "}
            <M tex="q = \sigma A" />
          </li>
          <li>According to Gauss&apos;s theorem:</li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad 2EA = \frac{\sigma A}{\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`\boxed{E = \frac{\sigma}{2\varepsilon_0}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>In vector form:</li>
        </ul>
        <Formula
          expression={String.raw`\boxed{\vec E = \frac{\sigma}{2\varepsilon_0}\,\hat n}`}
        />

        <p>
          <strong>
            (c) Electric field due to a uniformly charged thin spherical shell
          </strong>
        </p>
        <p>
          <strong>
            (i) When point P lies outside the spherical shell{" "}
            <M tex="(r > R)" />
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The total charge enclosed by the Gaussian surface is the charge on
            the shell of radius <M tex="R" /> and area{" "}
            <M tex="4\pi R^2" />:
          </li>
        </ul>
        <Formula expression={String.raw`q = 4\pi R^2\sigma`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Flux through the Gaussian surface (for <M tex="R < r" />):
          </li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \oint \vec E\cdot d\vec S = E \times 4\pi r^2`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>By Gauss&apos;s theorem:</li>
        </ul>
        <Formula
          expression={String.raw`E\times 4\pi r^2 = \frac{q}{\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`\boxed{E = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r^2} \quad\Rightarrow\quad \vec E = \frac{q}{4\pi\varepsilon_0 r^2}\,\hat r}`}
        />

        <p>
          <strong>
            (ii) Just outside the spherical shell <M tex="(r = R^+)" />
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The Gaussian surface is just outside the charged shell, so it
            encloses the full charge.
          </li>
          <li>By Gauss&apos;s theorem:</li>
        </ul>
        <Formula
          expression={String.raw`E\times 4\pi R^2 = \frac{q}{\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`\boxed{E = \frac{q}{4\pi\varepsilon_0 R^2}}`}
        />
        <Formula
          expression={String.raw`E(R^+) = \frac{\sigma}{\varepsilon_0} \qquad [\because\ q = 4\pi R^2\sigma]`}
        />

        <p>
          <strong>
            (iii) When point P lies inside the spherical shell{" "}
            <M tex="(r < R)" />
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The charge inside the Gaussian surface is zero:{" "}
            <M tex="q = 0" />.
          </li>
          <li>
            Flux through the Gaussian surface:{" "}
            <M tex={String.raw`\phi_E = E\times 4\pi r^2`} />
          </li>
          <li>Applying Gauss&apos;s theorem:</li>
        </ul>
        <Formula expression={String.raw`E\times 4\pi r^2 = 0`} />
        <Formula expression={String.raw`\boxed{E = 0}`} />
        <Note>
          For an ideal zero-thickness charged shell, the field jumps at the
          surface: <M tex="E(R^-)=0" /> and <M tex="E(R^+)=\sigma/\varepsilon_0" />.
          The value exactly on the mathematical surface requires a convention.
        </Note>

        <p>
          <strong>
            Variation of <M tex="E" /> with <M tex="r" /> for a spherical shell
            of charge
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex="E" /> varies with distance <M tex="r" /> from the centre of
            the shell of radius <M tex="R" />.
          </li>
          <li>
            <M tex="E" /> is <strong>zero from <M tex="r = 0" /> to <M tex="r = R" /></strong>.
          </li>
          <li>
            For <M tex="r > R" />,{" "}
            <M tex={String.raw`E = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}`} />,
            so <M tex={String.raw`E \propto \frac{1}{r^2}`} />.
          </li>
        </ul>

        <p>
          <strong>
            (d) Electric field due to a uniformly charged insulating sphere
          </strong>
        </p>
        <p>
          <strong>
            (i) When point P lies outside the sphere <M tex="(r > R)" />
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The charge inside the Gaussian surface is the charge inside the
            sphere of radius <M tex="R" />.
          </li>
          <li>Volume charge density:</li>
        </ul>
        <Formula
          expression={String.raw`\rho = \frac{q}{V} \quad\Rightarrow\quad q = \frac{4}{3}\pi R^3\rho`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>Flux through the Gaussian surface:</li>
        </ul>
        <Formula expression={String.raw`\phi_E = E\times 4\pi r^2`} />
        <ul className="list-disc space-y-1 pl-5">
          <li>By Gauss&apos;s theorem:</li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \frac{q_{inside}}{\varepsilon_0} = \frac{\tfrac{4}{3}\pi R^3\rho}{\varepsilon_0} \qquad \text{..... (2)}`}
        />
        <Formula
          expression={String.raw`E\times 4\pi r^2 = \frac{4\pi R^3\rho}{3\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`E = \frac{\rho R^3}{3\varepsilon_0 r^2}`}
        />
        <Formula
          expression={String.raw`\boxed{E = \frac{q}{4\pi\varepsilon_0 r^3}\,\vec r} \qquad\text{(equivalently } E = \frac{q}{4\pi\varepsilon_0 r^2}\hat r\text{)}`}
        />

        <p>
          <strong>
            (ii) When point P lies on the sphere <M tex="(r = R)" />
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>The Gaussian surface just encloses the charged sphere.</li>
          <li>Applying Gauss&apos;s theorem:</li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = E\times 4\pi R^2 \qquad \text{..... (1)}`}
        />
        <Formula
          expression={String.raw`\phi_E = \frac{q_{inside}}{\varepsilon_0} \qquad \text{..... (2)}`}
        />
        <Formula
          expression={String.raw`E\times 4\pi R^2 = \frac{q}{\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`\boxed{E = \frac{q}{4\pi\varepsilon_0 R^2} \qquad [\text{for } r = R]}`}
        />

        <p>
          <strong>
            (iii) When point P lies inside the sphere <M tex="(r < R)" />
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The charge enclosed by a Gaussian surface of radius <M tex="r" />{" "}
            is:
          </li>
        </ul>
        <Formula
          expression={String.raw`\rho = \frac{q}{V}; \qquad q = \frac{4}{3}\pi r^3\rho`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>Flux through the Gaussian surface:</li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = E\times 4\pi r^2 \qquad \text{..... (1)}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>By Gauss&apos;s theorem:</li>
        </ul>
        <Formula
          expression={String.raw`\phi_E = \frac{q}{\varepsilon_0} = \frac{\tfrac{4}{3}\pi r^3\rho}{\varepsilon_0} = \frac{4\pi r^3\rho}{3\varepsilon_0} \qquad \text{..... (2)}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>From (1) and (2):</li>
        </ul>
        <Formula
          expression={String.raw`E\times 4\pi r^2 = \frac{4\pi r^3\rho}{3\varepsilon_0}`}
        />
        <Formula
          expression={String.raw`E = \frac{4\rho r}{3\varepsilon_0}`}
        />
        <Note>
          <strong>Note:</strong> The original writes this
          intermediate line as{" "}
          <M tex={String.raw`E = \frac{4\rho r}{3\varepsilon_0}`} />, and then
          boxes the final result as{" "}
          <M tex={String.raw`\frac{\rho r}{3\varepsilon_0}`} />. The final
          result is kept as written. Dividing{" "}
          <M
            tex={String.raw`E\times 4\pi r^2 = \frac{4\pi r^3\rho}{3\varepsilon_0}`}
          />{" "}
          by <M tex="4\pi r^2" /> gives{" "}
          <M tex={String.raw`E = \frac{\rho r}{3\varepsilon_0}`} />, which
          agrees with the boxed result, so the intermediate line appears to be a
          slip.
        </Note>
        <Formula
          expression={String.raw`\boxed{E = \frac{\rho r}{3\varepsilon_0}}`}
        />

        <p>
          <strong>
            Graph of <M tex="E" /> against <M tex="r" /> for the insulating
            sphere
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Inside the sphere <M tex="(r < R)" />: <M tex="E \propto r" /> (a
            straight line from the origin).
          </li>
          <li>
            At <M tex="r = R" />:{" "}
            <M
              tex={String.raw`E_{max} = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{R^2}`}
            />
          </li>
          <li>
            Outside the sphere <M tex="(r > R)" />:{" "}
            <M tex={String.raw`E \propto \frac{1}{r^2}`} /> (a falling curve).
          </li>
        </ul>

        <p>
          <strong>
            (e) Electric field of two positively charged parallel plates
          </strong>
        </p>
        <p>
          <strong>Region I</strong> (left of sheet 1):
        </p>
        <Formula
          expression={String.raw`\vec E_1 = -\frac{\sigma_1}{2\varepsilon_0}\,\hat n \qquad \vec E_2 = -\frac{\sigma_2}{2\varepsilon_0}\,\hat n`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>From the superposition principle:</li>
        </ul>
        <Formula
          expression={String.raw`\vec E_I = \vec E_1 + \vec E_2 = -\frac{\hat n}{2\varepsilon_0}(\sigma_1 + \sigma_2)`}
        />

        <p>
          <strong>Region II</strong> (between the sheets):
        </p>
        <Formula
          expression={String.raw`\vec E_1 = \frac{\sigma_1}{2\varepsilon_0}\,\hat n \qquad \vec E_2 = -\frac{\sigma_2}{2\varepsilon_0}\,\hat n`}
        />
        <Formula
          expression={String.raw`\vec E_{II} = \frac{\hat n}{2\varepsilon_0}(\sigma_1 - \sigma_2)`}
        />
        <Note>
          <strong>Direction note:</strong> The fields of the two positive sheets
          point in opposite directions between the sheets, so the difference
          of surface densities appears in the net field.
        </Note>

        <p>
          <strong>Region III</strong> (right of sheet 2):
        </p>
        <Formula
          expression={String.raw`\vec E_1 = \frac{\sigma_1}{2\varepsilon_0}\,\hat n \qquad \vec E_2 = \frac{\sigma_2}{2\varepsilon_0}\,\hat n`}
        />
        <Note>
          <strong>Note:</strong> The subscript on the second surface
          density is missing in the original (written as <M tex="\sigma" />). It
          is read here as <M tex="\sigma_2" />.
        </Note>
        <Formula
          expression={String.raw`\vec E_{III} = \frac{\hat n}{2\varepsilon_0}(\sigma_1 + \sigma_2)`}
        />
      </Section>
    </div>
  );
}
