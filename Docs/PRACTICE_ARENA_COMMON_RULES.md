# Practice Arena: how many questions (all subjects)

This file decides **how many** questions every chapter and topic gets. It is for Physics, Chemistry and Mathematics. If another guide says a different number, **this file wins**.

How to collect, write, connect, test and push is in the guide of the subject:

- `Docs/PHYSICS_PRACTICE_ARENA_GUIDE.md`
- `Docs/CHEMISTRY_PRACTICE_ARENA_GUIDE.md`
- `Docs/MATHS_PRACTICE_ARENA_GUIDE.md`

## The rule

**Every chapter gets 100 MCQs + 50 short answers + 50 long answers = 200 questions.**

The topics of the chapter share these numbers:

> MCQs for one topic = 100 ÷ number of topics
> short answers for one topic = 50 ÷ number of topics
> long answers for one topic = 50 ÷ number of topics

- **Few topics → more questions for each topic.** 2 topics: 50 MCQs + 25 short + 25 long each.
- **Many topics → fewer questions for each topic.** 10 topics: 10 MCQs + 5 short + 5 long each.
- **Never plan less than 10 MCQs + 5 short + 5 long for a topic.** If a chapter has more than 10 topics, every topic still gets this, and the chapter has more than 200.

| Topics in the chapter | MCQs each | Short each | Long each |
|---|---|---|---|
| 1 | 100 | 50 | 50 |
| 2 | 50 | 25 | 25 |
| 3 | 34, 33, 33 | 17, 17, 16 | 17, 17, 16 |
| 4 | 25 | 13, 13, 12, 12 | 13, 13, 12, 12 |
| 5 | 20 | 10 | 10 |
| 8 | 13, 13, 13, 13, 12, 12, 12, 12 | 7, 7, 6, 6, 6, 6, 6, 6 | 7, 7, 6, 6, 6, 6, 6, 6 |
| 10 | 10 | 5 | 5 |
| more than 10 | 10 | 5 | 5 |

Count the topics in `chapters.ts` of the subject before you start. The number there is the right one if it is different from the tables below.

## What MCQ, short and long mean

| Group | `marks` in the file | Section on the website | Split in the chapter |
|---|---|---|---|
| **MCQ** (100) | 1 (also Assertion and Reason) | Multiple Choice Questions | about 85 MCQs and 15 Assertion and Reason |
| **Short** (50) | 2 and 3 | Very Short Answer, Short Answer | 25 with 2 marks, 25 with 3 marks |
| **Long** (50) | 4 (case study) and 5 | Case-Based Questions, Long Answer | 15 with 4 marks, 35 with 5 marks |

The total of a group is important. The split inside the group may change if one kind is rare, for example 30 + 20 instead of 25 + 25.

## The plan for every chapter

### Physics

| No. | Chapter | Topics | MCQs for each topic | Short for each topic | Long for each topic | Chapter total |
|---|---|---|---|---|---|---|
| 1 | Electric Charges and Fields | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 2 | Electrostatic Potential and Capacitance | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 3 | Current Electricity | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 4 | Moving Charges and Magnetism | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 5 | Magnetism and Matter | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 6 | Electromagnetic Induction | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 7 | Alternating Current | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 8 | Electromagnetic Waves | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 9 | Ray Optics and Optical Instruments | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 10 | Wave Optics | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 11 | Dual Nature of Radiation and Matter | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 12 | Atoms | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 13 | Nuclei | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 14 | Semiconductor Electronics | 10 | 10 | 5 | 5 | 100 + 50 + 50 |

Physics: 14 chapters, 140 topics, **2,800 questions**.

### Chemistry

| No. | Chapter | Topics | MCQs for each topic | Short for each topic | Long for each topic | Chapter total |
|---|---|---|---|---|---|---|
| 1 | Solutions | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 2 | Electrochemistry | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 3 | Chemical Kinetics | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 4 | d & f Block Elements | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 5 | Coordination Compounds | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 6 | Haloalkanes and Haloarenes | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 7 | Alcohols, Phenols and Ethers | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 8 | Aldehydes, Ketones and Carboxylic Acids | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 9 | Amines | 10 | 10 | 5 | 5 | 100 + 50 + 50 |
| 10 | Biomolecules | 10 | 10 | 5 | 5 | 100 + 50 + 50 |

Chemistry: 10 chapters, 100 topics, **2,000 questions**.

### Mathematics

| No. | Chapter | Topics | MCQs for each topic | Short for each topic | Long for each topic | Chapter total |
|---|---|---|---|---|---|---|
| 1 | Relations and Functions | 2 | 50 | 25 | 25 | 100 + 50 + 50 |
| 2 | Inverse Trigonometric Functions | 2 | 50 | 25 | 25 | 100 + 50 + 50 |
| 3 | Matrices | 3 | 34, 33, 33 | 17, 17, 16 | 17, 17, 16 | 100 + 50 + 50 |
| 4 | Determinants | 3 | 34, 33, 33 | 17, 17, 16 | 17, 17, 16 | 100 + 50 + 50 |
| 5 | Continuity and Differentiability | 3 | 34, 33, 33 | 17, 17, 16 | 17, 17, 16 | 100 + 50 + 50 |
| 6 | Application of Derivatives | 3 | 34, 33, 33 | 17, 17, 16 | 17, 17, 16 | 100 + 50 + 50 |
| 7 | Integrals | 4 | 25 | 13, 13, 12, 12 | 13, 13, 12, 12 | 100 + 50 + 50 |
| 8 | Application of Integrals | 2 | 50 | 25 | 25 | 100 + 50 + 50 |
| 9 | Differential Equations | 3 | 34, 33, 33 | 17, 17, 16 | 17, 17, 16 | 100 + 50 + 50 |
| 10 | Vector Algebra | 2 | 50 | 25 | 25 | 100 + 50 + 50 |
| 11 | Three Dimensional Geometry | 2 | 50 | 25 | 25 | 100 + 50 + 50 |
| 12 | Linear Programming | 1 | 100 | 50 | 50 | 100 + 50 + 50 |
| 13 | Probability | 2 | 50 | 25 | 25 | 100 + 50 + 50 |

Mathematics: 13 chapters, 32 topics, **2,600 questions**.

All three subjects together: **7,400 questions**.

**Chemistry, Solutions:** the topic "Colligative Properties, Osmotic Pressure and Abnormal Molar Mass" is finished with 10 MCQs, 20 short and 8 long. Do not change it. The other 9 topics get 10 MCQs each, and together 30 short and 42 long.

## Where the questions come from

Three years of board papers are often **not enough**. Long answers are the rarest: a paper has only 2 case studies and 3 long answers in Physics and Chemistry (3 and 4 in Mathematics) for the **whole** subject, and the sets repeat many of them.

So go down this list. Start with step 1. Take the next step only when the steps above have no more different questions for the topic.

| Step | Official source | `exam` | Label on the website |
|---|---|---|---|
| 1 | CBSE board papers 2026, 2025, 2024 (main and compartment). **57 sets for each subject** | `"Main"` or `"Compartment"` | CBSE 2026 |
| 2 | CBSE board papers 2023 and 2022. **36 more sets for each subject** | `"Main"` or `"Compartment"` | CBSE 2023 |
| 3 | CBSE sample papers with marking schemes | `"Other"` | CBSE Sample Paper 2026 |
| 4 | CBSE question bank for Class 12 | `"Other"` | CBSE Question Bank |
| 5 | NCERT Exemplar, then NCERT textbook exercises | `"Other"` | NCERT Exemplar |

Steps 1 and 2 together are 93 sets for each subject and 279 sets for all three. Papers for visually impaired students, marked (B), are not counted and not used.

Inside step 1 keep the share of 40 % from 2026, 30 % from 2025 and 30 % from 2024 as far as possible.

### Links for step 2

Base address: `https://www.cbse.gov.in/cbsenew/`

| Subject | Year | Question papers | Marking schemes |
|---|---|---|---|
| Physics | 2023 | `question-paper/2023/XII/PHYSICS.zip` | `Marking-Scheme/2023/XII/Physics.zip` |
| Physics | 2023 compartment | `question-paper/2023-COMPTT/XII/Physics.zip` | `marking-scheme/2023-COMPTT/XII/Physics.zip` |
| Physics | 2022 | `question-paper/2022/XII/Physics.zip` | `Marking-Scheme/2022/XII/Physics.zip` |
| Physics | 2022 compartment | `question-paper/2022-COMPTT/XII/PHYSICS.zip` | `marking-scheme/2022-COMPTT/XII/Physics.zip` |
| Chemistry | 2023 | `question-paper/2023/XII/CHEMISTRY.zip` | `Marking-Scheme/2023/XII/Chemistry.zip` |
| Chemistry | 2023 compartment | `question-paper/2023-COMPTT/XII/Chemistry.zip` | `marking-scheme/2023-COMPTT/XII/Chemistry.zip` |
| Chemistry | 2022 | `question-paper/2022/XII/Chemistry.zip` | `Marking-Scheme/2022/XII/Chemistry.zip` |
| Chemistry | 2022 compartment | `question-paper/2022-COMPTT/XII/CHEMISTRY.zip` | `marking-scheme/2022-COMPTT/XII/Chemistry.zip` |
| Mathematics | 2023 | `question-paper/2023/XII/MATHEMATICS.zip` | `Marking-Scheme/2023/XII/Math_XII.zip` |
| Mathematics | 2023 compartment | `question-paper/2023-COMPTT/XII/Mathematics.zip` | `marking-scheme/2023-COMPTT/XII/Mathematices_ Applied_Mathe.zip` |
| Mathematics | 2022 | `question-paper/2022/XII/Math.zip` | `Marking-Scheme/2022/XII/Math.zip` |
| Mathematics | 2022 compartment | `question-paper/2022-COMPTT/XII/MATHS.zip` | `marking-scheme/2022-COMPTT/XII/Maths.zip` |

The 2022 main exam was held in two terms with another pattern, and the 2023 papers may also have another number of questions in each section. Always read the General Instructions and take the marks from the paper. Compartment papers of 2023 have a C in the code, for example `56/C/1`.

### Links for steps 3 to 5

- Sample papers and marking schemes: `https://cbseacademic.nic.in/SQP_CLASSXII_2026-27.html`, and the same address with `2025-26`, `2024-25` and `2023-24`
- Question bank: `https://cbseacademic.nic.in/qbclass12.html`
- NCERT Exemplar and textbooks: `https://ncert.nic.in` (this website did not answer when this file was written, so look for the right page yourself)

Do not use Applied Mathematics for Mathematics.

## How to write a question from steps 3 to 5

Tell the student the true source. Never give such a question the label of a board paper.

```ts
{
  id: "two-exemplar-example",
  marks: 2,
  year: 2026, // sample paper: year of the exam. Other books: year of the edition
  exam: "Other",
  source: "NCERT Exemplar", // this text stands on the card
  asked: ["NCERT Exemplar Ch 2 Q14"], // book, chapter and question number
  question: ["…"],
  answer: ["…"],
}
```

- Board papers (steps 1 and 2) have **no** `source`. The card then shows "CBSE" and the year.
- NCERT books print no marks. Choose them by the length of the answer: one idea 2, a short calculation or explanation 3, a full derivation or several parts 5. Case studies (4) come only from CBSE sources.
- The Mathematics section "Exercises" already has the NCERT textbook exercises. Use the Exemplar there, and textbook examples only if nothing else is left.

## Rules for quality

1. **Never invent a question to reach the number.** No questions from memory, no changed numbers, no coaching websites. The numbers in this file are targets. A true 40 is better than 50 with 10 invented questions.
2. **No repeats.** A question is used once in the whole chapter. Two questions that differ only in their numbers count as one.
3. **Cover the whole topic first.** With 50 questions, make a list of all ideas of the topic and take some for each idea, from easy to hard.
4. **Only the current syllabus.** Older papers and books may have parts that CBSE has removed. Leave these questions out.
5. **Every answer is checked**, as in the subject guide. This is true for the last question as well as for the first one.
6. Questions that cannot be solved without a printed figure stay out, as in the subject guide.

## If a topic does not reach its number

1. Use all five steps of the source list first.
2. If the topic is still short, give the missing number to **other topics of the same chapter** that have more real questions, so that the chapter still gets to 100 + 50 + 50.
3. A small introduction topic may have less than its number. That should be the exception, about 1 of 10 topics.
4. If the chapter is still short, stop there. Write the true numbers and the reason in the report. Do not fill the gap with anything else.

## Mock board exam (made by the website)

Every chapter has a **Mock board exam** in the Practice Arena. It has the exact form of the board paper, but all questions come from this one chapter. **You do not write this exam.** The website picks the questions from the files of the chapter, a new paper each time.

The button appears by itself when the chapter has enough questions for one paper:

| | Section A | Section B | Section C | Section D | Section E | Total |
|---|---|---|---|---|---|---|
| Physics, Chemistry | 16 × 1 mark | 5 × 2 | 7 × 3 | 2 × 4 (case) | 3 × 5 | 33 questions, 70 marks, 3 hours |
| Mathematics | 20 × 1 mark | 5 × 2 | 6 × 3 | 4 × 5 | 3 × 4 (case) | 38 questions, 80 marks, 3 hours |

What you have to do for it:

1. **Case studies decide.** Without 2 case studies (Mathematics 3) in the whole chapter there is no exam. Look for them first.
2. Collect at least 4 Assertion and Reason questions for each chapter (Mathematics 2). The first line must begin with `Assertion (A) :`. They stand at the end of Section A.
3. Take questions from many topics, so that the paper covers the whole chapter.
4. Two or three times as many questions as one paper needs make every new exam different. The numbers 100 + 50 + 50 do this.
5. After the last topic, open the Practice Arena, start the mock exam and check that every section is full. Write the result in the report.

The files are in `src/features/mock-exam/`. Do not change them for a single chapter. MCQs are marked by the website. For written answers the student compares with the model answer and gives the marks, so write in the answer how the marks are shared, if the marking scheme shows it.

## How to work

200 questions are too many for one step. Do one topic at a time:

1. Make the working list for the whole chapter and write the plan: topic, target, real questions found in steps 1 to 5.
2. Finish one topic: write, compare with the page, test.
3. Commit and push that topic (`<Subject> practice arena: <Chapter>, <Topic>`).
4. Take the next topic.

After the chapter, send this table with the report of the subject guide:

```text
Chapter: <name>        MCQ 100/100   Short 50/50   Long 44/50   Mock exam: works

Topic            MCQ     Short    Long     Sources used
<topic>          10/10   5/5      4/5      CBSE 2026-2022, Sample Paper, Exemplar

Short of the target because: <reason, or none>
```
