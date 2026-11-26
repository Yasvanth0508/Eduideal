import React from "react";
import { Section, Note, Table, Box } from "./topic-ui";

export default function PositionInPeriodicTableTopic() {
  return (
    <div className="w-full text-neutral-900">
      <Section topic={1} n={1} title="Position of d-block and f-block elements">
        <Box title="d-block elements">
          Elements of groups 3 to 12 of the modern periodic table. Their valence electrons enter the (n−1)d orbitals. The four series are 3d (n = 4), 4d (n = 5), 5d (n = 6) and 6d (n = 7). They are also called transition elements because they show transitional, or bridging, behaviour between the s-block and p-block.
        </Box>
        <Box title="Transition element">
          An element with an incompletely filled d-subshell in its ground state or in any of its common oxidation states. Every transition element is a d-block element, but not every d-block element is a transition element. Zn, Cd and Hg have a completely filled d¹⁰ configuration and are called pseudo-transition elements.
        </Box>
        <Box title="f-block elements">
          Inner transition elements, in which electrons enter the (n−2)f orbitals. They are placed separately at the bottom of the periodic table and form a subset of the 6th and 7th periods. Lanthanoids (La to Lu, with 4f filling) belong to the 6th period. Actinoids (Ac to Lr, with 5f filling) belong to the 7th period.
        </Box>
      </Section>

      <Section topic={1} n={2} title="Electronic configuration of the d-block elements">
        <p>
          The general electronic configuration of d-block elements is (n−1)d¹⁻¹⁰ ns¹⁻². The exceptions to this rule are Cr, Cu and Pd, explained below.
        </p>
        <Table
          head={["Element", "Z", "Configuration"]}
          rows={[
            ["Sc", "21", "[Ar] 3d¹ 4s²"],
            ["Ti", "22", "[Ar] 3d² 4s²"],
            ["V", "23", "[Ar] 3d³ 4s²"],
            ["Cr", "24", "[Ar] 3d⁵ 4s¹"],
            ["Mn", "25", "[Ar] 3d⁵ 4s²"],
            ["Fe", "26", "[Ar] 3d⁶ 4s²"],
            ["Co", "27", "[Ar] 3d⁷ 4s²"],
            ["Ni", "28", "[Ar] 3d⁸ 4s²"],
            ["Cu", "29", "[Ar] 3d¹⁰ 4s¹"],
            ["Zn", "30", "[Ar] 3d¹⁰ 4s²"],
          ]}
        />
        <Note>
          In d-block elements both the ns and (n−1)d electrons take part in bonding. The energy gap between ns and (n−1)d is very small, so electrons can move between them easily. This is the main reason for variable oxidation states.
        </Note>
      </Section>

      <Section topic={1} n={3} title="Exceptions and common ion configurations">
        <Box title="Exceptions: Cr, Cu and Pd">
          Cr (3d⁵ 4s¹) and Cu (3d¹⁰ 4s¹) have one electron moved from 4s into 3d. Pd (4d¹⁰ 5s⁰) has its 5s electrons moved into 4d. A half-filled or completely filled d-subshell is extra stable, which is the reason for these exceptions.
        </Box>
        <Box title="Configurations of common ions">
          Cr³⁺ = [Ar] 3d³; Cu⁺ = [Ar] 3d¹⁰; Co²⁺ = [Ar] 3d⁷; Mn²⁺ = [Ar] 3d⁵; Fe³⁺ = [Ar] 3d⁵. When a transition metal forms an ion, the 4s electrons are removed first, followed by 3d electrons.
        </Box>
      </Section>

      <Section topic={1} n={4} title="Electronic configuration of f-block elements">
        <Table
          head={["Series", "Electrons enter", "General configuration", "Elements"]}
          rows={[
            ["Lanthanoids", "4f", "4f⁰⁻¹⁴ 5d⁰⁻¹ 6s²", "Ce (58) to Lu (71), 14 elements"],
            ["Actinoids", "5f", "5f¹⁻¹⁴ 6d⁰⁻¹ 7s²", "Th (90) to Lr (103), 14 elements"],
          ]}
        />
        <Note>
          La (57) and Ac (89) are the first members of their series. Their configurations are 5d¹ 6s² and 6d¹ 7s² respectively.
        </Note>
      </Section>
    </div>
  );
}