import React from "react";
import Link from "next/link";
import { Boxes, Calculator } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";

export const CHAPTER_ID = "chem-c01";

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
      className="scroll-mt-24 border-t border-neutral-200 py-8 first:border-t-0 first:pt-0"
    >
      <h2 className="text-xl font-bold leading-snug text-black sm:text-[1.375rem]">
        <span className="mr-2 tabular-nums text-[#C0222E]">
          {topic}.{n}
        </span>
        {title}
      </h2>
      <div className="lesson-copy mt-4 space-y-5">
        {children}
      </div>
    </section>
  );
}

/** Inline maths. Relations such as p = K x are bold; plain symbols are not. */
export function M({ tex }: { tex: string }) {
  const isRelation = /=|\\propto|[<>]/.test(tex);
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula
        expression={tex}
        display={false}
        className={isRelation ? "formula-inline" : ""}
      />
    </span>
  );
}

export function Formula({
  expression,
  formulaSlug,
  eq,
  studioLabel = "Formula Studio",
}: {
  expression: string;
  formulaSlug?: string;
  eq?: string;
  studioLabel?: string;
}) {
  if (!formulaSlug) {
    return (
      <div className="overflow-x-auto formula-card rounded-lg px-4 py-3 text-center [&_.katex-display]:!my-0">
        <MathFormula expression={expression} display />
      </div>
    );
  }

  const params = new URLSearchParams({ formula: formulaSlug });
  if (eq) params.set("eq", eq);

  return (
    <div className="flex flex-col gap-2.5 formula-card rounded-lg px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1 overflow-x-auto text-center [&_.katex-display]:!my-0">
        <MathFormula expression={expression} display />
      </div>
      <Link
        href={`/chemistry/solutions/formula-studio?${params.toString()}`}
        className="inline-flex shrink-0 self-end sm:self-center items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
      >
        <Calculator className="h-3.5 w-3.5 text-white" />
        <span>{studioLabel}</span>
      </Link>
    </div>
  );
}

export function Solution({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto formula-card rounded-lg px-4 py-3 [&_.katex-display]:!my-0 [&_.katex-display>.katex]:!text-left">
      <MathFormula expression={expression} display />
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="key-note rounded-lg px-4 py-3.5 sm:px-5">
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
      <table className={`w-full ${minWidth} text-left text-base leading-7`}>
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
                  className={`px-4 py-2 ${
                    c === 0 ? "font-medium text-neutral-900" : ""
                  }`}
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

export function Box({
  title,
  children,
  tone = "plain",
}: {
  title?: string;
  children: React.ReactNode;
  tone?: "plain" | "muted";
}) {
  return (
    <div
      className={`rounded-lg border border-neutral-200 p-4 sm:p-5 ${
        tone === "muted" ? "bg-neutral-50" : "bg-white"
      }`}
    >
      {title && (
        <h3 className="mb-1.5 font-semibold text-neutral-900">{title}</h3>
      )}
      {children}
    </div>
  );
}

export function View3DButton({
  modelSlug,
  mode,
  label = "View 3D",
}: {
  modelSlug: string;
  mode?: string;
  label?: string;
}) {
  const params = new URLSearchParams({ model: modelSlug });
  if (mode) params.set("mode", mode);

  return (
    <div className="pt-1">
      <Link
        href={`/chemistry/solutions/3d-models?${params.toString()}`}
        className="inline-flex items-center gap-2 rounded-lg bg-[#C0222E] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
      >
        <Boxes className="h-4 w-4 text-white" />
        <span>{label}</span>
      </Link>
    </div>
  );
}

export function FormulaStudioButton({
  formulaSlug,
  eq,
  label = "Open in Formula Studio",
}: {
  formulaSlug: string;
  eq?: string;
  label?: string;
}) {
  const params = new URLSearchParams({ formula: formulaSlug });
  if (eq) params.set("eq", eq);

  return (
    <div className="pt-1">
      <Link
        href={`/chemistry/solutions/formula-studio?${params.toString()}`}
        className="inline-flex items-center gap-2 rounded-lg bg-[#C0222E] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
      >
        <Calculator className="h-4 w-4 text-white" />
        <span>{label}</span>
      </Link>
    </div>
  );
}
