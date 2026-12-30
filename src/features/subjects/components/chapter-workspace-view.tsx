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
} from "@/components/ui/typography";
import { BrandSpinner } from "@/components/ui/loading-skeleton";
import { isSolutionsChapter, modulesFor } from "./chapter-workspace-grid";
import { physicsStudyPlans } from "@/class 12/physics/study-plans";
import { TopicListItem } from "@/features/subjects/types";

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
      desc: "Recall the reaction conditions from Flash Cards, try the chapter questions and revisit the topics you missed.",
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
      desc: "Recall the reaction conditions from Flash Cards, try the chapter questions and revisit the topics you missed.",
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
const SolutionsPracticeView = dynamic(
  () =>
    import("@/class 12/chemistry/solutions/practice-arena/solutions-practice-view").then(
      (m) => m.SolutionsPracticeView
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
}: ChapterWorkspaceViewProps) {
  const searchParams = useSearchParams();
  const initialModelSlug = searchParams.get("model");
  const initialFormulaSlug = searchParams.get("formula");
  const modules = modulesFor(subjectSlug, chapterSlug);
  const currentModule =
    modules.find((m) => m.slug === moduleSlug) || modules[0];

  const isSplitPaneModule =
    moduleSlug === "learning-hub" ||
    moduleSlug === "practice-arena" ||
    moduleSlug === "notes";

  return (
    <div
      className={`bg-white text-black antialiased font-sans flex flex-col selection:bg-[#C0222E] selection:text-white ${
        isSplitPaneModule
          ? "h-dvh overflow-hidden print:h-auto print:overflow-visible"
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
          {isSolutionsChapter(subjectSlug, chapterSlug) ? (
            <SolutionsPracticeView chapterName={chapterName} topics={topics ?? []} />
          ) : (
            <PracticeArenaView
              subjectSlug={subjectSlug}
              chapterSlug={chapterSlug}
              chapterName={chapterName}
              subjectName={subjectName}
              chapterOrder={chapterOrder}
              chapterDescription={chapterDescription}
              topics={topics}
            />
          )}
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
          {/* Module 8: Study Planner (CBSE standard phases, un-faked) */}
          {moduleSlug === "study-planner" && (
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs">
                <div className="mb-6">
                  <SectionTitle className="text-xl font-bold mb-1">
                    Study Planner
                  </SectionTitle>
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
                      "desc": "Recall each named reaction from Flash Cards. Answer the chapter questions and revisit the topics you missed.",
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