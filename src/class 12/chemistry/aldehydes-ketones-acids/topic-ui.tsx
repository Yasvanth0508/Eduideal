import React from "react";
import Link from "next/link";
import { Boxes } from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { modelLinks } from "./3d-models/links";

export const CHAPTER_ID = "chem-c08";

/* Reusable unit strings (LaTeX) */
export const U = {
  rate: String.raw`\mathrm{mol\,L^{-1}\,s^{-1}}`,
  conc: String.raw`\mathrm{mol\,L^{-1}}`,
  jmol: String.raw`\mathrm{J\,mol^{-1}}`,
  kjmol: String.raw`\mathrm{kJ\,mol^{-1}}`,
  R: String.raw`8.314\ \mathrm{J\,K^{-1}\,mol^{-1}}`,
  tempK: String.raw`\mathrm{K}`,
  pka: String.raw`\mathrm{p}K_a`,
  ka: String.raw`K_a`,
};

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
            <View3DButton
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

/* Inline math */
export function M({ tex }: { tex: string }) {
  return (
    <span className="mx-0.5 inline-block align-middle leading-none [&_.katex-display]:!m-0 [&_.katex-display]:!inline-block">
      <MathFormula expression={tex} display={false} />
    </span>
  );
}

/* Standalone block formula (centred, with optional inline 3D model button) */
export function Formula({
  expression,
  modelSlug,
  modelLabel = "View 3D",
}: {
  expression: string;
  modelSlug?: string;
  modelLabel?: string;
}) {
  if (!modelSlug) {
    return (
      <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-center [&_.katex-display]:!my-0">
        <MathFormula expression={expression} display />
      </div>
    );
  }

  const params = new URLSearchParams({ model: modelSlug });
  return (
    <div className="flex flex-col gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1 overflow-x-auto text-center [&_.katex-display]:!my-0">
        <MathFormula expression={expression} display />
      </div>
      <Link
        href={`/chemistry/aldehydes-ketones-acids/3d-models?${params.toString()}`}
        className="inline-flex shrink-0 self-end sm:self-center items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
      >
        <Boxes className="h-3.5 w-3.5 text-white" />
        <span>{modelLabel}</span>
      </Link>
    </div>
  );
}

/* Compact, left-aligned multi-line working / reaction mechanism */
export function Solution({ expression }: { expression: string }) {
  return (
    <div className="overflow-x-auto rounded-md bg-neutral-50 px-3 py-2 [&_.katex-display]:!my-0 [&_.katex-display>.katex]:!text-left">
      <MathFormula expression={expression} display />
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

/* Plain content card */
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
      {title && <h3 className="mb-1.5 font-semibold text-neutral-900">{title}</h3>}
      {children}
    </div>
  );
}

/* Worked example: title, problem, optional extra, one solution block */
export function Example({
  title,
  problem,
  solution,
  extra,
  note,
  wide = false,
}: {
  title: string;
  problem: React.ReactNode;
  solution: string;
  extra?: React.ReactNode;
  note?: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={`flex flex-col rounded-lg border border-neutral-200 bg-white p-4 text-sm leading-6 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <h3 className="font-semibold text-neutral-900">{title}</h3>
      <div className="mt-1 text-neutral-700">{problem}</div>
      {extra && <div className="mt-2">{extra}</div>}
      <div className="mt-3">
        <Solution expression={solution} />
      </div>
      {note && <p className="mt-2 text-neutral-600">{note}</p>}
    </div>
  );
}

// ─── Shared reaction-scheme primitives ───────────────────────────────────────

export function Arrow({
  above,
  below,
  width = 120,
}: {
  above?: React.ReactNode;
  below?: React.ReactNode;
  width?: number;
}) {
  const id = `arr-${width}-${Math.round(Math.random() * 1e6)}`;
  return (
    <span
      className="inline-flex flex-col items-center"
      style={{ width, verticalAlign: "middle" }}
    >
      {above && (
        <span
          className="w-full text-center whitespace-nowrap leading-5"
          style={{ fontSize: 11, color: "#6b7280" }}
        >
          {above}
        </span>
      )}
      <svg
        viewBox={`0 0 ${width} 16`}
        style={{ width, height: 16, display: "block", overflow: "visible" }}
        aria-hidden
      >
        <defs>
          <marker
            id={id}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10z" fill="currentColor" />
          </marker>
        </defs>
        <line
          x1="4"
          y1="8"
          x2={width - 8}
          y2="8"
          stroke="currentColor"
          strokeWidth="1.6"
          markerEnd={`url(#${id})`}
        />
      </svg>
      {below && (
        <span
          className="w-full text-center whitespace-nowrap leading-5"
          style={{ fontSize: 11, color: "#6b7280" }}
        >
          {below}
        </span>
      )}
    </span>
  );
}

export function EqArrow({ width = 80 }: { width?: number }) {
  return (
    <svg
      viewBox={`0 0 ${width} 20`}
      style={{ width, height: 20, display: "inline-block", verticalAlign: "middle" }}
      aria-hidden
    >
      <defs>
        <marker id="eq-r" viewBox="0 0 8 8" refX="7" refY="4"
          markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0L8 4L0 8z" fill="currentColor" />
        </marker>
        <marker id="eq-l" viewBox="0 0 8 8" refX="1" refY="4"
          markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M8 0L0 4L8 8z" fill="currentColor" />
        </marker>
      </defs>
      <line x1="4" y1="6" x2={width - 4} y2="6"
        stroke="currentColor" strokeWidth="1.4" markerEnd="url(#eq-r)" />
      <line x1="4" y1="14" x2={width - 4} y2="14"
        stroke="currentColor" strokeWidth="1.4" markerStart="url(#eq-l)" />
    </svg>
  );
}

export type SchemaStep = {
  node: React.ReactNode;
  arrow?: {
    above?: React.ReactNode;
    below?: React.ReactNode;
    eq?: boolean;
    width?: number;
  };
};

export function ReactionScheme({
  steps,
  label,
}: {
  steps: SchemaStep[];
  label?: string;
}) {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white px-4 py-4">
      {label && (
        <p className="mb-3 font-medium uppercase tracking-wide text-neutral-500"
          style={{ fontSize: 11 }}>
          {label}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-1 gap-y-3"
        style={{ lineHeight: 1 }}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <span className="inline-flex items-center text-sm text-neutral-900"
              style={{ verticalAlign: "middle" }}>
              {s.node}
            </span>
            {s.arrow && (
              s.arrow.eq
                ? <EqArrow width={s.arrow.width ?? 80} />
                : <Arrow above={s.arrow.above} below={s.arrow.below}
                    width={s.arrow.width ?? 120} />
            )}
          </React.Fragment>
        ))}
      </div>
    </figure>
  );
}

export function MethodLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 font-medium uppercase tracking-wide text-neutral-500"
      style={{ fontSize: 11 }}>
      {children}
    </p>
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
        href={`/chemistry/aldehydes-ketones-acids/3d-models?${params.toString()}`}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#C0222E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#a61c27]"
      >
        <Boxes className="h-3.5 w-3.5 text-white" />
        <span>{label}</span>
      </Link>
    </div>
  );
}
