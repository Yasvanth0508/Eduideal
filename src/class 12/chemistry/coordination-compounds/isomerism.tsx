import React from "react";
import { Section, M } from "./topic-ui";

function SquarePlanarCard({
  label,
  metal,
  tl,
  tr,
  bl,
  br,
}: {
  label: string;
  metal: string;
  tl: string;
  tr: string;
  bl: string;
  br: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-3">
      <svg viewBox="0 0 160 120" className="h-24 w-36" aria-label={label}>
        <polygon
          points="38,24 122,24 122,96 38,96"
          fill="none"
          stroke="#e5e5e5"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <line x1="80" y1="60" x2="38" y2="24" stroke="#404040" strokeWidth="1.5" />
        <line x1="80" y1="60" x2="122" y2="24" stroke="#404040" strokeWidth="1.5" />
        <line x1="80" y1="60" x2="38" y2="96" stroke="#404040" strokeWidth="1.5" />
        <line x1="80" y1="60" x2="122" y2="96" stroke="#404040" strokeWidth="1.5" />
        <circle cx="80" cy="60" r="12" fill="#C0222E" />
        <text x="80" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
          {metal}
        </text>
        <text x="26" y="22" textAnchor="middle" fontSize="11" fontWeight="600" fill="#171717">
          {tl}
        </text>
        <text x="134" y="22" textAnchor="middle" fontSize="11" fontWeight="600" fill="#171717">
          {tr}
        </text>
        <text x="26" y="104" textAnchor="middle" fontSize="11" fontWeight="600" fill="#171717">
          {bl}
        </text>
        <text x="134" y="104" textAnchor="middle" fontSize="11" fontWeight="600" fill="#171717">
          {br}
        </text>
      </svg>
      <span className="mt-1 text-xs font-semibold text-neutral-700">{label}</span>
    </div>
  );
}

function OctahedralCard({
  label,
  metal,
  top,
  bottom,
  tl,
  tr,
  bl,
  br,
}: {
  label: string;
  metal: string;
  top: string;
  bottom: string;
  tl: string;
  tr: string;
  bl: string;
  br: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-neutral-200 bg-white p-3">
      <svg viewBox="0 0 180 140" className="h-28 w-40" aria-label={label}>
        <polygon
          points="42,42 138,42 138,98 42,98"
          fill="none"
          stroke="#e5e5e5"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <line x1="90" y1="70" x2="90" y2="20" stroke="#404040" strokeWidth="1.4" />
        <line x1="90" y1="70" x2="90" y2="120" stroke="#404040" strokeWidth="1.4" />
        <line x1="90" y1="70" x2="42" y2="42" stroke="#404040" strokeWidth="1.4" />
        <line x1="90" y1="70" x2="138" y2="42" stroke="#404040" strokeWidth="1.4" />
        <line x1="90" y1="70" x2="42" y2="98" stroke="#404040" strokeWidth="1.4" />
        <line x1="90" y1="70" x2="138" y2="98" stroke="#404040" strokeWidth="1.4" />
        <circle cx="90" cy="70" r="12" fill="#C0222E" />
        <text x="90" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">
          {metal}
        </text>
        <text x="90" y="14" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#171717">
          {top}
        </text>
        <text x="90" y="134" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#171717">
          {bottom}
        </text>
        <text x="26" y="42" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#171717">
          {tl}
        </text>
        <text x="154" y="42" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#171717">
          {tr}
        </text>
        <text x="26" y="104" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#171717">
          {bl}
        </text>
        <text x="154" y="104" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#171717">
          {br}
        </text>
      </svg>
      <span className="mt-1 text-xs font-semibold text-neutral-700">{label}</span>
    </div>
  );
}

function MirrorPair({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
      {left}
      <div className="hidden h-28 border-l-2 border-dashed border-neutral-300 sm:block" />
      {right}
    </div>
  );
}

export default function IsomerismTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={8} n={1} title="Definition">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Compounds with the same molecular formula but different arrangements
            of atoms, and therefore different properties, are called isomers.
            The phenomenon is called isomerism.
          </li>
        </ul>
      </Section>

      <Section topic={8} n={2} title="Types">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Structural isomerism</li>
          <li>Stereoisomerism</li>
        </ol>
      </Section>

      <Section topic={8} n={3} title="Structural isomerism">
        <p>
          Compounds have the same molecular formula but different structural
          arrangements.
        </p>

        <p className="pt-2 font-semibold text-neutral-900">
          (a) Ionisation isomerism
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="[\mathrm{Co(NH_3)_5SO_4}]\mathrm{Br}" /> and{" "}
            <M tex="[\mathrm{Co(NH_3)_5Br}]\mathrm{SO_4}" /> differ in their
            counter ion (primary valency).
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          (b) Linkage isomerism
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="[\mathrm{Co(NH_3)_5(ONO)}]\mathrm{Cl_2}" /> (red) and{" "}
            <M tex="[\mathrm{Co(NH_3)_5(NO_2)}]\mathrm{Cl_2}" /> (yellow)
          </li>
          <li>
            ★ Linkage isomerism arises from ambidentate ligands.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          (c) Coordination isomerism
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="[\mathrm{Cr(NH_3)_6}][\mathrm{Co(CN)_6}]" /> and{" "}
            <M tex="[\mathrm{Co(NH_3)_6}][\mathrm{Cr(CN)_6}]" />
          </li>
          <li>
            ★ They differ in the ligands distributed between the two
            coordination entities.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">
          (d) Solvate (hydrate) isomerism
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <M tex="[\mathrm{Cr(H_2O)_6}]\mathrm{Cl_3}" /> (violet) and{" "}
            <M tex="[\mathrm{Cr(H_2O)_5Cl}]\mathrm{Cl_2\cdot H_2O}" />{" "}
            (grey-green)
          </li>
          <li>
            ★ They differ in whether <M tex="\mathrm{H_2O}" /> is a ligand or
            a water of crystallisation.
          </li>
        </ul>
      </Section>

      <Section topic={8} n={4} title="Stereoisomerism">
        <p>
          Compounds with the same molecular formula but different
          three-dimensional arrangements of atoms in space.
        </p>

        <p className="pt-2 font-semibold text-neutral-900">
          (a) Geometrical isomerism
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            In square planar complexes, two similar ligands at opposite
            positions (180&deg; apart) form the <strong>trans isomer</strong>.
            Two similar ligands at adjacent positions (90&deg; apart) form the{" "}
            <strong>cis isomer</strong>.
          </li>
        </ul>

        <p className="pt-1 font-semibold text-neutral-900">
          Geometrical isomers of <M tex="[\mathrm{Pt(NH_3)_2Cl_2}]" />:
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <SquarePlanarCard
            label="cis isomer"
            metal="Pt"
            tl="NH₃"
            tr="Cl"
            bl="NH₃"
            br="Cl"
          />
          <SquarePlanarCard
            label="trans isomer"
            metal="Pt"
            tl="NH₃"
            tr="Cl"
            bl="Cl"
            br="NH₃"
          />
        </div>

        <p className="pt-2 font-semibold text-neutral-900">
          Mabcd type (square planar):
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <SquarePlanarCard label="(I)" metal="M" tl="a" tr="b" bl="d" br="c" />
          <SquarePlanarCard label="(II)" metal="M" tl="a" tr="c" bl="d" br="b" />
          <SquarePlanarCard label="(III)" metal="M" tl="a" tr="b" bl="c" br="d" />
        </div>

        <p className="pt-2 font-semibold text-neutral-900">
          <M tex="\mathrm{M(AB)_2}" /> type:
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <SquarePlanarCard label="cis" metal="M" tl="A" tr="A" bl="B" br="B" />
          <SquarePlanarCard label="trans" metal="M" tl="A" tr="B" bl="B" br="A" />
        </div>

        <p className="pt-2 font-semibold text-neutral-900">
          Geometrical isomerism in octahedral complexes
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Cis and trans isomers of{" "}
            <M tex="[\mathrm{Co(NH_3)_4Cl_2}]^+" /> are drawn as octahedral
            structures.
          </li>
        </ul>
        <div className="grid gap-3 sm:grid-cols-2">
          <OctahedralCard
            label="cis-[Co(NH₃)₄Cl₂]⁺"
            metal="Co"
            top="Cl"
            bottom="NH₃"
            tl="Cl"
            tr="NH₃"
            bl="NH₃"
            br="NH₃"
          />
          <OctahedralCard
            label="trans-[Co(NH₃)₄Cl₂]⁺"
            metal="Co"
            top="Cl"
            bottom="Cl"
            tl="NH₃"
            tr="NH₃"
            bl="NH₃"
            br="NH₃"
          />
        </div>

        <p className="pt-2 font-semibold text-neutral-900">
          <M tex="\mathrm{Ma_3b_3}" /> type:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Cis form, also called <strong>facial (fac)</strong> isomer.
          </li>
          <li>
            Trans form, also called <strong>meridional (mer)</strong> isomer.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{M(AB)_3}" /> type:
            </strong>{" "}
            cis and trans isomers are drawn.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{M(AA)_2b_2}" /> type:
            </strong>{" "}
            cis and trans isomers are drawn.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{M(AA)_2bc}" /> type:
            </strong>{" "}
            cis and trans isomers of{" "}
            <M tex="[\mathrm{Co(en)_2(NH_3)(Cl)}]^{2+}" /> are drawn.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{M(AA)a_2b_2}" /> type:
            </strong>{" "}
            cis and trans isomers are drawn.
          </li>
          <li>
            <strong>
              <M tex="\mathrm{Ma_2b_2c_2}" /> type:
            </strong>{" "}
            cis and trans isomers are drawn.
          </li>
        </ul>

        <p className="pt-3 font-semibold text-neutral-900">
          (b) Optical isomerism
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Compounds with the same formula but different optical activity. They
            are also called <strong>enantiomers</strong>, because they are
            non-superimposable mirror images of each other.
          </li>
        </ul>

        <p className="pt-2 font-semibold text-neutral-900">Mabcdef type</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Example: optical isomers of{" "}
            <M tex="[\mathrm{Pt(Cl)(Br)(I)(Py)(NO_2)(NH_3)}]" />.
          </li>
        </ul>
        <MirrorPair
          left={
            <OctahedralCard
              label="d-isomer"
              metal="Pt"
              top="Br"
              bottom="I"
              tl="Py"
              tr="NO₂"
              bl="Cl"
              br="NH₃"
            />
          }
          right={
            <OctahedralCard
              label="l-isomer"
              metal="Pt"
              top="Br"
              bottom="I"
              tl="NO₂"
              tr="Py"
              bl="NH₃"
              br="Cl"
            />
          }
        />

        <p className="pt-2 font-semibold text-neutral-900">
          <M tex="\mathrm{M(AA)_3}" /> type
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Example: optical isomers of <M tex="[\mathrm{Co(en)_3}]^{3+}" />.
          </li>
        </ul>
        <MirrorPair
          left={
            <OctahedralCard
              label="d-[Co(en)₃]³⁺"
              metal="Co"
              top="en"
              bottom="en"
              tl="en"
              tr="en"
              bl="en"
              br="en"
            />
          }
          right={
            <OctahedralCard
              label="l-[Co(en)₃]³⁺"
              metal="Co"
              top="en"
              bottom="en"
              tl="en"
              tr="en"
              bl="en"
              br="en"
            />
          }
        />

        <p className="pt-2 font-semibold text-neutral-900">
          Cis <M tex="\mathrm{M(AA)_2b_2}" /> type
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Example: optical isomers of <M tex="[\mathrm{RhCl_2(en)_2}]^+" />.
          </li>
          <li>
            The optically active isomer is{" "}
            <M tex="\text{cis-}[\mathrm{RhCl_2(en)_2}]^+" />.
          </li>
        </ul>
        <MirrorPair
          left={
            <OctahedralCard
              label="d-cis-[RhCl₂(en)₂]⁺"
              metal="Rh"
              top="Cl"
              bottom="en"
              tl="Cl"
              tr="en"
              bl="en"
              br="en"
            />
          }
          right={
            <OctahedralCard
              label="l-cis-[RhCl₂(en)₂]⁺"
              metal="Rh"
              top="Cl"
              bottom="en"
              tl="en"
              tr="Cl"
              bl="en"
              br="en"
            />
          }
        />

        <p className="pt-2 font-semibold text-neutral-900">
          Cis <M tex="\mathrm{M(AA)b_2c_2}" /> type
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Example: optical isomers of{" "}
            <M tex="[\mathrm{CoCl_2(en)(NH_3)_2}]^+" />.
          </li>
        </ul>
        <MirrorPair
          left={
            <OctahedralCard
              label="d-cis-[CoCl₂(en)(NH₃)₂]⁺"
              metal="Co"
              top="Cl"
              bottom="NH₃"
              tl="Cl"
              tr="en"
              bl="NH₃"
              br="en"
            />
          }
          right={
            <OctahedralCard
              label="l-cis-[CoCl₂(en)(NH₃)₂]⁺"
              metal="Co"
              top="Cl"
              bottom="NH₃"
              tl="en"
              tr="Cl"
              bl="en"
              br="NH₃"
            />
          }
        />
      </Section>
    </div>
  );
}
