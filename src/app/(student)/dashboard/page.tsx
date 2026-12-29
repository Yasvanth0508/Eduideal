import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight, ShieldAlert } from "lucide-react";
import { eq, and, asc } from "drizzle-orm";
import { requireRole } from "@/server/authorization/session";
import { db } from "@/lib/db";
import { studentSubjects, subjects } from "@/lib/db/schema";
import { StudentHeader } from "@/components/layout/student-header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Student Dashboard | Learnova — EDUiDEAL Academy",
  description: "View your assigned subjects, chapters, and curriculum modules.",
};

interface DashboardPageProps {
  searchParams?: Promise<{
    unauthorized?: string;
  }>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const [user, params] = await Promise.all([
    requireRole("STUDENT"),
    searchParams ? searchParams : Promise.resolve({} as { unauthorized?: string }),
  ]);
  const isUnauthorized = params.unauthorized === "true";

  const assignedSubjects = await db
    .select({
      id: subjects.id,
      name: subjects.name,
      slug: subjects.slug,
      description: subjects.description,
      displayOrder: subjects.displayOrder,
    })
    .from(studentSubjects)
    .innerJoin(subjects, eq(studentSubjects.subjectId, subjects.id))
    .where(
      and(
        eq(studentSubjects.studentId, user.id),
        eq(studentSubjects.isActive, true),
        eq(subjects.isPublished, true)
      )
    )
    .orderBy(asc(subjects.displayOrder));

  return (
    <div className="min-h-screen bg-white text-black flex flex-col justify-between selection:bg-[#C0222E] selection:text-white font-sans antialiased">
      <StudentHeader user={user} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 flex items-center">
        <div className="w-full lg:grid lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center lg:gap-12">
          <div className="min-w-0">
            {/* Minimal Header */}
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-neutral-500 mb-1">
                  {user.branchName} branch · Class 12 CBSE
                </p>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
                  Welcome, {user.name}
                </h1>
              </div>
              <span className="text-xs font-medium text-neutral-400 tabular-nums shrink-0">
                {assignedSubjects.length}{" "}
                {assignedSubjects.length === 1 ? "Subject" : "Subjects"}
              </span>
            </div>

            {isUnauthorized && (
              <div className="mb-6 p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3">
                <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-amber-900">
                    Subject Access Restricted
                  </h2>
                  <p className="text-xs text-amber-800/90 mt-0.5 leading-relaxed">
                    You do not currently have access to that subject. Only
                    subjects assigned by your branch administrator are
                    available.
                  </p>
                </div>
              </div>
            )}

            {assignedSubjects.length === 0 ? (
              <div className="rounded-xl border border-neutral-200 bg-white px-6 py-10 text-center">
                <BookOpen className="w-6 h-6 text-[#C0222E] mx-auto mb-2.5" />
                <h2 className="text-sm font-semibold text-neutral-900 mb-1">
                  No Subjects Assigned
                </h2>
                <p className="text-xs text-neutral-500">
                  No subjects have been assigned to you yet. Please contact your
                  branch admin.
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-neutral-200 bg-white divide-y divide-neutral-200 overflow-hidden">
                {assignedSubjects.map((subject, index) => (
                  <Link
                    key={subject.id}
                    href={`/${subject.slug}`}
                    className="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="w-6 shrink-0 text-xs font-medium tabular-nums text-neutral-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[15px] font-semibold text-neutral-900 group-hover:text-[#C0222E] transition-colors truncate">
                        {subject.name}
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

          {/* Large Mascot */}
          <div className="mt-8 flex items-center justify-center lg:mt-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/mascots/03-student-dashboard.png?v=2"
              alt="Student Dashboard Mascot"
              className="w-64 h-64 lg:w-[440px] lg:h-[440px] xl:w-[480px] xl:h-[480px] object-contain select-none"
            />
          </div>
        </div>
      </main>

      <Footer className="border-t border-[#E5E5E5] bg-white" />
    </div>
  );
}
