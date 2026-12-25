export interface StudyPhase {
  phase: string;
  time: string;
  desc: string;
  status: string;
}

const review: StudyPhase = {
  phase: "Review and test",
  time: "Day 7",
  desc: "Recall the formulas from Flash Cards, try the chapter questions and use Progress to identify topics to revisit.",
  status: "Practice Arena",
};

const plan = (
  ...phases: [phase: string, desc: string, status: string][]
): StudyPhase[] => [
  ...phases.map(([phase, desc, status], i) => ({
    phase,
    time: `Days ${2 * i + 1}–${2 * i + 2}`,
    desc,
    status,
  })),
  review,
];

export const physicsStudyPlans: Record<string, StudyPhase[]> = {
  "current-electricity": plan(
    [
      "See what a current is",
      "Read topics 1–4. Count the electrons in a small current, stretch the wire in 3D Models and read five colour-coded resistors.",
      "Learning Hub",
    ],
    [
      "Look inside the wire",
      "Study topics 5–7. Change the field and the relaxation time in Formula Studio. Explain why a hot metal resists more but a hot semiconductor resists less.",
      "Formula Studio",
    ],
    [
      "Solve circuits",
      "Use topics 8–10. Write the junction and loop equations for a Wheatstone bridge in Notes, then compare series and parallel bulbs.",
      "Notes",
    ],
  ),
};
