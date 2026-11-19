import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getChapterWithTopics } from "../queries";
import { Footer } from "@/components/layout/footer";
import { StudentHeader, StudentHeaderUser } from "@/components/layout/student-header";
import {
  PageTitle,
  SectionTitle,
  BodyParagraph,
  CaptionText,
} from "@/components/ui/typography";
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

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans flex flex-col justify-between selection:bg-[#C0222E] selection:text-white">
      {/* Student Header */}
      <StudentHeader user={user} />

      {/* Chapter Overview Hero */}
      <section className="bg-white border-b border-[#E5E5E5]">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 type-metadata font-medium text-[#555555] mb-4">
            <Link href="/dashboard" className="hover:text-black transition-colors">
              Dashboard
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href={`/${subjectSlug}`}
              className="hover:text-black transition-colors capitalize"
            >
              {chapterData.subjectName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-black font-semibold">{chapterData.name}</span>
          </nav>

          <div className="space-y-3 w-full">
            {/* Page Title: 32px desktop / 28px mobile, 700 */}
            <PageTitle>
              {chapterData.name}
            </PageTitle>

            {/* Body: 17px desktop / 16px mobile, 1.7 line height */}
            <BodyParagraph className="text-[#555555] leading-relaxed">
              {chapterData.description ||
                "Learn chapter concepts step by step with interactive lessons, formula solvers, and practice questions."}
            </BodyParagraph>
          </div>
        </div>
      </section>

      {/* Chapter Workspaces (8 Modules in 4x2 Grid) */}
      <section className="py-8 sm:py-12 flex-1 bg-[#FAFAFA]">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8">
            <SectionTitle className="mb-1.5">
              Chapter Workspaces
            </SectionTitle>
            <CaptionText className="text-[#555555]">
              Explore structured learning modules: core theory, interactive 3D simulations, formula studio, notes, and exam practice.
            </CaptionText>
          </div>

          <ChapterWorkspaceGrid
            subjectSlug={subjectSlug}
            chapterSlug={chapterSlug}
            chapterName={chapterData.name}
            subjectName={chapterData.subjectName}
          />
        </div>
      </section>

      {/* Academy Footer */}
      <Footer className="border-t border-[#E5E5E5] bg-white" />
    </div>
  );
}

export default ChapterDetailView;
