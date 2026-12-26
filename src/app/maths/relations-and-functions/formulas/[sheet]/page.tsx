import { notFound } from "next/navigation";
import { HOME, slug } from "@/maths/chapters/relations-and-functions";
import { sheets } from "@/maths/chapters/relations-and-functions/sheets";
import { Tabs, Title } from "@/maths/ui/chapter-nav";
import { SheetView } from "@/maths/ui/sheet-view";

const NAMES: Record<string, string> = {
  chapter: "Whole chapter",
  "1.1": "Exercise 1.1",
  "1.2": "Exercise 1.2",
  misc: "Miscellaneous Exercise",
};
export default async function FormulaPage({
  params,
}: {
  params: Promise<{ sheet: string }>;
}) {
  const { sheet: key } = await params;
  const sheet = sheets.find(({ id }) => slug(id) === key);
  if (!sheet) notFound();
  return (
    <>
      <Tabs
        here={sheet.id}
        list={Object.entries(NAMES).map(([id, name]) => ({
          id,
          name,
          href: `${HOME}/formulas/${slug(id)}`,
        }))}
      />
      <Title>{sheet.name}</Title>
      <SheetView sheet={sheet} />
    </>
  );
}
