"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  ChevronRight,
  BookOpen,
  Boxes,
  Calculator,
  FileText,
  Target,
  BarChart3,
  Zap,
  Calendar,
  ArrowRight,
  Trash2,
  Clock,
  Sparkles,
  Info,
} from "lucide-react";
import { StudentHeader, StudentHeaderUser } from "@/components/layout/student-header";
import { Footer } from "@/components/layout/footer";
import {
  SectionTitle,
  CaptionText,
} from "@/components/ui/typography";
import { BrandSpinner } from "@/components/ui/loading-skeleton";
import { modulesFor } from "./chapter-workspace-grid";
import { physicsStudyPlans } from "@/class 12/physics/study-plans";
import { TopicListItem } from "@/features/subjects/types";
import { ChapterProgressStats, TopicMasteryStat } from "@/features/practice-arena";

const organicStudyPlans: Record<string, { phase: string; time: string; desc: string; status: string }[]> = {
  "haloalkanes-haloarenes": [
    {
      phase: "Recognise C–X bonds",
      time: "Days 1–2",
      desc: "Read topics 1–3. Classify six halides, name them and compare their bond lengths. Sketch the products of adding HBr to propene with and without peroxide.",
      status: "Learning Hub"
    },
    {
      phase: "Compare substitution rates",
      time: "Days 3–4",
      desc: "Review topics 4–6. Double the nucleophile concentration in the SN2 calculator. Explain why it does not appear in the SN1 rate law.",
      status: "Formula Studio"
    },
    {
      phase: "Choose a reaction pathway",
      time: "Days 5–6",
      desc: "Use topics 7–10 to contrast substitution with elimination and Wurtz with Fittig coupling. Record why CFCs and DDT harm the environment.",
      status: "Notes"
    },
    {
      phase: "Review and test",
      time: "Day 7",
      desc: "Recall the reaction conditions from Flash Cards, try the chapter questions and use Progress to identify topics to revisit.",
      status: "Practice Arena"
    }
  ],
  "alcohols-phenols-ethers": [
    {
      phase: "Identify the oxygen group",
      time: "Days 1–2",
      desc: "Use topics 1–3 to classify and name alcohols, phenols and ethers. Draw two routes from propene to different alcohols.",
      status: "Learning Hub"
    },
    {
      phase: "Compare acidity",
      time: "Days 3–4",
      desc: "Study topics 4–6. Convert the acid constants of phenol and ethanol to pKₐ values and explain the difference using their conjugate bases.",
      status: "Formula Studio"
    },
    {
      phase: "Predict products and tests",
      time: "Days 5–6",
      desc: "Read topics 7–10. Compare Lucas and iodoform observations, distinguish Kolbe and Reimer–Tiemann products, then choose reactants for Williamson synthesis.",
      status: "Notes"
    },
    {
      phase: "Review and test",
      time: "Day 7",
      desc: "Recall the reaction conditions from Flash Cards, try the chapter questions and use Progress to identify topics to revisit.",
      status: "Practice Arena"
    }
  ]
};

const LearningHubView = dynamic(
  () => import("./learning-hub-view").then((m) => m.LearningHubView),
  { loading: () => <BrandSpinner label="Loading Learning Hub..." /> }
);
const NotesNotebookView = dynamic(
  () =>
    import("@/features/notes/components/notes-notebook-view").then(
      (m) => m.NotesNotebookView
    ),
  { loading: () => <BrandSpinner label="Loading Notes..." /> }
);
const PracticeArenaView = dynamic(
  () =>
    import("@/features/practice-arena/components/practice-arena-view").then(
      (m) => m.PracticeArenaView
    ),
  { loading: () => <BrandSpinner label="Loading Practice Arena..." /> }
);
const FlashCardsView = dynamic(
  () =>
    import("@/features/flash-cards/components/flash-cards-view").then(
      (m) => m.FlashCardsView
    ),
  { loading: () => <BrandSpinner label="Loading Flash Cards..." /> }
);
const FormulaStudioView = dynamic(
  () => import("@/features/formula-studio").then((m) => m.FormulaStudioView),
  { loading: () => <BrandSpinner label="Loading Formula Studio..." /> }
);
const ThreeDModelsView = dynamic(
  () => import("@/features/3d-models").then((m) => m.ThreeDModelsView),
  { loading: () => <BrandSpinner label="Loading 3D Models..." /> }
);

const ExercisesView = dynamic(
  () => import("@/class 12/mathematics/shared/exercises-view").then((m) => m.ExercisesView),
  { loading: () => <BrandSpinner label="Loading Exercises..." /> }
);
const FormulaSheetView = dynamic(
  () => import("@/class 12/mathematics/shared/formula-sheet-view").then((m) => m.FormulaSheetView),
  { loading: () => <BrandSpinner label="Loading Formula Sheet..." /> }
);

const PatternsView = dynamic(
  () => import("@/class 12/mathematics/shared/patterns-view").then((m) => m.PatternsView),
  { loading: () => <BrandSpinner label="Loading Core Patterns..." /> }
);

export type ChapterProgress = ChapterProgressStats;

export interface ChapterWorkspaceViewProps {
  subjectSlug: string;
  chapterSlug: string;
  moduleSlug: string;
  chapterName: string;
  subjectName: string;
  chapterOrder?: number;
  chapterDescription?: string | null;
  topics?: TopicListItem[];
  user?: StudentHeaderUser | null;
  progress?: ChapterProgressStats;
}

const EMPTY_PROGRESS: ChapterProgressStats = {
  totalQuestions: 0,
  answeredQuestions: 0,
  correctQuestions: 0,
  progressPercent: 0,
  topics: [],
};

/* ---------- Speedometer gauge ---------- */

const GAUGE_CX = 120;
const GAUGE_CY = 120;
const GAUGE_R = 100;
const GAUGE_TICKS = [0, 25, 50, 75, 100];

// Converts a 0-100 value to a point on a circle around the gauge centre
function gaugePoint(value: number, radius: number) {
  const angle = ((180 - value * 1.8) * Math.PI) / 180;
  return {
    x: GAUGE_CX + radius * Math.cos(angle),
    y: GAUGE_CY - radius * Math.sin(angle),
  };
}

function ProgressGauge({ percent }: { percent: number }) {
  const needleRotation = -90 + percent * 1.8;

  return (
    <div className="w-full max-w-[320px] mx-auto">
      <svg
        viewBox="0 0 240 150"
        className="w-full h-auto"
        role="img"
        aria-label={`Overall progress ${percent} percent`}
      >
        {/* Track */}
        <path
          d={`M ${GAUGE_CX - GAUGE_R} ${GAUGE_CY} A ${GAUGE_R} ${GAUGE_R} 0 0 1 ${GAUGE_CX + GAUGE_R} ${GAUGE_CY}`}
          fill="none"
          stroke="#EEEEEE"
          strokeWidth={14}
          strokeLinecap="round"
        />

        {/* Progress arc */}
        {percent > 0 && (
          <path
            d={`M ${GAUGE_CX - GAUGE_R} ${GAUGE_CY} A ${GAUGE_R} ${GAUGE_R} 0 0 1 ${GAUGE_CX + GAUGE_R} ${GAUGE_CY}`}
            fill="none"
            stroke="#C0222E"
            strokeWidth={14}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${percent} 100`}
            style={{ transition: "stroke-dasharray 700ms ease-out" }}
          />
        )}

        {/* Tick marks */}
        {GAUGE_TICKS.map((tick) => {
          const outer = gaugePoint(tick, GAUGE_R - 14);
          const inner = gaugePoint(tick, GAUGE_R - 22);
          return (
            <line
              key={tick}
              x1={outer.x}
              y1={outer.y}
              x2={inner.x}
              y2={inner.y}
              stroke="#BDBDBD"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          );
        })}

        {/* Needle */}
        <g
          style={{
            transform: `rotate(${needleRotation}deg)`,
            transformOrigin: `${GAUGE_CX}px ${GAUGE_CY}px`,
            transition: "transform 700ms ease-out",
          }}
        >
          <line
            x1={GAUGE_CX}
            y1={GAUGE_CY}
            x2={GAUGE_CX}
            y2={GAUGE_CY - 72}
            stroke="#111111"
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>

        {/* Hub */}
        <circle cx={GAUGE_CX} cy={GAUGE_CY} r={8} fill="#111111" />
        <circle cx={GAUGE_CX} cy={GAUGE_CY} r={3} fill="#FFFFFF" />

        {/* Scale labels */}
        <text
          x={GAUGE_CX - GAUGE_R}
          y={142}
          textAnchor="middle"
          fontSize={10}
          fill="#888888"
        >
          0
        </text>
        <text
          x={GAUGE_CX + GAUGE_R}
          y={142}
          textAnchor="middle"
          fontSize={10}
          fill="#888888"
        >
          100
        </text>
      </svg>
    </div>
  );
}

export function ChapterWorkspaceView({
  subjectSlug,
  chapterSlug,
  moduleSlug,
  chapterName,
  subjectName,
  chapterOrder,
  chapterDescription,
  topics = [],
  user = null,
  progress = EMPTY_PROGRESS,
}: ChapterWorkspaceViewProps) {
  const searchParams = useSearchParams();
  const initialModelSlug = searchParams.get("model");
  const initialFormulaSlug = searchParams.get("formula");
  const modules = modulesFor(subjectSlug, chapterSlug);
  const currentModule =
    modules.find((m) => m.slug === moduleSlug) || modules[0];

  // Progress calculations based on questions answered correctly
  const totalQuestions = Math.max(0, progress.totalQuestions);
  const correctQuestions = Math.min(
    Math.max(0, progress.correctQuestions),
    totalQuestions || Number.MAX_SAFE_INTEGER
  );
  const progressPercent =
    totalQuestions > 0
      ? Math.min(100, Math.round((correctQuestions / totalQuestions) * 100))
      : 0;

  // Normalized topic mastery list
  const topicMasteryList: TopicMasteryStat[] =
    progress.topics && progress.topics.length > 0
      ? progress.topics
      : (topics || []).map((t) => ({
          topicSlug: t.slug,
          topicName: t.name,
          totalQuestions: 0,
          correctQuestions: 0,
          masteryPercent: 0,
        }));

  const isSplitPaneModule =
    moduleSlug === "learning-hub" ||
    moduleSlug === "practice-arena" ||
    moduleSlug === "notes";

  return (
    <div
      className={`bg-white text-black antialiased font-sans flex flex-col selection:bg-[#C0222E] selection:text-white ${
        isSplitPaneModule
          ? "h-screen overflow-hidden print:h-auto print:overflow-visible"
          : "min-h-screen justify-between"
      }`}
    >
      {/* Student Header */}
      <div className="shrink-0">
        <StudentHeader user={user} />
      </div>

      {/* Chapter Workspace Header */}
      <section className="bg-white border-b border-[#E5E5E5] shrink-0">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 type-metadata font-medium text-[#555555] mb-3 flex-wrap">
            <Link href="/dashboard" className="hover:text-black transition-colors">
              Dashboard
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href={`/${subjectSlug}`}
              className="hover:text-black transition-colors capitalize"
            >
              {subjectName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href={`/${subjectSlug}/${chapterSlug}`}
              className="hover:text-black transition-colors"
            >
              {chapterName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-black font-semibold">{currentModule.title}</span>
          </nav>

          {/* Module Switcher Tabs (Filter) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {modules.map((mod) => {
              const isActive = mod.slug === moduleSlug;
              const ModIcon = mod.icon;

              return (
                <Link
                  key={mod.id}
                  href={`/${subjectSlug}/${chapterSlug}/${mod.slug}`}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-all ${
                    isActive
                      ? "bg-black text-white shadow-xs font-bold"
                      : "text-[#555555] hover:text-black hover:bg-neutral-100/80"
                  }`}
                >
                  <ModIcon
                    className={`w-3.5 h-3.5 ${
                      isActive ? "text-white" : "text-neutral-500"
                    }`}
                  />
                  <span>{mod.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Workspace Body */}
      {moduleSlug === "learning-hub" ? (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <LearningHubView
            subjectSlug={subjectSlug}
            chapterSlug={chapterSlug}
            chapterName={chapterName}
            subjectName={subjectName}
            chapterOrder={chapterOrder}
            chapterDescription={chapterDescription}
            topics={topics}
          />
        </div>
      ) : moduleSlug === "practice-arena" ? (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <PracticeArenaView
            subjectSlug={subjectSlug}
            chapterSlug={chapterSlug}
            chapterName={chapterName}
            subjectName={subjectName}
            chapterOrder={chapterOrder}
            chapterDescription={chapterDescription}
            topics={topics}
          />
        </div>
      ) : moduleSlug === "flash-cards" ? (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <FlashCardsView
            subjectSlug={subjectSlug}
            chapterSlug={chapterSlug}
            chapterName={chapterName}
            subjectName={subjectName}
            chapterOrder={chapterOrder}
            chapterDescription={chapterDescription}
            topics={topics}
          />
        </div>
      ) : moduleSlug === "formula-studio" ? (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <FormulaStudioView
            subjectSlug={subjectSlug}
            chapterSlug={chapterSlug}
            chapterName={chapterName}
            subjectName={subjectName}
            chapterOrder={chapterOrder}
            initialFormulaSlug={initialFormulaSlug}
          />
        </div>
      ) : moduleSlug === "exercises" ? (
        <ExercisesView chapterSlug={chapterSlug} chapterName={chapterName} />
      ) : moduleSlug === "formula-sheet" ? (
        <FormulaSheetView chapterSlug={chapterSlug} chapterName={chapterName} />
      ) : moduleSlug === "core-patterns" ? (
        <PatternsView chapterSlug={chapterSlug} chapterName={chapterName} />
      ) : moduleSlug === "notes" ? (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <NotesNotebookView
            chapterName={chapterName}
            subjectName={subjectName}
            chapterOrder={chapterOrder}
            availableTopics={topics}
            defaultTopicId={topics[0]?.id}
          />
        </div>
      ) : moduleSlug === "3d-models" ? (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <ThreeDModelsView
            subjectSlug={subjectSlug}
            chapterSlug={chapterSlug}
            chapterName={chapterName}
            subjectName={subjectName}
            chapterOrder={chapterOrder}
            initialModelSlug={initialModelSlug}
          />
        </div>
      ) : (
        <main className="flex-1 w-full bg-[#FAFAFA] py-8 sm:py-10">
          <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Module 6: Progress */}
          {moduleSlug === "progress" && (
            <div className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden">
              {/* Heading */}
              <div className="px-5 sm:px-6 pt-5 sm:pt-6 text-center">
                <h2 className="text-base sm:text-lg font-semibold text-black tracking-tight">
                  Overall Progress
                </h2>
                <p className="text-sm text-[#555555] mt-0.5">{chapterName}</p>
              </div>

              {/* Speedometer */}
              <div className="px-5 sm:px-6 pt-4 pb-6">
                <div className="relative">
                  <ProgressGauge percent={progressPercent} />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full -mt-2 text-center">
                    <span className="sr-only">Progress</span>
                  </div>
                </div>
                <div className="text-center -mt-1">
                  <div className="text-4xl font-bold text-black tracking-tight tabular-nums">
                    {progressPercent}%
                  </div>
                  <p className="mt-1 text-xs text-neutral-500 tabular-nums">
                    {totalQuestions > 0
                      ? `${correctQuestions} of ${totalQuestions} questions answered correctly`
                      : "0 questions in practice arena"}
                  </p>
                </div>
              </div>

              {/* Topic-Wise Mastery Feature */}
              <div className="border-t border-[#E5E5E5] p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-black tracking-tight">
                      Topic-Wise Mastery
                    </h3>
                    <p className="text-xs text-[#555555]">
                      Percentage based on questions answered correctly in each topic
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200">
                    {topicMasteryList.length} Topics
                  </span>
                </div>

                <div className="space-y-2.5">
                  {topicMasteryList.map((tm, idx) => {
                    const topicNumber = String(idx + 1).padStart(2, "0");
                    return (
                      <div
                        key={tm.topicSlug}
                        className="p-3 sm:p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-neutral-300 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <span className="font-mono text-xs font-bold text-[#C0222E] shrink-0">
                            {topicNumber}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-xs sm:text-sm font-bold text-black truncate">
                              {tm.topicName}
                            </h4>
                            <p className="text-[11px] text-neutral-500 mt-0.5">
                              {tm.totalQuestions > 0
                                ? `${tm.correctQuestions} of ${tm.totalQuestions} questions answered correctly`
                                : "0 questions in practice arena"}
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar & Percentage */}
                        <div className="flex items-center gap-3 shrink-0 sm:w-56">
                          <div className="flex-1 h-2 rounded-full bg-neutral-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                tm.masteryPercent === 100
                                  ? "bg-emerald-600"
                                  : tm.masteryPercent > 0
                                  ? "bg-[#C0222E]"
                                  : "bg-transparent"
                              }`}
                              style={{ width: `${tm.masteryPercent}%` }}
                            />
                          </div>
                          <span
                            className={`min-w-[42px] text-right text-xs font-bold tabular-nums ${
                              tm.masteryPercent === 100
                                ? "text-emerald-600"
                                : tm.masteryPercent > 0
                                ? "text-black"
                                : "text-neutral-400"
                            }`}
                          >
                            {tm.masteryPercent}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Module 8: Study Planner (CBSE standard phases, un-faked) */}
          {moduleSlug === "study-planner" && (
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs">
                <div className="mb-6">
                  <SectionTitle className="text-xl font-bold mb-1">
                    Structured Study Roadmap — {chapterName}
                  </SectionTitle>
                  <CaptionText className="text-[#555555]">
                    Recommended sequence for completing this chapter systematically ahead of board exams.
                  </CaptionText>
                </div>

                <div className="space-y-3">
                  {((subjectSlug === "chemistry"
                    ? organicStudyPlans[chapterSlug]
                    : subjectSlug === "physics"
                      ? physicsStudyPlans[chapterSlug]
                      : undefined) ??
                  (subjectSlug === "chemistry" && chapterSlug === "amines" ? [
                    {
                      "phase": "Classify and name",
                      "time": "Days 1\u20132",
                      "desc": "Use topics 1\u20133 to identify the groups attached to nitrogen. Make a carbon-count table for reduction and Hofmann degradation.",
                      "status": "Learning Hub"
                    },
                    {
                      "phase": "Compare bases",
                      "time": "Days 3\u20134",
                      "desc": "Read topics 4\u20136. Use Formula Studio to compare base constants, then explain why the aqueous methylamine and ethylamine orders differ.",
                      "status": "Formula Studio"
                    },
                    {
                      "phase": "Predict reactions",
                      "time": "Days 5\u20136",
                      "desc": "Read topics 7\u201310 and step through each reaction in 3D Models. Draw a decision tree for the Hinsberg test and a reaction map for aniline and diazonium salts. Save both in Notes.",
                      "status": "Notes"
                    },
                    {
                      "phase": "Review and test",
                      "time": "Day 7",
                      "desc": "Recall each named reaction from Flash Cards. Answer the chapter questions, check Progress and revisit the topics you missed.",
                      "status": "Practice Arena"
                    }
                  ] : [
                    {
                      phase: "Phase 1: Conceptual Foundations",
                      time: "Recommended: Days 1–2",
                      desc: `Read Learning Hub lessons and syllabus overview for ${chapterName}. Explore interactive diagrams.`,
                      status: "Pending Publication",
                    },
                    {
                      phase: "Phase 2: Spatial & Formula Breakdown",
                      time: "Recommended: Days 3–4",
                      desc: "Work through Formula Studio mathematical equations, variable definitions, and 3D spatial models.",
                      status: "Pending Publication",
                    },
                    {
                      phase: "Phase 3: Diagnostic Testing & PYQ Drills",
                      time: "Recommended: Days 5–6",
                      desc: "Solve Practice Arena exercises, numerical problems, and CBSE past years board questions under timed conditions.",
                      status: "Pending Publication",
                    },
                    {
                      phase: modules.some(({ id }) => id === "core-patterns")
                        ? "Phase 4: Core Patterns"
                        : "Phase 4: Active Recall & Flashcard Mastery",
                      time: "Recommended: Day 7",
                      desc: modules.some(({ id }) => id === "core-patterns")
                        ? "Go through the Core Patterns of each exercise: recognise the question, then say the steps."
                        : "Rapid revision using Flash Cards deck and review saved notebook takeaways before chapter assessment.",
                      status: "Pending Publication",
                    },
                  ])).map((step, idx) => (
                    <div
                      key={step.phase}
                      className="p-4 sm:p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] flex items-start gap-4"
                    >
                      <div className="w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 bg-neutral-200 text-neutral-700">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                          <h4 className="font-bold text-sm text-black">{step.phase}</h4>
                          <span className="text-[10px] font-mono text-neutral-500 bg-white px-2 py-0.5 rounded border border-neutral-200">
                            {step.time}
                          </span>
                        </div>
                        <p className="text-xs text-[#555555] leading-relaxed mb-2">
                          {step.desc}
                        </p>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 border border-neutral-200">
                          {step.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    )}

      {/* Academy Footer - rendered only for scrollable multi-card workspaces */}
      {!isSplitPaneModule && (
        <Footer className="border-t border-[#E5E5E5] bg-white mt-auto shrink-0" />
      )}
    </div>
  );
}

export default ChapterWorkspaceView;