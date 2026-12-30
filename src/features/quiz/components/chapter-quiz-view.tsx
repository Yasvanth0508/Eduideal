"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { MathText } from "@/components/ui/math-formula";
import type { OptionLabel } from "@/features/practice-arena/board-types";
import {
  pickRound,
  QUIZ_LENGTH,
  scoreRound,
  type QuizAnswers,
  type QuizQuestion,
} from "../quiz-round";
import { PaperConfetti } from "./paper-confetti";

const LABELS: OptionLabel[] = ["A", "B", "C", "D"];

const primaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#C0222E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A31C27] cursor-pointer";
const secondaryButton =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:border-black disabled:cursor-default disabled:opacity-40 disabled:hover:border-neutral-300 cursor-pointer";

function QuestionLines({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2.5 break-words text-lg font-[550] leading-relaxed [word-spacing:0.09em] sm:text-[1.25rem]">
      {lines.map((line, index) => (
        <p key={index}>
          <MathText text={line} />
        </p>
      ))}
    </div>
  );
}

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-[calc(100%-3rem)] flex-col items-center justify-center py-6 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/mascots/08-practice-arena.png"
        alt=""
        className="h-44 w-52 select-none object-cover object-top sm:h-[13.5rem] sm:w-64"
      />
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        Check your understanding
      </h1>
      <button type="button" onClick={onStart} className={`mt-6 ${primaryButton}`}>
        Start {QUIZ_LENGTH} questions
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function TestScreen({
  round,
  answers,
  onAnswer,
  onSubmit,
}: {
  round: QuizQuestion[];
  answers: QuizAnswers;
  onAnswer: (id: string, label: OptionLabel) => void;
  onSubmit: () => void;
}) {
  const [position, setPosition] = useState(0);
  const [isConfirming, setIsConfirming] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const question = round[position];
  const isLast = position === round.length - 1;
  const unanswered = round.filter((item) => !answers[item.id]).length;

  const goTo = (next: number) => {
    setPosition(next);
    setIsConfirming(false);
    headingRef.current?.focus();
    headingRef.current?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="scroll-mt-6 text-xl font-bold tracking-tight text-neutral-900 outline-none sm:text-2xl"
      >
        Question {position + 1} of {round.length}
      </h1>

      <ol className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10" aria-label="Questions">
        {round.map((item, index) => {
          const isCurrent = index === position;
          const isAnswered = Boolean(answers[item.id]);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`Question ${index + 1}, ${isAnswered ? "answered" : "not answered"}`}
                className={`h-10 w-full rounded-lg border text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                  isCurrent
                    ? "border-[#C0222E] bg-[#C0222E] text-white"
                    : isAnswered
                      ? "border-[#2B2D33] bg-[#2B2D33] text-white"
                      : "border-neutral-300 bg-white text-neutral-600 hover:border-black"
                }`}
              >
                {index + 1}
              </button>
            </li>
          );
        })}
      </ol>

      <fieldset
        key={question.id}
        className="mt-5 min-w-0 rounded-2xl border border-[#D4D4D8] bg-[#F2F2F3] p-4 text-black sm:p-6"
      >
        <legend className="sr-only">Question {position + 1}</legend>
        <QuestionLines lines={question.question} />
        <div className="mt-5 grid gap-2.5">
          {question.options.map((option, index) => {
            const label = LABELS[index];
            const isSelected = answers[question.id] === label;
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
                  onChange={() => {
                    onAnswer(question.id, label);
                    setIsConfirming(false);
                  }}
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
      </fieldset>

      {isConfirming && (
        <p role="alert" className="mt-4 text-base font-semibold text-black">
          {unanswered} {unanswered === 1 ? "question is" : "questions are"} not answered. Press
          Submit again to finish.
        </p>
      )}

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(position - 1)}
          disabled={position === 0}
          className={secondaryButton}
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </button>
        {isLast ? (
          <button
            type="button"
            onClick={() => {
              if (unanswered > 0 && !isConfirming) setIsConfirming(true);
              else onSubmit();
            }}
            className={primaryButton}
          >
            Submit
          </button>
        ) : (
          <button type="button" onClick={() => goTo(position + 1)} className={primaryButton}>
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function ResultItem({
  question,
  number,
  chosen,
}: {
  question: QuizQuestion;
  number: number;
  chosen?: OptionLabel;
}) {
  const isRight = chosen === question.correct;
  const status = isRight ? "Correct" : chosen ? "Wrong" : "Not answered";

  return (
    <li className="rounded-2xl border border-[#D4D4D8] bg-[#F2F2F3] p-4 text-black sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-bold">Question {number}</h3>
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold ${
            isRight ? "bg-emerald-700 text-white" : "bg-[#C0222E] text-white"
          }`}
        >
          {isRight ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
          {status}
        </span>
      </div>
      <QuestionLines lines={question.question} />
      <ol className="mt-4 grid gap-2.5">
        {question.options.map((option, index) => {
          const label = LABELS[index];
          const isCorrect = label === question.correct;
          const isWrongChoice = label === chosen && !isCorrect;
          return (
            <li
              key={label}
              className={`flex min-w-0 flex-wrap items-center gap-x-3 rounded-xl border px-3.5 py-2.5 text-base sm:px-4 ${
                isCorrect
                  ? "border-emerald-600 bg-emerald-50 font-semibold text-emerald-950"
                  : isWrongChoice
                    ? "border-[#C0222E] bg-white font-semibold text-[#A31C27]"
                    : "border-[#D4D4D8] bg-white text-black"
              }`}
            >
              <span className="shrink-0 font-semibold">({label})</span>
              <span className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-1">
                <MathText text={option} />
              </span>
              {isCorrect && (
                <span className="flex shrink-0 items-center gap-1 text-sm">
                  <Check className="h-4 w-4" />
                  {isRight ? "Your answer" : "Correct answer"}
                </span>
              )}
              {isWrongChoice && (
                <span className="flex shrink-0 items-center gap-1 text-sm">
                  <X className="h-4 w-4" />
                  Your answer
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 break-words rounded-xl bg-white p-4 text-base leading-relaxed text-black">
        <MathText text={question.reason} />
      </p>
    </li>
  );
}

function ResultScreen({
  round,
  answers,
  onRestart,
}: {
  round: QuizQuestion[];
  answers: QuizAnswers;
  onRestart: () => void;
}) {
  const { correct, wrong, unanswered } = scoreRound(round, answers);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="mx-auto w-full max-w-3xl">
      <PaperConfetti />
      <section className="rounded-2xl bg-black px-5 py-8 text-center text-white sm:py-10">
        <h1 ref={headingRef} tabIndex={-1} className="text-lg font-semibold outline-none">
          Your score
        </h1>
        <p className="mt-1 text-6xl font-bold tabular-nums">
          {correct}
          <span className="text-3xl font-semibold"> / {round.length}</span>
        </p>
        <dl className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
          {[
            ["Correct", correct],
            ["Wrong", wrong],
            ["Not answered", unanswered],
          ].map(([name, value]) => (
            <div key={name} className="flex flex-col-reverse">
              <dt className="text-sm">{name}</dt>
              <dd className="text-2xl font-bold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={onRestart}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 cursor-pointer"
        >
          Take a new quiz
        </button>
      </section>

      <h2 className="mb-4 mt-8 text-xl font-bold tracking-tight text-neutral-900">
        Check your answers
      </h2>
      <ol className="grid gap-4">
        {round.map((question, index) => (
          <ResultItem
            key={question.id}
            question={question}
            number={index + 1}
            chosen={answers[question.id]}
          />
        ))}
      </ol>
    </div>
  );
}

/** A 10-question test drawn at random from the whole chapter. Nothing is saved. */
export function ChapterQuizView({
  pool,
  backLink,
}: {
  pool: QuizQuestion[];
  backLink?: React.ReactNode;
}) {
  const [round, setRound] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [isFinished, setIsFinished] = useState(false);
  const scrollRef = useRef<HTMLElement>(null);

  const start = () => {
    setRound(
      pickRound(
        pool,
        round.map((item) => item.id)
      )
    );
    setAnswers({});
    setIsFinished(false);
    scrollRef.current?.scrollTo({ top: 0 });
  };

  let screen = <StartScreen onStart={start} />;
  if (round.length > 0 && isFinished) {
    screen = <ResultScreen round={round} answers={answers} onRestart={start} />;
  } else if (round.length > 0) {
    screen = (
      <TestScreen
        round={round}
        answers={answers}
        onAnswer={(id, label) => setAnswers((current) => ({ ...current, [id]: label }))}
        onSubmit={() => {
          setIsFinished(true);
          scrollRef.current?.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <main
      ref={scrollRef}
      className="min-h-0 flex-1 overflow-y-auto bg-white px-4 py-5 sm:px-8 sm:py-8"
    >
      {backLink && <div className="mx-auto mb-4 w-full max-w-3xl">{backLink}</div>}
      {screen}
    </main>
  );
}
