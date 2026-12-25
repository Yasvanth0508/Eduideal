-- Apply after the Chemistry subject exists. Retain existing questions and attempts.
WITH bank (position_no, topic, prompt, a, b, c, d, correct) AS (
  VALUES
    (1, 'classification-and-nomenclature', 'Which compound is a vicinal dihalide?', 'ClCH₂CH₂Cl', 'CH₃CHCl₂', 'CH₂Cl₂', 'CHCl₃', 'A'),
    (2, 'classification-and-nomenclature', 'What is the class of C₆H₅CH₂Br?', 'Vinylic', 'Aryl', 'Allylic', 'Benzylic', 'D'),
    (3, 'carbon-halogen-bond', 'Why is CCl₄ nonpolar?', 'Its bonds are ionic', 'The bond dipoles cancel', 'Chlorine is less electronegative', 'It is linear', 'B'),
    (4, 'carbon-halogen-bond', 'Which methyl halide has the longest C–X bond?', 'CH₃I', 'CH₃Br', 'CH₃Cl', 'CH₃F', 'A'),
    (5, 'preparation-of-haloalkanes', 'Which reagent gives gaseous SO₂ and HCl with ethanol?', 'PCl₅', 'SOCl₂', 'HCl', 'PCl₃', 'B'),
    (6, 'preparation-of-haloalkanes', 'Which compound chiefly forms from bromoethane and NaI in dry acetone?', 'Chloroethane', 'Iodoethane', 'Ethene', 'Ethanol', 'B'),
    (7, 'preparation-of-haloarenes', 'Which condition favours ring bromination of toluene?', 'Br₂ under UV light', 'NaBr alone', 'HBr alone', 'Br₂ and Fe in the dark', 'D'),
    (8, 'preparation-of-haloarenes', 'Which reagent converts benzenediazonium chloride to bromobenzene?', 'CuCl', 'KI', 'CuBr', 'Warm water', 'C'),
    (9, 'properties-of-halides', 'Which has the highest boiling point?', '2-Bromobutane', 'tert-Butyl bromide', 'Bromoethane', '1-Bromobutane', 'D'),
    (10, 'properties-of-halides', 'Why does p-dichlorobenzene melt above its other positional isomers?', 'Greater molar mass', 'Efficient crystal packing', 'More hydrogen bonds', 'Higher chlorine content', 'B'),
    (11, 'nucleophilic-substitution', 'Which substitution doubles in rate when only nucleophile concentration doubles?', 'SN1', 'Neither mechanism', 'Both mechanisms', 'SN2', 'D'),
    (12, 'nucleophilic-substitution', 'What is the main product of bromoethane with AgNO₂?', 'Ethyl nitrite', 'Ethanenitrile', 'Nitroethane', 'Ethylamine', 'C'),
    (13, 'elimination-reactions', 'Which alkene predominates from 2-bromobutane with hot alcoholic KOH?', 'But-2-ene', 'But-1-ene', 'Propene', '2-Methylpropene', 'A'),
    (14, 'elimination-reactions', 'Which feature indicates E1 rather than E2?', 'Concerted bond changes', 'Carbocation rearrangement', 'Rate depends on base concentration', 'Anti-periplanar requirement', 'B'),
    (15, 'haloalkanes-with-metals', 'Which hydrocarbon forms when ethylmagnesium bromide reacts with water?', 'Ethane', 'Methane', 'Propane', 'Ethene', 'A'),
    (16, 'haloalkanes-with-metals', 'What is the theoretical yield of butane from 0.6 mol bromoethane in a Wurtz reaction?', '0.6 mol', '1.2 mol', '0.3 mol', '0.15 mol', 'C'),
    (17, 'reactions-of-haloarenes', 'Which substituent most assists hydroxide displacement in chlorobenzene?', 'Meta nitro', 'Para methyl', 'Para nitro', 'Meta methyl', 'C'),
    (18, 'reactions-of-haloarenes', 'Where does nitration of chlorobenzene chiefly occur?', 'Ortho and para', 'Meta only', 'At the carbon bearing chlorine only', 'All positions equally', 'A'),
    (19, 'polyhalogen-compounds', 'Which toxic product can form when chloroform is exposed to air and light?', 'CH₂Cl₂', 'CHI₃', 'COCl₂', 'CH₃Cl', 'C'),
    (20, 'polyhalogen-compounds', 'Which property contributes to DDT accumulation in animals?', 'Rapid hydrolysis', 'High water solubility', 'Rapid biodegradation', 'Fat solubility and persistence', 'D')
)
INSERT INTO public.questions (
  subject_id, chapter_id, topic_id, question_type, question_text,
  option_a, option_b, option_c, option_d, answer, display_order
)
SELECT s.id, 'haloalkanes-haloarenes', bank.topic, 'MCQ', bank.prompt,
       bank.a, bank.b, bank.c, bank.d, bank.correct, bank.position_no
FROM public.subjects s CROSS JOIN bank
WHERE s.slug = 'chemistry' AND NOT EXISTS (
  SELECT 1 FROM public.questions q
  WHERE q.subject_id = s.id AND q.chapter_id = 'haloalkanes-haloarenes'
    AND q.topic_id = bank.topic AND q.question_text = bank.prompt
);

-- Apply after the Chemistry subject exists. Retain existing questions and attempts.
WITH bank (position_no, topic, prompt, a, b, c, d, correct) AS (
  VALUES
    (1, 'classification-of-alcohols-phenols-ethers', 'Which is a benzylic alcohol?', 'C₆H₅OH', 'C₆H₅OCH₃', 'CH₂=CHOH', 'C₆H₅CH₂OH', 'D'),
    (2, 'classification-of-alcohols-phenols-ethers', 'Which compound is a tertiary alcohol?', '(CH₃)₂CHOH', '(CH₃)₃COH', 'CH₃CH₂OH', '(CH₃)₂CHCH₂OH', 'B'),
    (3, 'nomenclature-and-structure', 'What is the IUPAC name of CH₃OCH(CH₃)₂?', '2-Methoxypropane', '1-Methoxypropane', 'Ethoxyethane', 'Butan-2-ol', 'A'),
    (4, 'nomenclature-and-structure', 'Which effect shortens the C–O bond in phenol relative to methanol?', 'An ionic C–O bond', 'Resonance with the ring', 'Larger oxygen radius', 'Free rotation of the ring', 'B'),
    (5, 'preparation-of-alcohols', 'Which route converts propene mainly into propan-1-ol?', 'Acid hydration', 'Hydroboration–oxidation', 'Oxymercuration–demercuration', 'Catalytic hydrogenation', 'B'),
    (6, 'preparation-of-alcohols', 'Which carbonyl compound gives a secondary alcohol with CH₃MgBr and then water?', 'Ethanal', 'Methanal', 'Propanone', 'Butan-2-one', 'A'),
    (7, 'preparation-of-phenols', 'What does acidification of sodium phenoxide produce?', 'Anisole', 'Chlorobenzene', 'Phenol', 'Benzoic acid', 'C'),
    (8, 'preparation-of-phenols', 'Which compound is co-produced with phenol from cumene?', 'Propanal', 'Ethanol', 'Propanone', 'Benzoic acid', 'C'),
    (9, 'physical-properties-of-alcohols-phenols', 'Why does ethanol boil above dimethyl ether?', 'Intermolecular hydrogen bonding in ethanol', 'Larger molecular mass', 'An ionic bond in ethanol', 'Linear geometry of the ether', 'A'),
    (10, 'physical-properties-of-alcohols-phenols', 'Which straight-chain alcohol is least soluble in water?', 'Methanol', 'Ethanol', 'Hexan-1-ol', 'Propan-1-ol', 'C'),
    (11, 'acidity-and-oh-cleavage', 'Which is the strongest acid?', 'Phenol', '4-Methylphenol', 'Ethanol', '4-Nitrophenol', 'D'),
    (12, 'acidity-and-oh-cleavage', 'What shifts Fischer esterification towards the ester?', 'Removing water', 'Adding water', 'Removing alcohol', 'Removing the carboxylic acid', 'A'),
    (13, 'co-cleavage-of-alcohols', 'Which alcohol gives immediate turbidity with Lucas reagent at room temperature?', 'Propan-2-ol', '2-Methylpropan-2-ol', 'Ethanol', 'Propan-1-ol', 'B'),
    (14, 'co-cleavage-of-alcohols', 'What forms on mild oxidation of butan-2-ol?', 'Butanal', 'Butanoic acid', 'But-1-ene', 'Butan-2-one', 'D'),
    (15, 'reactions-of-phenols', 'Which product precipitates when phenol reacts with excess bromine water?', 'Bromobenzene', '2-Bromophenol', '2,4,6-Tribromophenol', '4-Bromophenol', 'C'),
    (16, 'reactions-of-phenols', 'Which reaction introduces a formyl group into phenol using CHCl₃ and base?', 'Kolbe carboxylation', 'Williamson synthesis', 'Wurtz coupling', 'Reimer–Tiemann', 'D'),
    (17, 'commercial-alcohols-and-tests', 'How much ethanol can form from 0.5 mol of glucose at complete fermentation?', '1 mol', '0.25 mol', '0.5 mol', '2 mol', 'A'),
    (18, 'commercial-alcohols-and-tests', 'Which alcohol gives a positive iodoform test?', 'Propan-1-ol', 'Pentan-3-ol', 'Propan-2-ol', 'Methanol', 'C'),
    (19, 'ethers', 'Which pair best prepares methyl tert-butyl ether by Williamson synthesis?', 'Sodium methoxide and tert-butyl bromide', 'Sodium tert-butoxide and methyl bromide', 'Sodium ethoxide and ethyl bromide', 'Sodium phenoxide and methyl bromide', 'B'),
    (20, 'ethers', 'What forms when HI cleaves anisole?', 'Iodobenzene and methanol', 'Benzene and methanol', 'Phenol and methane', 'Phenol and CH₃I', 'D')
)
INSERT INTO public.questions (
  subject_id, chapter_id, topic_id, question_type, question_text,
  option_a, option_b, option_c, option_d, answer, display_order
)
SELECT s.id, 'alcohols-phenols-ethers', bank.topic, 'MCQ', bank.prompt,
       bank.a, bank.b, bank.c, bank.d, bank.correct, bank.position_no
FROM public.subjects s CROSS JOIN bank
WHERE s.slug = 'chemistry' AND NOT EXISTS (
  SELECT 1 FROM public.questions q
  WHERE q.subject_id = s.id AND q.chapter_id = 'alcohols-phenols-ethers'
    AND q.topic_id = bank.topic AND q.question_text = bank.prompt
);
