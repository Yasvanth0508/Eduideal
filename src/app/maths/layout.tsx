import type { Metadata } from "next";
import { Patrick_Hand } from "next/font/google";
import { StudentHeader } from "@/components/layout/student-header";
import { requireUser } from "@/server/authorization/session";
import "@/maths/maths.css";

const pen = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-pen",
});

export const metadata: Metadata = {
  title: "Maths | Class 12 CBSE",
  description: "NCERT maths, one idea and one sum at a time.",
};

export default async function MathsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  return (
    <div className={`mx ${pen.variable} min-h-screen flex-1`}>
      <div className="mx-screen contents">
        <StudentHeader user={user} />
      </div>
      {children}
    </div>
  );
}
