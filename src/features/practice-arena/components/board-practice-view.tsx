"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ListChecks, X } from "lucide-react";
import { TopicListItem } from "@/features/subjects/types";
import { MathFormula, MathText } from "@/components/ui/math-formula";
import { ChapterQuizView } from "@/features/quiz/components/chapter-quiz-view";
import type { QuizQuestion } from "@/features/quiz/quiz-round";
import {
  BOARD_SECTIONS,
  type BoardQuestion,
  type BoardSection,
  type OptionLabel,
} from "../board-types";

const OPTION_LABELS: OptionLabel[] = ["A", "B", "C", "D"];

interface BoardPracticeViewProps {
  chapterName: string;
  topics: TopicListItem[];
  questionsByTopic: Record<string, BoardQuestion[]>;
  /** MCQs for the chapter quiz. Leave out when the chapter has no quiz. */
  quizPool?: QuizQuestion[];
}

function countLabel(count: number) {
  return `${count} ${count === 1 ? "question" : "questions"}`;
}

function marksLabel(marks: number) {
  return `${marks} ${marks === 1 ? "mark" : "marks"}`;
}

function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black"
    >
      <ArrowLeft className="w-4 h-4" />
      {children}
    </Link>
  );
}

function OrDivider() {
  return <p className="py-1 text-center text-sm font-bold opacity-75">OR</p>;
}

function QuestionText({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2.5 break-words text-lg font-[550] leading-relaxed [word-spacing:0.09em] sm:text-[1.25rem]">
      {lines.map((line, index) =>
        line === "OR" ? (
          <OrDivider key={index} />
        ) : (
          <p key={index}>
            <MathText text={line} />
          </p>
        )
      )}
    </div>
  );
}

/** Splits LaTeX before each `=` that is not inside braces: "a = b = c" -> ["a", "= b", "= c"]. */
function splitAtEquals(latex: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < latex.length; index++) {
    const char = latex[index];
    if (char === "{") depth++;
    else if (char === "}") depth--;
    else if (char === "=" && depth === 0 && index > start) {
      parts.push(latex.slice(start, index).trim());
      start = index;
    }
  }
  parts.push(latex.slice(start).trim());
  return parts.filter(Boolean);
}

/** A centred equation. On narrow screens it continues on a new line that starts with "=". */
function Equation({ expression }: { expression: string }) {
  const statements = expression
    .replace(/\\;\\Rightarrow\\;/g, "\\qquad\\Rightarrow\\ ")
    .split("\\qquad")
    .map((statement) => statement.trim());

  return (
    <div className="flex flex-wrap items-baseline justify-center gap-x-5 gap-y-3 py-2">
      {statements.map((statement, index) => (
        <div
          key={index}
          className="flex max-w-full flex-wrap items-baseline justify-center gap-x-1.5 gap-y-3"
        >
          {splitAtEquals(statement).map((part, partIndex) => (
            <MathFormula
              key={partIndex}
              display={false}
              expression={`\\displaystyle ${part.replace(/^=/, "{}=")}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function AnswerText({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2.5 text-base leading-relaxed">
      {lines.map((line, index) => {
        if (line === "OR") return <OrDivider key={index} />;
        if (line.startsWith("**")) {
          return (
            <h3 key={index} className="pt-3 first:pt-0 text-base font-bold text-black">
              {line.slice(2, -2)}
            </h3>
          );
        }
        if (line.startsWith("$$")) {
          return <Equation key={index} expression={line.slice(2)} />;
        }
        if (line.startsWith("=> ")) {
          return (
            <p
              key={index}
              className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 font-semibold text-emerald-950"
            >
              {line.slice(3).replace("K_f", "Kf")}
            </p>
          );
        }
        return (
          <p key={index}>
            <MathText text={line} />
          </p>
        );
      })}
    </div>
  );
}

function AnswerDialog({
  question,
  number,
  onClose,
}: {
  question: BoardQuestion;
  number: number;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // The native dialog handles focus, Escape and the inert background.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="board-answer-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[85dvh] overflow-hidden rounded-2xl bg-white p-0 shadow-xl backdrop:bg-black/50"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4">
          <h2 id="board-answer-title" className="text-lg font-bold text-black">
            Answer to question {number}
            <span className="ml-2 text-sm font-medium text-neutral-600">
              {marksLabel(question.marks)}
            </span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close answer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-neutral-600 hover:bg-neutral-100 hover:text-black cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>
        <div className="overflow-y-auto px-5 py-5 text-black">
          <AnswerText lines={question.answer} />
        </div>
      </div>
    </dialog>
  );
}

/** A lit bulb: bright yellow glass with a glow, rays and a dark outline. */
function GlowingBulb() {
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden="true"
      className="h-7 w-7 shrink-0 drop-shadow-[0_0_5px_#FFD500]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="14" cy="13" r="11" fill="#FFDD0C" opacity="0.45" />
      <path
        d="M14 1.2v2.4M5.6 4.6l1.7 1.7M22.4 4.6l-1.7 1.7M2.2 13h2.4M23.4 13h2.4"
        stroke="#E0A800"
        strokeWidth="2"
      />
      <path
        d="M14 6.2a6.8 6.8 0 0 0-4.2 12.1c.8.7 1.2 1.4 1.3 2.2h5.8c.1-.8.5-1.5 1.3-2.2A6.8 6.8 0 0 0 14 6.2Z"
        fill="#FFDD0C"
        stroke="#1F1A00"
        strokeWidth="1.7"
      />
      <path d="M10.4 12.6A3.8 3.8 0 0 1 13.2 9.2" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M12.2 14l1.8 1.6 1.8-1.6M14 15.6v4.6" stroke="#1F1A00" strokeWidth="1.3" />
      <path d="M11.6 23h4.8M12.8 25.6h2.4" stroke="#1F1A00" strokeWidth="1.9" />
    </svg>
  );
}

function QuestionCard({ question, number }: { question: BoardQuestion; number: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const isMcq = Boolean(question.options);
  const showInline = isMcq && isOpen;

  return (
    <li className="rounded-2xl border border-[#D4D4D8] bg-[#F2F2F3] p-4 text-black sm:p-6">
      <div className="flex gap-2.5 sm:gap-3">
        <span className="shrink-0 text-lg font-bold leading-relaxed tabular-nums sm:text-[1.25rem]">
          {number}.
        </span>
        <div className="min-w-0 flex-1">
          <QuestionText lines={question.question} />
        </div>
      </div>

      {question.options && (
        <ol className="mt-4 grid gap-2.5">
          {question.options.map((option, index) => {
            const label = OPTION_LABELS[index];
            const isCorrect = showInline && question.correct === label;
            return (
              <li
                key={label}
                className={`flex flex-wrap items-center gap-x-3 rounded-xl border px-3.5 py-2.5 text-base sm:px-4 ${
                  isCorrect
                    ? "border-emerald-600 bg-emerald-50 font-semibold text-emerald-950"
                    : "border-[#D4D4D8] bg-white text-black"
                }`}
              >
                <span className="shrink-0 font-semibold">({label})</span>
                <span className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-1">
                  <MathText text={option} />
                </span>
                {isCorrect && (
                  <span className="flex shrink-0 items-center gap-1 text-sm text-emerald-800">
                    <Check className="w-4 h-4" />
                    Correct
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isMcq ? isOpen : undefined}
          aria-haspopup={isMcq ? undefined : "dialog"}
          className="relative inline-flex h-10 items-center gap-1.5 rounded-full border border-[#EBCB1E] bg-[#FFF2A6] pl-2 pr-3.5 text-sm font-bold text-black transition-colors after:absolute after:-inset-1.5 after:content-[''] hover:bg-[#FFEA70] cursor-pointer"
        >
          <GlowingBulb />
          {showInline ? "Hide answer" : "Answer"}
        </button>
        <span className="min-w-0 text-right text-sm font-bold tabular-nums">
          {question.source ?? `CBSE ${question.year}`}
        </span>
      </div>

      {showInline && (
        <div className="mt-4 rounded-xl bg-white p-4">
          <AnswerText lines={question.answer} />
        </div>
      )}
      {!isMcq && isOpen && (
        <AnswerDialog question={question} number={number} onClose={() => setIsOpen(false)} />
      )}
    </li>
  );
}

interface ListRow {
  key: string;
  marker: string;
  title: string;
  detail?: string;
  /** Rows without a link are shown as unavailable, with `status` in place of "Open". */
  href?: string;
  status?: string;
}

/** Same list design as the subjects on the student dashboard. */
function LinkList({ rows }: { rows: ListRow[] }) {
  return (
    <ol className="divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white">
      {rows.map((row) => {
        const label = (
          <span className="flex min-w-0 items-center gap-3 sm:gap-4">
            <span
              className={`w-6 shrink-0 text-xs font-medium tabular-nums ${
                row.href ? "text-neutral-500" : "text-neutral-400"
              }`}
            >
              {row.marker}
            </span>
            <span className="min-w-0">
              <span
                className={`block text-[15px] font-semibold leading-snug transition-colors ${
                  row.href ? "text-neutral-900 group-hover:text-[#C0222E]" : "text-neutral-500"
                }`}
              >
                {row.title}
              </span>
              {row.detail && (
                <span className="mt-0.5 block text-xs text-neutral-500">{row.detail}</span>
              )}
            </span>
          </span>
        );
        const rowClass = "flex min-h-14 items-center justify-between gap-4 px-4 py-3.5 sm:px-5 sm:py-4";

        return (
          <li key={row.key}>
            {row.href ? (
              <Link
                href={row.href}
                className={`group ${rowClass} hover:bg-neutral-50 transition-colors`}
              >
                {label}
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-neutral-500 group-hover:text-[#C0222E] transition-colors">
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ) : (
              <div className={rowClass}>
                {label}
                <span className="shrink-0 text-xs font-medium text-neutral-500">{row.status}</span>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function topicRows(
  topics: TopicListItem[],
  questionsByTopic: Record<string, BoardQuestion[]>,
  pathname: string
): ListRow[] {
  return topics.map((topic, index) => {
    const count = questionsByTopic[topic.slug]?.length ?? 0;
    return {
      key: topic.slug,
      marker: String(index + 1).padStart(2, "0"),
      title: topic.name,
      detail: count ? countLabel(count) : undefined,
      href: count ? `${pathname}?topic=${topic.slug}` : undefined,
      status: "Coming soon",
    };
  });
}

function sectionRows(questions: BoardQuestion[], topicHref: string): ListRow[] {
  return BOARD_SECTIONS.map((section) => {
    const count = questions.filter((item) => item.marks === section.marks).length;
    return {
      key: section.slug,
      marker: section.letter,
      title: section.title,
      detail: `${marksLabel(section.marks)} each${count ? `, ${countLabel(count)}` : ""}`,
      href: count ? `${topicHref}&section=${section.slug}` : undefined,
      status: "None asked",
    };
  });
}

function QuestionList({
  section,
  questions,
}: {
  section: BoardSection;
  questions: BoardQuestion[];
}) {
  const items = questions.filter((item) => item.marks === section.marks);
  return (
    <ol className="grid gap-4">
      {items.map((question, index) => (
        <QuestionCard key={question.id} question={question} number={index + 1} />
      ))}
    </ol>
  );
}

/** Entry to the chapter quiz, above the topic list. */
function QuizBanner({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="group mb-5 flex items-center justify-between gap-4 rounded-xl bg-black px-4 py-4 text-white transition-colors hover:bg-neutral-800 sm:px-5 sm:py-5"
    >
      <span className="flex min-w-0 items-center gap-3 sm:gap-4">
        <ListChecks aria-hidden="true" className="h-6 w-6 shrink-0 text-[#FFD25E]" />
        <span className="text-base font-bold leading-snug sm:text-lg">
          Check your understanding
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-black">
        Take quiz
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/** Topic -> board exam section -> previous-year questions. The URL holds the position. */
export function BoardPracticeView({
  chapterName,
  topics,
  questionsByTopic,
  quizPool,
}: BoardPracticeViewProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const scrollRef = useRef<HTMLElement>(null);

  const topic = topics.find(
    (item) => item.slug === searchParams.get("topic") && questionsByTopic[item.slug]
  );
  const questions = topic ? questionsByTopic[topic.slug] : [];
  const section = topic
    ? BOARD_SECTIONS.find((item) => item.slug === searchParams.get("section"))
    : undefined;
  const topicHref = topic ? `${pathname}?topic=${topic.slug}` : pathname;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [topic?.slug, section?.slug]);

  if (quizPool && searchParams.get("view") === "quiz") {
    return (
      <ChapterQuizView
        pool={quizPool}
        backLink={<BackLink href={pathname}>Practice Arena</BackLink>}
      />
    );
  }

  if (topic && section) {
    return (
      <main ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto bg-white px-4 py-5 sm:px-8 sm:py-8">
        <div className="mx-auto w-full max-w-4xl">
          <BackLink href={topicHref}>All sections</BackLink>
          <header className="mb-5 mt-3 sm:mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              {section.title}
            </h1>
          </header>
          <QuestionList section={section} questions={questions} />
        </div>
      </main>
    );
  }

  const rows = topic
    ? sectionRows(questions, topicHref)
    : topicRows(topics, questionsByTopic, pathname);

  return (
    <main ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto bg-white px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto w-full max-w-7xl lg:grid lg:min-h-full lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:gap-12">
        <div className="min-w-0">
          {topic && <BackLink href={pathname}>All topics</BackLink>}
          <header className={`mb-5 sm:mb-6 ${topic ? "mt-3" : ""}`}>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              {topic ? topic.name : `${chapterName} Practice Arena`}
            </h1>
          </header>
          {quizPool && !topic && <QuizBanner href={`${pathname}?view=quiz`} />}
          <LinkList rows={rows} />
        </div>
        <div className="mt-8 flex items-center justify-center lg:mt-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/mascots/08-practice-arena.png"
            alt=""
            className="h-52 w-52 select-none object-contain lg:h-[360px] lg:w-[360px]"
          />
        </div>
      </div>
    </main>
  );
}

export default BoardPracticeView;
