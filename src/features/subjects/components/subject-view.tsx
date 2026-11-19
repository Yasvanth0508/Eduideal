"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Search,
  BookOpen,
} from "lucide-react";
import { ChapterDetail } from "../types";
import { StudentHeader, StudentHeaderUser } from "@/components/layout/student-header";
import { Footer } from "@/components/layout/footer";
import {
  PageTitle,
  SectionTitle,
  SubsectionTitle,
  BodyParagraph,
  CaptionText,
} from "@/components/ui/typography";

export type ChemistryBranch = "all" | "physical" | "inorganic" | "organic";

const CHEMISTRY_BRANCH_MAP: Record<
  number,
  { branch: "physical" | "inorganic" | "organic"; label: string }
> = {
  1: { branch: "physical", label: "Physical" },
  2: { branch: "physical", label: "Physical" },
  3: { branch: "physical", label: "Physical" },
  4: { branch: "inorganic", label: "Inorganic" },
  5: { branch: "inorganic", label: "Inorganic" },
  6: { branch: "organic", label: "Organic" },
  7: { branch: "organic", label: "Organic" },
  8: { branch: "organic", label: "Organic" },
  9: { branch: "organic", label: "Organic" },
  10: { branch: "organic", label: "Organic" },
};

interface SubjectViewProps {
  subjectSlug?: string;
  subjectName?: string;
  chapters?: ChapterDetail[];
  user?: StudentHeaderUser | null;
}

export function SubjectView({
  subjectSlug = "chemistry",
  subjectName = "Chemistry",
  chapters = [],
  user = null,
}: SubjectViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBranch, setSelectedBranch] = useState<ChemistryBranch>("all");

  // Calculate branch counts for Chemistry
  const physicalCount = chapters.filter(
    (c) => CHEMISTRY_BRANCH_MAP[c.displayOrder]?.branch === "physical"
  ).length;
  const inorganicCount = chapters.filter(
    (c) => CHEMISTRY_BRANCH_MAP[c.displayOrder]?.branch === "inorganic"
  ).length;
  const organicCount = chapters.filter(
    (c) => CHEMISTRY_BRANCH_MAP[c.displayOrder]?.branch === "organic"
  ).length;

  const filteredChapters = chapters.filter((chapter) => {
    // 1. Chemistry branch filter
    if (subjectSlug === "chemistry" && selectedBranch !== "all") {
      const branchInfo = CHEMISTRY_BRANCH_MAP[chapter.displayOrder];
      if (branchInfo?.branch !== selectedBranch) {
        return false;
      }
    }

    // 2. Search query filter
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      chapter.name.toLowerCase().includes(q) ||
      (chapter.description && chapter.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans flex flex-col justify-between selection:bg-[#C0222E] selection:text-white">
      {/* Student Header */}
      <StudentHeader user={user} />

      {/* Subject Hero */}
      <section className="bg-white border-b border-[#E5E5E5]">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 type-metadata font-medium text-[#555555] mb-4">
            <Link href="/dashboard" className="hover:text-black transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-black font-semibold capitalize">
              {subjectName}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8">
            {/* Text Content on the Left */}
            <div className="space-y-3 max-w-2xl">
              {/* Page Title: 32px desktop / 28px mobile, 700 */}
              <PageTitle className="capitalize">
                {subjectName} Curriculum
              </PageTitle>

              {/* Body Paragraph: 17px desktop / 16px mobile, 1.7 line height */}
              <BodyParagraph className="text-[#555555] leading-relaxed">
                {subjectSlug === "chemistry"
                  ? "The CBSE Class 12 Chemistry syllabus for 2026-27 is divided into 10 theory units totaling 70 marks, plus a 30-mark practical examination."
                  : `Explore chapter-wise interactive lessons, dynamic formula solvers, scientific charts, 3D simulations, and topic-wise practice problems.`}
              </BodyParagraph>
            </div>

            {/* Curriculum Evaluation Card on the Right */}
            {subjectSlug === "chemistry" && (
              <div className="flex-shrink-0 w-full sm:w-auto">
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5E5] shadow-xs flex flex-col gap-3.5 w-full sm:min-w-[340px]">
                  <div className="pb-2.5 border-b border-[#E5E5E5]">
                    <span className="text-[11px] font-bold text-[#555555] uppercase tracking-wider">
                      Curriculum
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-6 text-sm">
                    <span className="text-[#555555] font-medium">Theory Units</span>
                    <span className="font-bold text-black tabular-nums">70 Marks (10 Units)</span>
                  </div>
                  <div className="flex items-center justify-between gap-6 text-sm">
                    <span className="text-[#555555] font-medium">Practical Exam</span>
                    <span className="font-bold text-black tabular-nums">30 Marks</span>
                  </div>
                  <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between gap-6 text-sm font-bold text-black">
                    <span>Total Evaluation</span>
                    <span className="text-[#C0222E] tabular-nums font-extrabold text-base">100 Marks</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chapters Content */}
      <section className="py-8 sm:py-10 flex-1">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {chapters.length > 0 && (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <SectionTitle>Chapters</SectionTitle>

                {/* Branch Filters (All, Physical, Inorganic, Organic) */}
                {subjectSlug === "chemistry" && (
                  <div className="inline-flex items-center p-1 bg-[#F5F5F5] rounded-xl border border-[#E5E5E5] gap-1 overflow-x-auto max-w-full">
                    {(
                      [
                        { id: "all", label: "All", count: chapters.length },
                        { id: "physical", label: "Physical", count: physicalCount },
                        { id: "inorganic", label: "Inorganic", count: inorganicCount },
                        { id: "organic", label: "Organic", count: organicCount },
                      ] as const
                    ).map((tab) => {
                      const isActive = selectedBranch === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setSelectedBranch(tab.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                            isActive
                              ? "bg-black text-white shadow-xs"
                              : "text-[#555555] hover:text-black hover:bg-neutral-200/60"
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.2 rounded-full tabular-nums font-bold ${
                              isActive
                                ? "bg-white/20 text-white"
                                : "bg-white text-neutral-600 border border-neutral-200"
                            }`}
                          >
                            {tab.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chapters..."
                  className="w-full pl-10 pr-4 py-2 type-caption bg-white border border-[#E5E5E5] rounded-xl text-black placeholder:text-slate-400 focus:outline-none focus:border-[#C0222E] transition-colors shadow-2xs"
                />
              </div>
            </div>
          )}

          {chapters.length === 0 ? (
            <div className="text-center py-16 bg-[#FAFAFA] rounded-3xl border border-[#E5E5E5] p-8 max-w-md mx-auto my-12 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-[#C0222E] flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <SubsectionTitle className="mb-1">
                No Chapters Available
              </SubsectionTitle>
              <CaptionText className="text-[#555555]">
                Curriculum content for {subjectName} will appear here.
              </CaptionText>
            </div>
          ) : filteredChapters.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#E5E5E5] p-8">
              <CaptionText className="text-[#555555]">
                No chapters found matching &quot;{searchQuery}&quot;{" "}
                {selectedBranch !== "all" && `in ${selectedBranch} chemistry`}.
              </CaptionText>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedBranch("all");
                }}
                className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-[#C0222E] text-white hover:bg-[#A01A24] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {filteredChapters.map((chapter) => {
                const branchInfo =
                  subjectSlug === "chemistry"
                    ? CHEMISTRY_BRANCH_MAP[chapter.displayOrder]
                    : null;
                const weightage =
                  chapter.description?.match(/Weightage:\s*([^)]+)/)?.[1] || null;
                const cleanDescription = (chapter.description || "")
                  .replace(/\s*\(Weightage:[^)]+\)/, "")
                  .trim();

                return (
                  <Link
                    key={chapter.id}
                    href={`/${subjectSlug}/${chapter.slug}`}
                    className="group relative p-6 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#C0222E] hover:shadow-lg transition-all duration-200 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      {/* Card Header: Unit Number + Branch on Left, Weightage Badge on Right */}
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="type-metadata font-semibold text-[#555555] tabular-nums">
                            Unit {chapter.displayOrder}
                          </span>
                          {branchInfo && (
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700 border border-neutral-200">
                              {branchInfo.label}
                            </span>
                          )}
                        </div>

                        {weightage && (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-rose-50 text-[#C0222E] border border-rose-200 tabular-nums">
                            {weightage}
                          </span>
                        )}
                      </div>

                      {/* Chapter Title */}
                      <SubsectionTitle className="group-hover:text-[#C0222E] transition-colors leading-snug mb-2.5">
                        {chapter.name}
                      </SubsectionTitle>

                      {/* Clean Syllabus Description */}
                      <CaptionText className="text-[#555555] line-clamp-3 mb-5 leading-relaxed">
                        {cleanDescription ||
                          "Explore interactive lessons and practice problems for this chapter."}
                      </CaptionText>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
                      <span className="type-caption font-medium text-[#555555] flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#C0222E]" />
                        <span>View Topics</span>
                      </span>
                      <span className="type-button inline-flex items-center gap-1.5 text-[#C0222E] group-hover:translate-x-1 transition-transform">
                        <span>Explore Chapter</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer className="border-t border-[#E5E5E5] bg-white" />
    </div>
  );
}
