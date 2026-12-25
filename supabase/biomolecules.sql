-- Apply after the Chemistry subject exists. Retain existing questions and attempts.
WITH bank (position_no, topic, prompt, a, b, c, d, correct) AS (
  VALUES
    (1, 'carbohydrate-classification', 'Which carbohydrate cannot be hydrolysed into simpler sugars?', 'Maltose', 'Glucose', 'Lactose', 'Raffinose', 'B'),
    (2, 'carbohydrate-classification', 'Which sugar has no free anomeric centre?', 'Galactose', 'Maltose', 'Lactose', 'Sucrose', 'D'),
    (3, 'glucose-and-fructose', 'Which product supports an unbranched carbon skeleton in glucose?', 'n-Hexane', 'Glucose oxime', 'Gluconic acid', 'Glucose pentaacetate', 'A'),
    (4, 'glucose-and-fructose', 'Which carbon becomes the anomeric centre in fructofuranose?', 'C-1', 'C-5', 'C-2', 'C-6', 'C'),
    (5, 'disaccharides', 'Why is fully hydrolysed sucrose laevorotatory?', 'Glucose becomes inactive', 'Fructose rotates light more strongly to the left than glucose does to the right', 'Only fructose forms', 'Both products rotate light to the left', 'B'),
    (6, 'disaccharides', 'Which monosaccharides are released from lactose?', 'Glucose and galactose', 'Two glucose units', 'Galactose and fructose', 'Glucose and fructose', 'A'),
    (7, 'polysaccharides', 'Which linkage creates branch points in amylopectin?', 'β(1→4)', 'α(1→4)', 'β(1→6)', 'α(1→6)', 'D'),
    (8, 'polysaccharides', 'Which polymer gives plant cell walls structural support?', 'Amylose', 'Glycogen', 'Cellulose', 'Amylopectin', 'C'),
    (9, 'amino-acids', 'Why is glycine achiral?', 'Its α-carbon bears two hydrogen atoms', 'It has no amino group', 'It forms peptide bonds', 'It lacks a carboxyl group', 'A'),
    (10, 'amino-acids', 'What is the net charge on the zwitterion of alanine?', 'Positive one', 'Zero', 'Negative one', 'Positive two', 'B'),
    (11, 'peptides-and-proteins', 'How many peptide bonds occur in one unbranched linear chain of eight residues?', 'Nine', 'Eight', 'Six', 'Seven', 'D'),
    (12, 'peptides-and-proteins', 'Which protein is fibrous?', 'Insulin', 'Albumin', 'Keratin', 'Haemoglobin', 'C'),
    (13, 'protein-structure-and-enzymes', 'Which level of structure usually survives protein denaturation?', 'Secondary', 'Primary', 'Tertiary', 'Quaternary', 'B'),
    (14, 'protein-structure-and-enzymes', 'What does an enzyme lower?', 'Activation energy', 'Product mass', 'Equilibrium constant', 'Reactant concentration at equilibrium', 'A'),
    (15, 'vitamins', 'Which vitamin deficiency delays blood clotting?', 'Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K', 'D'),
    (16, 'vitamins', 'Which water-soluble vitamin has substantial liver stores?', 'Vitamin C', 'Vitamin B₁', 'Vitamin B₁₂', 'Vitamin B₂', 'C'),
    (17, 'nucleic-acids', 'What distinguishes a nucleotide from the corresponding nucleoside?', 'A second sugar', 'A phosphate group', 'A second base', 'A peptide bond', 'B'),
    (18, 'nucleic-acids', 'In double-stranded DNA, adenine accounts for 30% of bases. What percentage is guanine?', '20%', '30%', '40%', '70%', 'A'),
    (19, 'hormones-and-intext-solutions', 'Which hormone belongs to the peptide class?', 'Epinephrine', 'Norepinephrine', 'Cortisol', 'Insulin', 'D'),
    (20, 'hormones-and-intext-solutions', 'Why is sucrose much more soluble in water than cyclohexane?', 'It is ionic', 'It lacks polar groups', 'Its hydroxyl groups form hydrogen bonds with water', 'It has a smaller molar mass', 'C')
)
INSERT INTO public.questions (
  subject_id, chapter_id, topic_id, question_type, question_text,
  option_a, option_b, option_c, option_d, answer, display_order
)
SELECT s.id, 'biomolecules', bank.topic, 'MCQ', bank.prompt,
       bank.a, bank.b, bank.c, bank.d, bank.correct, bank.position_no
FROM public.subjects s CROSS JOIN bank
WHERE s.slug = 'chemistry' AND NOT EXISTS (
  SELECT 1 FROM public.questions q
  WHERE q.subject_id = s.id AND q.chapter_id = 'biomolecules'
    AND q.topic_id = bank.topic AND q.question_text = bank.prompt
);
