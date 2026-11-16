import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { getChapterWithTopics, getTopicBySlug } from "../queries";
import { getTopicContentBlocks } from "@/server/services/content-service";
import { ContentBlockRenderer } from "@/components/lesson/content-block-renderer";
import { TopicSidebar } from "@/components/navigation/topic-sidebar";
import { EmptyLessonState } from "@/components/lesson/empty-lesson-state";
import { IntroductionToSolutionsLesson } from "@/features/chemistry/introduction-to-solutions/introduction-to-solutions-lesson";
import { TypesOfSolutionsLesson } from "@/features/chemistry/types-of-solutions/types-of-solutions-lesson";
import { ConcentrationOfSolutionsLesson } from "@/features/chemistry/concentration-of-solutions/concentration-of-solutions-lesson";
import { SolubilityLesson } from "@/features/chemistry/solubility/solubility-lesson";
import { HenrysLawLesson } from "@/features/chemistry/henrys-law/henrys-law-lesson";
import { VapourPressureLesson } from "@/features/chemistry/vapour-pressure/vapour-pressure-lesson";
import { ReadingColumn } from "@/components/ui/typography";

interface TopicDetailViewProps {
  subjectSlug: string;
  chapterSlug: string;
  topicSlug: string;
}

const BRANCHES = [
  { city: "Perambur", address: "MPM Street", phone: "9884234949" },
  { city: "Kodungaiyur", address: "Near Pandiyan Theatre", phone: "9790924949" },
  { city: "Agaram Jn.", address: "Agaram Jn.", phone: "7845977500" },
];

export async function TopicDetailView({
  subjectSlug,
  chapterSlug,
  topicSlug,
}: TopicDetailViewProps) {
  const topic = await getTopicBySlug(subjectSlug, chapterSlug, topicSlug);

  if (!topic || !topic.isPublished) {
    notFound();
  }

  const chapterData = await getChapterWithTopics(subjectSlug, chapterSlug);
  const sortedTopics = chapterData?.topics
    ? [...chapterData.topics]
        .filter((t) => t.isPublished)
        .sort((a, b) => a.displayOrder - b.displayOrder)
    : [];

  const currentIndex = sortedTopics.findIndex((t) => t.slug === topicSlug);
  const prevTopic = currentIndex > 0 ? sortedTopics[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < sortedTopics.length - 1
      ? sortedTopics[currentIndex + 1]
      : null;

  // Fetch content blocks for this topic
  const contentBlocks = await getTopicContentBlocks(topic.id);
  const isLessonActive = contentBlocks.length > 0;

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans flex flex-col justify-between selection:bg-[#C0222E] selection:text-white">
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5] shadow-xs">
        <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/eduideal-logo-BUtjWTvV.png"
              alt="EDUiDEAL Academy Logo"
              className="h-8 sm:h-9 w-auto object-contain block group-hover:scale-105 transition-transform"
            />
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href={`/${subjectSlug}/${chapterSlug}`}
              className="type-button flex items-center gap-2 px-3.5 py-2 rounded-xl text-black hover:text-black bg-[#FAFAFA] hover:bg-slate-100 border border-[#E5E5E5] transition-all active:scale-95 shadow-xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
              <span>Back to {topic.chapterName || "Chapter"}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 w-full flex flex-col lg:flex-row">
        {/* Sidebar */}
        <TopicSidebar
          subjectSlug={subjectSlug}
          chapterSlug={chapterSlug}
          currentTopicSlug={topicSlug}
          chapterName={topic.chapterName}
          subjectName={topic.subjectName}
          topics={sortedTopics}
        />

        {/* Topic Content Column */}
        <main className="flex-1 min-w-0 flex flex-col">
          {/* Breadcrumb Navigation */}
          <div className="bg-white border-b border-[#E5E5E5] px-4 sm:px-8 py-3">
            <nav className="max-w-5xl mx-auto flex items-center gap-1.5 text-xs text-[#555555] flex-wrap">
              <Link href="/" className="hover:text-black transition-colors">
                Dashboard
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link
                href={`/${subjectSlug}`}
                className="hover:text-black transition-colors capitalize"
              >
                {topic.subjectName}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link
                href={`/${subjectSlug}/${chapterSlug}`}
                className="hover:text-black transition-colors"
              >
                {topic.chapterName}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-black font-semibold truncate">
                {topic.name}
              </span>
            </nav>
          </div>

          {/* Lesson Content Area */}
          <div className="flex-1 bg-white">
            {/* Custom Interactive Lessons */}
            {topicSlug === "introduction-to-solutions" ? (
              <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full">
                <IntroductionToSolutionsLesson />
              </section>
            ) : topicSlug === "types-of-solutions" ? (
              <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full">
                <TypesOfSolutionsLesson />
              </section>
            ) : topicSlug === "concentration-of-solutions" || topicSlug === "expressing-concentration-of-solutions" ? (
              <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full">
                <ConcentrationOfSolutionsLesson />
              </section>
            ) : topicSlug === "solubility" ? (
              <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full">
                <SolubilityLesson />
              </section>
            ) : topicSlug === "solubility-of-gases-in-liquids" || topicSlug === "henrys-law" || topicSlug === "solubility-of-gases" ? (
              <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full">
                <HenrysLawLesson />
              </section>
            ) : topicSlug === "vapour-pressure-of-liquid-solutions" || topicSlug === "vapour-pressure" || topicSlug === "raoults-law" ? (
              <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full">
                <VapourPressureLesson />
              </section>
            ) : isLessonActive ? (
              <section className="py-6 sm:py-8 px-4 sm:px-8">
                <ReadingColumn className="space-y-12">
                  {/* Sequential Content Blocks */}
                  {contentBlocks.map((block) => (
                    <ContentBlockRenderer key={block.id} block={block} />
                  ))}

                  {/* Bottom Navigation Pagination */}
                  <div className="pt-10 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
                    {prevTopic ? (
                      <Link
                        href={`/${subjectSlug}/${chapterSlug}/${prevTopic.slug}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl type-button text-black bg-[#FAFAFA] hover:bg-slate-100 border border-[#E5E5E5] transition-all active:scale-95 shadow-2xs"
                      >
                        <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
                        <span>Previous: {prevTopic.name}</span>
                      </Link>
                    ) : (
                      <Link
                        href={`/${subjectSlug}/${chapterSlug}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl type-button text-black bg-[#FAFAFA] hover:bg-slate-100 border border-[#E5E5E5] transition-all active:scale-95 shadow-2xs"
                      >
                        <ArrowLeft className="w-4 h-4 text-[#C0222E]" />
                        <span>Back to {topic.chapterName} Overview</span>
                      </Link>
                    )}

                    {nextTopic ? (
                      <Link
                        href={`/${subjectSlug}/${chapterSlug}/${nextTopic.slug}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl type-button text-white transition-all active:scale-95 shadow-sm hover:opacity-95"
                        style={{ background: "var(--brand)" }}
                      >
                        <span>Next: {nextTopic.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <Link
                        href={`/${subjectSlug}/${chapterSlug}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl type-button text-white transition-all active:scale-95 shadow-sm hover:opacity-95"
                        style={{ background: "var(--brand)" }}
                      >
                        <span>Complete Chapter Review</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </ReadingColumn>
              </section>
            ) : (
              <EmptyLessonState
                type="topic"
                subjectName={topic.subjectName}
                chapterName={topic.chapterName}
                topicName={topic.name}
                backHref={`/${subjectSlug}/${chapterSlug}`}
                backLabel={`Return to ${topic.chapterName} Topics`}
              />
            )}
          </div>
        </main>
      </div>

      {/* Academy Footer */}
      <footer className="border-t border-[#E5E5E5] bg-white z-10">
        <div className="w-full px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/eduideal-logo-BUtjWTvV.png"
                  alt="EDUiDEAL Academy"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="type-metadata text-[#555555] leading-relaxed max-w-sm">
                Interactive learning platform for CBSE Class 12. Designed for
                concept clarity, visual understanding, and board examination excellence.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-bold type-metadata text-black uppercase tracking-wider mb-3">
                EDUiDEAL Academy Branches
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BRANCHES.map((b) => (
                  <div
                    key={b.city}
                    className="p-3 rounded-xl bg-[#FAFAFA] border border-[#E5E5E5]"
                  >
                    <div className="flex items-center gap-1 type-metadata font-bold text-black">
                      <MapPin className="w-3 h-3 text-[#C0222E]" />
                      <span>{b.city}</span>
                    </div>
                    <div className="text-[11px] text-[#555555] mt-0.5">
                      {b.address}
                    </div>
                    <div className="text-[11px] font-semibold text-[#C0222E] mt-1">
                      {b.phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-3 type-metadata text-[#555555]">
            <span>
              &copy; 2026 Learnova &bull; EDUiDEAL ACADEMY. All rights reserved.
            </span>
            <div className="flex items-center gap-4">
              <Link
                href={`/${subjectSlug}/${chapterSlug}`}
                className="hover:text-[#C0222E] transition-colors"
              >
                {topic.chapterName} Chapter
              </Link>
              <span>&bull;</span>
              <Link
                href={`/${subjectSlug}`}
                className="hover:text-[#C0222E] transition-colors capitalize"
              >
                {topic.subjectName}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
