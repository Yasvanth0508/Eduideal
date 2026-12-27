import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getChapterWithTopics, getTopicBySlug } from "@/features/subjects/queries";
import { TopicDetailView } from "@/features/subjects/components/topic-detail-view";
import { ChapterWorkspaceView } from "@/features/subjects/components/chapter-workspace-view";
import { modulesFor } from "@/features/subjects/components/chapter-workspace-grid";
import { requireSubjectAccess } from "@/server/authorization/session";
import { getChapterProgressStats } from "@/features/practice-arena/queries";

interface DynamicTopicPageProps {
  params: Promise<{
    subjectSlug: string;
    chapterSlug: string;
    topicSlug: string;
  }>;
}

export async function generateMetadata({
  params,
}: DynamicTopicPageProps): Promise<Metadata> {
  const { subjectSlug, chapterSlug, topicSlug } = await params;
  const workspaceModule = modulesFor(subjectSlug, chapterSlug).find((m) => m.slug === topicSlug);

  if (workspaceModule) {
    const chapterData = await getChapterWithTopics(subjectSlug, chapterSlug);
    const chapterName = chapterData?.name || chapterSlug;
    const subjectName = chapterData?.subjectName || subjectSlug;

    return {
      title: `${workspaceModule.title} — ${chapterName} | ${subjectName} | Learnova`,
      description: workspaceModule.description,
    };
  }

  const topic = await getTopicBySlug(subjectSlug, chapterSlug, topicSlug);
  if (!topic) {
    return {
      title: "Workspace Not Found | Learnova",
    };
  }

  return {
    title: `${topic.name} — ${topic.chapterName} | ${topic.subjectName} | Learnova`,
    description: topic.description || undefined,
  };
}

export default async function DynamicTopicPage({ params }: DynamicTopicPageProps) {
  const { subjectSlug, chapterSlug, topicSlug } = await params;
  const workspaceModule = modulesFor(subjectSlug, chapterSlug).find((m) => m.slug === topicSlug);

  if (workspaceModule) {
    const [user, chapterData] = await Promise.all([
      requireSubjectAccess(subjectSlug),
      getChapterWithTopics(subjectSlug, chapterSlug),
    ]);
    if (!chapterData) {
      notFound();
    }

    let progressStats = undefined;
    if (topicSlug === "progress") {
      progressStats = await getChapterProgressStats(
        user.id,
        subjectSlug,
        chapterSlug,
        chapterData.topics
      );
    }

    return (
      <ChapterWorkspaceView
        subjectSlug={subjectSlug}
        chapterSlug={chapterSlug}
        moduleSlug={topicSlug}
        chapterName={chapterData.name}
        subjectName={chapterData.subjectName}
        chapterOrder={chapterData.displayOrder}
        chapterDescription={chapterData.description}
        topics={chapterData.topics}
        user={user}
        progress={progressStats}
      />
    );
  }

  const user = await requireSubjectAccess(subjectSlug);
  // Mathematics topics have moving pictures. They live in the Learning Hub.
  if (subjectSlug === "mathematics")
    redirect(`/${subjectSlug}/${chapterSlug}/learning-hub?topic=${topicSlug}`);
  return (
    <TopicDetailView
      subjectSlug={subjectSlug}
      chapterSlug={chapterSlug}
      topicSlug={topicSlug}
      user={user}
    />
  );
}
