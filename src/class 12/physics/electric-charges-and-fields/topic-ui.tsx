import React from "react";
import { MathFormula } from "@/components/ui/math-formula";
import Link from "next/link";
import { Calculator } from "lucide-react";

export const CHAPTER_ID = "phy-c01";

export function Section({
  topic,
  n,
  title,
  children,
}: {
  topic: number;
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  const id = `${CHAPTER_ID}-t${String(topic).padStart(2, "0")}-s${String(n).padStart(2, "0")}`;
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-neutral-200 py-6 first:border-t-0 first:pt-0"
    >
      <h2 className="text-lg font-semibold text-neutral-900">
        <span className="mr-2 tabular-nums text-[#C0222E]">
          {topic}.{n}
        </span>
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-7 text-neutral-700">
        {children}
      </div>
    </section>
  );
}

export function M({ tex }: { tex: string }) {
  return <MathFormula expression={tex} display={false} />;
}

export function Formula({ expression, formulaSlug }: { expression: string; formulaSlug?: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 [&_.katex-display]:!my-0">
      <div className="overflow-x-auto text-center"><MathFormula expression={expression} display /></div>
      {formulaSlug && <Link href={`/physics/electric-charges-and-fields/formula-studio?formula=${formulaSlug}`} className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-[#C0222E] hover:text-[#C0222E]"><Calculator className="h-3.5 w-3.5" />Open Formula Studio</Link>}
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-[#C0222E] pl-4 text-sm leading-6 text-neutral-700">
      {children}
    </div>
  );
}

export function Table({
  head,
  rows,
  minWidth = "min-w-[540px]",
}: {
  head: React.ReactNode[];
  rows: React.ReactNode[][];
  minWidth?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200">
      <table className={`w-full ${minWidth} text-left text-sm leading-6`}>
        <thead className="bg-neutral-50 text-neutral-900">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 align-top">
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`px-4 py-2 ${c === 0 ? "font-medium text-neutral-900" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
