"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { ChapterDetail } from "../types";
import {
  StudentHeader,
  StudentHeaderUser,
} from "@/components/layout/student-header";
import { Footer } from "@/components/layout/footer";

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

  const filteredChapters = chapters.filter((chapter) => {
    if (subjectSlug === "chemistry" && selectedBranch !== "all") {
      const branchInfo = CHEMISTRY_BRANCH_MAP[chapter.displayOrder];
      if (branchInfo?.branch !== selectedBranch) {
        return false;
      }
    }

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      chapter.name.toLowerCase().includes(q) ||
      (chapter.description && chapter.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans flex flex-col justify-between selection:bg-[#C0222E] selection:text-white">
      <StudentHeader user={user} />

      <main className="flex-1 w-full px-4 sm:px-10 lg:px-20 py-8 sm:py-12 flex items-center">
        <div className="w-full flex flex-col lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:items-center lg:gap-12">
          {/* Mascot (left on desktop, below list on mobile) */}
          <div className="order-2 lg:order-1 mt-8 flex items-center justify-center lg:justify-start lg:mt-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/mascots/05-subject-page.png?v=2"
              alt="Learnova Mascot"
              className="w-64 h-auto lg:w-[340px] object-contain lg:object-left select-none"
            />
          </div>

          <div className="order-1 lg:order-2 min-w-0">
            {/* Minimal Breadcrumb Header */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2.5 text-sm">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-black transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Subjects</span>
                </Link>
                <span className="text-neutral-300">/</span>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 capitalize">
                  {subjectName}
                </h1>
              </div>

              <span className="text-xs font-medium text-neutral-400 tabular-nums shrink-0">
                {filteredChapters.length}{" "}
                {filteredChapters.length === 1 ? "Unit" : "Units"}
              </span>
            </div>

        {/* Slim Filter & Search Row */}
        {chapters.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
            {subjectSlug === "chemistry" ? (
              <div className="inline-flex items-center gap-1 text-xs">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "physical", label: "Physical" },
                    { id: "inorganic", label: "Inorganic" },
                    { id: "organic", label: "Organic" },
                  ] as const
                ).map((tab) => {
                  const isActive = selectedBranch === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedBranch(tab.id)}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-neutral-900 text-white"
                          : "text-neutral-500 hover:text-black hover:bg-neutral-100"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div />
            )}

            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter units..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-neutral-200 rounded-md text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400 transition-colors"
              />
            </div>
          </div>
        )}

        {/* Clean Single-Column Unit List */}
        {chapters.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-white px-5 py-10 text-center text-sm text-neutral-500">
            No units available for {subjectName} yet.
          </div>
        ) : filteredChapters.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-white px-5 py-8 text-center text-sm text-neutral-500">
            <p>
              No units matching &quot;{searchQuery}&quot;
              {selectedBranch !== "all" && ` in ${selectedBranch} chemistry`}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedBranch("all");
              }}
              className="mt-3 text-xs font-semibold text-[#C0222E] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-neutral-200 bg-white divide-y divide-neutral-200 overflow-hidden">
            {filteredChapters.map((chapter) => (
              <Link
                key={chapter.id}
                href={`/${subjectSlug}/${chapter.slug}`}
                className="group flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-6 shrink-0 text-xs font-medium tabular-nums text-neutral-400">
                    {String(chapter.displayOrder).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] font-medium text-neutral-900 group-hover:text-[#C0222E] transition-colors truncate">
                    {chapter.name}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 shrink-0 text-xs font-medium text-neutral-400 group-hover:text-[#C0222E] transition-colors">
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        )}
          </div>
        </div>
      </main>

      <Footer className="border-t border-[#E5E5E5] bg-white" />
    </div>
  );
}
