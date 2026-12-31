# Maths Practice Arena: instructions for the agent

You are building the Practice Arena of Class 12 Mathematics from real CBSE board papers, in the same way as Chemistry → Solutions. Follow this file from top to bottom. Your teammate only tells you **which lessons** to do.

**Read `Docs/PRACTICE_ARENA_COMMON_RULES.md` too.** It decides how many questions each topic gets: 100 MCQs, 50 short and 50 long for every chapter, shared by its topics. It also has the list of allowed sources and explains the mock board exam.

## How the teammate starts you

> Read `Docs/PRACTICE_ARENA_COMMON_RULES.md` and `Docs/MATHS_PRACTICE_ARENA_GUIDE.md` and follow them. Do these lessons: Matrices, Determinants.

- A **lesson** is one chapter from the table below. The teammate may also name single topics of a lesson.
- Do only the lessons that were given. If none was given, ask which ones and stop.
- Do **one lesson at a time**: collect, write, check, push, report. Then start the next one.
- Inside a lesson, work topic by topic.

| No. | Lesson | Folder name (chapter slug) |
|---|---|---|
| 1 | Relations and Functions | `relations-and-functions` |
| 2 | Inverse Trigonometric Functions | `inverse-trigonometric-functions` |
| 3 | Matrices | `matrices` |
| 4 | Determinants | `determinants` |
| 5 | Continuity and Differentiability | `continuity-and-differentiability` |
| 6 | Application of Derivatives | `application-of-derivatives` |
| 7 | Integrals | `integrals` |
| 8 | Application of Integrals | `application-of-integrals` |
| 9 | Differential Equations | `differential-equations` |
| 10 | Vector Algebra | `vector-algebra` |
| 11 | Three Dimensional Geometry | `three-dimensional-geometry` |
| 12 | Linear Programming | `linear-programming` |
| 13 | Probability | `probability` |

The topics and their slugs are in `src/class 12/mathematics/chapters.ts`.

## Rules that must never be broken

1. **Only real questions.** Every question comes from a CBSE paper, or another official source of the common rules, that you opened yourself. Never invent a question, a year, a set code or a question number. Never write one from memory or copy one from a coaching website.
2. **Keep the wording** of the English version, with its numbers and units. Repair only broken text from the PDF (lost powers, symbols, line breaks).
3. **Aim for the numbers of the common rules**, and go down their source list to reach them. If there are not enough real questions, show fewer. Never fill the gap with invented ones.
4. **Every answer is checked** against the official marking scheme and calculated again.
5. **No region names.** CBSE does not publish which region got which set. The page shows only "CBSE 2026".
6. **Never commit the PDFs, zips or page images.** They stay outside the repository.
7. Do not change other lessons, Chemistry, Physics or the shared practice arena design.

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

If `src/class 12/mathematics/<chapter-slug>/practice-arena/` exists already, continue that work. Do not start again.

## Step 2. Collect the papers (only once)

Mathematics is subject code **041** and its question papers have the code **65** (`65/1/1`, `65/1/2` …). Compartment papers of some years have an S: `65/S/1`. Use the years **2026, 2025 and 2024**, main exam and compartment exam.

**Do not use Applied Mathematics** (code 241, papers 465). It is another subject with another syllabus.

The compartment exam is the second exam of the same year, for students who want to pass or improve one subject. Its papers count for the same year.

Save everything next to the repository, not inside it:

```text
<project folder>/
  <this repository>/
  question-papers/mathematics/
    original-zips/
    2026/main/paper          2026/main/scheme
    2026/compartment/paper   2026/compartment/scheme
    2025/…                   2024/…
```

If the papers are there already, use them. Otherwise download these files. The base address is `https://www.cbse.gov.in/cbsenew/`. Capital letters matter.

| Year | Exam | Question papers | Marking schemes |
|---|---|---|---|
| 2026 | Main | `question-paper/2026/XII/Mathematics.zip` | `marking-scheme/2026/XII/Mathematics.zip` |
| 2026 | Compartment | `question-paper/2026-COMPTT/XII/MATHEMATICS.zip` | `marking-scheme/2026-COMPTT/XII/MATHEMATICS.zip` |
| 2025 | Main | `question-paper/2025/XII/MATHEMATICS.zip` | `Marking-Scheme/2025/XII/Math.zip` |
| 2025 | Compartment | `question-paper/2025-COMPTT/XII/Mathematics.zip` | `marking-scheme/2025-COMPTT/XII/MATHEMATICS.zip` |
| 2024 | Main | `question-paper/2024/XII/MATHEMATICS.zip` | `Marking-Scheme/2024/XII/Mathematics.zip` |
| 2024 | Compartment | `question-paper/2024-COMPTT/XII/Mathematics.zip` | `marking-scheme/2024-COMPTT/XII/Mathematics.zip` |

All 12 links worked on 31 December 2026. If one fails, find the new link on `question-paper.html` or `marking-scheme.html` at the same address. Do not use another website instead.

- Unpack the zips. There may be another zip or rar inside. Unpack that too.
- Leave out papers with **(B)** in the name. They are for visually impaired students and have changed questions.
- Marking schemes may exist in Hindi and English. Use the English one.
- Open every paper once and read the set code on its first page. Write down how many papers each year has. Report missing sets and files that do not open.

## Step 3. Find the questions of the lesson

Go through **every** set of all three years. A paper has 38 questions:

| Section in the paper | Questions | Marks | Section on the website |
|---|---|---|---|
| A | 1 to 18, and 19, 20 (Assertion and Reason) | 1 | Multiple Choice Questions |
| B | 21 to 25 | 2 | Very Short Answer |
| C | 26 to 31 | 3 | Short Answer |
| D | 32 to 35 | **5** | Long Answer |
| E | 36 to 38 | **4** | Case-Based Questions |

In Maths, Section D has 5 marks and Section E has the case studies with 4 marks. The website sorts by `marks`, so always copy the marks and never go by the letter.

This pattern is printed in the compartment papers of 2024, 2025 and 2026. Read the General Instructions of each paper and use its own numbers if they are different.

How to read the papers:

- Text copied from these PDFs loses powers, roots, fractions, matrices, limits of integrals, vector arrows and minus signs. **Always look at the page as an image** before you write a question down.
- Check every sign, power, matrix entry and limit two times. One wrong sign changes the whole answer.
- Read only the English half of each page.

For the lesson, make a working list outside the repository with: year, main or compartment, set code, question number, marks, topic, short name of the idea, and whether it needs a figure.

- **Join repeated questions.** The sets 1, 2 and 3 of one series share many questions under other numbers. That is **one** question with several places in `asked`.
- **One question, one topic.** If it fits two topics, take the one that the main step of the answer needs.
- Matrices and Determinants, or Continuity and Application of Derivatives, are easy to mix up. Look at the topic list in `chapters.ts`.
- A question with parts from two lessons belongs to the lesson with most marks. Keep the whole question.
- **Figures:** the page can show text and formulas, but no pictures. Take questions that are complete without the figure. Leave out questions that cannot be solved without it, and count them for the report. Do not describe a figure in your own words inside the question.
- A question where the **student** has to draw the graph (area, linear programming) is allowed. Only a figure that is printed in the question is a problem.

## Step 4. Choose the questions

Take the number for each topic from `Docs/PRACTICE_ARENA_COMMON_RULES.md`. MCQs: 100 ÷ number of topics, at least 10. Short and long: 50 ÷ number of topics, at least 5 each.

- Start with the board papers of 2026, 2025 and 2024, with a share of about 40 %, 30 % and 30 %.
- If they are not enough, use the next steps of the source list in the common rules.
- If there are more than you need, choose those that are **most different**: other ideas, formulas and question types (calculation, proof, word problem, graph, assertion and reason). Do not take two questions that differ only in their numbers.
- Order: board papers first, newest year first. Then the other sources.
- A topic without any question gets no entry. The page then shows "Coming soon".

## Step 5. Write the files

```text
src/class 12/mathematics/<chapter-slug>/practice-arena/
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

export const cofactorsQuestions: BoardQuestion[] = [
  // FORMAT SAMPLE ONLY. Delete it. Every real entry comes from a paper you opened.
  {
    id: "two-format-sample",
    marks: 2,
    year: 2025,
    exam: "Compartment",
    asked: ["65/S/1 Q21", "65/S/2 Q23"],
    question: [
      t`If $A = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}$, then find $A^{-1}$.`,
    ],
    answer: [
      "**Determinant**",
      t`$$|A| = 2 \times 3 - 1 \times 5 = 1`,
      t`$|A| \neq 0$, so $A^{-1}$ exists.`,
      "**Adjoint**",
      t`$$\operatorname{adj} A = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}`,
      "**Inverse**",
      t`$$A^{-1} = \frac{1}{|A|}\operatorname{adj} A = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}`,
      "=> The inverse has the rows (3, −1) and (−5, 2)",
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
- **Long formulas:** the page breaks a `$$` line at every `=`, so that it fits on a phone. If there is an `=` or `\qquad` **inside** `\begin{…}…\end{…}`, put the whole block in extra braces: `` t`$$f(x) = {\begin{cases} 1, & x = 0 \\ 2, & x \neq 0 \end{cases}}` ``. Without them the formula breaks.
- Write one step on each `$$` line. Do not use `aligned`.
- Large signs inside a question need `\displaystyle`, for example `` t`$\displaystyle\int_0^1 x^2\,dx$` ``.
- The green box shows plain text only. If the final answer needs a fraction, root or matrix, write it as a `$$` line and put the answer in words into the box.
- Bold text inside a sentence does not work. Only a whole line can be a heading.
- `id`: unique in the lesson. Start with `mcq-`, `two-`, `three-`, `four-` or `five-`.
- `asked`: every set and number that had the question, for example `"65/2/1 Q27"` or `"65/2/1 Q27(a)"`.
- `exam`: `"Main"` or `"Compartment"`. For sample papers, question bank and NCERT use `"Other"` and add `source`, as shown in the common rules. Leave `region` out.
- **1 mark:** needs `options` (exactly 4) and `correct`. Other questions must not have them.
- **Assertion and Reason:** two lines in `question`, and the four standard options exactly as in that paper.
- **Case-based:** the full passage, then every part with its marks, all in `question`.

### How the answers must look

Write as a student who gets full marks. It must be easy to understand and easy to copy into an exam.

- **1 mark:** one or two short sentences that say why the option is right.
- **Calculation:** formula or idea first, then one change in each line, then `=>` with the final answer. Add the unit if there is one.
- **Proof** ("show that", "prove that"): start from one side and give the reason for each step. End with the statement that was to be shown.
- **Indefinite integral:** never forget $+\,C$. **Definite integral:** show the limits in every step. Say which property is used.
- **Matrices:** say why the inverse exists ($|A| \neq 0$) before you use it.
- **Area and linear programming:** name the lines or curves, the points where they meet and the limits. For linear programming, list the corner points with their values, one point on each line. The page cannot show tables. Add "Draw the graph of …" and say what must be marked.
- **Differential equations:** name the type first, then give the integrating factor or the substitution.
- **Probability:** name the events first, then give the formula, then the numbers.
- **Word problem or case study:** say what each letter means.
- Say it when a value is not allowed, for example $x \neq 0$ or an angle outside of the principal branch.
- Answer **both** sides of an `OR`.
- Simple English and short sentences. Match the length to the marks.
- Check the result: differentiate an integral, multiply $A\,A^{-1}$, or put the solution back into the equation.
- If your result is not the same as the marking scheme, look at the page again and calculate again. If the scheme is really wrong, use the correct value and write this in the report.

### `index.ts`

```ts
import type { BoardQuestion } from "@/features/practice-arena/board-types";
import { cofactorsQuestions } from "./cofactors";

/** Key: topic slug from src/class 12/mathematics/chapters.ts. Missing topics show "Coming soon". */
export const boardQuestions: Record<string, BoardQuestion[]> = {
  "cofactors-and-inverse": cofactorsQuestions,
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

File: `src/features/subjects/components/chapter-workspace-view.tsx`

**First lesson only.** Add this above `const FlashCardsView = dynamic(`:

```tsx
/** Maths lessons with board questions. Add one entry for each finished lesson. */
const MATHS_PRACTICE: Record<
  string,
  React.ComponentType<{ chapterName: string; topics: TopicListItem[] }>
> = {
  "determinants": dynamic(
    () =>
      import("@/class 12/mathematics/determinants/practice-arena/practice-view").then(
        (m) => m.PracticeView
      ),
    { loading: () => <BrandSpinner label="Loading Practice Arena..." /> }
  ),
};
```

Add this inside `ChapterWorkspaceView`, just before its `return (`:

```tsx
  const MathsPractice =
    subjectSlug === "mathematics" ? MATHS_PRACTICE[chapterSlug] : undefined;
```

In the `practice-arena` part, add the two `MathsPractice` lines directly before the last `) : (`, which opens the old `<PracticeArenaView`. A Physics branch may be there already. Keep it.

```tsx
          ) : MathsPractice ? (
            <MathsPractice chapterName={chapterName} topics={topics ?? []} />
          ) : (
            <PracticeArenaView
```

**Every later lesson** needs only one more entry in `MATHS_PRACTICE`, with its own folder name.

## Step 7. Test

**First lesson only.** Create `tests/unit/maths-practice.test.ts`:

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { mathematicsChapters } from "../../src/class 12/mathematics/chapters.js";
import { boardQuestions as determinants } from "../../src/class 12/mathematics/determinants/practice-arena/index.js";
import type { BoardQuestion } from "../../src/features/practice-arena/board-types.js";

/** Key: chapter slug. Add one line for each finished lesson. */
const LESSONS: Record<string, Record<string, BoardQuestion[]>> = {
  "determinants": determinants,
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
    const chapter = mathematicsChapters.find(({ slug }) => slug === chapterSlug);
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
          assert.match(place, /^65\/(\d|S|C)\/\d Q\d+/, item.id);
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
node --import tsx --test tests/unit/maths-practice.test.ts
npx tsc --noEmit
npx eslint "src/class 12/mathematics/<chapter-slug>/practice-arena" tests/unit/maths-practice.test.ts
npm run build
```

Then compare **each question with the page image of its paper once more**: wording, numbers, units, options, right option, set code and question number. The tests cannot find these mistakes.

Last, run `npm run dev`, log in and open `/mathematics/<chapter-slug>/practice-arena`. Check one question of every section and its answer, on a desktop and on a phone width of 390 px. Long formulas must not run out of the card. If you cannot log in, say so in the report.

`npm test` may show older Physics failures, "has two practice questions with one correct option per topic", on Windows. They come from line endings and not from this work.

## Step 8. Push the lesson

One lesson is one commit. Add only your own files:

```bash
git add "src/class 12/mathematics/<chapter-slug>/practice-arena" src/features/subjects/components/chapter-workspace-view.tsx tests/unit/maths-practice.test.ts
git status
git commit -m "Maths practice arena: <Lesson name>"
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
