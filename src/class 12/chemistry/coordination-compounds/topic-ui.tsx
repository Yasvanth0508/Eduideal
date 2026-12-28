import React from "react";
import Link from "next/link";
import { Boxes, Calculator } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { modelLinks } from "./3d-models/links";

export const CHAPTER_ID = "chem-c05";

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
      {modelLinks[`${topic}.${n}`] && (
        <div className="mt-4 flex flex-wrap gap-2">
          {modelLinks[`${topic}.${n}`].map(({ slug, mode, label }) => (
            <ModelButton
              key={slug + mode}
              modelSlug={slug}
              mode={mode}
              label={`View 3D · ${label}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export function ModelButton({
  modelSlug,
  mode,
  label = "View 3D Model",
}: {
  modelSlug: string;
  mode?: string;
  label?: string;
}) {
  const params = new URLSearchParams({ model: modelSlug });
  if (mode) params.set("mode", mode);
  return (
    <Link
      href={`/chemistry/coordination-compounds/3d-models?${params.toString()}`}
      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
    >
      <Boxes className="h-3.5 w-3.5 text-white" />
      <span>{label}</span>
    </Link>
  );
}

/* Inline math shortcut */
export function M({ tex }: { tex: string }) {
  return <MathFormula expression={tex} />;
}

/* Centred equation / chemical reaction box */
export function Formula({
  expression,
  modelSlug,
  formulaSlug,
  modelLabel = "View 3D Model",
  formulaLabel = "Open Formula Studio",
}: {
  expression: string;
  modelSlug?: string;
  formulaSlug?: string;
  modelLabel?: string;
  formulaLabel?: string;
}) {
  if (!modelSlug && !formulaSlug) {
    return (
      <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-center [&_.katex-display]:!my-0">
        <MathFormula expression={expression} display />
      </div>
    );
  }

  const params = new URLSearchParams(
    formulaSlug ? { formula: formulaSlug } : { model: modelSlug! },
  );
  const href = formulaSlug
    ? `/chemistry/coordination-compounds/formula-studio?${params.toString()}`
    : `/chemistry/coordination-compounds/3d-models?${params.toString()}`;
  return (
    <div className="flex flex-col gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1 overflow-x-auto text-center [&_.katex-display]:!my-0">
        <MathFormula expression={expression} display />
      </div>
      <Link
        href={href}
        className="inline-flex shrink-0 self-end sm:self-center items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
      >
        {formulaSlug ? (
          <Calculator className="h-3.5 w-3.5 text-white" />
        ) : (
          <Boxes className="h-3.5 w-3.5 text-white" />
        )}
        <span>{formulaSlug ? formulaLabel : modelLabel}</span>
      </Link>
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
      className={`rounded-lg border border-neutral-200 p-4 text-sm leading-6 ${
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
