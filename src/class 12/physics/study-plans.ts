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
  "electric-charges-and-fields": plan(
    [
      "Charge things up",
      "Read topics 1–3. Charge the spheres by induction in 3D Models and say at every step where the electrons are.",
      "Learning Hub",
    ],
    [
      "Forces and fields",
      "Study topics 4–8. Change the distance in Coulomb's law in Formula Studio, then draw the field lines of two charges from memory.",
      "Formula Studio",
    ],
    [
      "Dipoles and Gauss",
      "Use topics 9–10. Write the Gaussian surface, the flux and the field for a wire, a sheet and a shell in Notes.",
      "Notes",
    ],
  ),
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
  "electrostatic-potential-and-capacitance": plan(
    [
      "Feel the potential",
      "Read topics 1–3. Walk around a charge and a dipole in 3D Models and note where the potential is zero.",
      "Learning Hub",
    ],
    [
      "Surfaces and energy",
      "Study topics 4–6. Compare the two charged spheres in Formula Studio and turn a dipole from 0° to 180°.",
      "Formula Studio",
    ],
    [
      "Capacitors and dielectrics",
      "Use topics 7–10. Make a table in Notes: what happens to Q, V, E and U when a slab goes in, with and without the battery.",
      "Notes",
    ],
  ),
  "moving-charges-and-magnetism": plan(
    [
      "Find the field",
      "Read topics 1–5. Practise the right hand rules on the 3D wire, loop and coil until you can predict every arrow.",
      "Learning Hub",
    ],
    [
      "Use Ampère's law",
      "Study topics 6–8. Compare the hollow and the solid cylinder in Formula Studio, then change the angle of a charge until its path becomes a helix.",
      "Formula Studio",
    ],
    [
      "Forces and meters",
      "Use topics 9–10. Design an ammeter and a voltmeter from one galvanometer in Notes and check your values in Formula Studio.",
      "Notes",
    ],
  ),
  "magnetism-and-matter": plan(
    [
      "Know your magnet",
      "Read topics 1–3. Cut the magnet in 3D Models and draw its field lines with arrows from memory.",
      "Learning Hub",
    ],
    [
      "Dipoles and the Earth",
      "Study topics 4–7. Compare the axial and the equatorial field in Formula Studio, then find the dip for two places.",
      "Formula Studio",
    ],
    [
      "Materials and hysteresis",
      "Use topics 8–10. Make a table of dia-, para- and ferromagnetic substances in Notes and label a B–H loop.",
      "Notes",
    ],
  ),
  "electromagnetic-induction": plan(
    [
      "Flux and Faraday",
      "Read topics 1–3. Push the magnet into the coil in 3D Models and say when the galvanometer moves.",
      "Learning Hub",
    ],
    [
      "Direction and motion",
      "Study topics 4–5. Find the direction of the current with Lenz's law, then check Blv in Formula Studio.",
      "Formula Studio",
    ],
    [
      "Coils and generators",
      "Use topics 6–10. Derive L, M and the emf of a rotating coil in Notes without looking.",
      "Notes",
    ],
  ),
  "alternating-current": plan(
    [
      "Values of AC",
      "Read topics 1–3. Explain in your own words why the mean is zero over a full cycle but the heat is not.",
      "Learning Hub",
    ],
    [
      "Phase and impedance",
      "Study topics 4–6. Draw the phasors of R, L and C, then find Z and the resonance frequency in Formula Studio.",
      "Formula Studio",
    ],
    [
      "Power and machines",
      "Use topics 7–10. Compare the losses and uses of a transformer in Notes and derive the emf of the generator.",
      "Notes",
    ],
  ),
  "electromagnetic-waves": plan(
    [
      "Maxwell's idea",
      "Read topics 1–3. Explain why a compass moves near the gap of a charging capacitor.",
      "Learning Hub",
    ],
    [
      "Speed, energy, push",
      "Study topics 4–7. Find c from the two constants in Formula Studio, then compare a black surface and a mirror.",
      "Formula Studio",
    ],
    [
      "The spectrum",
      "Use topics 8–10. Write the seven kinds of waves in order in Notes, with one source and two uses each.",
      "Notes",
    ],
  ),
  "ray-optics-and-optical-instruments": plan(
    [
      "Light and mirrors",
      "Read topics 1–4. Look into both sides of a steel spoon and explain the two images.",
      "Learning Hub",
    ],
    [
      "Bending of light",
      "Study topics 5–7. Put a coin in a cup of water, then calculate its apparent depth in Formula Studio.",
      "Formula Studio",
    ],
    [
      "Lenses, prism, instruments",
      "Use topics 8–10. Derive the lens maker's formula and the prism formula in Notes without looking.",
      "Notes",
    ],
  ),
  "wave-optics": plan(
    [
      "Wavefronts",
      "Read topics 1–5. Draw Huygens' construction for a mirror and for a glass surface, then prove both laws without looking.",
      "Learning Hub",
    ],
    [
      "Adding waves",
      "Study topics 6–8. In Formula Studio change the phase difference and watch the resultant amplitude and intensity.",
      "Formula Studio",
    ],
    [
      "Fringes",
      "Use topics 9–10. Derive the path difference and the fringe width in Notes. Compare a double slit with a single slit.",
      "Notes",
    ],
  ),
  "dual-nature-of-radiation-and-matter": plan(
    [
      "Electrons come out",
      "Read topics 1–4. Shine ultraviolet light on the zinc plate in 3D Models and explain why it becomes positive.",
      "Learning Hub",
    ],
    [
      "One photon, one electron",
      "Study topics 5–7. Find the threshold frequency of caesium in Formula Studio, then change only the intensity and only the frequency.",
      "Formula Studio",
    ],
    [
      "Graphs, photons and waves",
      "Use topics 8–10. Draw all nine graphs in Notes from memory and compare the wavelength of an electron and a ball.",
      "Notes",
    ],
  ),
  nuclei: plan(
    [
      "Inside the nucleus",
      "Read topics 1–4. Name Z, N and A of five nuclei, then compare their radii and densities in Formula Studio.",
      "Learning Hub",
    ],
    [
      "Binding energy",
      "Study topics 5–7. Calculate the mass defect and the binding energy of oxygen-16 and iron-56 yourself.",
      "Formula Studio",
    ],
    [
      "Fission, fusion and reactor",
      "Use topics 8–10. Balance three nuclear reactions and draw the parts of a reactor in Notes without looking.",
      "Notes",
    ],
  ),
  "semiconductor-electronics": plan(
    [
      "Bands and pure crystals",
      "Read topics 1–4. Explain with energy bands why silver, silicon and rubber behave so differently.",
      "Learning Hub",
    ],
    [
      "Doping and the junction",
      "Study topics 5–8. Find the electrons and holes of a doped crystal in Formula Studio, then compare both biasings.",
      "Formula Studio",
    ],
    [
      "Diode at work",
      "Use topics 9–10. Draw the V-I characteristic and both rectifier circuits in Notes without looking.",
      "Notes",
    ],
  ),
  atoms: plan(
    [
      "Find the nucleus",
      "Read topics 1–3. Shoot α-particles at the gold foil in 3D Models and say what each observation proves.",
      "Learning Hub",
    ],
    [
      "Orbits and energies",
      "Study topics 4–7. Find the closest approach, the radius, the velocity and the energy of an electron in Formula Studio.",
      "Formula Studio",
    ],
    [
      "Spectra",
      "Use topics 8–10. Draw the energy levels with all five series in Notes and calculate the first Balmer line.",
      "Notes",
    ],
  ),
};
