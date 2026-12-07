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
      {/* Student Header */}
      <StudentHeader user={user} />

      {/* Main Content */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-10 flex-1">
        <div className="mb-8">
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-black">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-[#555555] mt-1">
            {user.branchName} branch • Access your assigned Class 12 CBSE curriculum subjects and interactive learning modules.
          </p>
        </div>

        {isUnauthorized && (
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3.5 shadow-2xs">
            <div className="w-8 h-8 rounded-xl bg-amber-100/90 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldAlert className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-amber-900 tracking-tight">
                Subject Access Restricted
              </h2>
              <p className="text-xs sm:text-sm text-amber-800/90 mt-0.5 leading-relaxed font-normal">
                You do not currently have access to that subject. Only subjects assigned and approved by your branch administrator are available.
              </p>
            </div>
          </div>
        )}

        {assignedSubjects.length === 0 ? (
          <div className="p-10 rounded-3xl bg-[#FAFAFA] border border-[#E5E5E5] text-center max-w-lg mx-auto my-12 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-[#C0222E] flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-base font-bold text-black mb-1">No Subjects Assigned</h2>
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
              No subjects have been assigned to you yet. Please contact your branch admin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignedSubjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/${subject.slug}`}
                className="group p-6 rounded-3xl bg-white border border-[#E5E5E5] hover:border-[#C0222E]/40 hover:shadow-lg hover:shadow-slate-200/50 transition-all flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Enrolled
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#C0222E] group-hover:translate-x-1 transition-all" />
                  </div>
                  <h2 className="text-lg font-bold text-black group-hover:text-[#C0222E] transition-colors mb-2">
                    {subject.name}
                  </h2>
                  <p className="text-xs text-[#555555] leading-relaxed line-clamp-3">
                    {subject.description || "Comprehensive CBSE Class 12 learning modules and interactive practice."}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex items-center justify-between text-xs font-bold text-black">
                  <span>Open Curriculum</span>
                  <span className="text-[#C0222E] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer className="border-t border-[#E5E5E5] bg-white" />
    </div>
  );
}
