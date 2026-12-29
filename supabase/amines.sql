-- Apply after the Chemistry subject exists. Retain existing questions and attempts.
WITH bank (position_no, topic, prompt, a, b, c, d, correct) AS (
  VALUES
    (1, 'structure-and-classification', 'What determines whether an amine is secondary?', 'Total carbon count', 'Two carbon groups attached directly to nitrogen', 'Two nitrogen atoms', 'Two N–H bonds', 'B'),
    (2, 'structure-and-classification', 'What is the molecular shape at nitrogen in methylamine?', 'Linear', 'Square planar', 'Trigonal pyramidal', 'Tetrahedral', 'C'),
    (3, 'amine-nomenclature', 'Which common name corresponds to propan-2-amine?', 'Isopropylamine', 'Propylamine', 'Dimethylamine', 'Trimethylamine', 'A'),
    (4, 'amine-nomenclature', 'What does the N in N-methylethanamine indicate?', 'A nitro group', 'A triple bond', 'A ring locant', 'A methyl group attached to nitrogen', 'D'),
    (5, 'preparation-of-amines', 'Which conversion removes one carbon from a primary amide?', 'Reduction with lithium aluminium hydride', 'Hofmann bromamide degradation', 'Acylation', 'Salt formation', 'B'),
    (6, 'preparation-of-amines', 'What is the product of reducing ethanenitrile?', 'Methanamine', 'Propan-1-amine', 'Ethanamine', 'Ethanamide', 'C'),
    (7, 'physical-properties', 'Why can trimethylamine accept a hydrogen bond from water?', 'Its nitrogen has a lone pair', 'It has three N–H bonds', 'It is an alcohol', 'It contains an oxygen atom', 'A'),
    (8, 'physical-properties', 'What usually happens to water solubility as the alkyl chain length increases?', 'It always doubles', 'It stays constant', 'It increases sharply', 'It decreases', 'D'),
    (9, 'basic-nature', 'Which base is strongest under the same conditions?', 'pKᵦ 8', 'pKᵦ 3', 'pKᵦ 5', 'pKᵦ 7', 'B'),
    (10, 'basic-nature', 'Which treatment regenerates a free amine from its ammonium salt?', 'Add more acid', 'Add water only', 'Add sodium hydroxide', 'Add a neutral oil', 'C'),
    (11, 'factors-affecting-basicity', 'Which is the strongest base in water among the following?', 'Dimethylamine', 'Methylamine', 'Trimethylamine', 'Ammonia', 'A'),
    (12, 'factors-affecting-basicity', 'Why is aniline less basic than ammonia?', 'It has no lone pair', 'It has no hydrogen', 'It is a quaternary salt', 'Its lone pair is delocalised into the ring', 'D'),
    (13, 'alkylation-and-acylation', 'Which class lacks an N–H bond needed for ordinary N-acylation?', 'Primary amine', 'Tertiary amine', 'Primary aromatic amine', 'Secondary amine', 'B'),
    (14, 'alkylation-and-acylation', 'Which product forms when aniline is acetylated?', 'Acetanilide', 'Phenol', 'Nitrobenzene', 'Benzaldehyde', 'A'),
    (15, 'distinguishing-tests', 'Which gives a positive carbylamine test?', 'Dimethylamine', 'Triethylamine', 'Aniline', 'Acetamide', 'C'),
    (16, 'distinguishing-tests', 'An amine gives a sulphonamide insoluble in alkali. What is the class of the amine?', 'Primary', 'Tertiary', 'Quaternary salt', 'Secondary', 'D'),
    (17, 'substitution-in-aniline', 'Which product precipitates when aniline reacts with bromine water?', 'Bromobenzene', '2,4,6-Tribromoaniline', 'Acetanilide', 'Benzamide', 'B'),
    (18, 'substitution-in-aniline', 'Which group accounts for meta substitution during direct nitration of aniline?', 'Protonated amino group', 'Neutral amino group', 'Methyl group', 'Hydroxyl group', 'A'),
    (19, 'diazonium-salts', 'Which reaction introduces fluorine via a diazonium tetrafluoroborate?', 'Gabriel synthesis', 'Hinsberg test', 'Balz–Schiemann reaction', 'Benzoylation', 'C'),
    (20, 'diazonium-salts', 'Which process retains both diazonium nitrogen atoms in the organic product?', 'Replacement by iodide', 'Hydrolysis to phenol', 'Deamination', 'Azo coupling', 'D')
)
INSERT INTO public.questions (
  subject_id, chapter_id, topic_id, question_type, question_text,
  option_a, option_b, option_c, option_d, answer, display_order
)
SELECT s.id, 'amines', bank.topic, 'MCQ', bank.prompt,
       bank.a, bank.b, bank.c, bank.d, bank.correct, bank.position_no
FROM public.subjects s CROSS JOIN bank
WHERE s.slug = 'chemistry' AND NOT EXISTS (
  SELECT 1 FROM public.questions q
  WHERE q.subject_id = s.id AND q.chapter_id = 'amines'
    AND q.topic_id = bank.topic AND q.question_text = bank.prompt
);
