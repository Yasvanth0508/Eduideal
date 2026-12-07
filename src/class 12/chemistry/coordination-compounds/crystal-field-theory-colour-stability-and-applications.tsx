import React from "react";
import { Section, M, Formula, Box, Note } from "./topic-ui";

function OctahedralSplittingDiagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        Energy level diagram (octahedral)
      </p>
      <svg
        viewBox="0 0 540 205"
        className="w-full max-w-[540px]"
        role="img"
        aria-label="Octahedral crystal field splitting diagram"
      >
        {/* Free metal ion */}
        <line x1="25" y1="102" x2="115" y2="102" stroke="#404040" strokeWidth="2" />
        <text x="70" y="122" textAnchor="middle" fontSize="10.5" fill="#525252">
          Free metal ion
        </text>

        {/* Spherical field / Barycentre */}
        <line x1="155" y1="102" x2="255" y2="102" stroke="#737373" strokeWidth="2" />
        <text x="205" y="122" textAnchor="middle" fontSize="10.5" fill="#525252">
          Barycentre
        </text>
        <line x1="115" y1="102" x2="155" y2="102" stroke="#a3a3a3" strokeDasharray="3 3" />

        {/* Dashed barycentre extension */}
        <line x1="255" y1="102" x2="460" y2="102" stroke="#d4d4d4" strokeDasharray="4 3" />

        {/* Splitting lines */}
        <line x1="255" y1="102" x2="325" y2="45" stroke="#a3a3a3" strokeDasharray="4 3" />
        <line x1="255" y1="102" x2="325" y2="148" stroke="#a3a3a3" strokeDasharray="4 3" />

        {/* eg (+3/5 Δo) */}
        <line x1="325" y1="45" x2="405" y2="45" stroke="#C0222E" strokeWidth="2.4" />
        <text x="415" y="49" fontSize="11.5" fontWeight="700" fill="#C0222E">
          e_g (+3/5 Δo = +0.6 Δo)
        </text>

        {/* t2g (-2/5 Δo) */}
        <line x1="325" y1="148" x2="405" y2="148" stroke="#2563eb" strokeWidth="2.4" />
        <text x="415" y="152" fontSize="11.5" fontWeight="700" fill="#2563eb">
          t₂g (−2/5 Δo = −0.4 Δo)
        </text>

        {/* Δo bracket */}
        <line x1="312" y1="48" x2="312" y2="145" stroke="#404040" strokeWidth="1.2" />
        <text x="305" y="100" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#171717">
          Δo
        </text>
      </svg>
    </div>
  );
}

function TetrahedralSplittingDiagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        Energy diagram (tetrahedral)
      </p>
      <svg
        viewBox="0 0 500 185"
        className="w-full max-w-[500px]"
        role="img"
        aria-label="Tetrahedral crystal field splitting diagram"
      >
        <line x1="35" y1="95" x2="145" y2="95" stroke="#737373" strokeWidth="2" />
        <text x="90" y="114" textAnchor="middle" fontSize="10.5" fill="#525252">
          Barycentre
        </text>
        <line x1="145" y1="95" x2="340" y2="95" stroke="#d4d4d4" strokeDasharray="4 3" />

        <line x1="145" y1="95" x2="225" y2="48" stroke="#a3a3a3" strokeDasharray="4 3" />
        <line x1="145" y1="95" x2="225" y2="148" stroke="#a3a3a3" strokeDasharray="4 3" />

        {/* t2 (+2/5 Δt) */}
        <line x1="225" y1="48" x2="310" y2="48" stroke="#C0222E" strokeWidth="2.4" />
        <text x="320" y="52" fontSize="11.5" fontWeight="700" fill="#C0222E">
          t₂ (+2/5 Δt)
        </text>

        {/* e (-3/5 Δt) */}
        <line x1="225" y1="148" x2="310" y2="148" stroke="#2563eb" strokeWidth="2.4" />
        <text x="320" y="152" fontSize="11.5" fontWeight="700" fill="#2563eb">
          e (−3/5 Δt)
        </text>

        <line x1="210" y1="50" x2="210" y2="145" stroke="#404040" strokeWidth="1.2" />
        <text x="202" y="100" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#171717">
          Δt
        </text>
      </svg>
    </div>
  );
}

function ColourWheelDiagram() {
  const sectors = [
    { label: "R", angle: -90, color: "#dc2626" },
    { label: "O", angle: -30, color: "#ea580c" },
    { label: "Y", angle: 30, color: "#ca8a04" },
    { label: "G", angle: 90, color: "#16a34a" },
    { label: "B", angle: 150, color: "#2563eb" },
    { label: "V", angle: 210, color: "#7c3aed" },
  ];

  return (
    <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-4">
      <svg viewBox="0 0 180 180" className="h-40 w-40" aria-label="Complementary colour wheel">
        <circle cx="90" cy="90" r="64" fill="none" stroke="#e5e5e5" strokeWidth="1.5" />
        {/* Complementary lines */}
        <line x1="90" y1="26" x2="90" y2="154" stroke="#d4d4d4" strokeDasharray="3 3" />
        <line x1="35" y1="58" x2="145" y2="122" stroke="#d4d4d4" strokeDasharray="3 3" />
        <line x1="145" y1="58" x2="35" y2="122" stroke="#d4d4d4" strokeDasharray="3 3" />

        {sectors.map((s) => {
          const rad = (s.angle * Math.PI) / 180;
          const x = 90 + Math.cos(rad) * 64;
          const y = 90 + Math.sin(rad) * 64;
          return (
            <g key={s.label}>
              <circle cx={x} cy={y} r="14" fill={s.color} />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#fff"
              >
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>
      <span className="mt-1 text-xs font-medium text-neutral-600">
        Complementary colour wheel (opposite pairs)
      </span>
    </div>
  );
}

function SynergicBondingDiagram() {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-xs font-semibold text-neutral-700">
        Synergic bonding in metal carbonyls (M–C&equiv;O)
      </p>
      <svg
        viewBox="0 0 420 135"
        className="w-full max-w-[420px]"
        role="img"
        aria-label="Synergic sigma and pi back bonding in M-CO"
      >
        <text x="65" y="75" textAnchor="middle" fontSize="22" fontWeight="700" fill="#C0222E">
          M
        </text>
        <text x="235" y="75" textAnchor="middle" fontSize="22" fontWeight="700" fill="#171717">
          C
        </text>
        <text x="345" y="75" textAnchor="middle" fontSize="22" fontWeight="700" fill="#2563eb">
          O
        </text>

        {/* Triple bond C≡O */}
        <line x1="255" y1="62" x2="322" y2="62" stroke="#404040" strokeWidth="1.8" />
        <line x1="255" y1="68" x2="322" y2="68" stroke="#404040" strokeWidth="1.8" />
        <line x1="255" y1="74" x2="322" y2="74" stroke="#404040" strokeWidth="1.8" />

        {/* Sigma bond C -> M */}
        <line x1="212" y1="68" x2="96" y2="68" stroke="#16a34a" strokeWidth="2.2" />
        <polygon points="88,68 98,63 98,73" fill="#16a34a" />
        <text x="150" y="60" textAnchor="middle" fontSize="11" fontWeight="600" fill="#16a34a">
          σ bond (C &rarr; M)
        </text>

        {/* Pi back-bond M -> CO (top and bottom arcs) */}
        <path
          d="M 80 50 Q 150 18 220 48"
          fill="none"
          stroke="#C0222E"
          strokeWidth="1.8"
          strokeDasharray="4 2"
        />
        <polygon points="224,50 214,43 217,52" fill="#C0222E" />
        <text x="150" y="22" textAnchor="middle" fontSize="11" fontWeight="600" fill="#C0222E">
          π back-bond (M &rarr; π* of CO)
        </text>

        <path
          d="M 80 88 Q 150 120 220 90"
          fill="none"
          stroke="#C0222E"
          strokeWidth="1.8"
          strokeDasharray="4 2"
        />
        <polygon points="224,88 217,86 214,95" fill="#C0222E" />
      </svg>
    </div>
  );
}

export default function CrystalFieldTheoryColourStabilityAndApplicationsTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={10} n={1} title="Crystal Field Theory (CFT): assumptions">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>CFT is based on an electrostatic model.</li>
          <li>
            (i) Anionic ligands are negatively charged. Neutral ligands are
            treated as point dipoles, with the negative end oriented towards the
            central metal atom.
          </li>
          <li>
            (ii) The interaction between the central metal atom and the ligands
            is completely electrostatic (ionic). There is no intermixing of
            orbitals, and no overlap of electrons in metal orbitals.
          </li>
        </ul>
      </Section>

      <Section topic={10} n={2} title="Degenerate d-orbitals">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            In a normal gaseous atom, all five <M tex="d" />-orbitals (
            <M tex="d_{xy}, d_{yz}, d_{zx}, d_{x^2-y^2}, d_{z^2}" />) have equal
            energy. They are called degenerate orbitals.
          </li>
          <li>
            The <M tex="t_{2g}" /> set (<M tex="d_{xy}, d_{yz}, d_{zx}" />)
            lies between the axes. The <M tex="e_g" /> set (
            <M tex="d_{x^2-y^2}, d_{z^2}" />) lies along the axes.
          </li>
          <li>
            Non-axial orbitals (<M tex="t_{2g}" />) are the triply degenerate
            set.
          </li>
          <li>
            Axial orbitals (<M tex="e_g" />) are the evenly degenerate set.
          </li>
          <li>
            ★ When the ligands approach, the <M tex="d" />-orbitals no longer
            have the same energy. The <M tex="t_{2g}" /> and <M tex="e_g" />{" "}
            sets have different energies. This loss of degeneracy is called{" "}
            <strong>crystal field splitting</strong>.
          </li>
        </ul>
        <Note>
          <strong>Note:</strong> if the ligands surround the central metal atom
          symmetrically, crystal field splitting does not take place, so no loss
          of degeneracy is observed.
        </Note>
      </Section>

      <Section
        topic={10}
        n={3}
        title="Crystal field splitting in octahedral entities"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Because the ligands approach along the <M tex="x, y" /> and{" "}
            <M tex="z" /> axes, the <M tex="t_{2g}" /> orbitals (which lie
            between the axes) feel the least repulsion, so their energy is
            lowered.
          </li>
          <li>
            The <M tex="e_g" /> orbitals (<M tex="d_{x^2-y^2}" /> and{" "}
            <M tex="d_{z^2}" />) lie along the axes, feel greater repulsion, and
            their energy is raised.
          </li>
          <li>
            This gives the crystal field splitting, that is, the loss of
            degeneracy.
          </li>
        </ul>

        <OctahedralSplittingDiagram />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Isolated gaseous metal atom: five <M tex="d" />-orbitals at the same
            energy.
          </li>
          <li>
            Average energy (barycentre) of the orbitals in a spherical crystal
            field.
          </li>
          <li>
            <M tex="e_g" /> raised by <M tex="+3/5\,\Delta_o\ (0.6\,\Delta_o)" />.
          </li>
          <li>
            <M tex="t_{2g}" /> lowered by{" "}
            <M tex="-2/5\,\Delta_o\ (0.4\,\Delta_o)" />.
          </li>
          <li>
            Crystal field splitting energy <M tex="= \Delta_o" />, the
            difference in energy between <M tex="e_g" /> and <M tex="t_{2g}" />.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Crystal field stabilisation energy (CFSE)
        </p>
        <Formula
          expression={String.raw`\mathrm{CFSE}\ (\Delta_o) = \left[(-4 \times n_{e^-\text{ in }t_{2g}}) + (+6 \times n_{e^-\text{ in }e_g})\right]\mathrm{Dq}`}
        />
        <p className="text-sm text-neutral-600">
          where <M tex="\mathrm{Dq}" /> is the unit.
        </p>
      </Section>

      <Section topic={10} n={4} title="Spectrochemical series">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The value of <M tex="\Delta_o" /> depends on the field generated by
            the ligands.
          </li>
          <li>
            The arrangement of ligands in increasing order of their field
            strength is called the <strong>spectrochemical series</strong>.
          </li>
          <li>
            Ligand strength order by donor atom: C-donor atom &gt; N-donor atom
            &gt; O-donor atom &gt; halogen donor atom.
          </li>
          <li>
            Series (weakest to strongest):{" "}
            <M tex="\mathrm{I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < OH^- < C_2O_4^{2-} < H_2O < NCS^- < EDTA^{4-} < NH_3 < en < CN^- < CO}" />
          </li>
        </ul>
      </Section>

      <Section topic={10} n={5} title="Factors on which CFSE (Δo) depends">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Oxidation number of the metal.</li>
          <li>Size of the metal.</li>
          <li>Geometry of the complex.</li>
          <li>Strength of the ligands.</li>
        </ol>
      </Section>

      <Section topic={10} n={6} title="High spin and low spin complexes">
        <div className="grid gap-4 md:grid-cols-2">
          <Box title="Case 1: weak field ligand (Δo < pairing energy)">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                Electrons enter the <M tex="e_g" /> orbitals before pairing in{" "}
                <M tex="t_{2g}" />, because the energy needed for pairing is
                larger than <M tex="\Delta_o" />.
              </li>
              <li>Weak ligands therefore form high spin complexes.</li>
            </ul>
          </Box>
          <Box title="Case 2: strong field ligand (Δo > pairing energy)">
            <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>
                The fourth electron pairs with an electron in{" "}
                <M tex="t_{2g}" />, and <M tex="e_g" /> remains vacant.
              </li>
              <li>
                <M tex="\Delta_o" /> is high because the ligands are strong, so
                the complex is a low spin complex, with more paired electrons.
              </li>
            </ul>
          </Box>
        </div>
      </Section>

      <Section
        topic={10}
        n={7}
        title="Crystal field splitting in tetrahedral complexes"
      >
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Ligands approach the non-axial orbitals (<M tex="t_{2g}" />) and
            not the axial orbitals (<M tex="e_g" />).
          </li>
        </ul>

        <TetrahedralSplittingDiagram />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="t_2\ (d_{xy}, d_{yz}, d_{zx})" /> raised by{" "}
            <M tex="+2/5\,\Delta_t" />.
          </li>
          <li>
            <M tex="e\ (d_{x^2-y^2}, d_{z^2})" /> lowered by{" "}
            <M tex="-3/5\,\Delta_t" />.
          </li>
        </ul>

        <Formula
          expression={String.raw`\Delta_t = \left[(+4 \times n_{e^-\text{ in }t_2}) + (-6 \times n_{e^-\text{ in }e})\right]\mathrm{Dq}`}
        />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            In tetrahedral complexes the <M tex="d" />-orbital splitting is
            smaller. The splitting energies are not large enough to force
            pairing.
          </li>
        </ul>
      </Section>

      <Section topic={10} n={8} title="Colour of coordination compounds">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            When white light enters a coordination compound solution, the
            solution absorbs light of a particular wavelength (
            <M tex="\lambda" />) or frequency (<M tex="\nu" />).
          </li>
        </ul>
        <Formula
          expression={String.raw`c = \lambda\nu \quad (c = 3 \times 10^8\ \mathrm{m/s}), \qquad \nu = \frac{c}{\lambda}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>The solution then transmits the complementary colour.</li>
        </ul>

        <div className="grid items-center gap-4 md:grid-cols-2">
          <Box title="Complementary colour chart">
            <ul className="space-y-1 text-neutral-700">
              <li>Violet &#8652; Yellow</li>
              <li>Blue &#8652; Orange</li>
              <li>Green &#8652; Red</li>
              <li>Yellow &#8652; Violet</li>
              <li>Orange &#8652; Blue</li>
              <li>Red &#8652; Green</li>
            </ul>
          </Box>
          <ColourWheelDiagram />
        </div>

        <p className="pt-2 font-semibold text-neutral-900">
          Example: <M tex="[\mathrm{Ti(H_2O)_6}]^{3+}" />
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="{}_{22}\mathrm{Ti}^{3+}" /> has <M tex="3d^1" />. After the
            ligand approaches, the single electron is in <M tex="t_{2g}" />, and{" "}
            <M tex="e_g" /> is empty.
          </li>
          <li>
            According to CFT, <M tex="\mathrm{Ti}^{3+}" /> requires 498 nm
            radiation (yellow-green light).
          </li>
          <li>
            After absorbing the 498 nm radiation, it shows a{" "}
            <M tex="d\text{–}d" /> transition, in which an electron moves from{" "}
            <M tex="t_{2g}" /> to <M tex="e_g" />.
          </li>
          <li>The complex then emits purple-violet colour.</li>
          <li>
            ★ If the ligands are removed, there is no loss of degeneracy and no
            crystal field splitting, so the compound will appear colourless.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          Example: <M tex="\mathrm{CuSO_4\cdot 5H_2O}" />
        </p>
        <Formula
          expression={String.raw`\mathrm{CuSO_4\cdot 5H_2O} \xrightarrow{\Delta} \mathrm{CuSO_4} + 5\mathrm{H_2O}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Blue vitriol (hydrate) &rarr; <M tex="\mathrm{CuSO_4}" />{" "}
            (colourless)
          </li>
        </ul>
      </Section>

      <Section topic={10} n={9} title="Limitations of crystal field theory">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>It does not explain covalent bonding.</li>
          <li>
            CFT treats ligands as anionic or neutral dipoles, with the negative
            end toward the metal. According to this, the strength order should
            be X &gt; O &gt; N &gt; C. However, the actual order is the opposite.
          </li>
        </ol>
      </Section>

      <Section topic={10} n={10} title="Bonding in carbonyl compounds [CO]">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Carbonyl compounds usually form homoleptic complexes.</li>
          <li>
            Examples:
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <M tex="\mathrm{Ni(CO)_4}" />: tetrahedral.
              </li>
              <li>
                <M tex="\mathrm{Fe(CO)_5}" />: trigonal bipyramidal.
              </li>
              <li>
                <M tex="\mathrm{Cr(CO)_6}" />: octahedral.
              </li>
              <li>
                <M tex="[\mathrm{Mn_2(CO)_{10}}]" />: two square-pyramidal{" "}
                <M tex="\mathrm{Mn(CO)_5}" /> units joined by an{" "}
                <M tex="\mathrm{Mn\text{–}Mn}" /> bond.
              </li>
              <li>
                <M tex="[\mathrm{Co_2(CO)_8}]" />: two{" "}
                <M tex="\mathrm{Co}" /> atoms bridged by two{" "}
                <M tex="\mathrm{CO}" /> groups with a{" "}
                <M tex="\mathrm{Co\text{–}Co}" /> bond.
              </li>
            </ul>
          </li>
          <li>
            ★ <M tex="\mathrm{CO}" /> forms the strongest bonds with metals,
            because the bonding between the metal and <M tex="\mathrm{CO}" />{" "}
            involves both <M tex="s" /> and <M tex="p" /> orbitals.
          </li>
          <li>
            (i) The first <M tex="\sigma" /> bond is formed by donation of a
            lone pair from the carbon of <M tex="\mathrm{CO}" /> into a vacant{" "}
            <M tex="d" />-orbital of the metal.
          </li>
          <li>
            (ii) A <M tex="\pi" /> bond is formed when a lone pair from the
            metal is donated into the anti-bonding vacant orbital of the{" "}
            <M tex="\mathrm{CO}" /> ligand. This is back bonding.
          </li>
        </ul>

        <SynergicBondingDiagram />

        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            ★ This type of bonding is called <strong>synergic bonding</strong>.
            Because of synergic bonding, <M tex="\mathrm{CO}" /> ligands form
            strong bonds with the metal.
          </li>
          <li>
            ★ <M tex="\mathrm{CO}" />, <M tex="\mathrm{CN^-}" /> and{" "}
            <M tex="\mathrm{NO}" /> form synergic bonds.
          </li>
        </ul>
      </Section>

      <Section topic={10} n={11} title="Stability of coordination compounds">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            The stability of a complex compound in solution refers to the degree
            of association between the two species involved in equilibrium.
          </li>
          <li>Stepwise formation &amp; constants:</li>
        </ul>
        <Formula
          expression={String.raw`\begin{aligned}
\mathrm{M} + \mathrm{L} \rightleftharpoons \mathrm{ML} \qquad & K_1 = \frac{[\mathrm{ML}]}{[\mathrm{M}][\mathrm{L}]} \\
\mathrm{ML} + \mathrm{L} \rightleftharpoons \mathrm{ML_2} \qquad & K_2 = \frac{[\mathrm{ML_2}]}{[\mathrm{ML}][\mathrm{L}]} \\
\mathrm{ML_2} + \mathrm{L} \rightleftharpoons \mathrm{ML_3} \qquad & K_3 = \frac{[\mathrm{ML_3}]}{[\mathrm{ML_2}][\mathrm{L}]} \\
\mathrm{ML_3} + \mathrm{L} \rightleftharpoons \mathrm{ML_4} \qquad & K_4 = \frac{[\mathrm{ML_4}]}{[\mathrm{ML_3}][\mathrm{L}]}
\end{aligned}`}
        />
        <Formula
          expression={String.raw`\beta = K_1 \times K_2 \times K_3 \times K_4 = \frac{[\mathrm{ML_4}]}{[\mathrm{M}][\mathrm{L}]^4}`}
        />
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="\beta" /> is the overall stability of the complex.
          </li>
          <li>
            <M tex="K_1 > K_2 > K_3 > K_4" />, and stability decreases down the
            series. &darr; instability.
          </li>
          <li>
            <M tex="K_{\text{inst}} \propto \frac{1}{\beta}" />.{" "}
            <M tex="K_{\text{inst}}" /> is the{" "}
            <strong>instability constant</strong>.
          </li>
        </ul>
      </Section>

      <Section
        topic={10}
        n={12}
        title="Importance and applications of coordination compounds"
      >
        <p>
          Coordination compounds are essential in both nature and industry.
        </p>

        <p className="pt-2 font-semibold text-neutral-900">
          In biological systems
        </p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            <strong>Haemoglobin</strong> carries oxygen in blood. It is a
            coordination molecule with <M tex="\mathrm{Fe}^{2+}" /> as the
            central atom and a porphyrin ring structure.
          </li>
          <li>
            <strong>Cobalamin</strong> (cyanocobalamin, vitamin{" "}
            <M tex="\mathrm{B_{12}}" />) is a coordination molecule containing
            the metal cobalt.
          </li>
          <li>
            <strong>Chlorophyll</strong>, the pigment responsible for the green
            colour of plants and for photosynthesis, is a coordination molecule
            containing a magnesium central atom.
          </li>
        </ol>

        <p className="pt-2 font-semibold text-neutral-900">
          Metallurgical uses
        </p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Metal extraction from ores involves complicated structures. Silver
            and gold, for example, form complexes with{" "}
            <M tex="\mathrm{NaCN}" /> when dissolved in it. This method is used
            to extract them.
          </li>
          <li>
            <strong>Mond&apos;s process</strong>, used to purify nickel,
            converts impure <M tex="\mathrm{Ni}" /> to{" "}
            <M tex="[\mathrm{Ni(CO)_4}]" />. This complex is then decomposed to
            yield free and pure nickel.
          </li>
        </ol>

        <p className="pt-2 font-semibold text-neutral-900">
          Analytical chemistry
        </p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            Metals are detected analytically using complex formation. For
            example, <M tex="\mathrm{Cu}^{2+}" /> ions can be identified by
            forming their complex.
          </li>
          <li>
            Coordination chemistry can be used to calculate the hardness of
            water.
          </li>
          <li>
            Nickel can be detected by treating it with dimethylglyoxime (DMG).
            Nickel and DMG form a red-coloured complex.
          </li>
          <li>
            <M tex="\mathrm{Ag^+}" /> and <M tex="\mathrm{Hg^{2+}}" /> can be
            separated by dissolving <M tex="\mathrm{AgCl}" /> in{" "}
            <M tex="\mathrm{NH_3}" /> to form a complex, whereas{" "}
            <M tex="\mathrm{Hg_2Cl_2}" /> forms an intractable black material.
          </li>
        </ol>

        <p className="pt-2 font-semibold text-neutral-900">
          Pharmaceutical uses
        </p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            <strong>Cisplatin</strong>,{" "}
            <M tex="\text{cis-}[\mathrm{Pt(NH_3)_2Cl_2}]" />, is a frequently
            used anti-tumour drug.
          </li>
          <li>
            Lead toxicity is treated with a combination of calcium and EDTA.
          </li>
          <li>
            Excess copper and iron in animal systems are eliminated by forming
            complexes with chelating ligands such as D-penicillamine and
            desferrioxamine B.
          </li>
        </ol>
      </Section>
    </div>
  );
}
