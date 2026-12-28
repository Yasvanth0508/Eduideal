import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Target } from "lucide-react";
import { getChapterWithTopics } from "../queries";
import { Footer } from "@/components/layout/footer";
import {
  StudentHeader,
  StudentHeaderUser,
} from "@/components/layout/student-header";
import { ChapterWorkspaceGrid, modulesFor } from "./chapter-workspace-grid";

interface ChapterDetailViewProps {
  subjectSlug: string;
  chapterSlug: string;
  user?: StudentHeaderUser | null;
}

export async function ChapterDetailView({
  subjectSlug,
  chapterSlug,
  user = null,
}: ChapterDetailViewProps) {
  const chapterData = await getChapterWithTopics(subjectSlug, chapterSlug);

  if (!chapterData) {
    notFound();
  }

  const topicCount = chapterData.topics?.length ?? 0;

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans flex flex-col justify-between selection:bg-[#C0222E] selection:text-white">
      <StudentHeader user={user} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Hero Card: Mascot on Left, Content on Right */}
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#FAFAFA] mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6 sm:gap-8">
            <div className="order-2 md:order-1 flex shrink-0 items-end justify-center md:justify-start pt-2 md:pt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/mascots/06-lesson-page.png?v=3"
                alt="Learnova Mascot"
                className="w-52 h-52 sm:w-60 sm:h-60 object-contain object-left-bottom mix-blend-multiply select-none"
              />
            </div>

            <div className="order-1 md:order-2 min-w-0 flex-1 space-y-4 p-6 sm:p-8 md:pl-0">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-500">
                <Link
                  href={`/${subjectSlug}`}
                  className="inline-flex items-center gap-1.5 font-medium hover:text-black transition-colors capitalize"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{chapterData.subjectName}</span>
                </Link>
                <span className="text-neutral-300">/</span>
                <span className="font-semibold text-neutral-800 tabular-nums">
                  Unit {String(chapterData.displayOrder).padStart(2, "0")}
                </span>
                {topicCount > 0 && (
                  <>
                    <span className="text-neutral-300">·</span>
                    <span className="tabular-nums text-neutral-500">
                      {topicCount} {topicCount === 1 ? "Topic" : "Topics"}
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
                {chapterData.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/${subjectSlug}/${chapterSlug}/learning-hub`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C0222E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#a61c27] transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Start Learning Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/${subjectSlug}/${chapterSlug}/practice-arena`}
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
                >
                  <Target className="w-4 h-4 text-[#C0222E]" />
                  <span>Practice Arena</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Workspaces Section */}
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-base font-bold tracking-tight text-neutral-900">
            Chapter Workspaces
          </h2>
          <span className="text-xs font-medium text-neutral-400">
            {modulesFor(subjectSlug, chapterSlug).length} modules
          </span>
        </div>

        <ChapterWorkspaceGrid
          subjectSlug={subjectSlug}
          chapterSlug={chapterSlug}
          chapterName={chapterData.name}
          subjectName={chapterData.subjectName}
        />
      </main>

      <Footer className="border-t border-[#E5E5E5] bg-white" />
    </div>
  );
}

export default ChapterDetailView;
