import { notFound } from "next/navigation";
import { Board } from "@/maths/ui/board";
import { Title } from "@/maths/ui/chapter-nav";
import { Puzzles, Slips } from "@/maths/ui/puzzles";
import { Say } from "@/maths/ui/text";

const FACTS = [
  "Unit I, **Relations and Functions**, brings 8 marks. It contains this chapter and Inverse Trigonometric Functions.",
  "In the list of topics: reflexive, symmetric, transitive and equivalence relations, one-one and onto functions.",
  "Composition and inverse of functions are in the book, but not in this list. We mark them as extra.",
  "For “is not” one example with numbers is enough. For “is” you need a proof with letters.",
];
export default async function PracticePage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await params;
  if (kind === "proofs")
    return (
      <>
        <Title about="Every line is there, but in the wrong order. Rebuild the proof, line by line.">
          Proof puzzles
        </Title>
        <Puzzles />
      </>
    );
  if (kind === "slips")
    return (
      <>
        <Title about="Play the teacher. Each solution has one line that costs marks.">
          Find the slip
        </Title>
        <Slips />
      </>
    );
  if (kind === "board")
    return (
      <>
        <Title about="Practice questions in the style of the board paper. The marks for each line are our suggestion, not an official marking scheme.">
          Board corner
        </Title>
        <ul className="mb-7 grid grid-cols-1 gap-2.5 rounded-xl bg-[#fff7d6] p-4 text-[15.5px] leading-7 sm:p-5">
          {FACTS.map((fact) => (
            <li key={fact} className="flex gap-2.5">
              <span className="text-[var(--red)]">•</span>
              <span>
                <Say>{fact}</Say>
              </span>
            </li>
          ))}
        </ul>
        <Board />
      </>
    );
  notFound();
}
