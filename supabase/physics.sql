-- Apply after the Physics subject exists. Retain existing questions and attempts.
WITH bank (position_no, chapter, topic, prompt, a, b, c, d, correct) AS (
  VALUES
    (1, 'current-electricity', 'electric-current', 'A charge of 30 C passes through a wire in 1 minute. What is the current?', '0.5 A', '2 A', '30 A', '1800 A', 'A'),
    (2, 'current-electricity', 'electric-current', 'How many electrons make a charge of 1.6 C?', '1.6 × 10¹⁹', '10¹⁹', '10¹⁸', '1.6 × 10¹⁸', 'B'),
    (3, 'current-electricity', 'ohms-law-and-resistance', 'A 12 V battery sends 0.5 A through a resistor. What is its resistance?', '6 Ω', '12.5 Ω', '24 Ω', '0.04 Ω', 'C'),
    (4, 'current-electricity', 'ohms-law-and-resistance', 'What is the dimension of resistance?', '[ML²T⁻³A⁻¹]', '[ML³T⁻³A⁻²]', '[M⁻¹L⁻²T³A²]', '[ML²T⁻³A⁻²]', 'D'),
    (5, 'current-electricity', 'resistivity-and-conductivity', 'A wire is stretched to twice its length at constant volume. Its resistance becomes', '4 times', '2 times', 'half', 'one fourth', 'A'),
    (6, 'current-electricity', 'resistivity-and-conductivity', 'Which quantity does not change when a wire is cut in half?', 'Resistance', 'Conductance', 'Resistivity', 'Current at the same voltage', 'C'),
    (7, 'current-electricity', 'resistors-and-colour-code', 'What is the resistance of a carbon resistor with bands yellow, violet, red and gold?', '47 Ω ± 5 %', '4.7 kΩ ± 5 %', '4.7 kΩ ± 10 %', '470 Ω ± 10 %', 'B'),
    (8, 'current-electricity', 'resistors-and-colour-code', 'Which material suits a standard wire-wound resistor?', 'Copper', 'Silver', 'Germanium', 'Manganin', 'D'),
    (9, 'current-electricity', 'drift-velocity-and-mobility', 'The relaxation time of the electrons is halved in the same field. The drift velocity', 'doubles', 'becomes half', 'becomes one fourth', 'stays the same', 'B'),
    (10, 'current-electricity', 'drift-velocity-and-mobility', 'Why does a bulb light at once although electrons drift slowly?', 'The electric field is set up along the wire at nearly the speed of light', 'Electrons move at the speed of light', 'Only the electrons in the bulb are fast', 'The thermal velocity carries the current', 'A'),
    (11, 'current-electricity', 'temperature-and-ohmic-conductors', 'Why does the resistivity of a semiconductor fall on heating?', 'The relaxation time increases', 'The atoms stop vibrating', 'The number of charge carriers increases greatly', 'The electron mass falls', 'C'),
    (12, 'current-electricity', 'temperature-and-ohmic-conductors', 'Which device does not obey Ohm''s law?', 'Copper wire', 'p-n junction diode', 'Manganin wire', 'Carbon resistor at low voltage', 'B'),
    (13, 'current-electricity', 'emf-and-internal-resistance', 'A cell of emf 2 V and internal resistance 0.5 Ω drives 1 A. What is its terminal voltage?', '2.5 V', '2 V', '0.5 V', '1.5 V', 'D'),
    (14, 'current-electricity', 'emf-and-internal-resistance', 'What is the equivalent of 6 Ω and 3 Ω in parallel?', '2 Ω', '9 Ω', '4.5 Ω', '0.5 Ω', 'A'),
    (15, 'current-electricity', 'kirchhoffs-laws-and-cells', 'Kirchhoff''s junction rule expresses the conservation of', 'energy', 'momentum', 'charge', 'mass', 'C'),
    (16, 'current-electricity', 'kirchhoffs-laws-and-cells', 'In mixed grouping of cells, the current is maximum when R equals', 'mr/n', 'nr/m', 'mn/r', 'nr', 'B'),
    (17, 'current-electricity', 'electric-power-and-energy', 'A 60 W and a 100 W bulb of the same voltage are joined in series. Which glows brighter?', 'The 60 W bulb', 'The 100 W bulb', 'Both glow equally', 'Neither can glow', 'A'),
    (18, 'current-electricity', 'electric-power-and-energy', 'A 500 W heater runs for 4 hours. How many units of electricity does it use?', '0.5', '20', '1.25', '2', 'D'),
    (19, 'current-electricity', 'wheatstone-bridge', 'In a balanced bridge P = 10 Ω, Q = 20 Ω and R = 15 Ω. What is S?', '7.5 Ω', '25 Ω', '30 Ω', '45 Ω', 'C'),
    (20, 'current-electricity', 'wheatstone-bridge', 'Which meter shows that a Wheatstone bridge is balanced?', 'An ammeter reading 1 A', 'A galvanometer reading zero', 'A voltmeter reading the emf', 'A wattmeter reading zero', 'B'),
    (1, 'electrostatic-potential-and-capacitance', 'electric-potential', 'How much work brings 2 µC from infinity to a point at 50 V?', '25 J', '100 µJ', '25 µJ', '100 J', 'B'),
    (2, 'electrostatic-potential-and-capacitance', 'electric-potential', 'The distance from a point charge is doubled. The potential becomes', 'half', 'one fourth', 'double', 'four times', 'A'),
    (3, 'electrostatic-potential-and-capacitance', 'potential-of-a-dipole', 'What is the potential at any point on the equatorial line of a dipole?', 'kp/r²', 'kp/r³', 'Zero', '2kp/r²', 'C'),
    (4, 'electrostatic-potential-and-capacitance', 'potential-of-a-dipole', 'How does the potential of a short dipole on its axis change with distance r?', 'As 1/r', 'As 1/r³', 'As r', 'As 1/r²', 'D'),
    (5, 'electrostatic-potential-and-capacitance', 'field-and-potential', 'The potential is the same everywhere in a region. The electric field there is', 'zero', 'infinite', 'uniform and not zero', 'equal to V', 'A'),
    (6, 'electrostatic-potential-and-capacitance', 'field-and-potential', 'In which direction does the electric field point?', 'Towards higher potential', 'Along an equipotential surface', 'Towards the fastest fall of potential', 'Always towards a positive charge', 'C'),
    (7, 'electrostatic-potential-and-capacitance', 'spheres-and-equipotential-surfaces', 'What is the potential at the centre of a charged conducting sphere?', 'Zero', 'Equal to the surface potential', '1.5 times the surface potential', 'Infinite', 'B'),
    (8, 'electrostatic-potential-and-capacitance', 'spheres-and-equipotential-surfaces', 'How much work moves a charge along an equipotential surface?', 'qV', 'qE', 'kq²/r', 'Zero', 'D'),
    (9, 'electrostatic-potential-and-capacitance', 'electric-potential-energy', 'A dipole in a uniform field has its lowest energy at', '90°', '180°', '0°', '45°', 'C'),
    (10, 'electrostatic-potential-and-capacitance', 'electric-potential-energy', 'What is the sign of the potential energy of a proton and an electron?', 'Positive', 'Negative', 'Zero', 'It depends on the path', 'B'),
    (11, 'electrostatic-potential-and-capacitance', 'capacitance-and-parallel-plates', 'The distance between the plates of a capacitor is halved. Its capacitance', 'doubles', 'becomes half', 'stays the same', 'becomes four times', 'A'),
    (12, 'electrostatic-potential-and-capacitance', 'capacitance-and-parallel-plates', 'What is the capacitance of an isolated sphere of radius R?', 'kR', 'R/4πε₀', 'ε₀R²', '4πε₀R', 'D'),
    (13, 'electrostatic-potential-and-capacitance', 'dielectric-slab-and-combinations', 'Three 6 µF capacitors are joined in series. What is the total?', '18 µF', '2 µF', '6 µF', '0.5 µF', 'B'),
    (14, 'electrostatic-potential-and-capacitance', 'dielectric-slab-and-combinations', 'What is the same for all capacitors in series?', 'Voltage', 'Energy', 'Charge', 'Capacitance', 'C'),
    (15, 'electrostatic-potential-and-capacitance', 'capacitor-energy-and-charge-sharing', 'The voltage across a capacitor is doubled. Its stored energy becomes', '2 times', 'half', 'the same', '4 times', 'D'),
    (16, 'electrostatic-potential-and-capacitance', 'capacitor-energy-and-charge-sharing', 'Where does the extra charge of a conductor stay?', 'On its surface', 'At its centre', 'Spread through its volume', 'In its cavity', 'A'),
    (17, 'electrostatic-potential-and-capacitance', 'dielectrics-and-polarisation', 'Which molecule is non-polar?', 'H₂O', 'HCl', 'CO₂', 'NH₃', 'C'),
    (18, 'electrostatic-potential-and-capacitance', 'dielectrics-and-polarisation', 'The electric susceptibility of a dielectric is 4. What is its dielectric constant?', '4', '5', '3', '0.25', 'B'),
    (19, 'electrostatic-potential-and-capacitance', 'potential-and-capacitance-problems', 'An 8 pF air capacitor gets half the gap and a filling of K = 6. The new value is', '96 pF', '24 pF', '48 pF', '16 pF', 'A'),
    (20, 'electrostatic-potential-and-capacitance', 'potential-and-capacitance-problems', 'A capacitor is charged and then disconnected. A slab of K = 5 fills the gap. Its voltage', 'stays the same', 'becomes 5 times', 'becomes 25 times', 'becomes one fifth', 'D'),
    (1, 'moving-charges-and-magnetism', 'oersted-and-sources-of-field', 'What did Oersted discover?', 'A current produces a magnetic field', 'A magnet attracts iron', 'Like poles repel', 'A moving magnet produces a current', 'A'),
    (2, 'moving-charges-and-magnetism', 'oersted-and-sources-of-field', 'A wire above a compass carries current from south to north. The north pole of the needle turns towards the', 'east', 'west', 'north', 'south', 'B'),
    (3, 'moving-charges-and-magnetism', 'magnet-and-magnetic-field', 'How many gauss make one tesla?', '10²', '10³', '10⁴', '10⁶', 'C'),
    (4, 'moving-charges-and-magnetism', 'magnet-and-magnetic-field', 'What is the dimension of the magnetic field?', '[MLT⁻²A⁻¹]', '[MT⁻¹A⁻¹]', '[ML²T⁻²A⁻¹]', '[MT⁻²A⁻¹]', 'D'),
    (5, 'moving-charges-and-magnetism', 'biot-savart-law', 'In which direction from a current element is its field zero?', 'Along the element', 'At 90° to the element', 'At 45° to the element', 'At 60° to the element', 'A'),
    (6, 'moving-charges-and-magnetism', 'biot-savart-law', 'The distance from a current element is doubled. Its field becomes', 'half', 'one fourth', 'double', 'one eighth', 'B'),
    (7, 'moving-charges-and-magnetism', 'field-of-a-straight-conductor', 'What is the field 10 cm from a long wire with a current of 5 A?', '10⁻⁵ T', '5 × 10⁻⁵ T', '10⁻⁶ T', '2 × 10⁻⁷ T', 'A'),
    (8, 'moving-charges-and-magnetism', 'field-of-a-straight-conductor', 'What is the shape of the field lines around a straight wire?', 'Straight lines along the wire', 'Radial lines', 'Concentric circles', 'Ellipses along the wire', 'C'),
    (9, 'moving-charges-and-magnetism', 'field-of-a-current-loop', 'The radius of a loop is doubled with the same current. The field at its centre becomes', 'double', 'four times', 'one fourth', 'half', 'D'),
    (10, 'moving-charges-and-magnetism', 'field-of-a-current-loop', 'Where on the axis of a loop is the field largest?', 'At one radius from the centre', 'At the centre', 'Very far away', 'It is the same everywhere', 'B'),
    (11, 'moving-charges-and-magnetism', 'amperes-circuital-law', 'What is the field inside a long hollow cylinder that carries current on its surface?', 'Zero', 'μ₀I/2πR', 'μ₀I/2πr', 'μ₀I', 'A'),
    (12, 'moving-charges-and-magnetism', 'amperes-circuital-law', 'Inside a solid cylinder with uniform current the field grows as', '1/r', 'r²', '1/r²', 'r', 'D'),
    (13, 'moving-charges-and-magnetism', 'solenoid-and-toroid', 'A solenoid has 1000 turns per metre and carries 1 A. What is the field inside?', '4π × 10⁻⁷ T', '10⁻³ T', '4π × 10⁻⁴ T', '2π × 10⁻⁴ T', 'C'),
    (14, 'moving-charges-and-magnetism', 'solenoid-and-toroid', 'What is the field in the empty space at the middle of a toroid?', 'μ₀ni', 'Zero', 'μ₀ni/2', '2μ₀ni', 'B'),
    (15, 'moving-charges-and-magnetism', 'moving-charge-in-a-magnetic-field', 'A charge moves along the magnetic field. The force on it is', 'qvB', 'qvB/2', 'zero', '2qvB', 'C'),
    (16, 'moving-charges-and-magnetism', 'moving-charge-in-a-magnetic-field', 'The speed of a charge in a uniform field is doubled. Its time period', 'stays the same', 'doubles', 'becomes half', 'becomes four times', 'A'),
    (17, 'moving-charges-and-magnetism', 'force-on-current-conductors', 'Two parallel wires carry currents in the same direction. They', 'repel each other', 'turn at right angles', 'do not act on each other', 'attract each other', 'D'),
    (18, 'moving-charges-and-magnetism', 'force-on-current-conductors', 'A wire of 0.5 m carries 4 A at right angles to a field of 0.2 T. What is the force?', '0.1 N', '0.4 N', '1.6 N', '4 N', 'B'),
    (19, 'moving-charges-and-magnetism', 'torque-and-galvanometer', 'How is a galvanometer changed into an ammeter?', 'With a small resistance in series', 'With a large resistance in parallel', 'With a small resistance in parallel', 'With a large resistance in series', 'C'),
    (20, 'moving-charges-and-magnetism', 'torque-and-galvanometer', 'Why does a galvanometer use a radial field?', 'The torque does not depend on the position of the coil', 'The coil becomes lighter', 'The current becomes larger', 'The spring is not needed', 'A')
)
INSERT INTO public.questions (
  subject_id, chapter_id, topic_id, question_type, question_text,
  option_a, option_b, option_c, option_d, answer, display_order
)
SELECT s.id, bank.chapter, bank.topic, 'MCQ', bank.prompt,
       bank.a, bank.b, bank.c, bank.d, bank.correct, bank.position_no
FROM public.subjects s CROSS JOIN bank
WHERE s.slug = 'physics' AND NOT EXISTS (
  SELECT 1 FROM public.questions q
  WHERE q.subject_id = s.id AND q.chapter_id = bank.chapter
    AND q.topic_id = bank.topic AND q.question_text = bank.prompt
);
