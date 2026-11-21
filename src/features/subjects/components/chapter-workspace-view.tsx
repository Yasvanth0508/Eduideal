"use client";

import React, { useState } from "react";
import Link from "next/link";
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
import { CHAPTER_MODULES } from "./chapter-workspace-grid";
import { LearningHubView } from "./learning-hub-view";
import { TopicListItem } from "@/features/subjects/types";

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
  const currentModule =
    CHAPTER_MODULES.find((m) => m.slug === moduleSlug) || CHAPTER_MODULES[0];

  // Real student notes state (starts empty - no dummy / mock data)
  const [noteContent, setNoteContent] = useState("");
  const [savedNotes, setSavedNotes] = useState<string[]>([]);

  const handleAddNote = () => {
    if (!noteContent.trim()) return;
    setSavedNotes((prev) => [noteContent.trim(), ...prev]);
    setNoteContent("");
  };

  const handleDeleteNote = (index: number) => {
    setSavedNotes((prev) => prev.filter((_, idx) => idx !== index));
  };

  return (
    <div
      className={`bg-white text-black antialiased font-sans flex flex-col selection:bg-[#C0222E] selection:text-white ${
        moduleSlug === "learning-hub"
          ? "h-screen overflow-hidden"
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
            {CHAPTER_MODULES.map((mod) => {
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
      ) : (
        <main className="flex-1 w-full bg-[#FAFAFA] py-8 sm:py-10">
          <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Module 2: 3D Models */}
          {moduleSlug === "3d-models" && (
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 mb-5 shadow-xs">
                <Boxes className="w-8 h-8 stroke-[2.2]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-black mb-2 tracking-tight">
                No 3D Models Available Yet
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] max-w-xl mx-auto leading-relaxed mb-6">
                Interactive 3D molecular simulations, crystal lattices, and spatial geometry models for{" "}
                <span className="font-semibold text-black">{chapterName}</span> will appear here once published.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-[11px] font-semibold text-neutral-600 border border-neutral-200">
                <Info className="w-3.5 h-3.5" />
                <span>WebGL 3D visualizers will activate upon model deployment</span>
              </div>
            </div>
          )}

          {/* Module 3: Formula Studio */}
          {moduleSlug === "formula-studio" && (
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-5 shadow-xs">
                <Calculator className="w-8 h-8 stroke-[2.2]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-black mb-2 tracking-tight">
                No Formulas Published Yet
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] max-w-xl mx-auto leading-relaxed mb-6">
                Key formulas, variable breakdowns, SI units, and dynamic mathematical solvers for{" "}
                <span className="font-semibold text-black">{chapterName}</span> will appear here once authored.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-[11px] font-semibold text-neutral-600 border border-neutral-200">
                <Info className="w-3.5 h-3.5" />
                <span>Interactive variable sliders and calculators in preparation</span>
              </div>
            </div>
          )}

          {/* Module 4: Notes (Fully functional personal notebook) */}
          {moduleSlug === "notes" && (
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs">
                <div className="mb-6">
                  <SectionTitle className="text-xl font-bold mb-1">
                    Student Study Notebook — {chapterName}
                  </SectionTitle>
                  <CaptionText className="text-[#555555]">
                    Write, save, and review your personal notes, key formulas, and exam reminders.
                  </CaptionText>
                </div>

                {/* Add Note Input */}
                <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5] mb-6">
                  <label className="block text-xs font-bold text-black uppercase tracking-wider mb-2">
                    Add New Study Note
                  </label>
                  <textarea
                    rows={3}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder={`Write your personal note for ${chapterName}...`}
                    className="w-full p-3.5 text-xs bg-white border border-[#E5E5E5] rounded-xl text-black placeholder:text-neutral-400 focus:outline-none focus:border-[#d97706] transition-colors resize-none"
                  />
                  <div className="flex justify-end mt-3">
                    <button
                      type="button"
                      onClick={handleAddNote}
                      disabled={!noteContent.trim()}
                      className="px-4 py-2 rounded-xl bg-[#d97706] hover:bg-[#b45309] disabled:opacity-40 text-white text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                    >
                      Save to Notebook
                    </button>
                  </div>
                </div>

                {/* Notes Feed */}
                <div>
                  <h4 className="text-xs font-bold text-black uppercase tracking-wider mb-3">
                    Saved Chapter Notes ({savedNotes.length})
                  </h4>

                  {savedNotes.length === 0 ? (
                    <div className="p-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 text-center">
                      <FileText className="w-8 h-8 text-neutral-400 mx-auto mb-2 stroke-[1.8]" />
                      <p className="text-xs font-bold text-neutral-700 mb-1">
                        Your notebook is empty
                      </p>
                      <p className="text-[11px] text-neutral-500 max-w-sm mx-auto">
                        Type notes in the box above to keep track of key observations, exceptions, and reminders for {chapterName}.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {savedNotes.map((note, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-white border border-[#E5E5E5] flex items-start justify-between gap-3 shadow-2xs group"
                        >
                          <div className="flex items-start gap-3 flex-1">
                            <div className="w-2 h-2 rounded-full bg-[#d97706] mt-1.5 shrink-0" />
                            <p className="text-xs text-neutral-800 leading-relaxed whitespace-pre-wrap">
                              {note}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(idx)}
                            className="text-neutral-400 hover:text-rose-600 transition-colors p-1"
                            title="Delete note"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Module 5: Practice Arena */}
          {moduleSlug === "practice-arena" && (
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-[#C0222E] mb-5 shadow-xs">
                <Target className="w-8 h-8 stroke-[2.2]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-black mb-2 tracking-tight">
                No Practice Questions Published Yet
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] max-w-xl mx-auto leading-relaxed mb-6">
                Topic-wise diagnostic quizzes, CBSE board exam questions (PYQs), and timed numerical problem sets for{" "}
                <span className="font-semibold text-black">{chapterName}</span> will be available here soon.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-[11px] font-semibold text-neutral-600 border border-neutral-200">
                <Info className="w-3.5 h-3.5" />
                <span>CBSE question bank and step-by-step rationales in preparation</span>
              </div>
            </div>
          )}

          {/* Module 6: Progress (Authentic tracking, zero fake stats) */}
          {moduleSlug === "progress" && (
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs">
                <div className="mb-6">
                  <SectionTitle className="text-xl font-bold mb-1">
                    Chapter Progress — {chapterName}
                  </SectionTitle>
                  <CaptionText className="text-[#555555]">
                    Real-time metrics tracking your test performance, topic accuracy, and completion status.
                  </CaptionText>
                </div>

                {/* Honest Real Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]">
                    <span className="text-[10px] font-bold text-[#555555] uppercase tracking-wider block mb-1">
                      Chapter Mastery
                    </span>
                    <div className="font-extrabold text-2xl text-black">0%</div>
                    <p className="text-[10px] text-neutral-500 mt-2">
                      Awaiting diagnostic test completion
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]">
                    <span className="text-[10px] font-bold text-[#555555] uppercase tracking-wider block mb-1">
                      Quizzes Completed
                    </span>
                    <div className="font-extrabold text-2xl text-black">0</div>
                    <p className="text-[10px] text-neutral-500 mt-2">
                      0 questions attempted
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#E5E5E5]">
                    <span className="text-[10px] font-bold text-[#555555] uppercase tracking-wider block mb-1">
                      Saved Study Notes
                    </span>
                    <div className="font-extrabold text-2xl text-black">
                      {savedNotes.length}
                    </div>
                    <p className="text-[10px] text-neutral-500 mt-2">
                      Personal chapter memos
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Info className="w-4 h-4 text-teal-600" />
                    <h4 className="font-bold text-xs text-black uppercase tracking-wider">
                      Tracking Initialization
                    </h4>
                  </div>
                  <p className="text-xs text-[#555555] leading-relaxed">
                    Progress metrics will automatically update as you complete practice exercises, view 3D simulations, and take diagnostic tests for {chapterName}.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Module 7: Flash Cards */}
          {moduleSlug === "flash-cards" && (
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 mb-5 shadow-xs">
                <Zap className="w-8 h-8 stroke-[2.2]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-black mb-2 tracking-tight">
                No Flashcards Published Yet
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] max-w-xl mx-auto leading-relaxed mb-6">
                Active recall flipcards for high-yield definitions, naming reactions, and key formulas for{" "}
                <span className="font-semibold text-black">{chapterName}</span> will be available here soon.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-[11px] font-semibold text-neutral-600 border border-neutral-200">
                <Info className="w-3.5 h-3.5" />
                <span>Spaced-repetition revision flipcards in preparation</span>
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
                  {[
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
                      phase: "Phase 4: Active Recall & Flashcard Mastery",
                      time: "Recommended: Day 7",
                      desc: "Rapid revision using Flash Cards deck and review saved notebook takeaways before chapter assessment.",
                      status: "Pending Publication",
                    },
                  ].map((step, idx) => (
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
      {moduleSlug !== "learning-hub" && (
        <Footer className="border-t border-[#E5E5E5] bg-white mt-auto shrink-0" />
      )}
    </div>
  );
}

export default ChapterWorkspaceView;
