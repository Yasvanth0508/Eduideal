import { ChapterNav } from "@/maths/ui/chapter-nav";

export default function ChapterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ChapterNav />
      <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
        {children}
      </main>
    </>
  );
}
