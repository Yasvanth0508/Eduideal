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
    (20, 'current-electricity', 'wheatstone-bridge', 'Which meter shows that a Wheatstone bridge is balanced?', 'An ammeter reading 1 A', 'A galvanometer reading zero', 'A voltmeter reading the emf', 'A wattmeter reading zero', 'B')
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
