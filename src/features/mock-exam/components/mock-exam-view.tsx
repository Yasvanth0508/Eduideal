"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark, Check, Clock, X } from "lucide-react";
import { MathText } from "@/components/ui/math-formula";
import type { OptionLabel } from "@/features/practice-arena/board-types";
import { AnswerText, QuestionText } from "@/features/practice-arena/components/board-text";
import { PaperConfetti } from "@/features/quiz/components/paper-confetti";
import {
  fullMarks,
  isAnswered,
  marksOf,
  newAttempt,
  pickExam,
  questionCount,
  scoreOf,
  type Attempt,
  type ExamPattern,
  type ExamQuestion,
  type ExamSection,
} from "../exam";
import { useAttempt } from "./use-attempt";

const LABELS: OptionLabel[] = ["A", "B", "C", "D"];
const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer";
const red = `${button} bg-[#C0222E] text-white hover:bg-[#A31C27]`;
const white = `${button} border border-neutral-300 bg-white text-black hover:border-black disabled:cursor-default disabled:opacity-40 disabled:hover:border-neutral-300`;
const card = "rounded-2xl border border-[#D4D4D8] bg-[#F2F2F3] p-4 text-black sm:p-6";

const marksText = (marks: number) => `${marks} ${marks === 1 ? "mark" : "marks"}`;

/** Question numbers of every section, counted through the whole paper. */
function sectionsWithNumbers(pattern: ExamPattern) {
  let from = 0;
  return pattern.sections.map((section) => {
    const first = from;
    from += section.count;
    return { section, first, last: from - 1 };
  });
}

function StartScreen({
  chapterName,
  pattern,
  saved,
  onStart,
  onOpen,
}: {
  chapterName: string;
  pattern: ExamPattern;
  saved: Attempt | null;
  onStart: () => void;
  onOpen: () => void;
}) {
  const parts = sectionsWithNumbers(pattern);
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-2xl border border-[#D4D4D8] bg-white">
        <header className="border-b border-[#D4D4D8] px-5 py-6 text-center sm:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Mock Board Exam
          </h1>
          <p className="mt-1 text-lg font-semibold text-neutral-900">{chapterName}</p>
          <div className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-1 text-base font-semibold text-neutral-900">
            <span>Time allowed: {pattern.minutes / 60} hours</span>
            <span>Maximum marks: {fullMarks(pattern)}</span>
          </div>
        </header>
        <div className="px-5 py-6 sm:px-8">
          <h2 className="text-lg font-bold text-neutral-900">General Instructions</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-neutral-900">
            <li>This paper has {questionCount(pattern)} questions. All are compulsory.</li>
            <li>Where you see OR, answer only one of the two.</li>
            <li>Write the long answers on paper, or type them.</li>
            <li>The clock does not stop. Your answers are saved on this device.</li>
            <li>Use of a calculator is not allowed.</li>
          </ol>
          <table className="mt-6 w-full text-left text-[15px] text-neutral-900 sm:text-base">
            <thead>
              <tr className="border-b border-[#D4D4D8]">
                <th className="py-2 pr-3 font-bold">Section</th>
                <th className="py-2 pr-3 font-bold">Questions</th>
                <th className="py-2 text-right font-bold">Marks</th>
              </tr>
            </thead>
            <tbody>
              {parts.map(({ section, first, last }) => (
                <tr key={section.letter} className="border-b border-neutral-200 last:border-0">
                  <td className="py-2.5 pr-3">
                    <b>{section.letter}</b>
                    <span className="ml-2">{section.title}</span>
                  </td>
                  <td className="whitespace-nowrap py-2.5 pr-3 tabular-nums">
                    {first + 1} to {last + 1}
                  </td>
                  <td className="whitespace-nowrap py-2.5 text-right tabular-nums">
                    {section.count} × {section.marks} = {section.count * section.marks}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        {saved && (
          <button type="button" onClick={onOpen} className={red}>
            {saved.submittedAt ? "See your last result" : "Continue your exam"}
          </button>
        )}
        <button type="button" onClick={onStart} className={saved ? white : red}>
          {saved ? "Start a new exam" : "Start exam"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function Countdown({ end, onEnd }: { end: number; onEnd: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  const finish = useRef(onEnd);
  useEffect(() => {
    finish.current = onEnd;
  });
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= end) {
        window.clearInterval(timer);
        finish.current();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [end]);
  const left = Math.max(0, Math.round((end - now) / 1000));
  const two = (value: number) => String(value).padStart(2, "0");
  return (
    <span
      role="timer"
      className={`inline-flex items-center gap-2 text-lg font-bold tabular-nums ${left < 600 ? "text-[#FFD25E]" : "text-white"}`}
    >
      <Clock className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">Time left</span>
      {Math.floor(left / 3600)}:{two(Math.floor(left / 60) % 60)}:{two(left % 60)}
    </span>
  );
}

function Palette({
  pattern,
  questions,
  attempt,
  position,
  goTo,
}: {
  pattern: ExamPattern;
  questions: ExamQuestion[];
  attempt: Attempt;
  position: number;
  goTo: (index: number) => void;
}) {
  return (
    <div className="space-y-4">
      {sectionsWithNumbers(pattern).map(({ section, first, last }) => (
        <div key={section.letter}>
          <h3 className="mb-2 text-sm font-bold text-neutral-900">Section {section.letter}</h3>
          <ol className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2">
            {questions.slice(first, last + 1).map((question, i) => {
              const index = first + i;
              const answered = isAnswered(attempt, question);
              const later = attempt.later[question.id];
              return (
                <li key={question.id}>
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-current={index === position ? "step" : undefined}
                    aria-label={`Question ${index + 1}, ${answered ? "answered" : "not answered"}${later ? ", look again" : ""}`}
                    className={`relative h-11 w-full cursor-pointer rounded-lg border text-sm font-semibold tabular-nums transition-colors ${
                      index === position
                        ? "border-[#C0222E] bg-[#C0222E] text-white"
                        : answered
                          ? "border-[#2B2D33] bg-[#2B2D33] text-white"
                          : "border-neutral-300 bg-white text-neutral-700 hover:border-black"
                    }`}
                  >
                    {index + 1}
                    {later && (
                      <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#FFC107]" />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

function OptionList({
  question,
  chosen,
  onChoose,
}: {
  question: ExamQuestion;
  chosen?: OptionLabel;
  onChoose: (label: OptionLabel) => void;
}) {
  return (
    <div className="mt-5 grid gap-2.5">
      {question.options?.map((option, index) => {
        const label = LABELS[index];
        const isSelected = chosen === label;
        return (
          <label
            key={label}
            className={`relative flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-base transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-black sm:px-4 ${
              isSelected
                ? "border-black bg-black font-semibold text-white"
                : "border-[#D4D4D8] bg-white text-black hover:border-black"
            }`}
          >
            <input
              type="radio"
              name={question.id}
              value={label}
              checked={isSelected}
              onChange={() => onChoose(label)}
              className="sr-only"
            />
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                isSelected ? "bg-[#C0222E] text-white" : "bg-neutral-100 text-black"
              }`}
            >
              {label}
            </span>
            <span className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-1">
              <MathText text={option} />
            </span>
          </label>
        );
      })}
    </div>
  );
}

function SubmitDialog({
  open,
  attempt,
  onClose,
  onSubmit,
}: {
  open: number;
  attempt: Attempt;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  const later = Object.values(attempt.later).filter(Boolean).length;
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="submit-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 text-black shadow-xl backdrop:bg-black/50"
    >
      <h2 id="submit-title" className="text-xl font-bold">
        Submit your exam?
      </h2>
      <p className="mt-3 text-base leading-7">
        {open === 0
          ? "All questions are answered."
          : `${open} ${open === 1 ? "question is" : "questions are"} not answered.`}
        {later > 0 && ` ${later} marked to look at again.`}
      </p>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" onClick={onClose} className={white}>
          Go back
        </button>
        <button type="button" onClick={onSubmit} className={red}>
          Submit exam
        </button>
      </div>
    </dialog>
  );
}

function ExamScreen({
  pattern,
  questions,
  attempt,
  save,
  onSubmit,
}: {
  pattern: ExamPattern;
  questions: ExamQuestion[];
  attempt: Attempt;
  save: (attempt: Attempt) => void;
  onSubmit: (at: number) => void;
}) {
  const [position, setPosition] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showsAll, setShowsAll] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const question = questions[position];
  const { id } = question;
  const { section } = sectionsWithNumbers(pattern).find(({ last }) => position <= last)!;
  const answered = questions.filter((item) => isAnswered(attempt, item)).length;
  const end = attempt.startedAt + pattern.minutes * 60_000;
  const goTo = (index: number) => {
    setPosition(index);
    setShowsAll(false);
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "center" });
  };
  const palette = (
    <Palette
      pattern={pattern}
      questions={questions}
      attempt={attempt}
      position={position}
      goTo={goTo}
    />
  );
  const later = Boolean(attempt.later[id]);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 rounded-2xl bg-black px-4 py-3 text-white sm:px-6">
        <Countdown end={end} onEnd={() => onSubmit(end)} />
        <span className="hidden text-sm font-semibold tabular-nums sm:inline">
          {answered} of {questions.length} answered
        </span>
        <button
          type="button"
          onClick={() => setIsSubmitting(true)}
          className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-white px-4 text-sm font-semibold text-black hover:bg-neutral-200"
        >
          Submit
        </button>
      </div>

      <div className="mt-5 lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8">
        <div className="min-w-0">
          <button
            type="button"
            aria-expanded={showsAll}
            onClick={() => setShowsAll(!showsAll)}
            className={`mb-4 w-full lg:hidden ${white}`}
          >
            {showsAll ? "Hide question numbers" : `All questions (${answered} of ${questions.length} answered)`}
          </button>
          {showsAll && <div className="mb-6 lg:hidden">{palette}</div>}

          <p className="text-base font-bold text-[#C0222E]">
            Section {section.letter}: {section.title}
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-xl font-bold tracking-tight text-neutral-900 outline-none sm:text-2xl"
            >
              Question {position + 1}
              <span className="ml-3 text-base font-semibold">{marksText(question.marks)}</span>
            </h1>
            <button
              type="button"
              aria-pressed={later}
              onClick={() => save({ ...attempt, later: { ...attempt.later, [id]: !later } })}
              className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-semibold text-black transition-colors ${
                later ? "border-[#E0A800] bg-[#FFF2A6]" : "border-neutral-300 bg-white hover:border-black"
              }`}
            >
              <Bookmark className={`h-4 w-4 ${later ? "fill-current" : ""}`} />
              Look again
            </button>
          </div>

          <fieldset key={id} className={`mt-4 min-w-0 ${card}`}>
            <legend className="sr-only">Question {position + 1}</legend>
            <QuestionText lines={question.question} />
            {question.options ? (
              <OptionList
                question={question}
                chosen={attempt.options[id]}
                onChoose={(label) =>
                  save({ ...attempt, options: { ...attempt.options, [id]: label } })
                }
              />
            ) : (
              <div className="mt-5">
                <label htmlFor={`answer-${id}`} className="text-base font-bold">
                  Your answer
                </label>
                <textarea
                  id={`answer-${id}`}
                  value={attempt.texts[id] ?? ""}
                  onChange={(event) =>
                    save({ ...attempt, texts: { ...attempt.texts, [id]: event.target.value } })
                  }
                  rows={question.marks > 3 ? 10 : 6}
                  className="mt-2 block w-full rounded-xl border border-[#D4D4D8] bg-white p-3.5 text-base leading-7 text-black outline-none focus:border-black"
                />
                <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-base font-semibold">
                  <input
                    type="checkbox"
                    checked={attempt.onPaper[id] ?? false}
                    onChange={(event) =>
                      save({
                        ...attempt,
                        onPaper: { ...attempt.onPaper, [id]: event.target.checked },
                      })
                    }
                    className="h-5 w-5 accent-black"
                  />
                  I wrote it on paper
                </label>
              </div>
            )}
          </fieldset>

          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goTo(position - 1)}
              disabled={position === 0}
              className={white}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>
            {position === questions.length - 1 ? (
              <button type="button" onClick={() => setIsSubmitting(true)} className={red}>
                Submit
              </button>
            ) : (
              <button type="button" onClick={() => goTo(position + 1)} className={red}>
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
        <aside className="hidden lg:block" aria-label="All questions">
          <div className="sticky top-24">{palette}</div>
        </aside>
      </div>
      {isSubmitting && (
        <SubmitDialog
          open={questions.length - answered}
          attempt={attempt}
          onClose={() => setIsSubmitting(false)}
          onSubmit={() => onSubmit(Date.now())}
        />
      )}
    </div>
  );
}

function CheckedQuestion({
  question,
  number,
  attempt,
  onMark,
}: {
  question: ExamQuestion;
  number: number;
  attempt: Attempt;
  onMark: (marks: number) => void;
}) {
  const { id, marks, options, correct } = question;
  const got = marksOf(attempt, question);
  const chosen = attempt.options[id];
  const answered = isAnswered(attempt, question);
  const typed = attempt.texts[id]?.trim();
  return (
    <li className={card}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-bold">Question {number}</h3>
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold tabular-nums ${
            got === undefined
              ? "bg-[#FFF2A6] text-black"
              : got > 0
                ? "bg-emerald-700 text-white"
                : "bg-[#C0222E] text-white"
          }`}
        >
          {got === undefined ? "Give marks" : answered ? `${got} / ${marks}` : "Not answered"}
        </span>
      </div>
      <QuestionText lines={question.question} />
      {options && (
        <ol className="mt-4 grid gap-2.5">
          {options.map((option, index) => {
            const label = LABELS[index];
            const isCorrect = label === correct;
            const isWrong = label === chosen && !isCorrect;
            return (
              <li
                key={label}
                className={`flex min-w-0 flex-wrap items-center gap-x-3 rounded-xl border px-3.5 py-2.5 text-base sm:px-4 ${
                  isCorrect
                    ? "border-emerald-600 bg-emerald-50 font-semibold text-emerald-950"
                    : isWrong
                      ? "border-[#C0222E] bg-white font-semibold text-[#A31C27]"
                      : "border-[#D4D4D8] bg-white text-black"
                }`}
              >
                <span className="shrink-0 font-semibold">({label})</span>
                <span className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-1">
                  <MathText text={option} />
                </span>
                {(isCorrect || isWrong) && (
                  <span className="flex shrink-0 items-center gap-1 text-sm">
                    {isCorrect ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    {label === chosen ? "Your answer" : "Correct answer"}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      )}
      {typed && (
        <div className="mt-4 rounded-xl border border-[#D4D4D8] bg-white p-4">
          <h4 className="text-base font-bold">Your answer</h4>
          <p className="mt-2 whitespace-pre-wrap break-words text-base leading-7">{typed}</p>
        </div>
      )}
      <div className="mt-4 rounded-xl bg-white p-4">
        {!options && <h4 className="mb-3 text-base font-bold">Model answer</h4>}
        <AnswerText lines={question.answer} />
      </div>
      {!options && answered && (
        <div role="group" aria-label={`Marks for question ${number}`} className="mt-4">
          <p className="text-base font-bold">Your marks</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {Array.from({ length: marks + 1 }, (_, value) => (
              <button
                key={value}
                type="button"
                aria-pressed={got === value}
                onClick={() => onMark(value)}
                className={`h-11 w-11 cursor-pointer rounded-lg border text-base font-bold tabular-nums transition-colors ${
                  got === value
                    ? "border-black bg-black text-white"
                    : "border-neutral-300 bg-white text-black hover:border-black"
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      )}
    </li>
  );
}

function ResultScreen({
  pattern,
  questions,
  attempt,
  save,
  onRestart,
}: {
  pattern: ExamPattern;
  questions: ExamQuestion[];
  attempt: Attempt;
  save: (attempt: Attempt) => void;
  onRestart: () => void;
}) {
  const { score, unchecked } = scoreOf(attempt, questions);
  const total = fullMarks(pattern);
  const parts = sectionsWithNumbers(pattern);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);
  const sectionScore = (first: number, last: number) =>
    scoreOf(attempt, questions.slice(first, last + 1));
  const cell = ({ section, first, last }: { section: ExamSection; first: number; last: number }) => {
    const part = sectionScore(first, last);
    return (
      <div key={section.letter} className="flex flex-col-reverse">
        <dt className="text-sm">Section {section.letter}</dt>
        <dd className="text-xl font-bold tabular-nums">
          {part.score}
          <span className="text-sm font-semibold"> / {section.count * section.marks}</span>
        </dd>
      </div>
    );
  };
  return (
    <div className="mx-auto w-full max-w-3xl">
      {unchecked === 0 && <PaperConfetti />}
      <section className="rounded-2xl bg-black px-5 py-8 text-center text-white sm:py-10">
        <h1 ref={headingRef} tabIndex={-1} className="text-lg font-semibold outline-none">
          {unchecked === 0 ? "Your score" : "Your score so far"}
        </h1>
        <p className="mt-1 text-6xl font-bold tabular-nums">
          {score}
          <span className="text-3xl font-semibold"> / {total}</span>
        </p>
        <dl className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-5">
          {parts.map(cell)}
        </dl>
        {unchecked > 0 && (
          <p role="status" className="mx-auto mt-6 max-w-md text-base font-semibold text-[#FFD25E]">
            Compare {unchecked} {unchecked === 1 ? "answer" : "answers"} with the model answer below
            and give yourself marks.
          </p>
        )}
        <button
          type="button"
          onClick={onRestart}
          className="mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
        >
          Take a new exam
        </button>
      </section>
      {parts.map(({ section, first, last }) => (
        <section key={section.letter}>
          <h2 className="mb-4 mt-8 text-xl font-bold tracking-tight text-neutral-900">
            Section {section.letter}: {section.title}
          </h2>
          <ol className="grid gap-4">
            {questions.slice(first, last + 1).map((question, i) => (
              <CheckedQuestion
                key={question.id}
                question={question}
                number={first + i + 1}
                attempt={attempt}
                onMark={(marks) =>
                  save({
                    ...attempt,
                    selfMarks: { ...attempt.selfMarks, [question.id]: marks },
                  })
                }
              />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

/** A complete board paper with questions of one chapter only. */
export function MockExamView({
  chapterName,
  storageKey,
  pattern,
  pool,
  backLink,
}: {
  chapterName: string;
  storageKey: string;
  pattern: ExamPattern;
  pool: ExamQuestion[];
  backLink?: React.ReactNode;
}) {
  const [stored, save] = useAttempt(storageKey);
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLElement>(null);
  const questions = useMemo(() => {
    const byId = new Map(pool.map((item) => [item.id, item]));
    return (stored?.ids ?? []).flatMap((id) => byId.get(id) ?? []);
  }, [stored?.ids, pool]);
  // A saved exam is lost when one of its questions was removed from the chapter.
  const attempt = stored && questions.length === questionCount(pattern) ? stored : null;
  const toTop = () => scrollRef.current?.scrollTo({ top: 0 });
  const start = () => {
    save(newAttempt(pickExam(pattern, pool, attempt?.ids), Date.now()));
    setIsOpen(true);
    toTop();
  };

  let screen = (
    <StartScreen
      chapterName={chapterName}
      pattern={pattern}
      saved={attempt}
      onStart={start}
      onOpen={() => setIsOpen(true)}
    />
  );
  if (isOpen && attempt?.submittedAt) {
    screen = (
      <ResultScreen
        pattern={pattern}
        questions={questions}
        attempt={attempt}
        save={save}
        onRestart={() => {
          setIsOpen(false);
          toTop();
        }}
      />
    );
  } else if (isOpen && attempt) {
    screen = (
      <ExamScreen
        key={attempt.startedAt}
        pattern={pattern}
        questions={questions}
        attempt={attempt}
        save={save}
        onSubmit={(submittedAt) => {
          save({ ...attempt, submittedAt });
          toTop();
        }}
      />
    );
  }
  return (
    <main
      ref={scrollRef}
      className="min-h-0 flex-1 overflow-y-auto bg-white px-4 py-5 sm:px-8 sm:py-8"
    >
      {backLink && <div className="mx-auto mb-4 w-full max-w-6xl">{backLink}</div>}
      {screen}
    </main>
  );
}
