"use client";

import React from "react";
import { DipoleAxisDiagram, DipoleTorqueDiagram } from "./diagrams";
import { Formula, M, Note, Section } from "./topic-ui";

export default function ElectricDipole() {
  return (
    <div className="space-y-6">
      <Section topic={9} n={1} title="Electric Dipole">
        <Note>
          <strong>Definition:</strong> A pair of equal and opposite charges{" "}
          <M tex="(+q" /> and <M tex="-q)" /> separated by a small distance{" "}
          <M tex="(2a)" /> is called an <strong>electric dipole</strong>.
        </Note>
      </Section>

      <Section topic={9} n={2} title="Electric Dipole Moment">
        <Note>
          <strong>Note:</strong> The heading reads &quot;Electric
          Dipole movement&quot;. The content defines the dipole moment, so it is
          titled as such here.
        </Note>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The dipole moment measures the strength of an electric dipole. It is
            a <strong>vector</strong> whose:
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              <li>
                <strong>Magnitude</strong> is the charge times the separation
                between the two opposite charges.
              </li>
              <li>
                <strong>Direction</strong> is along the dipole axis, from the{" "}
                <strong>negative</strong> to the <strong>positive</strong>{" "}
                charge.
              </li>
            </ul>
          </li>
        </ul>
        <Formula
          expression={String.raw`\boxed{\vec p = q \times 2\vec a}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The dipole moment is a vector quantity having direction along the
            dipole axis from <M tex="-q" /> to <M tex="+q" />.
          </li>
          <li>
            <strong>SI unit:</strong> coulomb metre{" "}
            <M tex={String.raw`(\text{C m})`} />{" "}
            <em>(written as &quot;cm&quot; in the original)</em>
          </li>
          <li>
            <strong>Practical unit:</strong> Debye.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={3} title="Dipole Field">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The electric field produced by an electric dipole is called a{" "}
            <strong>dipole field</strong>.
          </li>
        </ul>
        <Note>
          <p className="font-semibold text-neutral-900">Note:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>
              The total charge of an electric dipole is <strong>zero</strong>,
              but the electric field of an electric dipole is{" "}
              <strong>not zero</strong>. This is because <M tex="+q" /> and{" "}
              <M tex="-q" /> are separated by some distance, so the electric
              fields due to them do not exactly cancel out when added.
            </li>
            <li>
              However, at a distance much larger than the dipole size{" "}
              <M tex="(r \gg 2a)" />, the field nearly cancels out.
            </li>
          </ul>
        </Note>
      </Section>

      <Section topic={9} n={4} title="Case 1: Electric Field on the Axis of a Dipole">
        <p>
          <em>
            Electric field due to a dipole on the axis of the dipole, at
            distance <M tex="x" /> from the centre of the dipole.
          </em>
        </p>
        <DipoleAxisDiagram />
        <Formula
          expression={String.raw`E_1 = \frac{kq}{r^2} = \frac{kq}{(x+l)^2}`}
        />
        <Formula
          expression={String.raw`E_2 = \frac{kq}{r^2} = \frac{kq}{(x-l)^2}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Net electric field <M tex="= E_2 - E_1" />
          </li>
        </ul>
        <Formula
          expression={String.raw`= \frac{kq}{(x-l)^2} - \frac{kq}{(x+l)^2}`}
        />
        <Formula
          expression={String.raw`= kq\left[\frac{1}{(x-l)^2} - \frac{1}{(x+l)^2}\right]`}
        />
        <Formula
          expression={String.raw`= kq\left[\frac{(x+l)^2 - (x-l)^2}{(x-l)^2\,(x+l)^2}\right]`}
        />
        <Note>
          <strong>Note:</strong> The denominator is written as{" "}
          <M tex="(x-l)^3(x+l)^2" /> in the original. The next line,{" "}
          <M tex="(x^2-l^2)^2" />, shows that the squared form{" "}
          <M tex="(x-l)^2(x+l)^2" /> is intended.
        </Note>
        <Formula
          expression={String.raw`= kq\left[\frac{4lx}{(x^2-l^2)^2}\right]`}
        />
        <Formula
          expression={String.raw`= \frac{2kq\,(2l)\,x}{(x^2-l^2)^2} \qquad [\because\ p = q \times 2l]`}
        />
        <Formula
          expression={String.raw`= \frac{2kp\,x}{(x^2-l^2)^2}`}
        />
        <Formula
          expression={String.raw`= \frac{2kp\,x}{x^4} \qquad [\because\ x \gg l;\ \text{neglect } l,\ l^2 \to 0]`}
        />
        <Formula
          expression={String.raw`\boxed{E_{net} = \frac{2kp}{x^3}} \qquad\qquad \boxed{\vec E_{axis} = \frac{2k\vec p}{x^3}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex={String.raw`\vec E_{net}`} /> and <M tex={String.raw`\vec p`} />{" "}
            have the <strong>same direction</strong>.
          </li>
        </ul>
      </Section>

      <Section
        topic={9}
        n={5}
        title="Case 2: Electric Field on the Perpendicular Bisector of a Dipole"
      >
        <p>
          <em>
            Electric field due to a dipole on the perpendicular bisector of the
            dipole, at distance <M tex="x" /> from the centre of the dipole.
          </em>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Let <M tex="r^2 = l^2 + x^2" />, so{" "}
            <M tex={String.raw`r = \sqrt{l^2 + x^2}`} />.
          </li>
        </ul>
        <Formula
          expression={String.raw`\vec E_{-q} = \frac{kq}{(\sqrt{l^2+x^2})^2} = \frac{kq}{(l^2+x^2)}`}
        />
        <Formula
          expression={String.raw`\vec E_{+q} = \frac{kq}{(l^2+x^2)}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The magnitudes of <M tex={String.raw`\vec E_{-q}`} /> and{" "}
            <M tex={String.raw`\vec E_{+q}`} /> are equal, so the net electric
            field <M tex={String.raw`\vec E_{net}`} /> is:
          </li>
        </ul>
        <Formula
          expression={String.raw`E_{net} = 2E\cos\theta \qquad [\because\ \cos\theta = \tfrac{B}{H} = \tfrac{l}{r}]`}
        />
        <Formula
          expression={String.raw`E_{net} = \frac{2kq}{x^2+l^2}\cdot\frac{l}{\sqrt{x^2+l^2}}`}
        />
        <Formula
          expression={String.raw`E_{net} = \frac{2kql}{(x^2+l^2)^{3/2}}`}
        />
        <Formula
          expression={String.raw`E_{net} = \frac{kp}{(x^2+l^2)^{3/2}} \qquad [\because\ x \gg l;\ l^2 \to 0]`}
        />
        <Formula
          expression={String.raw`E_{net} = \frac{kp}{x^3}`}
        />
        <Formula
          expression={String.raw`\boxed{\vec E_{\perp} = -\frac{k\vec p}{x^3}}`}
        />
        <Note>
          <strong>Note:</strong> The result is labelled <M tex="E_1" />{" "}
          in the original. It is the field on the perpendicular bisector, so it
          is written here as <M tex={String.raw`\vec E_{\perp}`} />.
        </Note>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <M tex={String.raw`\vec E_{net}`} /> and <M tex={String.raw`\vec p`} />{" "}
            are in <strong>anti-parallel</strong> direction.
          </li>
        </ul>
      </Section>

      <Section topic={9} n={6} title="Comparison: Axial and Equatorial Fields">
        <Formula
          expression={String.raw`\boxed{E_{axial} = 2\,E_{equatorial}}`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Hence, at large distances, the dipole field falls off{" "}
            <strong>
              not as <M tex={String.raw`\frac{1}{r^2}`} />, but as{" "}
              <M tex={String.raw`\frac{1}{r^3}`} />
            </strong>
            .
          </li>
        </ul>
      </Section>

      <Section
        topic={9}
        n={7}
        title="Torque on a Dipole in a Uniform Electric Field"
      >
        <DipoleTorqueDiagram />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Consider an electric dipole consisting of charge <M tex="+q" /> and{" "}
            <M tex="-q" />, of length <M tex="2a" />, placed in a uniform
            electric field <M tex={String.raw`\vec E`} />, making an angle{" "}
            <M tex={String.raw`\theta`} /> with it.
          </li>
          <li>It has a dipole moment of magnitude:</li>
        </ul>
        <Formula expression={String.raw`p = q \times 2a`} formulaSlug="dipole-moment" />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Force exerted on <M tex="+q" /> by the field:{" "}
            <M tex={String.raw`\vec F = q\vec E`} /> (along{" "}
            <M tex={String.raw`\vec E`} />)
          </li>
          <li>
            Force exerted on <M tex="-q" /> by the field:{" "}
            <M tex={String.raw`\vec F = -q\vec E`} /> (opposite to{" "}
            <M tex={String.raw`\vec E`} />)
          </li>
          <li>
            Total force: <M tex={String.raw`\vec F_{total} = 0`} />
          </li>
          <li>
            <strong>
              The net translational force on a dipole in a uniform{" "}
              <M tex={String.raw`\vec E`} /> field is zero.
            </strong>
          </li>
          <li>
            But <M tex="-q" /> and <M tex="+q" /> form a <strong>couple</strong>,
            which exerts a <strong>torque</strong>.
          </li>
        </ul>
      </Section>

      <Section
        topic={9}
        n={8}
        title="Torque, Equilibrium and Definition of Dipole Moment"
      >
        <p>
          <strong>Torque</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Torque <M tex="=" /> force <M tex="\times" /> perpendicular distance
            between two forces.
          </li>
        </ul>
        <Formula expression={String.raw`\tau = qE \times 2a\sin\theta`} />
        <Formula expression={String.raw`\boxed{\tau = pE\sin\theta}`} formulaSlug="dipole-torque" />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Since the direction of torque is perpendicular to both{" "}
            <M tex={String.raw`\vec p`} /> and <M tex={String.raw`\vec E`} />:
          </li>
        </ul>
        <Formula expression={String.raw`\boxed{\vec\tau = \vec p \times \vec E}`} />

        <p>
          <strong>Equilibrium</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            When <M tex={String.raw`\vec p`} /> is along{" "}
            <M tex={String.raw`\vec E`} />, <M tex={String.raw`\theta = 0^\circ`} />
            , <M tex={String.raw`\tau = pE\sin\theta = 0`} />. The dipole is in{" "}
            <strong>stable equilibrium</strong>.
          </li>
          <li>
            When <M tex={String.raw`\vec p`} /> is anti-parallel to{" "}
            <M tex={String.raw`\vec E`} />,{" "}
            <M tex={String.raw`\theta = 180^\circ`} />,{" "}
            <M tex={String.raw`\tau = pE\sin 180^\circ = 0`} />. The dipole is
            in <strong>unstable equilibrium</strong>.
          </li>
        </ul>

        <p>
          <strong>Maximum and minimum torque</strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            The torque is <strong>maximum</strong> when the dipole is held{" "}
            <strong>perpendicular</strong> to <M tex={String.raw`\vec E`} />.
          </li>
        </ul>
        <Formula
          expression={String.raw`\tau_{max} = pE\sin 90^\circ = pE`}
        />
        <Formula
          expression={String.raw`\tau_{min} = pE\sin 0^\circ = 0`}
        />
        <ul className="list-disc space-y-1 pl-5">
          <li>
            If <M tex="E = 1" /> unit and <M tex={String.raw`\theta = 90^\circ`} />
            , then <M tex="\tau = p" />.
          </li>
        </ul>
        <Note>
          <strong>Definition (dipole moment):</strong> The dipole moment can be
          defined as the <strong>torque acting on an electric dipole</strong>{" "}
          placed <strong>perpendicular</strong> to a uniform electric field of{" "}
          <strong>unit strength</strong>.
        </Note>
      </Section>

      <Section topic={9} n={9} title="Dipole in a Non-Uniform Electric Field">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            In either case, when <M tex={String.raw`\vec p`} /> is{" "}
            <strong>parallel</strong> or <strong>anti-parallel</strong> to{" "}
            <M tex={String.raw`\vec E`} />, the net force is zero,{" "}
            <strong>
              but there is a net force on the dipole if{" "}
              <M tex={String.raw`\vec E`} /> is not uniform
            </strong>
            .
          </li>
        </ul>

        <p>
          <strong>
            (a) When the field is increasing along{" "}
            <M tex={String.raw`\vec p`} />:
          </strong>
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Net force on the dipole is <strong>along <M tex={String.raw`\vec E`} /></strong>.
          </li>
          <li>
            Net torque{" "}
            <M tex={String.raw`= pE\sin\theta = 0 \quad [\theta = 0^\circ]`} />
          </li>
        </ul>

        <p>
          <strong>
            (b) When the field is decreasing along{" "}
            <M tex={String.raw`\vec p`} />:
          </strong>
        </p>
        <Note>
          <strong>Note:</strong> In this case the field decreases along{" "}
          <M tex={String.raw`\vec p`} />. The force is therefore larger on
          <M tex="-q" /> than on <M tex="+q" />.
        </Note>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Net force on the dipole is{" "}
            <strong>opposite to <M tex={String.raw`\vec E`} /></strong>.
          </li>
          <li>
            Net torque{" "}
            <M tex={String.raw`= pE\sin\theta = 0 \quad [\theta = 0^\circ]`} />
          </li>
        </ul>
      </Section>
    </div>
  );
}
