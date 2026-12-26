import { TopicContent } from "@/types/content";

export interface TopicItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  loader?: () => Promise<TopicContent> | TopicContent;
}

export interface ChapterItem {
  id: string;
  slug: string;
  title: string;
  order: number;
  description?: string;
  topics: TopicItem[];
}

function chapter(
  order: number,
  slug: string,
  title: string,
  topics: [slug: string, title: string][],
): ChapterItem {
  const unit = String(order).padStart(2, "0");
  return {
    id: `phys-c${unit}`,
    slug,
    title,
    order,
    description: `Unit - ${unit}: ${title}`,
    topics: topics.map(([topicSlug, topicTitle], i) => ({
      id: `phys-c${unit}-t${String(i + 1).padStart(2, "0")}`,
      slug: topicSlug,
      title: topicTitle,
      order: i + 1,
    })),
  };
}

export const physicsChapters: ChapterItem[] = [
  chapter(
    2,
    "electrostatic-potential-and-capacitance",
    "Electrostatic Potential and Capacitance",
    [
      ["electric-potential", "Electric Potential and Potential Difference"],
      ["potential-of-a-dipole", "Electric Potential due to an Electric Dipole"],
      [
        "field-and-potential",
        "System of Charges and the Relation between Field and Potential",
      ],
      [
        "spheres-and-equipotential-surfaces",
        "Potential due to Spheres and Equipotential Surfaces",
      ],
      ["electric-potential-energy", "Electric Potential Energy"],
      [
        "capacitance-and-parallel-plates",
        "Capacitance of a Conductor and Parallel Plate Capacitor",
      ],
      [
        "dielectric-slab-and-combinations",
        "Capacitor with a Dielectric Slab and Combination of Capacitors",
      ],
      [
        "capacitor-energy-and-charge-sharing",
        "Energy of a Capacitor, Conductors and Redistribution of Charge",
      ],
      [
        "dielectrics-and-polarisation",
        "Dielectrics, Polarisation and Dielectric Strength",
      ],
      ["potential-and-capacitance-problems", "Numerical Problems"],
    ],
  ),
  chapter(3, "current-electricity", "Current Electricity", [
    ["electric-current", "Electric Current and Number of Electrons"],
    ["ohms-law-and-resistance", "Ohm's Law and Resistance"],
    [
      "resistivity-and-conductivity",
      "Resistivity, Current Density, Conductance and Conductivity",
    ],
    [
      "resistors-and-colour-code",
      "Vector Form of Ohm's Law, Types of Resistors and Colour Code",
    ],
    [
      "drift-velocity-and-mobility",
      "Drift Velocity, Relaxation Time, Thermal Velocity and Mobility",
    ],
    [
      "temperature-and-ohmic-conductors",
      "Resistivity, Temperature Dependence and Ohmic/Non-Ohmic Conductors",
    ],
    [
      "emf-and-internal-resistance",
      "emf, Internal Resistance, Terminal Voltage and Resistances in Series and Parallel",
    ],
    ["kirchhoffs-laws-and-cells", "Kirchhoff's Laws and Combination of Cells"],
    [
      "electric-power-and-energy",
      "Heating Effect of Current, Electric Power and Electric Energy",
    ],
    ["wheatstone-bridge", "Wheatstone Bridge and Numerical Problems"],
  ]),
  chapter(4, "moving-charges-and-magnetism", "Moving Charges and Magnetism", [
    [
      "oersted-and-sources-of-field",
      "Oersted's Experiment and Sources of Magnetic Field",
    ],
    ["magnet-and-magnetic-field", "Magnet and Magnetic Field"],
    ["biot-savart-law", "Biot-Savart's Law"],
    [
      "field-of-a-straight-conductor",
      "Magnetic Field of a Straight Current Carrying Conductor",
    ],
    [
      "field-of-a-current-loop",
      "Magnetic Field at the Centre and along the Axis of a Current Loop",
    ],
    ["amperes-circuital-law", "Ampère's Circuital Law and Its Applications"],
    ["solenoid-and-toroid", "Solenoid and Toroid"],
    [
      "moving-charge-in-a-magnetic-field",
      "Force and Motion of a Charged Particle in a Magnetic Field",
    ],
    ["force-on-current-conductors", "Force on Current Carrying Conductors"],
    [
      "torque-and-galvanometer",
      "Torque on a Current Loop, Magnetic Dipole and Galvanometer",
    ],
  ]),
  chapter(5, "magnetism-and-matter", "Magnetism and Matter", [
    ["magnets-and-bar-magnet", "Magnets and Properties of a Bar Magnet"],
    [
      "magnetic-dipole-and-coulombs-law",
      "Magnetic Dipole, Dipole Moment and Coulomb's Law",
    ],
    [
      "lines-of-force-and-field-intensity",
      "Magnetic Field, Lines of Force and Field Intensity",
    ],
    [
      "field-of-a-magnetic-dipole",
      "Magnetic Field of a Dipole on Axial and Equatorial Lines",
    ],
    [
      "dipole-in-a-magnetic-field",
      "Torque and Potential Energy of a Dipole in a Uniform Field",
    ],
    ["gausss-law-in-magnetism", "Gauss's Law in Magnetism"],
    ["earths-magnetism", "Earth's Magnetism and Magnetic Elements"],
    ["terms-in-magnetism", "Some Important Terms in Magnetism"],
    [
      "magnetic-materials",
      "Paramagnetic, Diamagnetic and Ferromagnetic Substances",
    ],
    ["hysteresis-curve", "B-H Curve and Hysteresis"],
  ]),
  chapter(6, "electromagnetic-induction", "Electromagnetic Induction", [
    [
      "magnetic-flux-and-induction",
      "Magnetic Flux and Electromagnetic Induction",
    ],
    ["faradays-first-law", "Faraday's First Law of Electromagnetic Induction"],
    [
      "faradays-second-law",
      "Faraday's Second Law of Electromagnetic Induction",
    ],
    ["methods-of-inducing-emf", "Methods of Inducing EMF"],
    ["lenzs-law", "Lenz's Law and Direction of Induced Current"],
    ["self-induction", "Self Induction and Coefficient of Self Induction"],
    ["self-induction-of-a-solenoid", "Self Induction of a Long Solenoid"],
    [
      "mutual-induction",
      "Mutual Induction and Coefficient of Mutual Induction",
    ],
    ["two-coaxial-coils", "Mutual Induction of Two Long Coaxial Coils"],
    [
      "rotating-rod-and-coil",
      "EMF across a Rotating Rod and EMF by Changing Orientation",
    ],
  ]),
  chapter(7, "alternating-current", "Alternating Current", [
    [
      "alternating-emf-and-current",
      "Alternating EMF, Alternating Current and Direct Current",
    ],
    ["mean-value-of-ac", "Average or Mean Value of AC and Alternating EMF"],
    ["rms-values", "Root Mean Square (RMS) Values"],
    ["ac-circuits-r-c-l", "AC Circuit Analysis (R Only, C Only, L Only)"],
    ["reactance-and-impedance", "Reactance, Impedance and Series AC Circuits"],
    ["resonance-and-quality-factor", "Resonance and Quality Factor"],
    [
      "power-in-ac-circuits",
      "Power in AC Circuits and Energy Stored in an Inductor",
    ],
    ["lc-oscillations", "LC Oscillations"],
    ["transformer", "Transformer"],
    ["ac-generator-and-choke-coil", "AC Generator and Choke Coil"],
  ]),
  chapter(8, "electromagnetic-waves", "Electromagnetic Waves", [
    ["displacement-current", "Displacement Current"],
    ["maxwells-equations", "Maxwell's Equations"],
    [
      "em-waves-and-representation",
      "Electromagnetic Waves and Their Representation",
    ],
    ["speed-of-em-waves", "Speed of Electromagnetic Waves"],
    ["properties-of-em-waves", "Properties of Electromagnetic Waves"],
    [
      "energy-and-intensity",
      "Physical Quantities of EM Waves: Speed, Energy and Intensity",
    ],
    ["momentum-and-field-relation", "Momentum and Field Relation of EM Waves"],
    ["electromagnetic-spectrum", "Electromagnetic Spectrum"],
    ["uses-of-em-waves", "Uses of Electromagnetic Waves"],
    [
      "microwave-oven-and-poynting-vector",
      "Microwave Oven and Poynting Vector",
    ],
  ]),
  chapter(
    9,
    "ray-optics-and-optical-instruments",
    "Ray Optics and Optical Instruments",
    [
      ["basic-concepts-of-light", "Basic Concepts of Light"],
      ["reflection-and-plane-mirror", "Reflection of Light and Plane Mirror"],
      ["spherical-mirrors", "Spherical Mirrors"],
      [
        "mirror-formula-and-uses",
        "Mirror Formula, Magnification and Uses of Mirrors",
      ],
      ["refraction-of-light", "Refraction of Light and Laws of Refraction"],
      ["glass-slab", "Refraction through Glass Slab and Compound Glass Slab"],
      [
        "depth-and-total-internal-reflection",
        "Real and Apparent Depth, Critical Angle and Total Internal Reflection",
      ],
      [
        "spherical-surfaces-and-lenses",
        "Refraction through Spherical Surfaces and Lenses",
      ],
      ["dispersion-and-prism", "Dispersion of Light and Prism"],
      ["optical-instruments", "Optical Instruments"],
    ],
  ),
  // more chapters
  chapter(14, "semiconductor-electronics", "Semiconductor Electronics", [
    [
      "metals-semiconductors-insulators",
      "Metals, Semiconductors and Insulators",
    ],
    ["energy-bands", "Energy Bands"],
    [
      "classification-by-energy-bands",
      "Classification on the Basis of Energy Bands",
    ],
    ["intrinsic-semiconductors", "Intrinsic Semiconductors"],
    [
      "doping-and-fermi-level",
      "Extrinsic Semiconductors, Doping and Fermi Level",
    ],
    ["p-type-and-n-type", "P-type and N-type Semiconductors"],
    ["p-n-junction", "P-N Junction Diode: Formation and Depletion Region"],
    ["biasing-of-a-diode", "Biasing of P-N Junction Diode"],
    ["v-i-characteristics", "V-I Characteristics of P-N Junction Diode"],
    ["rectifiers", "Rectifiers: Half Wave and Full Wave"],
  ]),
];

export default physicsChapters;
