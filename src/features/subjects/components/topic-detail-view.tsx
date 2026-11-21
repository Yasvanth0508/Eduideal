import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { getChapterWithTopics, getTopicBySlug, getSubjectCurriculum } from "../queries";
import { getTopicContentBlocks } from "@/server/services/content-service";
import { ContentBlockRenderer } from "@/components/lesson/content-block-renderer";
import { TopicSidebar } from "@/components/navigation/topic-sidebar";
import { EmptyLessonState } from "@/components/lesson/empty-lesson-state";
import { Footer } from "@/components/layout/footer";
import { StudentHeader, StudentHeaderUser } from "@/components/layout/student-header";
import { getTopicPageComponent } from "@/class 12/topic-resolver";

interface TopicDetailViewProps {
  subjectSlug: string;
  chapterSlug: string;
  topicSlug: string;
  user?: StudentHeaderUser | null;
}

export async function TopicDetailView({
  subjectSlug,
  chapterSlug,
  topicSlug,
  user = null,
}: TopicDetailViewProps) {
  const topic = await getTopicBySlug(subjectSlug, chapterSlug, topicSlug);

  if (!topic || !topic.isPublished) {
    notFound();
  }

  const chapterData = await getChapterWithTopics(subjectSlug, chapterSlug);
  const curriculum = await getSubjectCurriculum(subjectSlug);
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
  const CustomTopicPage = getTopicPageComponent(subjectSlug, chapterSlug, topicSlug);

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans flex flex-col justify-between selection:bg-[#C0222E] selection:text-white">
      {/* Student Header */}
      <StudentHeader user={user} />

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 w-full flex flex-col lg:flex-row">
        {/* Sidebar */}
        <TopicSidebar
          subjectSlug={subjectSlug}
          chapterSlug={chapterSlug}
          currentTopicSlug={topicSlug}
          chapterName={topic.chapterName}
          subjectName={topic.subjectName}
          chapters={curriculum?.chapters}
          topics={sortedTopics}
        />

        {/* Topic Content Column */}
        <main className="flex-1 min-w-0 flex flex-col w-full">
          {/* Breadcrumb Navigation */}
          <div className="bg-white border-b border-[#E5E5E5] px-4 sm:px-6 lg:px-8 xl:px-10 py-3.5 w-full">
            <nav className="w-full flex items-center gap-1.5 text-xs text-black flex-wrap">
              <Link href="/dashboard" className="hover:text-black font-medium transition-colors">
                Dashboard
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-black" />
              <Link
                href={`/${subjectSlug}`}
                className="hover:text-black font-medium transition-colors capitalize"
              >
                {topic.subjectName}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-black" />
              <Link
                href={`/${subjectSlug}/${chapterSlug}`}
                className="hover:text-black font-medium transition-colors"
              >
                {topic.chapterName}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-black" />
              <span className="text-black font-bold truncate">
                {topic.name}
              </span>
            </nav>
          </div>

          {/* Lesson Content Area */}
          <div className="flex-1 w-full bg-white">
            {CustomTopicPage ? (
              <section className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 xl:px-10 w-full">
                <div className="w-full space-y-12">
                  <CustomTopicPage />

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
                </div>
              </section>
            ) : isLessonActive ? (
              <section className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 xl:px-10 w-full">
                <div className="w-full space-y-12">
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
                </div>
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

          {/* Footer */}
          <Footer className="border-t border-[#E5E5E5] bg-white mt-auto" />
        </main>
      </div>
    </div>
  );
}
