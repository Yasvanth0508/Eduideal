# Chemistry Practice Arena: instructions for the agent

You are building the Practice Arena of Class 12 Chemistry from real CBSE board papers. One topic is finished. Do the others in the same way. Follow this file from top to bottom. Your teammate only tells you **which lessons** to do.

**Read `Docs/PRACTICE_ARENA_COMMON_RULES.md` too.** It decides how many questions each topic gets: 100 MCQs, 50 short and 50 long for every chapter, shared by its topics. It also has the list of allowed sources and explains the mock board exam.

## How the teammate starts you

> Read `Docs/PRACTICE_ARENA_COMMON_RULES.md` and `Docs/CHEMISTRY_PRACTICE_ARENA_GUIDE.md` and follow them. Do these lessons: Solutions (remaining topics), Electrochemistry.

- A **lesson** is one chapter from the table below. The teammate may also name single topics of a lesson.
- Do only the lessons that were given. If none was given, ask which ones and stop.
- Do **one lesson at a time**: collect, write, check, push, report. Then start the next one.
- Inside a lesson, work topic by topic.

| No. | Lesson | Folder name (chapter slug) |
|---|---|---|
| 1 | Solutions | `solutions` |
| 2 | Electrochemistry | `electrochemistry` |
| 3 | Chemical Kinetics | `chemical-kinetics` |
| 4 | d & f Block Elements | `d-and-f-block-elements` |
| 5 | Coordination Compounds | `coordination-compounds` |
| 6 | Haloalkanes and Haloarenes | `haloalkanes-haloarenes` |
| 7 | Alcohols, Phenols and Ethers | `alcohols-phenols-ethers` |
| 8 | Aldehydes, Ketones and Carboxylic Acids | `aldehydes-ketones-acids` |
| 9 | Amines | `amines` |
| 10 | Biomolecules | `biomolecules` |

The topics and their slugs are in `src/class 12/chemistry/chapters.ts`.

## What is already done

Only **one topic of the lesson Solutions**. All other lessons have no board questions yet.

| Topic of Solutions | State |
|---|---|
| Introduction to Solutions | To do |
| Types of Solutions | To do |
| Concentration of Solutions | To do |
| Mole Fraction, PPM, PPB, Molarity, Molality and Mass Fraction | To do |
| Normality and Equivalent Mass | To do |
| Solubility | To do |
| Solubility of Gases and Henry’s Law | To do |
| Vapour Pressure and Raoult’s Law | To do |
| Ideal and Non-Ideal Solutions | To do |
| Colligative Properties, Osmotic Pressure and Abnormal Molar Mass | **Done.** 38 questions. Do not change it |

This table shows the state of 31 December 2026. Before you start, look into the `practice-arena` folders, because a teammate may have done more.

Solutions also has a quiz (`src/class 12/chemistry/solutions/quiz/`). Do not change it. Its list `chapterQuestions` has 35 real MCQs with their year, but without set codes. You may use it to find questions for the open topics. Look up each one in its paper before you use it.

## Rules that must never be broken

1. **Only real questions.** Every question comes from a CBSE paper, or another official source of the common rules, that you opened yourself. Never invent a question, a year, a set code or a question number. Never write one from memory or copy one from a coaching website.
2. **Keep the wording** of the English version, with its numbers and units. Repair only broken text from the PDF (lost powers, symbols, line breaks).
3. **Aim for the numbers of the common rules**, and go down their source list to reach them. If there are not enough real questions, show fewer. Never fill the gap with invented ones.
4. **Every answer is checked** against the official marking scheme and calculated again.
5. **No region names.** CBSE does not publish which region got which set. The page shows only "CBSE 2026".
6. **Never commit the PDFs, zips or page images.** They stay outside the repository.
7. Do not change other lessons, finished topics, Physics, Mathematics or the shared practice arena design.

## Step 1. Get ready

```bash
git checkout main
git pull origin main
npm install
```

Read these files first. They are the finished example:

- `src/features/practice-arena/board-types.ts` (the format)
- `src/class 12/chemistry/solutions/practice-arena/` (38 real questions)
- `src/features/practice-arena/components/board-practice-view.tsx` (how the format is shown)
- `AGENTS.md`

If `src/class 12/chemistry/<chapter-slug>/practice-arena/` exists already, continue that work. Do not start again.

## Step 2. Collect the papers (only once)

Chemistry is subject code **043** and its question papers have the code **56** (`56/1/1`, `56/1/2` …). Compartment papers of some years have an S: `56/S/1`. Use the years **2026, 2025 and 2024**, main exam and compartment exam.

Ask your teammate first: the project owner has all Chemistry papers in a folder `question-papers/chemistry`. They are not on GitHub. If you get that folder, you do not need to download anything.

The compartment exam is the second exam of the same year, for students who want to pass or improve one subject. Its papers count for the same year.

Save everything next to the repository, not inside it:

```text
<project folder>/
  <this repository>/
  question-papers/chemistry/
    original-zips/
    2026/main/paper          2026/main/scheme
    2026/compartment/paper   2026/compartment/scheme
    2025/…                   2024/…
```

If the papers are there already, use them. Otherwise download these files. The base address is `https://www.cbse.gov.in/cbsenew/`. Capital letters matter.

| Year | Exam | Question papers | Marking schemes |
|---|---|---|---|
| 2026 | Main | `question-paper/2026/XII/Chemistry.zip` | `marking-scheme/2026/XII/Chemistry.zip` |
| 2026 | Compartment | `question-paper/2026-COMPTT/XII/CHEMISTRY.zip` | `marking-scheme/2026-COMPTT/XII/CHEMISTRY.zip` |
| 2025 | Main | `question-paper/2025/XII/CHEMISTRY.zip` | `Marking-Scheme/2025/XII/Chemistry.zip` |
| 2025 | Compartment | `question-paper/2025-COMPTT/XII/Chemistry.zip` | `marking-scheme/2025-COMPTT/XII/CHEMISTRY.zip` |
| 2024 | Main | `question-paper/2024/XII/CHEMISTRY.zip` | `Marking-Scheme/2024/XII/Chemistry.zip` |
| 2024 | Compartment | `question-paper/2024-COMPTT/XII/Chemistry.zip` | `marking-scheme/2024-COMPTT/XII/Chemistry.zip` |

All 12 links worked on 31 December 2026. If one fails, find the new link on `question-paper.html` or `marking-scheme.html` at the same address. Do not use another website instead.

- Unpack the zips. There may be another zip or rar inside. Unpack that too.
- Leave out papers with **(B)** in the name. They are for visually impaired students and have changed questions. One question of the finished topic comes from such a paper. Leave that one as it is.
- Marking schemes may exist in Hindi and English. Use the English one.
- Open every paper once and read the set code on its first page. Write down how many papers each year has. Report missing sets and files that do not open.

## Step 3. Find the questions of the lesson

Go through **every** set of all three years. A paper has 33 questions:

| Section | Questions | Marks | Section on the website |
|---|---|---|---|
| A | 1 to 16 | 1 | Multiple Choice Questions |
| B | 17 to 21 | 2 | Very Short Answer |
| C | 22 to 28 | 3 | Short Answer |
| D | 29, 30 | 4 | Case-Based Questions |
| E | 31 to 33 | 5 | Long Answer |

This pattern is printed in the papers of 2024, 2025 and 2026. Read the General Instructions of each paper and use its own numbers if they are different.

How to read the papers:

- Text copied from these PDFs loses powers, charges, small numbers in formulas, arrows and **all drawn structures**. Always look at the page as an image before you write a question down. Example: a question can show `(A) (B) (C)` with nothing behind it, because the options are drawings.
- Check every formula, charge and state symbol two times.
- Read only the English half of each page.

For the lesson, make a working list outside the repository with: year, main or compartment, set code, question number, marks, topic, short name of the idea, and whether it needs a figure.

- **Join repeated questions.** The sets 1, 2 and 3 of one series share many questions under other numbers. That is **one** question with several places in `asked`.
- **One question, one topic.** If it fits two topics, take the one that the main step of the answer needs.
- A 5-mark question with parts from two lessons belongs to the lesson with most marks. Keep the whole question.
- **Figures and structures:** the page can show text and formulas, but no pictures.
  - Write a structure as a line formula only if the paper prints it that way, for example $\mathrm{CH_3CH_2Cl}$.
  - Leave out questions with a drawn ring, a drawn structure, a graph or apparatus that the student needs to see. Count them for the report. Do not replace a drawing with a name, because that can give away the answer.
- **Solutions:** a question that stands in the finished topic must not be used again in another topic. The test checks this.

## Step 4. Choose the questions

Take the number for each topic from `Docs/PRACTICE_ARENA_COMMON_RULES.md`. MCQs: 100 ÷ number of topics, at least 10. Short and long: 50 ÷ number of topics, at least 5 each.

- Start with the board papers of 2026, 2025 and 2024, with a share of about 40 %, 30 % and 30 %.
- If they are not enough, use the next steps of the source list in the common rules.
- If there are more than you need, choose those that are **most different**: other ideas, formulas and question types (calculation, reason, reaction, mechanism, difference, assertion and reason). Do not take two questions that differ only in their numbers.
- Order: board papers first, newest year first. Then the other sources.
- A topic without any question gets no entry. The page then shows "Coming soon".

## Step 5. Write the files

**Topics of Solutions:** add one new file for each topic in `src/class 12/chemistry/solutions/practice-arena/` and one line in the `index.ts` that is there. Its list is called `solutionsBoardQuestions`. The page is connected already, so skip `practice-view.tsx` and Step 6.

**Every other lesson** gets its own folder:

```text
src/class 12/chemistry/<chapter-slug>/practice-arena/
  <short-topic-name>.ts     one file for each topic
  index.ts                  connects topic slugs and questions
  practice-view.tsx         the page
```

### Topic file

The question below only shows the format. **Do not keep it.**

```ts
import type { BoardQuestion } from "@/features/practice-arena/board-types";

// Previous-year CBSE questions. Wording follows the English version of each paper.
const t = String.raw;

export const nernstQuestions: BoardQuestion[] = [
  // FORMAT SAMPLE ONLY. Delete it. Every real entry comes from a paper you opened.
  {
    id: "two-format-sample",
    marks: 2,
    year: 2025,
    exam: "Compartment",
    asked: ["56/S/1 Q18", "56/S/2 Q20"],
    question: [
      t`Calculate the emf of the cell $\mathrm{Zn | Zn^{2+}(0.1\ M) || Cu^{2+}(0.1\ M) | Cu}$. (Given : $E^\circ_{cell} = 1.10$ V)`,
    ],
    answer: [
      "**Cell reaction**",
      t`$$\mathrm{Zn + Cu^{2+} \rightarrow Zn^{2+} + Cu} \qquad n = 2`,
      "**Formula**",
      t`$$E_{cell} = E^\circ_{cell} - \frac{0.059}{n}\log\frac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}`,
      "**Calculation**",
      t`$$E_{cell} = 1.10 - \frac{0.059}{2}\log 1 = 1.10\ \mathrm{V}`,
      "=> emf of the cell = 1.10 V",
    ],
  },
];
```

How each line is read:

| Write | Where | Result |
|---|---|---|
| `$…$` | question, options, answer | formula inside a sentence |
| `$$…` (only at the start, nothing at the end) | answer | large formula on its own line |
| `**…**` (the whole line) | answer | heading |
| `=> …` (plain text, no `$`) | answer | green box with the final answer |
| `OR` (alone on a line) | question, answer | internal choice |

- Use `` t`…` `` for every line with a backslash.
- **Formulas and ions:** `` t`$\mathrm{SO_4^{2-}}$` ``, `` t`$\mathrm{[Co(NH_3)_6]Cl_3}$` ``. The command `\ce{…}` does not work here.
- **Reactions:** put the whole reaction into `\mathrm{…}` and write the reagent over the arrow: `` t`$$\mathrm{C_2H_5OH \xrightarrow{conc.\ H_2SO_4,\ 443\ K} CH_2{=}CH_2 + H_2O}` ``. The page breaks a `$$` line at every `=` outside of braces, so a double bond must always be inside of braces.
- Write one reaction or one step on each `$$` line. Do not use `aligned`.
- The green box shows plain text only. Write a final formula as a `$$` line and put its name into the box.
- Bold text inside a sentence does not work. Only a whole line can be a heading.
- `id`: unique in the lesson. Start with `mcq-`, `two-`, `three-`, `four-` or `five-`.
- `asked`: every set and number that had the question, for example `"56/2/1 Q24"` or `"56/2/1 Q24(a)"`.
- `exam`: `"Main"` or `"Compartment"`. For sample papers, question bank and NCERT use `"Other"` and add `source`, as shown in the common rules. Leave `region` out.
- **1 mark:** needs `options` (exactly 4) and `correct`. Other questions must not have them.
- **Assertion and Reason:** two lines in `question`, and the four standard options exactly as in that paper.
- **Case-based:** the full passage, then every part with its marks, all in `question`.

### How the answers must look

Write as a student who gets full marks. It must be easy to understand and easy to copy into an exam.

- **1 mark:** one or two short sentences that say why the option is right.
- **Calculation:** Given, Formula, Calculation, then `=>` with the final value **and its unit**. Show the units and the log values that you use.
- **Reason** ("give reason", "account for"): one clear cause for each mark, in the order cause, then effect.
- **Difference:** the same point for both sides, one point for each mark. The page cannot show tables, so write one line for each point.
- **Reaction or conversion:** balanced equation with reagent and conditions, one step on each line. Then the name of the product.
- **Named reaction:** the equation, and one sentence that says what happens.
- **Mechanism:** numbered steps, one equation for each step. Say which step is slow.
- **Unknown compounds A, B, C:** name each one and give its formula, with the reaction that proves it.
- **Coordination compounds:** IUPAC name, hybridisation, shape, unpaired electrons and magnetic behaviour, as far as the question asks.
- If the marking scheme wants a drawing, add the line "Draw …" and say what it must show.
- Answer **both** sides of an `OR`.
- Use the constants and atomic masses that are printed in that paper.
- Simple English and short sentences. Match the length to the marks.
- If your result is not the same as the marking scheme, look at the page again and calculate again. If the scheme is really wrong, use the correct value and write this in the report.

### `index.ts`

```ts
import type { BoardQuestion } from "@/features/practice-arena/board-types";
import { nernstQuestions } from "./nernst-equation";

/** Key: topic slug from src/class 12/chemistry/chapters.ts. Missing topics show "Coming soon". */
export const boardQuestions: Record<string, BoardQuestion[]> = {
  "nernst-equation": nernstQuestions,
};
```

### `practice-view.tsx`

```tsx
"use client";

import React from "react";
import { BoardPracticeView } from "@/features/practice-arena/components/board-practice-view";
import type { TopicListItem } from "@/features/subjects/types";
import { boardQuestions } from "./index";

export function PracticeView({
  chapterName,
  topics,
}: {
  chapterName: string;
  topics: TopicListItem[];
}) {
  return (
    <BoardPracticeView
      chapterName={chapterName}
      topics={topics}
      questionsByTopic={boardQuestions}
    />
  );
}
```

## Step 6. Connect the lesson to the website

Skip this step for topics of Solutions.

File: `src/features/subjects/components/chapter-workspace-view.tsx`

**First new lesson only.** Add this above `const FlashCardsView = dynamic(`:

```tsx
/** Chemistry lessons with board questions. Add one entry for each finished lesson. */
const CHEMISTRY_PRACTICE: Record<
  string,
  React.ComponentType<{ chapterName: string; topics: TopicListItem[] }>
> = {
  "electrochemistry": dynamic(
    () =>
      import("@/class 12/chemistry/electrochemistry/practice-arena/practice-view").then(
        (m) => m.PracticeView
      ),
    { loading: () => <BrandSpinner label="Loading Practice Arena..." /> }
  ),
};
```

Add this inside `ChapterWorkspaceView`, just before its `return (`:

```tsx
  const ChemistryPractice =
    subjectSlug === "chemistry" ? CHEMISTRY_PRACTICE[chapterSlug] : undefined;
```

In the `practice-arena` part, add the two `ChemistryPractice` lines directly before the last `) : (`, which opens the old `<PracticeArenaView`. Leave the Solutions branch as it is. Physics or Maths branches may be there already. Keep them too.

```tsx
          ) : ChemistryPractice ? (
            <ChemistryPractice chapterName={chapterName} topics={topics ?? []} />
          ) : (
            <PracticeArenaView
```

**Every later lesson** needs only one more entry in `CHEMISTRY_PRACTICE`, with its own folder name.

## Step 7. Test

**First time only.** If you start with Solutions, leave out the two `electrochemistry` lines. Create `tests/unit/chemistry-practice.test.ts`:

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { chemistryChapters } from "../../src/class 12/chemistry/chapters.js";
import { solutionsBoardQuestions } from "../../src/class 12/chemistry/solutions/practice-arena/index.js";
import { boardQuestions as electrochemistry } from "../../src/class 12/chemistry/electrochemistry/practice-arena/index.js";
import type { BoardQuestion } from "../../src/features/practice-arena/board-types.js";

/** Key: chapter slug. Add one line for each finished lesson. */
const LESSONS: Record<string, Record<string, BoardQuestion[]>> = {
  solutions: solutionsBoardQuestions,
  electrochemistry,
};

/** Cuts a formula like the page does. */
const split = (latex: string) =>
  latex.split("\\qquad").flatMap((statement) => {
    const parts = [""];
    let depth = 0;
    for (const char of statement) {
      if (char === "{") depth++;
      if (char === "}") depth--;
      if (char === "=" && depth === 0) parts.push("");
      parts[parts.length - 1] += char;
    }
    return parts.filter((part) => part.trim()).map((part) => part.replace(/^=/, "{}="));
  });

for (const [chapterSlug, byTopic] of Object.entries(LESSONS)) {
  const all = Object.values(byTopic).flat();

  test(`${chapterSlug}: topics exist and no question is used twice`, () => {
    const chapter = chemistryChapters.find(({ slug }) => slug === chapterSlug);
    const slugs = chapter?.topics.map(({ slug }) => slug) ?? [];
    for (const slug of Object.keys(byTopic)) assert.ok(slugs.includes(slug), slug);
    assert.equal(new Set(all.map(({ id }) => id)).size, all.length);
    const places = all.flatMap(({ year, asked }) => asked.map((place) => `${year} ${place}`));
    assert.equal(new Set(places).size, places.length);
  });

  test(`${chapterSlug}: every question is complete`, () => {
    for (const item of all) {
      assert.ok(item.year >= 2015, item.id);
      assert.ok(item.asked.length > 0 && item.answer.length > 0, item.id);
      // Only questions from other official books carry a source.
      assert.equal(Boolean(item.source), item.exam === "Other", item.id);
      if (item.exam !== "Other")
        for (const place of item.asked)
          assert.match(place, /^56(\/(\d|S|C)\/\d|\(B\)) Q\d+/, item.id);
      assert.equal(item.options?.length ?? 0, item.marks === 1 ? 4 : 0, item.id);
      assert.equal(Boolean(item.correct), item.marks === 1, item.id);
    }
  });

  test(`${chapterSlug}: numbers of the common rules`, () => {
    // Information only: compare it with the target.
    for (const [topic, questions] of Object.entries(byTopic)) {
      const count = (...marks: number[]) =>
        questions.filter((item) => marks.includes(item.marks)).length;
      console.log(`${topic}: MCQ ${count(1)}, short ${count(2, 3)}, long ${count(4, 5)}`);
    }
  });

  test(`${chapterSlug}: all maths renders`, () => {
    for (const item of all)
      for (const line of [...item.question, ...(item.options ?? []), ...item.answer]) {
        const large = line.startsWith("$$");
        const formulas = large
          ? [line.slice(2)]
          : [...line.matchAll(/\$([^$]+)\$/g)].map((match) => match[1]);
        if (!large) assert.equal((line.match(/\$/g) ?? []).length % 2, 0, `${item.id}: ${line}`);
        // The page breaks a large formula at each "=" outside of braces.
        const pieces = large ? formulas.flatMap(split) : formulas;
        for (const formula of pieces)
          assert.doesNotThrow(
            () => katex.renderToString(formula, { throwOnError: true, strict: false }),
            `${item.id}: ${formula}`
          );
      }
  });
}
```

**Every later lesson** needs one import and one line in `LESSONS`.

Run all of these. Each one must pass:

```bash
node --import tsx --test tests/unit/chemistry-practice.test.ts
node --import tsx --test tests/unit/board-practice.test.ts tests/unit/chapter-quiz.test.ts
npx tsc --noEmit
npx eslint "src/class 12/chemistry/<chapter-slug>/practice-arena" tests/unit/chemistry-practice.test.ts
npm run build
```

Then compare **each question with the page image of its paper once more**: wording, numbers, units, options, right option, set code and question number. The tests cannot find these mistakes.

Last, run `npm run dev`, log in and open `/chemistry/<chapter-slug>/practice-arena`. Check one question of every section and its answer, on a desktop and on a phone width of 390 px. Long formulas must not run out of the card. If you cannot log in, say so in the report.

`npm test` may show older Physics failures, "has two practice questions with one correct option per topic", on Windows. They come from line endings and not from this work.

## Step 8. Push the lesson

One lesson is one commit. For Solutions, the workspace view file has no change. Add only your own files:

```bash
git add "src/class 12/chemistry/<chapter-slug>/practice-arena" src/features/subjects/components/chapter-workspace-view.tsx tests/unit/chemistry-practice.test.ts
git status
git commit -m "Chemistry practice arena: <Lesson name>"
git pull --rebase origin main
npx tsc --noEmit
git push origin main
```

- `git status` must not list PDFs, zips, images or `.env` files for the commit.
- If there is a conflict, keep the work of both people. Never use `--force`.
- If the push is refused, pull again and repeat. Do not skip the tests.

## Step 9. Report, then go on

After each lesson, send this short report:

```text
Lesson: <name>                Commit: <id>
Papers read: 2026 <n>, 2025 <n>, 2024 <n>   (missing: <sets or none>)

Topic             1 mark  2 marks  3 marks  4 marks  5 marks
<topic>             10       8        10       1        3

Left out because they need a figure: <n>
Different from the marking scheme: <question and reason, or none>
Not checked: <for example the page after login, or none>
```

Then start the next lesson of the list. When all given lessons are done, stop.
