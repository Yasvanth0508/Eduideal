import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Target } from "lucide-react";
import { getChapterWithTopics } from "../queries";
import { Footer } from "@/components/layout/footer";
import {
  StudentHeader,
  StudentHeaderUser,
} from "@/components/layout/student-header";
import { ChapterWorkspaceGrid } from "./chapter-workspace-grid";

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
    <div className="min-h-screen bg-[#FAFAFA] text-black antialiased font-sans flex flex-col justify-between selection:bg-[#C0222E] selection:text-white">
      <StudentHeader user={user} />

      {/* Attractive Hero Banner */}
      <section className="relative overflow-hidden bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                <Link
                  href={`/${subjectSlug}`}
                  className="inline-flex items-center gap-1.5 font-medium text-neutral-500 hover:text-black transition-colors capitalize"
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
                    <span className="text-xs font-medium text-neutral-500 tabular-nums">
                      {topicCount} {topicCount === 1 ? "Topic" : "Topics"}
                    </span>
                  </>
                )}
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
                  {chapterData.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                  {chapterData.description ||
                    "Master chapter concepts with interactive lessons, 3D simulations, formula studio, and exam practice."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/${subjectSlug}/${chapterSlug}/learning-hub`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C0222E] px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-[#a61c27] transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Learning Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/${subjectSlug}/${chapterSlug}/practice-arena`}
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-800 hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
                >
                  <Target className="w-4 h-4 text-[#C0222E]" />
                  <span>Practice Arena</span>
                </Link>
              </div>
            </div>

            {/* Prominent Mascot */}
            <div className="relative flex shrink-0 items-center justify-center self-center sm:self-auto">
              <div
                className="absolute h-44 w-44 rounded-full pointer-events-none blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(192,34,46,0.14) 0%, rgba(192,34,46,0.03) 65%, transparent 80%)",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-mascot.png"
                alt="Learnova Mascot"
                className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 object-contain select-none transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Workspaces */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex items-baseline justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-neutral-900">
              Chapter Workspaces
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Choose a tool to study, visualize, or test yourself on{" "}
              {chapterData.name}.
            </p>
          </div>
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
